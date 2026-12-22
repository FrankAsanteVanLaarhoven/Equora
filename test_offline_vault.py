"""Exercise the built web vault with an isolated, offline browser profile."""
import os
from pathlib import Path
from secrets import token_urlsafe
from playwright.sync_api import sync_playwright

url = Path("dist/index.html").resolve().as_uri()
marker = "renew broadband"
password = token_urlsafe(24)

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv("BROWSER_PATH"))
    context = browser.new_context(offline=True, viewport={"width": 390, "height": 844})
    context.set_default_timeout(8000)
    errors = []
    context.on("weberror", lambda event: errors.append(event.error))

    def open_workspace():
        page = context.new_page()
        page.goto(url)
        assert not page.evaluate("navigator.onLine")
        return page

    def action(name):
        page.locator(f'[data-a="{name}"]:visible').first.click()

    def submit():
        page.locator('dialog button[type=submit]').click()

    page = open_workspace()
    action("guest")
    page.locator('[name=birth]').fill("2020-01-01")
    submit()
    page.get_by_text("You must be at least", exact=False).wait_for()
    page.locator('[name=birth]').fill("1990-04-23")
    submit()
    page.locator("#ask input").fill(f"Remind me to {marker} tomorrow at 9 am")
    page.locator("#ask input").press("Enter")
    submit()
    page.get_by_text(marker, exact=False).first.wait_for()
    action("vault")
    action("setup")
    page.locator('[name=email]').fill("sample@example.org")
    page.locator('[name=mobile]').fill("+442079460123")
    for name in ("pass", "again"):
        page.locator(f'dialog [name="{name}"]').fill(password)
    submit()
    page.locator("dialog").wait_for(state="hidden")
    action("settings")
    action("lock")
    page.locator("#login").wait_for()
    snapshot = page.evaluate("localStorage.getItem('eq.v1')")
    assert "example.org" not in snapshot and "442079460123" not in snapshot
    assert snapshot and marker not in snapshot and password not in snapshot
    page.close()

    page = open_workspace()
    page.locator("#login").wait_for()
    page.locator("[name=identifier]").fill("sample@example.org")
    assert marker not in page.locator("body").inner_text()
    page.locator('#login [name="pass"]').fill(token_urlsafe(24))
    page.locator("#login button[type=submit]").click()
    page.get_by_text("Unable to unlock", exact=False).wait_for()
    assert page.evaluate("localStorage.getItem('eq.v1')") == snapshot
    page.locator('#login [name="pass"]').fill(password)
    page.locator("#login button[type=submit]").click()
    page.get_by_text(marker, exact=False).first.wait_for()
    assert not errors, errors
    browser.close()
    print("PASS offline browser vault: lock, reopen, failed unlock, restored reminder")

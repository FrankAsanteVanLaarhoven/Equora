"""New and returning local users, using synthetic data only."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as api:
    browser = api.chromium.launch(executable_path=os.getenv("BROWSER_PATH"),
                                  args=["--enable-unsafe-swiftshader"])
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.goto(Path("dist/index.html").resolve().as_uri())
    signup = page.get_by_role("button", name="Sign up", exact=True)
    signup.wait_for()
    page.wait_for_timeout(500)

    def inspect(state):
        for width, height in [(390, 844), (1280, 800), (360, 640)]:
            page.set_viewport_size(dict(width=width, height=height))
            assert page.evaluate("document.documentElement.scrollWidth") <= width
            page.screenshot(path=f"private/{state}-{width}.png", full_page=True)

    inspect("welcome")
    signup.focus()
    page.keyboard.press("Enter")
    page.locator('dialog [name=pass]').fill("Synthetic-only-123")
    page.locator('dialog [name=again]').fill("Incorrect-only-123")
    page.locator("#create button").click()
    page.get_by_text("Passphrases must match").wait_for()
    page.locator('dialog [name=again]').fill("Synthetic-only-123")
    page.locator("#create button").click()
    page.locator("#ask").wait_for()
    page.reload()
    page.locator("#login").wait_for()
    assert not signup.count() and not page.locator('[data-a="guest"]').count()
    inspect("login")
    page.locator('[data-a="aid:home"]').click()
    page.locator('dialog [data-a="close"]').click()
    page.locator('#login input').fill("Synthetic-only-123")
    page.keyboard.press("Enter")
    page.locator("#ask").wait_for()
    assert not errors, errors
    browser.close()
    print("PASS entry")

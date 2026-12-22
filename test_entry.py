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
    page.locator("header .logo").click()
    page.get_by_text("There’s no saved workspace", exact=False).wait_for()
    page.get_by_role("button", name="Go back").click()
    signup.focus()
    page.keyboard.press("Enter")
    page.locator('[name=birth]').fill("1990-04-23")
    page.locator('[name=email]').fill('sample@example.org')
    page.locator('[name=mobile]').fill('+44 20 7946 0123')
    assert page.locator('[name=country]').input_value() == 'GB'
    for width, height in [(1280, 900), (360, 640)]:
        page.set_viewport_size(dict(width=width, height=height))
        page.locator("dialog").screenshot(path=f"private/signup-{width}.png")
        assert page.locator("dialog").evaluate("el => el.scrollWidth <= el.clientWidth")
    page.locator('dialog [name=pass]').fill("Synthetic-only-123")
    toggle = page.locator('[aria-controls=credential-pass]')
    toggle.click()
    assert page.locator('[name=pass]').get_attribute("type") == "text"
    toggle.click()
    assert page.locator('[name=pass]').get_attribute("type") == "password"
    page.locator('dialog [name=again]').fill("Incorrect-only-123")
    page.locator("#create button[type=submit]").click()
    page.get_by_text("Passwords must match").wait_for()
    page.locator('dialog [name=again]').fill("Synthetic-only-123")
    page.locator('[name=birth]').fill("2020-01-01")
    page.locator("#create button[type=submit]").click()
    page.get_by_text("You must be at least", exact=False).wait_for()
    assert not page.evaluate("localStorage.getItem('eq.v1')")
    page.locator('[name=birth]').fill("1990-04-23")
    page.locator("#create button[type=submit]").click()
    page.locator("#ask").wait_for()
    page.locator("header .logo").click()
    page.locator("#login").wait_for()
    assert not signup.count() and not page.locator('[data-a="guest"]').count()
    assert not page.locator("[name=birth]").count()
    inspect("login")
    page.locator('[data-a="aid:home"]').click()
    page.locator('dialog [data-a="close"]').click()
    page.locator('[name=identifier]').fill("different@example.org")
    page.locator('[name=pass]').fill("Synthetic-only-123")
    page.keyboard.press("Enter")
    page.get_by_text("Unable to unlock", exact=False).wait_for()
    page.locator('[name=identifier]').fill("+442079460123")
    page.keyboard.press("Enter")
    page.locator("#ask").wait_for()
    page.locator('[data-a=settings]').click()
    page.locator('[data-a=contact]').click()
    assert page.locator('[name=email]').input_value() == 'sample@example.org'
    page.locator('[name=email]').fill('new@example.org')
    page.locator('#contact button[type=submit]').click()
    page.locator('[data-a=settings]').click()
    page.locator('[data-a="guard:callers"]').click()
    page.locator('#saveCaller [name=number]').fill('+1 202 555 0123')
    page.locator('#saveCaller [name=label]').fill('Sample caller')
    page.locator('#saveCaller button').click()
    page.locator('[data-a="guard:forget:12025550123"]').wait_for()
    page.locator('dialog [data-a=close]').click()
    page.locator('header .logo').click()
    page.locator('[name=identifier]').fill('new@example.org')
    page.locator('[name=pass]').fill("Synthetic-only-123")
    page.keyboard.press("Enter")
    page.locator('[data-a=settings]').click()
    page.locator('[data-a="guard:callers"]').click()
    page.locator('#lookupCaller input').fill('+12025550123')
    page.locator('#lookupCaller button').click()
    page.get_by_text("Saved label: Sample caller").wait_for()
    page.locator('dialog').screenshot(path='private/callers.png')
    page.locator('[data-a="guard:forget:12025550123"]').click()
    page.get_by_text("No saved callers.").wait_for()
    assert not errors, errors
    browser.close()
    print("PASS entry")

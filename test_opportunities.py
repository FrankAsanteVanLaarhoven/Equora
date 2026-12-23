from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    browser = w.chromium.launch(
        executable_path=__import__("os").getenv("BROWSER_PATH"),
        args=["--no-sandbox", "--enable-unsafe-swiftshader"],
    )
    page = browser.new_page(viewport={"width": 390, "height": 844})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(Path("dist/index.html").resolve().as_uri())
    page.locator('[data-a="guest"]').click()
    page.locator("[name=birth]").fill("1990-04-23")
    page.locator("#guestAge button").click()
    page.get_by_role("button", name="Explore").click()
    page.locator('[data-a="aid:opportunities"]').click()
    dialog = page.locator("dialog")
    dialog.get_by_role("heading", name="Courses, careers, housing and entitlements").wait_for()
    for label in [
        "Education and funded courses",
        "Career and job support",
        "Benefits and entitlements",
        "Housing and homelessness",
    ]:
        assert label in dialog.inner_text(), label
    assert "estimates; only the relevant authority or provider can confirm" in dialog.inner_text()
    page.set_viewport_size({"width": 360, "height": 780})
    assert page.evaluate("document.documentElement.scrollWidth") <= 360
    page.locator("dialog").evaluate("element => element.scrollTop = element.scrollHeight")
    dialog.get_by_role("heading", name="Housing and homelessness").wait_for(state="visible")
    page.screenshot(path="/private/tmp/equora-opportunities-mobile.png", full_page=True)
    page.locator("dialog").evaluate("element => element.scrollTop = 0")
    dialog.locator('[data-a="aid:official:0"]').click()
    dialog.locator(".error").get_by_text("External connections are off.").wait_for()
    page.locator('dialog [data-a="close"]').click()
    page.get_by_role("button", name="Today").click()
    page.locator("#ask input").fill("find free courses and career support")
    page.locator("#ask input").press("Enter")
    page.locator("dialog").get_by_role("heading", name="Courses, careers, housing and entitlements").wait_for()
    assert not errors, errors
    print("PASS official opportunity panel: four UK categories, eligibility caveat, Chief command route, safe offline link handling, no page errors, 360px layout")
    browser.close()

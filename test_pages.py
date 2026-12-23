"""Smoke-test Equora's top-level pages and visible tool destinations."""

from pathlib import Path
from tempfile import gettempdir
from playwright.sync_api import sync_playwright


with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("https://**/*", lambda route: route.abort())
    page.goto(Path("dist/index.html").resolve().as_uri())
    page.locator('[data-a="guest"]').click()
    page.locator('[name="birth"]').fill("1990-04-23")
    page.locator("#guestAge button[type=submit]").click()

    expected = {
        "home": ("Today · Equora", "How can I help?"),
        "find": ("Explore support · Equora", "Explore support"),
        "plan": ("Your plan · Equora", "Your plan"),
        "vault": ("Local document vault · Equora", "Local document vault"),
        "tools": ("Tools and services · Equora", "Tools and services"),
    }
    for action, (title, heading) in expected.items():
        page.locator(f'nav [data-a="{action}"]').click()
        assert page.title() == title, (action, page.title())
        assert page.locator("main h1").inner_text() == heading, action
        assert heading not in page.locator("main h2").all_inner_texts(), action
        page.set_viewport_size({"width": 360, "height": 780})
        assert page.evaluate("document.documentElement.scrollWidth") <= 360, action
        page.screenshot(path=str(Path(gettempdir()) / f"equora-page-{action}.png"))

    page.locator('main [data-a="family"]').click()
    assert page.title() == "UK family guide · Equora"
    assert page.locator("main h1").inner_text() == "UK family guide"
    assert page.evaluate("document.documentElement.scrollWidth") <= 360, "family"
    page.screenshot(path=str(Path(gettempdir()) / "equora-page-family.png"))
    page.locator('nav [data-a="tools"]').click()

    living = [
        node.get_attribute("data-a")
        for node in page.locator('main [data-a^="living:"]').all()
    ]
    for action in living:
        page.locator(f'main [data-a="{action}"]').click()
        page.locator("dialog[open] h2").first.wait_for()
        assert page.locator("dialog[open] h2").count() >= 1, action
        assert page.locator("dialog .error").inner_text() == "", action
        page.locator('dialog [data-a="close"]').click()

    skills = [
        node.get_attribute("data-a")
        for node in page.locator('main [data-a^="life:"]').all()
    ]
    for action in skills:
        page.locator(f'main [data-a="{action}"]').click()
        page.locator("dialog[open] h2").first.wait_for()
        assert page.locator("dialog[open] h2").count() >= 1, action
        assert page.locator("dialog .error").inner_text() == "", action
        page.locator('dialog [data-a="close"]').click()

    for action in ["cases", "profile", "brain", "import", "review", "clock", "currency", "weather", "runs", "skills", "settings"]:
        page.locator(f'main [data-a="{action}"]').click()
        page.locator("dialog[open] h2").first.wait_for()
        assert page.locator("dialog[open] h2").count() >= 1, action
        assert page.locator("dialog .error").inner_text() == "", action
        page.locator('dialog [data-a="close"]').click()

    assert not errors, errors
    print(
        f"PASS pages: {len(expected) + 1} top-level views, "
        f"{len(living)} household destinations, {len(skills)} life destinations, "
        "11 workspace destinations; no page errors"
    )
    browser.close()

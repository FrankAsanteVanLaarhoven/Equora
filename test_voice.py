"""Exercise the voice-session state machine with local browser API stubs."""

from pathlib import Path
from tempfile import gettempdir
from playwright.sync_api import sync_playwright


with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.add_init_script(
        """
        class LocalRecognition {
          static async available() { return 'available'; }
          constructor() { this.aborted = false; this.turn = ++window.__equoraRecognitionStarts; }
          start() {
            setTimeout(() => {
              if (this.aborted) return;
              if (this.turn === 1) this.onerror?.({error:'no-speech'});
              else this.onresult?.({results:[[{transcript:'show my budget'}]]});
            }, 120);
          }
          abort() { this.aborted = true; this.onend?.(); }
        }
        LocalRecognition.prototype.processLocally = false;
        window.__equoraRecognitionStarts = 0;
        window.SpeechRecognition = LocalRecognition;
        window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
        Object.defineProperty(window, 'speechSynthesis', { configurable:true, value: {
          getVoices: () => [{localService:true, lang:'en-GB'}],
          cancel: () => {},
          speak: utterance => setTimeout(() => utterance.onend?.(), 600)
        }});
        """
    )
    page.goto(Path("dist/index.html").resolve().as_uri())
    page.locator('[data-a="guest"]').click()
    page.locator('[name="birth"]').fill("1990-04-23")
    page.locator("#guestAge button[type=submit]").click()

    page.locator("button.orb[data-a=voice]").click()
    page.locator('body.voice-listening').wait_for()
    page.screenshot(path=str(Path(gettempdir()) / "equora-voice-listening.png"))
    page.locator('dialog[open] h2').filter(has_text="Monthly budget").wait_for()
    page.locator('dialog .voice-presence[data-state="speaking"]').wait_for()
    page.screenshot(path=str(Path(gettempdir()) / "equora-voice-speaking.png"))
    page.locator('dialog .voice-presence[data-state="listening"]').wait_for()
    assert "show my budget" in page.locator("dialog .voice-presence").inner_text()
    assert page.evaluate("window.__equoraRecognitionStarts") >= 2
    assert page.locator('dialog .voice-presence [data-a="voice"]').inner_text() == "Stop listening"

    page.locator('dialog .voice-presence [data-a="voice"]').click()
    page.locator('dialog .voice-presence[data-state="off"]').wait_for()
    assert not page.locator("body.voice-listening").count()
    assert not errors, errors
    print("PASS voice: explicit start, local transcript, Chief route, response state and stop")
    browser.close()

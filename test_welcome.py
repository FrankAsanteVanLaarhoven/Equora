"""Browser integration with a fake Capacitor bridge. No live credentials or requests."""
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
    page.add_init_script("""(()=>{
      window.CapacitorCustomPlatform = {name:'ios'};
      const headers = {
        DeviceTools:['providers','socialLogin','greet','stopGreeting'],
        BiometricAuthNative:['checkBiometry'],
        CapacitorSQLite:['createConnection','open','execute','query','run'],
        LocalNotifications:['checkPermissions','requestPermissions','getPending','schedule','cancel']
      };
      window.events = [];
      window.Capacitor = {
        PluginHeaders:Object.entries(headers).map(([name,methods])=>({
          name,methods:methods.map(name=>({name,rtype:'promise'}))
        })),
        nativePromise:async (plugin,method,args)=>{
          events.push(method);
          switch(method) {
            case 'providers':return {providers:['apple','google','facebook']};
            case 'socialLogin':return {subject:window.other?'wrong':'sample',issuer:'test'};
            case 'query':return {values:localStorage.vault?[{payload:localStorage.vault}]:[]};
            case 'run':localStorage.vault=args.values[0];return {changes:{}};
            case 'checkPermissions':return {display:localStorage.permission||'prompt'};
            case 'requestPermissions':return {display:localStorage.permission='granted'};
            case 'getPending':return {notifications:[]};
            default:return {};
          }
        }
      };
    })()""")
    page.goto(Path("dist/index.html").resolve().as_uri())
    def act(action):
        page.locator(f'[data-a="{action}"]:visible').first.click()
    def submit(name):
        page.locator(f'#{name} button[type=submit]').click()
    def fill(name, value):
        page.locator(f'[name="{name}"]').fill(value)
    act("signup")
    for field, value in {"birth":"1990-04-23", "email":"sample@example.org",
                         "mobile":"+442079460123", "pass":"Sample-password!", "again":"Sample-password!"}.items():
        fill(field, value)
    submit("create")
    page.locator("#welcome").wait_for()
    assert "requestPermissions" not in page.evaluate("events")
    for width, height in [(390,844),(1280,800)]:
        page.set_viewport_size(dict(width=width,height=height))
        page.screenshot(path=f"private/welcome-options-{width}.png")
    act("previewGreeting")
    act("quietGreeting")
    for name in ["notify","greet"]:
        page.locator(f'#welcome [name={name}]').check()
    submit("welcome")
    page.locator("dialog").wait_for(state="hidden")
    assert page.evaluate("events.filter(x=>x==='requestPermissions').length") == 1
    assert page.evaluate("events.filter(x=>x==='greet').length") == 2
    act("settings")
    page.locator("[name=offline]").uncheck()
    submit("prefs")
    act("settings")
    act("connections")
    for method in ["google","facebook","apple"]:
        act("link:"+method)
        page.locator(f'[data-a="unlink:{method}"]').wait_for()
    act("close")
    page.locator("header .logo").click()
    page.locator("#login select").select_option("apple")
    fill("pass","Sample-password!")
    page.evaluate("window.other=true")
    submit("login")
    page.get_by_text("Unable to unlock",exact=False).wait_for()
    page.evaluate("window.other=false")
    submit("login")
    page.locator("#ask").wait_for()
    assert "greet" in page.evaluate("events")
    assert not page.locator("#welcome").count()
    assert "requestPermissions" not in page.evaluate("events")
    assert not errors, errors
    print("PASS simulated iOS notification, speech, provider link and subject checks")
    browser.close()

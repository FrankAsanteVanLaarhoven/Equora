from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=__import__('os').getenv('BROWSER_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport=dict(width=390,height=844))
 p.set_default_timeout(3500)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:print(m.text[:180]) if m.type=='error' else None)
 p.goto(Path('dist/index.html').resolve().as_uri())
 p.locator('[data-a="guest"]').click()
 p.locator('[name=birth]').fill('1990-04-23');p.locator('#guestAge button').click()
 p.wait_for_timeout(900)
 print(errors,p.locator('body').inner_text()[:200])
 def act(s):p.locator('[data-a="'+s+'"]:visible').first.click()
 def fill(n,v):p.locator('[name="'+n+'"]:visible').last.fill(v)
 def submit():p.locator('dialog button[type=submit]').click()
 def choose(n,v):p.locator('[name="'+n+'"]').select_option(label=v)
 def tick(n):p.locator('[name="'+n+'"]').check()
 def text():return p.locator("main").inner_text()
 def popup():return p.locator("dialog").inner_text()
 def prefix(s):p.locator('[data-a^="'+s+'"]').first.click()
 requests=[]
 def route(r):
  requests.append(r.request.url)
  if "gov.uk" in r.request.url:
   r.fulfill(json={"base_path":"/self-assessment-tax-returns","title":"Tax guide","public_updated_at":"2026-01-02T00:00:00Z"},headers={"Access-Control-Allow-Origin":"*"})
  else:
   r.fulfill(body="### 10 December 2026\n\n#### Test API\n\nSandbox <b>demo</b>",headers={"Access-Control-Allow-Origin":"*"})
 p.route("**/*",route)
 act('tools');act('life:tax');act('hmrcUpdates')
 assert 'External connections are off' in popup() and not requests
 p.locator('dialog [data-a=settings]').click();p.locator('[name=offline]').uncheck();submit()
 act('tools');act('life:tax');act('hmrcUpdates');act('hmrcRefresh')
 p.wait_for_selector("#hmrcResults strong")
 assert 'Sandbox <b>demo</b>' in popup() and '2026-01-02' in popup() and len(requests)==2 and not errors
 assert not p.locator('#hmrcResults b').count()
 assert p.evaluate("document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth+1")
 print('HMRC public flow passed')
 b.close()

"""Live opt-in test. Uses only public offers, no account data."""
import os,threading
from workstation.offers import Preview,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
server=ThreadingHTTPServer(('127.0.0.1',4726),Preview)
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as w:
  b=w.chromium.launch(executable_path=os.getenv('BROWSER_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
  p=b.new_page(viewport=dict(width=390,height=844))
  p.set_default_timeout(18000)
  p.on("pageerror",lambda e:print(e))
  p.goto('http://127.0.0.1:4726/')
  p.locator('[data-a="guest"]').click()
  p.locator('[name=birth]').fill('1990-04-23');p.locator('#guestAge button').click()
  def act(s):p.locator('[data-a="'+s+'"]:visible').first.click()
  act('settings');p.locator('[name=offline]').uncheck();p.locator('dialog button[type=submit]').click()
  act('living:offer')
  for g in ['Groceries','Gyms','Eating out','Children','Days out','Holidays']:
   if g!='Groceries':act('group6:'+g)
   p.wait_for_function("""() => !document.querySelector('#fresh6').textContent.includes('Looking for')""")
   print(g,p.locator('#fresh6').inner_text()[:80],p.locator('[data-a^="result6:"]').count(),flush=True)
   assert p.locator('#fresh6 [data-a^="result6:"]').count()
  act('watch6');p.locator('[name=group]').select_option(label='Groceries');p.locator('dialog button[type=submit]').click()
  p.wait_for_function("() => document.querySelector('#watchResult')?.textContent.includes('Checked')")
  act('matches6');assert p.locator('[data-a^=\"result6:\"]').count()
  act('watch6');act('stop6');print('Watch passed')
  b.close()
finally:
 server.shutdown()

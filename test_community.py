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
 p.on('request',lambda r: requests.append(r.url))
 p.evaluate("""() => {
 window.watchCount=0;window.stopCount=0;
 let fix={coords:{latitude:51.512345,longitude:-0.121234,accuracy:13},timestamp:Date.now()}
 navigator.geolocation.getCurrentPosition=ok=>ok(fix)
 navigator.geolocation.watchPosition=ok=>{window.watchCount++;ok(fix);return 9}
 navigator.geolocation.clearWatch=id=>{if(id===9)window.stopCount++}
 navigator.share=async o=>{window.sent=o.text}
 }""")
 act('aid:home');act('aid:abuse');assert '55 when prompted' in popup()
 assert '0808 802 1414' in popup()
 act('aid:hide');assert p.locator('#curtain').is_visible()
 act('aid:resume');assert not p.locator('dialog').is_visible()
 fill('q','domestic abuse');p.locator('#ask .action').click()
 assert p.locator('#ask input').input_value()==''
 act('close');act('tools');act('life:places');act('geo:follow')
 p.get_by_text('accuracy about',exact=False).wait_for()
 assert not requests,requests
 act('geo:preview')
 assert p.evaluate("stopCount")==1 and p.evaluate("window.sent===undefined")
 act('geo:share');assert '51.512' in p.evaluate('window.sent')
 act('close');act('life:places');assert 'No position' in popup()
 act('geo:follow');act('aid:hide');assert p.evaluate('stopCount')==2
 act('aid:resume');act('life:away');act('local:trip');assert 'pet care' in p.locator('[name=note]').input_value()
 act('close');act('life:trades');act('local:work:2');assert p.locator('[name=v0]').input_value()=='Electrician'
 act('close');act('life:exchange');act('editLife:exchange')
 fill('title','Desk');fill('v3','North side');fill('note','PRIVATE 777');submit()
 prefix('editLife:exchange:');prefix('market:card:')
 item=p.locator('#itemText').input_value()
 assert 'Desk' in item and 'PRIVATE' not in item
 act('close');act('life:exchange');act('market:import');fill('item',item);submit()
 assert p.locator('[name=title]').input_value()=='Desk'
 act('close');act('life:incident');act('editLife:incident');fill('title','Sample');fill('v2','Example note');submit()
 prefix('editLife:incident:');prefix('summaryIncident:');assert 'Example note' in p.locator('dialog textarea').input_value()
 act('close');act('settings');p.locator('[name=offline]').uncheck();submit()
 p.route('https://data.police.uk/**',lambda r:r.fulfill(json=[dict(month='2026-06',category='robbery')],headers={'Access-Control-Allow-Origin':'*'}))
 p.route('https://gibs.earthdata.nasa.gov/**',lambda r:r.fulfill(body=__import__('base64').b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aFJcAAAAASUVORK5CYII='),content_type='image/png'))
 p.route('https://www.openstreetmap.org/**',lambda r:r.fulfill(body='<html>mock street</html>',content_type='text/html'))
 act('life:places');act('geo:once');act('geo:crime');p.get_by_text('robbery',exact=False).wait_for()
 act('geo:road');assert 'embed.html' in p.locator('#layer iframe').get_attribute('src')
 act('geo:sat');p.locator('#earth img.leaflet-tile-loaded').first.wait_for()
 act('close');act('vault');act('setup')
 fill('email','sample@example.org');fill('mobile','+442079460123')
 for n in ['pass','again']:fill(n,'Community-test-5')
 submit();p.wait_for_selector('[data-a="upload"]');p.reload();p.wait_for_selector('#login')
 act('aid:home');assert not p.locator('[data-a="life:places"]').is_visible()
 act('aid:medical');assert 'Northern Ireland' in popup()
 act('close');assert p.locator('#login').is_visible()
 assert not errors,errors
 print('Community workflow passed')
 b.close()

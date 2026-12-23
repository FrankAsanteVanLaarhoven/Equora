"""Loopback-only preview. Forwards fixed public RSS and HMRC resources, without household inputs."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import time, urllib.request, urllib.parse
from threading import Lock
feeds = {'groceries','restaurant','gym','days-out','kids','travel'}
ONS_SOURCES = {
    'prices': 'https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/consumerpriceinflation/latest',
    'earnings': 'https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/bulletins/averageweeklyearningsingreatbritain/latest',
}
cache = {}
lock = Lock()
class SameSite(urllib.request.HTTPRedirectHandler):
 def redirect_request(self,req,fp,code,msg,hdrs,newurl):
  u=urllib.parse.urlsplit(newurl)
  if u.scheme!='https' or u.netloc!='www.hotukdeals.com': raise ValueError()
  return super().redirect_request(req,fp,code,msg,hdrs,newurl)
def get_feed(tag):
 if tag not in feeds: raise ValueError()
 with lock:
  if tag not in cache or time.monotonic()-cache[tag][0]>900:
   req=urllib.request.Request('https://www.hotukdeals.com/rss/tag/'+tag,headers={'User-Agent':'Equora local feed reader/0.6'})
   with urllib.request.build_opener(SameSite).open(req,timeout=10) as res:
    body=res.read(1500001)
    if len(body)>1500000 or b'<rss' not in body:raise ValueError()
    cache[tag]=(time.monotonic(),body)
  return cache[tag][1]
from urllib.request import HTTPRedirectHandler, Request, build_opener

SOURCES = {
    "guide": "https://www.gov.uk/api/content/self-assessment-tax-returns",
    "changes": "https://raw.githubusercontent.com/hmrc/income-tax-mtd-changelog/main/README.md",
}
LIMIT = 1_500_000


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def read_public(key):
    request = Request(SOURCES[key], headers={"User-Agent": "Equora-Public-Updates/1"})
    with build_opener(NoRedirect()).open(request, timeout=8) as response:
        content = response.read(LIMIT + 1)
        if response.status != 200 or len(content) > LIMIT:
            raise ValueError("Unexpected response")
        return content.decode("utf-8")


def read_ons(key):
    if key not in ONS_SOURCES:
        raise ValueError("Unknown ONS release")
    request = Request(ONS_SOURCES[key], headers={"User-Agent": "Equora public ONS release reader/0.7"})
    with build_opener(NoRedirect()).open(request, timeout=10) as response:
        content = response.read(300001)
        if response.status != 200 or len(content) > 300000 or b"<html" not in content.lower():
            raise ValueError("Unexpected ONS response")
        return content

class Preview(BaseHTTPRequestHandler):
 def do_GET(self):
  if self.headers.get('Host')!='127.0.0.1:4726':return self.send_error(403)
  if self.path=='/':
   body=(Path(__file__).resolve().parents[1]/'dist/index.html').read_bytes()
   mime='text/html'
  elif self.path in ('/hmrc/guide','/hmrc/changes'):
   if self.headers.get('X-Equora')!='feed':return self.send_error(403)
   try:body=read_public(self.path.split('/')[-1]).encode('utf-8')
   except (OSError,ValueError):return self.send_error(502)
   mime='text/plain'
  elif self.path in ('/ons/prices','/ons/earnings'):
   if self.headers.get('X-Equora')!='feed':return self.send_error(403)
   try:body=read_ons(self.path.split('/')[-1])
   except (OSError,ValueError):return self.send_error(502)
   mime='text/html'
  elif self.path.startswith('/offers/') and self.path[8:] in feeds:
   if self.headers.get('X-Equora')!='feed':return self.send_error(403)
   try:body=get_feed(self.path[8:])
   except Exception:return self.send_error(502)
   mime='application/rss+xml'
  else:return self.send_error(404)
  self.send_response(200)
  self.send_header('Content-Type',mime+'; charset=utf-8')
  self.send_header('X-Content-Type-Options','nosniff')
  self.send_header('Cache-Control','no-store')
  self.send_header('Content-Length',str(len(body)))
  self.end_headers()
  self.wfile.write(body)
if __name__=='__main__':
 import sys, webbrowser
 with ThreadingHTTPServer(('127.0.0.1',4726),Preview) as server:
  print('Equora http://127.0.0.1:4726/',flush=True)
  if '--open' in sys.argv:
   webbrowser.open('http://127.0.0.1:4726/')
  try:server.serve_forever()
  except KeyboardInterrupt:pass

"""Loopback-only preview. Forwards only six public RSS paths, without household inputs."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import time, urllib.request, urllib.parse
from threading import Lock
feeds = {'groceries','restaurant','gym','days-out','kids','travel'}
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
class Preview(BaseHTTPRequestHandler):
 def do_GET(self):
  if self.headers.get('Host')!='127.0.0.1:4726':return self.send_error(403)
  if self.path=='/':
   body=(Path(__file__).resolve().parents[1]/'dist/index.html').read_bytes()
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

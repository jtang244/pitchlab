from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from threading import Lock,Timer
import webbrowser
from separate import base,sr,length,np,separate
from isolation import isolate
origin='http://127.0.0.1:18746'
gate=Lock()
class Studio(BaseHTTPRequestHandler):
 def do_GET(self):
  if self.headers.get('Host')!=origin[7:] or self.path!='/':return self.send_error(404)
  self.reply('text/html; charset=utf-8',(base/'Pitchlab.html').read_bytes())
 def reply(self,kind,data):
  self.send_response(200)
  self.send_header('Content-Type',kind)
  self.send_header('Content-Length',str(len(data)))
  self.send_header('X-Frame-Options','DENY')
  self.send_header('Cache-Control','no-store')
  self.end_headers()
  self.wfile.write(data)
 def do_POST(self):
  if (self.path!='/split' or self.headers.get('Origin')!=origin or self.headers.get('Host')!=origin[7:] or
   self.headers.get('Content-Length')!=str(length*8) or self.headers.get('Content-Type')!='application/octet-stream'):
   return self.send_error(403)
  samples=np.frombuffer(self.rfile.read(length*8),dtype='<f4').reshape(2,length)
  with gate:
   parts=isolate(separate(samples).mean(1))
  self.reply('application/octet-stream',parts.astype('<f4').tobytes())
if __name__=='__main__':
 server=ThreadingHTTPServer(('127.0.0.1',18746),Studio)
 print('Pitchlab Studio is running at',origin,'   Close this window to stop.')
 if __import__('sys').argv[1:]==['--open']:Timer(.4,webbrowser.open,args=(origin,)).start()
 server.serve_forever()

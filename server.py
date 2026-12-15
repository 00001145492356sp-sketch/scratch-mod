from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent
os.chdir(ROOT)

server = ThreadingHTTPServer(("127.0.0.1", 4173), SimpleHTTPRequestHandler)
print("Scratch Mod disponível em http://localhost:4173")
server.serve_forever()

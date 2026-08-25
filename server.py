"""Server lokal opsional untuk melihat website tanpa konfigurasi tambahan."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os

ROOT = Path(__file__).parent
os.chdir(ROOT)
print("Buka http://localhost:8000")
ThreadingHTTPServer(("localhost", 8000), SimpleHTTPRequestHandler).serve_forever()
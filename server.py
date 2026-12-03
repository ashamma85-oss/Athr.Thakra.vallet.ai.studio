#!/usr/bin/env python3
"""
Python HTTP server for Athr Thakra (أثر ذكرى) - Memory Wallet.
Serves the production built HTML, CSS, JavaScript, and media assets
with Single Page Application (SPA) fallback routing.
"""

import http.server
import os
import socketserver
import sys
from pathlib import Path

# Directory where built HTML/assets live
BASE_DIR = Path(__file__).resolve().parent
DIST_DIR = BASE_DIR / "dist"

# Default port
PORT = int(os.environ.get("PORT", 3000))
HOST = "0.0.0.0"


class SPAHandler(http.server.SimpleHTTPRequestHandler):
    """HTTP request handler with SPA fallback to index.html."""

    def __init__(self, *args, **kwargs):
        # Serve from dist/ directory if it exists, otherwise project root
        directory = str(DIST_DIR) if DIST_DIR.exists() else str(BASE_DIR)
        super().__init__(*args, directory=directory, **kwargs)

    def do_GET(self):
        # Resolve target file path
        target_path = Path(self.directory) / self.path.lstrip("/").split("?")[0]

        # SPA routing: if path doesn't point to an existing file and is not an asset, serve index.html
        if not target_path.exists() and not self.path.startswith("/assets/"):
            self.path = "/index.html"

        return super().do_GET()

    def end_headers(self):
        # Add caching headers and CORS
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def guess_type(self, path):
        # Ensure correct MIME types for modern web assets
        if path.endswith(".js"):
            return "application/javascript"
        if path.endswith(".css"):
            return "text/css"
        if path.endswith(".mp4"):
            return "video/mp4"
        if path.endswith(".jpeg") or path.endswith(".jpg"):
            return "image/jpeg"
        if path.endswith(".png"):
            return "image/png"
        if path.endswith(".svg"):
            return "image/svg+xml"
        if path.endswith(".json"):
            return "application/json"
        return super().guess_type(path)


def run_server():
    # If dist/ does not exist, build it
    if not (DIST_DIR / "index.html").exists():
        print("dist/ not found, building production bundle...")
        os.system("npm run build")

    class ReusableTCPServer(socketserver.TCPServer):
        allow_reuse_address = True

    with ReusableTCPServer((HOST, PORT), SPAHandler) as httpd:
        print(f"=================================================")
        print(f" Athr Thakra (أثر ذكرى) Python Web Server")
        print(f" Serving from: {DIST_DIR if DIST_DIR.exists() else BASE_DIR}")
        print(f" Running at:   http://{HOST}:{PORT}")
        print(f"=================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server...")
            httpd.server_close()


if __name__ == "__main__":
    run_server()

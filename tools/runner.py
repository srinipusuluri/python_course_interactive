#!/usr/bin/env python3
"""Tiny local code runner for the PyPath portal.

The portal's lesson viewer posts {code, stdin, timeout} here and shows the
program's stdout/stderr. It only ever runs code the student typed in the page,
with the Python interpreter found on this machine.

Start it from the course folder:
    python3 tools/runner.py

It picks a free port (8770 and up) and writes tools/runner.json so the portal
can find it. The console in the lesson page shows "ready" once it is up.
"""
import json
import os
import json as _json
import subprocess
import sys
import tempfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

MAX_CODE = 200_000
DEFAULT_TIMEOUT = 15


class Handler(BaseHTTPRequestHandler):
    def _cors(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS, GET')

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self._cors()
        self.end_headers()
        self.wfile.write(json.dumps({'ok': True, 'runner': 'pypath', 'python': sys.executable}).encode())

    def do_POST(self):
        try:
            length = int(self.headers.get('Content-Length') or 0)
            if length > MAX_CODE * 2:
                raise ValueError('code too large')
            body = json.loads(self.rfile.read(length) or b'{}')
            code = str(body.get('code') or '')
            stdin = str(body.get('stdin') or '')
            timeout = float(body.get('timeout') or DEFAULT_TIMEOUT)
            timeout = max(1.0, min(timeout, 60.0))
        except Exception as err:
            self._reply(400, {'ok': False, 'error': f'bad request: {err}'})
            return

        with tempfile.TemporaryDirectory(prefix='pypath_') as tmp:
            path = os.path.join(tmp, 'main.py')
            with open(path, 'w', encoding='utf-8') as fh:
                fh.write(code)
            env = dict(os.environ, PYTHONIOENCODING='utf-8', PYTHONUNBUFFERED='1')
            try:
                proc = subprocess.run(
                    [sys.executable, '-I', path],
                    input=stdin,
                    capture_output=True,
                    text=True,
                    timeout=timeout,
                    cwd=tmp,
                    env=env,
                )
                self._reply(200, {
                    'ok': True,
                    'stdout': proc.stdout,
                    'stderr': proc.stderr,
                    'exit': proc.returncode,
                    'timeout': False,
                })
            except subprocess.TimeoutExpired as err:
                self._reply(200, {
                    'ok': True,
                    'stdout': (err.stdout or '') if isinstance(err.stdout, str) else '',
                    'stderr': f'⏱ Stopped after {timeout:g}s — the program was still running.',
                    'exit': None,
                    'timeout': True,
                })
            except Exception as err:
                self._reply(200, {'ok': True, 'stdout': '', 'stderr': f'Runner error: {err}', 'exit': None, 'timeout': False})

    def _reply(self, status, payload):
        data = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(data)))
        self._cors()
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, fmt, *args):  # keep the console quiet
        pass


def main():
    wanted = int(sys.argv[1]) if len(sys.argv) > 1 else 8770
    server = None
    for port in range(wanted, wanted + 20):
        try:
            server = ThreadingHTTPServer(('127.0.0.1', port), Handler)
            break
        except OSError:
            continue
    if server is None:
        print('No free port between', wanted, 'and', wanted + 19, file=sys.stderr)
        sys.exit(1)
    port = server.server_address[1]
    here = os.path.dirname(os.path.abspath(__file__))
    with open(os.path.join(here, 'runner.json'), 'w', encoding='utf-8') as fh:
        _json.dump({'port': port, 'python': sys.executable}, fh)
    print(f'PyPath runner listening on http://127.0.0.1:{port} (python: {sys.executable})', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()

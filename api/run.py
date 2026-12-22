#!/usr/bin/env python3
"""Run a snippet of Python for the PyPath portal.

The portal's local web server runs this file for every POST to /api/run.py:
    {"code": "...", "stdin": "..."}

It uses this machine's own python3, in a throwaway temp folder, with a timeout,
so nothing needs installing and nothing leaves the computer.
"""
import json
import os
import subprocess
import sys
import tempfile

TIMEOUT = 15


def reply(status, payload):
    data = json.dumps(payload).encode()
    out = sys.stdout.buffer
    out.write(f'Status: {status}\r\n'.encode())
    out.write(b'Content-Type: application/json\r\n')
    out.write(b'Access-Control-Allow-Origin: *\r\n')
    out.write(f'Content-Length: {len(data)}\r\n\r\n'.encode())
    out.write(data)
    out.flush()


def main():
    try:
        length = int(os.environ.get('CONTENT_LENGTH') or 0)
        raw = sys.stdin.buffer.read(length) if length else b'{}'
        body = json.loads(raw or b'{}')
        code = str(body.get('code') or '')
        stdin_data = str(body.get('stdin') or '')
        timeout = max(1.0, min(float(body.get('timeout') or TIMEOUT), 60.0))
    except Exception as err:
        reply(400, {'ok': False, 'error': f'bad request: {err}'})
        return

    with tempfile.TemporaryDirectory(prefix='pypath_') as tmp:
        path = os.path.join(tmp, 'main.py')
        with open(path, 'w', encoding='utf-8') as fh:
            fh.write(code)
        env = dict(os.environ, PYTHONIOENCODING='utf-8', PYTHONUNBUFFERED='1',
                   PYTHONDONTWRITEBYTECODE='1')
        try:
            proc = subprocess.run([sys.executable, '-I', path], input=stdin_data,
                                  capture_output=True, text=True, timeout=timeout,
                                  cwd=tmp, env=env)
            reply(200, {'ok': True, 'stdout': proc.stdout, 'stderr': proc.stderr,
                        'exit': proc.returncode, 'timeout': False})
        except subprocess.TimeoutExpired as err:
            out = err.stdout if isinstance(err.stdout, str) else ''
            reply(200, {'ok': True, 'stdout': out,
                        'stderr': f'Stopped after {timeout:g}s - the program was still running.',
                        'exit': None, 'timeout': True})
        except Exception as err:
            reply(200, {'ok': True, 'stdout': '', 'stderr': f'Runner error: {err}',
                        'exit': None, 'timeout': False})


if __name__ == '__main__':
    main()

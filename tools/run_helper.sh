#!/bin/sh
# Starts the PyPath Python helper once, in the background, if it is not running.
if curl -s -m 1 http://127.0.0.1:8770/ | grep -q pypath; then exit 0; fi
cd "$(dirname "$0")/.." || exit 1
nohup python3 tools/runner.py >> /tmp/pypath_runner.log 2>&1 &
sleep 0.5
exit 0

#!/bin/bash
set -eu
cd "$(dirname "$0")"
command -v python3 >/dev/null || { echo "Python 3 is required. No installation performed."; exit 1; }
test -r dist/index.html || { echo "Use the release ZIP with dist/index.html, or build from source first."; exit 1; }
echo 'Equora runs on this Mac only. Leave this window open during use. Press Control-C to stop.'
exec python3 workstation/offers.py --open

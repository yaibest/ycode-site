#!/bin/sh
# The whole build, as CI does it, from a ycode checkout beside this one: its changelog and credits, the newest release,
# the media (tools/site/media.py --publish's output, served from static/media), Hugo, Pagefind, the checks.
#   scripts/build.sh [../ycode]          then: hugo server, or open public/ through any static server
set -e
HERE=$(cd "$(dirname "$0")/.." && pwd)
YC=${1:-$HERE/../ycode}
cd "$HERE"
python3 -I scripts/sync-from-ycode.py --ycode "$YC"
python3 -I scripts/fetch-releases.py
scripts/sync-media.sh "$YC/tmp/site-media/web"
hugo --gc --minify --quiet
npx -y pagefind@1.3.0 --site public > /dev/null
python3 -I scripts/check.py public

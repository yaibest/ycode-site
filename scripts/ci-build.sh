#!/bin/sh
# The website's whole build, the same in CI (.github/workflows/site.yml) and on a computer (scripts/build.sh):
#   scripts/ci-build.sh --ycode <ycode checkout> (--media <media.tar> | --media-dir <dir>) [--base-url <url>]
# From the ycode checkout: its changelog and credits; GitHub: the newest release (YCODE_REPO, GITHUB_TOKEN);
# the media (ycode's tools/site/media.py --publish, as published by tools/site/publish-media.sh): into static/media and
# data/media.json. Then Hugo, Pagefind, and the checks (scripts/check.py); the site is in public/.
set -eu
HERE=$(cd "$(dirname "$0")/.." && pwd)
YC=""; TAR=""; DIR=""; BASE=""
while [ $# -gt 0 ]; do
    case $1 in
        --ycode) YC=$2; shift 2 ;; --media) TAR=$2; shift 2 ;; --media-dir) DIR=$2; shift 2 ;; --base-url) BASE=$2; shift 2 ;;
        *) echo "ci-build: unknown argument $1" >&2; exit 2 ;;
    esac
done
[ -n "$YC" ] && { [ -n "$TAR" ] || [ -n "$DIR" ]; } || { echo "usage: $0 --ycode <dir> (--media <tar> | --media-dir <dir>) [--base-url <url>]" >&2; exit 2; }
cd "$HERE"
python3 -I scripts/sync-from-ycode.py --ycode "$YC"
python3 -I scripts/fetch-releases.py
rm -rf static/media && mkdir -p static/media
if [ -n "$TAR" ]; then tar -C static/media -xf "$TAR"; else cp -R "$DIR"/. static/media/; fi
mv static/media/media.json data/media.json
echo "ci-build: media $(du -sh static/media | cut -f1)"
rm -rf public
if [ -n "$BASE" ]; then hugo --gc --minify --quiet --baseURL "$BASE"; else hugo --gc --minify --quiet; fi
npx -y pagefind@1.3.0 --site public > /dev/null
python3 -I scripts/check.py public

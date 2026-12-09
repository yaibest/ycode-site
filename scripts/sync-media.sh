#!/bin/sh
# For a preview: the screenshots and videos tools/site/media.py --publish made in the ycode repository, served from
# static/media (the deployed site takes them from params.mediaBase, the bucket), and their list as data/media.json.
set -e
HERE=$(cd "$(dirname "$0")/.." && pwd)
WEB=${1:-$HERE/../ycode/tmp/site-media/web}
[ -f "$WEB/media.json" ] || { echo "sync-media: no $WEB/media.json (run tools/site/media.py --publish in ycode)" >&2; exit 1; }
rm -rf "$HERE/static/media" && mkdir -p "$HERE/static/media"
for l in zh en; do [ -d "$WEB/$l" ] && { cp -cR "$WEB/$l" "$HERE/static/media/" 2>/dev/null || cp -R "$WEB/$l" "$HERE/static/media/"; }; done
cp "$WEB/media.json" "$HERE/data/media.json"
echo "sync-media: $(du -sh "$HERE/static/media" | cut -f1) into static/media"

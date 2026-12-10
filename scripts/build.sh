#!/bin/sh
# The whole build on this computer, as CI does it, from a ycode checkout beside this one and the media its
# tools/site/media.py --publish made there:  scripts/build.sh [../ycode]     then: hugo server, or serve public/
set -e
HERE=$(cd "$(dirname "$0")/.." && pwd)
YC=${1:-$HERE/../ycode}
exec "$HERE/scripts/ci-build.sh" --ycode "$YC" --media-dir "$YC/tmp/site-media/web"

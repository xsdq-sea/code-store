#!/usr/bin/env bash
set -euo pipefail

dist=${1:-dist}
stage=$(mktemp -d)
trap 'rm -rf -- "$stage"' EXIT

mkdir -p "$stage/site" "$stage/server/node_modules"
cp -R "$dist"/. "$stage/site/"
rm -f "$stage/site/ws.js" "$stage/site/sse.js" "$stage/site/report.html"
cp public/ws.js public/sse.js "$stage/server/"
cp -R node_modules/ws "$stage/server/node_modules/"
COPYFILE_DISABLE=1 tar -czf - -C "$stage" site server

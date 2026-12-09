#!/usr/bin/env bash
# Build the page in a throwaway Node container and swap the output into dist/,
# which the node's Caddy serves straight from this checkout (caddy/sites/).
# The live dist/ is only replaced once a build has fully succeeded.
set -euo pipefail
cd "$(dirname "$0")/.."

rm -rf dist.new dist.old
docker run --rm -v "$PWD":/src -w /src node:20-alpine \
  sh -c 'npm ci --no-audit --no-fund && npm run build -- --outDir dist.new'

[ -d dist ] && mv dist dist.old
cp site-settings.json environment.json dist.new/
[ -d media ] && cp -r media dist.new/
mv dist.new dist
rm -rf dist.old

# Pick up a changed caddy/sites/ file. Validate first: a bad file must not
# take down every other site on the shared proxy.
if docker exec voiceapp-caddy caddy validate --config /etc/caddy/Caddyfile >/dev/null 2>&1; then
  docker exec voiceapp-caddy caddy reload --config /etc/caddy/Caddyfile
else
  echo "caddy config does not validate; proxy left as it was" >&2
  exit 1
fi

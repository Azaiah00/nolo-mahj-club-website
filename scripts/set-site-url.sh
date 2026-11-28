#!/usr/bin/env bash
# Netlify build step: writes this deploy's real address into the link-preview,
# canonical, sitemap and robots tags. Production uses $URL (your custom domain
# once you add one, otherwise the .netlify.app address). Deploy previews and
# branch deploys use their own address, so their preview cards work too.
set -euo pipefail
if [ "${CONTEXT:-}" = "production" ]; then SITE="${URL:-}"; else SITE="${DEPLOY_PRIME_URL:-${URL:-}}"; fi
if [ -z "$SITE" ]; then echo "No Netlify URL found; leaving __SITE_URL__ placeholders." >&2; exit 0; fi
SITE="${SITE%/}"
for f in *.html sitemap.xml robots.txt; do
  [ -f "$f" ] && sed -i "s#__SITE_URL__#${SITE}#g" "$f"
done
echo "Site URL set to ${SITE}"

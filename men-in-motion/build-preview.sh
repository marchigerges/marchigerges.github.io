#!/usr/bin/env bash
# Builds the noindex review mock into ../men-in-motion-preview (served at marchilino.com/men-in-motion-preview/).
set -euo pipefail
cd "$(dirname "$0")"
NEXT_PUBLIC_BASE_PATH=/men-in-motion-preview \
NEXT_PUBLIC_SITE_URL=https://marchilino.com/men-in-motion-preview \
NEXT_PUBLIC_SHOW_PLACEHOLDERS=true \
NEXT_PUBLIC_NOINDEX=true \
npx next build
rm -rf ../men-in-motion-preview && cp -r out ../men-in-motion-preview

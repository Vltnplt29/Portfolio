#!/usr/bin/env bash
# Exporte les visuels LinkedIn en PNG avec Chrome headless.
set -euo pipefail
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
SRC="$(cd "$(dirname "$0")" && pwd -W)"
OUT="$SRC/.."
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=4000 \
  --force-device-scale-factor="$4" --window-size="$2" --screenshot="$OUT/$3" "file:///$SRC/$1" 2>/dev/null; echo "ok $3"; }
shot banner.html 1584,396 banniere-linkedin.png 1
shot "featured.html?id=praxcard" 1200,627 featured-praxcard.png 1
shot "featured.html?id=finwise" 1200,627 featured-finwise.png 1
shot "featured.html?id=panda" 1200,627 featured-panda-wallet.png 1

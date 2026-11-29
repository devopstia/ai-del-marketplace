#!/usr/bin/env bash
# Build dist/k9s-lab.zip (what students download). Sources only; dist/ is never included.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf dist && mkdir -p dist/k9s-lab
cp -r README.md COMMANDS.md setup.sh reset-broken.sh second-context.sh cleanup.sh manifests scenarios k9s dist/k9s-lab/
(cd dist && zip -qr -X k9s-lab.zip k9s-lab && rm -rf k9s-lab)
echo "dist/k9s-lab.zip: $(du -h dist/k9s-lab.zip | cut -f1)"

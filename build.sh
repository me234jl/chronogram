#!/bin/bash
set -e
rm -rf dist
mkdir dist
npx --yes esbuild script.js sky.js globe.js --bundle --splitting --format=esm --minify --external:https://* --outdir=dist
npx --yes esbuild style.css --minify --outfile=dist/style.css
cp index.html dist/
[ -f manifest.webmanifest ] && cp manifest.webmanifest dist/
cp *.png dist/ 2>/dev/null || true

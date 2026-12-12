#!/usr/bin/env sh
# Build the zip to upload to the Chrome Web Store.
set -e
cd "$(dirname "$0")/.."
VERSION=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' extension/manifest.json)
mkdir -p dist
rm -f "dist/calm-feed-$VERSION.zip"
(cd extension && zip -qr "../dist/calm-feed-$VERSION.zip" . -x '.*')
echo "dist/calm-feed-$VERSION.zip"

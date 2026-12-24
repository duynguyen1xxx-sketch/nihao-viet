#!/bin/sh
# Gom file của app vào www/ (dùng cho Cloudflare Pages và Capacitor)
cd "$(dirname "$0")" && rm -rf www && mkdir www
cp -r index.html privacy.html manifest.webmanifest sw.js css js data assets www/
printf '/sw.js\n  Cache-Control: no-cache\n/js/*\n  Cache-Control: no-cache\n/data/*\n  Cache-Control: no-cache\n/assets/video/*\n  Cache-Control: public, max-age=604800\n' > www/_headers
du -sh www; find www -type f | wc -l

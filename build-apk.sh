#!/bin/sh
# Build APK bản thử: sh build-apk.sh  -> ban-build/NiHaoViet-thu.apk
# JDK và Android SDK nằm ở C:/Users/WINDOWS/AndroidDev (cài 17/12/2026)
cd "$(dirname "$0")" && sh build-web.sh >/dev/null && rm -rf www/assets/video && npx cap sync android >/dev/null || exit 1
export JAVA_HOME="C:/Users/WINDOWS/AndroidDev/jdk-21.0.13.1+2"
(cd android && ./gradlew.bat assembleDebug --no-daemon -q) || exit 1
mkdir -p ban-build && cp android/app/build/outputs/apk/debug/app-debug.apk ban-build/NiHaoViet-thu.apk && ls -la ban-build/NiHaoViet-thu.apk
# dọn thư mục build của plugin (đường dẫn quá dài làm hỏng công cụ quét thư mục)
rm -rf node_modules/@capacitor*/*/android/build

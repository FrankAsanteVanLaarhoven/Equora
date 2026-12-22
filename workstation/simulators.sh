#!/bin/bash
# Equora only. Run "check" first. No dependency installs in check mode.
set -eu
cd "$(dirname "$0")/.."
mode=${1:-check}
if [ "$(uname -s)" != Darwin ]; then echo 'Run this on the Mac with Xcode and Android Studio.' >&2; exit 2; fi
export PATH="$PATH:$HOME/Library/Android/sdk/platform-tools:$HOME/Library/Android/sdk/emulator"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
if [ -z "${JAVA_HOME:-}" ] && [ -d "/Applications/Android Studio.app/Contents/jbr/Contents/Home" ]; then
 export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
fi
get_iphones(){ xcrun simctl list devices booted -j | python3 -c 'import sys,json; print("\n".join(d["udid"] for group in json.load(sys.stdin)["devices"].values() for d in group if d["name"].startswith("iPhone") and d["state"]=="Booted"))'; }
get_emulators(){ adb devices | awk '$1~/^emulator-[0-9]+$/ && $2=="device"{print $1}'; }
case "$mode" in
check)
 sh workstation/check.sh
 xcodebuild -version || true
 command -v adb || true
 command -v emulator || true
 get_iphones || true
 if command -v adb >/dev/null; then adb version; fi
 if [ -x node_modules/.bin/cap ]; then echo 'Project modules present'; else echo 'Project dependencies missing. Inspect package-lock.json before npm ci.'; fi
 exit 0;;
ios|android) ;;
*) echo 'Usage: bash workstation/simulators.sh check|ios|android';exit 2;;
esac
[ -x node_modules/.bin/cap ] || { echo 'Missing project modules. Check first, then run npm ci from this folder.';exit 2; }
if [ "$mode" = ios ]; then
 udid="${IOS_UDID:-$(get_iphones)}"
 [[ "$udid" =~ ^[0-9A-Fa-f-]{36}$ ]] && get_iphones | grep -Fxq "$udid" || { echo 'Start one iPhone in Simulator or set IOS_UDID to a booted iPhone.';exit 2; }
 command -v pod >/dev/null || { echo 'CocoaPods is required.';exit 2; }
else
 serial="${ANDROID_SERIAL:-$(get_emulators)}"
 [[ "$serial" =~ ^emulator-[0-9]+$ ]] && get_emulators | grep -Fxq "$serial" || { echo 'Start one emulator or set ANDROID_SERIAL to its emulator- number.';exit 2; }
 [ -d "$ANDROID_HOME/platforms/android-35" ] || { echo 'Android SDK 35 was not found.';exit 2; }
fi
npm test
npm run build
node_modules/.bin/cap sync "$mode"
if [ "$mode" = ios ]; then
 xcodebuild -workspace ios/App/App.xcworkspace -scheme App -configuration Debug -sdk iphonesimulator -destination "platform=iOS Simulator,id=$udid" -derivedDataPath "$PWD/.sim-build" CODE_SIGNING_ALLOWED=NO build
 xcrun simctl install "$udid" .sim-build/Build/Products/Debug-iphonesimulator/App.app
 pid=$(xcrun simctl launch "$udid" app.equora.local | awk "{print \$NF}")
 sleep 4
 xcrun simctl get_app_container "$udid" app.equora.local data >/dev/null
 xcrun simctl spawn "$udid" launchctl list | grep -F app.equora.local | grep -w "$pid"
 echo "Simulator process still running"
else
 (cd android && ./gradlew :app:assembleDebug)
 adb -s "$serial" install -r android/app/build/outputs/apk/debug/app-debug.apk
 adb -s "$serial" shell am start -W -n app.equora.local/.MainActivity
 sleep 4
 adb -s "$serial" shell pidof app.equora.local
 adb -s "$serial" shell dumpsys activity activities | grep -E "ResumedActivity|topResumedActivity" | grep -F app.equora.local
fi

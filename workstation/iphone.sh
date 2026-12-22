#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
mode=${1:-check}
case "$mode" in check|open|install) ;; *) echo "Use check, open or install"; exit 2;; esac
[ "$(uname -s)" = Darwin ] || { echo "Requires a Mac with Xcode."; exit 2; }
for tool in git node npm xcodebuild xcrun pod; do
  command -v "$tool" || { echo "Missing $tool. No system tools were installed."; exit 2; }
done
node -e 'if(+process.versions.node.split(".")[0]<20)throw Error("Requires Node 20 or later")'
xcodebuild -version
xcrun --sdk iphoneos --show-sdk-version
pod --version
df -h .
if [ "$mode" = check ]; then exit 0; fi
kind=${EQUORA_SIGNING:-personal}
case "$kind" in full|personal) ;; *) exit 2;; esac
if [ "$mode" = install ]; then
  [[ "${IOS_TEAM:-}" =~ ^[A-Z0-9]{10}$ ]] || { echo 'Set IOS_TEAM to your Xcode team ID or use open.'; exit 2; }
  xcrun --find devicectl
  phone=$(xcrun xcdevice list | node workstation/phone.mjs select "${IOS_UDID:-}")
fi
suffix=$(printf %s "$(id -un)" | shasum -a 256 | cut -c1-12)
bundle=${IOS_BUNDLE:-app.equora.dev$suffix}
stage=$(mktemp -d "$HOME/Equora-iOS.XXXXXXXX")
echo "Build folder $stage"
git archive HEAD | tar -x -C "$stage"
cd "$stage"
touch .phone-stage
node workstation/phone.mjs prepare "$bundle" "$kind"
npm ci --no-fund --no-audit
npm run build
export COCOAPODS_DISABLE_STATS=true
node_modules/.bin/cap sync ios
workspace=ios/App/App.xcworkspace
test -f "$workspace/contents.xcworkspacedata"
if [ "$mode" = open ]; then
  echo "Select App > Signing & Capabilities > Team, select your iPhone and press Run."
  open "$workspace"
  exit
fi
xcodebuild -workspace "$workspace" -scheme App -configuration Debug \
  -destination "platform=iOS,id=$phone" -derivedDataPath "$stage/Derived" \
  -allowProvisioningUpdates -allowProvisioningDeviceRegistration DEVELOPMENT_TEAM="$IOS_TEAM" build
app="$stage/Derived/Build/Products/Debug-iphoneos/App.app"
test "$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$app/Info.plist")" = "$bundle"
codesign --verify --deep --strict "$app"
xcrun devicectl device install app --device "$phone" "$app"
xcrun devicectl device process launch --device "$phone" "$bundle"
echo "Launch command succeeded. Check Equora on your phone before using any personal information."

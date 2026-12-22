# Equora 0.6.1 · iPhone development build

The ZIP contains the source and Git history in Equora.bundle. The launcher publishes that exact main commit to the public FrankAsanteVanLaarhoven/Equora repository using your Mac's Git credentials. It verifies the remote hash, never force pushes, and continues with local setup if the push fails. If GitHub needs authentication, use an existing Git credential manager or GitHub CLI on the Mac. Keep credentials out of chat and project files.

## Run on a Mac

1. Sign into Xcode under Settings → Accounts. Connect and unlock your iPhone, pair it in Xcode, and enable Developer Mode in Settings → Privacy & Security if prompted. Use a compatible iOS version supported by the installed Xcode. The app deployment target is iOS 15.5.
2. Unzip into a writable folder. Open Terminal there and run **bash Start-iPhone.command**. You can also type bash followed by a space and drag the command file onto Terminal, then press Return.
3. The launcher checks Git, Node 20+, npm, Xcode, the iPhone SDK, CocoaPods and available storage. It never installs system tools. It creates a fresh Equora-iOS folder in your home directory, installs project dependencies with npm ci and Capacitor sync, and opens the workspace. Internet access is required for packages and signing. No changes are made to Jarvis.
4. Select the blue App project, the App target, Signing & Capabilities, and your Team. Keep automatic signing on. Choose your physical phone as the run destination and press Command-R. If the generated identifier is taken, change it to a unique one in Xcode. Keep that identifier for future updates to preserve the same app container.
5. Check for the GitHub main verified line separately. Opening Xcode says nothing about whether GitHub accepted the push.

## Direct from a repository checkout

Run bash workstation/iphone.sh check for a read-only check, or bash workstation/iphone.sh open for Xcode. Builds use committed HEAD only. The script prints the fresh build directory. Reopen its ios/App/App.xcworkspace to reuse the pods and local signing settings.

For command-line installation with a configured signing account and a devicectl-compatible phone, set IOS_TEAM to the ten-character team ID in Terminal and run bash workstation/iphone.sh install. Setting IOS_TEAM also selects that path in Start-iPhone.command. This allows Xcode to provision the app and register the device, verifies the local signature, then requests installation and launch. If multiple iPhones are visible, specify IOS_UDID locally. IOS_BUNDLE overrides the default identifier. Never share your signing keys.

Personal builds omit both screening extensions. Set EQUORA_SIGNING=full only with signing support for App Groups and both extensions. Configure the group group.<bundle ID>.guard on App and Calls. Avoid using the same bundle ID for different screening configurations.

## Device acceptance checks

Use invented data. Verify launch, a reminder after backgrounding, locked workspace recovery after relaunch, refusal of camera and microphone permissions, and an offline restart. Check that personal builds explain unavailable call screening. No live entitlement submission or provider verification is part of these checks. A launch command alone does not establish device acceptance.

Apple references

- https://developer.apple.com/documentation/xcode/running-your-app-on-simulated-or-physical-devices
- https://developer.apple.com/documentation/xcode/interacting-with-devices-using-the-command-line

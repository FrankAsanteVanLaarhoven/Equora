# Equora Personal Team device check

Native Debug, iOS 15.5 minimum, iPhone 12 Pro Max, base a6b3a0f.
The phone copy uses local signing and omits Guard extensions. Run npm test
in source before phone preparation because signing tests require template IDs.

- PASS pod install --deployment (26 pods), xcodebuild clean build for generic iOS,
  codesign --verify --deep --strict, devicectl install and first launch.
  WebView loaded and CapacitorSQLite connected, opened, executed schema and
  returned an empty query. No private payloads retained in this record.
- PASS 53 Node tests including reminder logic and offline phrases. Chromium
  test_ui.py passed on matching embedded dist with invented data.
- BLOCKED device acceptance for Face ID, persisted vault recovery, camera,
  Vision OCR, ML Kit models, notification delivery and airplane-mode restart.
  A subsequent launch request was denied while locked.

## Warning review

The 202 reported items include 194 SQLCipher sqlite3.c diagnostics
(macro ambiguity, numeric conversions and comma expressions), two Xcode
settings recommendations, two CocoaPods script warnings and one each for
Filesystem unused responseType, Translation retroactive conformance,
SQLite and LocalNotifications. Clean compilation also exposed SQLite
biometric switch exhaustiveness, deprecated ZIP initializers, unused locals,
Cordova WKProcessPool, XCFramework script and AppIntents metadata notices.
No AppDelegate warnings in successful build. Keep the Capacitor script caching
workaround. Review dependency updates before release, especially Swift 6 switch
coverage and SQLCipher conversions. No warning suppression or vendor edits.

## Scope of quality checks

- Q01, Q03, Q05–Q08, Q13 N/A. Packaged local WebView, no public HTTP routes or indexing.
- Q02, Q04, Q09, Q11, Q12, Q15–Q17 N/A for this build configuration and Swift
  type correction. No changes to views, assets, logging or web bundle. Release
  logging, maps and performance have not been audited.
- Q10 PASS browser rejected incorrect passphrase and permitted retry.
- Q14 PASS browser test reported no errors. Native startup loaded despite an
  OS sandbox extension diagnostic. Speech returned a no-recognition error
  and subsequently returned text. Full device console review remains open.
- Q18–Q19 PASS limited browser smoke. Inspected local mobile.png (390x844)
  and wide.png (1280x800), light and dark home views. Five routes passed
  360px overflow checks.
- Q20 PASS browser smoke for settings, unlock, navigation and offline
  network blocking. BLOCKED physical permission flows and full keyboard audit.

Development evidence only. No public release approval.

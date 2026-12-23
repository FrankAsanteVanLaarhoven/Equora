# Equora

<div align="center">
  <img src="docs/images/equora-mobile.png" width="230" alt="Equora mobile app home screen showing support, planning and safety tools" />
  <p><strong>Private support and everyday planning, in one local-first workspace.</strong></p>
  <p><em>Version 0.7 development · iOS, Android and browser clients · Not a production release</em></p>
</div>

Equora helps people organise household tasks, find public-service information, track follow-ups, and access practical safety resources. The application is under active development. Feature availability varies by platform, permissions, account configuration and region.

> **Safety notice:** Equora is not an emergency service or a medical, legal or financial adviser. It cannot determine eligibility, diagnose conditions, predict suicide or violence, or guarantee the accuracy of an external message. In an immediate UK emergency, call 999 directly.

## Product status

| Area | Current status |
| --- | --- |
| iOS | Local development build; device acceptance and accessibility review remain in progress |
| Android | Debug build compiled and installed on the emulator; physical-device acceptance remains blocked until ADB detects the phone |
| Browser | Vite development build with local workspace support |
| Data and account model | Encrypted local workspace; sign-in details are local to this installation |
| Remote accounts and recovery | Verified email/phone accounts, cloud sync and cross-device recovery are not provided |
| External actions | HMRC sandbox VAT submission is declaration-gated; no applications, cancellations or third-party provider actions are automated |

## Capabilities

- **Household planning:** budgets, subscriptions, fuel records, family dates, reminders, deals and outings.
- **Public-service discovery:** UK benefit, Jobcentre Plus and job-search routes, with local records and follow-up planning.
- **Education, careers, housing and entitlements:** region-aware links to official services for funded courses, career advice, job and apprenticeship searches, benefit calculators, benefits guidance and homelessness/social-housing help. Course funding and benefits are not promised or calculated by Equora; the relevant authority or provider confirms eligibility.
- **Chief of Bots:** user-started, foreground-only voice sessions route short English commands to Equora tools. On-device recognition is used where the OS supports it; Equora displays listening, command processing and response states and offers a persistent stop control. Voice stops on navigation, app backgrounding or workspace lock, and voice replies and transcripts remain in the current session only.
- **Tax workspace (sandbox development):** HMRC-hosted OAuth sign-in, separate personal MTD Income Tax and business VAT reads, VAT obligation/liability summaries, reviewed nine-box VAT preparation, explicit declaration-gated submission, receipt history and reconciliation. Tax-agent access requires an Agent Services Account and client authorisation arranged directly with HMRC. Companies House account and confirmation-statement dates come from its official company profile API.
- **ONS public releases:** on demand summaries from the official ONS consumer-price inflation and labour-market bulletins, including release dates and direct verification links. Equora sends no household details; the figures are national summaries, not a personal inflation or eligibility estimate. The older ONS beta data API is not used where its CPIH endpoint warns that it stopped updating.
- **Safety and scam support:** suspicious-message guidance, manually saved caller labels, incident notes and urgent-help shortcuts.
- **Documents and accessibility tools:** camera/file text recognition, QR checks, on-device speech input where supported, and optional offline translation where platform models are available.
- **Per-profile companions:** choose from the Codex, Dewey, Fireball, Hoots, Rocky, Seedy, Stacky, BSOD and Null Signal companions for the workspace profile or each household profile, or hide the pet. Choices are encrypted when local saving is enabled.
- **Local privacy controls:** encrypted vault, optional device authentication, user-controlled reminders and local-only records.

The app can prepare editable enquiries and response text. A draft is not sent automatically. Provider links, availability, prices and eligibility must be checked with the source before action.

The ONS feed is public, read-only and needs no account, API key or delegated authority. It runs only when the user requests a refresh with external access enabled, and sends requests only to the two fixed ONS bulletin URLs. If a release cannot be read or its structure changes, Equora reports that update as unavailable and links directly to ONS; it does not invent replacement figures.

HMRC integration is sandbox-only and requires the developer’s own sandbox application credentials. Equora never requests a Government Gateway password. HMRC tax requests are gated on device fraud-prevention data; the mobile implementation has not been verified with HMRC’s fraud-prevention test API and must not be treated as production-compliant. Personal tax coverage is currently limited to the documented MTD Income Tax obligations endpoint; it is not a complete personal tax account. Companies House lookup needs an API key. Do not enter production secrets or real tax identifiers in this development build.

### Public information and source quality

Equora must not invent public facts. Public-service, legal, health, benefit and safety information needs a traceable source, territory and review date. GOV.UK is the primary source for UK government services and rules. Other public sources must be independently identifiable and verified at the original publisher. A Google search result is a discovery aid, not proof that a claim is authoritative or current. Where verification is missing, Equora must mark the information as unverified or omit it.

Private emails and messages are evidence supplied by the user. Their contents must be distinguished from independently verified public information. External account access requires explicit per-account consent. Equora does not currently connect to Gmail or read the iPhone Messages history.

## Privacy, security and safety

- Workspace records are encrypted locally. This development build has no cloud mailbox ingestion or cross-device recovery.
- Never put OAuth tokens, passwords, signing certificates, private keys or real personal documents in Git.
- Caller labels are user-supplied hints, not proof of identity.
- Safety phrase checks use a limited set of words. They can miss context and do not predict events or assess clinical risk.
- Guidance screens are prompts. Confirm deadlines, eligibility, prices and provider decisions with the responsible official source.
- Do not use Equora as the sole record for a critical medical, legal or financial deadline.

## Repository map

| Path | Purpose |
| --- | --- |
| `main.js`, `*.js`, `style.css` | Shared application interface and domain logic |
| `ios/App` | Capacitor iOS app and native integrations |
| `android` | Capacitor Android app |
| `docs/quality` | Dated implementation and acceptance records |
| `docs/images` | README product preview image |
| `workstation` | Local development and device setup notes |

Older milestone notes are retained in [docs/archive/legacy-readme-0.7.md](docs/archive/legacy-readme-0.7.md). They describe earlier development snapshots and are not a current feature or release guarantee.

## Local development

### Requirements

- Node.js and npm
- For iOS: macOS, Xcode, iOS SDK and CocoaPods
- For Android: Android Studio, Android SDK and a compatible JDK

### Build and verify

```sh
npm ci
npm test
npm run build
npm run dev
```

### Browser UI checks

The Python Playwright checks use an isolated virtual environment and Chromium:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-dev.txt
.venv/bin/python -m playwright install chromium
.venv/bin/python test_pages.py
.venv/bin/python test_voice.py
.venv/bin/python test_opportunities.py
.venv/bin/python test_ui.py
.venv/bin/python test_offline_vault.py
```

Run other `test_*.py` flows the same way. `test_feeds.py` is an opt-in live
public-offers check and binds `127.0.0.1:4726`; only run it when that port is
free and the public feed requests are appropriate. Existing user services must
not be stopped to make the test pass.

For iOS, open `ios/App/App.xcworkspace` in Xcode after running `pod install` from `ios/App`. Select the existing development team and preserve the project bundle identifiers. Native installation needs an available signing profile. See [iPhone development notes](workstation/iPhone.md).

For Android, open the `android` directory in Android Studio and use the included Gradle wrapper. Platform SDK or dependency downloads may be required. No signing material belongs in this repository.

Use fictional data while evaluating the development build. Do not install dependencies or run tooling in unrelated workspaces.

## Verification snapshot

The latest recorded local check passed 80 Node tests, the Playwright page sweep and representative browser workflows, `npm run build`, and `git diff --check`. The single-file Vite output was 1.37 MB (410.38 kB gzip). The Android debug build installed and launched on the emulator. The live offers browser test was not run because the existing local offers service owns its required port. These results do not certify physical-device acceptance, full accessibility, current provider data, native notification delivery, or production readiness.

See the dated [quality and acceptance records](docs/quality/) for scope, evidence and unresolved checks. Before relying on a capability, verify it on the intended platform and with the relevant source or provider.

## Development priorities

- Complete real-device acceptance for authentication, encrypted storage recovery, OCR, translation, notifications, offline mode and accessibility.
- Add original, platform-consistent companion artwork and verify the settings flow at mobile and desktop sizes.
- Add consent-based review of user-selected email archives/accounts, with source-linked subscription and attention findings and unsent response drafts.
- Define a user-controlled import route for message history; iOS applications cannot read every existing Messages conversation.
- Complete live captions, provider-backed outcomes, caller/SMS protection and local assistant integrations.
- Validate the HMRC sandbox OAuth and delegated-agent workflows with registered test credentials, then pass the HMRC fraud-prevention header test suite before considering production HMRC integration.
- Review dependency warnings, privacy controls and security boundaries before any wider distribution.

## Licence and third-party data

No licence grant is stated in this README. Check the repository licence files and each dependency or data provider's terms before copying, redistributing or using Equora commercially. Public deal feeds and directories can be incomplete or stale; open the original source and confirm details.

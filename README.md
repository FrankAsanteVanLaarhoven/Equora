# Equora 0.7 · Everyday support and planning

Equora is a private, mobile-first support and planning workspace for household decisions, public services, personal safety, and everyday tasks. This repository is an active development project; features and platform integrations are at different levels of readiness.

**Repository:** [FrankAsanteVanLaarhoven/Equora](https://github.com/FrankAsanteVanLaarhoven/Equora) · **License:** see repository files and dependency notices before redistribution.

## Current capabilities

- Household planning for budgets, subscriptions, fuel, family dates, reminders, deals, and outings.
- UK public-service discovery, including Jobcentre Plus, job search, benefits guidance, and drug, alcohol, and mental-health support links.
- Scam and suspicious-message guidance, local caller labels, incident notes, and urgent-help shortcuts. Caller labels do not establish identity; records are not sent to authorities automatically.
- Document OCR, QR checking, on-device voice input where supported, local reminders, and optional offline translation on supported devices.
- Public UK deal feeds with source links and supplied offer photos. Coverage, price, stock, and local eligibility are not guaranteed.
- Encrypted local workspace storage, with optional device authentication. Sign-in identifiers in this development build are local; verified remote accounts and cross-device recovery are not currently provided.

### Safety boundary

Equora is not an emergency dispatch, medical, addiction-treatment, or clinical risk assessment service. Text checks look for a limited set of explicit phrases; they cannot predict suicide, violence, or other outcomes and may miss context. If someone is in immediate danger in the UK, call 999. In England, call NHS 111 and choose the mental-health option for urgent mental-health help. Samaritans: 116 123. For suspected overdose or unconsciousness, call 999.

### Development status

The browser and native projects share app code, but OS permissions, biometrics, camera/OCR, notifications, offline speech and translation vary by platform and device. Live captions, call/SMS screening extensions, provider-confirmed outcomes, and external identity sign-in require additional implementation, configuration, and acceptance testing. Do not treat a visible entry point as proof that an external provider completed an action. Physical-device and accessibility acceptance remain in progress.

For iPhone setup, see [workstation/iPhone.md](workstation/iPhone.md). The browser and native builds have separate runtime requirements.

## Start here

The release ZIP includes a prebuilt dist/index.html, so the live preview does not require npm, a package install or Jarvis. On macOS, open a terminal in the extracted Equora-0.6 folder and run the following command with Python 3 installed.

    bash Start-Equora.command

The command starts workstation/offers.py on 127.0.0.1 port 4726. The browser opens after the server binds. Leave the terminal open during use. Press Control-C to stop. The same server works with python3 workstation/offers.py on Linux. A Git-only checkout must build dist first. See earlier developer setup notes. Use fictional data during evaluation.

In Settings turn off the external-connection block to use provider links or live offers. Under Tools → Household & savings → Deals & outings choose a category and a time window. The separate HTML preview includes local comparisons, reminders and links, but the RSS source restricts browser access from a local file. Use the supplied launcher or native build for the feeds. Browser storage belongs to the origin. Opening another file or using a different host or port can create a separate workspace. No automatic migration between those workspaces is performed.

## How the planner works

- Monthly budget recognises recurring income, needs, wants, savings targets and saved transfers. Each month counts its actual scheduled dates, including weekly payments that occur five times. A target is a goal. A Saved entry reduces funds available to spend. Figures are based on your entries. There is no bank connection or money movement.
- Fuel and subscription entries feed the monthly budget automatically. Do not duplicate those charges. Amounts are stored in the current currency. Changing to a region with another currency switches the ledger, without converting it. Check the shared Plan when switching profiles.
- Subscriptions start with the first charge you enter. The calendar calculates review dates and renewals. Review unused discretionary subscriptions and check notice periods. Weekly savings examples use 52 charges. Potential savings exclude cancellation fees. Use the cancellation draft with the provider yourself. Requested keeps charges in the forecast. Confirmed requires the first no-charge date and a reference. This status is self-reported. Keep the final bill and verify any refund independently. No direct cancellation or financial action occurs.
- Log vehicle, station, time, litres, amount paid and odometer in miles. Mark full tanks accurately. MPG and cost per mile use the distance between two full tanks and purchases after the first fill through the next full tank. Include all intervening partial fills. Missing purchases distort estimates. A five-pence difference is an illustration, not a current pump price.
- Each offer can be saved with price, quantity, unit, extra charges, validity and conditions. Compare identical baskets, meals, tickets or gym visits using the same label and unit. The lowest entered cost per unit includes extras. Check actual quantities, stock, location, loyalty terms and minimum spend before buying. This is not a complete market ranking.
- Automatic deal watch is optional. One UK category can be checked every 24 hours or seven days when the app is open, online and unlocked. Checks can be delayed while suspended. A local term filter matches any of your comma-separated phrases. Blank means all. The source sees the category request and network metadata. No household, budget or search text is included. The feed only covers a limited recent selection. Posting time does not establish current availability. The preview caches public XML for up to 15 minutes in memory. Stored matches may become stale. Open the original post to confirm. No promotion notifications are sent by a remote service.
- Compare gym passes and membership over the minimum term, including joining fees. Outdoor facilities and junior parkrun have their own entry rules. Search a town or park locally in the public UK parkrun directory. Check the official event page for dates, ages, registration and cancellations.
- Enter people, helpers, location, frequency and lead days in Plan. The family month grid projects repeat occurrences. Editing one changes the underlying series. Completing a repeat advances the series start. Calendar reminders do not contact helpers or make bookings. Helper names are copied into events and remain there after the helper record changes. Check when a helper is unconfirmed or needs backup.
- The calendar grid includes calculated renewals, reviews, scheduled budget entries, saved offer expiry dates and fuel history. The Plan list and ICS export include the next stored items and up to 90 days of calculated financial reminders. The export includes people, helpers and locations in plain text. It is a snapshot, not bidirectional calendar sync. Budget and fuel edits or deletions recalculate derived entries. Delete review tasks separately if added by hand.
- Device alerts require a saved workspace, permission and a mobile build. They schedule the next 50 eligible entries within a rolling 370-day window on relevant saves and unlock. Reopen regularly to replenish. The browser has in-app reminders only. Check critical dates with the provider.

## Validation and release gates

The current local verification run passed `npm test` (62 Node tests), `npm run build` (Vite single-file build; 1.33 MB HTML, 397.96 kB gzip), and `git diff --check`. These checks do not establish physical-device acceptance, visual accessibility, or live-provider correctness. The working tree also contains the existing domain-specific unit and browser verification files; run the relevant device/browser checks before relying on a feature. No real subscriptions, bookings, payments or messages were submitted.

Before production, confirm feed reuse rights, automated access and rate limits with providers. Test on physical iOS and Android devices including notification scheduling, daylight saving, offline transitions and encrypted workspace upgrades. Confirm zero duplicate charges, no unapproved account changes and accurate dates against sample provider statements. Device compilation, signing and delivery of native alerts are unverified here.

## Reference services

- [MoneyHelper budget planner](https://www.moneyhelper.org.uk/en/everyday-money/budgeting/budget-planner)
- [MoneyHelper Direct Debits and standing orders](https://www.moneyhelper.org.uk/en/everyday-money/banking/direct-debits-and-standing-orders.html)
- [RAC fuel guidance](https://www.rac.co.uk/drive/advice/how-to/fuel-saving-tips/)
- [HotUKDeals](https://www.hotukdeals.com/)
- [parkrun events](https://images.parkrun.com/events.json)

- [Aldi Super 6](https://www.aldi.co.uk/super-6)
- [Lidl weekly offers](https://www.lidl.co.uk/c/store/pick-of-the-week/a10089839)
- [Tesco promotions](https://www.tesco.com/shop/en-GB/promotions)
- [Compare groceries • Trolley](https://www.trolley.co.uk/)
- [Kids eat free offers](https://www.moneysavingexpert.com/deals/kids-eat-free/)
- [Surplus food • Too Good To Go](https://www.toogoodtogo.com/en-gb/how-does-the-app-work)
- [Outdoor gyms • TGO Activate](https://www.tgogc.com/tgo-activate-app)
- [PureGym day passes](https://www.puregym.com/membership-options/day-pass/)
- [The Gym Group offers](https://www.thegymgroup.com/gym-membership-deals-and-offers)
- [Rail attraction offers](https://www.daysoutguide.co.uk/)
- [National Trust visits](https://www.nationaltrust.org.uk/visit)
- [Junior parkrun guide](https://support.parkrun.com/hc/en-us/articles/20039077073554-1-6-What-is-junior-parkrun)
- [Local council programmes](https://www.gov.uk/find-local-council)
- [School holiday dates](https://www.gov.uk/school-term-holiday-dates)
- [UK rail days out](https://www.daysoutguide.co.uk/)

Earlier release notes and platform setup follow.

# Equora 0.5 · Emergency help and community tools

Use sample data. This preview is not an emergency dispatch service. In the UK call 999 directly for immediate danger or a life-threatening emergency. Do not wait for the app, a GPS fix or a web page.

## Quick start

Choose Emergency help on Today or at Equora's unlock prompt. Public phone numbers and guidance work without signing in. This does not bypass your device lock. The call buttons request the phone app. Connections, operating system restrictions and device capabilities vary. If a device is monitored use a safer one where possible. Quick hide covers the screen with a clock. It does not remove history, erase call logs, lock the vault, stop device surveillance or disguise an installation. Equora does not automatically contact a partner, relative, police or other third party.

Open Tools for the following workflows.

- Maps & location. Use Find me for one fix or Follow me for foreground updates. The accuracy is an estimate. Check the time and surroundings. Stop updates freezes the last point. Share a point stops following and shows a one-time Google Maps link, with an explicit handoff to the share sheet or manual copy. Recipients may retain or forward it. A manual pin is also available. With external access off, you can read coordinates and use the user-initiated share action. OS location providers, keyboards and share destinations are outside app connection controls.
- To see layers enable external access in Settings. Select a point, then a layer. OpenStreetMap receives the area and marker. NASA GIBS provides regional MODIS Terra imagery requested for two days earlier. Clouds, delays and missing tiles are possible. These layers can update while following. The location session clears on close or page hiding. The system browser or map provider may retain activity. Satellite HD, Street View and directions open Google Maps. Directions exclude the selected pin unless explicitly included. Google may use its own permissions. No embedded routing engine. An optional additional Street View iframe appears only in builds with VITE_MAPS_EMBED_KEY. Use a website-restricted Maps Embed API key only on an approved deployment. Client configuration is public. No key is supplied here.
- Crime & incidents. Contact police through official channels. Saving a note or reviewing a summary sends nothing. Only retain notes on a safe device where you control access. The household vault is shared. Never enter sensitive details in record names or reminders. The Crime watch card uses data.police.uk historical records near a selected point rounded to two decimal places. Coordinates are still sensitive. The app displays only counts by category for the returned month. No live warnings, accusations, suspect tracking or predictions. Coverage and completeness vary. Scotland uses separate resources.
- Going away. Prepare a checklist for house care, post, medicines, pets and check-ins. Review reminders before scheduling. Do not store key locations, passcodes or insecure travel plans. Trips are never included in item exports.
- Find a trade. Start a job checklist or open a directory under Guidance. Confirm qualifications, insurance, written prices, register entries and references independently. Directory inclusion is not proof of a particular contractor's suitability.
- Marketplace. Create and search local listings, including Give away, Sell and Wanted. Open a saved item, preview the text card and share with a chosen recipient. Receive an item card accepts the text for review before saving. Cards contain title, offer type, applicable price, condition, broad area and status. Check for identifying details before sharing. No shared server, identity verification, automatic synchronisation, public listing or payment processing. A recipient's saved copy does not change when you update yours.

## Release checks

The build and Capacitor sync passed in Linux. npm test passed 40 tests. Five Playwright scripts passed using Chromium, including test_community.py with simulated GPS, a stub share target and fixture map and police responses. Separate HTTP checks reached NASA tiles, the OpenStreetMap embed and the police API. Gas Safe Register, Police.uk reporting and local policing, PSNI reporting and eBay UK blocked automated HTTP checks. Review these manually before launch. The HTML depends on browser support for secure context and device APIs. The Xcode and Android projects have not been signed, installed or tested here.

Before any field pilot run the Mac preflight below. Verify on both iOS and Android with limited, denied and revoked location access. Test five repeated foreground and background cycles per platform. Require zero position updates after leaving, zero unapproved sends, zero private fields in item cards and zero automatic network requests from the emergency page. Verify deep links with non-emergency test contacts only. Have UK specialist services review support wording and privacy risks before release.

## References checked 22 December 2026

- [GP out of hours • Northern Ireland](https://www.nidirect.gov.uk/articles/gp-out-hours-service)
- [Domestic abuse support](https://www.gov.uk/guidance/domestic-abuse-how-to-get-help)
- [NHS 111 online • England](https://111.nhs.uk/)
- [NHS 111 Wales](https://111.wales.nhs.uk/)
- [NHS 24 Scotland](https://www.nhs24.scot/111/)
- [Checkatrade](https://www.checkatrade.com/)
- [TrustMark search](https://www.trustmark.org.uk/homeowner/find-a-tradesperson)
- [Building and electrical work](https://www.gov.uk/building-regulations-approval/use-a-competent-person-scheme)
- [Gas Safe Register](https://www.gassaferegister.co.uk/)
- [DIY and improvements](https://www.gov.uk/building-regulations-approval)
- [Council bulky waste collection](https://www.gov.uk/collection-large-waste-items)
- [Waste carrier register](https://environment.data.gov.uk/public-register/view/search-waste-carriers-brokers)
- [Waste carrier register](https://naturalresources.wales/permits-and-permissions/check-a-waste-carrier/?lang=en)
- [Waste carrier register](https://www2.sepa.org.uk/wastecarriers/)
- [Waste carrier register](https://www.daera-ni.gov.uk/articles/introduction-public-registers)
- [Report to police online](https://www.police.uk/pu/contact-us/what-and-how-to-report/how-to-report/)
- [Police Scotland](https://www.scotland.police.uk/contact-us/)
- [Police Service of Northern Ireland](https://www.psni.police.uk/report)
- [Neighbourhood Watch](https://www.ourwatch.org.uk/joinNW)
- [Local policing](https://www.police.uk/pu/your-area/)
- [Freegle](https://www.ilovefreegle.org/)
- [Freecycle](https://www.freecycle.org/)
- [eBay UK](https://www.ebay.co.uk/)
- [Silent Solution](https://www.policeconduct.gov.uk/our-work/key-areas-of-work/silent-solution)
- [Refuge on safety apps](https://refuge.org.uk/news/the-benefits-and-dangers-of-safety-apps/)
- [Police API](https://data.police.uk/docs/method/crime-street/)
- [OpenStreetMap attribution](https://www.openstreetmap.org/copyright)
- [NASA GIBS](https://www.earthdata.nasa.gov/platforms/gibs)
- [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started)
- [Maps Embed API](https://developers.google.com/maps/documentation/embed/embedding-map)

Earlier versions and build instructions follow.

# Equora 0.4 · Scam and debt help

Start at **Scam or debt help** on Today or on the local unlock screen. No account is needed for public scripts, the budget worksheet or the text checker. The unlock screen does not reveal saved records, numbers or checklists. The app cannot bypass the device lock screen. Use fictional data during evaluation.

## What this build does

- Provides large-text guidance and optional local English read-aloud for incoming demands, people at the door, loss response and reporting. Tap End in the phone app yourself. Caller display can be impersonated. A displayed number is never identity evidence.
- Separates ordinary collection from legal enforcement across UK jurisdictions. Covers ten debt groups, complaint routes, a temporary monthly budget and editable follow-ups under Rights & advice. Enter the actual notice date and review reminders separately. A draft, dispute or complaint does not extend a deadline. This is general information, not legal representation, regulated debt advice or a decision about liability.
- Checks user-entered text locally with English rules. No read permission for contacts, inbox or call logs is added. The checker does not retain message text or budget entries in Equora. Avoid pasting credentials. Device keyboards, clipboard history and screen sharing are outside Equora's control. Report actions use the dialler, Messages or an official site and require review. No call, complaint, SMS or payment is submitted in the background.
- UK rule list accepts supported 11-digit numbers in national or international format. It excludes short codes. A spoofed, recycled or reassigned number can block a legitimate call. Remove a rule by tapping the saved entry. Never test with real emergency services. Users can reverse screening at system level. No cloud reputation provider or predictive model is connected.

## Native validation required

The standalone HTML simulates the number list. The browser cannot intercept calls or incoming messages. Native operating systems keep a separate list so calls can be screened while the workspace is locked. It contains plain phone numbers and modes outside the encrypted vault. No caller names, full call history or message bodies are copied there. Remove rules before handing over a device. All household members with workspace access can manage the same device list.

1. Run the Mac preflight below before any installation. Use a dedicated test device. Manual signing and provisioning are required on iOS. Register app.equora.local, app.equora.local.Calls and app.equora.local.Messages or replace these identifiers consistently. Assign the same team and group.app.equora.local.guard to the host and Calls extension. Check both extensions are embedded. Confirm the call directory reload succeeds. If it fails disable screening in Settings until reconciled. A local rule does not prove the OS applied it.
2. iOS 15.5+ uses a Call Directory identification label or block rule for matching numbers. Enable separately in Phone settings. Enable Equora in Messages filtering only if desired. The local English filter requires pressure and a high-risk extraction request. It can send eligible unknown SMS/MMS to Junk. It cannot inspect iMessage or known-contact threads. Check Junk for legitimate messages. No arbitrary pop-up or live call termination.
3. Android 10+ requires selecting Equora for caller ID and spam. This can replace your current screening app. Grant notifications for warnings. Disable or change the role in Default apps. Only the explicit block mode rejects. Failed carrier verification on Android 11+ is a warning signal only. Screening is subject to system eligibility. Warning visibility and timing depend on device settings. Android SMS analysis uses manual input. No default SMS app takeover or notification monitoring.
4. On Linux, Node tests, four Chromium scripts and project sync passed. The Android decision class and service compiled against API 35 framework classes. The standalone Java checks ran with assertions enabled. Xcode target structure and plists parsed. The full Android app, Capacitor bridge, Swift builds, signing, real incoming calls and SMS have not been validated on hardware.

## Acceptance checks before a pilot

Use consenting test numbers and dummy messages. Test at least 20 calls per platform, including numbers marked Warn, Block, unlisted, permission denied, role removed and reopened after a reboot. Test at least 50 benign and 50 seeded risky texts and review every false positive. Do not infer clinical or population effectiveness from these samples.

- Require zero unintended rejections and zero blocked calls after confirmed removal. Record warning delivery and Android response latency. Target p95 below one second and all responses within five seconds.
- Require no automatic transfer of message text, no unapproved report or call and no exposure of saved numbers on the locked help screen.
- Test large type and screen readers with older adults. Aim for at least nine of ten participants to find the hang-up guidance within 15 seconds without prompting. Rework any confusing action before release.
- Require jurisdiction-specific review by a UK debt adviser, a privacy assessment and hardware sign-off before public distribution.

## Sources reviewed 22 December 2026

- [Debt collection complaints](https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/credit-borrowing-money/debt-collecting)
- [Bailiff complaints in England and Wales](https://www.gov.uk/your-rights-bailiffs/how-to-complain-about-a-bailiff)
- [Debt options in Northern Ireland](https://www.moneyhelper.org.uk/en/money-troubles/dealing-with-debt/options-for-clearing-your-debts-northern-ireland)
- [Debt options in Scotland](https://www.moneyhelper.org.uk/en/money-troubles/dealing-with-debt/options-for-clearing-your-debts-scotland.html)
- [Prioritise bills](https://www.moneyhelper.org.uk/en/everyday-money/credit/how-to-prioritise-your-debts)
- [Find free debt advice](https://www.moneyhelper.org.uk/en/money-troubles/dealing-with-debt/debt-advice-locator)
- [Debt collectors at home](https://www.stepchange.org/debt-info/debt-collection/home-visits-from-debt-collectors.aspx)
- [Bailiff powers](https://www.gov.uk/your-rights-bailiffs)
- [Sheriff officers](https://www.mygov.scot/sheriff-officer-powers-rights/entering-your-home-work)
- [Enforcement of Judgments Office](https://www.justice-ni.gov.uk/articles/enforcement-judgments-office)
- [Debt options in England and Wales](https://www.gov.uk/options-for-dealing-with-your-debts)
- [Breathing Space in England and Wales](https://www.gov.uk/options-for-dealing-with-your-debts/breathing-space)
- [Report Fraud](https://www.reportfraud.police.uk/)
- [Reporting calls and texts](https://www.ofcom.org.uk/phones-and-broadband/scam-calls-and-messages/what-to-do-about-a-scam-call-text-or-message)
- [Check participating banks](https://stopscamsuk.org.uk/our-programmes/159-phone-number/)
- [StepChange telephone help](https://www.stepchange.org/Contact-us.aspx)
- [National Debtline on old debts in England and Wales](https://nationaldebtline.org/get-information/guides/statute-barred-debts-ew/)
- [Android screening API](https://developer.android.com/reference/android/telecom/CallScreeningService)
- [Apple call directory](https://developer.apple.com/documentation/callkit/identifying-and-blocking-calls)
- [Apple SMS and MMS filtering](https://developer.apple.com/documentation/identitylookup/sms-and-mms-message-filtering)

Earlier release notes and simulator setup follow.

# Equora 0.3 · Household organiser

Use fictional data. This is an engineering preview with a shared local workspace. For the web demo open Equora-0.3.html in a current desktop browser or run the project locally as described below. Start under Tools → Life management. On the home screen try “I have nowhere to sleep”, “define probate”, “my car insurance”, “childcare” or “change my address”. Urgent UK numbers are on the housing card without an account in temporary mode. No automatic calls.

## Using the organiser

- Select your UK nation first. In UK family guide, create fictional household members. Then select a member in School places, Childcare, Students, Parent leave or NHS costs to prepare a checklist. Compare annual quotes using the same time period and include only confirmed support. The comparison is temporary.
- Update details prepares one local record per chosen recipient. Open a saved record to prepare a message. No funds move and nothing is sent. Use the official bank portal to change payment instructions. Royal Mail, HMRC, driving licence and vehicle log book have separate routes. Confirm each change with the recipient.
- Credit reports links to three statutory report services. Record one snapshot per date using an alias and a score in the form 620/900. Changes compare the latest two dated observations with matching agency, alias and maximum. Use a consistent product and version. A changed scoring method can make the comparison misleading. Verify unexpected entries with the lender. Drafts copy saved details to an editable message. Remove sensitive text before using the clipboard. There is no live monitoring.
- Dates in new records generate proposals for review. Approved reminders use the existing Plan and notification settings. Past dates stay on file. Check critical deadlines independently. Editing a record can replace linked reminders, so check Approvals again. The workspace is shared and old tasks can remain visible across regions. Do not use on an unsafe device.
- Tax & filing separates the standard personal 2025–26 timetable from a narrow 2026–27 planning estimate. The calculator takes integer taxable profits up to £100,000 and assumes UK residence with the selected tax regime, ordinary self-employment only, standard allowance, Class 4 due and no adjustments. It does not prepare a return or account for all tax, reliefs, student loans or payments already made.
- UK law, support and medical costs depend on circumstances and location. The guides are prompts, not determinations. Use official services and qualified advice. The new modules hide UK routes outside the four UK nations. To expand, append a region to engine.js and life.js, replace the single-digit area filters with stable region-code sets before adding a tenth index, add locally reviewed guides and calculators and test cross-country exclusions.
- Built-in phrasebook covers five requests in seven languages. Free text needs a supported installed browser model or the native ML Kit plugin, with an explicit model download option when external access is enabled. Machine output and phrase translations require human review. No cloud translation endpoint is configured. Check vendor telemetry, attribution and privacy requirements before release. Connection settings are application controls, not an OS firewall.
- Local Chief is a deterministic skill router. No Jarvis credentials, external agents or general-purpose model are connected. The separate 64-character key is a second secret. Store it away from the device. No key recovery is available. Rotating the passphrase keeps the separate key unless replaced. This does not provide remote MFA or device attestation. New iOS minimum is 15.5.

## Provider verification boundary

For a broadband case, open Provider evidence. A local random request identifies a case. providers.js contains zero trust entries. Never ship a private key or add a claimant-supplied key. The two compact JWS receipts require ES256, equora+jws and a deployment-enrolled kid. The signed audience, issuer, scheme, record, challenge, time, GBP monthly price and two unique receipt identifiers must match the verifier in evidence.js. Approval specifies firstPeriod. A second applied receipt must reference it and confirm the same full calendar month and price. See life.test.js for ephemeral test fixtures. Manual entries cannot invoke this route. Replay checks are workspace local. Treat on-device status as a display, never as portable proof. Reverify original tokens independently.

Before a real pilot, obtain provider authorisation, bind a verified account and consent to the challenge, agree bill semantics including credits, extras and first full period, provision keys and revocation, and add authoritative time, cancellation and server-side replay controls. No provider has agreed this proposed format. No submissions, eligibility checks, confirmed awards or realised savings have been made through it.

## Validation targets

Before a public pilot run all 32 Node tests and three Chromium scripts on the release build. Require zero false confirmations in negative controls. Validate both platforms on clean simulators and physical hardware including cold start, background privacy, unlock cancellation, storage upgrade, local translation, notification delivery and denied permissions. Require a consenting pilot provider to verify every claimed outcome against a real matching first bill. Stop on any mismatch. Record build, device, date and result. The earlier notes below document prior milestones.

# Equora · 0.2 · UK family guide

Start with **Tools → UK family guide → Edit**. Choose a UK nation in the profile. Add adults and children with fictional nicknames. Mark each parent or guardian, and mark relatives who live elsewhere. Ages are entered, not updated automatically. An 18 or 19 year old can still use the young person form but is counted as an adult in the home summary. The home count is descriptive. It does not decide a benefit unit or financial entitlement. Household members share one unlocked workspace. Changes do not rewrite old worksheets or reminders.

Open a guide → Help with a form → review your answers. Dates go to Approvals if requested. Approve the reminder to add it to Plan. A reminder on the due date may be too late. Set an earlier one in Plan if needed. No automated filing, eligibility decision or transfer of household details takes place. Contact scripts are editable. Phone buttons ask before opening the dialler. Read aloud uses a browser-provided local English voice if available. This guide is in English and has not been tested with children or for reading age.

Reviewed 22 December 2026. The guide contains 73 cards linked to 70 distinct public URLs. See UK-sources.md. A working link does not certify eligibility or future accuracy. The guide is selective and prompts checks. It does not assess earnings, household capital, actual care documentation, residence history, complex immigration exceptions or all local duties. A qualified adviser and official letters take priority. Country information is context, never a prediction of an asylum decision. The UK family views do not run in the Republic of Ireland, EU or US profiles.

## Mac simulator check

From the extracted source directory run this first. The check does not install dependencies, start models or update Jarvis.

    bash workstation/simulators.sh check

Review its output before installing anything. Use a fresh Equora directory. Once dependencies and SDKs have been checked, run npm ci if required. Start one iPhone Simulator and one Android emulator. The following commands build and install the **test app only on the selected simulator/emulator**. CocoaPods and Gradle may fetch project dependencies. Reuse of the app ID can bring forward existing test data. Use fresh simulator profiles. Neither script requires Jarvis. A physical phone is not a valid target for these commands.

    bash workstation/simulators.sh ios
    bash workstation/simulators.sh android

The native projects are synchronised. The launcher passed bash syntax checking on Linux. Neither native compilation nor launch has been performed here. Confirm boot, edit and reopen, font scaling, local speech availability, notifications, camera, QR, biometric gate and app background privacy on the intended hardware. Keep real identity documents and personal data out of this release.

## Verification

25 unit tests and two Chromium workflows passed in the development workspace. Use npm test and npm run build, then python test_ui.py and python test_household.py with Python Playwright and Chromium installed. Family tests use fictitious data. The 67 directory entries use different Lucide glyphs with CSS perspective, shadows and cursor-responsive tilt. Reduced-motion mode removes icon animations. The central animated orb remains Three.js.


A local-first development build for exploring support services, tracking applications and planning follow-ups. The UI runs in a Capacitor 7 WebView. Native code bridges the camera/file chooser, optional speech, photo text extraction and device services. This is an independent product, with no government affiliation.

**Test data only.** Do not put real identity, immigration, tax, health or financial information into this preview. No agency has reviewed the app. It cannot verify eligibility, issue official share codes, submit claims, book care or confirm transactions.

## Try the outcome walkthrough

1. Open Equora.html in a modern desktop browser or build the app below. Start in a disposable session. Use Settings → Enable encrypted local saving for persistence. Losing the passphrase or clearing storage loses the workspace.
2. Choose Individual, England and Universal Credit using the profile button. Multiple roles may be selected together. Select Broadband social tariffs and Track locally.
3. Review the checklist. A draft enquiry can be edited as a note. Choose your reported status and add a follow-up. No messages are sent.
4. Compare monthly bill. Try 38 for the previous amount, 20 for the offer and paste “Total due £20.00”. Annualised difference is £216. Change the last value to £24 to trigger a mismatch. This checks arithmetic only. It never independently confirms delivery.
5. In Tools → Read deadlines, paste “Gym renews 2027-06-14” and “File by 2027-07-01” on separate lines. Review and approve individually. Dates use local time. Renewals recur only after a repeat interval is set and the item is marked complete. The quarterly filters refer to this calendar year.
6. Ask “Remind me tomorrow at 9 am to check the bill” and review the exact time. Other commands include “larger text”, “dark mode” and “find parking”. Use the actual date selector for complex requests. The assistant is an English command router with structured screens. No general-purpose model runs on the phone.
7. Save a sample picture in Vault, view its QR and import a screenshot in Check QR. A file fingerprint confirms matching bytes only. The QR is not a signature or identity credential.

## Build from a clean checkout

The workstation check is optional and does not install anything. Read workstation/check.sh before running it. It lists command paths and project directories and makes loopback GET requests. It never starts Jarvis or pulls models.

    sh workstation/check.sh

After checking the environment, use Node 22 or 24 and npm in the project directory. npm ci installs project dependencies and recreates node_modules. Do not run this in the Jarvis directory.

    npm ci
    npm test
    npm run build
    npm run dev

Open the Vite loopback URL printed in the terminal. For native builds use the committed native projects, not cap add. Run npm run sync after changing web code. This also prepares native dependencies and copies the single-file bundle to both projects.

- iOS requires a Mac, Xcode and CocoaPods. Use npx cap open ios. Select your development team, check the bundle identifier and test on a physical device. Run pod install in ios/App if needed.
- Android uses JDK 21, Android Studio, Android SDK 35 and the included Gradle wrapper. Use npx cap open android or run ./gradlew assembleDebug in android. SDK and Maven downloads may be needed. No signing material is included.
- Optional UI suite requires Python Playwright and Chromium. Run python test_ui.py after building. BROWSER_PATH can select an existing Chromium executable. The suite writes sample PNG files in the working directory.

## Privacy and integration boundaries

- Default operation is in memory. Saved data is one authenticated AES-GCM ciphertext with a random salt and passphrase-based PBKDF2 key, stored using SQLite on mobile and localStorage in the browser. No cloud recovery or sync. Browser storage and file URL persistence vary. Avoid concurrent windows. Document limits are 2 MB each, 2.8 MB combined. Browser extensions, OS backups, snapshots, exported files and clipboard/keyboard behaviour require separate scrutiny. The offline switch guards the app's own network actions, not the device.
- Optional native device authentication follows passphrase entry. It can allow device credentials. There is no SMS or email 2FA. The current biometric check is an application gate, not hardware binding of the encryption key. Only sample data is appropriate before an independent review. Lock manually when leaving the app. The idle timer is best effort.
- Android on-device speech requires API 31+ and an available English recognition service. iOS requires local English speech support. The browser checks for offline recognition and otherwise offers text. Image reading uses Apple Vision or bundled Latin ML Kit. No PDF OCR. Confirm all dates, extracted text and monetary values.
- Reminders use the next 50 scheduled open items on mobile after permission. No guarantee of background execution. The browser must stay open. Calendar export creates an unencrypted .ics copy of selected next occurrences. No live calendar account link or automated discovery of past sign-ups. Never rely on this build as your sole medical or deadline reminder.
- 67 curated entries cover selected public services and directories. Suggestions use a static region, role and keyword catalogue. No authority-by-authority completeness claim. Verify source and current rules before acting. Editing location filters discovery without deleting tracked cases.
- External links, UK search, postcode lookup, currency feeds and weather require opting into connections. Public lookups transmit explicit terms, postcode, currency pair or city/coordinates to their named service, plus ordinary network metadata. No automatic uploads of the profile or vault. Network providers, CORS and terms may change. Review licensing before commercial use. No cost or provider accounts in this preview.
- Thirty languages cover the main navigation, home greeting and quick actions only. Full localisation, screen-reader audit, high zoom and right-to-left layout tests are pending.

## Workstation sidecars

These utilities have no automatic connection to the app or an existing Jarvis installation.

- swift workstation/vitals.swift emits one JSON sample on macOS. Add --watch for continuous output. CPU usage, memory statistics, disk, uptime and process data are local. GPU utilisation is omitted if the driver does not expose it.
- python3 workstation/brain.py init creates a separate private Git notebook at ~/Equora-private/workspace/business-brain. Requires configured Git author and Python 3.11 with SQLite FTS5. Use --root with each command to select a different new, private folder. This optional notebook is plaintext. Git history retains older content. Never add personal documents or commit this directory to the app repo.
- Examples below create and query a fictitious note. Use promote only after inspecting the Markdown. Canon is an operator-approved status, not a cryptographic signature.

    echo 'Ask about [[renewal]]' | python3 workstation/brain.py draft sample --kind project
    python3 workstation/brain.py find renewal
    python3 workstation/brain.py report
    python3 workstation/brain.py timeline
    python3 workstation/brain.py promote sample --approve

The optional models command checks Ollama on loopback port 11434. The refine command reads stdin, requires --approve and writes a draft. Confirm independently that your daemon and selected model operate offline before use. No model download or configuration change is made. No phone-to-Mac tunnel is configured.

## Verification and next engineering work

Linux testing covered the Vite build, Capacitor project synchronisation, 12 Node tests and a Chromium regression at 390px, 360px and 1280px. Tests include case tracking, agreement and mismatch, scheduling, vault encryption reload, incorrect password, QR round trip, approval, offline block and mocked search filtering. Live HTTP responses were sampled for GOV.UK and Postcodes.io separately. The notebook initialisation, draft, promotion, retrieval and broken-link report ran against temporary data.

Native compilation, signing, notifications, biometrics, device OCR, speech, Mac telemetry, Ollama and live rate/weather UI are unverified. Test on hardware before distribution. Browser testing does not replace mobile tests.

Next milestones:
1. Validate both native builds on physical devices. Audit privacy, backup exclusion, screen previews, key protection, permissions and recovery. Add explicit deletion and export controls for all records.
2. Pilot with one consenting broadband provider. Connect a verified account, record scoped authorisation and require provider receipt and matching bill period before reporting a realised saving. Build negative tests for duplicates, partial periods, credits and stale offers.
3. Version the source catalogue with per-scheme review dates, supported territories, revocation rules and provider-specific eligibility tests. Enable direct applications and bookings only with authorised integrations. Add verified second-factor enrolment, token revocation and rate limiting before remote accounts.
4. Add end-to-end native localisation and assistive technology testing. Remaining product requests include the live Jarvis HUD, native widgets, model routing, Piper, enterprise Studios, vector retrieval and BI, recorder, market/news feeds and managed updates. There are no fabricated connections.

## Data and software credits

Public search documentation https://docs.publishing.service.gov.uk/repos/search-api/using-the-search-api.html
UK postcode lookup https://postcodes.io/ · check underlying postcode licensing for each nation.
Social tariffs https://www.ofcom.org.uk/phones-and-broadband/saving-money/social-tariffs
Weather https://open-meteo.com/ · exchange rates https://frankfurter.dev/
Lucide Orbit supplies the launcher glyph and Lucide provides UI icons. See branding/LUCIDE-LICENSE.txt. Other dependency licences are in their npm packages. Review GSAP and data-provider terms before shipping.

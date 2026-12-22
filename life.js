// Region IDs are stable for encrypted 0.1/0.2 workspaces.
export const packs = [
  ["GB-ENG", "GBP", "en-GB"],
  ["GB-WLS", "GBP", "en-GB"],
  ["GB-SCT", "GBP", "en-GB"],
  ["GB-NIR", "GBP", "en-GB"],
  ["IE", "EUR", "en-IE"],
  ["EU", "EUR", "en-IE"],
  ["US", "USD", "en-US"],
].map(([code, currency, locale]) => ({
  code,
  currency,
  locale,
  uk: code.startsWith("GB-"),
}));
export const ukFor = (r) => packs[r]?.uk === true;
const hubs = [
  [
    "housing",
    "Housing help",
    "House",
    /homeless|rough sleep|sleeping rough|evict|shelter|nowhere|unsafe at home|housing help|no safe place/i,
  ],
  [
    "familylaw",
    "Divorce",
    "HeartCrack",
    /divorc|separat|dissol|custody|child maintenance/i,
  ],
  [
    "legacy",
    "Wills \& estates",
    "ScrollText",
    /^(will|wills)$|\bwills\b|my will|a will|write.*will|estate|inherit|probate|executor|bereav|died|intesta/i,
  ],
  [
    "rights",
    "Rights & advice",
    "Scale",
    /\b(rights?|legal|complain\w*|lawyer|dismissal|discrimination|landlord|tenant|renting|refund)\b/i,
  ],
  [
    "garage",
    "Vehicles",
    "CarFront",
    /\b(cars?|vehicles?|mot|dvla|driving|road tax|van|licence|sorn)\b/i,
  ],
  [
    "cover",
    "Insurance",
    "ShieldCheck",
    /\b(insurance|policy|policies|insurer|excess|coverage|insured)\b/i,
  ],
  [
    "tax",
    "Tax & filing",
    "Receipt",
    /\b(taxes?|hmrc|self[ -]?assessment|vat|income tax|paye|class 4|tax return|taxation)\b/i,
  ],
  [
    "terms",
    "Dictionary",
    "BookOpen",
    /\b(dictionary|define|definition|meaning|means?|what is an? |explain)\b/i,
  ],
  [
    "translate",
    "Translate",
    "Languages",
    /\b(translat\w*|interpreter|phrasebook)\b/i,
  ],
  [
    "proof",
    "Provider evidence",
    "BadgeCheck",
    /\b(proof of fulfilment|receipt|confirmation|provider evidence|fulfilment)\b/i,
  ],
  [
    "security",
    "Security",
    "Fingerprint",
    /\b(password|passphrase|biometric\w*|security|authentication)\b/i,
  ],
];
export const skills = hubs;
export function chief(text) {
  const q = text.trim().replace(/vehicle tax|car tax/gi, "road tax");
  if (/^(remind|schedule|book)\b/i.test(q)) return [];
  if (/^(translate|interpret)\b/i.test(q)) return ["translate"];
  if (/^(define|meaning of|explain the term|what does .+ mean)/i.test(q))
    return ["terms"];
  return [
    ...new Set(
      hubs
        .filter(([id, , , pattern]) =>
          pattern.test(id === "tax" ? q.replace(/road tax/gi, "") : q),
        )
        .map(([id]) => id),
    ),
  ];
}
export const guides = {};
function guide(section, name, title, blurb, link, area = "0123") {
  guides[name] = {
    section,
    title,
    blurb,
    area,
    url: "https://" + (link.includes(".") ? link : "www.gov.uk/" + link),
  };
}
guide(
  "garage",
  "dvla",
  "Check DVLA vehicle details",
  "Use the registration number on the official page. Compare the make and colour with the car.",
  "get-vehicle-information-from-dvla",
);
guide(
  "garage",
  "mot",
  "Check MOT status",
  "Check when the test runs out. Use the official date when adding a reminder.",
  "check-mot-status",
);
guide(
  "garage",
  "vTax",
  "Check vehicle tax",
  "Check the registration and tax status before driving.",
  "check-vehicle-tax",
);
guide(
  "garage",
  "sorn",
  "Taking a vehicle off the road",
  "Check when to tell DVLA that you will keep it off public roads.",
  "make-a-sorn",
);
guide(
  "garage",
  "licence",
  "Renew a driving licence",
  "Check your expiry date and the documents you need.",
  "renew-driving-licence",
  "012",
);
guide(
  "garage",
  "dva",
  "Northern Ireland driving licence",
  "Check renewal with the Driver & Vehicle Agency.",
  "www.nidirect.gov.uk/articles/renew-your-driving-licence",
  "3",
);
guide(
  "cover",
  "motor",
  "Motor insurance",
  "If you drive on a road or in a public place you normally need at least third-party cover. Check the driver and the use are covered.",
  "vehicle-insurance",
);
guide(
  "cover",
  "ombudsman",
  "Complain about an insurer",
  "Tell the insurer what went wrong and what would put it right. Keep the final reply. Check the Ombudsman time limits promptly.",
  "www.financial-ombudsman.org.uk/consumers/how-to-complain",
);
guide(
  "rights",
  "consumer",
  "A purchase went wrong",
  "Keep proof of purchase. Tell the seller what happened and ask for a remedy. The rules depend on how you bought it.",
  "consumer-protection-rights",
);
guide(
  "rights",
  "work",
  "Problems at work",
  "Keep a timeline and any letters. Ask Acas about your options and time limits promptly.",
  "www.acas.org.uk/contact",
  "012",
);
guide(
  "rights",
  "rent",
  "Renting in England",
  "Check your type of tenancy. Keep your agreement and copies of notices.",
  "private-renting",
  "0",
);
guide(
  "rights",
  "aid",
  "Help with legal costs",
  "Legal aid may pay for advice or a court case. Check the type of problem and financial rules.",
  "legal-aid",
  "01",
);
guide(
  "rights",
  "aidScot",
  "Scottish legal aid",
  "Ask a solicitor who takes legal aid about your case and the cost.",
  "www.mygov.scot/legal-aid",
  "2",
);
guide(
  "rights",
  "aidNI",
  "Legal aid in Northern Ireland",
  "Check what help is available and whether you need to pay anything.",
  "www.nidirect.gov.uk/articles/legal-aid",
  "3",
);
guide(
  "rights",
  "discrimination",
  "Unfair treatment",
  "Write down what happened and when. Check whether the law protects you. Get help quickly.",
  "discrimination-your-rights",
  "012",
);
guide(
  "rights",
  "adviser",
  "Immigration rights",
  "Use the adviser register before sharing private information. Check urgent deadlines in your letter.",
  "find-an-immigration-adviser",
);
guide(
  "tax",
  "need",
  "Do I need a return?",
  "Use HMRC’s checker for your circumstances. If HMRC asked for a return, do not ignore the notice.",
  "check-if-you-need-tax-return",
);
guide(
  "tax",
  "sa",
  "Self Assessment deadlines",
  "Check the year on your notice. Late registration and special circumstances can change filing dates.",
  "self-assessment-tax-returns/deadlines",
);
guide(
  "tax",
  "records",
  "Business records",
  "Keep sales, costs and evidence. Not every expense can be deducted.",
  "self-employed-records",
);
guide(
  "tax",
  "file",
  "File a return",
  "Review your figures and submit directly to HMRC. Keep the receipt.",
  "self-assessment-tax-returns/sending-return",
);
guide(
  "tax",
  "pay",
  "Pay your bill",
  "Use HMRC’s payment details and allow time for the money to arrive.",
  "pay-self-assessment-tax-bill",
);
guide(
  "tax",
  "advance",
  "Payments on account",
  "These are advance payments for your next bill. Check your HMRC statement before planning a payment.",
  "understand-self-assessment-bill/payments-on-account",
);
guide(
  "tax",
  "rates",
  "Income Tax bands",
  "The estimate uses the standard personal allowance.",
  "income-tax-rates",
  "013",
);
guide(
  "tax",
  "scot",
  "Scottish Income Tax",
  "Check Scottish bands for non-savings, non-dividend income.",
  "scottish-income-tax",
  "2",
);
guide(
  "tax",
  "ni",
  "Class 4 National Insurance",
  "Check whether you must pay National Insurance on your trading profit.",
  "self-employed-national-insurance-rates",
);
guide(
  "tax",
  "digital",
  "Making Tax Digital",
  "Check whether your self-employment or property income brings you into digital reporting.",
  "guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax",
);
guide(
  "tax",
  "company",
  "Corporation Tax",
  "Check your company’s own accounting period and reporting dates. Personal filing dates do not apply to company returns.",
  "corporation-tax",
);
guide(
  "tax",
  "vat",
  "VAT",
  "Check taxable turnover and whether you need to register.",
  "vat-registration",
);
export const listGuides = (section, r) =>
  Object.entries(guides).filter(
    ([, v]) => v.section === section && v.area.includes(String(r)),
  );
export function estimate(profit, r) {
  if (
    !ukFor(r) ||
    !Number.isSafeInteger(profit) ||
    profit < 0 ||
    profit > 100000
  )
    throw Error(
      "Enter whole pounds between 0 and 100,000 and select a UK nation.",
    );
  const bands =
    r === 2
      ? [
          [16537, 19],
          [29526, 20],
          [43662, 21],
          [75000, 42],
          [100000, 45],
        ]
      : [
          [50270, 20],
          [100000, 40],
        ];
  let last = 12570,
    tax = 0;
  for (const [top, rate] of bands) {
    tax += Math.max(0, Math.min(profit, top) - last) * rate;
    last = top;
  }
  const ni =
    Math.max(0, Math.min(profit, 50270) - 12570) * 6 +
    Math.max(0, profit - 50270) * 2;
  return { tax, ni, total: tax + ni, monthly: Math.ceil((tax + ni) / 12) };
}
export const milestones = [
  ["2026-10-05", "Tell HMRC if newly required"],
  ["2026-10-31", "Paper return if filing on paper"],
  ["2027-01-31", "File online if applicable"],
  ["2027-01-31", "Pay balance and any first payment on account"],
  ["2027-07-31", "Second payment on account if required"],
];
export function dateAt(d, h = 9) {
  if (!/^\d{4}-\d\d-\d\d$/.test(d)) throw Error("Check the date");
  const a = new Date(d + "T00:00:00");
  if (!Number.isFinite(+a) || a.getDate() !== Number(d.slice(-2)))
    throw Error("Invalid date");
  a.setHours(h, 0, 0, 0);
  return a;
}
export function queueFor(records, tasks, pending, now = new Date()) {
  const rows = [];
  for (const rec of records)
    for (const [label, date] of rec.dates) {
      if (!date) continue;
      const ref = [rec.id, label, date].join("|");
      if ([...tasks, ...pending, ...rows].some((t) => t.ref === ref)) continue;
      const at = dateAt(date);
      at.setDate(at.getDate() - rec.lead);
      if (at <= now) {
        if (dateAt(date, 23) <= now) continue;
        at.setTime(+now + 60000);
      }
      rows.push({
        ref,
        owner: rec.id,
        at: at.toISOString(),
        kind: rec.type === "tax" ? "Filing" : "Renewal",
        title: rec.title + " · " + label + " · " + date,
        details: "Check your official date. No submission or payment made.",
      });
    }
  return rows;
}
export const policyTypes = [
  "Motor",
  "Home",
  "Contents",
  "Travel",
  "Health",
  "Life",
  "Pet",
  "Business",
  "Other",
];
guide(
  "rights",
  "rentW",
  "Renting in Wales",
  "Check your occupation contract and the rules for repairs and notice.",
  "www.gov.wales/renting-homes-frequently-asked-questions-tenants",
  "1",
);
guide(
  "rights",
  "rentS",
  "Renting in Scotland",
  "Identify your tenancy type before checking rights or notice periods.",
  "www.mygov.scot/check-tenancy-type",
  "2",
);
guide(
  "rights",
  "rentNI",
  "Renting in Northern Ireland",
  "Check your tenancy agreement and keep records of rent and repairs.",
  "www.nidirect.gov.uk/articles/private-rent-and-tenancies",
  "3",
);
guide(
  "rights",
  "workNI",
  "Workplace disputes in NI",
  "Get advice on early conciliation and tribunal deadlines promptly.",
  "www.nidirect.gov.uk/articles/employment-related-tribunals",
  "3",
);
guide(
  "housing",
  "council",
  "Ask the council for housing help",
  "Tell the housing team if you have nowhere safe tonight or may lose your home soon. Ask for an assessment and a written answer.",
  "if-youre-homeless-at-risk-of-homelessness",
  "0",
);
guide(
  "housing",
  "cymru",
  "Find your council in Wales",
  "Ask the homelessness team for help now. If the office is closed, ask for emergency housing support.",
  "find-local-council",
  "1",
);
guide(
  "housing",
  "sc",
  "Contact a Scottish council",
  "Ask for the homeless team. Explain where you slept and whether you can safely return. Ask about temporary housing.",
  "www.mygov.scot/if-youre-homeless",
  "2",
);
function phone(
  key,
  area,
  title,
  num,
  url,
  desc = "Independent housing advice. Check opening times. This line cannot promise a bed.",
) {
  guide("housing", key, title, desc, url, area);
  guides[key].phone = num;
}
phone(
  "nihe",
  "3",
  "Housing Executive",
  "0344 8920 900",
  "www.housingrights.org.uk/housing-advice/homelessness",
  "Ask the Housing Executive for somewhere to stay tonight.",
);
phone(
  "niheLate",
  "3",
  "Housing Executive after hours",
  "0344 8920 908",
  "www.housingrights.org.uk/housing-advice/homelessness",
  "Emergency housing outside office hours.",
);
phone(
  "shelter",
  "0",
  "Shelter England",
  "0808 800 4444",
  "england.shelter.org.uk/get_help/helpline",
);
phone(
  "cymruPhone",
  "1",
  "Shelter Cymru",
  "08000 495 495",
  "sheltercymru.org.uk/housing-advice/telephone-advice/",
);
phone(
  "scPhone",
  "2",
  "Shelter Scotland",
  "0808 800 4444",
  "scotland.shelter.org.uk/get_help/helpline",
);
phone(
  "niPhone",
  "3",
  "Housing Rights",
  "028 9024 5640",
  "www.housingrights.org.uk/contact-us",
);
guide(
  "familylaw",
  "divorce",
  "Divorce in England and Wales",
  "Check the steps and fees. Find your marriage certificate if safe. Get advice about money before you finalise a divorce.",
  "get-a-divorce",
  "01",
);
guide(
  "familylaw",
  "finances",
  "Home, savings and pensions",
  "A divorce alone does not settle finances. Ask about a court order to make an agreement binding.",
  "money-property-when-relationship-ends",
  "01",
);
guide(
  "familylaw",
  "divSc",
  "Scottish divorce and dissolution",
  "Check which court process fits. Get advice on children, money and the home before filing.",
  "www.scotcourts.gov.uk/taking-action/divorce-and-dissolution-of-civil-partnership/guide-to-divorce-and-dissolution-of-civil-partnership/",
  "2",
);
guide(
  "familylaw",
  "divNi",
  "Divorce and dissolution in NI",
  "Check timing, court forms and fees. Ask about children and money before applying.",
  "www.nidirect.gov.uk/articles/getting-divorce-or-dissolving-civil-partnership",
  "3",
);
guide(
  "legacy",
  "will",
  "Writing a will",
  "Choose who should get your things and who will carry out your wishes. Check the signing and witness rules.",
  "make-will",
  "01",
);
guide(
  "legacy",
  "willSc",
  "Make a Scottish will",
  "Ask a solicitor about your family’s legal rights and how to sign. Tell someone you trust where the original is.",
  "www.mygov.scot/create-will",
  "2",
);
guide(
  "legacy",
  "willNi",
  "Make a will in NI",
  "Choose an executor. Check witness rules and keep the original safe.",
  "www.nidirect.gov.uk/articles/making-will",
  "3",
);
guide(
  "legacy",
  "probate",
  "Probate and estates",
  "Find the latest will. Check who can apply and if probate is needed. Get advice before sharing money.",
  "applying-for-probate",
  "01",
);
guide(
  "legacy",
  "confirmation",
  "Confirmation in Scotland",
  "Check what the executor must do. Ask about confirmation before collecting money or selling items.",
  "www.mygov.scot/executor-will",
  "2",
);
guide(
  "legacy",
  "estateNi",
  "Managing an estate in NI",
  "Check who can manage the estate and which grant they need. Check debts before paying anyone.",
  "www.nidirect.gov.uk/articles/dealing-deceased-persons-money-and-property",
  "3",
);
guide(
  "legacy",
  "iht",
  "Inheritance Tax",
  "List money, property, gifts and debts. Check what to report and when tax is due before sharing the estate.",
  "inheritance-tax",
);
guide(
  "legacy",
  "noWill",
  "If there is no will",
  "Use the official checker to see who may inherit. Get advice for a disputed or cross-border estate.",
  "inherits-someone-dies-without-will",
  "01",
);
guide(
  "legacy",
  "death",
  "After someone dies",
  "Start with registering the death. Check who to tell and what help may be available.",
  "after-a-death",
);
skills.push(
  ["schools", "School places", "School", /school|admissions|bursar/i],
  [
    "study",
    "Students",
    "GraduationCap",
    /universit|student|higher education|college|ucas|education/i,
  ],
  [
    "nursery",
    "Childcare",
    "Baby",
    /nurser|child ?care|childminder|working famil|single (mum|mother|parent|dad|father)/i,
  ],
  [
    "leave",
    "Parent leave",
    "UsersRound",
    /maternity|paternity|parental leave|pregnan|new baby/i,
  ],
  [
    "health",
    "NHS costs",
    "Pill",
    /prescription|dental|dentist|nhs cost|medication|medicine/i,
  ],
  [
    "move",
    "Update details",
    "MapPin",
    /redirect|moving (house|home)|change.*(address|phone|mobile|email|bank)|update.*(address|phone|email|bank)/i,
  ],
  [
    "credit",
    "Credit reports",
    "Wallet",
    /credit (file|score|report|rating)|dispute.*credit|credit dispute/i,
  ],
);
guide(
  "schools",
  "primary",
  "Primary school application",
  "Check your local authority deadline and how to list your preferred schools.",
  "apply-for-primary-school-place",
  "0",
);
guide(
  "schools",
  "secondary",
  "Secondary school application",
  "Check the closing date, entry rules and any extra forms.",
  "apply-for-secondary-school-place",
  "0",
);
guide(
  "schools",
  "appealSchool",
  "Refused a place?",
  "Read the refusal letter and check the appeal deadline straight away.",
  "schools-admissions/appealing-a-schools-decision",
  "0",
);
guide(
  "schools",
  "welsh",
  "School admissions in Wales",
  "Read admission and appeal rules. Ask your council how to apply.",
  "www.gov.wales/school-admissions",
  "1",
);
guide(
  "schools",
  "scottish",
  "Choose a school in Scotland",
  "Check the local school and how to make a placing request.",
  "www.mygov.scot/choose-school-for-child",
  "2",
);
guide(
  "schools",
  "northern",
  "Northern Ireland admissions",
  "Use Education Authority admissions for dates and applications.",
  "www.eani.org.uk/",
  "3",
);
guide(
  "schools",
  "private",
  "Private schools and fee help",
  "Ask each school about bursaries based on finances, scholarships, sibling discounts and payment plans. Ask what is included, how awards renew and when deposits become non-refundable.",
  "www.isc.co.uk/information-for-parents/school-fee-assistance-scholarships-and-bursaries/",
);
guide(
  "study",
  "apply",
  "Apply for higher education",
  "Check course requirements and application deadlines. Funding needs a separate check.",
  "higher-education-courses-find-and-apply",
);
guide(
  "study",
  "consumerStudy",
  "Student rights and complaints",
  "Save the course offer, costs and promised services. Ask for the complaints process and deadlines in writing.",
  "government/publications/higher-education-a-short-guide-to-consumer-rights-for-students/consumer-rights-for-undergraduate-students",
);
[
  "student-finance",
  "www.studentfinancewales.co.uk/",
  "www.saas.gov.uk/",
  "www.studentfinanceni.co.uk/",
].forEach((url, i) =>
  guide(
    "study",
    "finance" + i,
    "Apply for student funding",
    "Check which home nation funds you. Ask about tuition, living costs, disability help and dependants.",
    url,
    String(i),
  ),
);
guide(
  "study",
  "childGrant",
  "Childcare Grant",
  "Check help for students with children and how it affects other childcare support.",
  "childcare-grant",
  "0",
);
guide(
  "study",
  "parentGrant",
  "Parents’ Learning Allowance",
  "Check support for studying while raising a child.",
  "parents-learning-allowance",
  "0",
);
[
  "check-eligible-free-childcare-if-youre-working",
  "www.gov.wales/get-30-hours-childcare-3-and-4-year-olds/apply",
  "www.mygov.scot/childcare-costs-help/funded-early-learning-and-childcare",
  "www.nidirect.gov.uk/articles/help-paying-approved-childcare",
].forEach((url, i) =>
  guide(
    "nursery",
    "funded" + i,
    [
      "Working parent hours",
      "Childcare Offer for Wales",
      "Funded early learning",
      "Approved childcare support",
    ][i],
    "Check each child’s age and start date. Ask the nursery or childminder about places, fees, meals and school holidays.",
    url,
    String(i),
  ),
);
guide(
  "nursery",
  "taxfree",
  "Tax-Free Childcare",
  "Check this before switching. You cannot get Tax-Free Childcare and Universal Credit together.",
  "tax-free-childcare",
);
guide(
  "nursery",
  "ucCare",
  "Universal Credit childcare costs",
  "Check how to report paid childcare. Save receipts showing the child, provider, dates and cost.",
  "help-with-childcare-costs/universal-credit",
  "012",
);
guide(
  "nursery",
  "single",
  "Single parent advice",
  "Ask Gingerbread about childcare while working, studying or looking for work.",
  "www.gingerbread.org.uk/find-information/working/childcare/",
  "01",
);
guide(
  "nursery",
  "maintain",
  "Child maintenance",
  "Check the options and discuss safety concerns with the service.",
  "child-maintenance-service",
  "012",
);
[
  [
    "Maternity leave and pay",
    "maternity-pay-leave",
    "statutory-maternity-leave",
  ],
  ["Paternity leave and pay", "paternity-pay-leave", "statutory-paternity-pay"],
  [
    "Shared parental leave",
    "shared-parental-leave-and-pay",
    "shared-parental-leave-and-pay",
  ],
].forEach(([title, url, ni], i) => {
  const desc =
    "Check eligibility, pay and notice separately. Ask your employer for written dates and any extra pay.";
  guide("leave", "parent" + i, title, desc, url, "012");
  guide(
    "leave",
    "parentNI" + i,
    title,
    desc,
    "www.nidirect.gov.uk/articles/" + ni,
    "3",
  );
});
guide(
  "leave",
  "allowance",
  "Maternity Allowance",
  "Check this if self-employed or unable to get statutory maternity pay.",
  "maternity-allowance",
  "012",
);
guide(
  "health",
  "rx",
  "Prescription charges",
  "Check your exemption before claiming free prescriptions. Having a benefit alone may not be enough.",
  "faq.nhsbsa.nhs.uk/knowledgebase/article/KA-25779/en-us",
  "0",
);
guide(
  "health",
  "preg",
  "Maternity exemption",
  "Ask your midwife or doctor how to apply and check your certificate dates.",
  "faq.nhsbsa.nhs.uk/knowledgebase/article/KA-03857/en-us",
  "0",
);
guide(
  "health",
  "dent",
  "Find an NHS dentist",
  "Contact the practice to check if it can take new NHS patients.",
  "www.nhs.uk/service-search/find-a-dentist",
  "0",
);
guide(
  "health",
  "lowIncome",
  "NHS Low Income Scheme",
  "Check help with health costs. Ask about the form and what proof is needed before paying.",
  "www.nhsbsa.nhs.uk/nhs-low-income-scheme",
  "012",
);
[
  "www.nhs.uk/nhs-services/dentists/how-much-nhs-dental-treatment-costs/",
  "www.gov.wales/nhs-dental-charges-and-exemptions",
  "www.nhsinform.scot/care-support-and-rights/nhs-services/dental/receiving-nhs-dental-treatment-in-scotland/",
  "www.nidirect.gov.uk/articles/help-health-costs",
].forEach((url, i) =>
  guide(
    "health",
    "dental" + i,
    "Dental costs and exemptions",
    "Ask which treatment is NHS, what you must pay and what proof you need for help.",
    url,
    String(i),
  ),
);
export function cost(units, price, extras, award) {
  if (
    [units, price, extras, award].some(
      (n) => !Number.isSafeInteger(n) || n < 0,
    ) ||
    units < 1 ||
    units > 366 ||
    award > units * price + extras ||
    !Number.isSafeInteger(units * price + extras)
  )
    throw Error("Check charges and confirmed support.");
  return units * price + extras - award;
}
guide(
  "move",
  "mail",
  "Royal Mail Redirection",
  "Check who is included, proof of address, charges and the end date. Tell senders separately. If sharing your new address is unsafe, ask for confidential help first.",
  "www.royalmail.com/personal/receiving-mail/redirection",
);
guide(
  "move",
  "hmrc",
  "Update HMRC details",
  "Check your address and personal details directly with HMRC.",
  "find-hmrc-contacts/change-your-address-and-personal-details",
);
guide(
  "move",
  "ucChange",
  "Universal Credit changes",
  "Use your own account to report changes promptly. Check housing and bank details separately.",
  "universal-credit/changes-of-circumstances",
  "012",
);
guide(
  "move",
  "changeLicence",
  "Driving licence address",
  "Update your licence separately from your vehicle log book.",
  "change-address-driving-licence",
  "012",
);
guide(
  "move",
  "v5c",
  "Vehicle log book",
  "Check each vehicle separately. Have your V5C ready.",
  "change-address-v5c",
);
guide(
  "credit",
  "reports",
  "Understand your credit file",
  "Review names, address links, financial connections, searches, balances, missed payments and unfamiliar accounts. Compare scores only on the same scale at the same agency.",
  "www.moneyhelper.org.uk/en/everyday-money/credit/how-to-check-your-credit-report",
);
[
  ["Experian", "www.experian.co.uk/consumer/statutory-report.html"],
  ["Equifax", "www.equifax.co.uk/Products/credit/statutory-report.html"],
  ["TransUnion", "www.transunionstatreport.co.uk/"],
].forEach(([name, url], i) =>
  guide(
    "credit",
    "report" + i,
    name + " • statutory report",
    "Request the report directly for free. A score is a separate measure. Contact the agency and lender about mistakes.",
    url,
  ),
);
guide(
  "credit",
  "dispute",
  "Escalating a complaint",
  "Keep your original complaint and reply. Check if the Ombudsman covers your case and check the time limit.",
  "www.financial-ombudsman.org.uk/consumers/how-to-complain",
);
export const senders = [
  "Bank or lender",
  "Employer or payroll",
  "Pension",
  "Tax office",
  "Benefit office",
  "Council",
  "Driving licence",
  "Vehicle log book",
  "Insurer",
  "School or nursery",
  "Doctor and dentist",
  "Utilities",
  "Phone and broadband",
  "Memberships",
  "Postal redirection",
];
export const changes = ["Email", "Phone", "Home address", "Payment details"];
export function makeDraft(r) {
  const [agency, , date, alias, issue] = r.values;
  if (r.type === "credit")
    return `Dear ${agency || "credit team"},\nPlease investigate the entry for ${alias || "[account alias]"} on my report dated ${date || "[date]"}. I believe it is incorrect because ${issue || "[reason]"}. The correct information is [correction]. My supporting evidence is [list]. Please check with the data supplier, correct any errors and confirm your findings in writing.`;
  return `Dear ${agency},\nPlease tell me how to update my ${r.values[1]} using your secure process. Please confirm the effective date and send a reference when complete.`;
}
// Compare observations for the same member, agency and scale only.
export function scoreChanges(rows) {
  const groups = new Map();
  for (const {
    values: [agency, raw, date, , , , person],
  } of rows) {
    const parts = raw?.match(/^(\d{1,5})\s*\/\s*(\d{1,5})$/);
    if (
      !parts ||
      !agency.trim() ||
      !person?.trim() ||
      +parts[1] > +parts[2] ||
      +parts[2] === 0 ||
      !date
    )
      continue;
    const key = JSON.stringify([
      agency.trim().toLowerCase(),
      parts[2],
      person.trim().toLowerCase(),
    ]);
    if (!groups.has(key)) groups.set(key, []);
    groups
      .get(key)
      .push({ agency, person, date, score: +parts[1], scale: +parts[2] });
  }
  return [...groups.values()].flatMap((list) => {
    list.sort((a, b) => b.date.localeCompare(a.date));
    const [current, previous] = list;
    if (
      !previous ||
      current.date === previous.date ||
      previous.date === list[2]?.date
    )
      return [];
    return [
      {
        ...current,
        previous: previous.date,
        delta: current.score - previous.score,
      },
    ];
  });
}

skills.push(
  [
    "sos",
    "Emergency help",
    "Siren",
    /\b999\b|\b111\b|emergenc|domestic (abuse|violence)|unsafe at home|being hurt|partner hit|coercive control/i,
  ],
  [
    "places",
    "Maps & location",
    "MapPin",
    /\bmaps?\b|satellite|street view|where am i|\blocation\b|navigate|directions/i,
  ],
  [
    "incident",
    "Crime & incidents",
    "FileWarning",
    /crime|incident|burglary|stolen|neighbourhood watch|report theft/i,
  ],
  [
    "away",
    "Going away",
    "Plane",
    /going away|holiday note|house sitt|pet sitt|away note/i,
  ],
  [
    "trades",
    "Find a trade",
    "Wrench",
    /\bdiy\b|plumb|electrician|builder|rubbish|waste (removal|carrier|collect)|handyman|checkatrade|tradesperson/i,
  ],
  [
    "exchange",
    "Marketplace",
    "ShoppingBag",
    /marketplace|market place|freecycl|freegle|giv(e|ing) away|sell my|donate stuff/i,
  ],
);
guide(
  "trades",
  "check",
  "Checkatrade",
  "Search by trade and postcode. Check the individual business, references, insurance and written quote.",
  "www.checkatrade.com/",
);
guide(
  "trades",
  "trustmark",
  "TrustMark search",
  "Check the registered business and the work it is registered for.",
  "www.trustmark.org.uk/homeowner/find-a-tradesperson",
);
guide(
  "trades",
  "competent",
  "Building and electrical work",
  "Check whether the proposed work needs approval and what certificates you should receive.",
  "building-regulations-approval/use-a-competent-person-scheme",
  "01",
);
guide(
  "trades",
  "gasSafe",
  "Gas Safe Register",
  "Check the engineer and the work shown on their card before gas work begins.",
  "www.gassaferegister.co.uk/",
);
guide(
  "trades",
  "diy",
  "DIY and improvements",
  "Check approvals before beginning work. Leave gas, unsafe wiring and structural hazards to qualified professionals.",
  "building-regulations-approval",
  "01",
);
guide(
  "trades",
  "large",
  "Council bulky waste collection",
  "Check what your council takes, the price and when to put items out.",
  "collection-large-waste-items",
);
[
  "environment.data.gov.uk/public-register/view/search-waste-carriers-brokers",
  "naturalresources.wales/permits-and-permissions/check-a-waste-carrier/?lang=en",
  "www2.sepa.org.uk/wastecarriers/",
  "www.daera-ni.gov.uk/articles/introduction-public-registers",
].forEach((url, i) =>
  guide(
    "trades",
    "waste" + i,
    "Waste carrier register",
    "Check the trading name and carrier registration with the regulator. Keep the quote and a receipt showing who took the waste.",
    url,
    String(i),
  ),
);
guide(
  "incident",
  "policeEW",
  "Report to police online",
  "For non-emergencies in England and Wales. Use 999 for immediate danger or a crime in progress.",
  "www.police.uk/pu/contact-us/what-and-how-to-report/how-to-report/",
  "01",
);
guide(
  "incident",
  "policeSc",
  "Police Scotland",
  "Check reporting options for non-urgent incidents in Scotland.",
  "www.scotland.police.uk/contact-us/",
  "2",
);
guide(
  "incident",
  "policeNI",
  "Police Service of Northern Ireland",
  "Choose the appropriate non-emergency reporting route.",
  "www.psni.police.uk/report",
  "3",
);
guide(
  "incident",
  "watch",
  "Neighbourhood Watch",
  "Find a local group. Report incidents to police directly. Do not post accusations or identifying information.",
  "www.ourwatch.org.uk/joinNW",
  "01",
);
guide(
  "incident",
  "nearby",
  "Local policing",
  "Check your area, local priorities and police contact details.",
  "www.police.uk/pu/your-area/",
  "01",
);
guide(
  "exchange",
  "freegle",
  "Freegle",
  "Give useful items away or request something locally.",
  "www.ilovefreegle.org/",
);
guide(
  "exchange",
  "freecycle",
  "Freecycle",
  "Find your local reuse group.",
  "www.freecycle.org/",
);
guide(
  "exchange",
  "ebay",
  "eBay UK",
  "Use the platform’s messaging and payment protections. Do not trust payment screenshots.",
  "www.ebay.co.uk/",
);

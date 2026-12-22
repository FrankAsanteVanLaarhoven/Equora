export const roles = [
  "Individual",
  "Sole trader",
  "Limited company",
  "Charity",
];
export const regions = [
  "England",
  "Wales",
  "Scotland",
  "Northern Ireland",
  "Ireland",
  "EU",
  "United States",
];
export const flags = [
  "Universal Credit",
  "Pension Credit",
  "Low income",
  "Children",
  "Studying",
  "Disability",
  "Pension age",
  "Renting",
  "Moving country",
  "Employer",
  "Looking for funding",
];
export const categories = [
  "Birthday",
  "School run",
  "Activity",
  "Budget",
  "Fuel",
  "Reminder",
  "Subscription",
  "Renewal",
  "Filing",
  "GP visit",
  "Health check",
  "Care",
  "Medication",
  "Childcare",
  "Gym",
  "Exercise",
  "Holiday",
  "Deal",
  "Work",
  "Application",
  "Social",
  "Savings",
  "Routine",
  "Opportunity",
  "Goal",
  "Note",
  "CRM",
  "Playbook",
  "Project",
  "Studio",
];
const uk = "0123";
export const sources = [];
function add(mask, types, rows) {
  for (const [title, link, tag = "", hint = ""] of rows)
    sources.push({ title, url: "https://" + link, mask, types, tag, hint });
}
add(uk, "0", [
  [
    "Broadband social tariffs",
    "www.ofcom.org.uk/phones-and-broadband/saving-money/social-tariffs",
    "Universal Credit|Pension Credit",
    "Check the account holder, eligible payments, speed and provider terms.",
  ],
  [
    "Benefit calculators",
    "www.gov.uk/benefits-calculators",
    "Low income|Children|Disability|Pension age|Renting",
  ],
  ["Childcare support", "www.gov.uk/childcare-calculator", "Children"],
  ["State Pension", "www.gov.uk/state-pension-age", "Pension age"],
  ["Disability support", "www.gov.uk/browse/benefits/disability", "Disability"],
  ["Housing help", "www.gov.uk/browse/housing-local-services", "Renting"],
  ["Student finance", "www.gov.uk/student-finance", "Studying"],
  [
    "Immigration status & share codes",
    "www.gov.uk/view-prove-immigration-status",
    "Moving country",
  ],
  [
    "Work permits & visas",
    "www.gov.uk/browse/visas-immigration/work-visas",
    "Moving country",
  ],
  ["National Insurance number", "www.gov.uk/find-national-insurance-number"],
  ["Employment forms · P45 and P60", "www.gov.uk/paye-forms-p45-p60-p11d"],
  ["Register to vote", "www.gov.uk/register-to-vote"],
  ["MP finder", "members.parliament.uk/FindYourMP"],
  ["Political parties", "search.electoralcommission.org.uk/"],
  [
    "Transport concessions",
    "www.gov.uk/apply-for-disabled-bus-pass",
    "Disability",
  ],
]);
add("01", "0", [
  [
    "Water bill support",
    "www.ccw.org.uk/save-money-and-water/help-with-bills/",
    "Low income|Pension Credit",
  ],
]);
add("012", "0", [
  [
    "Energy assistance",
    "www.gov.uk/the-warm-home-discount-scheme",
    "Low income|Pension Credit",
  ],
]);
add("0", "0", [
  ["NHS services & appointments", "www.nhs.uk/nhs-app/"],
  [
    "Find an NHS number",
    "www.nhs.uk/nhs-services/online-services/find-nhs-number/",
  ],
]);
add(uk, "0123", [
  ["Find a local council", "www.gov.uk/find-local-council"],
  ["Explore GOV.UK", "www.gov.uk/browse"],
  ["Open data", "www.data.gov.uk/"],
  [
    "Public grants",
    "www.find-government-grants.service.gov.uk/",
    "Looking for funding",
  ],
  ["Tax account", "www.gov.uk/log-in-register-hmrc-online-services"],
]);
add("01", "0123", [
  ["Planning and extensions", "www.gov.uk/planning-permission-england-wales"],
  ["Land and property", "www.gov.uk/search-property-information-land-registry"],
  ["Parking disputes", "www.gov.uk/parking-tickets/challenging-a-ticket"],
]);
add(uk, "123", [
  [
    "Business finance",
    "www.gov.uk/business-finance-support",
    "Looking for funding",
  ],
  ["Employer PAYE", "www.gov.uk/paye-for-employers", "Employer"],
  ["Contracts Finder", "www.contractsfinder.service.gov.uk/"],
]);
add(uk, "1", [["Self Assessment", "www.gov.uk/self-assessment-tax-returns"]]);
add(uk, "2", [
  [
    "Companies House filing",
    "www.gov.uk/file-your-confirmation-statement-with-companies-house",
  ],
  ["Company accounts", "www.gov.uk/annual-accounts"],
]);
add("01", "3", [
  ["Charity reporting", "www.gov.uk/send-charity-annual-return"],
]);
add("1", "0123", [
  ["Welsh Government services", "www.gov.wales/"],
  ["Business Wales", "businesswales.gov.wales/"],
  ["NHS Wales", "www.nhs.wales/"],
]);
add("2", "0123", [
  ["Scottish benefits and grants", "www.mygov.scot/benefits"],
  ["Scottish councils", "www.mygov.scot/find-your-local-council"],
  ["NHS inform", "www.nhsinform.scot/"],
  ["Scottish Charity Regulator", "www.oscr.org.uk/"],
]);
add("3", "0123", [
  ["NI Direct", "www.nidirect.gov.uk/"],
  [
    "NI councils",
    "www.nidirect.gov.uk/contacts/local-councils-in-northern-ireland",
  ],
  ["NI Business Info", "www.nibusinessinfo.co.uk/"],
  ["Charity Commission NI", "www.charitycommissionni.org.uk/"],
]);
add("4", "0123", [
  ["Irish public services", "www.gov.ie/"],
  ["Social protection", "www.mywelfare.ie/", "Low income|Children"],
  ["Citizens Information", "www.citizensinformation.ie/"],
  ["Health services", "www.hse.ie/"],
  ["Local Government Ireland", "www.localgov.ie/"],
  ["Revenue Ireland", "www.revenue.ie/"],
  ["Local Enterprise Office", "www.localenterprise.ie/", "Looking for funding"],
]);
add("45", "0123", [
  ["Your Europe", "europa.eu/youreurope/"],
  ["European public data", "data.europa.eu/"],
  [
    "EU funding and tenders",
    "ec.europa.eu/info/funding-tenders/opportunities/portal/screen/home",
    "Looking for funding",
  ],
  ["EURES jobs", "eures.europa.eu/"],
]);
add("6", "0123", [
  ["Federal services", "www.usa.gov/"],
  ["State and local government", "www.usa.gov/local-governments"],
  [
    "Benefits finder",
    "www.usa.gov/benefit-finder",
    "Children|Low income|Disability|Pension age",
  ],
  ["Federal grants", "www.grants.gov/", "Looking for funding"],
  ["SEC EDGAR", "www.sec.gov/edgar/search/"],
  ["NIH eRA research administration", "www.era.nih.gov/"],
  [
    "Emergency rental assistance · Treasury",
    "home.treasury.gov/policy-issues/emergency-rental-assistance-program",
    "Renting",
  ],
  ["Small Business Administration", "www.sba.gov/"],
  ["Federal contracts", "sam.gov/"],
  ["IRS", "www.irs.gov/"],
  ["Student aid", "studentaid.gov/", "Studying"],
]);
export function match(p) {
  return sources
    .filter(
      (s) =>
        s.mask.includes(String(p.region)) &&
        p.roles.some((r) => s.types.includes(String(r))),
    )
    .map((s) => ({
      ...s,
      reasons: p.flags.filter((f) => s.tag.split("|").includes(f)),
    }))
    .sort((a, b) => b.reasons.length - a.reasons.length);
}
export function pennies(x) {
  if (!/^\d{1,8}(\.\d{1,2})?$/.test(String(x)))
    throw Error("Use a positive amount with up to two decimal places");
  return Math.round(Number(x) * 100);
}
export function compare(old, offer, bill) {
  let [a, b, c] = [old, offer, bill].map(pennies);
  if (b >= a) throw Error("Expected price must be lower than your old price");
  return { same: b === c, monthly: a - c, annual: (a - c) * 12 };
}
export function advance(iso, repeat, anchor) {
  let d = new Date(iso);
  if (repeat === "Daily") d.setDate(d.getDate() + 1);
  else if (repeat === "Weekly") d.setDate(d.getDate() + 7);
  else {
    d.setDate(1);
    d.setMonth(d.getMonth() + (repeat === "Monthly" ? 1 : 12));
    d.setDate(
      Math.min(
        anchor,
        new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(),
      ),
    );
  }
  return d.toISOString();
}
export function intent(x) {
  let t = x.toLowerCase();
  for (let [r, k] of [
    [/bigger|larger|increase font/, "larger"],
    [/smaller|decrease font/, "smaller"],
    [/bold/, "bold"],
    [/dark mode/, "dark"],
    [/light mode/, "light"],
    [
      /remind|schedule|appointment|renew|subscribe|subscription|book |routine|deadline|gym|medication/,
      "new",
    ],
    [/vault|passport|scan|upload|document/, "vault"],
    [/plan|calendar|agenda|today/, "plan"],
    [/clock|time zone/, "clock"],
    [/approval|application status/, "cases"],
    [/profile|circumstances/, "profile"],
    [/setting|theme/, "settings"],
  ])
    if (r.test(t)) return k;
  return "search";
}
// Accept one explicitly labelled total. Ambiguous input always needs manual review.
export function billTotal(text) {
  const hits = [
    ...text.matchAll(
      /^\s*(?:total due|amount due|total to pay|bill total|total amount due)\s*:?\s*([£€$])\s*(\d{1,8}\.\d{2})\s*$/gim,
    ),
  ];
  if (hits.length !== 1) return null;
  return {
    currency: { "£": "GBP", "€": "EUR", $: "USD" }[hits[0][1]],
    value: hits[0][2],
  };
}
export function deadlines(input, now = new Date()) {
  const items = new Map();
  for (const line of input.split(/\n/)) {
    const m = line.match(
      /\b(renews?|renewal|expires?|expiry|due|file by|deadline|appointment|payment date)(?: date)?(?: on)?[\s:–-]+(\d{4}-\d\d-\d\d|\d\d\/\d\d\/\d{4})(?:[T ](?:at )?(\d\d?):(\d\d))?/i,
    );
    if (!m) continue;
    const date = m[2].includes("/")
        ? m[2].split("/").reverse().join("-")
        : m[2],
      hour = +(m[3] || 9),
      minute = +(m[4] || 0);
    const d = new Date(date + "T00:00:00");
    if (
      !Number.isFinite(+d) ||
      d.getDate() !== +date.slice(-2) ||
      hour > 23 ||
      minute > 59
    )
      continue;
    d.setHours(hour, minute, 0, 0);
    const kind = /renew|expir/i.test(m[1])
      ? "Renewal"
      : /file|deadline/i.test(m[1])
        ? "Filing"
        : "Reminder";
    const title = line.trim().slice(0, 150);
    items.set(title + "|" + d.toISOString(), {
      title,
      at: d.toISOString(),
      kind,
      past: d < now,
    });
  }
  return [...items.values()].slice(0, 40);
}

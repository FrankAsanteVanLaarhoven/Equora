export const contacts = {
  bank: ["Bank fraud line • participating banks", "159"],
  debt: ["StepChange • free debt advice", "0800 138 1111"],
  report: [
    "Report Fraud • England, Wales and Northern Ireland",
    "0300 123 2040",
  ],
  police: ["Police Scotland • non-emergency", "101"],
};
export const sources = {
  complaint: [
    "Debt collection complaints",
    "www.financial-ombudsman.org.uk/consumers/complaints-can-help/credit-borrowing-money/debt-collecting",
  ],
  bailiff: [
    "Bailiff complaints in England and Wales",
    "www.gov.uk/your-rights-bailiffs/how-to-complain-about-a-bailiff",
  ],
  debtNI: [
    "Debt options in Northern Ireland",
    "www.moneyhelper.org.uk/en/money-troubles/dealing-with-debt/options-for-clearing-your-debts-northern-ireland",
  ],
  debtSc: [
    "Debt options in Scotland",
    "www.moneyhelper.org.uk/en/money-troubles/dealing-with-debt/options-for-clearing-your-debts-scotland.html",
  ],
  bill: [
    "Prioritise bills",
    "www.moneyhelper.org.uk/en/everyday-money/credit/how-to-prioritise-your-debts",
  ],
  help: [
    "Find free debt advice",
    "www.moneyhelper.org.uk/en/money-troubles/dealing-with-debt/debt-advice-locator",
  ],
  agent: [
    "Debt collectors at home",
    "www.stepchange.org/debt-info/debt-collection/home-visits-from-debt-collectors.aspx",
  ],
  ew: ["Bailiff powers", "www.gov.uk/your-rights-bailiffs"],
  sc: [
    "Sheriff officers",
    "www.mygov.scot/sheriff-officer-powers-rights/entering-your-home-work",
  ],
  ni: [
    "Enforcement of Judgments Office",
    "www.justice-ni.gov.uk/articles/enforcement-judgments-office",
  ],
  options: [
    "Debt options in England and Wales",
    "www.gov.uk/options-for-dealing-with-your-debts",
  ],
  pause: [
    "Breathing Space in England and Wales",
    "www.gov.uk/options-for-dealing-with-your-debts/breathing-space",
  ],
  fraud: ["Report Fraud", "www.reportfraud.police.uk/"],
  scam: [
    "Reporting calls and texts",
    "www.ofcom.org.uk/phones-and-broadband/scam-calls-and-messages/what-to-do-about-a-scam-call-text-or-message",
  ],
  bank: [
    "Check participating banks",
    "stopscamsuk.org.uk/our-programmes/159-phone-number/",
  ],
};
export const debts = [
  [
    "Rent or mortgage",
    "Landlord or mortgage lender",
    "Ask for a statement and an affordable arrears plan. Get housing advice today about any eviction or possession notice.",
  ],
  [
    "Energy",
    "Energy supplier’s hardship team",
    "Ask about a payment plan, hardship funds and help keeping the supply on. Tell them about medical equipment and heating needs.",
  ],
  [
    "Council Tax or rates",
    "Council or Northern Ireland rates office",
    "Check the bill, reductions and who is liable. Ask for instalments and a pause on recovery.",
  ],
  [
    "Income Tax or VAT",
    "HMRC via your own tax account",
    "Check each tax year, missing returns and charges. Ask about Time to Pay. Keep filing returns due.",
  ],
  [
    "Court fine or maintenance",
    "Issuing court or maintenance service",
    "Contact the issuing office urgently. Ask how to request a review or payment change. Follow the current order until it changes.",
  ],
  [
    "Essential vehicle finance",
    "Finance provider",
    "Check the agreement and arrears. Ask for hardship options and advice before returning a vehicle or signing anything.",
  ],
  [
    "Cards, loans or overdraft",
    "Lender’s financial difficulty team",
    "After essentials and urgent bills, ask for affordable payments and a freeze on interest and fees. Ask for written terms.",
  ],
  [
    "Water, phone or broadband",
    "Provider’s support team",
    "Check charges, cheaper tariffs, hardship grants and staged repayment. Explain any risk to essential communication or care.",
  ],
  [
    "Unknown, disputed or old debt",
    "Original creditor and a free debt adviser",
    "Ask for the agreement, balance breakdown and authority to collect. Get advice before acknowledging liability or paying. Time limits vary.",
  ],
  [
    "Business or guaranteed debt",
    "Business debt adviser",
    "Identify whether the borrower is you or a company. Check guarantees and security. Seek specialist advice before moving money or assets.",
  ],
];
export function debtScript(i) {
  const d = debts[i];
  if (!d) throw Error("Select a debt.");
  return i === 8
    ? "I do not recognise this debt. Please send proof of the original agreement, the full balance breakdown and your authority to collect. I do not admit liability. Please respond in writing."
    : "I am seeking advice about " +
        d[0].toLowerCase() +
        ". Please confirm the amount, deadlines and available hardship options in writing. Can you pause collection while I get advice? I cannot agree a payment today.";
}
export const scripts = {
  call: [
    "A caller wants money",
    "I will not discuss this on an incoming call. Please write to me. I am hanging up now.",
    [
      "End the call with your phone’s red button. Do not press keypad options or share a password, PIN or one-time code.",
      "Ignore the name and number on screen. A fraudster can copy them. Use another phone if possible, or wait at least five minutes on a landline.",
      "Use the number on your card, a previous statement or the official app. Never use a number the caller gave you.",
      "For a debt, check the original creditor, amount, collector and any deadline. Ask for proof in writing. For a relative, call their usual number.",
    ],
  ],
  door: [
    "Someone is at my door",
    "Please show identification and written authority through the window or letterbox. I need time to check them.",
    [
      "Stay inside if safe. Speak through the closed door. Do not hand over cards, cash or codes. Do not physically resist.",
      "Ask who sent them. Are they an ordinary collector or enforcing a court order? Note their name, employer and reference.",
      "Check with the creditor or issuing office using an independent number. Tell them if you are unwell, disabled or need a trusted person present. Ask for a pause.",
      "An ordinary debt collector cannot force entry or seize goods. Ask them to leave and write to you. If they claim enforcement powers, select your nation below now.",
    ],
  ],
  ew: [
    "England and Wales",
    "Please show your enforcement ID, authority, fees and the debt details.",
    [
      "You usually do not have to open the door to a bailiff. Keep it closed while checking their authority.",
      "Exceptions include certain criminal fines, Income Tax or Stamp Duty as a last resort. Prior entry or an existing goods agreement can change the position.",
      "Get urgent advice. Goods outside, such as a car, may still be at risk. Do not hide goods or obstruct lawful enforcement.",
    ],
  ],
  sc: [
    "Scotland",
    "Please show the court authority and explain what it permits.",
    [
      "A sheriff officer may have permission to enter. Ask to see the document and verify it with the issuing court.",
      "With authority to enter, reasonable force may be allowed. Do not physically resist. Ask for help from a debt adviser now.",
    ],
  ],
  ni: [
    "Northern Ireland",
    "Please show your official ID and the order you are enforcing.",
    [
      "The Enforcement of Judgments Office handles civil judgment enforcement. Check any claim to act for it directly with the office.",
      "Ask what the order allows. Do not apply English bailiff rules. Get urgent local advice and do not obstruct lawful action.",
    ],
  ],
  loss: [
    "I gave details or paid",
    "I may have been scammed. Please protect my account and try to stop or recover the payment.",
    [
      "Stop contact now. If someone controls your device, disconnect it from the internet and use another safe phone.",
      "Call your bank immediately using your card or official app. Ask to secure cards and accounts, recall transfers and check reimbursement. Get a reference.",
      "From a clean device, change exposed passwords, starting with email. Contact your mobile provider if your SIM or number may be affected.",
      "Keep messages, numbers, dates and receipts. Report the incident. Tell a trusted person. Never pay a recovery fee to an unexpected caller.",
    ],
  ],
};
const patterns = [
  [
    "Move money or share access",
    /safe (?:bank )?account|move (?:your )?(?:funds|money)|transfer (?:your )?(?:funds|money)|gift cards?|crypto(?:currency)?|wire money/,
  ],
  [
    "Code or password request",
    /pass(?:word|code)|\bpin\b|\botp\b|one[- ]time|verification code|security code|[46][ -]?digit code/,
  ],
  [
    "Remote access",
    /anydesk|teamviewer|quick ?support|remote (?:access|control)|share (?:your )?screen|install (?:an?|this|the) app/,
  ],
  [
    "Urgency, secrecy or threats",
    /urgent|immediate|act now|today only|last (?:warning|chance)|final notice|arrest|suspend|within \d+ (?:hour|minute)|do not tell|keep (?:this|it) secret/,
  ],
  [
    "Unexpected change or payment",
    /new (?:phone|number|bank)|hi (?:mum|dad)|unpaid|redelivery|re-?delivery|pay now|refund|missed delivery|payment due|toll charge/,
  ],
  [
    "Link in message",
    /https?:|www\.|\b[a-z0-9-]+\.(?:com|uk|org|net|info|xyz|top|link|io|ly|click)\b/,
  ],
];
export function inspect(s) {
  const normal = s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u200b-\u200f\ufeff]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!normal) throw Error("Enter a short description first.");
  return patterns.filter(([, p]) => p.test(normal)).map(([label]) => label);
}
export function phone(raw) {
  const n = raw.replace(/[\s()-]/g, "").replace(/^(?:\+44|0044|0)/, "44");
  if (!/^(?:\+44|0044|0)[1-35789]\d{9}$/.test(raw.replace(/[\s()-]/g, "")))
    throw Error(
      "Enter one full UK number starting with 0 or +44. Short codes cannot be added.",
    );
  return n;
}
export function protectionIntent(q) {
  if (/^(?:remind|schedule|book)\b/i.test(q)) return;
  if (
    /scam|fraud|debt|bailiff|collector|sheriff officer|spam|phishing|suspicious|caller id|block.*call|arrears|doorstep/i.test(
      q,
    )
  ) {
    if (/lost money|gave|shared|sent money|paid (?:a |the )?scam/i.test(q))
      return "loss";
    if (/door|bailiff|sheriff officer|visit/i.test(q)) return "door";
    if (/harass|complain/i.test(q)) return "complaint";
    if (/answer|calling|on the phone|phone call/i.test(q)) return "call";
    if (/block|caller id/i.test(q)) return "rules";
    if (/text|sms|message/i.test(q)) return "text";
    if (/debt|arrears|collector/i.test(q)) return "debts";
    return "home";
  }
}

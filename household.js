export const statuses = [
  "Prefer not to say / unsure",
  "British or Irish citizen",
  "EU settled status",
  "EU pre-settled status",
  "EU scheme · check my position",
  "Waiting for asylum decision",
  "Refugee status granted",
  "Humanitarian protection",
  "No recourse to public funds",
  "Other visa or permission",
  "Refusal or appeal",
];
export const kinds = ["Adult", "Child or young person"];
export const familyRoles = [
  "Me",
  "Partner",
  "Other parent",
  "My parent",
  "Other adult",
];
export const placements = [
  "Birth family",
  "Adoption or placement",
  "Foster placement",
  "Kinship or guardian",
  "Shared care",
];
export const relationships = [
  "Prefer not to say",
  "Single",
  "Living together",
  "Married",
  "Civil partnership",
  "Separated or divorced",
  "Widowed",
  "Planning a marriage",
];
export const hourBands = [
  "None",
  "Under 20",
  "20 to 34",
  "35 or more",
  "Not sure",
];
export const groups = [
  "Family",
  "Care",
  "Home & money",
  "UK status",
  "Get help",
];
export const topics = {};
function add(
  key,
  group,
  icon,
  title,
  why,
  next,
  link,
  areas = "0123",
  phone = "",
) {
  const url = link.includes(".")
    ? "https://" + link
    : "https://www.gov.uk/" + link;
  topics[key] = {
    key,
    group: groups[group],
    icon,
    title,
    why,
    next,
    url,
    areas,
    phone,
  };
}
// Keys are stable. Never reuse a removed key for another programme.
add(
  "child",
  0,
  "Baby",
  "Child Benefit",
  "This can help pay for a child. Only one person can get it for the same child.",
  "Check who looks after the child. Ask HMRC who should claim if care is shared.",
  "child-benefit/eligibility",
);
add(
  "older",
  0,
  "GraduationCap",
  "When a child turns 16",
  "Payments can stop at 16. They may carry on for some courses or training before age 20.",
  "Tell HMRC what your child will do next. Check the deadline in their letter.",
  "child-benefit-16-19",
);
add(
  "changechild",
  0,
  "NotebookPen",
  "A child moves or leaves school",
  "Changes at home or school can change Child Benefit.",
  "Tell the Child Benefit Office about changes that count. Keep a copy of your message.",
  "report-changes-child-benefit",
);
add(
  "fosterchild",
  0,
  "HousePlus",
  "Fostering and Child Benefit",
  "What the council pays for this child matters.",
  "Ask your social worker what the council pays. Check with HMRC before you claim for this child.",
  "child-benefit/eligibility",
);
add(
  "adopt",
  0,
  "HeartHandshake",
  "Adoption leave and pay",
  "You may be able to take time off work when a child joins you.",
  "Ask your employer when to give notice. Ask the agency for proof of the placement.",
  "adoption-pay-leave",
  "012",
);
add(
  "placement",
  0,
  "Heart",
  "A child placed for adoption",
  "You may be able to claim Child Benefit when the child moves in, before the final order.",
  "Check the date the child joined you and whether anyone else is claiming.",
  "child-benefit/eligibility",
);
add(
  "shared",
  0,
  "UsersRound",
  "Sharing care or looking after a relative",
  "Where the child lives and who pays for their needs can matter.",
  "Write down the care arrangement. Ask HMRC who can claim. Ask the local care team about support.",
  "child-benefit-child-lives-with-someone-else",
);
const placementsByNation = [
  "support-for-foster-carers/help-with-the-cost-of-fostering",
  "fosterwales.gov.wales/fostering-allowances-and-support-in-wales/",
  "www.mygov.scot/foster-care/become-foster-carer",
  "www.nidirect.gov.uk/articles/becoming-foster-kinship-foster-carer",
];
placementsByNation.forEach((url, i) =>
  add(
    "foster" + i,
    0,
    "HandHeart",
    "Help with foster care",
    "Your fostering team can explain payments and what you must do for this child.",
    "Ask for the care plan, payment details, training dates and who to call if something changes.",
    url,
    String(i),
  ),
);
add(
  "scotchild",
  0,
  "Blocks",
  "Scottish Child Payment",
  "Some families in Scotland can get money for each child under 16.",
  "Check which benefits count. Include every child you look after who meets the rules.",
  "www.mygov.scot/scottish-child-payment",
  "2",
);
add(
  "nursery",
  0,
  "School",
  "Help with childcare costs",
  "There are different ways to pay for childcare. The rules depend on where you live.",
  "Check your child’s age, your work and your childcare provider. Ask before switching schemes.",
  "childcare-calculator",
);
add(
  "disChild",
  1,
  "Accessibility",
  "Extra help for a child",
  "A child who needs more help than other children their age may get support.",
  "Write down the help they need by day and at night. Check the age rules.",
  "disability-living-allowance-children",
  "01",
);
add(
  "disNI",
  1,
  "Accessibility",
  "Extra help for a child in NI",
  "Disability Living Allowance may help if a child needs extra care or help getting around.",
  "Write down what help they need and check the age rules.",
  "www.nidirect.gov.uk/articles/disability-living-allowance-children",
  "3",
);
add(
  "disScot",
  1,
  "Accessibility",
  "Child Disability Payment",
  "There is help in Scotland for some children who need extra care.",
  "Describe a normal day and what help your child needs. Check the age rules.",
  "www.mygov.scot/child-disability-payment",
  "2",
);
add(
  "carer",
  1,
  "HandHeart",
  "Carer’s Allowance",
  "You may get help if you care for someone for at least 35 hours a week. They must get a benefit that counts.",
  "Check study, pay and care hours. Ask how a claim could change the other person’s money.",
  "carers-allowance",
  "01",
);
add(
  "carerNI",
  1,
  "HandHeart",
  "Carer’s Allowance in NI",
  "Some unpaid carers can get money for looking after someone.",
  "Check hours, pay, study and the other person’s benefit. Ask how both payments could change.",
  "www.nidirect.gov.uk/articles/carers-allowance",
  "3",
);
add(
  "carerScot",
  1,
  "HandHeart",
  "Carer Support Payment",
  "In Scotland, you may get money for caring for someone.",
  "Check your hours, earnings and the other person’s benefits with Social Security Scotland.",
  "www.mygov.scot/carer-support-payment",
  "2",
);
add(
  "credit",
  1,
  "ShieldPlus",
  "Protect your pension while caring",
  "If you care for someone for at least 20 hours a week, you may get a credit that helps protect your State Pension. It is not a cash payment.",
  "Write down your care hours. Check whether you need a care certificate.",
  "carers-credit",
  "012",
);
add(
  "oldercare",
  1,
  "PersonStanding",
  "Help with personal care",
  "People who have reached State Pension age and need help may qualify for Attendance Allowance.",
  "Write down help needed with washing, dressing or staying safe. Check existing disability payments first.",
  "attendance-allowance/eligibility",
  "01",
);
add(
  "olderScot",
  1,
  "PersonStanding",
  "Pension Age Disability Payment",
  "This can help some people in Scotland who need care after reaching State Pension age.",
  "Check what support you already get before making a new claim.",
  "www.mygov.scot/pension-age-disability-payment",
  "2",
);
add(
  "olderNI",
  1,
  "PersonStanding",
  "Attendance Allowance in NI",
  "This payment may help older people who need personal care.",
  "Check the age and care rules with the Disability and Carers Service.",
  "www.nidirect.gov.uk/articles/attendance-allowance",
  "3",
);
add(
  "winter",
  2,
  "Snowflake",
  "Winter Fuel Payment",
  "Some older people can get help with heating. Birth dates and who lives with you can matter.",
  "Check this winter’s dates and income rules. Find out whether you need to claim.",
  "winter-fuel-payment",
  "01",
);
add(
  "winterScot",
  2,
  "Snowflake",
  "Pension Age Winter Heating Payment",
  "Scotland has its own winter payment for older people.",
  "Check this year’s rules, your address and the date the payment is due.",
  "www.mygov.scot/pension-age-winter-heating-payment",
  "2",
);
add(
  "winterNI",
  2,
  "Snowflake",
  "Winter Fuel Payment in NI",
  "Some older people in Northern Ireland get help with heating.",
  "Check this year’s dates and how to claim if needed.",
  "www.nidirect.gov.uk/articles/winter-fuel-payment",
  "3",
);
add(
  "income",
  2,
  "WalletCards",
  "Universal Credit for families",
  "You may get help with living costs. If you live together as a couple, you usually claim together.",
  "List each child and adult, work, savings and rent. Check which costs count.",
  "universal-credit",
  "012",
);
add(
  "incomeNI",
  2,
  "WalletCards",
  "Universal Credit in NI",
  "Your household, income and savings matter.",
  "Check how to make a claim as a family in Northern Ireland.",
  "www.nidirect.gov.uk/articles/universal-credit",
  "3",
);
add(
  "changes",
  2,
  "BellRing",
  "Tell benefit offices about changes",
  "A move, a new partner, a new child or a change in pay can change your money.",
  "Tell each office that pays you about changes it needs to know. Do this as soon as you can. Keep proof.",
  "report-benefits-change-circumstances",
  "012",
);
add(
  "changesNI",
  2,
  "BellRing",
  "Report a Universal Credit change in NI",
  "Moving home or a change in family or work can affect benefits.",
  "Contact each paying office. Ask how to report the change and keep the reply.",
  "www.nidirect.gov.uk/articles/changes-you-need-report-universal-credit",
  "3",
);
add(
  "married",
  2,
  "BadgePoundSterling",
  "Marriage Allowance",
  "Some married couples and civil partners can pay less tax. Living together alone does not count.",
  "Check both incomes and tax bands before you apply. Tell HMRC if your circumstances change.",
  "marriage-allowance",
);
[
  "marriages-civil-partnerships/give-notice",
  "marriages-civil-partnerships/give-notice",
  "www.mygov.scot/marriage-civil-partnership-scotland",
  "www.nidirect.gov.uk/articles/getting-married-civil-ceremony",
].forEach((url, i) =>
  add(
    "marry" + i,
    0,
    "CalendarHeart",
    "Getting married",
    "You must follow the rules where the wedding takes place.",
    "Ask the registrar early about notice, dates, documents and any visa rules. This link assumes a local wedding.",
    url,
    String(i),
  ),
);
add(
  "asylum",
  3,
  "House",
  "Waiting for asylum help",
  "You may get a place to live or help to buy food if you have no way to pay.",
  "Check your letters. Ask Migrant Help how to apply and how to report changes.",
  "asylum-support",
);
add(
  "asylumwork",
  3,
  "BriefcaseBusiness",
  "Can I work while I wait?",
  "Most people waiting for asylum cannot work. There are exceptions.",
  "Check your permission before taking a job. Ask a registered adviser if you are unsure.",
  "government/publications/working-whilst-an-asylum-claim-is-considered/working-in-the-uk-whilst-an-asylum-case-is-considered",
);
add(
  "rules",
  3,
  "MailCheck",
  "While you wait for a decision",
  "Your letters tell you what to do and when to go to meetings.",
  "Keep contact details up to date. If you cannot attend, contact the office in the letter straight away.",
  "government/publications/information-booklet-for-asylum-applications/information-booklet-about-your-asylum-application",
);
add(
  "country",
  3,
  "Map",
  "Does my country decide my case?",
  "There is no simple list of countries that guarantees asylum. The Home Office looks at your risk, protection and other rules.",
  "Tell a registered adviser what happened and why you fear returning. Keep any deadline in your letter.",
  "claim-asylum/eligibility",
);
add(
  "notes",
  3,
  "BookOpen",
  "Read about a country",
  "These are Home Office notes about conditions in different places. They cannot tell you the result of your case.",
  "Find the country and topic. Check the date. Get help if a report does not describe your situation.",
  "government/collections/country-policy-and-information-notes",
);
add(
  "refugee",
  3,
  "KeyRound",
  "After refugee status is granted",
  "You can work and may be able to claim benefits. Asylum support will end.",
  "Check your decision and support end date now. Ask for housing help early and check benefits.",
  "government/publications/claiming-universal-credit-and-other-benefits-if-you-are-a-refugee/refugee-guide-urgent-things-you-need-to-do",
);
add(
  "helpasylum",
  4,
  "Phone",
  "Migrant Help",
  "Adult asylum seekers and their dependants can call Migrant Help. The official page also lists other helplines.",
  "Say what you need. Ask for an interpreter if you need one.",
  "asylum-helplines",
  "0123",
  "0808 801 0503",
);
add(
  "wind",
  3,
  "FileBadge",
  "Windrush · prove your status",
  "If you or your family settled in the UK a long time ago, this scheme may help prove your rights.",
  "Check which dates and family links count. Ask for help even if you are missing papers.",
  "windrush-prove-your-right-to-be-in-the-uk",
);
add(
  "loss",
  3,
  "Receipt",
  "Windrush · compensation",
  "You may be able to claim if you suffered loss because you could not prove your right to live in the UK.",
  "List what you lost, such as work or housing. Check the separate compensation form.",
  "windrush-compensation",
);
add(
  "windcall",
  4,
  "PhoneCall",
  "Windrush helpline",
  "The helpline can help you with the Windrush Scheme.",
  "Ask what papers you need and how to apply.",
  "windrush-prove-your-right-to-be-in-the-uk/windrush-helpline",
  "0123",
  "0800 678 1925",
);
add(
  "eu",
  3,
  "IdCard",
  "EU settled or pre-settled status",
  "Both can let you live and work in the UK. The rules for benefits can differ.",
  "Check your digital status. If it says pre-settled, check when you can get settled status.",
  "settled-status-eu-citizens-families/what-settled-and-presettled-status-means",
);
add(
  "reside",
  3,
  "Landmark",
  "Pre-settled status and benefits",
  "Pre-settled status alone may not be enough for some benefits. Your work and family links can matter.",
  "Get a benefits check. Keep records of work, residence and family links.",
  "right-to-reside",
);
add(
  "euchild",
  3,
  "Baby",
  "Check each child’s EU status",
  "A parent’s application does not automatically cover every child. A child may already be British.",
  "Check each child’s citizenship and whether they need their own application. Check dates promptly.",
  "settled-status-eu-citizens-families/apply-settled-status-for-child",
);
add(
  "visa",
  3,
  "Fingerprint",
  "Check your right to work or rent",
  "An eVisa is an online record of your permission. Check what it says you can do.",
  "Sign in on GOV.UK. Use the correct share code for the person checking it. Keep passwords private.",
  "evisa/view-evisa-get-share-code-prove-immigration-status",
);
add(
  "nrpf",
  3,
  "ShieldAlert",
  "No recourse to public funds",
  "This means some benefits and housing help are restricted. It does not mean all help is closed.",
  "Check your exact conditions with an adviser before claiming. If a child lacks food or shelter, ask local children’s services for urgent help.",
  "government/publications/public-funds--2/public-funds",
);
add(
  "advice",
  4,
  "Scale",
  "Find an immigration adviser",
  "A registered adviser can check your rights and any deadlines.",
  "Check their registration and fees. If you have a refusal or a time limit, get help now.",
  "find-an-immigration-adviser",
);
add(
  "forms",
  4,
  "MessageCircle",
  "Help filling in Universal Credit",
  "You can ask for help if the form is hard to use.",
  "Ask for help in a way that works for you. Keep a record of calls and replies.",
  "guidance/get-help-with-your-universal-credit-claim",
  "012",
);
add(
  "challenge",
  4,
  "FileQuestion",
  "Ask for a decision to be checked",
  "For many benefits this is called mandatory reconsideration. Some decisions use a different process.",
  "Read the letter now. Check the deadline and tell the office what you think is wrong. Keep proof.",
  "mandatory-reconsideration/how-to-ask-for-mandatory-reconsideration",
  "012",
);
add(
  "kin",
  0,
  "Users",
  "Looking after someone else’s child",
  "You may need to tell the council if a child comes to live with you.",
  "Ask the council what rules apply to your relationship and how long the child will stay.",
  "looking-after-someone-elses-child",
  "01",
);
add(
  "adoptNI",
  0,
  "HeartHandshake",
  "Adoption help in NI",
  "Your adoption team can help you plan for a child joining your home.",
  "Ask your local team what support is available and what papers you need.",
  "www.health-ni.gov.uk/articles/adoption-agency-contacts",
  "3",
);
add(
  "couple",
  2,
  "Users",
  "Living together as a couple",
  "For Universal Credit, living together as a couple matters even if you are not married.",
  "Ask how to link your claims. If your partner cannot claim, get advice on how to include their details safely.",
  "government/publications/universal-credit-and-couples-an-introduction/universal-credit-further-information-for-couples",
  "012",
);
add(
  "coupleNI",
  2,
  "Users",
  "Living together as a couple in NI",
  "Your partner’s income and savings can affect your Universal Credit.",
  "Check how to link both accounts. Ask for help if your partner cannot claim.",
  "www.nidirect.gov.uk/articles/universal-credit-couples",
  "3",
);
export function headcount(people) {
  const inside = people.filter((p) => !p.outside);
  return {
    home: inside.length,
    adults: inside.filter((p) => p.age >= 18).length,
    children: inside.filter((p) => p.age < 18).length,
    parents: inside.filter((p) => p.parent).length,
    outside: people.length - inside.length,
  };
}
export const caution = (p) =>
  [0, 4, 5, 7, 8, 9, 10].includes(p.status) || p.status === 3;
export function routes(person, h, region) {
  const p = person,
    ni = region === 3,
    sc = region === 2;
  const ids = new Set();
  function offer(...keys) {
    for (const k of keys)
      if (topics[k]?.areas.includes(String(region))) ids.add(k);
  }
  if (!p) {
    offer("changes", "changesNI");
    if ([2, 3, 4].includes(h.relation)) offer("couple", "coupleNI");
    if ([3, 4].includes(h.relation)) offer("married");
    if (h.relation === 7) offer("marry" + region);
    if (h.pregnant) offer("baby", "scbaby");
    if (h.relation === 5) offer("maintenance");
    if (h.relation === 6) offer("bereave");
    if (h.low) offer("income", "incomeNI", "forms");
    if (h.wind) offer("wind", "loss", "windcall");
    if (h.adopt) offer("adopt", "adoptNI");
    if (h.foster) offer("foster" + region);
    if (h.people.some(caution)) offer("advice");
    return [...ids];
  }
  switch (p.status) {
    case 10:
      offer("refusal", "advice");
      break;
    case 0:
      offer("advice");
      break;
    case 2:
    case 3:
    case 4:
      offer("eu", "visa");
      if (p.status !== 2) offer("reside", "advice");
      break;
    case 5:
      offer(
        "helpasylum",
        "asylum",
        "rules",
        "asylumwork",
        "country",
        "notes",
        "advice",
      );
      break;
    case 6:
      offer("refugee", "visa", "advice");
      break;
    case 7:
    case 9:
      offer("visa", "advice");
      break;
    case 8:
      offer("nrpf", "visa", "advice");
      break;
  }
  if (p.young) {
    if (p.age < 4) offer("baby", "scbaby");
    if (p.age >= 4) offer("food" + region);
    if (
      [2, 3, 4].includes(p.status) ||
      h.people.some((x) => x.parent && [2, 3, 4].includes(x.status))
    )
      offer("euchild");
    if (p.placement === 2) offer("foster" + region, "fosterchild");
    else {
      if (p.placement === 1) offer("placement", "adopt", "adoptNI");
      if (p.placement === 3 || p.placement === 4) offer("shared");
      if (p.placement === 3) offer("kin", "foster" + region);
      if (p.age < 16) offer("child", "scotchild");
      else if (p.age < 20) offer("older");
      if (p.age < 12 || p.needs) offer("nursery");
    }
    offer("changechild");
    if (p.needs && p.age < 16) offer("disChild", "disScot", "disNI");
  }
  if (p.needs && p.age >= 16 && !p.pension) offer("pip", "pipNI", "pipScot");
  if (p.pension) {
    offer("winter", "winterNI", "winterScot");
    if (p.needs) offer("oldercare", "olderNI", "olderScot");
  }
  if (p.hours > 0) {
    offer("assess" + region);
    if (p.hours >= 3) offer("carer", "carerNI", "carerScot");
    if (p.hours >= 2) offer("credit");
  }
  if (!p.young && p.status === 6) offer("income", "incomeNI", "forms");
  return [...ids];
}
export function topicFor(q, r) {
  const pick = [
    [/refusal|refused/i, "refusal"],
    [/school meals/i, "food" + r],
    [/wind\s?rush/i, "wind"],
    [/foster/i, "foster" + r],
    [/adopt/i, r === 3 ? "adoptNI" : "adopt"],
    [/asylum.*(countr|accept)|countr.*asylum/i, "country"],
    [/asylum/i, "asylum"],
    [/refugee/i, "refugee"],
    [/pre[- ]?settled/i, "reside"],
    [/settled status|eu settlement/i, "eu"],
    [/marriage allowance/i, "married"],
    [/marry|marriage|wedding/i, "marry" + r],
    [
      /winter|heating allowance/i,
      r === 2 ? "winterScot" : r === 3 ? "winterNI" : "winter",
    ],
    [
      /carer|caring for/i,
      r === 2 ? "carerScot" : r === 3 ? "carerNI" : "carer",
    ],
    [/child benefit/i, "child"],
    [/public funds/i, "nrpf"],
    [/benefit decision/i, "challenge"],
  ];
  return pick.find(
    ([pattern, key]) =>
      pattern.test(q) && topics[key].areas.includes(String(r)),
  )?.[1];
}
[
  "www.nhs.uk/social-care-and-support/support-and-benefits-for-carers/carer-assessments/",
  "www.gov.wales/charter-unpaid-carers-html",
  "www.mygov.scot/help-for-carer/carer-support-plan",
  "www.nidirect.gov.uk/articles/assessments-carers",
].forEach((url, i) =>
  add(
    "assess" + i,
    1,
    "HeartPulse",
    "Help for you as a carer",
    "Looking after someone can be hard. Ask what help you can get too.",
    "Tell the local care team what you do and when you need a break. If you are under 18, ask about help for young carers.",
    url,
    String(i),
  ),
);
add(
  "pip",
  1,
  "Accessibility",
  "Daily living and getting around",
  "From age 16 you may be able to get Personal Independence Payment (PIP).",
  "Check age rules and any letter about moving from a child payment. Describe what is hard each day.",
  "pip/eligibility",
  "01",
);
add(
  "pipNI",
  1,
  "Accessibility",
  "Personal Independence Payment in NI",
  "You may be able to get help with everyday tasks or moving around.",
  "Check the age rules and the date in any letter about a child payment ending.",
  "www.nidirect.gov.uk/articles/personal-independence-payment-pip",
  "3",
);
add(
  "pipScot",
  1,
  "Accessibility",
  "Adult Disability Payment",
  "Scotland has a payment for some people who need help with daily tasks or moving around.",
  "Check age rules and how to move from a child payment. Do not assume the switch happens by itself.",
  "www.mygov.scot/adult-disability-payment",
  "2",
);
[
  "apply-free-school-meals",
  "www.gov.wales/free-school-meals-get-help-school-costs",
  "www.mygov.scot/primary-school-meals/universal-free-school-meals",
  "www.nidirect.gov.uk/articles/nutrition-and-school-meals",
].forEach((link, i) =>
  add(
    "food" + i,
    0,
    "School",
    "Help with school meals",
    "Your child may get lunch at school for free. This can depend on the school year and household circumstances.",
    "Ask the school if you need to register. Check each child separately.",
    link,
    String(i),
  ),
);
add(
  "baby",
  0,
  "Baby",
  "Healthy Start",
  "If you are pregnant or have a child under four, you may get help to buy food and milk.",
  "Check the age, income and benefit rules. Ask your midwife if you need help.",
  "faq.nhsbsa.nhs.uk/knowledgebase/article/KA-30129",
  "013",
);
add(
  "scbaby",
  0,
  "Baby",
  "Best Start help in Scotland",
  "There may be help with food or the cost of raising a child.",
  "Check the dates for each payment and which benefits count.",
  "www.mygov.scot/best-start-grant-best-start-foods",
  "2",
);
add(
  "maintenance",
  0,
  "UsersRound",
  "Child maintenance",
  "Parents who live apart may need to arrange money for a child.",
  "Ask about safe ways to arrange payments. Tell the service if contact could put you at risk.",
  "child-maintenance-service",
  "012",
);
add(
  "bereave",
  2,
  "Heart",
  "When a partner dies",
  "You may be able to get Bereavement Support Payment.",
  "Check the dates soon. Waiting may reduce what you get.",
  "bereavement-support-payment",
  "012",
);
add(
  "refusal",
  3,
  "Scale",
  "If a visa or asylum claim is refused",
  "The decision letter tells you if you can appeal. Some people have very little time.",
  "Keep the whole letter. Check the deadline and get regulated legal help today. Do not wait for a reminder.",
  "immigration-asylum-tribunal",
);

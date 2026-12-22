export const terms = {
  Homelessness:
    "You have no home you can safely stay in. You can ask for help even if you are staying with friends.",
  Eviction:
    "When a landlord takes steps to make you leave your home. Get advice as soon as a notice arrives.",
  Tenancy: "An agreement to rent a home.",
  Arrears: "Money that should already have been paid.",
  Entitlement: "Help you have a right to if you meet the rules.",
  Evidence:
    "Something that helps show what happened, such as a letter or bill.",
  Appeal: "A request for a decision to be looked at again. Check the deadline.",
  "Legal aid": "Help with the cost of legal advice or a court case.",
  Divorce: "The legal end of a marriage.",
  Dissolution: "The legal end of a civil partnership.",
  Maintenance: "Regular money to help support a child or former partner.",
  "Consent order": "An agreement made binding by a court.",
  Will: "A document saying what you want to happen to your things when you die.",
  Estate:
    "The money, property and possessions someone leaves when they die. Debts also need checking.",
  Inheritance: "Something you receive from someone who has died.",
  Beneficiary:
    "A person or organisation that receives something, for example under a will.",
  Executor: "Someone named in a will to deal with the estate.",
  Administrator:
    "A person authorised to deal with an estate, for example if there is no executor.",
  Probate:
    "Legal authority to deal with an estate. Scotland uses a process called confirmation.",
  Intestacy:
    "When someone dies without a valid will covering all of their estate.",
  Trust: "An arrangement where people hold assets for others.",
  "Inheritance Tax": "Tax that may be due on an estate or some gifts.",
  HMRC: "The UK government department that collects taxes.",
  "Self Assessment": "A way to tell HMRC your income and work out tax.",
  UTR: "Unique Taxpayer Reference. Keep this tax identifier private.",
  PAYE: "Pay As You Earn. Tax is taken from pay or a pension.",
  "Personal allowance": "Income you can usually have before paying Income Tax.",
  "National Insurance":
    "Contributions linked to certain benefits and the State Pension.",
  "Payment on account": "An advance payment towards a tax bill.",
  VAT: "Value Added Tax, a tax on many goods and services.",
  Profit:
    "What remains of business income after costs. Tax rules can adjust this.",
  MOT: "A test of vehicle safety and environmental standards on the test date.",
  DVLA: "The Driver and Vehicle Licensing Agency.",
  SORN: "A declaration that a vehicle is kept off public roads.",
  Premium: "The price of an insurance policy.",
  Excess: "The part of an insurance claim you may have to pay.",
  Exclusion: "Something the insurer will not cover.",
  "Social tariff": "A cheaper plan for people who meet a provider’s rules.",
  Renewal:
    "When an agreement starts another period. Check the new price and terms.",
};
export const languages = {
  English: "en",
  Cymraeg: "cy",
  Polski: "pl",
  Français: "fr",
  Nederlands: "nl",
  Español: "es",
  नेपाली: "ne",
  Deutsch: "de",
  Italiano: "it",
  Português: "pt",
  العربية: "ar",
  Українська: "uk",
  हिन्दी: "hi",
  اردو: "ur",
  বাংলা: "bn",
};
export const phrases = [
  [
    "I need somewhere safe to sleep tonight.",
    "Mae angen lle diogel arnaf i gysgu heno.",
    "Potrzebuję bezpiecznego miejsca do spania na dziś w nocy.",
    "J’ai besoin d’un endroit sûr où dormir ce soir.",
    "Ik heb vannacht een veilige slaapplek nodig.",
    "Necesito un lugar seguro para dormir esta noche.",
    "मलाई आज राति सुत्न सुरक्षित ठाउँ चाहिन्छ।",
  ],
  [
    "I need an interpreter.",
    "Mae angen cyfieithydd ar y pryd arnaf.",
    "Potrzebuję tłumacza ustnego.",
    "J’ai besoin d’un interprète.",
    "Ik heb een tolk nodig.",
    "Necesito un intérprete.",
    "मलाई दोभाषे चाहिन्छ।",
  ],
  [
    "Please write it down.",
    "Ysgrifennwch hyn i lawr, os gwelwch yn dda.",
    "Proszę to zapisać.",
    "Veuillez le noter.",
    "Schrijf het alstublieft op.",
    "Por favor, escríbalo.",
    "कृपया यो लेखिदिनुहोस्।",
  ],
  [
    "What is the deadline?",
    "Beth yw’r dyddiad cau?",
    "Jaki jest termin?",
    "Quelle est la date limite ?",
    "Wat is de uiterste datum?",
    "¿Cuál es la fecha límite?",
    "अन्तिम मिति कहिले हो?",
  ],
  [
    "I need legal advice.",
    "Mae angen cyngor cyfreithiol arnaf.",
    "Potrzebuję porady prawnej.",
    "J’ai besoin de conseils juridiques.",
    "Ik heb juridisch advies nodig.",
    "Necesito asesoramiento legal.",
    "मलाई कानुनी सल्लाह चाहिन्छ।",
  ],
];
export function lookup(text, from, to) {
  const names = Object.keys(languages),
    normal = (s) =>
      s
        ?.trim()
        .toLowerCase()
        .replace(/[.?!।]+$/, "");
  const line = phrases.find(
    (p) => normal(p[names.indexOf(from)]) === normal(text),
  );
  return line?.[names.indexOf(to)];
}

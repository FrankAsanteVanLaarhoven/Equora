// Official starting points only. Availability and eligibility are determined by
// the linked government service, council or training provider.
export const opportunities = {
  England: [
    ["courses", "Free Courses for Jobs", "GOV.UK · eligibility and course availability vary", "https://www.gov.uk/guidance/free-courses-for-jobs"],
    ["courses", "Find a course and careers advice", "National Careers Service", "https://nationalcareers.service.gov.uk/"],
    ["work", "Find a job", "Official GOV.UK vacancy search", "https://www.gov.uk/find-a-job"],
    ["work", "Find an apprenticeship", "Official apprenticeship service", "https://www.gov.uk/apply-apprenticeship"],
    ["benefits", "Check benefits calculators", "GOV.UK directory · estimates are not decisions", "https://www.gov.uk/benefits-calculators"],
    ["benefits", "Benefits and financial support", "Official GOV.UK guide", "https://www.gov.uk/browse/benefits"],
    ["housing", "Homelessness or risk of homelessness", "GOV.UK · contact your council promptly", "https://www.gov.uk/if-youre-homeless-at-risk-of-homelessness"],
    ["housing", "Find your local council", "Official GOV.UK directory", "https://www.gov.uk/find-local-council"],
  ],
  Wales: [
    ["courses", "Courses and training", "Careers Wales · check course funding and eligibility", "https://careerswales.gov.wales/courses-and-training"],
    ["courses", "Personal Learning Accounts", "Careers Wales · funded courses have eligibility rules", "https://careerswales.gov.wales/courses-and-training/funding-your-studies/personal-learning-accounts"],
    ["work", "Working Wales career support", "Welsh Government careers and employment support", "https://workingwales.gov.wales/"],
    ["work", "Find a job", "Official GOV.UK vacancy search", "https://www.gov.uk/find-a-job"],
    ["benefits", "Check benefits calculators", "GOV.UK directory · estimates are not decisions", "https://www.gov.uk/benefits-calculators"],
    ["benefits", "Benefits and financial support", "Official GOV.UK guide", "https://www.gov.uk/browse/benefits"],
    ["housing", "Homelessness and housing support", "Welsh Government · contact your local authority", "https://www.gov.wales/support-if-you-are-homeless-or-about-become-homeless"],
    ["housing", "Find your local council", "Official GOV.UK directory", "https://www.gov.uk/find-local-council"],
  ],
  Scotland: [
    ["courses", "Find training and free courses", "Scottish Government Find Business Support · course costs vary", "https://findbusinesssupport.gov.scot/service/self-serve-support/get-free-training-on-my-world-of-work"],
    ["work", "Find a job", "Official GOV.UK vacancy search", "https://www.gov.uk/find-a-job"],
    ["work", "Benefits and support for work", "mygov.scot official service guide", "https://www.mygov.scot/browse/benefits"],
    ["benefits", "Benefits, grants and financial support", "Scottish Government · includes Scottish benefits", "https://www.mygov.scot/browse/benefits"],
    ["benefits", "Check benefits calculators", "GOV.UK directory · estimates are not decisions", "https://www.gov.uk/benefits-calculators"],
    ["housing", "Homeless or nowhere safe to stay", "mygov.scot · contact your council promptly", "https://www.mygov.scot/if-youre-homeless"],
    ["housing", "Apply for social housing", "mygov.scot · council and housing association routes", "https://www.mygov.scot/apply-social-housing"],
  ],
  "Northern Ireland": [
    ["courses", "Learning for free", "nidirect · check course and personal eligibility", "https://www.nidirect.gov.uk/articles/learning-free"],
    ["courses", "Training and learning for work", "nidirect official careers and training guidance", "https://www.nidirect.gov.uk/articles/training-and-learning-work"],
    ["work", "Find jobs and career support", "nidirect · Jobs and Benefits office routes", "https://www.nidirect.gov.uk/campaigns/jobs-and-skills"],
    ["work", "Find an apprenticeship", "nidirect official apprenticeship search route", "https://www.nidirect.gov.uk/services/search-apprenticeship-opportunities"],
    ["benefits", "Benefits and financial support", "nidirect official guidance", "https://www.nidirect.gov.uk/information-and-services/benefits-and-money/benefits-and-financial-support"],
    ["benefits", "Check benefits calculators", "GOV.UK directory · estimates are not decisions", "https://www.gov.uk/benefits-calculators"],
    ["housing", "Homelessness and housing help", "nidirect · contact the Housing Executive promptly", "https://www.nidirect.gov.uk/articles/homelessness"],
    ["housing", "Housing Executive", "Official Northern Ireland housing support", "https://www.nihe.gov.uk/"],
  ],
};

export const opportunityGroups = [
  ["courses", "Education and funded courses"],
  ["work", "Career and job support"],
  ["benefits", "Benefits and entitlements"],
  ["housing", "Housing and homelessness"],
];

export function officialOpportunity(region, index) {
  const entry = Number.isInteger(index) ? opportunities[region]?.[index] : undefined;
  if (!entry) throw new Error("That official service is unavailable for this region.");
  const url = new URL(entry[3]);
  const allowed = ["gov.uk", "nationalcareers.service.gov.uk", "gov.wales", "careerswales.gov.wales", "workingwales.gov.wales", "findbusinesssupport.gov.scot", "mygov.scot", "nidirect.gov.uk", "nihe.gov.uk"];
  if (url.protocol !== "https:" || !allowed.some((host) => url.hostname === host || url.hostname.endsWith("." + host)))
    throw new Error("The official service address could not be verified.");
  return entry;
}

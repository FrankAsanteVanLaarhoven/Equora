const environments = Object.freeze({
  sandbox: {
    api: "https://test-api.service.hmrc.gov.uk",
    auth: "https://test-www.tax.service.gov.uk/oauth/authorize",
  },
  production: {
    api: "https://api.service.hmrc.gov.uk",
    auth: "https://www.tax.service.gov.uk/oauth/authorize",
  },
});

const own = (obj, key) => Object.hasOwn(obj, key);
const identifier = (value, pattern, label) => {
  const normalized = String(value || "").replaceAll(" ", "").toUpperCase();
  if (!pattern.test(normalized)) throw Error(`Check the ${label}.`);
  return normalized;
};
const dateRange = (from, to) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) || from > to)
    throw Error("Choose a valid date range.");
  return `from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;
};

export function hmrcEnvironment(name = "sandbox") {
  if (!own(environments, name)) throw Error("Unknown HMRC environment.");
  return environments[name];
}

export function hmrcScopes(accountType) {
  if (accountType === "personal") return ["read:self-assessment"];
  if (accountType === "business") return ["read:vat", "read:vat-liability"];
  if (accountType === "agent") return ["read:self-assessment", "read:vat", "read:vat-liability"];
  throw Error("Choose a personal, business or agent account.");
}

export function authorizationUrl({
  clientId,
  redirectUri,
  state,
  challenge,
  accountType,
  environment = "sandbox",
}) {
  if (!String(clientId || "").trim() || !String(redirectUri || "").trim() || !state || !challenge)
    throw Error("HMRC app settings are incomplete.");
  const url = new URL(hmrcEnvironment(environment).auth);
  url.search = new URLSearchParams({
    response_type: "code",
    client_id: clientId.trim(),
    scope: hmrcScopes(accountType).join(" "),
    state,
    redirect_uri: redirectUri.trim(),
    code_challenge: challenge,
    code_challenge_method: "S256",
  }).toString();
  return url.toString();
}

export async function pkcePair(crypto = globalThis.crypto) {
  if (!crypto?.getRandomValues || !crypto?.subtle) throw Error("Secure browser cryptography is unavailable.");
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const verifier = [...bytes].map((x) => x.toString(16).padStart(2, "0")).join("");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  const challenge = btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
  const stateBytes = crypto.getRandomValues(new Uint8Array(24));
  const state = [...stateBytes].map((x) => x.toString(16).padStart(2, "0")).join("");
  return { verifier, challenge, state };
}

async function jsonResponse(response) {
  if (response.status < 200 || response.status >= 300) {
    const err = new Error(response.status === 401 ? "Government account authorisation or API key was rejected. Reconnect or check the saved key." : `Government API request failed (${response.status}).`);
    err.status = response.status;
    throw err;
  }
  const value = typeof response.data === "string" ? JSON.parse(response.data) : response.data;
  if (!value || typeof value !== "object") throw Error("HMRC returned an invalid response.");
  return value;
}

export async function exchangeCode({ code, verifier, redirectUri, clientId, clientSecret, environment = "sandbox", request }) {
  if (!code || !verifier || !redirectUri || !clientId || !clientSecret || typeof request !== "function")
    throw Error("HMRC authorisation details are incomplete.");
  const body = new URLSearchParams({
    grant_type: "authorization_code", client_id: clientId, client_secret: clientSecret,
    redirect_uri: redirectUri, code, code_verifier: verifier,
  }).toString();
  const response = await request({
    url: hmrcEnvironment(environment).api + "/oauth/token", method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" }, data: body,
  });
  return jsonResponse(response);
}

export async function refreshAccessToken({ token, clientId, clientSecret, environment = "sandbox", request }) {
  if (!token?.refresh_token) throw Error("Reconnect this HMRC account.");
  const response = await request({
    url: hmrcEnvironment(environment).api + "/oauth/token", method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    data: new URLSearchParams({ grant_type: "refresh_token", client_id: clientId, client_secret: clientSecret, refresh_token: token.refresh_token }).toString(),
  });
  return jsonResponse(response);
}

const fraudHeaderNames = [
  "Gov-Client-Connection-Method", "Gov-Client-Device-ID", "Gov-Client-Local-IPs",
  "Gov-Client-Local-IPs-Timestamp", "Gov-Client-Multi-Factor", "Gov-Client-Screens",
  "Gov-Client-Timezone", "Gov-Client-User-Agent", "Gov-Client-User-IDs",
  "Gov-Client-Window-Size", "Gov-Vendor-License-IDs", "Gov-Vendor-Product-Name",
  "Gov-Vendor-Version",
];
export function validateFraudHeaders(headers) {
  if (!headers || fraudHeaderNames.some((name) => typeof headers[name] !== "string"))
    throw Error("HMRC fraud-prevention data is incomplete. API access is paused until the device audit data passes HMRC's test.");
  return Object.fromEntries(fraudHeaderNames.map((name) => [name, headers[name]]));
}

const enc = (value) => encodeURIComponent(String(value ?? ""));
export function mobileFraudHeaders({ telemetry, userId, width, height, pixelRatio, colourDepth, timezone, product = "Equora", version = "0.7-local" }) {
  if (!telemetry?.deviceId || !Array.isArray(telemetry.localIps) || !telemetry.localIps.length || !telemetry.localIpsTimestamp)
    throw Error("HMRC requires current device and local network details; the device did not return them.");
  const pair = (items) => Object.entries(items).map(([key, value]) => `${enc(key)}=${enc(value)}`).join("&");
  const offset = Number(timezone);
  if (!Number.isFinite(offset)) throw Error("Could not read device timezone for HMRC audit data.");
  const minutesEast = -offset;
  const zone = `UTC${minutesEast < 0 ? "-" : "+"}${String(Math.floor(Math.abs(minutesEast) / 60)).padStart(2, "0")}:${String(Math.abs(minutesEast) % 60).padStart(2, "0")}`;
  const widthPx = Math.round(Number(width));
  const heightPx = Math.round(Number(height));
  const scale = Number(pixelRatio);
  const colour = Math.round(Number(colourDepth));
  if ([widthPx, heightPx, colour].some((n) => !Number.isInteger(n) || n <= 0) || !Number.isFinite(scale) || scale <= 0)
    throw Error("Could not read the current device screen for HMRC audit data.");
  const localIps = telemetry.localIps.map(enc).join(",");
  return {
    "Gov-Client-Connection-Method": "MOBILE_APP_DIRECT",
    "Gov-Client-Device-ID": telemetry.deviceId,
    "Gov-Client-Local-IPs": localIps,
    "Gov-Client-Local-IPs-Timestamp": telemetry.localIpsTimestamp,
    "Gov-Client-Multi-Factor": "",
    "Gov-Client-Screens": pair({ width: widthPx, height: heightPx, "scaling-factor": scale, "colour-depth": colour }),
    "Gov-Client-Timezone": zone,
    "Gov-Client-User-Agent": pair({ "os-family": telemetry.osFamily, "os-version": telemetry.osVersion, "device-manufacturer": telemetry.manufacturer, "device-model": telemetry.model }),
    "Gov-Client-User-IDs": userId ? pair({ equora: userId }) : "",
    "Gov-Client-Window-Size": pair({ width: widthPx, height: heightPx }),
    "Gov-Vendor-License-IDs": "",
    "Gov-Vendor-Product-Name": enc(product),
    "Gov-Vendor-Version": pair({ equora: version }),
  };
}

async function hmrcGet(path, { token, request, accept, headers = {}, method = "GET", body }) {
  if (!token?.access_token) throw Error("Connect an HMRC account first.");
  const audit = validateFraudHeaders(headers);
  const response = await request({
    url: hmrcEnvironment(token.environment || "sandbox").api + path,
    method,
    headers: {
      Authorization: `Bearer ${token.access_token}`,
      Accept: accept,
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...audit,
    },
    ...(body ? { data: JSON.stringify(body) } : {}),
  });
  return jsonResponse(response);
}

export function vatObligationsPath(vrn, from, to, status = "") {
  const id = identifier(vrn, /^\d{9}$/, "9-digit VAT registration number");
  if (status && !["O", "F"].includes(status)) throw Error("Unknown VAT obligation status.");
  return `/organisations/vat/${id}/obligations?${dateRange(from, to)}${status ? `&status=${status}` : ""}`;
}
export function vatLiabilitiesPath(vrn, from, to) {
  const id = identifier(vrn, /^\d{9}$/, "9-digit VAT registration number");
  return `/organisations/vat/${id}/liabilities?${dateRange(from, to)}`;
}
export function incomeTaxObligationsPath(nino, type, from, to) {
  const id = identifier(nino, /^[A-Z]{2}\d{6}[A-D]$/, "National Insurance number");
  if (!["income-and-expenditure", "crystallisation"].includes(type)) throw Error("Unknown Income Tax obligation type.");
  return `/obligations/details/${id}/${type}?${dateRange(from, to)}`;
}
export const vatAccept = "application/vnd.hmrc.1.0+json";
export const incomeTaxAccept = "application/vnd.hmrc.3.0+json";

export async function getVatObligations(args) {
  return hmrcGet(vatObligationsPath(args.vrn, args.from, args.to, args.status), { ...args, accept: vatAccept });
}
export async function getVatLiabilities(args) {
  return hmrcGet(vatLiabilitiesPath(args.vrn, args.from, args.to), { ...args, accept: vatAccept });
}
export async function getVatReturn(args) {
  const id = identifier(args.vrn, /^\d{9}$/, "9-digit VAT registration number");
  if (!/^[A-Za-z0-9#]{4}$/.test(args.periodKey || "")) throw Error("Choose a valid HMRC VAT period.");
  return hmrcGet(`/organisations/vat/${id}/returns/${encodeURIComponent(args.periodKey)}`, { ...args, accept: vatAccept });
}
export async function getIncomeTaxObligations(args) {
  return hmrcGet(incomeTaxObligationsPath(args.nino, args.type, args.from, args.to), { ...args, accept: incomeTaxAccept });
}

const vatFields = ["vatDueSales", "vatDueAcquisitions", "totalVatDue", "vatReclaimedCurrPeriod", "netVatDue", "totalValueSalesExVAT", "totalValuePurchasesExVAT", "totalValueGoodsSuppliedExVAT", "totalAcquisitionsExVAT"];
export function validateVatReturn(input) {
  const data = {};
  for (const key of vatFields) {
    const value = input?.[key];
    if (typeof value !== "number" || !Number.isFinite(value) || Math.abs(value) > 999999999999.99)
      throw Error("Enter all nine VAT boxes as finite amounts before review.");
    data[key] = Math.round(value * 100) / 100;
  }
  return data;
}
export function reconcileVatReturn(expected, observed) {
  const left = validateVatReturn(expected), right = validateVatReturn(observed);
  const differences = Object.fromEntries(vatFields.map((field) => [field, Math.round((right[field] - left[field]) * 100) / 100]).filter(([, diff]) => diff !== 0));
  return { matched: Object.keys(differences).length === 0, differences };
}
export async function submitVatReturn({ vrn, periodKey, values, confirmed = false, token, request, headers, agent = false }) {
  const id = identifier(vrn, /^\d{9}$/, "9-digit VAT registration number");
  if (!periodKey || !/^[A-Za-z0-9#]{4}$/.test(periodKey)) throw Error("Choose an open HMRC VAT period.");
  if (confirmed !== true) throw Error("Review and confirm the HMRC declaration before submission.");
  const body = { ...validateVatReturn(values), finalised: true };
  const declaration = agent
    ? "I confirm that my client has received a copy of the information contained in this return and approved the information as being correct and complete to the best of their knowledge and belief."
    : "When you submit this VAT information you are making a legal declaration that the information is true and complete. A false declaration can result in prosecution.";
  const result = await hmrcGet(`/organisations/vat/${id}/returns/${encodeURIComponent(periodKey)}`, {
    token, request, accept: vatAccept, method: "POST", body, headers,
  });
  return { result, declaration, periodKey, submittedAt: new Date().toISOString() };
}

export async function getCompanyProfile({ companyNumber, apiKey, request }) {
  const number = identifier(companyNumber, /^[A-Z0-9]{8}$/, "8-character Companies House number");
  if (!apiKey?.trim() || typeof request !== "function") throw Error("Enter a Companies House API key.");
  const basic = btoa(`${apiKey.trim()}:`);
  const response = await request({
    url: `https://api.company-information.service.gov.uk/company/${number}`,
    method: "GET", headers: { Authorization: `Basic ${basic}`, Accept: "application/json" },
  });
  const profile = await jsonResponse(response);
  return {
    companyName: String(profile.company_name || "").slice(0, 180),
    companyNumber: String(profile.company_number || number),
    status: String(profile.company_status || "unknown"),
    accountsDue: profile.accounts?.next_accounts?.due_on || null,
    accountsOverdue: profile.accounts?.next_accounts?.overdue === true,
    confirmationDue: profile.confirmation_statement?.next_due || null,
    confirmationOverdue: profile.confirmation_statement?.overdue === true,
    source: `https://find-and-update.company-information.service.gov.uk/company/${number}`,
    checkedAt: new Date().toISOString(),
  };
}

export function filingTasks(profile) {
  if (!profile || !profile.companyName) throw Error("No Companies House profile is available.");
  return [
    profile.accountsDue && { kind: "Accounts", due: profile.accountsDue, overdue: profile.accountsOverdue === true },
    profile.confirmationDue && { kind: "Confirmation statement", due: profile.confirmationDue, overdue: profile.confirmationOverdue === true },
  ].filter(Boolean);
}

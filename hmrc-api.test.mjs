import test from "node:test";
import assert from "node:assert/strict";
import {
  authorizationUrl, exchangeCode, getCompanyProfile, getIncomeTaxObligations,
  getVatLiabilities, getVatObligations, hmrcScopes, reconcileVatReturn,
  mobileFraudHeaders, submitVatReturn,
  validateFraudHeaders,
} from "./hmrc-api.mjs";

const token = { access_token: "sandbox-token", environment: "sandbox" };
const boxes = { vatDueSales: 10, vatDueAcquisitions: 0, totalVatDue: 10, vatReclaimedCurrPeriod: 0, netVatDue: 10, totalValueSalesExVAT: 50, totalValuePurchasesExVAT: 0, totalValueGoodsSuppliedExVAT: 0, totalAcquisitionsExVAT: 0 };
const audit = Object.fromEntries(["Gov-Client-Connection-Method", "Gov-Client-Device-ID", "Gov-Client-Local-IPs", "Gov-Client-Local-IPs-Timestamp", "Gov-Client-Multi-Factor", "Gov-Client-Screens", "Gov-Client-Timezone", "Gov-Client-User-Agent", "Gov-Client-User-IDs", "Gov-Client-Window-Size", "Gov-Vendor-License-IDs", "Gov-Vendor-Product-Name", "Gov-Vendor-Version"].map((name) => [name, "synthetic-test-value"]));
const mock = (data, status = 200) => async (call) => {
  mock.last = call;
  return { status, data };
};

test("OAuth keeps user type scopes narrow and creates registered-host URLs", () => {
  assert.deepEqual(hmrcScopes("personal"), ["read:self-assessment"]);
  assert.deepEqual(hmrcScopes("business"), ["read:vat", "read:vat-liability"]);
  const url = new URL(authorizationUrl({ clientId: "sandbox-id", redirectUri: "urn:ietf:wg:oauth:2.0:oob", state: "s", challenge: "c", accountType: "business" }));
  assert.equal(url.hostname, "test-www.tax.service.gov.uk");
  assert.equal(url.searchParams.get("client_secret"), null);
  assert.equal(url.searchParams.get("scope"), "read:vat read:vat-liability");
  assert.throws(() => hmrcScopes("unknown"));
});

test("authorization-code exchange sends secret only to the HMRC token endpoint", async () => {
  const request = mock({ access_token: "a", refresh_token: "r", expires_in: 14400 });
  const result = await exchangeCode({ code: "single-use", verifier: "v", redirectUri: "urn:ietf:wg:oauth:2.0:oob", clientId: "id", clientSecret: "secret", request });
  assert.equal(result.access_token, "a");
  assert.equal(new URL(mock.last.url).hostname, "test-api.service.hmrc.gov.uk");
  assert.match(mock.last.data, /client_secret=secret/);
  assert.equal(mock.last.headers.Authorization, undefined);
});

test("VAT and Income Tax obligations use documented endpoints and bearer tokens", async () => {
  const request = mock({ obligations: [] });
  await getVatObligations({ vrn: "123456789", from: "2026-04-06", to: "2027-04-05", token, request, headers: audit });
  assert.match(mock.last.url, /organisations\/vat\/123456789\/obligations/);
  assert.equal(mock.last.headers.Authorization, "Bearer sandbox-token");
  await getVatLiabilities({ vrn: "123456789", from: "2026-04-06", to: "2027-04-05", token, request, headers: audit });
  assert.match(mock.last.url, /organisations\/vat\/123456789\/liabilities/);
  await getIncomeTaxObligations({ nino: "QQ123456C", type: "income-and-expenditure", from: "2026-04-06", to: "2027-04-05", token, request, headers: audit });
  assert.match(mock.last.url, /obligations\/details\/QQ123456C\/income-and-expenditure/);
  await assert.rejects(getVatObligations({ vrn: "not-a-vrn", from: "2026-01-01", to: "2026-02-01", token, request, headers: audit }), /VAT registration/);
});

test("VAT submission cannot happen without explicit declaration confirmation", async () => {
  let sent = false;
  const request = async (call) => { sent = true; mock.last = call; return { status: 201, data: { formBundleNumber: "12345" } }; };
  await assert.rejects(submitVatReturn({ vrn: "123456789", periodKey: "26A1", values: boxes, token, request, headers: audit }), /confirm/);
  assert.equal(sent, false);
  const result = await submitVatReturn({ vrn: "123456789", periodKey: "26A1", values: boxes, confirmed: true, token, request, headers: audit });
  assert.equal(result.result.formBundleNumber, "12345");
  assert.equal(JSON.parse(mock.last.data).finalised, true);
  assert.equal(mock.last.method, "POST");
});

test("return reconciliation compares all VAT boxes to pence", () => {
  assert.equal(reconcileVatReturn(boxes, boxes).matched, true);
  const actual = { ...boxes, vatDueSales: 10.01 };
  assert.deepEqual(reconcileVatReturn(boxes, actual).differences, { vatDueSales: 0.01 });
});

test("Companies House profile is requested only from its official API", async () => {
  const request = mock({ company_name: "SAMPLE LTD", company_number: "00000006", company_status: "active", accounts: { next_accounts: { due_on: "2027-01-01", overdue: false } }, confirmation_statement: { next_due: "2027-02-01" } });
  const profile = await getCompanyProfile({ companyNumber: "00000006", apiKey: "not-a-real-key", request });
  assert.equal(new URL(mock.last.url).hostname, "api.company-information.service.gov.uk");
  assert.equal(profile.accountsDue, "2027-01-01");
  assert.equal(profile.confirmationDue, "2027-02-01");
});

test("tax endpoints refuse incomplete fraud-prevention data", async () => {
  assert.throws(() => validateFraudHeaders({}), /fraud-prevention data is incomplete/);
  await assert.rejects(getVatObligations({ vrn: "123456789", from: "2026-01-01", to: "2026-02-01", token, request: mock({}), headers: {} }), /fraud-prevention data is incomplete/);
});

test("mobile HMRC headers encode device data without adding guessed network values", () => {
  const headers = mobileFraudHeaders({
    telemetry: { deviceId: "uuid", localIps: ["192.168.1.2", "fe80::1"], localIpsTimestamp: "2026-12-22T12:00:00.000Z", osFamily: "Android", osVersion: "16", manufacturer: "Google", model: "Pixel 3a" },
    userId: "local-account-id", width: 432, height: 936, pixelRatio: 2.5, colourDepth: 24, timezone: -0,
  });
  assert.equal(headers["Gov-Client-Connection-Method"], "MOBILE_APP_DIRECT");
  assert.equal(headers["Gov-Client-Local-IPs"], "192.168.1.2,fe80%3A%3A1");
  assert.equal(headers["Gov-Client-Timezone"], "UTC+00:00");
  assert.equal(headers["Gov-Client-User-IDs"], "equora=local-account-id");
  assert.throws(() => mobileFraudHeaders({ telemetry: { deviceId: "uuid", localIps: [], localIpsTimestamp: "x" }, width: 0, height: 0, pixelRatio: 0, colourDepth: 0, timezone: 0 }), /device and local network/);
});

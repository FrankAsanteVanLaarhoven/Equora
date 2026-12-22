import test from "node:test";
import assert from "node:assert/strict";
import { refreshPublic, guide, releases } from "./hmrc-public.mjs";
import { obligationPlan, cancellationPlan } from "./hmrc-contracts.mjs";
const md =
  "### 1 December 2026\n\n#### Demo API\n\nNew in Sandbox\n#### Second API\nUpdated in Production";
test("release notes keep environment separate from tax dates", () => {
  assert.deepEqual(
    releases(md).map((r) => r.note),
    ["New in Sandbox", "Updated in Production"],
  );
  assert.throws(() => releases("unrecognised"));
  assert.throws(() => guide('{"base_path":"/wrong"}'));
});
test("default offline state sends nothing", async () => {
  let count = 0;
  await assert.rejects(refreshPublic({ request: () => count++ }));
  assert.equal(count, 0);
});
test("fixed public destinations, no credentials and independent failures", async () => {
  const hosts = [];
  const r = await refreshPublic({
    enabled: true,
    request: async (url, opts) => {
      hosts.push(new URL(url).hostname);
      assert.equal(opts.credentials, "omit");
      assert.equal(opts.referrerPolicy, "no-referrer");
      assert.equal(opts.redirect, "error");
      return new Response(md, { status: hosts.length === 1 ? 503 : 200 });
    },
  });
  assert.deepEqual(hosts, ["www.gov.uk", "raw.githubusercontent.com"]);
  assert.deepEqual(
    r.map((x) => x.status),
    ["rejected", "fulfilled"],
  );
});
test("obligations remain read-only templates", () => {
  for (const k of ["income-and-expenditure", "crystallisation"])
    assert.equal(obligationPlan(k).scope, "read:self-assessment");
  assert.throws(() => obligationPlan("../write"));
});
test("no automatic or mismatched cancellations", () => {
  const i = {
    arn: "TARN0000001",
    invitationId: "ABERULMHCKKW3",
    status: "Pending",
  };
  assert.throws(() => cancellationPlan(i));
  i.confirmedInvitation = i.invitationId;
  for (const change of [
    { status: "Accepted" },
    { arn: "../" },
    { confirmedInvitation: "other" },
  ])
    assert.throws(() => cancellationPlan({ ...i, ...change }));
  const p = cancellationPlan(i);
  assert.equal(p.method, "PATCH");
  assert.equal(p.expectedStatus, 204);
  assert.ok(!("body" in p));
  assert.equal(new URL(p.url).hostname, "test-api.service.hmrc.gov.uk");
});

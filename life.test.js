import test from "node:test";
import assert from "node:assert/strict";
import {
  chief,
  queueFor,
  estimate,
  cost,
  listGuides,
  skills,
  guides,
  makeDraft,
} from "./life.js";
import { lookup } from "./words.js";
import { verifyPair } from "./evidence.js";
test("Chief routes to skills and preserves calendar commands", () => {
  assert.deepEqual(chief("my car insurance"), ["garage", "cover"]);
  assert.deepEqual(chief("vehicle tax"), ["garage"]);
  assert.deepEqual(chief("remind me about insurance"), []);
  assert.equal(chief("I have nowhere safe to sleep")[0], "housing");
  assert.deepEqual(chief("update bank details"), ["move"]);
  assert.deepEqual(chief("prescriptions and dental costs"), ["health"]);
});
test("regions isolate legal and housing routes", () => {
  for (const [i, phone] of [
    "shelter",
    "cymruPhone",
    "scPhone",
    "niPhone",
  ].entries()) {
    assert.ok(listGuides("housing", i).some(([k]) => k === phone));
    assert.ok(listGuides("familylaw", i).length);
    assert.ok(listGuides("legacy", i).length);
    assert.equal(
      listGuides("health", i).filter(([k]) => k.startsWith("dental")).length,
      1,
    );
  }
  for (const g of Object.values(guides))
    assert.equal(new URL(g.url).protocol, "https:");
  for (const [k] of skills)
    for (const i of [4, 5, 6]) assert.equal(listGuides(k, i).length, 0);
});
test("tax bands and exclusions", () => {
  assert.equal(estimate(12570, 1).total, 0);
  assert.equal(estimate(16537, 2).tax, 3967 * 19);
  assert.equal(estimate(50271, 0).tax, 37700 * 20 + 40);
  assert.equal(estimate(50271, 3).ni, 37700 * 6 + 2);
  for (const n of [-1, 1.1, 100001, NaN]) assert.throws(() => estimate(n, 0));
  assert.throws(() => estimate(10000, 5));
});
test("one proposal per date and label, no expired reminders", () => {
  const records = [
    {
      id: "a",
      dates: [
        ["A", "2030-01-01"],
        ["B", "2030-01-01"],
        ["C", "2024-01-01"],
      ],
      lead: 3,
    },
  ];
  const now = new Date("2026-11-01"),
    a = queueFor(records, [], [], now);
  assert.equal(a.length, 2);
  assert.equal(new Date(a[0].at).getDate(), 29);
  assert.deepEqual(queueFor(records, [a[0]], [a[1]], now), []);
});
test("quotes, disputes and bidirectional offline phrases", () => {
  assert.equal(cost(10, 10050, 200, 300), 100400);
  assert.throws(() => cost(1, 300, 50, 351));
  assert.match(
    makeDraft({
      type: "credit",
      values: ["Bureau", "", "date", "alias", "incorrect balance"],
    }),
    /incorrect balance/,
  );
  assert.equal(
    lookup("I need an interpreter.", "English", "Nederlands"),
    "Ik heb een tolk nodig.",
  );
  assert.equal(
    lookup("Ik heb een tolk nodig.", "Nederlands", "English"),
    "I need an interpreter.",
  );
});
test("two authentic matching test receipts required, never production trust", async () => {
  const pair = await crypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" },
    true,
    ["sign", "verify"],
  );
  const request = {
    record: "uuid",
    ref: "challenge",
    created: 1780000000,
    scheme: "uk-broadband-v1",
  };
  const trust = [
    {
      issuer: "sandbox",
      scheme: request.scheme,
      active: true,
      kid: "test",
      publicKey: await crypto.subtle.exportKey("jwk", pair.publicKey),
    },
  ];
  const encode = (v) => Buffer.from(JSON.stringify(v)).toString("base64url");
  const sign = async (v) => {
    const raw =
      encode({ typ: "equora+jws", alg: "ES256", kid: "test" }) +
      "." +
      encode({
        ...request,
        iss: "sandbox",
        aud: "app.equora.local",
        currency: "GBP",
        iat: 1780100000,
        exp: 1800000000,
        pence: 2000,
        ...v,
      });
    return (
      raw +
      "." +
      Buffer.from(
        await crypto.subtle.sign(
          { name: "ECDSA", hash: "SHA-256" },
          pair.privateKey,
          Buffer.from(raw),
        ),
      ).toString("base64url")
    );
  };
  const approval = await sign({
    kind: "approved",
    jti: "approval1",
    firstPeriod: "2026-06",
  });
  const bill = {
    kind: "applied",
    approval: "approval1",
    fullMonth: true,
    period: "2026-06",
    jti: "statement1",
    iat: 1782000000,
  };
  const token = await sign(bill);
  const verify = (b, used = []) =>
    verifyPair(request, approval, b, used, trust, 1783000000);
  const valid = await verify(token);
  assert.equal(valid.pence, 2000);
  await assert.rejects(verifyPair(request, approval, token), /No trusted/);
  await assert.rejects(verify(token, valid.ids), /already/);
  const parts = token.split(".");
  parts[1] = encode({ pence: 2000 });
  await assert.rejects(verify(parts.join(".")), /Signature/);
  for (const v of [
    { ref: "other" },
    { record: "different" },
    { currency: "USD" },
    { pence: 1500 },
    { exp: 1782000001 },
    { period: "2026-07" },
    { approval: "different" },
    { fullMonth: false },
  ])
    await assert.rejects(verify(await sign({ ...bill, ...v })));
});
import { scoreChanges } from "./life.js";
test("never compare scores between people, agencies or scales", () => {
  const sample = (
    agency = "A",
    score = "500/900",
    person = "Sam",
    date = "2026-01-01",
  ) => ({ values: [agency, score, date, "", "", "", person] });
  const snapshots = [
    sample(),
    sample("B"),
    sample("A", "500/999"),
    sample("A", "500/900", "Ali"),
  ];
  assert.deepEqual(scoreChanges(snapshots), []);
  assert.equal(
    scoreChanges([...snapshots, sample("A", "521/900", "Sam", "2026-02-01")])[0]
      .delta,
    21,
  );
});

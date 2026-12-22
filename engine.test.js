import { test } from "node:test";
import assert from "node:assert/strict";
import {
  compare,
  match,
  regions,
  roles,
  advance,
  sources,
  intent,
  billTotal,
} from "./engine.js";
import { copy } from "./locale.js";
test("30 home translations", () => {
  assert.equal(new Set(copy.map((r) => r[0])).size, 30);
  copy.forEach((row) => assert.equal(row.length, 11));
});
test("HTTPS public catalogue", () =>
  sources.forEach((s) => assert.equal(new URL(s.url).protocol, "https:")));
test("every region has at least one source for each role", () =>
  regions.forEach((_, region) =>
    roles.forEach((_, r) =>
      assert.ok(match({ roles: [r], region, flags: [] }).length),
    ),
  ));
test("NI and Republic remain distinct", () => {
  const list = (region) =>
    match({ region, roles: [0], flags: [] }).map((x) => x.title);
  assert.ok(list(3).includes("NI Direct"));
  assert.ok(!list(4).includes("NI Direct"));
  assert.ok(list(4).includes("Irish public services"));
});
test("role isolation and ranking", () => {
  let p = { region: 1, roles: [0], flags: ["Universal Credit"] };
  assert.equal(match(p)[0].title, "Broadband social tariffs");
  assert.ok(!match(p).some((s) => s.title === "Company accounts"));
  p.roles.push(2);
  assert.ok(match(p).some((s) => s.title === "Company accounts"));
});
test("monthly cash comparison in pennies", () =>
  assert.deepEqual(compare(38, 20, 20), {
    same: true,
    monthly: 1800,
    annual: 21600,
  }));
test("wrong amount not treated as match", () =>
  assert.equal(compare("38.99", "20.09", "20.10").same, false));
test("malformed amounts fail", () => {
  for (let x of ["", "1.234", "-1", "1e9", "NaN"])
    assert.throws(() => compare(38, 20, x));
});
test("rejects ambiguous statement totals", () => {
  assert.equal(billTotal("Total due £20.00\nTotal due £23.00"), null);
  assert.equal(billTotal("£20.00"), null);
  assert.deepEqual(billTotal("Amount due: £20.00"), {
    currency: "GBP",
    value: "20.00",
  });
});
test("month end keeps anchor", () => {
  const start = new Date(2026, 0, 31, 10);
  let next = advance(start, "Monthly", 31);
  assert.equal(new Date(next).getDate(), 28);
  assert.equal(new Date(advance(next, "Monthly", 31)).getDate(), 31);
});
test("commands can only select supported actions", () => {
  assert.equal(intent("book my GP"), "new");
  assert.equal(intent("send these documents to an external provider"), "vault");
  assert.equal(intent("submit my claim"), "search");
});
import { deadlines } from "./engine.js";
test("dates require clear labels and calendar validity", () => {
  const rows = deadlines(
    "Gym renews 2027-02-28\nGym renews 2027-02-28\nFile by 29/02/2027\nDue 2027-02-31\nAppointment 23/06/2027 14:45\nRandom date 2027-06-01",
  );
  assert.equal(rows.length, 2);
  assert.equal(rows[0].kind, "Renewal");
  assert.equal(new Date(rows[1].at).getHours(), 14);
});

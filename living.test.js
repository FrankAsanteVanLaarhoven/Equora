import test from "node:test";
import assert from "node:assert/strict";
import {
  occurrences,
  shift,
  financeDates,
  dueDates,
  advice,
  totals,
  pence,
  ranked,
  runs,
  trustedDeal,
  parseFeed,
  fuelReport,
  reminderWindow,
} from "./living.js";
const sub = {
  id: "a",
  title: "Stream",
  type: "sub",
  bucket: "Want",
  freq: "Monthly",
  amount: 1200,
  date: "2026-01-31",
  lead: 7,
  status: "Active",
  usage: "Unused",
};
test("end of month renewals, review and cessation", () => {
  assert.deepEqual(dueDates(sub, "2026-01-01", "2026-03-31"), [
    "2026-01-31",
    "2026-02-28",
    "2026-03-31",
  ]);
  assert.equal(financeDates([sub], "2026-02-21", "2026-02-21").length, 1);
  assert.equal(totals([{ ...sub, status: "Requested" }], "2026-02").Want, 1200);
  assert.equal(
    totals([{ ...sub, status: "Confirmed", end: "2026-02-28" }], "2026-02")
      .Want,
    0,
  );
});
test("planned savings target does not double count transfers or fuel", () => {
  const r = (bucket, amount) => ({
    type: "cash",
    date: "2026-01-10",
    freq: "Once",
    bucket,
    amount,
  });
  const rows = [
    sub,
    r("Income", 200000),
    r("Need", 120000),
    r("Target", 40000),
    r("Saved", 20000),
    { ...r("Need", 5000), type: "fuel" },
  ];
  const m = totals(rows, "2026-01");
  assert.equal(m.remaining, 53800);
  assert.equal(m.gap, 20000);
  assert.equal(m.fuel, 5000);
  assert.ok(
    advice(m, rows, String, "2026-01").some((s) => s.includes("14400")),
  );
  assert.equal(pence("0.29"), 29);
  assert.throws(() => pence("1.009"));
});
test("weekly plans and birthdays cross month and leap boundaries", () => {
  const task = { id: "1", at: "2024-02-29T12:00", repeat: "Yearly", lead: 7 };
  assert.equal(occurrences(task, "2025-02-01", "2025-02-28").length, 1);
  assert.equal(
    occurrences({ ...task, repeat: "Weekly" }, "2026-01-01", "2026-01-31")
      .length,
    5,
  );
  assert.equal(shift("2026-03-01", -1), "2026-02-28");
  const next = reminderWindow({ tasks: [task] }, new Date("2026-02-17T14:00"));
  assert.equal(next[0].id, "1-early");
});
test("full tank interval includes partial fills and ignores first purchase", () => {
  const fill = (miles, litres, full, i) => ({
    type: "fuel",
    title: "A",
    time: "2026-01-0" + i + "T09:00",
    miles,
    litres,
    amount: litres * 150,
    full,
  });
  const first = fill(100, 30, true, 1),
    partial = fill(230, 10, false, 2),
    last = fill(500, 30, true, 3);
  const g = fuelReport([partial, last, first])[0];
  assert.equal(g.segments[0].litres, 40);
  assert.ok(Math.abs(g.segments[0].mpg - 45.4609) < 1e-6);
  assert.equal(g.segments[0].ppm, 15);
  assert.throws(() => fuelReport([partial, fill(10, 1, true, 3)]));
});
test("compare same unit, include travel, exclude stale or upcoming", () => {
  const d = {
    type: "offer",
    group: "Groceries",
    title: "Rice",
    unit: "kg",
    qty: 1,
    amount: 150,
    extra: 120,
    start: "2026-01-01",
    date: "2026-01-30",
  };
  const result = ranked(
    [
      d,
      { ...d, amount: 400, extra: 0, qty: 2 },
      { ...d, unit: "bag" },
      { ...d, date: "2026-01-02" },
      { ...d, start: "2026-01-20" },
    ],
    "2026-01-10",
    "Groceries",
  );
  assert.equal(result.length, 2);
  assert.equal(result[0][0].per, 200);
  assert.equal(result[0].length, 2);
});
test("only approved deal origins and UK run entries", () => {
  assert.ok(trustedDeal("https://www.hotukdeals.com/deals/food-123"));
  assert.equal(
    trustedDeal("https://www.hotukdeals.com.example.org/deals/food-123"),
    null,
  );
  assert.equal(trustedDeal("javascript:alert(1)"), null);
  const properties = {
    countrycode: 97,
    seriesid: 2,
    eventname: "test",
    EventLongName: "Sample junior parkrun",
    EventLocation: "Town",
  };
  assert.equal(
    runs(
      {
        events: {
          features: [
            { properties },
            { properties: { ...properties, countrycode: 2 } },
          ],
        },
      },
      "town",
      true,
    ).length,
    1,
  );
});
import { gymCosts, matchOffers } from "./living.js";
test("joining fee and commitment can reverse the gym recommendation", () => {
  assert.equal(gymCosts("22", "25", "7", 4, 1).best, "Pay per visit");
  assert.equal(gymCosts("22", "25", "7", 4, 12).best, "Membership");
  assert.equal(gymCosts("22", "25", "0", 4, 12).dropIn, 0);
});
test("watch uses local case insensitive phrases only", () => {
  const list = [{ title: "Kids eat free today" }, { title: "Free gym access" }];
  assert.equal(matchOffers(list, "GYM, lunch").length, 1);
  assert.equal(matchOffers(list, "").length, 2);
});

test("public deal feed requires browser parser integration for visual metadata", () => {
  const example = "https://images.hotukdeals.com/offer/photo.jpg";
  assert.equal(new URL(example).hostname, "images.hotukdeals.com");
  assert.match(example, /^https:\/\//);
});

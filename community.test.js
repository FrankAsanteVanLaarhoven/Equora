import test from "node:test";
import assert from "node:assert/strict";
import {
  coordinates,
  mapURL,
  crimeSummary,
  crimeURL,
  listing,
  parseListing,
  lines,
} from "./community.js";
import { listGuides, chief } from "./life.js";
test("location validation and navigation destination isolation", () => {
  for (const pair of [
    [91, 0],
    [-91, 2],
    [0, 181],
    [NaN, 0],
    [null, 0],
  ])
    assert.throws(() => coordinates(...pair));
  const p = coordinates(51.5123456, -0.122222);
  assert.deepEqual(p, [51.51235, -0.12222]);
  const url = new URL(
    mapURL("directions", null, "A &origin=secret", "walking"),
  );
  assert.equal(url.origin, "https://www.google.com");
  assert.equal(url.searchParams.get("destination"), "A &origin=secret");
  assert.equal(url.searchParams.get("origin"), null);
  assert.equal(
    new URL(mapURL("street", p)).searchParams.get("map_action"),
    "pano",
  );
  assert.equal(
    new URL(mapURL("satellite", p)).searchParams.get("basemap"),
    "satellite",
  );
});
test("police reports keep categories only and suppress precision", () => {
  assert.match(crimeURL([51.51234, -0.123456]), /lat=51.51&lng=-0.12$/);
  assert.throws(() => crimeURL([22, 133]));
  const entry = {
    category: "other-theft",
    month: "2026-02",
    location: "ignored",
  };
  assert.deepEqual(crimeSummary([entry, entry]), {
    month: "2026-02",
    groups: [["other-theft", 2]],
  });
  assert.throws(() => crimeSummary([{ ...entry, category: "<img>" }]));
  assert.throws(() => crimeSummary([entry, { ...entry, month: "2025-12" }]));
});
test("item handoff omits internal notes, ID, home and trip dates", () => {
  const record = {
    title: "Desk",
    id: "secret",
    values: ["Give away", "secret", "Good", "North area", "Available"],
    note: "secret",
    dates: [["Pickup", "secret"]],
  };
  const txt = listing(record);
  assert.ok(!txt.includes("secret"));
  assert.equal(parseListing(txt).title, "Desk");
  for (const t of ["07700900123", "https://example.org", "test@example.org"])
    assert.throws(() => listing({ ...record, title: t }));
  assert.throws(() => parseListing('Equora item • {"name":"item"}'));
});
test("public UK routing covers all four nations", () => {
  for (const i of [0, 1, 2, 3]) {
    assert.equal(
      listGuides("incident", i).filter(([k]) => k.startsWith("police")).length,
      1,
    );
    assert.equal(
      listGuides("trades", i).filter(([k]) => k.startsWith("waste")).length,
      1,
    );
  }
  assert.equal(lines.emergency[0], "999");
  assert.equal(lines.urgent[0], "111");
  assert.ok(chief("I need an electrician").includes("trades"));
  assert.ok(chief("I am giving away stuff").includes("exchange"));
  assert.ok(chief("where am I").includes("places"));
});

import test from "node:test";
import assert from "node:assert/strict";
import { opportunities, opportunityGroups, officialOpportunity } from "./opportunities.js";

test("each UK nation has official course, work, entitlement and housing routes", () => {
  assert.deepEqual(opportunityGroups.map(([key]) => key), ["courses", "work", "benefits", "housing"]);
  for (const region of ["England", "Wales", "Scotland", "Northern Ireland"]) {
    const items = opportunities[region];
    assert.ok(items.length >= 7, region);
    for (const [index, [group, , , href]] of items.entries()) {
      assert.ok(opportunityGroups.some(([key]) => key === group), `${region}: ${group}`);
      assert.equal(officialOpportunity(region, index)[3], href);
      assert.equal(new URL(href).protocol, "https:");
    }
  }
});

test("official opportunity links cannot be selected from another region or injected", () => {
  assert.throws(() => officialOpportunity("England", -1), /unavailable/);
  assert.throws(() => officialOpportunity("England", 0.1), /unavailable/);
  assert.throws(() => officialOpportunity("Ireland", 0), /unavailable/);
});

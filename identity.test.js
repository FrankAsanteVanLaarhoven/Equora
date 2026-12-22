import test from "node:test";
import assert from "node:assert/strict";
import { parseContact, contactDetails, matchesContact, regions } from "./identity.js";

test("explicit calling code wins over regional defaults", () => {
  assert.equal(parseContact("+44 20 7946 0123", "US").country, "GB");
  assert.equal(parseContact("0033 1 42 68 53 00", "GB").country, "FR");
  assert.equal(parseContact("+81 3-1234-5678", "GB").country, "JP");
  assert.equal(parseContact("+233 24 123 4567", "US").country, "GH");
  assert.ok(regions().length > 200);
});
test("local sign-in accepts either contact and preserves older vaults", () => {
  const profile = contactDetails({email:"Sample@Example.org", mobile:"020 7946 0123", country:"GB"});
  assert.equal(profile.phone, "+442079460123");
  for (const id of ["sample@example.org", "+442079460123", "02079460123"])
    assert.ok(matchesContact(profile, id));
  for (const id of ["", "wrong@example.org", "+442079460124", "call +442079460123"])
    assert.ok(!matchesContact(profile, id));
  assert.ok(matchesContact(undefined, ""));
  assert.throws(() => contactDetails({email:"x@example.org",mobile:"999",country:"GB"}));
});

import { meetsAge } from "./identity.js";
test("check the exact birthday, rejecting invalid or future dates", () => {
  const today = new Date(2026, 11, 22);
  for (const limit of [13, 16, 18]) {
    assert.ok(meetsAge(`${2026 - limit}-12-22`, limit, today));
    assert.ok(!meetsAge(`${2026 - limit}-12-23`, limit, today));
  }
  for (const invalid of ["", "2005-02-29", "2001-04-31", "2001-13-01", "2099-01-01"])
    assert.ok(!meetsAge(invalid, 18, today));
  assert.ok(!meetsAge("2008-02-29", 18, new Date(2026, 1, 28)));
  assert.ok(meetsAge("2008-02-29", 18, new Date(2026, 2, 1)));
});

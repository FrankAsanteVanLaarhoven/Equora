import test from "node:test";
import assert from "node:assert/strict";
import { companionFor, companionPets } from "./companions.js";

test("companion choices match the requested list and default to hidden", () => {
  assert.deepEqual(companionPets.map((pet) => pet.name), [
    "Codex", "Dewey", "Fireball", "Hoots", "Rocky", "Seedy", "Stacky",
    "BSOD", "Null Signal", "Do not show pet",
  ]);
  assert.equal(companionFor({}, "self"), null);
  assert.equal(companionFor({ self: "Do not show pet" }, "self"), null);
});

test("companion choices remain isolated by profile key", () => {
  const choices = { self: "Dewey", "person-2": "Hoots" };
  assert.equal(companionFor(choices, "self")?.name, "Dewey");
  assert.equal(companionFor(choices, "person-2")?.name, "Hoots");
  assert.equal(companionFor(choices, "person-3"), null);
});

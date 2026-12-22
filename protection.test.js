import test from "node:test";
import assert from "node:assert/strict";
import {
  debts,
  debtScript,
  phone,
  inspect,
  protectionIntent,
  scripts,
} from "./protection.js";
test("normalise UK caller IDs without partial matching", () => {
  for (const x of ["07700 900123", "+44 (7700) 900123", "00447700900123"])
    assert.equal(phone(x), "447700900123");
  for (const x of [
    "999",
    "101",
    "112",
    "159",
    "7726",
    "withheld",
    "+447700900123#",
    "+4407700900123",
    "070",
    "+337700900123",
    "+4477009001234",
  ])
    assert.throws(() => phone(x));
});
test("local warning indicators do not claim authenticity", () => {
  assert.deepEqual(inspect("Your appointment is tomorrow."), []);
  assert.throws(() => inspect("   "));
  assert.equal(
    inspect(
      "URGENT! Move money to a safe account. Send your PIN. Go to https://example.invalid",
    ).length,
    4,
  );
  assert.equal(
    inspect("ＵＲＧＥＮＴ: use AnyDesk to share your screen").length,
    2,
  );
  assert.ok(inspect("Hi mum, new number").length);
});
test("distinct enforcement guidance and no admission for disputed debt", () => {
  assert.match(scripts.sc[2].join(" "), /reasonable force/);
  assert.match(scripts.ni[2].join(" "), /Judgments Office/);
  assert.match(scripts.ew[2].join(" "), /last resort/);
  assert.match(debtScript(8), /do not admit/);
  debts.forEach((_, i) => assert.ok(debtScript(i).length > 80));
});
test("routes urgent situations before routine cases", () => {
  assert.equal(protectionIntent("debt collector at my door"), "door");
  assert.equal(protectionIntent("scam caller is calling"), "call");
  assert.equal(protectionIntent("I paid a scammer"), "loss");
  assert.equal(protectionIntent("spam text"), "text");
  assert.equal(protectionIntent("remind me to get debt help"), undefined);
});

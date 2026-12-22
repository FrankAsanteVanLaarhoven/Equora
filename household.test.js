import test from "node:test";
import assert from "node:assert/strict";
import { routes, topics, headcount, topicFor, statuses } from "./household.js";
import { glyphs, serviceIcons } from "./symbols.js";
import { sources } from "./engine.js";
const home = { people: [{ parent: true, status: 3 }] };
const person = { young: true, age: 7, placement: 0, needs: true, status: 1 };
test("head count excludes a visiting relative and keeps both guardians", () => {
  assert.deepEqual(
    headcount([
      { age: 28, parent: true },
      { age: 29, parent: true },
      { age: 17 },
      { age: 85, outside: true },
    ]),
    { home: 3, adults: 2, parents: 2, children: 1, outside: 1 },
  );
});
test("child status check is independent of parent outcome", () =>
  assert.ok(routes(person, home, 0).includes("euchild")));
test("change at 16", () => {
  let r = routes({ ...person, age: 16 }, home, 1);
  assert.ok(
    r.includes("older") && r.includes("pip") && !r.includes("disChild"),
  );
});
test("fostering avoids standard child claim assumption", () => {
  let r = routes({ ...person, placement: 2 }, home, 1);
  assert.ok(
    r.includes("foster1") && r.includes("fosterchild") && !r.includes("child"),
  );
});
test("adoption help diverges by nation", () => {
  for (let i = 0; i < 4; i++)
    assert.ok(
      routes({ ...person, placement: 1 }, home, i).includes(
        i === 3 ? "adoptNI" : "adopt",
      ),
    );
});
test("care hours separate pension credits from allowance prompts", () => {
  let r = routes({ hours: 2 }, home, 0);
  assert.ok(r.includes("credit") && !r.includes("carer"));
});
test("each UK nation gets one local winter route", () => {
  for (let i = 0; i < 4; i++)
    assert.deepEqual(
      routes({ pension: true, status: 1 }, home, i),
      [["winter"], ["winter"], ["winterScot"], ["winterNI"]][i],
    );
});
test("asylum and refugee routes do not conflate status", () => {
  assert.ok(routes({ status: 5 }, home, 2).includes("asylum"));
  assert.ok(!routes({ status: 5 }, home, 2).includes("refugee"));
  assert.ok(routes({ status: 6 }, home, 2).includes("refugee"));
  assert.ok(routes({ status: 10 }, home, 2).includes("refusal"));
});
test("no UK status result in Ireland or USA", () => {
  for (let i = 4; i <= 6; i++) {
    assert.equal(topicFor("asylum countries", i), undefined);
    assert.deepEqual(routes(person, home, i), []);
  }
});
test("all status and placement combinations respect area boundaries", () => {
  for (let status = 0; status < statuses.length; status++)
    for (let placement = 0; placement < 5; placement++)
      for (let i = 0; i < 4; i++)
        for (let key of routes({ ...person, status, placement }, home, i))
          assert.ok(topics[key].areas.includes(String(i)));
});
test("no external authority outside reviewed domain list", () => {
  for (let t of Object.values(topics)) {
    const url = new URL(t.url);
    assert.equal(url.protocol, "https:");
    assert.match(url.hostname, /\.(gov\.uk|gov\.wales|mygov\.scot|nhs\.uk)$/);
    assert.ok(glyphs[t.icon]);
  }
});
test("each service has its own icon", () =>
  assert.equal(new Set(serviceIcons).size, sources.length));
test("same home does not imply marriage", () => {
  assert.ok(!routes(null, { ...home, relation: 2 }, 0).includes("married"));
  assert.ok(routes(null, { ...home, relation: 4 }, 0).includes("married"));
});

import test from "node:test";
import assert from "node:assert/strict";
import { onsSources, parseOnsBulletin, refreshOns } from "./ons-public.mjs";

const fixture = `<html><head><title>Consumer prices - Office for National Statistics</title></head>
<body><h2 class="table-of-contents__title">Main points</h2><header></header>
<p><span>Release date: </span><br/>16 December 2026<br/></p>
<p><span>Next release: </span><br/>20 January 2027</p>
<ul><li><p>Inflation rose by 3.6%.</p></li><li><p>Food &amp; fuel changed.</p></li></ul></body></html>`;

test("ONS parser extracts bounded headline text and publication dates", () => {
  const parsed = parseOnsBulletin(fixture, onsSources[0]);
  assert.equal(parsed.title, "Consumer prices");
  assert.equal(parsed.releaseDate, "16 December 2026");
  assert.equal(parsed.nextRelease, "20 January 2027");
  assert.deepEqual(parsed.points, ["Inflation rose by 3.6%.", "Food & fuel changed."]);
  assert.equal(parsed.url, onsSources[0].url);
});

test("ONS refresh uses only fixed public URLs without credentials", async () => {
  const urls = [];
  const result = await refreshOns({
    enabled: true,
    request: async (url, options) => {
      urls.push(url);
      assert.equal(options.credentials, "omit");
      assert.equal(options.referrerPolicy, "no-referrer");
      assert.equal(options.redirect, "error");
      return new Response(fixture, { status: 200 });
    },
  });
  assert.deepEqual(urls, onsSources.map((source) => source.url));
  assert.deepEqual(result.map((entry) => entry.status), ["fulfilled", "fulfilled"]);
});

test("ONS refresh refuses disabled access and malformed official pages", async () => {
  let requests = 0;
  await assert.rejects(refreshOns({ request: () => requests++ }));
  assert.equal(requests, 0);
  assert.throws(() => parseOnsBulletin("<html>unrecognised</html>", onsSources[0]));
});

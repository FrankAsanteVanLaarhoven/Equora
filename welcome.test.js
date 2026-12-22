import test from "node:test";
import assert from "node:assert/strict";
import { greeting, requireNotifications } from "./welcome.js";

test("local greeting uses time of day and offers both input modes", () => {
  for (const [hour, expected] of [[0, "morning"], [11, "morning"], [12, "afternoon"], [17, "afternoon"], [18, "evening"], [23, "evening"]]) {
    assert.ok(greeting(hour).includes(expected));
    assert.match(greeting(hour), /speak.*type/);
  }
});

test("no notification prompt until requested and no retry after denial", async () => {
  let status = "prompt", count = 0;
  const plugin = {
    checkPermissions: async () => ({ display: status }),
    requestPermissions: async () => { count++; return { display: "granted" }; },
  };
  await assert.rejects(requireNotifications(plugin, false));
  assert.equal(count, 0);
  await requireNotifications(plugin, true);
  status = "denied";
  await assert.rejects(requireNotifications(plugin, true));
  status = "granted";
  await requireNotifications(plugin, true);
  assert.equal(count, 1);
});

test("declining system permission leaves reminders off", async () => {
  const plugin = {
    checkPermissions: async () => ({ display: "prompt" }),
    requestPermissions: async () => ({ display: "denied" }),
  };
  await assert.rejects(requireNotifications(plugin, true), /Notifications are off/);
});

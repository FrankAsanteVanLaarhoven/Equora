export function greeting(hour = new Date().getHours()) {
  const period = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  return `Good ${period}. I’m Equora. How can I help? Tap the orb to speak, or type a request.`;
}

// Ask only in response to an explicit choice. A denied request must not
// silently turn on the preference or remove existing scheduled reminders.
export async function requireNotifications(plugin, request) {
  const status = await plugin.checkPermissions();
  if (status.display === "granted") return;
  if (request && status.display.startsWith("prompt")) {
    if ((await plugin.requestPermissions()).display === "granted") return;
  }
  throw Error("Notifications are off. Allow Equora in system notification settings or continue without reminders.");
}

import { Capacitor } from "@capacitor/core";
import { LocalNotifications as Notif } from "@capacitor/local-notifications";
import { BiometricAuth } from "@aparajita/capacitor-biometric-auth";
export const native = Capacitor.isNativePlatform();
let db,
  key,
  salt,
  raw,
  chain = Promise.resolve();
const enc = new TextEncoder();
export const id = () => crypto.randomUUID();
export const to64 = (b) => {
  let s = "",
    a = new Uint8Array(b);
  for (let i = 0; i < a.length; i += 8192)
    s += String.fromCharCode(...a.subarray(i, i + 8192));
  return btoa(s);
};
const decode = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function derive(p, s) {
  const master = await crypto.subtle.importKey(
    "raw",
    enc.encode(p),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt: s, iterations: 600000 },
    master,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}
export async function read() {
  if (native) {
    const { SQLiteConnection, CapacitorSQLite } =
      await import("@capacitor-community/sqlite");
    const sql = new SQLiteConnection(CapacitorSQLite);
    db = await sql.createConnection("equora", false, "no-encryption", 1, false);
    await db.open();
    await db.execute(
      "CREATE TABLE IF NOT EXISTS vault (id INTEGER PRIMARY KEY, payload TEXT NOT NULL)",
    );
    raw = (await db.query("SELECT payload FROM vault WHERE id=1")).values[0]
      ?.payload;
  } else raw = localStorage.getItem("eq.v1");
  return !!raw;
}
export async function unlock(p) {
  let v = JSON.parse(raw),
    s = decode(v.s),
    k = await derive(p, s);
  const data = JSON.parse(
    new TextDecoder().decode(
      await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: decode(v.i) },
        k,
        decode(v.c),
      ),
    ),
  );
  if (native && data.bio) await biometric();
  key = k;
  salt = s;
  return data;
}
export async function biometric() {
  if (!native) throw Error("Device authentication requires the mobile build");
  await BiometricAuth.authenticate({
    reason: "Open Equora",
    allowDeviceCredentials: true,
  });
}
export const persistent = () => !!key;
export async function enable(p, data) {
  if (raw || key) throw Error("Already configured");
  salt = crypto.getRandomValues(new Uint8Array(16));
  key = await derive(p, salt);
  try {
    await save(data);
  } catch (e) {
    key = null;
    throw e;
  }
}
export function save(data) {
  if (!key) return Promise.resolve();
  const bytes = enc.encode(JSON.stringify(data)),
    k = key,
    s = salt;
  return (chain = chain
    .catch(() => {})
    .then(async () => {
      const i = crypto.getRandomValues(new Uint8Array(12)),
        c = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, k, bytes);
      const str = JSON.stringify({ i: to64(i), s: to64(s), c: to64(c) });
      if (db)
        await db.run("INSERT OR REPLACE INTO vault (id,payload) VALUES(1,?)", [
          str,
        ]);
      else localStorage.setItem("eq.v1", str);
      raw = str;
    }));
}
export async function alerts(data, ask = false) {
  if (!native || !key) return 0;
  const pending = await Notif.getPending();
  if (pending.notifications.length)
    await Notif.cancel({
      notifications: pending.notifications.map(({ id }) => ({ id })),
    });
  if (!data.notify) return 0;
  if (
    (await (ask ? Notif.requestPermissions() : Notif.checkPermissions()))
      .display !== "granted"
  )
    throw Error("Allow notifications in system settings");
  let list = data.tasks
    .filter((t) => !t.done && Date.parse(t.at) > Date.now())
    .sort((a, b) => a.at.localeCompare(b.at))
    .slice(0, 50);
  if (list.length)
    await Notif.schedule({
      notifications: list.map((t, i) => ({
        id: i + 1,
        title: "Equora",
        body: "A scheduled item is due. Open your plan.",
        schedule: { at: new Date(t.at) },
      })),
    });
  return list.length;
}

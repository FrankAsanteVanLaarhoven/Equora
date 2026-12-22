import { requireNotifications } from "./welcome.js";
import { matchesContact, minimumAge } from "./identity.js";
import { reminderWindow } from "./living.js";
import { Capacitor } from "@capacitor/core";
import { LocalNotifications as Notif } from "@capacitor/local-notifications";
import { BiometricAuth, BiometryType } from "@aparajita/capacitor-biometric-auth";
export const native = Capacitor.isNativePlatform();
let factor = false;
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
    try {
      db = await sql.createConnection("equora", false, "no-encryption", 1, false);
    } catch (error) {
      if (!String(error?.message || error).toLowerCase().includes("already exists")) throw error;
      // The native plugin can retain a connection across a WebView reload,
      // while this JS instance starts with an empty connection dictionary.
      await CapacitorSQLite.closeConnection({ database: "equora", readonly: false });
      db = await sql.createConnection("equora", false, "no-encryption", 1, false);
    }
    await db.open();
    await db.execute(
      "CREATE TABLE IF NOT EXISTS vault (id INTEGER PRIMARY KEY, payload TEXT NOT NULL)",
    );
    raw = (await db.query("SELECT payload FROM vault WHERE id=1")).values[0]
      ?.payload;
  } else raw = localStorage.getItem("eq.v1");
  return !!raw;
}
export const needsAge = () => !(JSON.parse(raw).ageLimit >= minimumAge);
export const hasProfile = () => Boolean(raw && JSON.parse(raw).profile);
export const linkedProviders = () => JSON.parse(raw).loginMethods || [];
export function unlock(p, secret, identifier = "", ageChecked = false, verified) {
  return openVault(p, secret, identifier, ageChecked, verified);
}
async function openVault(p, secret, identifier, ageChecked, verified) {
  let v = JSON.parse(raw),
    s = decode(v.s),
    k = await derive(material(p, secret, !!v.factor), s);
  const data = JSON.parse(
    new TextDecoder().decode(
      await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: decode(v.i) },
        k,
        decode(v.c),
      ),
    ),
  );
  if (verified) {
    const linked = data.linked?.[verified.provider];
    if (data.offline || !linked || !verified.subject || !verified.issuer ||
        linked.subject !== verified.subject || linked.issuer !== verified.issuer)
      throw Error("Unable to unlock");
  } else if (identifier !== undefined && !matchesContact(data.contact, identifier))
    throw Error("Unable to unlock");
  if (identifier !== undefined && !(data.ageLimit >= minimumAge) && !ageChecked)
    throw Error("Age check required");
  if (native && data.bio) await biometric();
  factor = !!v.factor;
  key = k;
  salt = s;
  return data;
}
export async function deviceAuthName() {
  if (!native) return "";
  try {
    const result = await BiometricAuth.checkBiometry();
    if (result.isAvailable && result.biometryType === BiometryType.faceId)
      return "Face ID";
    if (result.isAvailable && result.biometryType === BiometryType.touchId)
      return "Touch ID";
  } catch {
    // The system authentication prompt still determines access.
  }
  return "device authentication";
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
    s = salt,
    loginMethods = data.offline ? [] : Object.keys(data.linked || {}),
    ageLimit = data.ageLimit,
    profile = !!data.contact,
    factorUsed = factor;
  return (chain = chain
    .catch(() => {})
    .then(async () => {
      const i = crypto.getRandomValues(new Uint8Array(12)),
        c = await crypto.subtle.encrypt({ name: "AES-GCM", iv: i }, k, bytes);
      const str = JSON.stringify({
        loginMethods,
        ageLimit,
        profile,
        factor: factorUsed,
        i: to64(i),
        s: to64(s),
        c: to64(c),
      });
      if (db)
        await db.run("INSERT OR REPLACE INTO vault (id,payload) VALUES(1,?)", [
          str,
        ]);
      else {
        if (localStorage.getItem("eq.v1") !== raw)
          throw Error("Other workspace changed. Reload before saving.");
        localStorage.setItem("eq.v1", str);
      }
      raw = str;
    }));
}
export async function requestAlerts() {
  if (!native || !key) throw Error("Enable encrypted saving on your phone first.");
  await requireNotifications(Notif, true);
}
export async function alerts(data) {
  if (!native || !key) return 0;
  if (data.notify) await requireNotifications(Notif, false);
  const pending = await Notif.getPending();
  if (pending.notifications.length)
    await Notif.cancel({
      notifications: pending.notifications.map(({ id }) => ({ id })),
    });
  if (!data.notify) return 0;
  const list = reminderWindow(data).slice(0, 50);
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
export const needsFactor = () => Boolean(raw && JSON.parse(raw).factor);
export function newFactor() {
  return [...crypto.getRandomValues(new Uint8Array(32))]
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("");
}
function material(pass, secret, required) {
  if (!required) return pass;
  if (!/^[a-f0-9]{64}$/.test(secret || ""))
    throw Error("Enter the 64 character key");
  return JSON.stringify(["equora.v2", pass, secret]);
}
export async function rotate(data, current, secret, next, newSecret = "") {
  if (!raw || !key || next.length < 12)
    throw Error("Use at least 12 characters");
  await openVault(current, secret);
  const prior = { key, salt, factor };
  const s = crypto.getRandomValues(new Uint8Array(16));
  const k = await derive(material(next, newSecret, !!newSecret), s);
  key = k;
  salt = s;
  factor = !!newSecret;
  try {
    await save(data);
  } catch (e) {
    key = prior.key;
    salt = prior.salt;
    factor = prior.factor;
    throw e;
  }
}

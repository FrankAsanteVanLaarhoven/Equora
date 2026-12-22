import { partners } from "./providers.js";
const utf = new TextEncoder();
const decode = (s) => {
  if (!s || !/^[A-Za-z0-9_-]+$/.test(s)) throw Error("Invalid receipt format");
  const bin = atob(s.replaceAll("-", "+").replaceAll("_", "/"));
  const canonical = btoa(bin)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "");
  if (canonical !== s) throw Error("Invalid receipt encoding");
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};
const parse = (s) =>
  JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(decode(s)));
async function check(token, request, kind, trust, now) {
  if (!request?.ref || !request.scheme || !request.record)
    throw Error("Create a request first");
  if (
    typeof token !== "string" ||
    token.length > 18000 ||
    token.split(".").length !== 3
  )
    throw Error("Use a provider-issued compact JWS");
  const [head, payload, sig] = token.split("."),
    header = parse(head);
  if (
    header.alg !== "ES256" ||
    header.typ !== "equora+jws" ||
    Object.keys(header).sort().join(",") !== "alg,kid,typ"
  )
    throw Error("Unsupported provider signature format");
  const entry = trust.find(
    (v) =>
      v.kid === header.kid && v.scheme === request.scheme && v.active === true,
  );
  if (!entry)
    throw Error("No trusted provider for this service. Nothing confirmed.");
  const key = await crypto.subtle.importKey(
    "jwk",
    entry.publicKey,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["verify"],
  );
  const ok = await crypto.subtle.verify(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    decode(sig),
    utf.encode(head + "." + payload),
  );
  if (!ok) throw Error("Signature not verified");
  const p = parse(payload);
  if (
    p.iss !== entry.issuer ||
    p.aud !== "app.equora.local" ||
    p.kind !== kind ||
    p.ref !== request.ref ||
    p.record !== request.record ||
    p.scheme !== request.scheme ||
    p.currency !== "GBP" ||
    !Number.isSafeInteger(p.pence) ||
    p.pence < 0 ||
    p.pence > 100000000 ||
    !/^[\w-]{8,100}$/.test(p.jti || "") ||
    typeof p.jti !== "string"
  )
    throw Error("Receipt does not match this request");
  if (
    !Number.isSafeInteger(p.iat) ||
    !Number.isSafeInteger(p.exp) ||
    p.iat < request.created ||
    p.iat > now ||
    p.exp <= now ||
    p.exp <= p.iat
  )
    throw Error("Receipt outside its valid time");
  return p;
}
export async function verifyPair(
  request,
  approval,
  bill,
  used = [],
  trust = partners,
  now = Math.floor(Date.now() / 1000),
) {
  const a = await check(approval, request, "approved", trust, now);
  const b = await check(bill, request, "applied", trust, now);
  if (
    a.iss !== b.iss ||
    a.jti === b.jti ||
    b.approval !== a.jti ||
    a.pence !== b.pence ||
    b.iat < a.iat ||
    typeof b.period !== "string" ||
    a.firstPeriod !== b.period ||
    b.period > new Date(b.iat * 1000).toISOString().slice(0, 7) ||
    b.period < new Date(a.iat * 1000).toISOString().slice(0, 7) ||
    !/^20\d\d-(0[1-9]|1[0-2])$/.test(b.period) ||
    b.fullMonth !== true
  )
    throw Error("No matching full-month bill for this approval");
  const ids = [a, b].map((e) => JSON.stringify([e.iss, e.jti]));
  if (ids.some((i) => used.includes(i)))
    throw Error("Receipt already recorded");
  return { ids, issuer: a.iss, period: b.period, pence: b.pence, checked: now };
}

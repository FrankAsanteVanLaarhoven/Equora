import { advance } from "./engine.js";
export const dayKey = (d) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
export const atDay = (s) => new Date(s + "T09:00:00");
export const monthKey = (d) => dayKey(d).slice(0, 7);
export function moveMonth(m, n) {
  const d = atDay(m + "-01");
  d.setMonth(d.getMonth() + n);
  return monthKey(d);
}
export function shift(s, n) {
  const d = atDay(s);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}
export function pence(v) {
  if (!/^\d{1,8}(\.\d{1,2})?$/.test(String(v)))
    throw Error("Enter a non-negative amount with at most two decimal places.");
  return Math.round(+v * 100);
}
export function occurrences(t, lo, hi) {
  if (t.done || !t.at) return [];
  let d = new Date(t.at),
    anchor = t.anchor || d.getDate(),
    out = [];
  if (!Number.isFinite(+d) || lo > hi) return [];
  const start = atDay(lo);
  start.setHours(0);
  if (d < start && ["Daily", "Weekly"].includes(t.repeat)) {
    const step = t.repeat === "Weekly" ? 7 : 1;
    d.setDate(
      d.getDate() +
        Math.max(0, Math.floor((start - d) / 86400000 / step) - 1) * step,
    );
  }
  while (dayKey(d) <= hi) {
    if (d >= start) out.push({ ...t, at: d.toISOString() });
    if (!["Daily", "Weekly", "Monthly", "Yearly"].includes(t.repeat)) break;
    d = new Date(advance(d.toISOString(), t.repeat, anchor));
  }
  return out;
}
export function dueDates(item, lo, hi) {
  if (item.end && item.end <= hi) hi = shift(item.end, -1);
  return occurrences({ at: atDay(item.date), repeat: item.freq }, lo, hi).map(
    (t) => dayKey(new Date(t.at)),
  );
}
export function totals(items, month) {
  const out = {
    Income: 0,
    Need: 0,
    Want: 0,
    Saved: 0,
    Target: 0,
    subscriptions: 0,
    fuel: 0,
  };
  const start = month + "-01",
    end = shift(moveMonth(month, 1) + "-01", -1);
  for (const r of items) {
    if (!["cash", "sub", "fuel"].includes(r.type)) continue;
    const amount = dueDates(r, start, end).length * r.amount;
    out[r.bucket] += amount;
    if (r.type === "sub") out.subscriptions += amount;
    if (r.type === "fuel") out.fuel += amount;
  }
  out.remaining = out.Income - out.Need - out.Want - out.Saved;
  out.gap = Math.max(0, out.Target - out.Saved);
  return out;
}
export function advice(m, items, fmt, month) {
  const tips = [];
  if (!m.Income)
    tips.push("Add take-home income to see what remains after spending.");
  if (m.Income && m.remaining < 0)
    tips.push(
      "Shortfall " +
        fmt(-m.remaining) +
        ". Protect essentials and review flexible spending before promising payments.",
    );
  if (m.gap)
    tips.push(
      fmt(m.gap) +
        " still needed for your savings goal. " +
        (m.remaining > 0
          ? "Up to " +
            fmt(Math.min(m.gap, m.remaining)) +
            " fits the current plan if all bills are included."
          : "Revisit the target before moving money."),
    );
  const cuts = items.filter(
    (r) =>
      r.type === "sub" &&
      r.bucket === "Want" &&
      r.status === "Active" &&
      r.usage === "Unused" &&
      dueDates(r, month + "-01", shift(moveMonth(month, 1) + "-01", -1)).length,
  );
  for (const r of cuts)
    tips.push(
      "Review " +
        r.title +
        " first. Avoiding a full year of charges could free " +
        fmt(r.amount * { Weekly: 52, Monthly: 12, Yearly: 1 }[r.freq]) +
        " before fees.",
    );
  if (m.Want > 0)
    tips.push(
      "A 10% cut across all wants would leave " +
        fmt(Math.round(m.Want / 10)) +
        " more this month. This includes optional subscriptions.",
    );
  return tips;
}
export function financeDates(rows, lo, hi) {
  const tasks = [];
  function put(r, day, label, kind) {
    if (day < lo || day > hi) return;
    tasks.push({
      id: "auto-" + r.id + "-" + label + "-" + day,
      source: r.id,
      title: r.title + " · " + label,
      kind,
      at: atDay(day).toISOString(),
      repeat: "Once",
      where: r.where || "",
      who: r.who || "",
      helper: r.helper || "",
    });
  }
  for (const r of rows) {
    if (r.type === "sub") {
      for (const date of dueDates(r, lo, shift(hi, r.lead))) {
        put(r, date, "Renewal", "Renewal");
        if (r.lead)
          put(r, shift(date, -r.lead), "Review before " + date, "Subscription");
      }
      if (r.status === "Requested")
        put(r, r.follow, "Check cancellation", "Subscription");
      if (r.end) put(r, r.end, "Check final statement", "Subscription");
    }
    if (r.type === "offer") put(r, r.date, "Offer ends", "Deal");
    if (r.type === "fuel")
      tasks.push(
        ...(r.date >= lo && r.date <= hi
          ? [
              {
                id: "auto-" + r.id,
                source: r.id,
                title: r.title + " · Fuel logged",
                kind: "Fuel",
                at: r.time,
                done: true,
                where: r.where,
              },
            ]
          : []),
      );
    if (r.type === "cash" && r.notify)
      for (const d of dueDates(r, lo, hi)) put(r, d, r.bucket, "Budget");
  }
  return tasks;
}
export function fuelReport(items) {
  const groups = new Map();
  for (const r of items
    .filter((r) => r.type === "fuel")
    .sort((a, b) => a.time.localeCompare(b.time))) {
    const k = r.title.trim().toLowerCase();
    if (!groups.has(k))
      groups.set(k, {
        name: r.title,
        all: [],
        segments: [],
        litres: 0,
        amount: 0,
      });
    const g = groups.get(k),
      prev = g.all.at(-1);
    if (prev && (prev.time === r.time || prev.miles > r.miles))
      throw Error(
        "Check the fill time and odometer. Mileage cannot go backwards for the same vehicle.",
      );
    g.all.push(r);
    if (g.base) {
      g.litres += r.litres;
      g.amount += r.amount;
      if (r.full) {
        const miles = r.miles - g.base.miles;
        if (miles <= 0)
          throw Error("A full tank interval needs a positive distance.");
        g.segments.push({
          miles,
          mpg: (miles * 4.54609) / g.litres,
          ppm: g.amount / miles,
          litres: g.litres,
        });
      }
    }
    if (r.full) {
      g.base = r;
      g.litres = 0;
      g.amount = 0;
    }
  }
  return [...groups.values()];
}
export function ranked(rows, today, group) {
  const items = rows.filter(
    (r) =>
      r.type === "offer" &&
      r.date >= today &&
      r.start <= today &&
      r.group === group,
  );
  const sets = new Map();
  for (const r of items) {
    const key = r.title.trim().toLowerCase() + "|" + r.unit;
    if (!sets.has(key)) sets.set(key, []);
    sets.get(key).push({
      ...r,
      net: r.amount + r.extra,
      per: (r.amount + r.extra) / r.qty,
    });
  }
  return [...sets.values()].map((list) => list.sort((a, b) => a.per - b.per));
}
export const feeds = {
  Groceries: "groceries",
  "Eating out": "restaurant",
  Gyms: "gym",
  "Days out": "days-out",
  Children: "kids",
  Holidays: "travel",
};
export function trustedDeal(s) {
  try {
    const url = new URL(s);
    return url.origin === "https://www.hotukdeals.com" &&
      !url.username &&
      !url.password &&
      /^\/(deals|vouchers)\/[a-z\d-]+$/i.test(url.pathname)
      ? url.origin + url.pathname
      : null;
  } catch {
    return null;
  }
}
export function parseFeed(raw, days, now = Date.now()) {
  if (
    typeof raw !== "string" ||
    raw.length > 1500000 ||
    /<!DOCTYPE|<!ENTITY/i.test(raw)
  )
    throw Error("Unexpected feed");
  const doc = new DOMParser().parseFromString(raw, "application/xml");
  if (!doc.querySelector("rss>channel") || doc.querySelector("parsererror"))
    throw Error("Feed unavailable");
  return [...doc.querySelectorAll("channel>item")]
    .flatMap((n) => {
      const read = (k) => n.querySelector(k)?.textContent?.trim();
      const url = trustedDeal(read("link")),
        title = read("title")?.slice(0, 165),
        at = Date.parse(read("pubDate"));
      const media = read("media\:thumbnail") || read("media\:content") ||
        n.querySelector("enclosure[type^='image/']")?.getAttribute("url") || "";
      let image = "";
      try {
        const candidate = new URL(media);
        if (candidate.protocol === "https:" && candidate.hostname === "images.hotukdeals.com")
          image = candidate.href;
      } catch {}
      const rawDescription = read("description") || "";
      const documentFragment = new DOMParser().parseFromString(rawDescription, "text/html");
      const text = (documentFragment.body.textContent || "").replace(/\s+/g, " ").trim().slice(0, 420);
      const currency = text.match(/(?:£|€|\$)\s?\d[\d,.]*/)?.[0] || "";
      const percent = text.match(/\b\d{1,2}%\s?(?:off|discount)\b/i)?.[0] || "";
      return url && title && at <= now && at >= now - days * 86400000
        ? [{ url, title, at, image, summary: text, price: currency, discount: percent,
             source: "HotUKDeals", where: new URL(url).hostname }]
        : [];
    })
    .sort((a, b) => b.at - a.at);
}
export function runs(json, q, junior) {
  if (!q.trim()) return [];
  return json.events.features
    .map((f) => f.properties)
    .filter(
      (p) =>
        p.countrycode === 97 &&
        p.seriesid === (junior ? 2 : 1) &&
        /^[a-z0-9-]+$/.test(p.eventname) &&
        (p.EventLongName + " " + p.EventLocation)
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .slice(0, 18)
    .map((p) => ({
      url: "https://www.parkrun.org.uk/" + p.eventname + "/",
      title: p.EventLongName,
      where: p.EventLocation,
    }));
}
export const directories = {
  Groceries: [
    ["Aldi Super 6", "www.aldi.co.uk/super-6"],
    ["Lidl weekly offers", "www.lidl.co.uk/c/store/pick-of-the-week/a10089839"],
    ["Tesco promotions", "www.tesco.com/shop/en-GB/promotions"],
    ["Compare groceries • Trolley", "www.trolley.co.uk/"],
  ],
  "Eating out": [
    ["Kids eat free offers", "www.moneysavingexpert.com/deals/kids-eat-free/"],
    [
      "Surplus food • Too Good To Go",
      "www.toogoodtogo.com/en-gb/how-does-the-app-work",
    ],
  ],
  Gyms: [
    ["Outdoor gyms • TGO Activate", "www.tgogc.com/tgo-activate-app"],
    ["PureGym day passes", "www.puregym.com/membership-options/day-pass/"],
    [
      "The Gym Group offers",
      "www.thegymgroup.com/gym-membership-deals-and-offers",
    ],
  ],
  "Days out": [
    ["Rail attraction offers", "www.daysoutguide.co.uk/"],
    ["National Trust visits", "www.nationaltrust.org.uk/visit"],
  ],
  Children: [
    [
      "Junior parkrun guide",
      "support.parkrun.com/hc/en-us/articles/20039077073554-1-6-What-is-junior-parkrun",
    ],
    ["Local council programmes", "www.gov.uk/find-local-council"],
  ],
  Holidays: [
    ["School holiday dates", "www.gov.uk/school-term-holiday-dates"],
    ["UK rail days out", "www.daysoutguide.co.uk/"],
  ],
};
export function reminderWindow(data, now = new Date()) {
  const start = dayKey(now),
    end = shift(start, 370);
  const rows = financeDates(data.living || [], start, end);
  for (const t of data.tasks) {
    if (t.done) continue;
    const events = occurrences(t, start, shift(end, t.lead || 0));
    for (const e of events) {
      rows.push(e);
      if (+e.lead)
        rows.push({
          ...e,
          at: atDay(shift(dayKey(new Date(e.at)), -e.lead)).toISOString(),
          id: e.id + "-early",
        });
    }
  }
  return rows
    .filter((t) => !t.done && Date.parse(t.at) > +now)
    .sort((a, b) => a.at.localeCompare(b.at));
}
export function matchOffers(list, words) {
  const terms = words
    .toLowerCase()
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
  return list.filter(
    (r) =>
      !terms.length || terms.some((s) => r.title.toLowerCase().includes(s)),
  );
}

export function gymCosts(monthly, joining, pass, visits, months) {
  if (
    !Number.isInteger(visits) ||
    visits < 1 ||
    !Number.isInteger(months) ||
    months < 1 ||
    months > 120
  )
    throw Error("Check visits and commitment.");
  const member = pence(monthly) * months + pence(joining);
  const dropIn = pence(pass) * visits * months;
  return {
    member,
    dropIn,
    save: Math.abs(member - dropIn),
    best:
      member === dropIn
        ? "Equal cost"
        : member < dropIn
          ? "Membership"
          : "Pay per visit",
  };
}

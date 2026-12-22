export const lines = {
  emergency: [
    "999",
    "Immediate danger, crime in progress or life-threatening emergency",
  ],
  urgent: ["111", "Urgent medical help in England, Scotland or Wales"],
  police: ["101", "UK police • non-emergency"],
  england: ["0808 2000 247", "England • National Domestic Abuse Helpline"],
  wales: ["0808 80 10 100", "Wales • Live Fear Free"],
  scotland: [
    "0800 027 1234",
    "Scotland • Domestic Abuse and Forced Marriage Helpline",
  ],
  ni: [
    "0808 802 1414",
    "Northern Ireland • Domestic and Sexual Abuse Helpline",
  ],
  men: ["0808 801 0327", "UK • Men’s Advice Line"],
};
export const supportSites = {
  ni: [
    "GP out of hours • Northern Ireland",
    "www.nidirect.gov.uk/articles/gp-out-hours-service",
  ],
  abuse: [
    "Domestic abuse support",
    "www.gov.uk/guidance/domestic-abuse-how-to-get-help",
  ],
  nhs: ["NHS 111 online • England", "111.nhs.uk/"],
  wales: ["NHS 111 Wales", "111.wales.nhs.uk/"],
  scotland: ["NHS 24 Scotland", "www.nhs24.scot/111/"],
};
export function coordinates(a, b) {
  if (
    ![a, b].every((x) => typeof x === "number" && Number.isFinite(x)) ||
    Math.abs(a) > 90 ||
    Math.abs(b) > 180
  )
    throw Error("Check latitude and longitude.");
  return [a, b].map((n) => Number(n.toFixed(5)));
}
export function box([a, b]) {
  const q = new URLSearchParams({
    bbox: [
      Math.max(-180, b - 0.012),
      Math.max(-85, a - 0.008),
      Math.min(180, b + 0.012),
      Math.min(85, a + 0.008),
    ].join(","),
    layer: "mapnik",
    marker: a + "," + b,
  });
  return "https://www.openstreetmap.org/export/embed.html?" + q;
}
export function mapURL(mode, point, dest, travel) {
  const coords = point?.join(",");
  const base = "https://www.google.com/maps/";
  if (mode === "directions" && dest?.trim()) {
    const q = new URLSearchParams({
      api: "1",
      destination: dest.trim(),
      travelmode: travel,
    });
    if (coords) q.set("origin", coords);
    return base + "dir/?" + q;
  }
  if (!coords) throw Error("Choose a place first.");
  if (mode === "street")
    return (
      base +
      "@?" +
      new URLSearchParams({ api: "1", map_action: "pano", viewpoint: coords })
    );
  if (mode === "satellite")
    return (
      base +
      "@?" +
      new URLSearchParams({
        api: "1",
        map_action: "map",
        center: coords,
        zoom: "18",
        basemap: "satellite",
      })
    );
  return base + "search/?" + new URLSearchParams({ api: "1", query: coords });
}
export function crimeURL(point) {
  const [a, b] = coordinates(...point);
  if (a < 49.8 || a > 56 || b < -8.3 || b > 2)
    throw Error("Choose a location in England, Wales or Northern Ireland.");
  return (
    "https://data.police.uk/api/crimes-street/all-crime?" +
    new URLSearchParams({ lat: a.toFixed(2), lng: b.toFixed(2) })
  );
}
export function crimeSummary(rows) {
  if (!Array.isArray(rows)) throw Error("Data unavailable.");
  const totals = new Map();
  for (const r of rows) {
    if (
      !/^[a-z-]{1,60}$/.test(r?.category) ||
      !/^\d{4}-(0[1-9]|1[012])$/.test(r.month) ||
      r.month !== rows[0].month
    )
      throw Error("Unexpected report format.");
    totals.set(r.category, (totals.get(r.category) || 0) + 1);
  }
  return {
    month: rows[0]?.month,
    groups: [...totals].sort((a, b) => b[1] - a[1]),
  };
}
export const modes = ["Give away", "Sell", "Wanted"];
export const states = ["Available", "Reserved", "Closed"];
export function listing(r) {
  const [mode, price, condition, area, state] = r.values;
  const values = [
    r.title,
    mode,
    mode === "Sell" ? price : "",
    condition,
    area,
    state,
  ];
  if (
    !modes.includes(mode) ||
    !states.includes(state) ||
    !r.title.trim() ||
    !area.trim() ||
    (mode === "Sell" && !price.trim())
  )
    throw Error("Include item, broad area and any sale price.");
  if (
    values.some(
      (s) =>
        typeof s !== "string" ||
        s.length > 160 ||
        /https?:|www\.|@|(?:\d[\s()+.-]*){8}|[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/i.test(
          s,
        ),
    )
  )
    throw Error("Remove contact details, links or unexpected characters.");
  return "Equora item • " + JSON.stringify(values);
}
export function parseListing(raw) {
  const text = raw.trim();
  if (!text.startsWith("Equora item • ") || text.length > 1500)
    throw Error("Paste an Equora item card.");
  let value;
  try {
    value = JSON.parse(text.slice("Equora item • ".length));
  } catch {
    throw Error("Incomplete card.");
  }
  if (
    !Array.isArray(value) ||
    value.length !== 6 ||
    !value.every((s) => typeof s === "string")
  )
    throw Error("Invalid card.");
  const r = { title: value[0], values: value.slice(1) };
  if (listing(r) !== text) throw Error("Check the item card format.");
  return r;
}

import { registerPlugin } from "@capacitor/core";
export const device = registerPlugin("DeviceTools");
export async function forecast(city) {
  const query = async (url) => {
    const r = await fetch(url, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) throw Error("Weather service unavailable");
    return r.json();
  };
  const result = await query(
    "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" +
      encodeURIComponent(city),
  );
  const place = result.results?.[0];
  if (!place) throw Error("No city found");
  const { daily } = await query(
    "https://api.open-meteo.com/v1/forecast?latitude=" +
      Number(place.latitude) +
      "&longitude=" +
      Number(place.longitude) +
      "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7",
  );
  return {
    name: place.name + ", " + place.country,
    days: daily.time.map((date, i) => [
      date,
      daily.temperature_2m_min[i],
      daily.temperature_2m_max[i],
      daily.precipitation_probability_max[i],
    ]),
  };
}
export async function publicSearch(term, local) {
  const q = term.trim();
  const url = local
    ? "https://api.postcodes.io/postcodes/" +
      encodeURIComponent(q.replace(/\s/g, ""))
    : "https://www.gov.uk/api/search.json?count=12&q=" + encodeURIComponent(q);
  const r = await fetch(url, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok) throw Error("No result or provider unavailable");
  const j = await r.json();
  if (local)
    return {
      district: j.result.admin_district,
      county: j.result.admin_county,
      ward: j.result.admin_ward,
      seat:
        j.result.parliamentary_constituency_2024 ||
        j.result.parliamentary_constituency,
    };
  return j.results
    .filter((x) => typeof x.link === "string" && /^\/[a-z0-9-]/i.test(x.link))
    .map((x) => ({
      title: x.title,
      url: new URL(x.link, "https://www.gov.uk/").href,
      details: x.description || "",
    }))
    .filter((x) => new URL(x.url).origin === "https://www.gov.uk");
}

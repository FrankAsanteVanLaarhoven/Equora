// Fixed, public ONS bulletin pages only. No account identifiers or user data are sent.
export const onsSources = [
  {
    id: "prices",
    title: "Consumer price inflation, UK",
    url: "https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/consumerpriceinflation/latest",
  },
  {
    id: "earnings",
    title: "Average weekly earnings in Great Britain",
    url: "https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/bulletins/averageweeklyearningsingreatbritain/latest",
  },
];

function plain(value) {
  return value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/\s+/g, " ")
    .trim();
}

export function parseOnsBulletin(html, source) {
  if (typeof html !== "string" || html.length > 1_500_000)
    throw Error("ONS release could not be read safely.");
  const heading = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)]
    .find((match) => /\bmain points\b/i.test(plain(match[1])));
  if (!heading) throw Error("ONS changed the bulletin format. Open the official release directly.");
  const rest = html.slice(heading.index + heading[0].length);
  const list = /<ul\b[^>]*>([\s\S]*?)<\/ul>/i.exec(rest)?.[1];
  if (!list) throw Error("ONS did not provide a readable headline summary.");
  const points = [...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((match) => plain(match[1]))
    .filter(Boolean)
    .slice(0, 6);
  if (!points.length) throw Error("ONS did not provide a readable headline summary.");
  const title = plain(/<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] || source.title)
    .replace(/\s*[-|]\s*Office for National Statistics\s*$/i, "");
  const metadata = (label) => {
    const re = new RegExp(`<span[^>]*>\\s*${label}:\\s*<\\/span>\\s*<br\\s*\\/?>\\s*([^<]+)`, "i");
    return plain(re.exec(html)?.[1] || "");
  };
  return {
    id: source.id,
    title: title.slice(0, 160),
    releaseDate: metadata("Release date"),
    nextRelease: metadata("Next release"),
    points,
    url: source.url,
  };
}

export async function refreshOns({ enabled = false, request = globalThis.fetch, signal } = {}) {
  if (enabled !== true || signal?.aborted) throw Error("External access is disabled.");
  return Promise.allSettled(onsSources.map(async (source) => {
    const controller = new AbortController();
    const stop = () => controller.abort();
    signal?.addEventListener("abort", stop, { once: true });
    const timer = setTimeout(stop, 10_000);
    try {
      const response = await request(source.url, {
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        redirect: "error",
        signal: controller.signal,
      });
      if (!response.ok) throw Error("ONS release is temporarily unavailable.");
      const html = await response.text();
      if (controller.signal.aborted || html.length > 1_500_000)
        throw Error("ONS release timed out or exceeded the read limit.");
      return parseOnsBulletin(html, source);
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", stop);
    }
  }));
}

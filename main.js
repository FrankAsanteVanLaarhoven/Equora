import { copy } from "./locale.js";
import { device, forecast, publicSearch } from "./extras.js";
import { deadlines, billTotal } from "./engine.js";
import "./style.css";
import {
  createIcons,
  House,
  Search,
  CalendarDays,
  ShieldCheck,
  LayoutGrid,
  Settings,
  ChevronDown,
  ChevronRight,
  Plus,
  ArrowUp,
  AudioLines,
  ScanLine,
  ArrowRight,
  Compass,
  Clock3,
  Globe2,
  X,
  Check,
  LockKeyhole,
  Folder,
  FileText,
  CalendarPlus,
  CheckCheck,
  ClipboardList,
  Activity,
  SlidersHorizontal,
  Bell,
  Brain,
  CircleHelp,
  Camera,
  Trash2,
  Download,
  ExternalLink,
  Radio,
  Wallet,
  History,
  BookOpen,
  Shield,
  ChartColumn,
  Mic,
  Sun,
  Notebook,
  Target,
  QrCode,
  BriefcaseBusiness,
  Pencil,
  Eye,
  Volume2,
  Timer,
  MapPin,
  UserRound,
  Layers,
  RotateCcw,
  Copy,
} from "lucide";
import {
  roles,
  regions,
  flags,
  categories,
  sources,
  match,
  intent,
  compare,
  advance,
} from "./engine.js";
import {
  id,
  to64,
  save,
  read,
  unlock,
  enable,
  biometric,
  alerts,
  native,
  persistent,
} from "./store.js";
import { Browser } from "@capacitor/browser";
import QR from "qrcode";
import jsQR from "jsqr";
import { orb, stop } from "./orb.js";
const icons = {
  House,
  Search,
  CalendarDays,
  ShieldCheck,
  LayoutGrid,
  Settings,
  ChevronDown,
  ChevronRight,
  Plus,
  ArrowUp,
  AudioLines,
  ScanLine,
  ArrowRight,
  Compass,
  Clock3,
  Globe2,
  X,
  Check,
  LockKeyhole,
  Folder,
  FileText,
  CalendarPlus,
  CheckCheck,
  ClipboardList,
  Activity,
  SlidersHorizontal,
  Bell,
  Brain,
  CircleHelp,
  Camera,
  Trash2,
  Download,
  ExternalLink,
  Radio,
  Wallet,
  History,
  BookOpen,
  Shield,
  ChartColumn,
  Mic,
  Sun,
  Notebook,
  Target,
  QrCode,
  BriefcaseBusiness,
  Pencil,
  Eye,
  Volume2,
  Timer,
  MapPin,
  UserRound,
  Layers,
  RotateCcw,
  Copy,
};
const $ = (s) => document.querySelector(s),
  main = $("main"),
  dialog = $("dialog"),
  root = document.documentElement;
const safe = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const icon = (k) =>
  k
    ? `<i data-lucide="${k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()).slice(1)}" aria-hidden="true"></i>`
    : "";
const btn = (a, t, k = "", cls = "", label = "") =>
  `<button type="button" class="${cls}" data-a="${safe(a)}" ${label ? 'aria-label="' + safe(label) + '"' : ""}>${icon(k)}${t}</button>`;
const go = (a, t, k = "") => btn(a, t, k, "primary");
const tile = (a, t, k, tone = "") =>
  btn(
    a,
    `<span class="bubble ${tone}">${icon(k)}</span>${safe(t)}`,
    "",
    "tile",
  );
const row = (a, t, d, k = "Folder") =>
  btn(
    a,
    `<span class="bubble">${icon(k)}</span><span class="grow">${safe(t)}<small>${safe(d)}</small></span>${icon("ChevronRight")}`,
    "",
    "line",
  );
const section = (t, a = "", link = "") =>
  `<div class="space section"><h2>${t}</h2>${a ? btn(a, link, "", "link") : ""}</div>`;
const card = (s) => `<div class="card">${s}</div>`;
const field = (n, t, v = "", type = "text", extra = "") =>
  `<label>${t}<input name="${n}" type="${type}" value="${safe(v)}" ${extra}></label>`;
const select = (n, t, arr, v) =>
  `<label>${t}<select name="${n}">${arr.map((x) => `<option ${v === x ? "selected" : ""}>${safe(x)}</option>`).join("")}</select></label>`;
const check = (n, t, b, v = 1) =>
  `<label class="row"><input type="checkbox" name="${n}" value="${safe(v)}" ${b ? "checked" : ""}>${safe(t)}</label>`;
const submit = (t) => `<button class="primary" type="submit">${t}</button>`;
const form = (name, body, t) => `<form id="${name}">${body}${submit(t)}</form>`;
const stamp = (v) =>
  new Date(v).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
const local = (v) => {
  const d = new Date(v);
  return new Date(+d - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
};
const money = (n) => (n / 100).toFixed(2);
const nav = [
  ["home", "Today", "House"],
  ["find", "Explore", "Compass"],
  ["plan", "Plan", "CalendarDays"],
  ["vault", "Vault", "ShieldCheck"],
  ["tools", "Tools", "LayoutGrid"],
];
const modes = ["System", "Light", "Dark"],
  periods = [
    "All",
    "7 days",
    "14 days",
    "1 month",
    "100 days",
    "1 year",
    "Q1",
    "Q2",
    "Q3",
    "Q4",
  ];
let remoteResults = [];
let data = {
    roles: [0],
    region: 0,
    flags: [],
    tasks: [],
    files: [],
    cases: [],
    runs: [],
    mode: "System",
    size: 100,
    bold: false,
    offline: true,
    notify: false,
    bio: false,
  },
  page = "home",
  locked = true,
  timer,
  filter = "",
  period = "All",
  say = "",
  lastActive = Date.now(),
  busy = false;
const lang = () => copy.find((c) => c[1] === data.language) || copy[0];
const paint = () => createIcons({ icons });
function theme() {
  document.body.classList.toggle("heavy", data.bold);
  $("nav").dir = ["ar", "fa", "ur"].includes(lang()[0]) ? "rtl" : "ltr";
  $("nav").lang = lang()[0];
  const dark =
    data.mode === "Dark" ||
    (data.mode === "System" &&
      matchMedia("(prefers-color-scheme: dark)").matches);
  root.dataset.mode = dark ? "dark" : "light";
  root.style.fontSize = data.size + "%";
  document.body.style.fontWeight = data.bold ? 700 : 400;
  root.style.removeProperty("--accent");
  if (data.color) {
    let hex = data.color;
    const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const lum = rgb.reduce((s, c, i) => s + [0.2126, 0.7152, 0.0722][i] * c, 0);
    root.style.setProperty(
      "--accent",
      `color-mix(in srgb, ${hex}, ${dark ? "white" : "black"} ${(dark && lum < 165) || (!dark && lum > 100) ? "55" : "8"}%)`,
    );
  }
}
matchMedia("(prefers-color-scheme: dark)").onchange = theme;
function toast(t) {
  clearTimeout(timer);
  const el = $("#toast");
  el.textContent = t;
  timer = setTimeout(() => (el.textContent = ""), 3600);
}
function fail(e) {
  const s = e.message || "Unable to finish this action";
  if (dialog.open && $(".error")) $(".error").textContent = s;
  else toast(s);
}
function modal(title, body) {
  dialog.innerHTML = `<div class="space"><h2>${safe(title)}</h2>${btn("close", "", "X", "circle", "Close")}</div>${body}<div class="error" role="alert"></div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  paint();
}
function close() {
  dialog.close();
  dialog.innerHTML = "";
}
async function commit(event, notice, refreshAlerts = false) {
  if (event) {
    data.runs.unshift({ event, at: Date.now() });
    data.runs.length = Math.min(100, data.runs.length);
  }
  try {
    await save(data);
  } catch {
    throw Error(
      "Could not persist this change. Storage may be full. Keep this window open and free space.",
    );
  }
  close();
  render();
  if (refreshAlerts) await alerts(data);
  if (notice) toast(notice);
}
const sorted = () =>
  [...data.tasks].sort(
    (a, b) => Number(a.done) - Number(b.done) || a.at.localeCompare(b.at),
  );
const taskRow = (t) =>
  row(
    "edit:" + t.id,
    t.title,
    (t.done ? "Done · " : Date.parse(t.at) < Date.now() ? "Overdue · " : "") +
      t.kind +
      " · " +
      stamp(t.at),
    t.done ? "CheckCheck" : t.kind === "Note" ? "Notebook" : "Clock3",
  );
const sourceRow = (s) =>
  row(
    "source:" + sources.indexOf(sources.find((v) => v.url === s.url)),
    s.title,
    s.reasons?.length
      ? "Review · " + s.reasons.join(", ")
      : new URL(s.url).hostname,
    "Globe2",
  );
const caseRow = (c) => row("case:" + c.id, c.title, c.stage, "ClipboardList");
const ask = () =>
  `<form id="ask" class="ask">${btn("add", "", "Plus", "circle", "Quick actions")}<input autocomplete="off" aria-label="Ask Equora" placeholder="Ask Equora anything…" name="q" maxlength="300"><button class="circle action" aria-label="Send or speak">${icon("AudioLines")}</button></form>`;
function home() {
  let open = sorted().filter((x) => !x.done),
    matches = match(data).filter((s) => s.reasons.length);
  return `<div class="split"><div><div class="hero"><button class="orb" data-a="voice" aria-label="Talk to Equora"><canvas></canvas></button><div class="eyebrow">Equora &nbsp; / &nbsp; ${data.offline ? "On device" : "Links enabled"}</div><h1>${lang()[7]}</h1></div>${ask()}
 <div class="grid quick">${tile("find", lang()[8], "Compass") + tile("new", lang()[9], "Bell", "blue") + tile("scan", lang()[10], "ScanLine", "purple")}</div></div>
 <div>${section("Your next steps", "cases", "Applications")}
 <div class="card feature"><h2>${matches.length ? matches.length + " possible matches" : "Find support for you"}</h2><p>${matches.length ? "Review your circumstances against official guidance." : "Check benefits, discounts and grants in " + regions[data.region] + "."}</p>${btn(matches.length ? "find" : "profile", matches.length ? "Review matches" : "Check my profile", "ArrowRight")}</div>
 ${data.cases.slice(0, 2).map(caseRow).join("")}
 ${section("Coming up", "plan", "View plan") + card(open.length ? open.slice(0, 3).map(taskRow).join("") : row("new", "Set your first reminder", "Renewals, appointments and routines", "CalendarPlus"))}
 <div class="center">${btn(persistent() ? "lock" : "setup", persistent() ? "Lock workspace" : "Temporary session · Enable local saving", "LockKeyhole", "small")}</div></div></div>`;
}
function render() {
  if (locked) return;
  theme();
  stop();
  $("header").innerHTML =
    btn("home", '<span class="mark"></span>Equora', "", "logo") +
    `<div class="row">${btn("profile", roles[data.roles[0]] + (data.roles.length > 1 ? " +" + (data.roles.length - 1) : "") + icon("ChevronDown"), "", "pill") + btn("settings", "", "Settings", "circle", "Settings")}</div>`;
  $("nav").innerHTML = nav
    .map(([a, t, k], i) => btn(a, lang()[i + 2], k, page === a ? "chosen" : ""))
    .join("");
  let body = "";
  if (page === "find")
    body =
      section("Explore support", "profile", "Edit profile") +
      `<p>${regions[data.region]} · ${data.roles.map((i) => roles[i]).join(" / ")}</p><p>Suggestions only. Check current rules with each provider.</p>${data.region <= 3 ? '<div class="chips">' + btn("public", "GOV.UK search", "Search") + btn("district", "Find my council", "MapPin") + "</div>" : ""}<input id="filter" type="search" aria-label="Filter services" placeholder="Search public services" value="${safe(filter)}"><div id="matches"></div>`;
  if (page === "plan")
    body =
      section("Your plan", "new", "＋ Add") +
      `<div class="chips">${periods.map((x) => btn("period:" + x, x, "", period === x ? "active" : "")).join("")}</div>` +
      card(
        sorted()
          .filter((t) => inPeriod(t.at))
          .map(taskRow)
          .join("") ||
          row(
            "new",
            "Nothing scheduled",
            "Add an appointment, goal or routine",
            "CalendarPlus",
          ),
      ) +
      btn("ics", "Export plan to calendar", "CalendarDays", "secondary");
  if (page === "vault")
    body =
      section("Local vault") +
      (persistent()
        ? `<p>Stored encrypted on this device. Files are never sent to a model. Use test documents only in this preview.</p><div class="grid quick">${tile("upload", "Upload", "FileText") + tile("scan", "Camera", "Camera", "blue") + tile("readqr", "Check QR", "QrCode", "purple")}</div>` +
          card(
            data.files
              .map((f) => row("file:" + f.id, f.name, stamp(f.at), "FileText"))
              .join("") ||
              "<p>No documents yet. Add a PDF or photograph up to 2 MB.</p>",
          )
        : card(
            "<p>Set a passphrase before adding documents. Your temporary session will become a saved workspace.</p>" +
              go("setup", "Enable local saving", "Shield"),
          ));
  if (page === "tools")
    body =
      section("Workspace") +
      `<div class="grid">${[
        ["cases", "Applications", "ClipboardList"],
        ["profile", "Circumstances", "UserRound"],
        ["plan", "Tracker", "Target"],
        ["brain", "Second brain", "Brain"],
        ["import", "Read deadlines", "CalendarPlus"],
        ["review", "Approvals", "CheckCheck"],
        ["clock", "World clock", "Clock3"],
        ["currency", "Currency", "Wallet"],
        ["stats", "Activity", "ChartColumn"],
        ["weather", "7-day weather", "Sun"],
        ["runs", "Run history", "History"],
        ["skills", "Skills library", "BookOpen"],
        ["settings", "Connections", "SlidersHorizontal"],
      ]
        .map(([a, t, k], i) => tile(a, t, k, ["", "blue", "purple"][i % 3]))
        .join("")}</div>` +
      section("Local status") +
      card(
        `<p>${persistent() ? "Encrypted workspace" : "Temporary session"} · ${native ? "Mobile" : "Browser"} · ${data.offline ? "External links blocked" : "Links require confirmation"}</p>`,
      );
  main.innerHTML = page === "home" ? home() : `<div class="page">${body}</div>`;
  if (page === "find") results();
  paint();
  orb($(".orb"));
}
function inPeriod(at) {
  let d = new Date(at),
    now = new Date(),
    i = periods.indexOf(period);
  if (!i) return true;
  if (i > 5)
    return (
      d.getFullYear() === now.getFullYear() &&
      Math.floor(d.getMonth() / 3) === i - 6
    );
  let end = new Date(now);
  if (i === 3) end.setMonth(end.getMonth() + 1);
  else if (i === 5) end.setFullYear(end.getFullYear() + 1);
  else end.setDate(end.getDate() + parseInt(period));
  return d >= now && d <= end;
}
function results() {
  let list = match(data).filter(
    (x) =>
      x.title.toLowerCase().includes(filter.toLowerCase()) ||
      x.tag.toLowerCase().includes(filter.toLowerCase()),
  );
  $("#matches").innerHTML = card(
    list.map(sourceRow).join("") ||
      "<p>No entries here. Change your search or profile region.</p>",
  );
  paint();
}
function profile() {
  modal(
    "Your circumstances",
    form(
      "profileForm",
      `<p>Select one or more roles. Details stay in this workspace.</p>${select("region", "Where are you based?", regions, regions[data.region])}${roles.map((x, i) => check("role", x, data.roles.includes(i), i)).join("")}${section("What applies to you?")}<p>Optional. These answers prioritise services, they do not establish eligibility.</p>${flags.map((x) => check("flag", x, data.flags.includes(x), x)).join("")}`,
      "Show matching services",
    ),
  );
}
function editor(t = {}, seed = "", kind = "Reminder") {
  let at = t.at || Date.now() + 3600000,
    clean = seed.replace(/^(please )?(remind me (to )?|schedule |book )/i, "");
  if (seed) {
    const d = new Date(),
      m = seed.match(/\bat (\d{1,2})(?::(\d\d))?\s*(am|pm)?\b/i);
    if (/tomorrow/i.test(seed)) d.setDate(d.getDate() + 1);
    if (m && +m[1] < 24 && +(m[2] || 0) < 60)
      d.setHours(
        m[3] ? (+m[1] % 12) + (/pm/i.test(m[3]) ? 12 : 0) : +m[1],
        +(m[2] || 0),
        0,
      );
    if (m || /tomorrow/i.test(seed)) at = +d;
    kind =
      categories.find((x) => seed.toLowerCase().includes(x.toLowerCase())) ||
      kind;
  }
  modal(
    t.id ? "Edit item" : "New plan item",
    form(
      "task",
      `<input type="hidden" name="id" value="${t.id || ""}">${field("title", "What needs doing?", t.title || clean, "text", 'required maxlength="180"') + select("kind", "Category", categories, t.kind || kind) + field("at", "Check date and local time", local(at), "datetime-local", "required") + select("repeat", "Repeat after completion", ["Once", "Daily", "Weekly", "Monthly", "Yearly"], t.repeat || "Once")}<label>Details<textarea name="details" rows="3" maxlength="3000">${safe(t.details)}</textarea></label><p>${data.notify && persistent() ? "Device alerts enabled." : "In-app reminders only."} Saving a plan does not book an appointment.</p>`,
      "Save item",
    ) +
      (t.id
        ? btn(
            "done:" + t.id,
            t.done
              ? "Reopen"
              : t.repeat === "Once"
                ? "Mark complete"
                : "Complete and advance",
            "Check",
            "secondary",
          ) + btn("remove:tasks:" + t.id, "Delete", "Trash2", "danger")
        : ""),
  );
}
function settings() {
  modal(
    "Settings",
    form(
      "prefs",
      select(
        "language",
        "Navigation language · forms stay English",
        copy.map((c) => c[1]),
        data.language,
      ) +
        select("mode", "Appearance", modes, data.mode) +
        field("color", "Accent", data.color || "#087369", "color") +
        field(
          "size",
          "Font scale (%)",
          data.size,
          "number",
          'min="85" max="180" required',
        ) +
        check("bold", "Bold text", data.bold) +
        check(
          "offline",
          "Block external sites, lookups and live rates",
          data.offline,
        ) +
        (native
          ? check("bio", "Device authentication on unlock", data.bio) +
            check("notify", "Local notifications · next 50 items", data.notify)
          : "<p>Browser mode uses in-app reminders. Biometrics and system alerts require the mobile app.</p>") +
        "<p>External sites have their own privacy policies. No accounts or document sharing are connected.</p>",
      "Apply settings",
    ) +
      btn(
        persistent() ? "lock" : "setup",
        persistent() ? "Lock now" : "Enable encrypted local saving",
        "LockKeyhole",
        "secondary",
      ),
  );
}
function setup() {
  modal(
    "Save on this device",
    form(
      "create",
      `<p>Use a unique passphrase with at least 12 characters. There is no recovery. Clearing app or browser storage removes your data. This development build is for sample data.</p>${field("pass", "Passphrase", "", "password", 'required minlength="12" autocomplete="new-password"') + field("again", "Repeat passphrase", "", "password", 'required autocomplete="new-password"')}`,
      "Encrypt workspace",
    ),
  );
}
const stages = [
  "Draft",
  "Ready for review",
  "Submitted by me",
  "Provider accepted",
  "Declined",
  "Closed by me",
];
function showCase(c) {
  const b = c.bill;
  modal(
    c.title,
    `<p>Local tracking only. You apply directly through the provider.</p>
 ${b ? card(`<h3>${b.same ? "Entered amounts agree" : "Mismatch · follow up"}</h3><p>${safe(b.currency)} ${money(b.monthly)} monthly difference · ${money(b.annual)} annualised. Based on your entries, no external verification.</p>`) : ""}
 ${form("track", `<input type="hidden" name="id" value="${c.id}">${select("stage", "Your reported status", stages, c.stage)}<label>Checklist and reference<textarea name="note" rows="5" maxlength="2000">${safe(c.note)}</textarea></label>`, "Save progress")}
 ${btn("source:" + c.n, "Provider details", "ExternalLink", "secondary") + btn("draft:" + c.id, "Draft an enquiry", "Pencil", "secondary") + btn("follow:" + c.id, "Add follow-up", "Bell", "secondary") + btn("bill:" + c.id, "Compare monthly bill", "Wallet", "secondary") + btn("remove:cases:" + c.id, "Delete case", "Trash2", "danger")}`,
  );
}
function showBill(c) {
  modal(
    "Compare monthly bill",
    form(
      "billCheck",
      `<p>Compare equivalent full months, including the same extras. These figures are self-reported.</p><label>Optional bill text<textarea name="snippet" placeholder="Total due £20.00"></textarea></label><small id="parse"></small><input type="hidden" name="id" value="${c.id}">${select("currency", "Currency", ["GBP", "EUR", "USD"], c.bill?.currency)}${["Previous price", "Offer", "First bill"].map((t, i) => field("n" + i, t, c.bill?.values[i] ?? "", "number", 'min="0" step=".01" required')).join("")}`,
      "Check amounts",
    ),
  );
}
async function askChief(q) {
  q = q.trim();
  if (!q) return action("voice");
  if (/approval/i.test(q)) return action("review");
  if (/read deadlines|import renewals/i.test(q)) return action("import");
  if (/weather/i.test(q)) return action("weather");
  if (/currency|exchange rate/i.test(q)) return action("currency");
  const a = intent(q);
  if (["larger", "smaller", "bold", "dark", "light"].includes(a)) {
    if (a === "bold") data.bold = !data.bold;
    else if (["dark", "light"].includes(a))
      data.mode = a === "dark" ? "Dark" : "Light";
    else
      data.size = Math.min(
        180,
        Math.max(85, +data.size + (a === "larger" ? 10 : -10)),
      );
    return commit("Appearance updated", "Display changed");
  }
  if (a === "new") return editor({}, q);
  if (a !== "search") return action(a);
  const words = q
    .toLowerCase()
    .split(/\W+/)
    .filter(
      (w) =>
        w.length > 2 &&
        ![
          "with",
          "the",
          "find",
          "can",
          "help",
          "what",
          "for",
          "need",
          "and",
          "how",
          "show",
          "does",
          "get",
          "are",
          "have",
          "available",
          "eligible",
          "support",
        ].includes(w),
    );
  const list = match(data).filter((s) =>
    words.some((w) =>
      (s.title + " " + s.tag + " " + s.hint)
        .toLowerCase()
        .includes(w.replace(/s$/, "")),
    ),
  );
  say = list.length
    ? "I found these services for " +
      regions[data.region] +
      ". Review each provider’s conditions."
    : "I can search services, plan a reminder or change your display. Try “broadband”, “remind me tomorrow at 9 am” or “larger text”.";
  modal(
    "Equora",
    `<div class="tag">${safe(q)}</div><p class="center">${say}</p>${list.slice(0, 6).map(sourceRow).join("")}${ask()}${btn("profile", "Adjust my profile", "UserRound", "secondary")}`,
  );
}
async function voice() {
  if (native) {
    modal(
      "Listening…",
      "<p>Offline English · speak a short command. Dismissing this window discards the result.</p>",
    );
    const view = dialog.firstElementChild;
    try {
      const { text } = await device.listen();
      if (dialog.open && dialog.firstElementChild === view) {
        close();
        await askChief(text);
      }
    } catch (e) {
      if (dialog.open) fail(e);
    }
    return;
  }

  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (
    !R ||
    !("processLocally" in R.prototype) ||
    !R.available ||
    (await R.available({ langs: ["en-GB"], processLocally: true }).catch(
      () => "unavailable",
    )) !== "available"
  )
    return modal(
      "On-device speech",
      "<p>Offline English speech recognition is unavailable in this browser. Use the text field or your keyboard’s offline dictation. No audio has been sent.</p>" +
        btn("focus", "Type a request", "Pencil", "secondary"),
    );
  const r = new R();
  r.lang = "en-GB";
  r.processLocally = true;
  modal(
    "Listening…",
    "<p>Say “remind me tomorrow at 9 am” or “find broadband”.</p>" +
      btn("close", "Cancel", "", "secondary"),
  );
  dialog.onclose = () => {
    r.abort();
    dialog.onclose = null;
  };
  r.onerror = () => {
    if (dialog.open) fail(Error("Could not hear you. Try typing."));
  };
  r.onresult = (e) => {
    if (dialog.open) {
      close();
      askChief(e.results[0][0].transcript).catch(fail);
    }
  };
  r.start();
}
async function pick(mode) {
  if (!persistent()) return setup();
  modal(
    mode === "readqr" ? "Check a QR code" : "Add a document",
    `<p>${mode === "readqr" ? "Select a photo of an Equora QR code to compare its fingerprint with local files." : "Sample JPEG, PNG or PDF. Maximum 2 MB per file, 2.8 MB total."}</p><label>Choose file<input id="picker" type="file" accept="image/jpeg,image/png${mode === "upload" ? ",application/pdf" : ""}" ${mode === "scan" ? 'capture="environment"' : ""}></label>`,
  );
  $("#picker").onchange = async (e) => {
    try {
      const f = e.target.files[0];
      if (!f) return;
      if (
        f.size > (mode === "readqr" ? 8000000 : 2000000) ||
        !["image/jpeg", "image/png", "application/pdf"].includes(f.type)
      )
        throw Error("Unsupported file or too large");
      if (mode === "readqr") {
        const image = await createImageBitmap(f),
          canvas = document.createElement("canvas"),
          scale = Math.min(1, 1300 / Math.max(image.width, image.height));
        canvas.width = image.width * scale;
        canvas.height = image.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        image.close();
        const result = jsQR(
          ctx.getImageData(0, 0, canvas.width, canvas.height).data,
          canvas.width,
          canvas.height,
        );
        const found = data.files.find(
          (x) => "equora:v1:" + x.hash === result?.data,
        );
        return modal(
          "QR result",
          found
            ? "<p>Fingerprint matches " +
                safe(found.name) +
                ". This does not prove who issued it.</p>"
            : "<p>No matching local fingerprint. No link was opened.</p>",
        );
      }
      if (data.files.reduce((s, x) => s + x.size, 0) + f.size > 2800000)
        throw Error("Vault file limit reached");
      let bytes = await f.arrayBuffer(),
        hash = to64(await crypto.subtle.digest("SHA-256", bytes));
      if (data.files.some((x) => x.hash === hash))
        throw Error("This document is already saved");
      const item = {
        id: id(),
        name: f.name,
        at: Date.now(),
        hash,
        size: f.size,
        type: f.type,
        body: to64(bytes),
      };
      page = "vault";
      data.files.push(item);
      try {
        await commit("Document stored", "Saved to vault");
      } catch (err) {
        data.files.pop();
        throw err;
      }
    } catch (err) {
      fail(err);
    }
  };
}
async function output(name, base64, type) {
  if (native) {
    const { Filesystem, Directory } = await import("@capacitor/filesystem"),
      { Share } = await import("@capacitor/share");
    const path = id() + "-" + name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const { uri } = await Filesystem.writeFile({
      path,
      directory: Directory.Cache,
      data: base64,
    });
    try {
      await Share.share({ files: [uri] });
    } finally {
      await Filesystem.deleteFile({ path, directory: Directory.Cache });
    }
  } else {
    const a = document.createElement("a");
    a.download = name;
    a.href = "data:" + type + ";base64," + base64;
    a.click();
  }
}
function calendar() {
  let dt = (d) =>
    new Date(d).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  let items = sorted().filter((t) => !t.done && inPeriod(t.at));
  if (!items.length) throw Error("No open items in this range");
  let lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Equora//Plan//EN",
    ...items.flatMap((t) => [
      "BEGIN:VEVENT",
      "UID:" + t.id + "@equora.local",
      "DTSTAMP:" + dt(Date.now()),
      "DTSTART:" + dt(t.at),
      "SUMMARY:" + t.title.replace(/[\r\n]/g, " ").replace(/([\\,;])/g, "\\$1"),
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
    "",
  ];
  return output(
    "Equora.ics",
    to64(new TextEncoder().encode(lines.join("\r\n"))),
    "text/calendar",
  );
}
function clocks() {
  if ($("#times"))
    $("#times").innerHTML = [
      "Europe/London",
      "Europe/Dublin",
      "Europe/Paris",
      "Africa/Accra",
      "America/New_York",
      "Asia/Dubai",
      "Asia/Kolkata",
      "Asia/Tokyo",
      "Australia/Sydney",
    ]
      .map(
        (z) =>
          `<div class="space card"><b>${z.split("/")[1].replace("_", " ")}</b>${new Date().toLocaleString("en-GB", { timeZone: z, weekday: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" })}</div>`,
      )
      .join("");
}
const currency = [
  "GBP",
  "USD",
  "EUR",
  "CHF",
  "AUD",
  "JPY",
  "INR",
  "CAD",
  "NZD",
];
async function action(code) {
  let [a, x, y] = code.split(":"),
    t = data.tasks.find((t) => t.id === x),
    f = data.files.find((f) => f.id === x),
    c = data.cases.find((c) => c.id === x),
    s = sources[Number(x)];
  if (locked) return;
  if (nav.some((n) => n[0] === a)) {
    page = a;
    close();
    filter = "";
    render();
    window.scrollTo(0, 0);
    return;
  }
  switch (a) {
    case "close":
      return close();
    case "focus":
      close();
      return $("#ask input")?.focus();
    case "lock":
      await save(data);
      return location.reload();
    case "settings":
      return settings();
    case "setup":
      return setup();
    case "profile":
      return profile();
    case "voice":
      return voice();
    case "add":
      return modal(
        "Quick actions",
        row("new", "Plan an item", "Schedule a reminder", "CalendarPlus") +
          row("upload", "Add evidence", "Save a photo or PDF", "FileText") +
          row(
            "cases",
            "Review cases",
            "Update your progress",
            "ClipboardList",
          ) +
          row("skills", "What can I ask?", "See local skills", "CircleHelp"),
      );
    case "new":
      return editor();
    case "edit":
      return editor(t);
    case "draft": {
      const message =
        "Hello, I would like to check whether I qualify for " +
        c.title +
        ". Please confirm the current criteria, required documents, application method and any renewal date. Thank you.";
      return modal(
        "Review enquiry",
        form(
          "noteOCR",
          '<p>Edit and save as a note. Nothing will be sent.</p><label>Draft<textarea rows="7" name="words">' +
            safe(message) +
            "</textarea></label>",
          "Prepare note",
        ),
      );
    }
    case "follow":
      return editor({}, "Follow up · " + c.title, "Application");
    case "period":
      period = x;
      return render();
    case "done":
      if (t.repeat === "Once") t.done = !t.done;
      else t.at = advance(t.at, t.repeat, t.anchor);
      return commit("Plan item updated", "Plan updated", true);
    case "remove":
      return modal(
        "Delete this record?",
        `<p>This removes the local copy. It cannot be undone.</p>${go("delete:" + x + ":" + y, "Delete permanently", "Trash2")}`,
      );
    case "delete":
      data[x] = data[x].filter((v) => v.id !== y);
      return commit("Record deleted", "Deleted", x === "tasks");
    case "ics":
      return modal(
        "Export calendar?",
        `<p>Creates an unencrypted calendar file with the titles and next dates of open items in this range. Your calendar may sync elsewhere.</p>${go("export", "Export .ics")}`,
      );
    case "export":
      close();
      return calendar();
    case "source": {
      const item = data.cases.find((v) => v.n === +x);
      return modal(
        s.title,
        `<span class="tag">${new URL(s.url).hostname}</span><p class="center">${s.hint || "Review the official source for current terms, coverage and deadlines."}</p><small>${safe(s.url)}</small>${go(item ? "case:" + item.id : "start:" + x, item ? "Review application" : "Track locally", "ClipboardList") + btn("visit:" + x, "Open source", "ExternalLink", "secondary")}`,
      );
    }
    case "visit":
      return modal(
        "External connection",
        data.offline
          ? "<p>Links are blocked in Settings. You can still track your progress offline.</p>" +
              go("settings", "Connection settings")
          : "<p>Visit " +
              safe(s.url) +
              "? No profile details or documents are attached.</p>" +
              go("open:" + x, "Continue to site"),
      );
    case "open":
      if (!data.offline) {
        if (native) await Browser.open({ url: s.url });
        else window.open(s.url, "_blank", "noopener,noreferrer");
        close();
      }
      return;
    case "start": {
      let v = {
        id: id(),
        n: +x,
        title: s.title,
        stage: "Draft",
        note:
          s.hint ||
          "Check requirements, gather evidence and record the provider response.",
      };
      data.cases.unshift(v);
      await commit("Tracking started");
      return showCase(v);
    }
    case "cases":
      return modal(
        "Applications",
        `<p>${data.cases.filter((c) => c.stage === "Ready for review").length} ready for review · No automatic submissions</p>${data.cases.map(caseRow).join("")}${go("find", "Explore services", "Compass")}`,
      );
    case "case":
      return showCase(c);
    case "bill":
      return showBill(c);
    case "upload":
    case "scan":
    case "readqr":
      return pick(a);
    case "file":
      return modal(
        f.name,
        `${f.type.startsWith("image/") ? `<img style="width:100%" alt="Saved document" src="data:${f.type};base64,${f.body}">` : ""}<small>${f.size} bytes · ${stamp(f.at)}</small>${(native && f.type.startsWith("image/") ? btn("ocr:" + x, "Read text locally", "ScanLine", "secondary") : "") + btn("qr:" + x, "Fingerprint QR", "QrCode", "secondary") + btn("download:" + x, "Export unencrypted copy", "Download", "secondary") + btn("remove:files:" + x, "Delete", "Trash2", "danger")}`,
      );
    case "ocr": {
      const result = await device.readText({ body: f.body });
      modal(
        "Read document",
        form(
          "noteOCR",
          '<p>Review the extracted text. Nothing is sent.</p><label>Text<textarea name="words" rows="9">' +
            safe(result.text) +
            "</textarea></label>",
          "Make a note",
        ),
      );
      return;
    }
    case "download":
      return output(f.name, f.body, f.type);
    case "qr":
      return modal(
        "File fingerprint",
        `<img class="qr" alt="Local document fingerprint QR" src="${await QR.toDataURL("equora:v1:" + f.hash, { width: 420 })}"><p>Contains only a file digest. Anyone with this code can compare copies. It cannot verify identity or authenticity.</p>`,
      );
    case "clock":
      modal("World clock", '<div id="times"></div>');
      return clocks();
    case "public":
    case "district": {
      const place = a === "district";
      return modal(
        place ? "Local authority lookup" : "Search GOV.UK",
        data.offline
          ? "<p>Network access is off. To use this lookup, turn off the external link block in Settings.</p>" +
              go("settings", "Settings")
          : form(
              place ? "lookup" : "gov",
              field(
                "query",
                place ? "UK postcode" : "Public topic",
                "",
                "text",
                'required maxlength="90"',
              ) +
                "<p>" +
                (place
                  ? "Sends only the entered postcode to postcodes.io. Local authority areas can have more than one council."
                  : "Sends only your search terms to GOV.UK. Do not enter personal details.") +
                '</p><div id="lookupResults"></div>',
              "Search online",
            ),
      );
    }
    case "external": {
      const link = remoteResults[+x]?.url;
      if (
        data.offline ||
        !link ||
        new URL(link).origin !== "https://www.gov.uk"
      )
        return;
      if (native) await Browser.open({ url: link });
      else window.open(link, "_blank", "noopener,noreferrer");
      return;
    }
    case "weather":
      return modal(
        "Seven-day forecast",
        data.offline
          ? "<p>External requests are blocked. Enable connections to check the weather.</p>" +
              go("settings", "Settings")
          : form(
              "weatherForm",
              field("city", "Town or city", "", "text", "required") +
                '<p>City and matched coordinates go to Open-Meteo. No device location is read.</p><div id="weatherResult"></div>',
              "Get forecast",
            ),
      );
    case "currency":
      return modal(
        "Currency calculator",
        form(
          "convert",
          field(
            "amount",
            "Amount",
            100,
            "number",
            'step=".01" min="0" required',
          ) +
            select("from", "From", currency, "GBP") +
            select("to", "To", currency, "EUR") +
            field(
              "rate",
              "Manual rate or enable online rates",
              "",
              "number",
              'step="any" min="0.0000001"',
            ) +
            '<p>Without a manual rate the currency pair is sent to api.frankfurter.app. Reference rates only.</p><div id="answer" role="status"></div>',
          "Convert",
        ),
      );
    case "import":
      return modal(
        "Find deadlines",
        form(
          "mine",
          '<p>Paste notices or dates, one per line. Use YYYY-MM-DD or DD/MM/YYYY. Times default to 09:00 local. Only proposals are saved.</p><label>Notice text<textarea name="words" maxlength="30000" placeholder="Gym renews 2027-03-20" rows="6" required></textarea></label>',
          "Prepare for approval",
        ),
      );
    case "review":
      return modal(
        "Approvals",
        "<p>Approve to add a plan item only. No external actions.</p>" +
          ((data.pending || [])
            .map((t) =>
              card(
                "<h3>" +
                  safe(t.title) +
                  "</h3><p>" +
                  stamp(t.at) +
                  (Date.parse(t.at) < Date.now() ? " · Past date" : "") +
                  "</p>" +
                  btn("accept:" + t.id, "Add to plan", "Check", "secondary") +
                  btn("reject:" + t.id, "Dismiss", "X", "danger"),
              ),
            )
            .join("") || '<p class="center">No pending dates</p>') +
          data.cases
            .filter((c) => c.stage === "Ready for review")
            .map(caseRow)
            .join("") +
          btn("import", "Read a notice", "FileText", "secondary"),
      );
    case "accept":
    case "reject": {
      let proposal = data.pending.find((w) => w.id === x);
      if (!proposal) return;
      if (a === "accept")
        data.tasks.push({
          ...proposal,
          anchor: new Date(proposal.at).getDate(),
          details: "Imported after review",
          done: false,
          repeat: "Once",
        });
      data.pending = data.pending.filter((w) => w.id !== x);
      await commit(
        a === "accept" ? "Date approved" : "Date dismissed",
        null,
        true,
      );
      return action("review");
    }
    case "stats":
      return modal(
        "Local activity",
        card(
          `<h2>${data.tasks.filter((t) => t.done).length} / ${data.tasks.length}</h2>Completed items`,
        ) +
          card(`<h2>${data.cases.length}</h2>Tracked applications`) +
          card(
            `<h2>${data.cases.filter((c) => c.bill?.same).length}</h2>Self-reported bill matches`,
          ) +
          row("runs", "Recent changes", "Up to 100 events", "History"),
      );
    case "runs":
      return modal(
        "Run history",
        data.runs
          .map((v) =>
            card("<h3>" + safe(v.event) + "</h3><p>" + stamp(v.at) + "</p>"),
          )
          .join("") || "<p>No changes yet.</p>",
      );
    case "brain":
      return modal(
        "Second brain",
        btn("note", "Add a note", "Pencil", "secondary") +
          data.tasks
            .filter((t) =>
              ["Note", "CRM", "Playbook", "Studio", "Project"].includes(t.kind),
            )
            .map(taskRow)
            .join(""),
      );
    case "note":
      return editor({}, "", "Note");
    case "skills":
      return modal(
        "Local skills",
        "<p>The chief uses English command rules on this device. Select an example or type a request.</p>" +
          [
            "Find broadband support",
            "Remind me tomorrow at 9 am",
            "Show my calendar",
            "Open my vault",
            "Show application status",
            "Larger text",
            "Bold text",
            "Dark mode",
            "World clock",
          ]
            .map((z) =>
              row("example:" + z, z, "Try this instruction", "AudioLines"),
            )
            .join(""),
      );
    case "example":
      close();
      return askChief(x);
  }
}
async function handle(formEl) {
  const v = new FormData(formEl),
    o = Object.fromEntries(v);
  switch (formEl.getAttribute("id")) {
    case "login":
      try {
        data = await unlock(o.pass);
      } catch {
        throw Error(
          "Unable to unlock. Check your passphrase and device authentication.",
        );
      }
      locked = false;
      lastActive = Date.now();
      return render();
    case "create":
      if (o.pass !== o.again) throw Error("Passphrases must match");
      await enable(o.pass, data);
      return commit("Local saving enabled", "Encrypted locally");
    case "ask":
      return askChief(o.q);
    case "profileForm": {
      const r = v.getAll("role").map(Number);
      if (!r.length) throw Error("Choose at least one role");
      data.region = regions.indexOf(o.region);
      data.roles = r;
      data.flags = v.getAll("flag");
      page = "find";
      filter = "";
      return commit("Profile updated", "Services refreshed");
    }
    case "noteOCR":
      return editor(
        { title: "Review note", details: o.words.slice(0, 3000) },
        "",
        "Note",
      );
    case "task": {
      if (!o.title.trim()) throw Error("Add a title");
      const at = new Date(o.at),
        item = {
          ...o,
          id: o.id || id(),
          at: at.toISOString(),
          anchor: at.getDate(),
          done: false,
        };
      let i = data.tasks.findIndex((t) => t.id === item.id);
      if (i === -1) data.tasks.push(item);
      else data.tasks[i] = item;
      period = "All";
      page = "plan";
      return commit(
        "Plan item saved",
        persistent() ? "Saved" : "Temporary item · Enable saving in Settings",
        true,
      );
    }
    case "prefs":
      if ((o.bio || o.notify) && !persistent())
        throw Error("Enable local saving before device options");
      if (o.bio && !data.bio) await biometric();
      Object.assign(data, {
        language: o.language,
        mode: o.mode,
        color: o.color,
        size: +o.size,
        offline: !!o.offline,
        bold: !!o.bold,
        notify: !!o.notify,
        bio: !!o.bio,
      });
      await commit("Preferences updated", "Settings applied");
      if (native) await alerts(data, true);
      return;
    case "track":
      Object.assign(
        data.cases.find((c) => c.id === o.id),
        { stage: o.stage, note: o.note },
      );
      return commit("Case updated", "Local status saved");
    case "billCheck": {
      let c = data.cases.find((c) => c.id === o.id),
        values = [o.n0, o.n1, o.n2];
      c.bill = { ...compare(...values), values, currency: o.currency };
      await commit("Bill compared");
      return showCase(c);
    }
    case "mine": {
      data.pending ??= [];
      const items = deadlines(o.words);
      if (!items.length)
        throw Error("No labelled date found. Try ‘Renewal 2027-05-22’.");
      for (const line of items)
        if (
          ![...data.pending, ...data.tasks].some(
            (t) => t.at === line.at && t.title === line.title,
          )
        )
          data.pending.push({ ...line, id: id() });
      await commit("Notice dates reviewed");
      return action("review");
    }
    case "gov":
    case "lookup": {
      if (data.offline) return;
      const localArea = formEl.getAttribute("id") === "lookup";
      const result = await publicSearch(o.query, localArea);
      const panel = $("#lookupResults");
      if (!panel) return;
      if (localArea) {
        panel.innerHTML =
          card(
            "<h3>" +
              safe(result.district) +
              "</h3>" +
              [result.county, result.ward, result.seat]
                .filter(Boolean)
                .map((v) => "<p>" + safe(v) + "</p>")
                .join("") +
              "<small>Source: Postcodes.io · contains OS and ONS data under the Open Government Licence.</small>",
          ) +
          btn(
            "source:" +
              sources.findIndex((s) => s.title === "Find a local council"),
            "Council directory",
            "Globe2",
            "secondary",
          );
      } else {
        remoteResults = result;
        panel.innerHTML =
          result
            .map((v, i) =>
              row(
                "external:" + i,
                v.title,
                v.details.slice(0, 120),
                "ExternalLink",
              ),
            )
            .join("") || "<p>No results</p>";
      }
      paint();
      return;
    }
    case "weatherForm": {
      if (data.offline) return;
      const weather = await forecast(o.city);
      if ($("#weatherResult"))
        $("#weatherResult").innerHTML =
          "<h3>" +
          safe(weather.name) +
          "</h3>" +
          weather.days
            .map(([date, min, max, rain]) =>
              card(
                safe(date) +
                  " · " +
                  safe(min) +
                  "–" +
                  safe(max) +
                  " °C · " +
                  safe(rain) +
                  "% rain",
              ),
            )
            .join("") +
          "<small>Weather data by Open-Meteo.com</small>";
      return;
    }
    case "convert": {
      let rate = +o.rate,
        date = "Manual rate";
      if (!rate && o.from === o.to) rate = 1;
      if (!rate) {
        if (data.offline)
          throw Error("Enter a rate or enable connections in Settings");
        let r = await fetch(
          "https://api.frankfurter.app/latest?from=" + o.from + "&to=" + o.to,
          {
            credentials: "omit",
            referrerPolicy: "no-referrer",
            signal: AbortSignal.timeout(7000),
          },
        );
        if (!r.ok) throw Error("Rates unavailable");
        const j = await r.json();
        rate = j.rates[o.to];
        date = j.date;
      }
      if (!Number.isFinite(rate) || rate <= 0) throw Error("Invalid rate");
      $("#answer").textContent =
        (+o.amount * rate).toFixed(2) + " " + o.to + " · " + date;
      return;
    }
  }
}
async function run(fn) {
  if (busy) return;
  busy = true;
  try {
    if ($(".error")) $(".error").textContent = "";
    await fn();
  } catch (e) {
    fail(e);
  } finally {
    busy = false;
  }
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-a]");
  if (a) run(() => action(a.dataset.a));
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  run(() => handle(e.target));
});
document.addEventListener("input", (e) => {
  if (e.target.name === "snippet") {
    let r = billTotal(e.target.value),
      el = e.target.form.elements;
    el.n2.value = r?.value || "";
    if (r) el.currency.value = r.currency;
    $("#parse").textContent = r
      ? "One total found. Review it below."
      : "No unique labelled total. Enter it manually.";
  }
  if (e.target.id === "filter") {
    filter = e.target.value;
    results();
  }
  if (e.target.name === "q") {
    e.target.form.querySelector(".action").innerHTML = icon(
      e.target.value ? "ArrowUp" : "AudioLines",
    );
    paint();
  }
});
for (let name of ["pointerdown", "keydown", "input"])
  document.addEventListener(name, () => (lastActive = Date.now()));
setInterval(() => {
  if (!locked && persistent() && !busy && Date.now() - lastActive > 180000) {
    locked = true;
    location.reload();
  }
  clocks();
}, 1000);
const announced = new Set();
setInterval(() => {
  if (locked || document.hidden) return;
  const due = data.tasks.find(
    (t) =>
      !t.done && +new Date(t.at) <= Date.now() && !announced.has(t.id + t.at),
  );
  if (due) {
    announced.add(due.id + due.at);
    toast("A plan item is due. Check Plan.");
  }
}, 15000);
async function boot() {
  try {
    if (await read()) {
      main.innerHTML = `<div class="page">${section("Unlock Equora") + form("login", field("pass", "Local passphrase", "", "password", 'required autocomplete="current-password"'), "Unlock")}</div>`;
      return;
    }
    locked = false;
    render();
  } catch (e) {
    main.textContent =
      "Workspace unavailable. Storage access is required. " + e.message;
  }
}
boot();

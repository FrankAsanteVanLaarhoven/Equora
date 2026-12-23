import {refreshPublic,guidance,changelog,taxLogin} from "./hmrc-public.mjs";
import { refreshOns } from "./ons-public.mjs";
import { opportunities, opportunityGroups, officialOpportunity } from "./opportunities.js";
import {
  authorizationUrl,
  exchangeCode,
  getCompanyProfile,
  getIncomeTaxObligations,
  getVatLiabilities,
  getVatObligations,
  getVatReturn,
  mobileFraudHeaders,
  pkcePair,
  reconcileVatReturn,
  refreshAccessToken,
  submitVatReturn,
  validateVatReturn,
} from "./hmrc-api.mjs";
import { safetySignal } from "./safety.js";
import { companionFor, companionPets } from "./companions.js";
import { greeting } from "./welcome.js";
import { meetsAge, minimumAge, contactDetails, parseContact, regions as phoneRegions } from "./identity.js";
import { CapacitorHttp } from "@capacitor/core";
import {
  matchOffers,
  gymCosts,
  dayKey,
  atDay,
  moveMonth,
  shift,
  pence,
  occurrences,
  dueDates,
  totals,
  advice,
  financeDates,
  fuelReport,
  ranked,
  feeds,
  parseFeed,
  runs,
  directories,
  reminderWindow,
} from "./living.js";
import { Geolocation } from "@capacitor/geolocation";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Siren, EyeOff, Navigation, Share2, Wrench, FileWarning } from "lucide";
import {
  lines,
  supportSites,
  coordinates,
  box,
  crimeSummary,
  crimeURL,
  mapURL,
  modes as offers,
  states,
  listing,
  parseListing,
} from "./community.js";
import { registerPlugin, Capacitor } from "@capacitor/core";
import {
  sources as safetySources,
  debts,
  contacts,
  inspect,
  scripts,
  protectionIntent,
  phone,
  debtScript,
} from "./protection.js";
import {
  Scale,
  CarFront,
  Receipt,
  Languages,
  BadgeCheck,
  Fingerprint,
  HeartCrack,
  ScrollText,
  GraduationCap,
  Baby,
  Pill,
  School,
} from "lucide";
import {
  skills,
  chief,
  guides,
  listGuides,
  ukFor,
  dateAt,
  estimate,
  milestones,
  queueFor,
  cost,
  policyTypes,
  changes,
  senders,
  makeDraft,
  scoreChanges,
  packs,
} from "./life.js";
import { terms, languages, lookup, phrases } from "./words.js";
import { verifyPair } from "./evidence.js";
import { needsFactor, newFactor, rotate } from "./store.js";
import { glyphs, serviceIcons } from "./symbols.js";
import {
  topics,
  groups,
  headcount,
  placements,
  familyRoles,
  hourBands,
  relationships,
  statuses,
  caution,
  routes,
  topicFor,
} from "./household.js";
import { copy } from "./locale.js";
import { device, forecast, publicSearch } from "./extras.js";
import { deadlines, billTotal } from "./engine.js";
import "./style.css";
import "./family.css";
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
  PawPrint,
  RefreshCw,
  ChartNoAxesCombined,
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
  deviceAuthName,
  hasProfile,
  linkedProviders,
  needsAge,
  alerts,
  requestAlerts,
  native,
  persistent,
} from "./store.js";
import { Browser } from "@capacitor/browser";
import QR from "qrcode";
import jsQR from "jsqr";
import { orb, stop } from "./orb.js";
const icons = {
  Siren,
  EyeOff,
  Navigation,
  Share2,
  Wrench,
  FileWarning,
  ...glyphs,
  Scale,
  CarFront,
  Receipt,
  Languages,
  BadgeCheck,
  Fingerprint,
  HeartCrack,
  ScrollText,
  GraduationCap,
  Baby,
  Pill,
  School,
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
  PawPrint,
  RefreshCw,
  ChartNoAxesCombined,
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
    `<span class="bubble ${tone}" data-glyph="${k}">${icon(k)}</span>${safe(t)}`,
    "",
    "tile",
  );
const row = (a, t, d, k = "Folder") =>
  btn(
    a,
    `<span class="bubble" data-glyph="${k}">${icon(k)}</span><span class="grow">${safe(t)}<small>${safe(d)}</small></span>${icon("ChevronRight")}`,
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
const pageTitles = {
  home: "Today",
  find: "Explore support",
  plan: "Your plan",
  vault: "Local document vault",
  tools: "Tools and services",
  family: "UK family guide",
};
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
    hmrc: {},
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
  voiceActive = false,
  voiceRun = 0,
  voiceState = "off",
  voiceDetail = "Tap the Equora orb to start a private voice session.",
  voiceTranscript = "",
  browserRecognition = null,
  lastActive = Date.now(),
  busy = false;
const lang = () => copy.find((c) => c[1] === data.language) || copy[0];
const paint = () => createIcons({ icons });
function safeOrb(el) {
  try { orb(el); } catch { el?.classList.add("orb-fallback"); }
}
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
function voiceStatusMarkup() {
  const labels = {
    off: "Voice off",
    listening: "Listening",
    thinking: "Working on your command",
    speaking: "Equora is responding",
  };
  return `<div class="voice-presence" data-state="${voiceState}" role="status" aria-live="polite" aria-atomic="true"><span class="voice-light" aria-hidden="true"></span><span class="voice-copy"><strong>${labels[voiceState] || "Voice off"}</strong><small>${safe(voiceDetail)}${voiceTranscript ? " · Heard: “" + safe(voiceTranscript) + "”" : ""}</small></span>${voiceActive ? btn("voice", "Stop listening", "", "voice-stop") : ""}</div>`;
}
function setVoiceState(state, detail, transcript = voiceTranscript) {
  voiceState = state;
  voiceDetail = detail;
  voiceTranscript = transcript;
  for (const name of ["listening", "thinking", "speaking"])
    document.body.classList.toggle("voice-" + name, state === name);
  document.querySelectorAll(".voice-presence").forEach((element) => {
    const replacement = document.createElement("template");
    replacement.innerHTML = voiceStatusMarkup();
    element.replaceWith(replacement.content.firstElementChild);
  });
  document.querySelectorAll('button.orb[data-a="voice"]').forEach((button) => {
    button.setAttribute("aria-pressed", String(voiceActive));
    button.setAttribute(
      "aria-label",
      voiceActive ? "Stop listening to Equora" : "Start a private voice conversation with Equora",
    );
  });
}
function fail(e) {
  const s = e.message || "Unable to finish this action";
  if (dialog.open && $(".error")) $(".error").textContent = s;
  else toast(s);
}
dialog.addEventListener("close", () => window.speechSynthesis?.cancel());
function modal(title, body) {
  taxRequest?.abort();
  clearGeo();
  window.speechSynthesis?.cancel();
  dialog.innerHTML = `<div class="space"><h2>${safe(title)}</h2>${btn("close", "", "X", "circle", "Close")}</div>${voiceActive ? voiceStatusMarkup() : ""}${body}<div class="error" role="alert"></div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  paint();
}
function close() {
  taxRequest?.abort();
  clearGeo();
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
  [
    ...data.tasks,
    ...financeDates(entries(), today6(), shift(today6(), 90)).filter(
      (t) => !t.done,
    ),
  ].sort((a, b) => Number(a.done) - Number(b.done) || a.at.localeCompare(b.at));
const taskRow = (t) =>
  row(
    t.source ? "entry6:" + t.source : "edit:" + t.id,
    t.title,
    (t.done ? "Done · " : Date.parse(t.at) < Date.now() ? "Overdue · " : "") +
      t.kind +
      " · " +
      stamp(t.at) +
      [
        t.who,
        t.where,
        t.helper && "Help • " + t.helper,
        t.helpState !== "Not needed" && t.helpState,
      ]
        .filter(Boolean)
        .map((v) => " · " + v)
        .join(""),
    t.done ? "CheckCheck" : t.kind === "Note" ? "Notebook" : "Clock3",
  );
const sourceRow = (s) =>
  row(
    "source:" + sources.indexOf(sources.find((v) => v.url === s.url)),
    s.title,
    s.reasons?.length
      ? "Review · " + s.reasons.join(", ")
      : new URL(s.url).hostname,
    serviceIcons[sources.findIndex((v) => v.url === s.url)] || "BookOpen",
  );
const caseRow = (c) =>
  row(
    "case:" + c.id,
    c.title,
    c.verified
      ? "Verified month · " + c.verified.period
      : "Reported · " + c.stage,
    "ClipboardList",
  );
const ask = () =>
  `<form id="ask" class="ask">${btn("add", "", "Plus", "circle", "Quick actions")}<input autocomplete="off" aria-label="Ask Equora" placeholder="Ask Equora anything…" name="q" maxlength="300"><button class="circle action" aria-label="Send or speak">${icon("AudioLines")}</button></form>`;
const household = () => (data.household ??= { people: [], relation: 0 });
let familyTab = "My home";
function familyPage() {
  const h = household(),
    counts = headcount(h.people),
    r = data.region;
  const list = (keys, p) =>
    keys
      .map((k) => {
        const t = topics[k];
        return row("guide:" + k + ":" + (p?.id || ""), t.title, t.why, t.icon);
      })
      .join("");
  const intro = `<div class="space section">${btn("profile", regions[r], "MapPin", "pill")}</div>`;
  if (r > 3)
    return (
      intro +
      card(
        "<p>These guides cover England, Wales, Scotland and Northern Ireland. For other places, use the local directory.</p>" +
          go("find", "Explore support"),
      )
    );
  const tabs = `<div class="chips familytabs">${["My home", ...groups].map((t) => btn("familytab:" + t, t, "", familyTab === t ? "active" : "")).join("")}</div>`;
  const banner = `<div class="card familybanner"><div class="space"><span class="eyebrow">At home</span>${btn("familyedit", "Edit", "Pencil", "pill")}</div><h2>${counts.home} ${counts.home === 1 ? "person" : "people"} · ${counts.parents} ${counts.parents === 1 ? "parent" : "parents"}</h2><p>${counts.adults} aged 18+ · ${counts.children} under 18 · ${counts.outside} living elsewhere</p><small>${relationships[h.relation]} · Ages are entered by you. Update after a birthday.</small><div class="grid">${btn("person:adult", "Adult", "Plus", "secondary") + btn("person:child", "Child", "Plus", "secondary")}</div></div>`;
  if (familyTab !== "My home")
    return (
      intro +
      tabs +
      `<p>Choose a guide. You can use these without saving personal details.</p>` +
      card(
        list(
          Object.keys(topics).filter(
            (k) =>
              topics[k].group === familyTab &&
              topics[k].areas.includes(String(r)),
          ),
        ),
      )
    );
  const note = `<p>Use made-up details in this preview. We suggest what to check. The office decides who gets help.</p>`;
  const members = h.people
    .map(
      (
        p,
      ) => `<article class="card person"><div class="space"><div class="grow"><h2>${safe(p.label)} · ${p.age}</h2><p>${p.young ? placements[p.placement] : familyRoles[p.role]}${p.outside ? " · Lives elsewhere" : ""}</p></div>${btn("person:" + p.id, "", "Pencil", "circle", "Edit " + p.label)}</div>
 ${companionBadge(p.id)}${caution(p) ? `<div class="caution">Before claiming money, check which rules apply to this person. ${btn("guide:advice:" + p.id, "Find advice", "", "link")}</div>` : ""}
 ${p.young && p.age >= 16 && p.age < 20 ? `<small>${p.education ? "In education or training. Check the course." : "Check the leaving date."}</small>` : ""}
 ${list(routes(p, h, r), p) || "<p>Review the shared checklist below.</p>"}</article>`,
    )
    .join("");
  return (
    intro +
    tabs +
    note +
    banner +
    members +
    section("Shared checklist") +
    card(list(routes(null, h, r))) +
    row(
      "review",
      "Check dates in a letter",
      "Approve reminders before adding them.",
      "CalendarPlus",
    ) +
    row(
      "cases",
      "Your applications",
      "Review drafts and reported progress.",
      "ClipboardList",
    )
  );
}
function companionBadge(profileId) {
  const pet = companionFor(data.companions, profileId);
  return pet
    ? `<div class="companion-badge" aria-label="Companion ${safe(pet.name)}"><span aria-hidden="true">${pet.emoji}</span><span>${safe(pet.name)}</span></div>`
    : "";
}
function companionSettings() {
  const people = household().people;
  data.companions ??= {};
  const options = companionPets.map((pet) => pet.name);
  const profile = (id, label) => {
    const current = companionFor(data.companions, id);
    const selected = current?.name || "Do not show pet";
    return `<article class="companion-choice"><div class="companion-preview" aria-live="polite"><span class="companion-emoji" aria-hidden="true">${current?.emoji || ""}</span><span><strong class="companion-name">${safe(selected)}</strong><small class="companion-description">${safe(companionPets.find((pet) => pet.name === selected)?.description || "")}</small></span></div>${select("companion_" + safe(id), label, options, selected)}</article>`;
  };
  modal(
    "Companion pets",
    `<p>Choose separately for this workspace profile and every household profile. ${persistent() ? "Choices are saved in the encrypted local workspace." : "This is a temporary session; enable encrypted saving to keep choices after you leave."}</p><form id="companionForm">${profile("self", "This profile")}${people.map((person) => profile(person.id, person.label)).join("") || "<p>Add a household profile to set a separate companion for that person.</p>"}<p class="companion-note">The companion is decorative. It does not read messages, monitor activity or make decisions.</p><button class="primary" type="submit">Save companion choices</button></form>`,
  );
}
function familyEdit() {
  let h = household();
  modal(
    "At home",
    form(
      "famform",
      select(
        "relation",
        "Relationship",
        relationships,
        relationships[h.relation],
      ) +
        check("pregnant", "Expecting a baby", h.pregnant) +
        check("low", "We need help with living costs", h.low) +
        check("adopt", "We are planning to adopt", h.adopt) +
        check("foster", "We are thinking about fostering", h.foster) +
        check("wind", "Check the Windrush schemes", h.wind) +
        "<small>Count each person once. A benefit office may count your family differently.</small>",
      "Update my guide",
    ),
  );
}
function personEdit(x) {
  const h = household(),
    p = h.people.find((v) => v.id === x) || { young: x === "child" },
    young = p.young;
  const name =
    p.label ||
    (young ? "Child " : "Adult ") +
      (1 + h.people.filter((v) => v.young === young).length);
  modal(
    p.id
      ? "Edit person"
      : young
        ? "Add a child or young person"
        : "Add an adult",
    form(
      "personform",
      `<input type="hidden" name="id" value="${p.id || ""}"><input type="hidden" name="young" value="${young ? 1 : 0}"><p>Use a nickname. Do not enter identity numbers. Keep each person’s answers separate.</p>` +
        field("label", "Nickname", name, "text", 'maxlength="35" required') +
        field(
          "age",
          "Age in years",
          p.age ?? "",
          "number",
          'min="' +
            (young ? 0 : 18) +
            '" max="' +
            (young ? 19 : 120) +
            '" required step="1"',
        ) +
        (young
          ? select(
              "placement",
              "Care arrangement",
              placements,
              placements[p.placement],
            ) + check("education", "In education or training", p.education)
          : select("role", "Who is this?", familyRoles, familyRoles[p.role]) +
            check("pension", "Reached State Pension age", p.pension)) +
        check("parent", "Parent or guardian of a child here", p.parent) +
        check("outside", "Lives somewhere else", p.outside) +
        check(
          "needs",
          "Needs extra daily help or help moving around",
          p.needs,
        ) +
        select(
          "hours",
          "Hours this person cares for someone each week",
          hourBands,
          hourBands[p.hours],
        ) +
        select("status", "UK status · optional", statuses, statuses[p.status]) +
        "<small>If you are unsure, choose the first option. No document is needed.</small>",
      "Save and check",
    ) + (p.id ? btn("forget:" + x, "Remove person", "Trash2", "danger") : ""),
  );
}
function guide(k, who) {
  const t = topics[k],
    p = household().people.find((x) => x.id === who);
  if (!t || !t.areas.includes(String(data.region))) return;
  const key = k + ":" + (who || "");
  const existing = data.cases.find(
    (c) => c.guideKey === key && c.area === data.region,
  );
  modal(
    t.title,
    `<div class="tag">${icon(t.icon)}${safe(p?.label || t.group)} · ${regions[data.region]}</div><div class="card"><h3>What it means</h3><p>${safe(t.why)}</p><h3 style="margin-top:14px">What to do</h3><p>${safe(t.next)}</p></div>
 ${(caution(p || { status: 1 }) || (!p && household().people.some(caution))) && ["Family", "Care", "Home & money"].includes(t.group) ? '<p class="caution">Before applying, ask an adviser to check the person’s immigration conditions. No decision has been made.</p>' : ""}
 ${btn("speak:" + k, "Read aloud / stop", "Volume2", "secondary")}
 ${t.phone ? btn("call:" + k, t.phone, "Phone", "secondary") : ""}
 ${existing ? go("case:" + existing.id, "Open saved worksheet", "ClipboardList") : go("sheet:" + key, "Help with a form", "NotebookPen")}
 ${btn("script:" + k, "What can I say?", "MessageCircle", "secondary") + btn("gvisit:" + k, "Open official guide", "ExternalLink", "secondary") + btn("gremind:" + k, "Set a reminder", "CalendarPlus", "secondary")}
 <small>${safe(t.url)} · Reviewed 22 December 2026. Check the live page before acting.</small>`,
  );
}
function helpScript(k) {
  const t = topics[k];
  modal(
    "Words you can use",
    `<p>Read this aloud or change the message. Nothing is sent.</p><label>My message<textarea id="words" rows="8">${safe("Hello. I need help with " + t.title + ". Can you explain what I can do in simple words? What form should I use? What proof do you need? When must I reply? Please send me the next steps in writing.")}</textarea></label><div class="chips">${btn("phrase:language", "Add interpreter request") + btn("phrase:access", "Add accessible format") + btn("phrase:date", "Add deadline question")}</div>${btn("copywords", "Copy message", "Copy", "secondary")}${t.phone ? btn("call:" + k, t.phone, "Phone", "secondary") : ""}<small>Copying puts the text on your device clipboard. Do not include private numbers.</small>`,
  );
}
function worksheet(k, who) {
  const h = household(),
    p = h.people.find((x) => x.id === who),
    t = topics[k],
    counts = headcount(h.people);
  const personal = p
    ? `${p.label} · age ${p.age} · ${p.young ? placements[p.placement] : familyRoles[p.role]}${p.outside ? " · lives elsewhere" : ""}`
    : "Household";
  const prefill = `${regions[data.region]} · ${personal}\nPeople recorded at home – ${counts.adults} adults and ${counts.children} under 18. Parents or guardians recorded at home – ${counts.parents}.\n${p?.young && p.age >= 16 ? "Education or training – " + (p.education ? "yes" : "check dates") + "\n" : ""}${p?.hours ? "Care hours each week – " + hourBands[p.hours] + "\n" : ""}${t.next}`;
  modal(
    "Prepare your answers",
    form(
      "prep",
      `<input type="hidden" name="topic" value="${k}"><input type="hidden" name="who" value="${who || ""}"><h3>${safe(t.title)}</h3><p>This is a private worksheet. Check each answer against the real form. Nothing is sent.</p><label>What applies to me<textarea name="summary" rows="6" maxlength="900">${safe(prefill)}</textarea></label>` +
        field("when", "When did things change?", "", "date") +
        field(
          "proof",
          "What proof can I show?",
          "",
          "text",
          'maxlength="280" placeholder="For example, a placement letter"',
        ) +
        field(
          "ask",
          "What do I need help with?",
          "",
          "text",
          'maxlength="280"',
        ) +
        field("due", "Reply by · use the date on your letter", "", "date") +
        check("notify", "Suggest a reminder for this date at 09:00", false),
      "Save for review",
    ),
  );
}

const Guard = registerPlugin("EquoraGuard");
const urgent = () =>
  btn("guard:home", "Scam or debt help", "ShieldCheck", "guardStart");
const safetyRow = (k, t, d = "", icon = "ShieldCheck") =>
  row("guard:" + k, t, d, icon);
const reference = (k) =>
  safetyRow(
    "link:" + k,
    safetySources[k][0],
    safetySources[k][1].split("/")[0],
    "ExternalLink",
  );
const number = (k) => safetyRow("dial:" + k, ...contacts[k], "Phone");
const debtLink = () => number("debt") + reference("help");
const routeBar = () =>
  ["ew", "sc", "ni"]
    .map((k) =>
      safetyRow(k, scripts[k][0], "Check enforcement powers", "Scale"),
    )
    .join("");
const scriptBox = (s) => `<div class="script">“${safe(s)}”</div>`;
function rescue(title, body, back = "home") {
  modal(
    title,
    `<div class="rescue"><div id="readRescue">${body}</div>${btn("guard:read", "Read aloud / stop", "Volume2", "secondary")}${back ? btn("guard:" + back, "Back to help", "ShieldCheck", "secondary") : ""}</div>`,
  );
}
function helpPanel(k, y) {
  if (k === "read") {
    const s = window.speechSynthesis;
    if (s?.speaking) return s.cancel();
    const voice = s
      ?.getVoices()
      .find((v) => v.localService && v.lang.startsWith("en"));
    if (!voice)
      throw Error("No local English voice. Use your device screen reader.");
    const u = new SpeechSynthesisUtterance($("#readRescue").innerText);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 0.85;
    s.speak(u);
    return;
  }
  if (k === "link") {
    if (locked || data.offline)
      throw Error(
        "Unlock and enable external links in Settings. Phone numbers still work offline.",
      );
    const url = "https://" + safetySources[y][1];
    if (native) return Browser.open({ url });
    return window.open(url, "_blank", "noopener,noreferrer");
  }
  if (k === "dial")
    return rescue(
      contacts[y][0],
      `<p>UK · ${contacts[y][1]}. Use a safe phone. Your number may be visible. Calls may appear in your history.</p>` +
        go("guard:ring:" + y, "Open phone app", "Phone"),
    );
  if (k === "ring") {
    location.href = "tel:" + contacts[y][1].replaceAll(" ", "");
    return;
  }
  const danger =
    "<strong>UK • If you are in immediate danger, call 999.</strong>";
  if (k === "home")
    return rescue(
      "Stay safe",
      danger +
        safetyRow(
          "call",
          "Someone is calling",
          "What to say and when to hang up",
          "PhoneCall",
        ) +
        safetyRow(
          "door",
          "Someone is at my door",
          "Collector or enforcement officer?",
          "House",
        ) +
        safetyRow(
          "loss",
          "I paid or shared details",
          "Contact your bank now",
          "Wallet",
        ) +
        safetyRow(
          "text",
          "Check a text or request",
          "Look for warning signs on this device",
          "Search",
        ) +
        safetyRow(
          "debts",
          "Help with a debt",
          "Find the right person and plan",
          "Scale",
        ) +
        safetyRow(
          "report",
          "Report a scam",
          "Phone, text and fraud reporting",
          "Phone",
        ) +
        safetyRow(
          "rules",
          "Call protection",
          locked ? "Unlock to manage numbers" : "Caller labels and phone protection",
          "ShieldCheck",
        ) +
        "<small>UK guidance. Equora cannot verify a caller or end an active call. Use your phone’s end-call button.</small>",
      null,
    );
  if (Object.hasOwn(scripts, k)) {
    const [t, quote, steps] = scripts[k];
    const extra =
      {
        door:
          routeBar() +
          safetyRow("complaint", "Pressure or repeated visits") +
          reference("agent"),
        call:
          safetyRow("loss", "I gave details or paid") +
          number("bank") +
          safetyRow("report", "Report the call") +
          safetyRow("debts", "Check a debt"),
        loss:
          number("bank") +
          safetyRow("report", "Report fraud") +
          reference("bank"),
      }[k] || reference(k) + debtLink();
    return rescue(
      t,
      (k === "door" ? danger : "") +
        scriptBox(quote) +
        "<ol>" +
        steps.map((s) => "<li>" + s + "</li>").join("") +
        "</ol>" +
        extra,
    );
  }
  if (k === "report")
    return rescue(
      "Report in the UK",
      danger +
        "<p>Lost money or shared details? Contact your bank first. Use the number on your card or 159 for participating banks.</p>" +
        number("bank") +
        "<h3>Suspicious call</h3><p>Text the word Call followed by the displayed number to 7726. It may be spoofed. If withheld, contact your network.</p><h3>Suspicious SMS</h3><p>Forward the original text to 7726 using Messages. Do not open links. Follow your network’s instructions. This is separate from a police report.</p>" +
        go("guard:sms", "Open Messages to 7726", "Phone") +
        "<p>Review before sending. Equora sends nothing.</p>" +
        number("report") +
        number("police") +
        reference("scam") +
        reference("fraud"),
    );
  if (k === "sms") {
    location.href = "sms:7726";
    return;
  }
  if (k === "text")
    return rescue(
      "Check a message",
      "<p>Describe what they want or paste a redacted text. Remove names, codes and account details. This check stays on this screen.</p>" +
        form(
          "scanRisk",
          '<label>Message or caller request<textarea name="message" rows="5" spellcheck="false" autocomplete="off" maxlength="3500" required></textarea></label>',
          "Check warning signs",
        ),
    );
  if (k === "complaint")
    return rescue(
      "Unwanted pressure",
      "<p>Keep dates, times, names, letters and what was said. Save call logs and messages. If you are threatened or in immediate danger, call 999.</p>" +
        scriptBox(
          "Please record this as a complaint. Repeated contact is causing distress. Please write to me instead and explain how you will investigate.",
        ) +
        "<p>Contact the firm through its official complaints process. Keep its reply. Check Ombudsman coverage and deadlines for regulated credit. Court and enforcement complaints have separate routes. Keep meeting deadlines.</p>" +
        reference("complaint") +
        reference("bailiff") +
        debtLink(),
    );
  if (k === "budget")
    return rescue(
      "Monthly budget",
      form(
        "guardBudget",
        [
          "Take-home money including benefits",
          "Essentials including housing, food and travel",
          "Other priority payments not counted above",
          "Reserve for irregular costs",
        ]
          .map((t, i) =>
            field(
              "b" + i,
              t + " (£)",
              "",
              "number",
              'min="0" step=".01" max="1000000" required',
            ),
          )
          .join(""),
        "Check balance",
      ) +
        '<div id="balance" role="status"></div><p>Use monthly totals. Figures disappear when you close. Ask a debt adviser before promising a payment.</p>' +
        debtLink(),
      "debts",
    );
  if (k === "debts")
    return rescue(
      "Debt help",
      "<p>Check court, eviction and disconnection dates first. Get free advice today if one is near. A complaint or a request for time does not stop a deadline.</p>" +
        safetyRow(
          "budget",
          "Check my monthly budget",
          "Before making an offer",
          "Wallet",
        ) +
        safetyRow("complaint", "Pressure or repeated calls") +
        debtLink() +
        debts
          .map(([t, d], i) => safetyRow("debt:" + i, t, d, "Scale"))
          .join("") +
        reference("bill"),
    );
  if (k === "debt") {
    const [title, who, what] = debts[y];
    return rescue(
      title,
      "<strong>1. Contact " +
        who +
        "</strong><p>Use a number from your own records or an official service.</p><strong>2. Check your options</strong><p>" +
        what +
        "</p><strong>3. What to say</strong>" +
        scriptBox(debtScript(+y)) +
        "<strong>4. Follow up</strong><p>Save the reply. Protect food, housing, heating and urgent bills before offering payments. Ask an adviser about repayment and formal options where you live. Check fees, assets and credit consequences first.</p>" +
        (locked
          ? "<p>Unlock to save a plan.</p>"
          : go("guard:plan:" + y, "Prepare follow-up", "CalendarDays")) +
        debtLink() +
        reference("pause") +
        reference("options") +
        reference("debtSc") +
        reference("debtNI"),
      "debts",
    );
  }
  if (locked) throw Error("Unlock your workspace to manage protection.");
  if (k === "plan") {
    editLife("rights");
    const fields = $("#lifeForm").elements;
    fields.title.value = debts[y][0] + " · debt review";
    fields.v0.value = debts[y][1];
    fields.note.value = debts[y][2] + "\n" + debtScript(+y);
    return;
  }
  if (k === "callers") return callerBook();
  if (k === "forget") return changeCaller(y, "");
  if (k === "rules") return showRules();
  if (k === "enable") return Guard.enable().then(() => showRules());
  if (k === "apply") {
    const [mode, n] = y.split("-");
    return updateRules(n, mode);
  }
}
function personalPhone() {
  return Capacitor.getPlatform() === "ios" && !Capacitor.isPluginAvailable("EquoraGuard");
}
function directoryEnabled() {
  return Capacitor.getPlatform() === "ios" && !personalPhone();
}
async function callerLabels() {
  if (!directoryEnabled()) return data.callerLabels || {};
  const { rules } = await Guard.status();
  return Object.fromEntries(Object.entries(rules)
    .filter(([, mode]) => mode.startsWith("label:"))
    .map(([n, mode]) => [n, mode.slice(6)]));
}
async function callerBook() {
  if (locked) return;
  const live = directoryEnabled();
  const labels = await callerLabels();
  const number = field("number", "International number", "", "tel",
    'required maxlength="48" autocomplete="off" placeholder="+44 20 7946 0123"');
  modal("Caller labels",
    '<p>Numbers can be spoofed. A label is only a match with your list.</p>' +
    (live ? '<p>Saving shares the name and number with the iOS Call Directory outside your vault. Enable Equora in Call Blocking & Identification to display labels on calls.</p>' :
      '<p>Manual lookup only. This build cannot show these labels on incoming calls.</p>') +
    form("lookupCaller", number, "Look up number") +
    '<p id="callerResult" role="status"></p>' +
    (live || persistent() ? form("saveCaller", number +
      field("label", "Caller name", "", "text", 'required maxlength="48" autocomplete="off"'),
      live ? "Save to iOS Call Directory" : "Save in encrypted workspace") :
      "<p>Enable encrypted saving in Settings to add names.</p>") +
    section("Saved labels") +
    (Object.entries(labels).map(([n, name]) =>
      safetyRow("forget:" + n, name, "+" + n + " · tap to remove", "Trash2")).join("") ||
      "<p>No saved callers.</p>") +
    btn("guard:rules", "Back to call protection", "", "secondary"));
}
async function changeCaller(n, label) {
  if (locked || !/^[1-9]\d{5,14}$/.test(n) || /[\p{Cc}\p{Cf}]/u.test(label) || label.length > 48)
    throw Error("Check the number and name.");
  if (directoryEnabled()) {
    await Guard.change({ number: n, mode: label ? "identify" : "forget", label });
  } else {
    if (!persistent()) throw Error("Enable encrypted saving first.");
    const callerLabels = { ...data.callerLabels };
    if (label) callerLabels[n] = label;
    else delete callerLabels[n];
    await save({ ...data, callerLabels });
    data.callerLabels = callerLabels;
  }
  return callerBook();
}
async function showRules() {
  const callers = go("guard:callers", "Caller labels", "Phone");
  if (personalPhone()) return rescue("Call protection", "<p>Look up saved numbers manually. Automatic caller ID, blocking and text filtering need separately signed extensions.</p>" + callers);
  const ios = Capacitor.getPlatform() === "ios";
  const state = native
    ? await Guard.status()
    : {
        status: "Browser preview • no incoming call access",
        rules: data.callRules || {},
      };
  const entries = Object.entries(state.rules).filter(([, mode]) => !mode.startsWith("label:"));
  rescue(
    "Call protection",
    callers + `<strong>${safe(state.status)}</strong><p>Only exact numbers you mark Block are requested for rejection. Spoofing and recycled numbers can cause missed calls. Never treat an unlisted caller as safe.</p>` +
      (native
        ? go(
            "guard:enable",
            ios
              ? "Open call directory settings"
              : "Request call screening role",
            "Phone",
          ) +
          "<p>" +
          (ios
            ? "Turn on Equora in Call Blocking & Identification. For unknown SMS and MMS, enable Equora separately in Messages filtering. Check Junk for missed texts. iMessage is excluded."
            : "Android 10+ screens eligible calls. Allow notifications for warnings. Android 11+ can warn on failed network verification. Contacts, hidden numbers and internet calls may bypass screening. Paste suspicious texts for review.") +
          "</p><p>Rules are saved outside the locked vault in app storage so the phone can use them while locked. Remove rules here to clear them. Check phone settings if changes fail.</p>"
        : "<p>Test a simulated call here. Real screening needs a supported mobile build.</p>") +
      form(
        "testNumber",
        field(
          "phone",
          "UK number",
          "",
          "tel",
          'required maxlength="25" autocomplete="off"',
        ),
        "Check number",
      ) +
      section("My numbers") +
      (entries
        .map(([n, mode]) =>
          safetyRow(
            "apply:remove-" + n,
            "+" + n,
            mode + " · tap to remove",
            "Trash2",
          ),
        )
        .join("") || "<p>No saved numbers.</p>") +
      btn("guard:rules", "Refresh status", "", "secondary"),
  );
}
async function checkNumber(n) {
  const state = native ? await Guard.status() : { rules: data.callRules || {} };
  rescue(
    "+" + n,
    "<strong>" +
      ({ block: "On your block list", warn: "On your warning list" }[
        state.rules[n]
      ] || "Unknown • no list match") +
      "</strong><p>Let unexpected calls go to voicemail. Verify through an independent number. The displayed number may belong to an innocent person.</p>" +
      go("guard:apply:warn-" + n, "Warn on this number", "ShieldCheck") +
      btn(
        "guard:apply:block-" + n,
        "Block this exact number",
        "Phone",
        "danger",
      ) +
      btn("guard:rules", "Return to list", "", "secondary"),
  );
}
async function updateRules(n, mode) {
  if (personalPhone()) return rescue("Call protection", "<p>This personal build cannot block calls or filter texts. You can still check suspicious messages manually. Automatic screening needs the separately signed extensions.</p>");
  if (phone("+" + n) !== n || !["warn", "block", "remove"].includes(mode))
    throw Error("Invalid rule");
  if (native) await Guard.change({ number: n, mode });
  else {
    data.callRules ??= {};
    if (mode === "remove") delete data.callRules[n];
    else data.callRules[n] = mode;
    await save(data);
  }
  return showRules();
}

const emergencyButtons = () =>
  `<div class="aidbar">${btn("aid:home", "Emergency help", "Siren", "guardStart") + urgent()}</div>`;
const callButton = (k) =>
  row("aid:dial:" + k, lines[k][1], lines[k][0], "Phone");
const aidLink = (k) =>
  row(
    "aid:site:" + k,
    supportSites[k][0],
    supportSites[k][1].split("/")[0],
    "ExternalLink",
  );
const quiet = () => btn("aid:hide", "Quick hide", "EyeOff", "quiet");
function aid(k, y) {
  if (k === "hide") {
    close();
    if ($("#ask input")) $("#ask input").value = "";
    const cover = document.createElement("div");
    cover.id = "curtain";
    cover.innerHTML = `<time>${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time>${btn("aid:resume", "Continue", "", "secondary")}</div>`;
    document.body.append(cover);
    $("#shell").inert = true;
    cover.querySelector("button").focus();
    return;
  }
  if (k === "resume") {
    $("#curtain")?.remove();
    $("#shell").inert = false;
    return;
  }
  if (k === "dial" && Object.hasOwn(lines, y)) {
    location.href = "tel:" + lines[y][0].replaceAll(" ", "");
    return;
  }
  if (k === "site") {
    if (locked || data.offline)
      throw Error("Links off. Unlock and enable connections if safe.");
    const trusted = { nhs:"www.nhs.uk/nhs-services/mental-health-services/where-to-get-urgent-help-for-mental-health/", shout:"giveusashout.org/", frank:"talktofrank.com/", jobcentre:"www.gov.uk/contact-jobcentre-plus", jobsearch:"www.gov.uk/find-a-job" };
    if (trusted[y]) return externalPlace("https://" + trusted[y]);
    return externalPlace("https://" + supportSites[y][1]);
  }
  if (k === "official") {
    if (locked || data.offline) throw Error("External connections are off.");
    const item = officialOpportunity(regions[data.region], Number(y));
    return externalPlace(item[3]);
  }
  if (k === "opportunities") return opportunityPanel();
  const call999 = go("aid:dial:emergency", "999 · Open phone", "Phone");
  const privacy =
    "<small>A call may appear in phone history. Quick hide covers this screen only. It does not erase activity or lock the app.</small>";
  const back = btn("aid:home", "Back to emergency help", "", "secondary");
  if (k === "wellbeing") return modal("Mental health support", quiet() +
    "<p>Equora cannot predict suicide or assess clinical risk. If you or someone else may be in immediate danger, call 999 or go to A&E now.</p>" +
    call999 + row("aid:dial:samaritans", "Call Samaritans 116 123", "Free listening support, any time", "Phone") +
    row("aid:site:nhs", "NHS urgent mental health help", "NHS 111 mental health option", "ExternalLink") +
    row("aid:site:shout", "Text SHOUT to 85258", "UK crisis text support", "MessageCircle") + privacy + back);
  if (k === "substances") return modal("Drug and alcohol support", quiet() +
    "<p>If someone is unconscious, having a seizure, struggling to breathe or may have overdosed, call 999 now. Do not leave them alone.</p>" + call999 +
    row("aid:site:frank", "Talk to FRANK", "Drug information and local support", "ExternalLink") +
    row("aid:site:nhs", "NHS alcohol support", "Treatment and local services", "ExternalLink") + privacy + back);
  if (k === "jobs") return modal("Jobcentre and work support", quiet() +
    row("aid:site:jobcentre", "Contact Jobcentre Plus", "Appointments, claims and local office", "ExternalLink") +
    row("aid:site:jobsearch", "Find a job", "Official GOV.UK service", "BriefcaseBusiness") +
    btn("aid:opportunities", "Courses, careers, housing and entitlements", "GraduationCap", "secondary") + privacy + back);
  if (k === "risk") return modal("Safety check", quiet() +
    "<p>This check looks for a few explicit urgent phrases. It cannot predict suicide, understand context reliably or replace a trained person.</p>" +
    form("safetyCheck", '<label>Text to check<textarea name="text" rows="5" maxlength="2000" required></textarea></label>', "Check wording") +
    "<p>Nothing is sent or saved unless you choose to make a local note.</p>" + back);
  if (k === "abuse")
    return modal(
      "Get help",
      quiet() +
        `<div class="rescue">${call999}<p>In immediate danger, call 999 now. Ask for police and give your location if you can.</p><p>On a mobile, if you cannot speak, listen and press <b>55 when prompted</b> to reach police. This does not send your location. On a landline, stay on the line and follow the operator. The 55 system is for mobiles.</p>${privacy}<p>You are not to blame. If this phone may be monitored, use a safer device. If safe, move towards an exit or a trusted person. Do not confront the person hurting you.</p><p>Use a safe phone to plan with an adviser. This page saves no report and sends no location.</p>${["england", "wales", "scotland", "ni", "men"].map(callButton).join("") + aidLink("abuse") + back}</div>`,
    );
  if (k === "medical")
    return modal(
      "Urgent medical help",
      call999 +
        "<p>Call 999 for a life-threatening emergency. For urgent help that cannot wait, use the service where you are now.</p>" +
        callButton("urgent") +
        "<p>In Northern Ireland, contact your GP or local GP out-of-hours service.</p>" +
        ["ni", "nhs", "wales", "scotland"].map(aidLink).join("") +
        back,
    );
  return modal(
    "UK emergency help",
    quiet() +
      `<div class="rescue">${call999}<p>Immediate danger, crime happening now or life-threatening illness? Call now. Do not wait for a map.</p>${row("aid:abuse", "I don’t feel safe", "Domestic abuse • silent 999 help", "ShieldCheck") + row("aid:medical", "Urgent medical help", "111 and Northern Ireland options", "Phone") + row("aid:wellbeing", "Mental health and suicide support", "Urgent and listening services", "HeartHandshake") + row("aid:substances", "Drug and alcohol support", "Confidential advice and treatment", "LifeBuoy") + row("aid:jobs", "Jobcentre and work support", "Benefits, appointments and job search", "BriefcaseBusiness") + callButton("police") + privacy}${locked ? "<p>Unlock to use location or save a record.</p>" : row("life:places", "Find my position", "Only if safe • no automatic sharing", "MapPin") + row("life:incident", "Report an incident", "Police and neighbourhood resources", "FileWarning")}</div>`,
  );
}
function opportunityPanel() {
  const region = regions[data.region];
  const items = opportunities[region];
  if (!items) return modal("UK services unavailable", "<p>These official services cover England, Wales, Scotland and Northern Ireland. Change your region in Circumstances to view the right public services.</p>" + btn("profile", "Change region", "MapPin", "secondary"));
  const body = opportunityGroups.map(([group, title]) => {
    const rows = items.map((item, index) => item[0] === group ? row("aid:official:" + index, item[1], item[2], "ExternalLink") : "").join("");
    return rows ? `<section><h3>${safe(title)}</h3>${rows}</section>` : "";
  }).join("");
  return modal("Courses, careers, housing and entitlements", "<p>Official starting points for " + safe(region) + ". Course funding and support depend on the course and your circumstances. Benefit calculators give estimates; only the relevant authority or provider can confirm an award or place.</p>" + body + "<p><small>Equora does not submit applications or determine eligibility. Check dates, costs, requirements and any requested payment details with the official provider before applying.</small></p>");
}
const embedKey = import.meta.env.VITE_MAPS_EMBED_KEY;
let geo = null;
function discardLayer(g) {
  g.map?.remove();
  g.map = g.dot = g.road = null;
  if ($("#layer")) $("#layer").replaceChildren();
}
function resetPoint(g) {
  discardLayer(g);
  g.point = null;
  $("#mapActions").hidden = true;
  $("#fix").textContent = "No position selected";
  $("#pointPreview").replaceChildren();
  $("#crimeOut")?.replaceChildren();
}

function clearGeo() {
  const old = geo;
  geo = null;
  if (old) {
    old.map?.remove();
    old.controller.abort();
    if (old.watch != null)
      Geolocation.clearWatch({ id: old.watch }).catch(() => {});
  }
}
dialog.addEventListener("close", () => {
  if (!dialog.open) clearGeo();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && geo) close();
});
function places() {
  modal(
    "Maps & location",
    quiet() +
      `<p>Use a safe device. Your OS may use network services to locate you. No location is saved in the workspace. Closing or leaving clears this view.</p>
 <div class="grid">${go("geo:once", "Find me", "MapPin") + btn("geo:follow", "Follow me", "Navigation", "secondary")}</div>
 <div id="fix" aria-live="polite">No position selected</div>
 <div id="mapActions" hidden>
 <div class="chips">${btn("geo:stop", "Stop updates") + btn("geo:preview", "Share a point", "Share2")}</div>
 <div id="pointPreview"></div>
 ${
   data.offline
     ? btn("settings", "Map layers off · Settings", "", "secondary")
     : `<p>Street map sends coordinates to OpenStreetMap. NASA receives the viewed area. While following, layers keep updating until you stop. Street View and navigation use Google Maps. Coverage varies.</p>
 <div class="chips">${btn("geo:road", "Street map") + btn("geo:sat", "NASA imagery") + btn("geo:satellite", "Satellite HD") + btn("geo:street", "Street View") + (embedKey ? btn("geo:embedded", "Street View here") : "")}</div><div id="layer"></div>`
 }
 </div>
 <details><summary>Enter coordinates manually</summary>${form("pin", field("lat", "Latitude", "", "number", 'required min="-90" max="90" step="any"') + field("lng", "Longitude", "", "number", 'required min="-180" max="180" step="any"'), "Set point")}</details>
 ${!data.offline ? form("directions", field("destination", "Address or destination", "", "text", 'required maxlength="150"') + select("travel", "Travel mode", ["walking", "driving", "transit", "bicycling"], "walking") + check("origin", "Include selected point as starting location", false), "Open Google Maps directions") : ""}
 ${ukFor(data.region) && data.region !== 2 && !data.offline ? section("Neighbourhood crime") + "<p>Send the selected point rounded to two decimals to data.police.uk. Monthly reports near that approximate point are historical and incomplete. They do not measure current danger.</p>" + btn("geo:crime", "Request area summary", "FileWarning", "secondary") + '<div id="crimeOut" role="status"></div>' : ""}
 `,
  );
  geo = { controller: new AbortController(), seq: 0 };
}
function drawFix(g, point, accuracy, when) {
  if (g !== geo) return;
  g.point = point;
  g.when = when;
  g.accuracy = accuracy;
  $("#fix").textContent =
    point.join(", ") +
    " · " +
    (when
      ? new Date(when).toLocaleTimeString() +
        " • " +
        (Number.isFinite(accuracy)
          ? "accuracy about " + Math.ceil(accuracy) + " m"
          : "accuracy unknown")
      : "manual point");
  $("#mapActions").hidden = false;
  $("#pointPreview").innerHTML = "";
  if ($("#crimeOut")) $("#crimeOut").innerHTML = "";
  if (g.map) g.map.panTo(point);
  if (g.dot) g.dot.setLatLng(point);
  if (g.road && Date.now() - g.last > 12000) {
    g.last = Date.now();
    g.road.src = box(point);
  }
}
function stopGeo(g) {
  g.seq++;
  if (g.watch != null) Geolocation.clearWatch({ id: g.watch }).catch(() => {});
  g.watch = null;
  if ($("#following")) $("#following").remove();
}
async function locate(g, follow) {
  stopGeo(g);
  resetPoint(g);
  const seq = g.seq;
  const live = () => geo === g && seq === g.seq;
  const notice = document.createElement("div");
  notice.id = "following";
  notice.innerHTML =
    "Finding position… " + btn("geo:stop", "Cancel", "", "secondary");
  $("#fix").before(notice);
  const options = { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 };
  function update(pos, error) {
    if (!live()) return;
    if (error || !pos) {
      stopGeo(g);
      fail(Error("No new fix. Check permission or enter a point manually."));
      return;
    }
    drawFix(
      g,
      coordinates(pos.coords.latitude, pos.coords.longitude),
      pos.coords.accuracy,
      pos.timestamp,
    );
    if (follow) notice.textContent = "Following while this screen is open";
    else notice.remove();
  }
  try {
    if (follow) {
      const id = await Geolocation.watchPosition(options, update);
      if (live()) g.watch = id;
      else await Geolocation.clearWatch({ id });
    } else update(await Geolocation.getCurrentPosition(options));
  } catch {
    update(null, true);
  }
}
async function externalPlace(url) {
  if (data.offline || locked) throw Error("External connections are off.");
  if (native) return Browser.open({ url });
  window.open(url, "_blank", "noopener,noreferrer");
}
async function handoff(text) {
  if (native) {
    const { Share } = await import("@capacitor/share");
    return Share.share({ text });
  }
  if (navigator.share) return navigator.share({ text });
  throw Error("Sharing unavailable. Select and copy the preview only if safe.");
}
async function mapAction(k) {
  const g = geo;
  if (!g) return;
  if (k === "stop") return stopGeo(g);
  if (["once", "follow"].includes(k)) {
    void locate(g, k === "follow");
    return;
  }
  if (!g.point) throw Error("Find or enter a point first.");
  const p = g.point;
  if (k === "preview") {
    stopGeo(g);
    const summary =
      (g.when
        ? "Location fix · " +
          new Date(g.when).toISOString() +
          (Number.isFinite(g.accuracy)
            ? " ±" + Math.ceil(g.accuracy) + " m"
            : "")
        : "Manually selected point") +
      "\n" +
      mapURL("point", p);
    $("#pointPreview").innerHTML =
      `<p>One-time point. Anyone with the link can keep or forward it. Check the recipient. Never send this to someone who may harm you.</p><textarea readonly rows="4" dir="ltr">${safe(summary)}</textarea>` +
      btn("geo:share", "Choose recipient", "Share2", "secondary");
    return;
  }
  if (k === "share") return handoff($("#pointPreview textarea").value);
  if (data.offline) return;
  if (k === "crime") {
    const out = $("#crimeOut");
    out.textContent = "Checking published data…";
    try {
      const res = await fetch(crimeURL(p), {
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: AbortSignal.any([
          g.controller.signal,
          AbortSignal.timeout(10000),
        ]),
      });
      if (!res.ok) throw Error();
      const { groups, month } = crimeSummary(await res.json());
      if (g === geo && p === g.point)
        out.innerHTML = groups.length
          ? section("Recorded • " + month) +
            groups
              .map(
                ([t, n]) =>
                  `<p>${safe(t.replaceAll("-", " "))} · <b>${n}</b></p>`,
              )
              .join("")
          : "No published rows. This does not imply no crime.";
    } catch {
      out.textContent =
        "Data unavailable for this area. Check local police services.";
    }
    return;
  }
  if (["street", "satellite"].includes(k)) return externalPlace(mapURL(k, p));
  if (Math.abs(p[0]) > 85) throw Error("Layer unavailable near the poles.");
  discardLayer(g);
  const el = $("#layer");
  if (k === "embedded" && embedKey) {
    stopGeo(g);
    el.innerHTML =
      '<iframe title="Google Street View" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    el.firstChild.src =
      "https://www.google.com/maps/embed/v1/streetview?" +
      new URLSearchParams({ key: embedKey, location: p.join(",") });
    return;
  }
  if (k === "road") {
    el.innerHTML =
      '<iframe referrerpolicy="no-referrer" title="OpenStreetMap view"></iframe><small>© OpenStreetMap contributors • optional follow refreshes the area every 12 seconds.</small>';
    g.road = el.querySelector("iframe");
    g.last = Date.now();
    g.road.src = box(p);
    return;
  }
  if (k === "sat") {
    const date = new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10);
    el.innerHTML = `<div id="earth"></div><small>NASA GIBS • MODIS Terra • ${date} • regional imagery, not live. Clouds and gaps are possible.</small>`;
    g.map = L.map("earth", {
      attributionControl: false,
      maxZoom: 9,
      minZoom: 2,
    }).setView(p, 8);
    L.tileLayer(
      "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/" +
        date +
        "/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg",
      { maxZoom: 9, noWrap: true, referrerPolicy: "no-referrer" },
    )
      .on("tileerror", () => {
        if (g === geo && $("#earth"))
          el.querySelector("small").textContent =
            "NASA GIBS • some imagery unavailable.";
      })
      .addTo(g.map);
    g.dot = L.circleMarker(p, {
      radius: 7,
      color: "#fff",
      fillColor: "#00796b",
      fillOpacity: 1,
    }).addTo(g.map);
  }
}
function localActions(x) {
  if (x === "incident")
    return (
      quiet() +
      row(
        "aid:home",
        "UK emergency help",
        "999 for immediate danger",
        "Siren",
      ) +
      (data.region === 2
        ? ""
        : row(
            "life:places",
            "Crime watch",
            "Check published reports for a selected area",
            "MapPin",
          ))
    );
  if (x === "exchange")
    return (
      `<input id="itemFilter" type="search" aria-label="Search local items" placeholder="Search items, area or status">` +
      row(
        "market:import",
        "Receive an item card",
        "Paste a card shared by someone you trust",
        "Gift",
      )
    );
  if (x === "away")
    return row(
      "local:trip",
      "Prepare a trip checklist",
      "Home, pets, post and check-ins",
      "Plane",
    );
  if (x === "trades")
    return (
      '<div class="chips">' +
      ["DIY", "Plumber", "Electrician", "Builder", "Rubbish collection"]
        .map((t, i) => btn("local:work:" + i, t))
        .join("") +
      "</div>"
    );
  return "";
}
const workTypes = [
  "DIY",
  "Plumber",
  "Electrician",
  "Builder",
  "Rubbish collection",
];
function prepLocal(x, y) {
  const trip = x === "trip";
  const title = trip ? "Away checklist" : workTypes[+y];
  editLife(trip ? "away" : "trades");
  const el = $("#lifeForm").elements;
  el.title.value = title;
  if (!trip) {
    el.v0.value = title;
    const note = document.createElement("p");
    note.textContent = [
      "Check local permissions first. Avoid hazardous repairs.",
      "For gas work, check the individual Gas Safe engineer.",
      "Check registration and ask what certificate you will get.",
      "Ask who handles planning and building control.",
      "Check the carrier on the regulator’s register before collection.",
    ][+y];
    el.prepend(note);
  }
  el.note.value = trip
    ? "Before leaving\n□ Arrange pet care and post\n□ Check travel documents, medicines and insurance\n□ Agree a safe check-in time with someone trusted\n□ Check doors, windows and appliances\n□ Confirm return arrangements"
    : "Ask for a written quote for " +
      title.toLowerCase() +
      ". Check labour, materials, VAT, insurance, qualifications, disposal, dates, warranty and payment stages. Compare at least two quotes. Keep the invoice.";
}

const today6 = () => dayKey(new Date());
let budgetMonth = today6().slice(0, 7),
  focusDay = today6(),
  feedGroup = "Groceries",
  feedSpan = 7,
  fetched = [];
const currency6 = () => packs[data.region].currency;
const fmt = (n) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: currency6(),
  }).format(n / 100);
const ledger = () => (data.living ??= []);
const entries = () => ledger().filter((r) => r.currency === currency6());
const moneyTabs = {
  cash: ["Monthly budget", "Wallet"],
  sub: ["Subscriptions", "CalendarDays"],
  offer: ["Deals & outings", "ShoppingBag"],
  fuel: ["Fuel log", "CarFront"],
  support: ["Support network", "UsersRound"],
  diary: ["Family calendar", "CalendarHeart"],
};
function livingGrid() {
  return (
    '<div class="grid">' +
    Object.entries(moneyTabs)
      .map(([k, [t, ic]], i) =>
        tile("living:" + k, t, ic, ["", "blue", "purple"][i % 3]),
      )
      .join("") +
    "</div>"
  );
}
function monthBar(month, k) {
  return `<div class="space month6">${btn("month6:" + k + ":-1", "‹", "", "circle", "Previous month")}<b>${atDay(month + "-01").toLocaleString("en-GB", { month: "long", year: "numeric" })}</b>${btn("month6:" + k + ":1", "›", "", "circle", "Next month")}</div>`;
}
function datesFor(lo, hi) {
  return [
    ...data.tasks.flatMap((t) => occurrences(t, lo, hi)),
    ...financeDates(entries(), lo, hi),
  ].sort((a, b) => a.at.localeCompare(b.at));
}
function diary6() {
  const month = focusDay.slice(0, 7),
    start = month + "-01",
    end = shift(moveMonth(month, 1) + "-01", -1);
  const all = datesFor(start, end);
  const days = Array.from({ length: +end.slice(-2) }, (_, i) =>
    shift(start, i),
  );
  const rows = all.filter((e) => local(e.at).slice(0, 10) === focusDay);
  const first = (atDay(start).getDay() + 6) % 7;
  const times = rows
    .map((t) => t.at)
    .filter((at, i, arr) => arr.indexOf(at) !== i);
  return (
    monthBar(month, "diary") +
    `<div class="diary6">${["M", "T", "W", "T", "F", "S", "S"].map((c) => "<b>" + c + "</b>").join("")}${"<span></span>".repeat(first)}${days
      .map((d, i) => {
        const count = all.filter((t) => local(t.at).startsWith(d)).length;
        return btn(
          "day6:" + d,
          i + 1 + (count ? "<i></i>" : ""),
          "",
          d === focusDay ? "marked6" : d === today6() ? "today6" : "",
          d + " · " + count + " activities",
        );
      })
      .join("")}</div>` +
    section(
      atDay(focusDay).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
      "day6:" + today6(),
      "Today",
    ) +
    (times.length
      ? "<p>Several entries start at the same time. Check who is available.</p>"
      : "") +
    (rows.map(taskRow).join("") || "<p>Nothing scheduled.</p>") +
    '<div class="chips">' +
    ["Birthday", "School run", "Activity", "Holiday", "Exercise", "Routine"]
      .map((k) => btn("routine6:" + k, k, "Plus"))
      .join("") +
    "</div><small>Tap an occurrence to edit its series. Reminders stay in Equora. Helpers are not contacted.</small>"
  );
}
function cashPanel() {
  const items = entries(),
    m = totals(items, budgetMonth);
  const pct = (n) =>
    Math.min(100, (100 * n) / Math.max(m.Income, m.Need + m.Want + m.Saved, 1));
  return (
    monthBar(budgetMonth, "cash") +
    card(
      `<small>Planned balance • ${currency6()}</small><h1 class="total6">${fmt(m.remaining)}</h1><div class="bars6"><b style="width:${pct(m.Need)}%"></b><b style="width:${pct(m.Want)}%"></b><b style="width:${pct(m.Saved)}%"></b></div>` +
        [
          ["Take-home income", m.Income],
          ["Needs", m.Need],
          ["Wants", m.Want],
          ["Savings set aside", m.Saved],
          ["Savings goal", m.Target],
        ]
          .map(
            ([k, v]) =>
              `<div class="space"><span>${k}</span><b>${fmt(v)}</b></div>`,
          )
          .join("") +
        `<p>Includes ${fmt(m.subscriptions)} subscriptions and ${fmt(m.fuel)} fuel. Do not record these twice.</p>`,
    ) +
    advice(m, items, fmt, budgetMonth)
      .map((s) => '<p class="tip6">' + safe(s) + "</p>")
      .join("") +
    '<div class="chips">' +
    ["Income", "Need", "Want", "Target", "Saved"]
      .map((k) => btn("add6:cash:" + k, k, "Plus"))
      .join("") +
    "</div>" +
    "<p>Targets do not reduce the balance. Saved means money you report setting aside. Check against your actual accounts.</p>"
  );
}
function fuelPanel() {
  return (
    fuelReport(entries())
      .map((g) => {
        const last = g.all.at(-1),
          a = g.segments.at(-1),
          prior = g.segments.at(-2);
        return card(
          `<h3>${safe(g.name)}</h3><p>${last.miles} miles · ${safe(last.date)} · ${fmt(last.amount / last.litres)}/L</p>` +
            (a
              ? `<b>${a.mpg.toFixed(1)} UK mpg · ${a.miles} miles · ${fmt(a.ppm)}/mile</b><p>Since the previous full tank • ${a.litres.toFixed(2)} L including partial fills.</p>`
              : "<p>Log two full tanks with every partial top-up between them to measure consumption.</p>") +
            (prior && a.mpg < prior.mpg * 0.9
              ? "<p>Efficiency fell over 10%. Compare routes, loads and tyre pressures against your vehicle handbook.</p>"
              : "") +
            `<small>A ${fmt(5)}/L lower price on this fill would save ${fmt(last.litres * 5)} before extra travel.</small>`,
        );
      })
      .join("") +
    "<p>Use one consistent vehicle name. Log all fills chronologically, including partial fills. Expenses flow into Needs automatically.</p>"
  );
}
function offerPanel() {
  const sets = ranked(entries(), today6(), feedGroup);
  return (
    '<div class="chips">' +
    Object.keys(feeds)
      .map((k) => btn("group6:" + k, k, "", k === feedGroup ? "active" : ""))
      .join("") +
    "</div>" +
    (ukFor(data.region)
      ? `<div class="chips">${btn("span6:1", "Last 24 h", "", feedSpan === 1 ? "active" : "") + btn("span6:7", "Last 7 days", "", feedSpan === 7 ? "active" : "")}</div><div id="fresh6" role="status"></div>` +
        row(
          "watch6",
          "Automatic deal watch",
          data.offerWatch
            ? "Edit saved search"
            : "Filter recent offers on this device",
          "Search",
        ) +
        row(
          "review6:Daily",
          "Daily deal check",
          "Add a daily calendar reminder",
          "Clock3",
        ) +
        row(
          "review6:Weekly",
          "Weekly deal check",
          "Add a weekly calendar reminder",
          "CalendarDays",
        ) +
        (["Gyms", "Children", "Days out"].includes(feedGroup)
          ? row(
              "run6",
              "Find a local parkrun",
              "Free outdoor activities and junior events",
              "Search",
            )
          : "") +
        (feedGroup === "Gyms"
          ? row(
              "gym6",
              "Membership or day pass?",
              "Compare joining fees and visits",
              "Wallet",
            )
          : "") +
        directories[feedGroup]
          .map(([t, u], i) =>
            row("link6:" + i, t, u.split("/")[0], "ExternalLink"),
          )
          .join("")
      : "<p>UK feeds only. Add local offers below.</p>") +
    section("Compare saved prices") +
    "<p>Use the same name and unit for comparable baskets, meals or visits. Totals include fees and travel. Check eligibility, expiry and minimum spend.</p>" +
    sets
      .map((list) =>
        card(
          "<h3>" +
            safe(list[0].title) +
            "</h3>" +
            list
              .map((r, i) =>
                row(
                  "entry6:" + r.id,
                  (i === 0 && list.length > 1 ? "Best unit price · " : "") +
                    r.where,
                  fmt(r.per) + " per " + r.unit + " · " + fmt(r.net) + " total",
                  "ShoppingBag",
                ),
              )
              .join("") +
            (list.length > 1
              ? "<p>Difference per " +
                safe(list[0].unit) +
                " • " +
                fmt(list.at(-1).per - list[0].per) +
                "</p>"
              : ""),
        ),
      )
      .join("")
  );
}
function show6(k) {
  const [title] = moneyTabs[k];
  if (k === "diary") return modal(title, diary6());
  const items = entries()
    .filter((r) => r.type === k)
    .sort((a, b) =>
      (b.time || b.date || "").localeCompare(a.time || a.date || ""),
    );
  const body =
    k === "cash"
      ? cashPanel()
      : k === "fuel"
        ? fuelPanel()
        : k === "sub"
          ? "<p>Charges continue in the forecast until you record a confirmed stop date. Check contract terms and cancellation fees. This app cannot cancel for you.</p>"
          : k === "offer"
            ? offerPanel()
            : "<p>Add helpers with their permission. Keep availability up to date. Existing events retain the name entered at the time.</p>";
  modal(
    title,
    body +
      (k === "cash"
        ? ""
        : go(
            "add6:" + k,
            {
              sub: "Add subscription",
              fuel: "Log top-up",
              support: "Add helper",
              offer: "Save a price",
            }[k],
            "Plus",
          )) +
      section("All records") +
      (items
        .map((r) => {
          const next =
            k === "sub"
              ? dueDates(
                  r,
                  today6(),
                  r.date > today6() ? r.date : shift(today6(), 370),
                )[0]
              : null;
          const desc =
            k === "sub"
              ? [
                  r.status,
                  fmt(r.amount),
                  r.freq,
                  next
                    ? "Next " + next + " · review " + shift(next, -r.lead)
                    : "Ends " + r.end,
                ]
              : k === "cash"
                ? [r.bucket, fmt(r.amount), r.freq, r.date]
                : k === "fuel"
                  ? [
                      stamp(r.time),
                      r.miles + " mi",
                      r.litres + " L",
                      fmt(r.amount),
                      r.full ? "Full" : "Partial",
                    ]
                  : k === "offer"
                    ? [
                        r.where,
                        r.group,
                        r.date < today6() ? "Expired" : "Until " + r.date,
                      ]
                    : [r.role, r.availability];
          return row("entry6:" + r.id, r.title, desc.join(" · "), "Pencil");
        })
        .join("") || "<p>No records yet.</p>") +
      btn("living:diary", "Family calendar", "CalendarDays", "secondary"),
  );
  if (k === "offer" && ukFor(data.region)) void refresh6();
}
const amountField = (r, t = "Amount") =>
  field(
    "cost",
    t + " · " + currency6(),
    r.amount == null ? "" : money(r.amount),
    "number",
    'step=".01" min="0" max="99999999" required',
  );
function edit6(type, r = {}) {
  const f = (n, t, def = "", kind = "text", attrs = 'maxlength="120"') =>
    field(n, t, r[n] ?? def, kind, attrs);
  const date = (n, t, d = today6()) =>
    f(n, t, d, "date", 'min="1900-01-01" max="2200-12-31" required');
  const basic = f(
    "title",
    {
      cash: "Description",
      sub: "Provider or service",
      offer: "Comparable item or basket name",
      fuel: "Vehicle name",
      support: "Helper name",
    }[type],
    "",
    "text",
    'required maxlength="120"' + (type === "fuel" ? ' list="cars6"' : ""),
  );
  const freq = select(
    "freq",
    "Frequency",
    type === "cash"
      ? ["Once", "Weekly", "Monthly", "Yearly"]
      : ["Weekly", "Monthly", "Yearly"],
    r.freq || "Monthly",
  );
  let fields = "";
  if (type === "cash")
    fields =
      select(
        "bucket",
        "Budget line",
        ["Income", "Need", "Want", "Target", "Saved"],
        r.bucket,
      ) +
      amountField(r) +
      freq +
      date("date", "First date", budgetMonth + "-01") +
      f("end", "Stop before (optional)", "", "date", "") +
      check("notify", "Add dates to calendar", r.notify);
  if (type === "sub")
    fields =
      amountField(r, "Charge") +
      freq +
      select("bucket", "Priority", ["Want", "Need"], r.bucket) +
      select("usage", "Usage", ["Regular", "Occasional", "Unused"], r.usage) +
      date("date", "First charge to track") +
      f(
        "lead",
        "Days to review before renewal",
        7,
        "number",
        'min="0" max="365" required',
      ) +
      select(
        "status",
        "Cancellation status",
        ["Active", "Requested", "Confirmed"],
        r.status,
      ) +
      f("follow", "Follow-up date if requested", "", "date", "") +
      f("end", "First day no longer charged if confirmed", "", "date", "") +
      f("ref", "Confirmation reference if confirmed") +
      "<p>Saving adds renewal and review dates to Plan. Use a reminder earlier than your notice period.</p>";
  if (type === "fuel")
    fields =
      '<datalist id="cars6">' +
      [
        ...new Set([
          ...records()
            .filter((t) => t.type === "garage")
            .map((t) => t.title),
          ...entries()
            .filter((t) => t.type === "fuel")
            .map((t) => t.title),
        ]),
      ]
        .map((x) => `<option value="${safe(x)}"></option>`)
        .join("") +
      "</datalist>" +
      f(
        "time",
        "When topped up",
        local(Date.now()),
        "datetime-local",
        "required",
      ) +
      f("where", "Station") +
      f(
        "miles",
        "Odometer in miles",
        "",
        "number",
        'min="0" max="9999999" required',
      ) +
      f(
        "litres",
        "Litres added",
        "",
        "number",
        'min=".01" max="2000" step=".001" required',
      ) +
      amountField(r, "Total paid") +
      check("full", "Filled to full", r.full);
  if (type === "support")
    fields =
      f("role", "How they help") +
      f("availability", "Usual availability") +
      f("contact", "Contact or preferred channel");
  if (type === "offer")
    fields =
      select("group", "Category", Object.keys(feeds), r.group || feedGroup) +
      f("where", "Shop or venue", "", "text", 'required maxlength="120"') +
      amountField(r, "Total for all units") +
      f(
        "qty",
        "How many units?",
        1,
        "number",
        'required min=".001" step=".001" max="100000"',
      ) +
      select(
        "unit",
        "Compare per",
        ["basket", "kg", "litre", "item", "visit", "meal", "ticket", "month"],
        r.unit,
      ) +
      f(
        "fees",
        "Travel and compulsory extras",
        money(r.extra || 0),
        "number",
        'min="0" step=".01" required',
      ) +
      date("start", "Valid from") +
      date("date", "Check or expiry date") +
      "<p>Check terms before saving. The expiry date goes into your calendar. Enter zero for a free offer.</p>";
  modal(
    (r.id ? "Edit · " : "Add · ") + moneyTabs[type][0],
    form(
      "save6",
      `<input type="hidden" name="uid" value="${r.id || ""}"><input type="hidden" name="type" value="${type}">` +
        basic +
        fields +
        f("note", "Notes or terms"),
      "Save",
    ) +
      (r.id
        ? (type === "sub"
            ? btn(
                "cancel6:" + r.id,
                "Prepare cancellation",
                "Pencil",
                "secondary",
              )
            : type === "offer"
              ? btn("use6:" + r.id, "Plan a visit", "CalendarDays", "secondary")
              : "") + btn("trash6:" + r.id, "Delete", "Trash2", "danger")
        : ""),
  );
}
async function persist6(r, remove = false) {
  const list = ledger().filter((v) => v.id !== r.id);
  if (!remove) list.push(r);
  fuelReport(list.filter((v) => v.currency === currency6()));
  data.living = list;
  await commit(
    remove ? "Local record removed" : "Household planner updated",
    null,
    true,
  );
  show6(r.type);
}
async function save6(o) {
  const r = {
    ...o,
    id: o.uid || id(),
    currency: currency6(),
    title: o.title.trim(),
  };
  if (!r.title) throw Error("Enter a name.");
  if (r.type !== "support") r.amount = pence(o.cost);
  if (r.type === "sub") {
    r.lead = Number(o.lead);
    if (r.freq === "Weekly" && r.lead > 7)
      throw Error("For weekly subscriptions use a lead of up to 7 days.");
    if (o.status === "Confirmed" && (!o.end || !o.ref.trim()))
      throw Error("Add the effective stop date and confirmation reference.");
    if (o.status === "Requested" && !o.follow)
      throw Error("Choose a follow-up date.");
    if (o.status !== "Confirmed" && o.end)
      throw Error("Clear the stop date until confirmed.");
  }
  if (r.type === "cash" && r.end && r.end <= r.date)
    throw Error("Stop must be after the first date.");
  if (r.type === "offer") {
    if (r.start > r.date || !r.where.trim())
      throw Error("Check dates and shop.");
    r.qty = +o.qty;
    r.extra = pence(o.fees);
    feedGroup = r.group;
  }
  if (r.type === "fuel") {
    if (o.time > local(Date.now())) throw Error("Check the top-up time.");
    r.date = o.time.slice(0, 10);
    r.miles = +o.miles;
    r.litres = +o.litres;
    r.bucket = "Need";
    r.freq = "Once";
  }
  return persist6(r);
}
function renderFresh(el, list) {
  if (!el.isConnected) return;
  fetched = list;
  el.innerHTML = list.length
    ? '<div class="deal-grid">' + list.map((item, i) => {
        const image = item.image
          ? `<img src="${safe(item.image)}" alt="${safe(item.title)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('.deal-image')?.classList.add('missing');this.remove()"><span aria-hidden="true">Offer photo unavailable</span>`
          : '<span aria-hidden="true">Offer photo not supplied</span>';
        const price = item.price ? `<strong class="deal-price">${safe(item.price)}</strong>` : "";
        const discount = item.discount ? `<span class="deal-discount">${safe(item.discount)}</span>` : "";
        const detail = item.summary ? `<p>${safe(item.summary)}</p>` : "";
        return `<article class="deal-card">
          <a class="deal-image" href="${safe(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="View ${safe(item.title)} at ${safe(item.source || "offer source")}">
            ${image}<span class="deal-overlay">${price}${discount}</span></a>
          <div class="deal-copy"><small>${safe(item.source || "Public offer")} · ${stamp(item.at)}</small>
          <h3>${safe(item.title)}</h3>${detail}
          <a class="deal-link" href="${safe(item.url)}" target="_blank" rel="noopener noreferrer">Check price, terms and availability ↗</a>
          </div></article>`;
      }).join("") + "</div>"
    : "<p>No recent offers in this category. Try another category or check retailer offers.</p>";
  paint();
}
const feedCapable = () => native || location.origin === "http://127.0.0.1:4726";
async function readFeed(tag, span) {
  if (
    data.offline ||
    locked ||
    !ukFor(data.region) ||
    !Object.values(feeds).includes(tag)
  )
    throw Error("Feeds unavailable");
  let raw;
  if (native)
    raw = (
      await CapacitorHttp.get({
        url: "https://www.hotukdeals.com/rss/tag/" + tag,
        responseType: "text",
        connectTimeout: 7000,
        readTimeout: 9000,
      })
    ).data;
  else if (feedCapable()) {
    const res = await fetch("/offers/" + tag, {
      headers: { "X-Equora": "feed" },
      signal: AbortSignal.timeout(14000),
    });
    if (!res.ok) throw Error();
    raw = await res.text();
  } else throw Error();
  return parseFeed(raw, span);
}
let checkingWatch = false,
  retryAt = 0;
function drawWatch() {
  const el = $("#watchResult");
  if (!el) return;
  const w = data.offerWatch;
  el.innerHTML =
    w && ukFor(data.region)
      ? row(
          "matches6",
          w.group + " • " + (w.results?.length || 0) + " recent matches",
          data.offline
            ? "Automatic checks paused"
            : checkingWatch
              ? "Refreshing…"
              : w.checked
                ? "Checked " + stamp(w.checked)
                : "Waiting for a feed",
          "Search",
        )
      : "";
  paint();
}
async function checkWatch() {
  const w = data.offerWatch;
  if (
    !w ||
    checkingWatch ||
    locked ||
    document.hidden ||
    !feedCapable() ||
    data.offline ||
    !ukFor(data.region) ||
    Date.now() < retryAt
  )
    return;
  if (w.checked && Date.now() - w.checked < w.days * 86400000) return;
  checkingWatch = true;
  drawWatch();
  try {
    const all = await readFeed(feeds[w.group], w.days);
    if (w !== data.offerWatch || locked || data.offline || !ukFor(data.region))
      return;
    w.results = matchOffers(all, w.words);
    w.checked = Date.now();
    await save(data);
  } catch {
    retryAt = Date.now() + 900000;
  } finally {
    checkingWatch = false;
    drawWatch();
  }
}
function watchForm() {
  const w = data.offerWatch;
  modal(
    "Automatic deal watch",
    `<p>Choose one UK category. When Equora is open and unlocked, it checks the latest feed after the interval. The service sees your chosen category and network address. Matching and saved results stay local.</p>` +
      (data.offline || !feedCapable()
        ? "<p>Paused until connections are enabled on the mobile build or local feed server.</p>"
        : "") +
      form(
        "watch6",
        select("group", "Category", Object.keys(feeds), w?.group || feedGroup) +
          field(
            "words",
            "Match any phrase, separated by commas. Blank matches all.",
            w?.words || "",
            "text",
            'maxlength="160"',
          ) +
          select(
            "days",
            "Check every",
            ["24 hours", "7 days"],
            w?.days === 7 ? "7 days" : "24 hours",
          ),
        "Save and check",
      ) +
      (w
        ? btn("stop6", "Delete watch and saved matches", "Trash2", "danger")
        : ""),
  );
}
setInterval(checkWatch, 60000);
async function refresh6() {
  const el = $("#fresh6"),
    tag = feeds[feedGroup],
    span = feedSpan;
  if (data.offline) {
    el.innerHTML = btn(
      "settings",
      "Enable connections in Settings",
      "Settings",
      "secondary",
    );
    paint();
    return;
  }
  el.textContent = "Looking for offers…";
  try {
    const found = await readFeed(tag, span);
    renderFresh(el, found);
    if (el.isConnected)
      el.insertAdjacentHTML(
        "afterbegin",
        "<small>HotUKDeals • recent community posts. Verify stock, location, dates and prices with the retailer.</small>",
      );
  } catch {
    if (el.isConnected) {
      el.innerHTML =
        "<p>Feed unavailable here. Use the mobile build, local feed server or view the offers directly.</p>" +
        btn("live6", "Open HotUKDeals", "ExternalLink", "secondary");
      paint();
    }
  }
}
async function findRun6(o) {
  const target = $("#runs6");
  if (data.offline)
    throw Error("External requests off. Enable connections in Settings.");
  target.textContent = "Checking public events…";
  try {
    const res = await fetch("https://images.parkrun.com/events.json", {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(12000),
    });
    renderFresh(target, runs(await res.json(), o.area, o.series === "Junior"));
  } catch {
    target.textContent =
      "Event list unavailable. Check the official event page before travel.";
  }
}
function people6(t) {
  return (
    field(
      "who",
      "Who is going?",
      t.who || "",
      "text",
      'list="people6" maxlength="120"',
    ) +
    field("where", "Where?", t.where || "", "text", 'maxlength="150"') +
    field(
      "helper",
      "Who is helping?",
      t.helper || "",
      "text",
      'list="people6" maxlength="120"',
    ) +
    `<datalist id="people6">${[
      ...household().people.map((p) => p.label),
      ...entries()
        .filter((e) => e.type === "support")
        .map((e) => e.title),
    ]
      .map((p) => '<option value="' + safe(p) + '"></option>')
      .join("")}</datalist>` +
    select(
      "helpState",
      "Helper status",
      ["Not needed", "Ask", "Confirmed", "Backup needed"],
      t.helpState,
    ) +
    field(
      "lead",
      "Also remind at 9am this many days before",
      t.lead || 0,
      "number",
      'min="0" max="365" required',
    )
  );
}
function offerPage(k) {
  const r = fetched[k];
  if (!r) return;
  modal(
    r.title,
    "<p>" +
      safe(r.where || stamp(r.at)) +
      " · " +
      safe(new URL(r.url).hostname) +
      "</p><p>Confirm any location, dates, conditions and costs. This is a public listing.</p>" +
      go("source6:" + k, "Check original", "ExternalLink") +
      (r.where
        ? ""
        : btn("keep6:" + k, "Compare price", "Wallet", "secondary")) +
      btn("visit6:" + k, "Add to calendar", "CalendarDays", "secondary"),
  );
}
function livingAction(a, x, y) {
  const r = entries().find((e) => e.id === x);
  switch (a) {
    case "living":
      return show6(x);
    case "month6":
      if (x === "cash") budgetMonth = moveMonth(budgetMonth, +y);
      else focusDay = moveMonth(focusDay.slice(0, 7), +y) + "-01";
      return show6(x);
    case "day6":
      focusDay = x;
      return show6("diary");
    case "routine6":
      return editor({
        kind: x,
        at: focusDay + "T09:00",
        repeat:
          x === "Birthday"
            ? "Yearly"
            : x === "School run"
              ? "Weekly"
              : x === "Routine"
                ? "Daily"
                : "Once",
        lead: x === "Birthday" ? 7 : 0,
      });
    case "review6":
      return editor({
        title: "Check " + feedGroup.toLowerCase() + " offers",
        kind: "Deal",
        repeat: x,
      });
    case "entry6":
      if (r) return edit6(r.type, r);
      return;
    case "add6":
      return edit6(x, { bucket: y });
    case "trash6":
      return modal(
        "Delete record?",
        "<p>Related calculated dates will also disappear. This does not cancel a service or payment.</p>" +
          go("erase6:" + x, "Delete permanently"),
      );
    case "erase6":
      return persist6(r, true);
    case "cancel6":
      return modal(
        "Cancellation draft",
        `<label>Review before sending<textarea id="words" rows="6">Please cancel my ${safe(r.title)} service at the earliest permitted date. Please confirm the last charge, any fees and the effective end date in writing.</textarea></label><p>Use the official provider channel. Stopping payment alone may leave the contract active. Nothing has been sent.</p>` +
          btn("copywords", "Copy message", "Copy", "secondary") +
          btn(
            "requested6:" + x,
            "I sent it · set a follow-up",
            "CalendarDays",
            "secondary",
          ),
      );
    case "requested6":
      return edit6("sub", {
        ...r,
        status: "Requested",
        end: "",
        follow: shift(today6(), 7),
      });
    case "use6":
      return editor({
        title: r.title,
        where: r.where,
        kind: "Deal",
        at: r.date + "T10:00",
      });
    case "link6":
      return externalPlace("https://" + directories[feedGroup][x][1]);
    case "gym6":
      return modal(
        "Gym cost comparison",
        form(
          "gymCompare",
          [
            "Monthly membership",
            "Joining fee",
            "Single visit",
            "Visits per month",
            "Months including minimum term",
          ]
            .map((t, i) =>
              field(
                "v" + i,
                t + (i < 3 ? " · " + currency6() : ""),
                ["", 0, "", 4, 1][i],
                "number",
                i < 3
                  ? 'min="0" step=".01" required'
                  : 'min="1" max="120" required',
              ),
            )
            .join(""),
          "Compare",
        ) +
          '<div id="gymResult" role="status"></div><p>Enter zero per visit to compare free alternatives. Add any compulsory fees. Check cancellation terms before joining.</p>' +
          btn("living:offer", "Back to offers", "", "secondary"),
      );
    case "watch6":
      return watchForm();
    case "matches6": {
      const w = data.offerWatch;
      modal(
        "Recent matches",
        '<p>Community posts only. Confirm terms and expiry.</p><div id="found6"></div>' +
          btn("watch6", "Manage deal watch", "Settings", "secondary"),
      );
      return renderFresh($("#found6"), w.results || []);
    }
    case "stop6":
      delete data.offerWatch;
      return commit("Deal watch removed", "Watch removed");
    case "group6":
      feedGroup = x;
      return show6("offer");
    case "span6":
      feedSpan = +x;
      return show6("offer");
    case "result6":
      return offerPage(x);
    case "source6":
      return externalPlace(fetched[x].url);
    case "live6":
      return externalPlace(
        "https://www.hotukdeals.com/tag/" + feeds[feedGroup],
      );
    case "keep6":
      return edit6("offer", {
        title: fetched[x].title.slice(0, 120),
        note: fetched[x].url,
      });
    case "visit6":
      return editor({
        title: fetched[x].title,
        where: fetched[x].where || "",
        kind: "Activity",
        repeat: fetched[x].where ? "Weekly" : "Once",
        details: fetched[x].url,
      });
    case "run6":
      return modal(
        "Find a UK parkrun",
        "<p>Search a town or park name locally in the public event directory. Check age rules, registration, times and cancellations on the event page.</p>" +
          form(
            "findRun6",
            field("area", "Town or park", "", "search", "required") +
              select(
                "series",
                "Event type",
                ["Junior", "5K"],
                feedGroup === "Children" ? "Junior" : "5K",
              ),
            "Search",
          ) +
          '<div id="runs6" aria-live="polite"></div>',
      );
  }
}

function home() {
  let open = sorted().filter((x) => !x.done),
    matches = match(data).filter((s) => s.reasons.length);
  return `<div class="split"><div><div class="hero"><button class="orb" data-a="voice" aria-label="Start a private voice conversation with Equora" aria-pressed="false"><canvas></canvas></button><div class="eyebrow">Equora &nbsp; / &nbsp; ${data.offline ? "On device" : "Links enabled"}</div>${companionBadge("self")}<h1>${lang()[7]}</h1>${voiceStatusMarkup()}</div>${ask()}
 ${emergencyButtons()}<div class="grid quick">${tile("find", lang()[8], "Compass") + tile("new", lang()[9], "Bell", "blue") + tile("scan", lang()[10], "ScanLine", "purple")}</div></div>
 <div><div id="watchResult"></div>${row("living:cash", "Monthly budget", fmt(totals(entries(), today6().slice(0, 7)).remaining) + " planned balance", "Wallet") + row("living:offer", "Deals & outings", "Groceries, family activities and gyms", "ShoppingBag") + section("Your next steps", "cases", "Applications")}
 <div class="card feature"><h2>${matches.length ? matches.length + " possible matches" : "Find support for you"}</h2><p>${matches.length ? "Review your circumstances against official guidance." : "Check benefits, discounts and grants in " + regions[data.region] + "."}</p>${btn(matches.length ? "find" : "profile", matches.length ? "Review matches" : "Check my profile", "ArrowRight")}</div>
 ${data.region <= 3 ? card(row("life:housing", "Need somewhere safe tonight?", "Housing help and charity phone numbers", "House")) : ""}
 ${data.region <= 3 ? card(row("family", "UK family guide", "Children, caring, status and winter help", "UsersRound")) : ""}
 ${data.cases.slice(0, 2).map(caseRow).join("")}
 ${section("Coming up", "plan", "View plan") + card(open.length ? open.slice(0, 3).map(taskRow).join("") : row("new", "Set your first reminder", "Renewals, appointments and routines", "CalendarPlus"))}
 <div class="center">${btn(persistent() ? "lock" : "setup", persistent() ? "Lock workspace" : "Temporary session · Enable local saving", "LockKeyhole", "small")}</div></div></div>`;
}
function render() {
  if (locked) return;
  document.body.classList.remove("entering");
  const pageTitle = pageTitles[page] || "Page unavailable";
  document.title = `${pageTitle} · Equora`;
  theme();
  stop();
  $("header").innerHTML =
    btn(
      "account",
      '<span class="mark">' + icon("Orbit") + "</span>Equora",
      "",
      "logo",
      persistent() ? "Equora · Lock and log in" : "Equora · Log in or sign up",
    ) +
    `<div class="row">${btn("profile", roles[data.roles[0]] + (data.roles.length > 1 ? " +" + (data.roles.length - 1) : "") + icon("ChevronDown"), "", "pill") + btn("settings", "", "Settings", "circle", "Settings")}</div>`;
  $("nav").innerHTML = nav
    .map(([a, t, k], i) => btn(a, lang()[i + 2], k, page === a ? "chosen" : ""))
    .join("");
  let body = "";
  if (page === "family") body = familyPage();
  if (page === "find")
    body =
      `<div class="space section">${btn("profile", "Edit profile", "", "link")}</div>` +
      `<p>${regions[data.region]} · ${data.roles.map((i) => roles[i]).join(" / ")}</p><p>Suggestions only. Check current rules with each provider.</p>${data.region <= 3 ? '<div class="chips">' + btn("family", "Family guide", "UsersRound") + btn("public", "GOV.UK search", "Search") + btn("district", "Find my council", "MapPin") + btn("aid:opportunities", "Courses, work, housing & entitlements", "GraduationCap") + "</div>" : ""}<input id="filter" type="search" aria-label="Filter services" placeholder="Search public services" value="${safe(filter)}"><div id="matches"></div>`;
  if (page === "plan")
    body =
      `<div class="space section">${btn("new", "＋ Add", "", "link")}</div>` +
      row(
        "living:diary",
        "Family calendar",
        "Birthdays, activities, renewals and helpers",
        "CalendarHeart",
      ) +
      row(
        "living:support",
        "Support network",
        "Manage helpers and availability",
        "UsersRound",
      ) +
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
      section("Household & savings") +
      livingGrid() +
      section("Life management") +
      lifeGrid() +
      section("Workspace") +
      `<div class="grid">${[
        ["family", "UK family guide", "UsersRound"],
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
  const knownPage = Object.hasOwn(pageTitles, page);
  if (!knownPage) {
    body = card("<p>This page is not available in this build. Your saved workspace is unchanged.</p>" + go("home", "Return to Today", "House"));
  }
  main.innerHTML = page === "home"
    ? home()
    : `<div class="page"><h1>${safe(pageTitle)}</h1>${body}</div>`;
  if (page === "find") results();
  if (page === "home") {
    drawWatch();
    void checkWatch();
  }
  paint();
  safeOrb($(".orb"));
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
  const guideRows = filter.trim()
    ? Object.values(topics)
        .filter(
          (t) =>
            t.areas.includes(String(data.region)) &&
            (t.title + " " + t.why)
              .toLowerCase()
              .includes(filter.trim().toLowerCase()),
        )
        .map((t) =>
          row("guide:" + t.key, t.title, "Simple guide · " + t.group, t.icon),
        )
        .join("")
    : "";
  $("#matches").innerHTML = card(
    guideRows + list.map(sourceRow).join("") ||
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
      `<input type="hidden" name="id" value="${t.id || ""}">${field("title", "What needs doing?", t.title || clean, "text", 'required maxlength="180"') + select("kind", "Category", categories, t.kind || kind) + field("at", "Check date and local time", local(at), "datetime-local", "required") + select("repeat", "Repeat • completion moves the next date", ["Once", "Daily", "Weekly", "Monthly", "Yearly"], t.repeat || "Once") + people6(t)}<label>Details<textarea name="details" rows="3" maxlength="3000">${safe(t.details)}</textarea></label><p>${data.notify && persistent() ? "Device alerts enabled." : "In-app reminders only."} Saving a plan does not book an appointment.</p>`,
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
function stopGreeting() {
  if (native) device.stopGreeting().catch(() => {});
  else window.speechSynthesis?.cancel();
}
async function greet() {
  if (document.hidden || locked) return;
  const text = greeting();
  if (native) return device.greet({ text });
  const speech = window.speechSynthesis;
  const voice = speech?.getVoices().find(v => v.localService && /^en-/i.test(v.lang));
  if (!voice) throw Error("No local English voice available. Install one in device settings.");
  speech.cancel();
  const message = new SpeechSynthesisUtterance(text);
  message.voice = voice;
  message.lang = voice.lang;
  speech.speak(message);
}
function voiceOptions() {
  return check("greet", "Greet me aloud when I log in", !!data.greet) +
    btn("previewGreeting", "Hear a greeting", "Volume2", "secondary") +
    btn("quietGreeting", "Stop speech", "", "link");
}
function welcomeBack() {
  if (native && !data.welcomeAsked) {
    modal("How can Equora help?", form("welcome",
      "<p>Get a notification when a plan item is due. The alert keeps the details private.</p>" +
      check("notify", "Allow reminder notifications", !!data.notify) +
      voiceOptions(), "Save choices") +
      btn("skipWelcome", "Keep current settings", "", "secondary"));
  } else if (data.greet) {
    greet().catch(() => toast("Check the voice settings on your device."));
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopGreeting();
    if (voiceActive) stopVoice("Voice paused while Equora is in the background.");
  }
});
const socialNames = { apple: "Apple", google: "Google", facebook: "Facebook" };
let availableProviders = [];
function linkedAccounts() {
  modal("Linked sign-ins",
    "<p>Connect an account to use it instead of typing your email or phone. Your password and any extra checks still protect your local data.</p>" +
    "<p>Sign-in opens the provider online through Supabase. Disconnecting removes the link on this device.</p>" +
    (data.offline ? "<p>Turn off external blocking in Settings to connect an account.</p>" : "") +
    availableProviders.map(id => data.linked?.[id]
      ? btn("unlink:" + id, "Disconnect " + socialNames[id], "", "secondary")
      : data.offline ? "" : btn("link:" + id, "Connect " + socialNames[id], "", "secondary")).join(""));
}
function loginMethods() {
  const choices = availableProviders.filter(id => linkedProviders().includes(id));
  if (!choices.length) return "";
  return '<label>Log in with<select name="method"><option value="">Email or phone</option>' +
    choices.map(id => `<option value="${id}">${socialNames[id]}</option>`).join("") +
    '</select></label><small>Provider sign-in uses the internet. Your vault password is still required.</small>';
}
document.addEventListener("change", event => {
  if (!event.target.matches("#login [name=method]")) return;
  const input = $("#login [name=identifier]");
  if (input) {
    input.disabled = !!event.target.value;
    input.closest("label").hidden = input.disabled;
  }
  $("#login button[type=submit]").textContent = event.target.value ?
    "Continue with " + socialNames[event.target.value] : "Log in";
});
document.addEventListener("change", (event) => {
  const select = event.target;
  if (!select.matches("#companionForm select")) return;
  const pet = companionPets.find((item) => item.name === select.value);
  const preview = select.closest(".companion-choice")?.querySelector(".companion-preview");
  if (!pet || !preview) return;
  preview.querySelector(".companion-emoji").textContent = pet.emoji;
  preview.querySelector(".companion-name").textContent = pet.name;
  preview.querySelector(".companion-description").textContent = pet.description;
});
async function providerIdentity(provider) {
  if (!availableProviders.includes(provider)) throw Error("Use your local login.");
  const { subject, issuer } = await device.socialLogin({ provider });
  if (!subject || !issuer) throw Error("Sign-in incomplete. Try again.");
  return { subject, issuer, provider };
}
function settings() {
  modal(
    "Settings",
    (persistent() && availableProviders.length ? btn("connections", "Linked sign-ins", "LockKeyhole", "secondary") : "") +
    (persistent() ? btn("guard:callers", "Caller labels", "Phone", "secondary") : "") +
    (persistent() ? btn("contact", data.contact ? "Email and phone" : "Add email and phone", "LockKeyhole", "secondary") : "") +
    row("companions", "Companion pets", "Choose separately for this profile and household members", "PawPrint") +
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
        voiceOptions() +
        check(
          "offline",
          "Block external sites, lookups and live rates",
          data.offline,
        ) +
        (native
          ? check("bio", "Device authentication on unlock", data.bio) +
            check("notify", "Local notifications · next 50 items", data.notify)
          : "<p>Browser mode uses in-app reminders. Biometrics and system alerts require the mobile app.</p>") +
        "<p>External sites have their own privacy policies. Linking a sign-in does not share workspace documents.</p>",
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
function passwordField(name, label, create = false) {
  const id = "credential-" + name;
  return `<label for="${id}">${label}</label><div class="credential">
    <input id="${id}" name="${name}" type="password" required ${create ? 'minlength="12"' : ""}
      autocomplete="${create ? "new" : "current"}-password" spellcheck="false" autocapitalize="none">
    <button type="button" data-a="reveal:${id}" aria-controls="${id}" aria-label="Show ${label.toLowerCase()}">Show</button></div>`;
}
function contactFields() {
  const profile = data.contact;
  let locale;
  try { locale = new Intl.Locale(navigator.language).region; }
  catch { locale = undefined; } // Keep manual selection for non-BCP-47 locales.
  const selected = profile?.country || locale;
  const options = phoneRegions().map(({code, name, dial}) =>
    `<option value="${code}" ${selected === code ? "selected" : ""}>${safe(name)} (+${dial})</option>`).join("");
  return field("email", "Email address", profile?.email || "", "email",
    'required maxlength="254" autocomplete="email" autocapitalize="none" placeholder="you@example.com"') +
    `<label>Country or region<select name="country"><option value="">Use international code</option>${options}</select></label>` +
    field("mobile", "Phone number", profile?.phone || "", "tel",
      'required maxlength="48" autocomplete="tel" placeholder="+ country code or local number" aria-describedby="phoneHint"') +
    '<small id="phoneHint" role="status">A + country code selects the region automatically.</small>';
}
function birthField() {
  return field("birth", "Date of birth", "", "date",
    `required autocomplete="bday" min="1900-01-01" max="${local(Date.now()).slice(0, 10)}" aria-describedby="ageNotice"`) +
    `<small id="ageNotice">You must be ${minimumAge} or older. Equora checks the date here and does not save it.</small>`;
}
function checkAge(birth) {
  if (!meetsAge(birth, minimumAge))
    throw Error(`You must be at least ${minimumAge} to use Equora. Emergency help remains available.`);
}
function setup() {
  modal(
    "Sign up",
    form("create",
      '<p>Create one encrypted workspace on this device. Your details stay here and are not verified by email or SMS.</p>' +
      (data.ageLimit >= minimumAge ? "" : birthField()) + contactFields() +
      passwordField("pass", "Password", true) +
      passwordField("again", "Confirm password", true) +
      '<small id="matchHint" role="status">Use at least 12 characters.</small><small>Lost passwords cannot be recovered.</small>' +
      (authName ? check("bio", "Also require " + authName + " or device passcode after your password", false) : ""),
      "Create workspace"),
  );
}
function noAccount() {
  modal("Log in", "<p>There’s no saved workspace on this device. Equora keeps your account here, so a login from another phone won’t work.</p>" +
    go("signup", "Sign up", "LockKeyhole") + btn("close", "Go back", "", "secondary"));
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
 ${c.n === 0 ? btn("receipts:" + c.id, c.verified ? "View verified bill" : "Provider evidence · unverified", "BadgeCheck", "secondary") : ""}
 ${form("track", `<input type="hidden" name="id" value="${c.id}">${select("stage", "Your reported status", stages, c.stage)}<label>Checklist and reference<textarea name="note" rows="5" maxlength="2000">${safe(c.note)}</textarea></label>`, "Save progress")}
 ${btn(c.guideKey ? "gvisit:" + c.guideKey.split(":")[0] : "source:" + c.n, "Provider details", "ExternalLink", "secondary") + btn(c.guideKey ? "script:" + c.guideKey.split(":")[0] : "draft:" + c.id, "Draft an enquiry", "Pencil", "secondary") + btn("follow:" + c.id, "Add follow-up", "Bell", "secondary") + (c.guideKey ? btn("review", "Review reminders", "CalendarDays", "secondary") : btn("bill:" + c.id, "Compare monthly bill", "Wallet", "secondary")) + btn("remove:cases:" + c.id, "Delete case", "Trash2", "danger")}`,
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
const lifeGrid = (which = skills.map((v) => v[0])) =>
  `<div class="grid">${which
    .map((key, i) => {
      const [, title, k] = skills.find((v) => v[0] === key);
      return tile("life:" + key, title, k, ["", "blue", "purple"][i % 3]);
    })
    .join("")}</div>`;
const records = () => (data.records ??= []);
const backLife = (x) =>
  btn(
    "life:" + x,
    "Back to " + skills.find((s) => s[0] === x)[1],
    "",
    "secondary",
  );
const specs = {
  incident: [
    [
      "Date and time observed",
      "General area",
      "What I witnessed",
      "Police reference",
      "Response",
    ],
    ["Follow up", "Review"],
  ],
  away: [
    [
      "Contact alias",
      "Pet and house care",
      "Post and deliveries",
      "Return plan",
    ],
    ["Prepare", "Leave", "Check in", "Return"],
  ],
  trades: [
    [
      "Type of work",
      "Business",
      "Quote",
      "Register checked and date",
      "Job status",
    ],
    ["Compare", "Visit", "Warranty review"],
  ],
  exchange: [
    ["Offer", "Price if selling", "Condition", "Broad area only", "Status"],
    ["Review listing", "Collection"],
  ],

  schools: [
    [
      "Child",
      "School",
      "Fee quote",
      "Bursary or scholarship",
      "Application status",
    ],
    ["Apply", "Funding deadline", "Accept offer", "Appeal"],
  ],
  study: [
    ["Student", "Course", "Funding body", "Application status"],
    ["Apply", "Finance deadline", "Reply", "Appeal"],
  ],
  nursery: [
    ["Child", "Provider", "Fee quote", "Hours or scheme", "Application status"],
    ["Apply", "Start", "Reconfirm", "Payment"],
  ],
  leave: [
    ["Parent", "Employer", "Type of leave", "Pay confirmed"],
    ["Notify", "Leave starts", "Return"],
  ],
  health: [
    ["Household member", "Practice or pharmacy", "Certificate or appointment"],
    ["Reorder", "Review", "Appointment", "Exemption ends"],
  ],
  move: [
    ["Provider", "Change requested", "Reference", "Reported status"],
    ["Send by", "Check receipt", "Redirect ends"],
  ],
  credit: [
    [
      "Agency",
      "Score / maximum, e.g. 600/900",
      "Report date",
      "Account alias",
      "Issue",
      "Reported status",
      "Member alias for comparison",
    ],
    ["Dispute sent", "Follow up", "Review again"],
  ],
  garage: [
    ["Registration", "Make and model", "Mileage", "Keeper"],
    ["MOT", "Vehicle tax", "Service", "Licence"],
  ],
  cover: [
    [
      "Insurer",
      "Policy reference",
      "Premium and frequency",
      "Excess",
      "Who is covered",
    ],
    ["Renewal", "Cancel by", "Claim deadline"],
  ],
  tax: [
    [
      "Tax year",
      "Income records",
      "Allowable costs",
      "Payments already made",
      "Receipt reference",
    ],
    ["File by", "Pay by", "Review"],
  ],
  housing: [
    ["Council or charity", "Contact or reference"],
    ["Call back", "Notice date"],
  ],
  familylaw: [
    ["Court or adviser", "Case reference"],
    ["Hearing", "Reply by"],
  ],
  rights: [
    ["Organisation", "Case reference"],
    ["Reply by", "Follow up"],
  ],
  legacy: [
    [
      "Executor or adviser",
      "Where the will is held",
      "Assets and values",
      "Debts and costs",
      "Gifts and beneficiaries",
    ],
    ["Tax check", "Review"],
  ],
};
const tip = {
  incident:
    "Recording here does not notify police. Only save if safe. Anyone with this workspace can read notes and reminders. Keep original evidence separately. Do not confront anyone.",
  away: "These notes and reminders are visible to everyone using this workspace. Never store entry codes or key locations. Do not publish travel dates.",
  trades:
    "These are directories and registers. Equora has not vetted individual workers. Confirm qualifications independently.",
  exchange:
    "Local board • share individual cards with people you choose. No public feed, payments or verified identities. Avoid home addresses, meet safely and keep private information out of posts.",

  housing:
    "In immediate danger in the UK? Call 999. If someone checks your device, use a safer phone. You can read this without saving a case.",
  familylaw:
    "If you feel unsafe, get confidential advice before contacting your partner. Plan for a safe home, money, children and pets.",
  legacy:
    "A note here is not a valid will. Check the law where the estate is handled. Ask a solicitor about overseas assets or family disputes.",
  tax: "Personal filing dates and business accounts can differ. Check the tax year on your letter.",
};
function dictionary(q = "") {
  const hits = Object.entries(terms).filter((v) =>
    v.join(" ").toLowerCase().includes(q.toLowerCase()),
  );
  modal(
    "Dictionary",
    form(
      "define",
      field("word", "Search plain English", q, "search"),
      "Look up",
    ) +
      (hits.map(([t, d]) => row("word:" + t, t, d, "BookOpen")).join("") ||
        "<p>No match. Try one word or clear the search.</p>"),
  );
}
function translator(text = "") {
  const opts = Object.keys(languages);
  modal(
    "Translate",
    form(
      "translate",
      select("from", "From", opts, "English") +
        select("to", "To", opts, "Cymraeg") +
        `<label>Text<textarea name="source" maxlength="1800" required dir="auto">${safe(text)}</textarea></label>` +
        (native && !data.offline
          ? check(
              "download",
              "Allow a language model download if needed",
              false,
            )
          : ""),
      "Translate",
    ) +
      `<div aria-live="polite" id="translation" dir="auto"></div><p>Ask an interpreter to check important decisions. Free text needs a supported local model. These five phrases work offline in English, Welsh, Polish, French, Dutch, Spanish and Nepali.</p>` +
      phrases
        .map(([t], i) => row("sayLife:" + i, t, "Use this phrase", "Languages"))
        .join(""),
  );
}
async function translateLocal(o) {
  const sourceLanguage = languages[o.from],
    targetLanguage = languages[o.to],
    opts = { sourceLanguage, targetLanguage },
    text = o.source.trim();
  if (!text || o.from === o.to)
    throw Error("Enter text and select two different languages.");
  const el = $("#translation");
  let result = lookup(text, o.from, o.to),
    label = "Phrasebook";
  if (
    !result &&
    native &&
    ![sourceLanguage, targetLanguage].some((v) => ["cy", "ne"].includes(v))
  ) {
    const { Translation } = await import("@capacitor-mlkit/translation");
    const cached = (await Translation.getDownloadedModels()).languages;
    if (
      [sourceLanguage, targetLanguage].every(
        (v) => v === "en" || cached.includes(v),
      ) ||
      (!data.offline && o.download)
    ) {
      el.textContent = "Preparing local translation…";
      result = (await Translation.translate({ ...opts, text })).text;
      label = "Translated by Google • Machine translation may contain errors.";
    }
  } else if (
    !result &&
    globalThis.Translator &&
    (await Translator.availability(opts)) === "available"
  ) {
    const model = await Translator.create(opts);
    try {
      result = await model.translate(text);
      label = "Browser translation";
    } finally {
      model.destroy();
    }
  }
  el.textContent = result
    ? result + " — " + label
    : "No local model for this pair. Choose a phrase and one of its seven languages.";
}
function familyActions(x) {
  if (x === "move")
    return (
      "<p>Use your usual bank app or the number on your card. Keep account numbers, passwords and codes out of notes and drafts. Update recovery details before losing access to an old phone.</p>" +
      go("batch", "Plan updates", "CheckCheck")
    );
  if (x === "credit")
    return (
      scoreChanges(
        records().filter(
          (t) => t.region === data.region && t.type === "credit",
        ),
      )
        .map((t) =>
          card(
            `<h3>${safe(t.person)} · ${safe(t.agency)}</h3><p>${t.score}/${t.scale} · ${t.delta > 0 ? "+" : ""}${t.delta} points</p><small>${safe(t.previous)} to ${safe(t.date)} · self-reported</small>`,
          ),
        )
        .join("") +
      "<p>Save two reports with the same member alias, agency and scale to compare dates. Manual snapshots only. Contact your bank immediately through a trusted channel about unknown activity. Use aliases here. Open a saved report to draft a dispute.</p>"
    );
  if (!["schools", "nursery", "study", "leave", "health"].includes(x))
    return "";
  return (
    (["schools", "nursery"].includes(x)
      ? row(
          "fees",
          "Compare two quotes",
          "Include meals, transport, deposits and optional extras",
          "Receipt",
        )
      : "") +
    household()
      .people.filter((p) => p.young || ["study", "leave", "health"].includes(x))
      .map((p) =>
        row(
          "prep:" + x + ":" + p.id,
          p.label + " · " + p.age,
          "Prepare a personal checklist",
          "ClipboardList",
        ),
      )
      .join("") +
    btn("family", "Household members", "UsersRound", "secondary")
  );
}
let hmrcPending, taxRequest;
// extras.js already registers this native plugin; reuse that instance to avoid
// duplicate Capacitor registration warnings at startup.
const DeviceTools = device;
const hmrcRedirect = "urn:ietf:wg:oauth:2.0:oob";
const taxYearFrom = "2026-04-06", taxYearTo = "2027-04-05";
const hmrcApiRequest = (request) => {
  if (!native || data.offline) throw Error("HMRC API access needs the native app and an enabled connection.");
  return CapacitorHttp.request({ ...request, connectTimeout: 10000, readTimeout: 12000, disableRedirects: true });
};
async function hmrcAuditHeaders() {
  if (!native) throw Error("HMRC tax APIs are available from the native mobile app only.");
  const telemetry = await DeviceTools.hmrcTelemetry();
  data.hmrc.auditUserId ||= id();
  const h = mobileFraudHeaders({
    telemetry, userId: data.hmrc.auditUserId,
    width: window.screen.width * devicePixelRatio,
    height: window.screen.height * devicePixelRatio,
    pixelRatio: devicePixelRatio,
    colourDepth: window.screen.colorDepth,
    timezone: new Date().getTimezoneOffset(),
  });
  return h;
}
async function hmrcAuthorized(fn) {
  const h = (data.hmrc ??= {});
  if (!h.token?.access_token) throw Error("Connect an HMRC account first.");
  const headers = await hmrcAuditHeaders();
  try {
    return await fn({ token: h.token, headers });
  } catch (error) {
    if (error.status !== 401 || !h.token.refresh_token) throw error;
    const fresh = await refreshAccessToken({ token: h.token, clientId: h.clientId, clientSecret: h.clientSecret, request: hmrcApiRequest });
    h.token = { ...fresh, environment: "sandbox" };
    await save(data);
    return fn({ token: h.token, headers: await hmrcAuditHeaders() });
  }
}
function hmrcSummary() {
  const h = data.hmrc || {}, parts = [];
  const showList = (title, value, kind) => {
    const rows = value?.obligations || value?.liabilities || [];
    if (!rows.length) return;
    parts.push(`<h3>${title}</h3>${rows.map((item) => `<article class="card"><strong>${safe(kind === "liability" ? "Payment liability" : item.status === "F" ? "Fulfilled" : "Open obligation")}</strong><p>${item.start ? safe(item.start + " to " + item.end) + " · " : ""}${item.due ? "Due " + safe(item.due) : item.received ? "Received " + safe(item.received) : ""}</p>${kind === "liability" ? `<p>Original £${safe(item.originalAmount || "0.00")} · outstanding £${safe(item.outstandingAmount || "0.00")}</p>` : ""}</article>`).join("")}`);
  };
  showList("Personal · MTD Income Tax obligations", h.incomeTax, "obligation");
  showList("Business · VAT obligations", h.vatObligations, "obligation");
  showList("Business · VAT liabilities", h.vatLiabilities, "liability");
  const receipts = (h.receipts || []).slice(-5).reverse().map((receipt) => `<article class="card"><strong>HMRC VAT submission receipt</strong><p>${safe(receipt.result?.formBundleNumber || receipt.result?.chargeRefNumber || "Submitted; HMRC reference not returned")} · ${safe(new Date(receipt.submittedAt).toLocaleString("en-GB"))}</p><p>${safe(receipt.reconciliation || "Reconciliation pending")}</p>${btn("hmrcReconcile:" + safe(receipt.periodKey), "Reconcile with HMRC", "RefreshCw", "secondary")}</article>`).join("");
  if (receipts) parts.push("<h3>Submission receipts</h3>" + receipts);
  return parts.join("");
}
function hmrcWorkspace() {
  const h = (data.hmrc ??= {});
  if (!persistent()) return modal("HMRC and business tax", "<p>Credentials and tax identifiers need an encrypted workspace. Enable encrypted local saving before connecting.</p>" + btn("setup", "Protect this workspace", "LockKeyhole", "primary"));
  const accountType = ["personal", "business", "agent"].includes(h.accountType) ? h.accountType : "personal";
  const result = h.token?.access_token
    ? `<p><strong>Connected to HMRC sandbox</strong> · ${safe(role)} account. Production access is not enabled.</p>${btn("hmrcSync", "Refresh obligations and liabilities", "RefreshCw", "primary")}${btn("hmrcPrepare", "Prepare a VAT return", "Receipt", "secondary")}`
    : `<p>Connect using the HMRC sandbox. HMRC opens its own sign-in page; Equora never asks for your Government Gateway password.</p>${btn("hmrcAuthorize", "Continue to HMRC sandbox", "ExternalLink", "primary")}`;
  const codeForm = hmrcPending ? form("hmrcCode", field("code", "One-time code shown by HMRC", "", "text", 'inputmode="text" autocomplete="one-time-code" required maxlength="120"'), "Finish secure connection") : "";
  const obligations = h.token ? hmrcSummary() : "";
  return modal(
    "HMRC and business tax",
    quiet() +
      `<p>Sandbox API only. HMRC registration and access approval are required before production. API access will pause if the required fraud-prevention headers fail validation.</p>${result}` +
      (h.accountType === "agent" ? `<p>Use your own Agent Services Account. Each client must first authorise you for the relevant service. Equora does not use a client’s Government Gateway credentials or grant itself authority.</p>${go("hmrcAgent", "HMRC agent authorisation guidance", "ExternalLink")}` : "") +
      form("hmrcConfig", `<label>Account type<select name="accountType"><option value="personal" ${accountType === "personal" ? "selected" : ""}>Personal</option><option value="business" ${accountType === "business" ? "selected" : ""}>Business</option><option value="agent" ${accountType === "agent" ? "selected" : ""}>Tax agent</option></select></label>` +
        field("clientId", "HMRC sandbox application client ID", h.clientId || "", "text", 'autocomplete="off" required') +
        field("clientSecret", "HMRC sandbox application client secret", h.clientSecret || "", "password", 'autocomplete="new-password" required') +
        field("nino", "National Insurance number · personal MTD only", h.nino || "", "text", 'autocomplete="off" spellcheck="false"') +
        field("vrn", "VAT registration number · business MTD only", h.vrn || "", "text", 'inputmode="numeric" autocomplete="off"') +
        `<p>The client ID and secret, tax references, access token and receipts are saved only inside this encrypted workspace. This prototype stores credentials locally; do not use a production HMRC secret here.</p>` +
        `<p>HMRC requires device and network audit headers for Income Tax and VAT APIs. Equora collects the device ID, local IPs, screen and OS details when you request a refresh, and sends them with that request. This build has not yet passed HMRC’s fraud-header validator.</p>` +
        check("auditConsent", "I understand required device audit data is sent to HMRC when I request a tax API refresh.", h.auditConsent) +
        "<p>Personal MTD Income Tax and business VAT are separate authorisations and eligibility rules. Agent API access also depends on client authorisation in HMRC.</p>", "Save encrypted HMRC setup") +
      codeForm +
      `<h3>Companies House</h3><p>Use the official public company profile API for accounts and confirmation-statement dates.</p>` +
      form("companyLookup", field("companyNumber", "Company number", h.companyNumber || "", "text", 'autocomplete="off"') + field("companyApiKey", "Companies House API key", h.companyApiKey || "", "password", 'autocomplete="new-password"') + "<small>Company number and API key are kept in the encrypted local workspace.</small>", "Check filing deadlines") +
      obligations +
      go("hmrcAccount", "Open HMRC tax account", "ExternalLink") +
      go("hmrcDeveloper", "HMRC Developer Hub", "ExternalLink") +
      backLife("tax"),
  );
}
function hmrcVatPreparation() {
  const open = data.hmrc?.vatObligations?.obligations?.filter((item) => item.status === "O" && item.periodKey) || [];
  if (!open.length) return modal("Prepare VAT return", "<p>Fetch current HMRC VAT obligations first. Period keys are kept internal and are not displayed.</p>" + btn("hmrcSync", "Refresh VAT obligations", "RefreshCw", "primary") + backLife("tax"));
  const options = open.map((item) => item.periodKey);
  const labels = open.map((item) => `${item.end ? "Period ending " + item.end : "Open VAT period"} · due ${item.due || "date unavailable"}`);
  const h = data.hmrc || {};
  const box = (name, label) => field(name, label, h.draft?.[name] ?? "", "number", 'min="-999999999999.99" max="999999999999.99" step="0.01" required');
  modal("Prepare a VAT return", `<p>Enter the nine boxes from reviewed records. Equora does not infer tax treatment or submit in the background. Compare against your own records before continuing.</p>` +
    form("hmrcVatDraft", `<label>Open return period<select name="periodKey">${open.map((item, i) => `<option value="${safe(options[i])}">${safe(labels[i])}</option>`).join("")}</select></label>` +
      box("vatDueSales", "Box 1 · VAT due on sales and other outputs") + box("vatDueAcquisitions", "Box 2 · VAT due on acquisitions from EU member states") + box("totalVatDue", "Box 3 · Total VAT due") + box("vatReclaimedCurrPeriod", "Box 4 · VAT reclaimed on purchases and inputs") + box("netVatDue", "Box 5 · Net VAT to pay or reclaim") + box("totalValueSalesExVAT", "Box 6 · Total value of sales excluding VAT") + box("totalValuePurchasesExVAT", "Box 7 · Total value of purchases excluding VAT") + box("totalValueGoodsSuppliedExVAT", "Box 8 · Total value of supplies of goods excluding VAT") + box("totalAcquisitionsExVAT", "Box 9 · Total value of acquisitions excluding VAT"), "Review declaration"));
}
function hmrcConfirmVat() {
  const agent = data.hmrc?.accountType === "agent";
  const declaration = agent
    ? "I confirm that my client has received a copy of the information contained in this return and approved the information as being correct and complete to the best of their knowledge and belief."
    : "When you submit this VAT information you are making a legal declaration that the information is true and complete. A false declaration can result in prosecution.";
  return modal("Confirm VAT return submission", `<p>${safe(declaration)}</p><p>Submitting sends the values below directly to HMRC. Check every figure and the period first. Equora will not retry automatically.</p><pre>${safe(JSON.stringify(data.hmrc?.draft, null, 2))}</pre>${form("hmrcVatConfirm", check("declaration", "I have checked these figures and confirm the declaration above.", false), "Submit to HMRC sandbox")}`);
}
async function checkCompanyFiling() {
  const h = data.hmrc || {};
  if (data.offline) throw Error("Enable connections in Settings before checking Companies House.");
  h.companyProfile = await getCompanyProfile({ companyNumber: h.companyNumber, apiKey: h.companyApiKey, request: hmrcApiRequest });
  await save(data);
  const profile = h.companyProfile;
  const due = [
    profile.accountsDue && `<li>Accounts due ${safe(profile.accountsDue)}${profile.accountsOverdue ? " · overdue" : ""}</li>`,
    profile.confirmationDue && `<li>Confirmation statement due ${safe(profile.confirmationDue)}${profile.confirmationOverdue ? " · overdue" : ""}</li>`,
  ].filter(Boolean).join("");
  return modal("Companies House filing dates", `<p>${safe(profile.companyName)} · ${safe(profile.companyNumber)} · ${safe(profile.status)}</p>${due ? `<ul>${due}</ul>` : "<p>No next filing dates were returned. Check the official register.</p>"}<p>Checked ${safe(new Date(profile.checkedAt).toLocaleString("en-GB"))}. Verify dates against the register before acting.</p>${go("hmrcCompanyRegister", "Open official company register", "ExternalLink")}${backLife("tax")}`);
}
async function beginHmrcAuthorization() {
  const h = data.hmrc || {};
  if (!native) throw Error("Connect to HMRC from the native mobile app.");
  if (data.offline) throw Error("Enable connections in Settings before opening HMRC.");
  if (!h.clientId || !h.clientSecret || !h.accountType) throw Error("Save your HMRC sandbox application settings first.");
  const pair = await pkcePair();
  hmrcPending = { verifier: pair.verifier, state: pair.state, createdAt: Date.now() };
  await Browser.open({ url: authorizationUrl({ clientId: h.clientId, redirectUri: hmrcRedirect, state: pair.state, challenge: pair.challenge, accountType: h.accountType }) });
  return hmrcWorkspace();
}
async function finishHmrcAuthorization(code) {
  const pending = hmrcPending;
  const h = data.hmrc || {};
  if (!pending || Date.now() - pending.createdAt > 10 * 60 * 1000) throw Error("The one-time HMRC sign-in expired. Start again.");
  if (!code?.trim()) throw Error("Enter the one-time code shown by HMRC.");
  const token = await exchangeCode({ code: code.trim(), verifier: pending.verifier, redirectUri: hmrcRedirect, clientId: h.clientId, clientSecret: h.clientSecret, request: hmrcApiRequest });
  h.token = { ...token, environment: "sandbox" };
  h.connectedAt = new Date().toISOString();
  hmrcPending = null;
  await save(data);
  return hmrcWorkspace();
}
async function syncHmrcObligations() {
  const h = data.hmrc || {};
  if (data.offline) throw Error("Enable connections in Settings before connecting to HMRC.");
  if (!h.auditConsent) throw Error("Review and accept the HMRC device-audit notice in the connection settings first.");
  if (["personal", "agent"].includes(h.accountType) && !h.nino) throw Error("Add the National Insurance number for this personal tax account or authorised agent client.");
  if (["business", "agent"].includes(h.accountType) && !h.vrn) throw Error("Add the VAT registration number for this business tax account or authorised agent client.");
  await hmrcAuthorized(async ({ token, headers }) => {
    const accountType = h.accountType;
    if (["personal", "agent"].includes(accountType) && h.nino) {
      h.incomeTax = await getIncomeTaxObligations({ nino: h.nino, type: "income-and-expenditure", from: taxYearFrom, to: taxYearTo, token, headers, request: hmrcApiRequest });
    }
    if (["business", "agent"].includes(accountType) && h.vrn) {
      const [obligations, liabilities] = await Promise.all([
        getVatObligations({ vrn: h.vrn, from: taxYearFrom, to: taxYearTo, token, headers, request: hmrcApiRequest }),
        getVatLiabilities({ vrn: h.vrn, from: taxYearFrom, to: taxYearTo, token, headers, request: hmrcApiRequest }),
      ]);
      h.vatObligations = obligations;
      h.vatLiabilities = liabilities;
    }
    h.lastSyncedAt = new Date().toISOString();
  });
  await save(data);
  return hmrcWorkspace();
}
async function reconcileHmrc(periodKey) {
  const h = data.hmrc || {};
  const draft = h.drafts?.[periodKey];
  if (!draft) throw Error("No saved local return is linked to this HMRC period.");
  const observed = await hmrcAuthorized(({ token, headers }) => getVatReturn({ vrn: h.vrn, periodKey, token, headers, request: hmrcApiRequest }));
  const result = reconcileVatReturn(draft, observed);
  const receipt = h.receipts?.find((item) => item.periodKey === periodKey);
  if (receipt) receipt.reconciliation = result.matched ? "HMRC return matches all nine saved boxes." : "Differences: " + Object.entries(result.differences).map(([key, amount]) => `${key} £${amount.toFixed(2)}`).join(", ");
  await save(data);
  return hmrcWorkspace();
}
function taxUpdates() {
  if (!ukFor(data.region) || locked) return;
  modal(
    "HMRC updates",
    "<p>Check Self Assessment guidance and changes to HMRC software. Personal deadlines require your HMRC account.</p>" +
      (data.offline
        ? "<p>External connections are off. Enable them in Settings to check for updates.</p>" +
          btn("settings", "Settings", "Settings")
        : "<p>Refresh contacts GOV.UK and GitHub. No tax records are sent.</p>" +
          btn("hmrcRefresh", "Check public updates", "RefreshCw") +
          '<div id="hmrcResults" role="status" aria-live="polite"></div>' +
          go("hmrcAccount", "Sign in on GOV.UK", "ExternalLink") +
          go("hmrcGuide", "Self Assessment guide", "ExternalLink") +
          go("hmrcLog", "HMRC software changelog", "ExternalLink")) +
      backLife("tax"),
  );
}
async function checkTaxUpdates() {
  const out = dialog.querySelector("#hmrcResults");
  if (!out || data.offline || locked || !ukFor(data.region)) return;
  taxRequest?.abort();
  const controller = (taxRequest = new AbortController());
  out.textContent = "Checking both sources…";
  const [guide, changes] = await refreshPublic({
    enabled: true,
    request: async (url, options) => {
      if (native) {
        const response = await CapacitorHttp.get({
          url, responseType: "text", disableRedirects: true,
          connectTimeout: 4000, readTimeout: 5500,
        });
        const body = typeof response.data === "string" ? response.data : JSON.stringify(response.data);
        return {ok: response.status === 200, text: async () => body};
      }
      if (feedCapable()) {
        const key = new URL(url).hostname === "www.gov.uk" ? "guide" : "changes";
        return fetch("/hmrc/" + key, {...options, headers: {"X-Equora": "feed"}});
      }
      return fetch(url, options);
    },
    signal: controller.signal,
  });
  if (!out.isConnected || locked || data.offline || controller.signal.aborted)
    return;
  out.innerHTML =
    "<small>Checked " +
    safe(new Date().toLocaleString("en-GB")) +
    "</small>" +
    (guide.status === "fulfilled"
      ? "<p>" +
        safe(guide.value.title) +
        " · GOV.UK updated " +
        safe(guide.value.updated) +
        "</p>"
      : "<p>GOV.UK update unavailable. Open the guide below.</p>") +
    "<h3>Making Tax Digital</h3><p>Software updates can include sandbox tests. These dates are not filing deadlines.</p>" +
    (changes.status === "fulfilled"
      ? changes.value
          .map(
            (r) =>
              "<p><strong>" +
              safe(r.title) +
              "</strong><br>" +
              safe(r.date) +
              " · " +
              safe(r.note) +
              "</p>",
          )
          .join("")
      : "<p>HMRC updates unavailable. Open the changelog below.</p>");
}
function onsUpdates() {
  if (!ukFor(data.region) || locked) return;
  modal(
    "ONS household costs",
    data.offline
      ? "<p>External connections are off. Enable them in Settings to check the latest ONS releases.</p>" + btn("settings", "Settings", "Settings") + backLife("tax")
        : "<p>Read the latest official UK inflation and average-earnings release summaries. These are national statistics, not a personal cost-of-living estimate or an eligibility decision.</p>" +
        btn("onsRefresh", "Check ONS releases", "RefreshCw", "primary") +
        '<div id="onsResults" role="status" aria-live="polite"></div>' +
        go("onsPrices", "Open ONS inflation release", "ExternalLink") +
        go("onsEarnings", "Open ONS average earnings release", "ExternalLink") + backLife("tax"),
  );
}
async function checkOnsUpdates() {
  const out = dialog.querySelector("#onsResults");
  if (!out || data.offline || locked || !ukFor(data.region)) return;
  const button = dialog.querySelector('[data-a="onsRefresh"]');
  if (button?.disabled) return;
  if (button) button.disabled = true;
  taxRequest?.abort();
  const controller = (taxRequest = new AbortController());
  out.textContent = "Checking official ONS releases…";
  try {
    const results = await refreshOns({
      enabled: true,
      request: async (url, options) => {
        if (native) {
          const response = await CapacitorHttp.get({
            url, responseType: "text", disableRedirects: true,
            connectTimeout: 5000, readTimeout: 8000,
          });
          const body = typeof response.data === "string" ? response.data : JSON.stringify(response.data);
          return { ok: response.status === 200, text: async () => body };
        }
        if (!feedCapable()) throw Error("Use Equora mobile or the local preview feed to retrieve ONS data.");
        const key = url.includes("/consumerpriceinflation/") ? "prices" : "earnings";
        return fetch("/ons/" + key, { ...options, headers: { "X-Equora": "feed" } });
      },
      signal: controller.signal,
    });
    if (!out.isConnected || locked || data.offline || controller.signal.aborted) return;
    out.replaceChildren();
    const checked = document.createElement("p");
    checked.innerHTML = "<small>Checked " + safe(new Date().toLocaleString("en-GB")) + " · ONS national statistics · public release summaries</small>";
    out.append(checked);
    results.forEach((result, index) => {
      const source = index === 0 ? "inflation" : "average earnings";
      const article = document.createElement("article");
      article.className = "card";
      if (result.status !== "fulfilled") {
        article.innerHTML = "<h3>ONS " + source + " update unavailable</h3><p>Open the official release below to check current information.</p>";
      } else {
        const release = result.value;
        article.innerHTML = "<h3>" + safe(release.title) + "</h3>" +
          "<p>Release date: " + safe(release.releaseDate || "Not stated") +
          (release.nextRelease ? " · Next release: " + safe(release.nextRelease) : "") + "</p>" +
          "<ul>" + release.points.map((point) => "<li>" + safe(point) + "</li>").join("") + "</ul>";
      }
      article.insertAdjacentHTML("beforeend", btn(
        index === 0 ? "onsPrices" : "onsEarnings",
        "Verify on the ONS website",
        "ExternalLink",
        "secondary",
      ));
      out.append(article);
    });
    paint();
  } finally {
    if (button?.isConnected) button.disabled = false;
  }
}
function life(x) {
  const title = skills.find((v) => v[0] === x)?.[1],
    uk = ukFor(data.region);
  if (!title) return;
  if (x === "sos") return aid("home");
  if (x === "places") return places();
  if (x === "terms") return dictionary();
  if (x === "translate") return translator();
  if (x === "security")
    return modal(
      title,
      persistent()
        ? `<p>Encrypted local storage · 3 minute idle lock · Separate key ${needsFactor() ? "on" : "off"} · Device check ${native ? (data.bio ? "on" : "off") : "mobile only"}</p>` +
            go("rotate", "Change passphrase", "Fingerprint") +
            btn("double", "Generate a separate key", "", "secondary") +
            btn("settings", "Device settings", "", "secondary") +
            btn("lock", "Lock now", "", "secondary")
        : go("setup", "Protect this workspace", "Shield"),
    );
  if (x === "proof")
    return modal(
      title,
      "<p>Broadband requires two matching signed receipts. No provider is connected in this build. Manual figures remain unverified.</p>" +
        data.cases
          .filter((c) => c.n === 0)
          .map(caseRow)
          .join("") +
        go("cases", "Applications"),
    );
  const items = records().filter(
    (r) => r.type === x && r.region === data.region,
  );
  const links = listGuides(x, data.region)
    .map(([k, g]) =>
      row(
        "info:" + k,
        g.title,
        g.phone || g.blurb,
        g.phone ? "Phone" : "ExternalLink",
      ),
    )
    .join("");
  const urgent = x === "housing" && uk;
  const tools =
    (uk || x === "exchange" || x === "away" ? localActions(x) : "") +
    (x === "garage"
      ? row(
          "living:fuel",
          "Fuel log",
          "Track mileage and cost per mile",
          "CarFront",
        )
      : "") +
    familyActions(x) +
    (x === "tax" && uk
      ? row("hmrcWorkspace", "HMRC and business tax", "Connect sandbox · VAT · Income Tax · filing deadlines", "Landmark") +
        row("onsUpdates", "ONS household costs", "Official inflation and earnings releases", "ChartNoAxesCombined") +
        row(
          "hmrcUpdates",
          "HMRC updates",
          "Public guidance and software changes",
          "Landmark",
        ) +
        row(
          "dates",
          "Self Assessment · 2025–26",
          "Review filing and payment dates",
          "CalendarDays",
        ) +
        row(
          "calc",
          "Estimate · 2026–27",
          "Sole trader • Income Tax and Class 4",
          "Receipt",
        )
      : "");
  modal(
    title,
    `<small>${regions[data.region]} · ${persistent() ? "Saved locally" : "Temporary session • use sample data"}</small><p>${uk ? tip[x] || "Check dates and rules with the source." : "Local organiser only. UK guidance is hidden. " + (tip[x] || "")}</p>` +
      (urgent
        ? card(
            "<h3>What to say</h3><p>I have nowhere safe to sleep tonight. Can you help me find somewhere safe? Please tell me what happens next.</p><small>Explain if children are with you, anyone needs care or it is unsafe to go home. Ask for an interpreter if needed.</small>" +
              btn("sayLife:0", "Translate a request", "Languages", "secondary"),
          ) + links
        : "") +
      tools +
      section(x === "exchange" ? "Local listings" : "My records") +
      items
        .map((r) =>
          row(
            "editLife:" + x + ":" + r.id,
            r.title,
            x === "exchange"
              ? [
                  r.values[0],
                  r.values[0] === "Sell" ? r.values[1] : "",
                  r.values[3],
                  r.values[4],
                ]
                  .filter(Boolean)
                  .join(" · ")
              : r.dates
                  .filter((d) => d[1])
                  .sort((a, b) => a[1].localeCompare(b[1]))
                  .map((d) => d.join(" · "))
                  .join(" / ") || "Edit details",
            "Pencil",
          ),
        )
        .join("") +
      go(
        "editLife:" + x,
        x === "exchange" ? "List an item" : "Add record",
        "Plus",
      ) +
      btn("review", "Review reminders", "CalendarDays", "secondary") +
      (!urgent && links ? section("Guidance") + links : "") +
      (["familylaw", "legacy", "housing"].includes(x)
        ? btn("life:rights", "Legal help", "Scale", "secondary")
        : "") +
      btn("profile", "Change region", "", "secondary"),
  );
}
function editLife(x, y, extra = []) {
  const r = records().find((v) => v.id === y),
    [fields, dates] = specs[x];
  const list = r?.dates || [...extra, ...dates.map((d) => [d, ""])];
  modal(
    r ? "Edit record" : "New record",
    (x === "incident"
      ? quiet() +
        "<p>Save only if safe. Anyone with workspace access can read this.</p>"
      : "") +
      form(
        "lifeForm",
        `<input type="hidden" name="type" value="${x}"><input type="hidden" name="uid" value="${y || ""}">` +
          field(
            "title",
            "Record name",
            r?.title ?? (extra.length ? "Self Assessment 2025–26" : ""),
            "text",
            'required maxlength="70"',
          ) +
          (x === "cover"
            ? select("policy", "Cover", policyTypes, r?.policy)
            : "") +
          fields
            .map((t, i) =>
              x === "exchange" && (i === 0 || i === 4)
                ? select("v" + i, t, i === 0 ? offers : states, r?.values[i])
                : field(
                    "v" + i,
                    t,
                    r?.values[i] || "",
                    x === "credit" && i === 2 ? "date" : "text",
                    'maxlength="160"',
                  ),
            )
            .join("") +
          `<label>Notes<textarea name="note" maxlength="2000">${safe(r?.note || "")}</textarea></label>` +
          list
            .map(
              ([t, d], i) =>
                field("d" + i, t, d, "date") +
                `<input type="hidden" name="label" value="${safe(t)}">`,
            )
            .join("") +
          field(
            "lead",
            "Days before each date",
            r?.lead ?? 7,
            "number",
            'min="0" max="365" required',
          ) +
          "<p>New dates go to Approvals. Changing a date removes its old linked reminder. Past dates stay on file.</p>",
        "Save record",
      ) +
      (r && x === "incident"
        ? btn(
            "summaryIncident:" + r.id,
            "Review incident summary",
            "FileWarning",
            "secondary",
          )
        : "") +
      (r && x === "exchange"
        ? btn(
            "market:card:" + r.id,
            "Preview saved item card",
            "Share2",
            "secondary",
          )
        : "") +
      (r && ["credit", "move"].includes(x)
        ? btn(
            "requestText:" + r.id,
            "Prepare draft from saved details",
            "Pencil",
            "secondary",
          )
        : "") +
      (r ? btn("dropLife:" + r.id, "Delete record", "Trash2", "danger") : "") +
      backLife(x),
  );
}
async function saveRecord(o, v) {
  let r = {
    type: o.type,
    region: data.region,
    id: o.uid || id(),
    title: o.title.trim(),
    policy: o.policy,
    note: o.note,
    lead: +o.lead,
    values: specs[o.type][0].map((_, i) => o["v" + i]),
    dates: v.getAll("label").map((t, i) => [t, o["d" + i]]),
  };
  if (!r.title) throw Error("Give this record a name.");
  if (r.type === "exchange") listing(r);
  for (const [, d] of r.dates) if (d) dateAt(d);
  const old = records().find((t) => t.id === r.id);
  const keep = (t) =>
    t.owner !== r.id ||
    t.done ||
    (old?.lead === r.lead &&
      old.title === r.title &&
      r.dates.some(([l, d]) => t.ref === [r.id, l, d].join("|")));
  data.pending = (data.pending || []).filter(keep);
  data.tasks = data.tasks.filter(keep);
  data.records = [r, ...records().filter((t) => t.id !== r.id)];
  const proposals = queueFor([r], data.tasks, data.pending);
  data.pending.push(...proposals.map((p) => ({ ...p, id: id() })));
  await commit("Record updated", null, true);
  return proposals.length ? action("review") : life(o.type);
}

async function askChief(q) {
  q = q.trim();
  if (!q) return action("voice");
  if (
    /\b(999|111)\b|emergency|domestic abuse|domestic violence|unsafe at home|partner (hit|hurt)|coercive control|in danger|not safe at home|scared of my partner/i.test(
      q,
    )
  ) {
    if ($("#ask input")) $("#ask input").value = "";
    return aid(
      /abuse|violence|unsafe|partner|coercive|not safe/i.test(q)
        ? "abuse"
        : "home",
    );
  }
  const protect = protectionIntent(q);
  if (protect) return helpPanel(protect);
  if (/free course|training|career|jobs?|benefits?|entitlement|homeless|housing help/i.test(q))
    return opportunityPanel();
  if (!/^(remind|schedule|book|define|translate)/i.test(q)) {
    for (const [key, test] of Object.entries({
      fuel: /fuel|top.?up|odometer|petrol|diesel|mileage|mpg/i,
      sub: /subscriptions?|cancel.*(gym|membership)|renewals?/i,
      offer:
        /grocer|shop deals|eating out|restaurant|promo|kids activities|places to go|gym|deals?/i,
      cash: /budget|needs and wants|save money|savings goal/i,
      support: /support net|helpers?/i,
      diary: /birthday|school run|daily run|family calendar|weekly activit/i,
    }))
      if (test.test(q)) return show6(key);
  }
  const plan = chief(q);
  if (plan.includes("housing")) return life("housing");
  if (plan[0] === "terms" && /^define /i.test(q)) return dictionary(q.slice(7));
  if (plan[0] === "translate" && /^translate /i.test(q))
    return translator(q.slice(10));
  if (plan.length > 1) return modal("Choose where to start", lifeGrid(plan));
  if (plan.length) return life(plan[0]);
  if (/approval/i.test(q)) return action("review");
  if (/read deadlines|import renewals/i.test(q)) return action("import");
  if (/weather/i.test(q)) return action("weather");
  if (/currency|exchange rate/i.test(q)) return action("currency");
  if (data.region <= 3 && !/remind|schedule/i.test(q)) {
    const key = topicFor(q, data.region);
    if (key) return guide(key);
    if (/household|family|children|parents/i.test(q)) return action("family");
  }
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
function browserSpeechRecognition() {
  return window.SpeechRecognition || window.webkitSpeechRecognition;
}
async function localBrowserSpeechAvailable() {
  const Recognition = browserSpeechRecognition();
  return !!(
    Recognition &&
    "processLocally" in Recognition.prototype &&
    Recognition.available &&
    (await Recognition.available({ langs: ["en-GB"], processLocally: true }).catch(
      () => "unavailable",
    )) === "available"
  );
}
function listenInBrowser() {
  return new Promise((resolve, reject) => {
    const Recognition = browserSpeechRecognition();
    if (!Recognition) return reject(Error("On-device speech recognition is unavailable."));
    const recognition = new Recognition();
    browserRecognition = recognition;
    recognition.lang = "en-GB";
    recognition.processLocally = true;
    recognition.continuous = false;
    recognition.interimResults = false;
    let settled = false;
    recognition.onerror = () => {
      if (!settled) {
        settled = true;
        reject(Error("No speech recognised"));
      }
    };
    recognition.onresult = (event) => {
      if (settled) return;
      settled = true;
      resolve(event.results[0][0].transcript);
    };
    recognition.onend = () => {
      browserRecognition = null;
      if (!settled) {
        settled = true;
        reject(Error("No speech recognised"));
      }
    };
    try {
      recognition.start();
    } catch (error) {
      settled = true;
      browserRecognition = null;
      reject(error);
    }
  });
}
function voiceReply(command) {
  const q = command.toLowerCase();
  if (/\b(999|111)\b|emergency|domestic abuse|unsafe at home|in danger/i.test(q))
    return "I opened the safety guidance. Please read the on-screen instructions and contact emergency services directly if there is immediate danger.";
  if (/\b(remind|schedule|book)\b/.test(q))
    return "I opened a reminder form. Check the details and save it when you are ready.";
  if (/budget|needs and wants|save money|savings goal/.test(q)) return "I opened your monthly budget.";
  if (/fuel|top.?up|odometer|petrol|diesel|mileage|mpg/.test(q)) return "I opened your fuel log.";
  if (/subscription|renewal/.test(q)) return "I opened your subscriptions.";
  if (/deal|grocer|restaurant|eating out|kids activities|places to go/.test(q)) return "I opened deals and outings. Check each source for current prices and availability.";
  if (/birthday|school run|family calendar|weekly activit/.test(q)) return "I opened your family calendar.";
  if (/approval/.test(q)) return "I opened your approval queue. Review each proposed action before approving it.";
  if (/deadline|renewal|import/.test(q)) return "I opened the deadline reader. Check each proposed date before saving it.";
  if (/weather/.test(q)) return "I opened the weather tool.";
  if (/currency|exchange rate/.test(q)) return "I opened the currency tool.";
  if (/translate|interpret/.test(q)) return "I opened translation. Check the wording before sharing it.";
  if (/define|dictionary|meaning/.test(q)) return "I opened the dictionary result.";
  if (/free course|training|career|jobs?|benefits?|entitlement|homeless|housing help/i.test(q)) return "I opened official course, work, housing and entitlement starting points for your region.";
  return "I opened the closest Equora tool. Review the information on screen before taking action.";
}
function speakAssistant(text) {
  if (native) return device.greet({ text });
  const speech = window.speechSynthesis;
  const voice = speech?.getVoices().find((item) => item.localService && /^en-/i.test(item.lang));
  if (!speech || !voice) return Promise.reject(Error("No local English speech voice is available."));
  return new Promise((resolve, reject) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    const timeout = setTimeout(() => {
      speech.cancel();
      reject(Error("Voice reply timed out."));
    }, 12000);
    utterance.onend = () => { clearTimeout(timeout); resolve(); };
    utterance.onerror = () => { clearTimeout(timeout); reject(Error("Voice reply unavailable.")); };
    speech.cancel();
    speech.speak(utterance);
  });
}
async function voiceSession(run) {
  while (voiceActive && run === voiceRun) {
    setVoiceState("listening", "Listening for a short on-device command. Tap Stop listening to pause.");
    let transcript;
    try {
      transcript = native ? (await device.listen()).text : await listenInBrowser();
    } catch (error) {
      if (!voiceActive || run !== voiceRun) return;
      if (/no speech|speech unavailable \((6|7)\)/i.test(error.message || "")) {
        setVoiceState("listening", "I did not catch that. I am still listening; try a short command.");
        await new Promise((resolve) => setTimeout(resolve, 500));
        continue;
      }
      stopVoice("Voice paused: " + (error.message || "microphone unavailable"));
      return;
    }
    if (!voiceActive || run !== voiceRun) return;
    transcript = String(transcript || "").trim().slice(0, 300);
    if (!transcript) continue;
    setVoiceState("thinking", "Understanding your command.", transcript);
    try {
      await askChief(transcript);
      if (!voiceActive || run !== voiceRun) return;
      setVoiceState("speaking", "Responding aloud and on screen.", transcript);
      try {
        await speakAssistant(voiceReply(transcript));
      } catch {
        setVoiceState("speaking", "The result is on screen; spoken reply is unavailable.", transcript);
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    } catch (error) {
      if (!voiceActive || run !== voiceRun) return;
      setVoiceState("speaking", "I could not complete that request. Check the message on screen.", transcript);
      try { await speakAssistant("I could not complete that request. Please check the message on screen."); } catch {}
    }
  }
}
function stopVoice(detail = "Voice off. Tap the Equora orb to start a private session.") {
  voiceActive = false;
  voiceRun++;
  browserRecognition?.abort?.();
  browserRecognition = null;
  if (native) {
    device.stopListening().catch(() => {});
    device.stopGreeting().catch(() => {});
  } else window.speechSynthesis?.cancel();
  setVoiceState("off", detail, "");
}
async function voice() {
  if (voiceActive) return stopVoice();
  if (locked || document.hidden) return;
  if (!native && !(await localBrowserSpeechAvailable()))
    return modal(
      "On-device speech",
      "<p>Offline English speech recognition is unavailable in this browser. Use the text field or your keyboard’s offline dictation. No audio has been sent.</p>" +
        btn("focus", "Type a request", "Pencil", "secondary"),
    );
  stopGreeting();
  voiceActive = true;
  voiceTranscript = "";
  const run = ++voiceRun;
  setVoiceState("listening", "Starting private on-device listening. Microphone access is required.");
  void voiceSession(run);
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
  const escapeICS = (s) =>
    String(s || "")
      .replace(/[\r\n]/g, " ")
      .replace(/([\\,;])/g, "\\$1");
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
      "LOCATION:" + escapeICS(t.where),
      "DESCRIPTION:" +
        escapeICS(
          [t.who, t.helper && "Helper " + t.helper, t.helpState]
            .filter(Boolean)
            .join(" • "),
        ),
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
  if (a === "aid") return aid(x, y);
  if (a === "guard") return helpPanel(x, y);
  if (a === "reveal") {
    const input = document.getElementById(x);
    if (!input?.closest(".credential")) return;
    const button = input.nextElementSibling;
    input.type = input.type === "password" ? "text" : "password";
    button.textContent = input.type === "text" ? "Hide" : "Show";
    button.setAttribute("aria-label", button.textContent + " " + input.labels[0].textContent.toLowerCase());
    return;
  }
  if (a === "retryStorage") return boot();
  if (a === "account") {
    if (locked) {
      if ($("#login")) return $("#login input").focus();
      if (fresh) return noAccount();
      return;
    }
    if (!persistent()) return noAccount();
    await save(data);
    return location.reload();
  }
  if (fresh && !persistent() && a === "signup") return setup();
  if (locked && fresh && a === "guest")
    return modal("Continue without saving", form("guestAge", birthField(), "Continue"));
  if (locked && a === "close") return close();
  if (locked) return;
  if (a === "connections" && persistent()) return linkedAccounts();
  if (["link", "unlink"].includes(a) && persistent() && availableProviders.includes(x)) {
    const linked = { ...data.linked };
    if (a === "link") {
      if (data.offline || linked[x]) return;
      const result = await providerIdentity(x);
      if (locked || !dialog.open) return;
      linked[x] = { subject: result.subject, issuer: result.issuer };
    } else delete linked[x];
    await save({ ...data, linked });
    data.linked = linked;
    return linkedAccounts();
  }
  if (a === "previewGreeting") return greet();
  if (a === "quietGreeting") return stopGreeting();
  if (a === "skipWelcome") {
    await save({ ...data, welcomeAsked: true });
    data.welcomeAsked = true;
    stopGreeting();
    return close();
  }
  if (a === "living" || a.endsWith("6")) return livingAction(a, x, y);
  if (nav.some((n) => n[0] === a)) {
    if (voiceActive) stopVoice("Voice paused because you left the Today screen.");
    page = a;
    close();
    filter = "";
    render();
    window.scrollTo(0, 0);
    return;
  }
  switch (a) {
    case "summaryIncident": {
      const r = records().find((t) => t.type === "incident" && t.id === x);
      if (!r) return;
      const text = [
        r.title,
        ...r.values.map((v, i) => (v ? specs.incident[0][i] + " — " + v : "")),
        r.note,
      ]
        .filter(Boolean)
        .join("\n");
      return modal(
        "Incident summary",
        quiet() +
          '<p>Saved details only. Check for identifying information before using an official form. Nothing has been sent. Edits here are temporary.</p><label>For review<textarea rows="9">' +
          safe(text) +
          "</textarea></label>" +
          listGuides("incident", data.region)
            .filter(([k]) => k.startsWith("police"))
            .map(([k, g]) =>
              row(
                "info:" + k,
                g.title,
                "Official reporting options",
                "ExternalLink",
              ),
            )
            .join("") +
          backLife("incident"),
      );
    }
    case "local":
      return prepLocal(x, y);
    case "geo":
      return mapAction(x);
    case "market": {
      if (x === "import")
        return modal(
          "Receive a card",
          form(
            "receive",
            '<p>Review the item before saving. The sender and item are unverified.</p><label>Item card<textarea name="item" maxlength="1500" required></textarea></label>',
            "Review",
          ),
        );
      if (x === "send") return handoff($("#itemText").value);
      const item = records().find((t) => t.id === y && t.type === "exchange");
      if (!item) return;
      return modal(
        "Preview shared card",
        `<p>Only the text below will be shared. Check for identifying details before choosing a recipient. Your notes and dates stay here.</p><textarea readonly id="itemText" rows="5">${safe(listing(item))}</textarea>` +
          go("market:send", "Choose recipient", "Share2") +
          backLife("exchange"),
      );
    }
    case "batch":
      return modal(
        "Plan updates",
        form(
          "batch",
          section("What changed?") +
            changes.map((t) => check("changed", t, false, t)).join("") +
            section("Who needs to know?") +
            senders.map((t) => check("senders", t, false, t)).join("") +
            field("due", "Follow up on", "", "date", "required") +
            "<p>Creates local drafts only. Your bank must confirm any payment change.</p>",
          "Prepare updates",
        ),
      );
    case "requestText":
      return modal(
        "Review draft",
        `<label>Fill in missing facts before use<textarea rows="9" id="words">${safe(makeDraft(records().find((r) => r.id === x)))}</textarea></label><p>Use a secure provider portal. Copying places text on the clipboard. Nothing is sent.</p>` +
          btn("copywords", "Copy draft", "Copy", "secondary"),
      );
    case "prep": {
      const p = household().people.find((t) => t.id === y);
      editLife(x);
      const el = $("#lifeForm").elements;
      el.title.value = p.label + " · " + skills.find((t) => t[0] === x)[1];
      el.v0.value = p.label;
      el.note.value = {
        schools:
          "Check catchment and admissions policy. Gather address proof, age evidence and any supporting documents. Record offer and appeal dates.",
        nursery:
          "Confirm funded hours, paid hours, meals, closure days and eligibility dates. Keep invoices. Check if support can be combined.",
        study:
          "Check residency, course offer, funding route, household evidence and adjustments. Record submission references.",
        leave:
          "Check employment requirements, expected date, notice and proof. Request written pay and leave dates.",
        health:
          "Check current exemption evidence. Confirm NHS costs and booking with the practice.",
      }[x];
      return;
    }
    case "fees":
      return modal(
        "Compare annual fees",
        form(
          "fees",
          [0, 1]
            .map(
              (i) =>
                section("Quote " + (i + 1)) +
                [
                  "Charged weeks or terms",
                  "Price per week or term",
                  "Annual extras",
                  "Confirmed annual support",
                ]
                  .map((t, j) =>
                    field(
                      "f" + i + j,
                      t,
                      j > 1 ? 0 : "",
                      "number",
                      'required min="0" step="' + (j ? ".01" : "1") + '"',
                    ),
                  )
                  .join(""),
            )
            .join(""),
          "Compare",
        ) + '<div id="prices" role="status"></div>',
      );
    case "life":
      return life(x);
    case "editLife":
      return editLife(x, y);
    case "dropLife":
      return modal(
        "Delete record?",
        "<p>Open linked reminders will also be removed. Completed plan items stay.</p>" +
          go("eraseLife:" + x, "Delete permanently"),
      );
    case "eraseLife": {
      const record = records().find((t) => t.id === x);
      data.records = records().filter((t) => t.id !== x);
      data.tasks = data.tasks.filter((t) => t.owner !== x || t.done);
      data.pending = (data.pending || []).filter((t) => t.owner !== x);
      await commit("Record deleted", null, true);
      return life(record.type);
    }
    case "hmrcUpdates": return taxUpdates();
    case "hmrcRefresh": return checkTaxUpdates();
    case "onsUpdates": return onsUpdates();
    case "onsRefresh": return checkOnsUpdates();
    case "onsPrices": return externalPlace("https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/consumerpriceinflation/latest");
    case "onsEarnings": return externalPlace("https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/bulletins/averageweeklyearningsingreatbritain/latest");
    case "hmrcAccount": return externalPlace(taxLogin);
    case "hmrcGuide": return externalPlace(guidance);
    case "hmrcLog": return externalPlace(changelog);
    case "hmrcWorkspace": return hmrcWorkspace();
    case "hmrcAuthorize": return beginHmrcAuthorization();
    case "hmrcSync": return syncHmrcObligations();
    case "hmrcPrepare": return hmrcVatPreparation();
    case "hmrcReconcile": return reconcileHmrc(x);
    case "hmrcAgent": return externalPlace("https://www.gov.uk/guidance/how-to-get-authorised-to-act-as-a-tax-agent-on-behalf-of-your-clients");
    case "hmrcDeveloper": return externalPlace("https://developer.service.hmrc.gov.uk/");
    case "hmrcCompanyRegister": return externalPlace(data.hmrc?.companyProfile?.source || "https://find-and-update.company-information.service.gov.uk/");
    case "dates":
      return modal(
        "2025–26 • Self Assessment",
        "<p>Standard dates only. Select applicable dates after checking your HMRC account. Check missed dates now.</p>" +
          form(
            "chooseDates",
            milestones
              .map(([d, t], i) => check("dates", d + " · " + t, false, i))
              .join(""),
            "Prepare record",
          ) +
          backLife("tax"),
      );
    case "calc":
      return modal(
        "2026–27 • " + regions[data.region],
        "<p>Estimate only. Enter annual taxable trading profit before your personal allowance. Assumes standard allowance, Class 4 due and no other income, pension adjustments, loans, reliefs or advance payments.</p>" +
          form(
            "estimate",
            field(
              "profit",
              "Profit in whole pounds",
              "",
              "number",
              'required min="0" max="100000"',
            ),
            "Estimate",
          ) +
          '<div role="status" id="figures"></div>' +
          backLife("tax"),
      );
    case "word":
      return translator(x + " — " + terms[x]);
    case "sayLife":
      return translator(phrases[x][0]);
    case "translateGuide":
      return translator(guides[x].blurb);
    case "info": {
      const g = guides[x];
      if (!g.area.includes(String(data.region))) return;
      return modal(
        g.title,
        `<p>${safe(g.blurb)}</p>` +
          (g.phone
            ? `<p>${g.phone} · Your number may be visible. Calls may appear in phone history.</p>` +
              go("ring:" + x, "Open phone app", "Phone")
            : "") +
          `<p>${new URL(g.url).host}</p>` +
          (data.offline
            ? btn("settings", "External links off · Settings", "", "secondary")
            : go("visitLife:" + x, "Go to source", "ExternalLink")) +
          btn("translateGuide:" + x, "Translate", "Languages", "secondary") +
          btn("draftLife:" + x, "Prepare an enquiry", "Pencil", "secondary") +
          backLife(g.section),
      );
    }
    case "draftLife":
      return modal(
        "Enquiry draft",
        `<p>Edit this before using it. Nothing has been sent.</p><label>Message<textarea id="words" rows="8">Hello, I need help with ${safe(guides[x].title)}. Please tell me which form I need, what evidence to give and when to apply. Can you confirm my next steps in writing?</textarea></label>` +
          btn("copywords", "Copy message", "Copy", "secondary") +
          btn("info:" + x, "Back", "", "secondary"),
      );
    case "ring":
      if (guides[x]?.phone)
        location.href = "tel:" + guides[x].phone.replace(/\s/g, "");
      return;
    case "visitLife": {
      if (data.offline) return;
      const url = guides[x].url;
      if (native) await Browser.open({ url });
      else window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    case "rotate":
    case "double": {
      const secret = a === "double" ? newFactor() : "";
      const pwd = (name, t) =>
        field(name, t, "", "password", 'required autocomplete="off"');
      return modal(
        "Protect your workspace",
        form(
          "rotate",
          pwd("current", "Current passphrase") +
            (needsFactor() ? pwd("oldkey", "Current separate key") : "") +
            pwd("next", "New passphrase · 12+ characters") +
            pwd("confirm", "Repeat new passphrase") +
            (secret
              ? `<p>Store this key separately. You need both secrets every time. Losing either locks you out permanently.</p><code style="display:block;overflow-wrap:anywhere;user-select:all" id="newSecret">${secret}</code>` +
                pwd("secret", "Re-enter the saved key")
              : ""),
          "Update encryption",
        ),
      );
    }
    case "receipts": {
      if (c?.n !== 0) return;
      if (c.verified)
        return modal(
          "Verified bill",
          `<p>${safe(c.verified.issuer)} · ${safe(c.verified.period)} · £${money(c.verified.pence)} · checked ${stamp(c.verified.checked * 1000)}</p>`,
        );
      if (!c.request) {
        c.request = {
          record: c.id,
          scheme: "uk-broadband-v1",
          ref: id(),
          created: Math.floor(Date.now() / 1000),
        };
        await save(data);
      }
      return modal(
        "Provider evidence",
        `<p>No enrolled provider yet. Only two signed receipts from the same trusted issuer can confirm a month. Do not enter account details.</p><label>Local request<textarea readonly>${safe(JSON.stringify(c.request))}</textarea></label>` +
          form(
            "proofPair",
            `<input type="hidden" name="id" value="${c.id}">` +
              field(
                "approval",
                "Signed approval",
                "",
                "text",
                'required maxlength="18000"',
              ) +
              field(
                "applied",
                "Signed full-month bill",
                "",
                "text",
                'required maxlength="18000"',
              ),
            "Verify locally",
          ),
      );
    }
    case "close":
      if ($("#welcome") || $("#prefs")) stopGreeting();
      return close();
    case "focus":
      close();
      return $("#ask input")?.focus();
    case "lock":
      stopVoice("Voice paused while the workspace is locked.");
      await save(data);
      return location.reload();
    case "contact":
      if (!persistent()) return;
      return modal("Email and phone", form("contact",
        "<p>Use either detail to log in on this device. Only your password and any enabled device check protect your workspace. These details are not published for caller ID.</p>" + contactFields(),
        "Save login details"));
    case "settings":
      return settings();
    case "companions":
      return companionSettings();
    case "setup":
      return setup();
    case "family":
    case "familytab":
      page = "family";
      familyTab = x || "My home";
      close();
      render();
      window.scrollTo(0, 0);
      return;
    case "familyedit":
      return familyEdit();
    case "person":
      return personEdit(x);
    case "forget":
      return modal(
        "Remove this person?",
        "<p>Saved worksheets and reminders stay in Applications and Plan. Delete those separately if needed.</p>" +
          go("forgetyes:" + x, "Remove person", "Trash2"),
      );
    case "forgetyes":
      household().people = household().people.filter((p) => p.id !== x);
      if (data.companions) delete data.companions[x];
      return commit("Person removed", "Guide refreshed");
    case "guide":
      return guide(x, y);
    case "gremind":
      return editor({}, "Check " + topics[x].title, "Application");
    case "speak": {
      const speech = window.speechSynthesis;
      if (speech?.speaking) {
        speech.cancel();
        return;
      }
      const local = speech
        ?.getVoices()
        .find((v) => v.localService && v.lang.startsWith("en"));
      if (!local)
        throw Error(
          "No local English voice available. Try the device screen reader.",
        );
      const t = topics[x],
        u = new SpeechSynthesisUtterance(t.title + ". " + t.why + " " + t.next);
      u.voice = local;
      u.lang = local.lang;
      u.rate = 0.87;
      speech.speak(u);
      return;
    }
    case "script":
      return helpScript(x);
    case "phrase":
      $("#words").value +=
        " " +
        {
          language: "Please arrange an interpreter for me.",
          access: "Please send an easy-read version in large print.",
          date: "What can I do if I need more time?",
        }[x];
      return;
    case "copywords": {
      const words = $("#words");
      try {
        await navigator.clipboard.writeText(words.value);
        $(".error").textContent = "Copied.";
      } catch {
        words.select();
        $(".error").textContent = "Text selected. Use Copy on your device.";
      }
      return;
    }
    case "call":
      return modal(
        "Call this helpline?",
        `<p>${safe(topics[x].title)} · UK ${safe(topics[x].phone)}. Your phone service may show your number.</p>${go("dial:" + x, "Open phone app", "Phone")}`,
      );
    case "dial":
      if (topics[x].phone)
        location.href = "tel:" + topics[x].phone.replace(/\s/g, "");
      return;
    case "gvisit":
      return modal(
        "External connection",
        data.offline
          ? "<p>External sites are blocked. The guide is available offline.</p>" +
              go("settings", "Connection settings")
          : "<p>Open " +
              safe(topics[x].url) +
              "? No answers are attached.</p>" +
              go("gopen:" + x, "Continue to site"),
      );
    case "gopen":
      if (!data.offline) {
        if (native) await Browser.open({ url: topics[x].url });
        else window.open(topics[x].url, "_blank", "noopener,noreferrer");
        close();
      }
      return;
    case "sheet":
      return worksheet(x, y);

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
        `<p>Creates an unencrypted calendar file with the titles, places, participants, helpers and next dates of open items in this range. Calculated money reminders cover up to 90 days. Your calendar may sync elsewhere.</p>${go("export", "Export .ics")}`,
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
          card(
            `<h2>${data.cases.filter((c) => c.verified).length}</h2>Provider-verified bills`,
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
  throw Error("This control is not available in the current Equora build. Return to Today or try another tool.");
}
async function handle(formEl) {
  const v = new FormData(formEl),
    o = Object.fromEntries(v);
  if (locked && !(fresh && ["create", "guestAge"].includes(formEl.id)) && !["login", "scanRisk", "guardBudget"].includes(formEl.id))
    return;
  switch (formEl.getAttribute("id")) {
    case "hmrcConfig": {
      if (!persistent()) throw Error("Protect this workspace before saving tax credentials.");
      if (!["personal", "business", "agent"].includes(o.accountType)) throw Error("Choose a valid HMRC account type.");
      if (!o.clientId.trim() || !o.clientSecret.trim()) throw Error("Enter the HMRC sandbox application client ID and secret.");
      data.hmrc = { ...(data.hmrc || {}), accountType: o.accountType, clientId: o.clientId.trim(), clientSecret: o.clientSecret.trim(), nino: o.nino.replaceAll(" ", "").toUpperCase(), vrn: o.vrn.replaceAll(" ", ""), auditConsent: !!o.auditConsent };
      await save(data);
      return hmrcWorkspace();
    }
    case "hmrcCode":
      return finishHmrcAuthorization(o.code);
    case "companyLookup": {
      if (!persistent()) throw Error("Protect this workspace before saving the Companies House API key.");
      data.hmrc = { ...(data.hmrc || {}), companyNumber: o.companyNumber.trim().toUpperCase(), companyApiKey: o.companyApiKey.trim() };
      await save(data);
      return checkCompanyFiling();
    }
    case "hmrcVatDraft": {
      const values = validateVatReturn(Object.fromEntries(Object.entries(o).filter(([key]) => key !== "periodKey").map(([key, value]) => [key, Number(value)])));
      const periodKey = o.periodKey;
      if (!periodKey) throw Error("Choose an open VAT return period.");
      data.hmrc.draft = values;
      data.hmrc.drafts ||= {};
      data.hmrc.drafts[periodKey] = values;
      data.hmrc.draftPeriodKey = periodKey;
      await save(data);
      return hmrcConfirmVat();
    }
    case "hmrcVatConfirm": {
      if (!o.declaration) throw Error("Confirm the VAT declaration after checking every figure.");
      const h = data.hmrc || {}, periodKey = h.draftPeriodKey;
      if (!periodKey || !h.draft) throw Error("Prepare and review the VAT return first.");
      let receipt;
      try {
        receipt = await hmrcAuthorized(({ token, headers }) => submitVatReturn({ vrn: h.vrn, periodKey, values: h.draft, confirmed: true, token, headers, request: hmrcApiRequest, agent: h.accountType === "agent" }));
      } catch (error) {
        if (error.status) throw error;
        throw Error("The network ended before Equora could confirm the submission. Refresh the HMRC return before trying again; do not resubmit until its status is checked.");
      }
      h.receipts ||= [];
      receipt.reconciliation = "Submission accepted; waiting for the HMRC return to become available for reconciliation.";
      h.receipts.push(receipt);
      h.receipts = h.receipts.slice(-50);
      delete h.draft;
      delete h.draftPeriodKey;
      await save(data);
      try {
        const observed = await hmrcAuthorized(({ token, headers }) => getVatReturn({ vrn: h.vrn, periodKey, token, headers, request: hmrcApiRequest }));
        const comparison = reconcileVatReturn(h.drafts?.[periodKey], observed);
        receipt.reconciliation = comparison.matched ? "HMRC return matches all nine saved boxes." : "Differences: " + Object.entries(comparison.differences).map(([key, amount]) => `${key} £${amount.toFixed(2)}`).join(", ");
        await save(data);
      } catch {
        // Submission already succeeded. Keep its receipt and let the user reconcile later.
      }
      return modal("VAT return submitted", `<p>HMRC accepted the request. Reference: ${safe(receipt.result.formBundleNumber || receipt.result.chargeRefNumber || "No reference returned")}</p><p>Submitted ${safe(new Date(receipt.submittedAt).toLocaleString("en-GB"))}.</p><p>${safe(receipt.reconciliation)}</p>${backLife("tax")}`);
    }
    case "pin":
      if (geo) {
        stopGeo(geo);
        resetPoint(geo);
        drawFix(geo, coordinates(+o.lat, +o.lng), null, null);
      }
      return;
    case "directions":
      if (o.origin && !geo?.point)
        throw Error("Select a starting point first.");
      return externalPlace(
        mapURL(
          "directions",
          o.origin ? geo.point : null,
          o.destination,
          o.travel,
        ),
      );
    case "receive": {
      const item = parseListing(o.item);
      editLife("exchange");
      const el = $("#lifeForm").elements;
      el.title.value = item.title;
      item.values.forEach((v, i) => (el["v" + i].value = v));
      el.note.value = "Received item • unverified";
      return;
    }
    case "gymCompare": {
      const r = gymCosts(o.v0, o.v1, o.v2, +o.v3, +o.v4);
      $("#gymResult").innerHTML = card(
        "<b>" +
          r.best +
          " · difference " +
          fmt(r.save) +
          "</b><p>Membership " +
          fmt(r.member) +
          " • Individual visits " +
          fmt(r.dropIn) +
          "</p>",
      );
      return;
    }
    case "watch6": {
      data.offerWatch = {
        days: o.days === "7 days" ? 7 : 1,
        group: o.group,
        words: o.words,
      };
      retryAt = 0;
      page = "home";
      await commit("Deal watch set", "Saved locally");
      void checkWatch();
      return;
    }
    case "save6":
      return save6(o);
    case "findRun6":
      return findRun6(o);
    case "guardBudget": {
      const pennies = [o.b0, o.b1, o.b2, o.b3].map((v) =>
        Math.round(Number(v) * 100),
      );
      const [income, ...costs] = pennies;
      const left = costs.reduce((m, v) => m - v, income);
      $("#balance").textContent =
        (left < 0 ? "Monthly shortfall £" : "Monthly balance £") +
        money(Math.abs(left)) +
        (left <= 0
          ? " • No spare money shown. Get free advice now."
          : " • Check missing costs. This is not a payment recommendation.");
      return;
    }
    case "lookupCaller":
    case "saveCaller": {
      const number = parseContact(o.number);
      if (!number) throw Error("Include the country calling code, starting with +.");
      const n = number.number.slice(1);
      if (formEl.id === "lookupCaller") {
        const result = $("#callerResult");
        const name = (await callerLabels())[n];
        result.textContent = name ? "Saved label: " + name : "No saved label for this number.";
        return;
      }
      if (!o.label.trim()) throw Error("Enter a caller name.");
      return changeCaller(n, o.label.trim());
    }
    case "testNumber":
      return checkNumber(phone(o.phone));
    case "safetyCheck": {
      const text = String(o.text || "").normalize("NFKC").toLowerCase();
      const immediate = safetySignal(text).urgent;
      return modal(immediate ? "Please get a person involved now" : "Keep talking to someone you trust",
        quiet() + (immediate ? "<p>These words may indicate urgent danger. Equora cannot tell what will happen. If anyone may be in immediate danger, call 999. For urgent mental health help in England, call 111 and choose the mental health option. You can also call Samaritans on 116 123.</p>" : "<p>No urgent phrase was matched. This does not mean everything is safe. If you are worried, contact someone you trust or a health professional.</p>") +
        call999 + row("aid:wellbeing", "Mental health support", "NHS 111, Samaritans and crisis text", "HeartHandshake") +
        (!locked ? btn("life:incident", "Make a private incident note", "FileText", "secondary") : "<p>Unlock to make a private note.</p>") + back);
    }
    case "scanRisk": {
      const hits = inspect(o.message);
      return rescue(
        hits.length ? "Pause and verify" : "No obvious match",
        (hits.length
          ? "<ul>" + hits.map((t) => "<li>" + t + "</li>").join("") + "</ul>"
          : "<p>This does not prove the message is genuine.</p>") +
          "<p>Do not click, reply, transfer money or share a code. Use a trusted number to check the request.</p>" +
          safetyRow("loss", "I shared details or paid") +
          safetyRow("report", "How to report") +
          safetyRow("text", "Check another message"),
      );
    }
    case "fees": {
      const totals = [0, 1].map((i) =>
        cost(
          ...[0, 1, 2, 3].map((j) =>
            Math.round(+o["f" + i + j] * (j ? 100 : 1)),
          ),
        ),
      );
      $("#prices").textContent =
        totals
          .map((m, i) => "Quote " + (i + 1) + " · " + money(m))
          .join(" / ") +
        " · Annual difference " +
        money(Math.abs(totals[0] - totals[1])) +
        " " +
        packs[data.region].currency;
      return;
    }
    case "batch": {
      const list = v.getAll("senders"),
        fields = v.getAll("changed").join(", ");
      if (!fields || !list.length)
        throw Error("Choose changes and recipients.");
      if (dateAt(o.due, 23) <= new Date())
        throw Error("Choose a future follow-up.");
      const batch = list
        .map((name) => ({
          id: id(),
          type: "move",
          region: data.region,
          title: name + " · " + fields,
          lead: 0,
          values: [name, fields, "", "Prepared"],
          dates: [
            ["Send by", ""],
            ["Check receipt", o.due],
            ["Redirect ends", ""],
          ],
          note: "Use the official service. Keep the receipt and check the change.",
        }))
        .filter(
          (t) =>
            !records().some(
              (r) =>
                r.region === t.region &&
                r.type === "move" &&
                r.title === t.title &&
                r.dates[1][1] === o.due,
            ),
        );
      if (!batch.length) throw Error("Already prepared for this date.");
      data.pending ??= [];
      data.pending.push(
        ...queueFor(batch, data.tasks, data.pending).map((p) => ({
          ...p,
          id: id(),
        })),
      );
      data.records = [...batch, ...records()];
      await commit("Updates prepared", null);
      return life("move");
    }
    case "lifeForm":
      return saveRecord(o, v);
    case "define":
      return dictionary(o.word.trim());
    case "translate":
      return translateLocal(o);
    case "chooseDates": {
      const items = v
        .getAll("dates")
        .map((i) => [milestones[i][1], milestones[i][0]]);
      if (!items.length) throw Error("Select at least one date.");
      return editLife("tax", null, items);
    }
    case "estimate": {
      const m = estimate(+o.profit, data.region);
      $("#figures").innerHTML = card(
        `<p>Income Tax £${money(m.tax)}<br>Class 4 £${money(m.ni)}</p><h3>Total £${money(m.total)}</h3><p>Monthly reserve £${money(m.monthly)}</p>`,
      );
      return;
    }
    case "rotate": {
      if (o.next !== o.confirm) throw Error("Passwords must match");
      if ($("#newSecret") && $("#newSecret").textContent !== o.secret)
        throw Error("Key does not match");
      await rotate(
        data,
        o.current,
        o.oldkey,
        o.next,
        o.secret || o.oldkey || "",
      );
      return location.reload();
    }
    case "proofPair": {
      const c = data.cases.find((t) => t.id === o.id);
      const result = await verifyPair(
        c.request,
        o.approval,
        o.applied,
        data.used,
      );
      c.verified = { ...result, approval: o.approval, bill: o.applied };
      (data.used ??= []).push(...result.ids);
      return commit("Verified broadband bill", "Provider signatures checked");
    }
    case "guestAge":
      if (!fresh || !locked || persistent()) return;
      checkAge(o.birth);
      data.ageLimit = minimumAge;
      locked = false;
      close();
      return render();
    case "login": {
      const check = needsAge();
      if (check) checkAge(o.birth);
      const verified = o.method && linkedProviders().includes(o.method)
        ? await providerIdentity(o.method) : undefined;
      try {
        data = await unlock(o.pass, o.key, o.identifier, check, verified);
      } catch {
        throw Error("Unable to unlock. Check your details or use Sign up on this device.");
      }
      if (check) {
        data.ageLimit = minimumAge;
        try {
          await save(data);
        } catch {
          location.reload();
          return;
        }
      }
      locked = false;
      if (native && data.notify)
        await alerts(data).catch(() => toast("Check reminder permissions"));
      lastActive = Date.now();
      render();
      return welcomeBack();
    }
    case "contact": {
      if (!persistent()) return;
      const contact = contactDetails(o);
      await save({ ...data, contact });
      data.contact = contact;
      close();
      return toast("Login details saved on this device");
    }
    case "create": {
      if (!(data.ageLimit >= minimumAge)) checkAge(o.birth);
      const contact = contactDetails(o);
      if (o.pass !== o.again) throw Error("Passwords must match");
      if (o.bio) {
        try {
          await biometric();
        } catch {
          throw Error("Device check cancelled or unavailable. Retry or uncheck the device option.");
        }
      }
      await enable(o.pass, { ...data, ageLimit: minimumAge, contact, bio: !!o.bio });
      data.ageLimit = minimumAge;
      data.contact = contact;
      data.bio = !!o.bio;
      locked = false;
      lastActive = Date.now();
      await commit("Local saving enabled", "Encrypted locally");
      return welcomeBack();
    }
    case "ask":
      return askChief(o.q);
    case "famform":
      Object.assign(household(), {
        relation: relationships.indexOf(o.relation),
        low: !!o.low,
        pregnant: !!o.pregnant,
        wind: !!o.wind,
        adopt: !!o.adopt,
        foster: !!o.foster,
      });
      return commit("Household updated", "Guide refreshed");
    case "personform": {
      const members = household().people;
      const label = o.label.trim();
      if (
        !label ||
        members.some(
          (p) => p.id !== o.id && p.label.toLowerCase() === label.toLowerCase(),
        )
      )
        throw Error("Use a different nickname for each person.");
      const person = {
        id: o.id || id(),
        label,
        age: +o.age,
        young: o.young === "1",
        role: familyRoles.indexOf(o.role),
        placement: placements.indexOf(o.placement),
        parent: !!o.parent,
        outside: !!o.outside,
        needs: !!o.needs,
        pension: !!o.pension,
        education: !!o.education,
        hours: hourBands.indexOf(o.hours),
        status: statuses.indexOf(o.status),
      };
      const index = members.findIndex((p) => p.id === person.id);
      if (index < 0) members.push(person);
      else members[index] = person;
      return commit("Household updated", "Guide refreshed");
    }
    case "prep": {
      const t = topics[o.topic],
        p = household().people.find((e) => e.id === o.who);
      const key = o.topic + ":" + o.who;
      if (o.notify && !o.due)
        throw Error("Enter a reply date or untick the reminder.");
      if (o.notify && Date.parse(o.due + "T09:00") <= Date.now())
        throw Error(
          "That reminder has passed. Untick the reminder and check the deadline now.",
        );
      const c = {
        id: id(),
        guideKey: key,
        area: data.region,
        title: t.title + (p ? " · " + p.label : ""),
        stage: "Ready for review",
        note: [
          o.summary,
          o.when && "Change date – " + o.when,
          o.proof && "Evidence – " + o.proof,
          o.ask && "Ask – " + o.ask,
          o.due && "Reply by " + o.due,
        ]
          .filter(Boolean)
          .join("\n"),
      };
      if (o.notify) {
        data.pending ??= [];
        data.pending.push({
          id: id(),
          title: "Check reply deadline · " + t.title,
          at: new Date(o.due + "T09:00").toISOString(),
          kind: "Application",
        });
      }
      data.cases.unshift(c);
      await commit("Worksheet prepared");
      return showCase(c);
    }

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
      else data.tasks[i] = { ...data.tasks[i], ...item };
      period = "All";
      page = "plan";
      return commit(
        "Plan item saved",
        persistent() ? "Saved" : "Temporary item · Enable saving in Settings",
        true,
      );
    }
    case "welcome": {
      if (o.notify) await requestAlerts();
      const next = { ...data, greet: !!o.greet, notify: !!o.notify, welcomeAsked: true };
      await save(next);
      data = next;
      close();
      stopGreeting();
      if (data.greet) greet().catch(() => toast("Check your device voice settings."));
      await alerts(data);
      return toast("Preferences saved. Change them anytime in Settings.");
    }
    case "prefs":
      if ((o.bio || o.notify) && !persistent())
        throw Error("Enable local saving before device options");
      if (o.bio && !data.bio) await biometric();
      if (o.notify) await requestAlerts();
      stopGreeting();
      Object.assign(data, {
        language: o.language,
        mode: o.mode,
        color: o.color,
        size: +o.size,
        offline: !!o.offline,
        bold: !!o.bold,
        greet: !!o.greet,
        welcomeAsked: true,
        notify: !!o.notify,
        bio: !!o.bio,
      });
      await commit("Preferences updated", "Settings applied");
      if (native && persistent()) await alerts(data);
      return;
    case "companionForm": {
      const assignments = { self: "Do not show pet" };
      const profiles = [{ id: "self", field: "companion_self" }, ...household().people.map((person) => ({
        id: person.id,
        field: "companion_" + person.id,
      }))];
      for (const profile of profiles) {
        const value = v.get(profile.field);
        assignments[profile.id] = companionPets.some((pet) => pet.name === value)
          ? value
          : "Do not show pet";
      }
      data.companions = assignments;
      return commit("Companion choices updated", persistent() ? "Saved in encrypted workspace" : "Saved for this session");
    }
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
  throw Error("This control is not available in the current Equora build. Return to Today or try another tool.");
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
  if (a?.dataset.a === "aid:hide") return aid("hide");
  if (a) run(() => action(a.dataset.a));
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  const formEl = e.target;
  run(async () => {
    const button = formEl.querySelector('button[type="submit"]');
    const access = ["login", "create", "welcome", "prefs"].includes(formEl.id) && button;
    const label = access && button.innerHTML;
    if (access) {
      button.disabled = true;
      button.textContent = formEl.id === "login" ? "Unlocking…" : formEl.id === "create" ? "Protecting workspace…" : "Saving choices…";
    }
    try {
      await handle(formEl);
    } finally {
      if (access && button.isConnected) {
        button.disabled = false;
        button.innerHTML = label;
      }
    }
  });
});
document.addEventListener("input", (e) => {
  if (e.target.id === "itemFilter") {
    const q = e.target.value.toLowerCase().trim();
    for (const el of dialog.querySelectorAll(
      '[data-a^="editLife:exchange:"]',
    )) {
      el.style.display = el.textContent.toLowerCase().includes(q) ? "" : "none";
    }
  }
  if (e.target.name === "snippet") {
    let r = billTotal(e.target.value),
      el = e.target.form.elements;
    el.n2.value = r?.value || "";
    if (r) el.currency.value = r.currency;
    $("#parse").textContent = r
      ? "One total found. Review it below."
      : "No unique labelled total. Enter it manually.";
  }
  const formEl = e.target.form;
  if (["create", "contact"].includes(formEl?.id)) {
    const fields = formEl.elements;
    if (["mobile", "country"].includes(e.target.name)) {
      const number = parseContact(fields.mobile.value, fields.country.value);
      if (number && /^[+]|^00/.test(fields.mobile.value.trim()))
        fields.country.value = number.country || "";
      $("#phoneHint").textContent = number ? number.formatInternational() : "Check the country and enter the full number.";
    }
    if (fields.again && ["pass", "again"].includes(e.target.name)) {
      const first = fields.pass.value;
      $("#matchHint").textContent = first.length < 12 ? "Use at least 12 characters." :
        !fields.again.value ? "Repeat your password." :
        first === fields.again.value ? "Passwords match." : "Passwords do not match.";
    }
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
document.addEventListener("visibilitychange", () => {
  if (
    !document.hidden &&
    persistent() &&
    !locked &&
    Date.now() - lastActive >= 180000
  ) {
    locked = true;
    location.reload();
  }
});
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
  const due = [
    ...data.tasks,
    ...financeDates(entries(), today6(), today6()),
    ...data.tasks
      .filter(
        (t) =>
          !t.done &&
          +t.lead &&
          shift(local(t.at).slice(0, 10), -t.lead) === today6(),
      )
      .map((t) => ({
        ...t,
        at: atDay(today6()).toISOString(),
        id: t.id + "-early",
      })),
  ].find(
    (t) =>
      !t.done && +new Date(t.at) <= Date.now() && !announced.has(t.id + t.at),
  );
  if (due) {
    announced.add(due.id + due.at);
    toast("A plan item is due. Check Plan.");
  }
}, 15000);
let fresh = false, authName = "";
async function boot() {
  document.body.classList.add("entering");
  theme();
  $("header").innerHTML = btn("account", '<span class="mark">' + icon("Orbit") + '</span>Equora', "", "logo", "Equora · Log in");
  main.innerHTML = `<div class="entry">
    <div class="orb" aria-hidden="true"><canvas></canvas></div>
    <div id="access"><p role="status">Checking local storage…</p></div>
    ${emergencyButtons()}</div>`;
  paint();
  safeOrb($(".orb"));
  const access = $("#access");
  try {
    const saved = await read();
    authName = await deviceAuthName();
    if (Capacitor.getPlatform() === "ios") {
      const result = await device.providers().catch(() => ({ providers: [] }));
      availableProviders = result.providers.filter(id => Object.hasOwn(socialNames, id));
    }
    fresh = !saved;
    const title = saved ? "Log in" : "Welcome to Equora";
    document.title = (saved ? "Log in" : "Sign up") + " · Equora";
    access.innerHTML = `<h1>${title}</h1>` + (saved
      ? `<p>Unlock your workspace on this device.</p>` +
        form("login", (needsAge() ? birthField() : "") + loginMethods() + (hasProfile() ? field("identifier", "Email or phone number", "", "text",
          'required autocomplete="username" autocapitalize="none" spellcheck="false"') : "") +
          passwordField("pass", "Password") +
          (needsFactor() ? field("key", "Separate key", "", "password", 'required autocomplete="off"') : ""),
          icon("LockKeyhole") + "Log in") +
        (authName ? `<small>${icon("Fingerprint")} If enabled, ${authName} or your device passcode comes next.</small>` : "")
      : `<h2>Choose how to start</h2><p>Sign up creates a new encrypted workspace on this device. Log in opens an existing workspace here.</p>` +
        go("signup", "Sign up", "LockKeyhole") +
        btn("account", "Log in", "", "secondary") +
        btn("guest", "Continue without saving", "", "link"));
    paint();
  } catch (error) {
    const reason = String(error?.message || "").replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, 180);
    access.innerHTML = '<h1>Storage could not open</h1><p role="alert">Equora could not read its local workspace. Your saved data has not been deleted.</p>' +
      (reason ? '<small class="storage-reason">' + safe(reason) + '</small>' : "") +
      btn("retryStorage", "Try again", "RefreshCw", "primary") +
      btn("guest", "Continue without saving", "", "secondary");
    paint();
  }
}
boot();
document.addEventListener(
  "pointermove",
  (e) => {
    if (
      e.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const tile = e.target.closest(".tile,.line,.logo");
    if (!tile) return;
    const b = tile.getBoundingClientRect();
    tile.style.setProperty(
      "--rx",
      (0.5 - (e.clientY - b.top) / b.height) * 31 + "deg",
    );
    tile.style.setProperty(
      "--ry",
      ((e.clientX - b.left) / b.width - 0.5) * 44 + "deg",
    );
  },
  { passive: true },
);

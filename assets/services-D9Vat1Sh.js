function __vite_legacy_guard() {
  import.meta.url;
  import("_").catch(() => 1);
  (async function* () {
  })().next();
}
;
import "./modulepreload-polyfill-DaKOjhqt.js";
import { i as installVitePreloadRecovery, a as initializeLanguageSelector, b as initializeAppInstallation, c as initializeTheme, d as toggleThemeMode, t as translate, e as isDark, f as showSetupCard, s as setOfflineBanner } from "./offline-banner-WF-gBRW1.js";
import { s as supabase, r as resolveBootUser } from "./supabase-D6o4bOde.js";
import { s as saveSchoolSwitches, a as saveHostelPaymentSettings, b as addHostel, c as addRoom, d as addMealPlan, r as requestMealSubscription, l as loadCampusServices, i as isCampusServicesMissing, e as isCampusServicesAccessDenied, F as FOUND_KINDS, K as KEPT_PLACES, f as loadMyBedRequests, g as loadBedRequestsForSchool, h as loadPrayerRequests, j as loadHostelAvailability, k as cancelMealSubscription, m as reviewMealSubscription, n as normalizeSchool, o as reviewHostelPayment, p as decideBed, q as answerPrayerRequest, t as foundKindLabel, u as keptPlaceLabel, v as resolveFoundPhoto, w as updateHostelRoom, x as submitHostelPayment, y as cancelBedRequest, z as bookHostelRoom, A as loadMealSubscriptions, B as setFoundItemResult, C as markFoundItemSeen, D as loadMyFoundItems, E as loadMyFoundReports, G as loadSchoolFoundItems, H as isFoundItemsMissing, I as addChaplaincyEvent, J as sendPrayerRequest, L as reportFoundItem, M as clearCampusServices } from "./found-items-Cqp0YZpq.js";
import "./preload-helper-BsroaPdf.js";
import "./index-1ExBtk0x.js";
import "./offline-store-DjoQFWCz.js";
const ENGINE_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js";
const SCAN_WIDTH = 1800;
const LOAD_TIMEOUT_MS = 9e4;
const SCAN_TIMEOUT_MS = 12e4;
const LABELLED = [
  /(?:^|[^A-Z])(?:ADM|ADMISSION|NIM|NUM|NUMBER|NO)[.\s]*[:-]\s*([A-Z][A-Z0-9./-]{5,34})/g,
  /(?:^|[^A-Z])(?:ADM|REG|REGISTR|INDEX|ROLL|MATRIC|ENROLL|SERIAL|COURSE)[A-Z.\s]{0,10}[:-]?\s*([A-Z][A-Z0-9./-]{5,34})/g
];
const NOT_A_NUMBER = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
  "MON",
  "TUE",
  "WED",
  "THU",
  "FRI",
  "SAT",
  "SUN",
  "TO",
  "TILL",
  "UNTIL",
  "FROM",
  "VALID",
  "EXPIRY",
  "DATE",
  "YEAR",
  "SEM",
  "TERM"
];
let enginePromise = null;
function engine() {
  if (!enginePromise) {
    enginePromise = new Promise((resolve, reject) => {
      if (window.Tesseract) {
        resolve(window.Tesseract);
        return;
      }
      const script = document.createElement("script");
      script.src = ENGINE_URL;
      script.async = true;
      script.onload = () => {
        if (window.Tesseract) resolve(window.Tesseract);
        else reject(new Error("The reader did not start."));
      };
      script.onerror = () => reject(new Error("The reader could not be downloaded."));
      window.setTimeout(() => reject(new Error("The reader took too long to download.")), LOAD_TIMEOUT_MS);
      document.head.appendChild(script);
    }).catch((error) => {
      enginePromise = null;
      throw error;
    });
  }
  return enginePromise;
}
async function preprocess(file) {
  const bitmap = await window.createImageBitmap(file);
  const ratio = Math.min(1, SCAN_WIDTH / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * ratio));
  const height = Math.max(1, Math.round(bitmap.height * ratio));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const image = context.getImageData(0, 0, width, height);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    let grey = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
    grey = grey < 96 ? 0 : grey > 190 ? 255 : (grey - 96) * (255 / 94);
    data[i] = data[i + 1] = data[i + 2] = grey;
  }
  context.putImageData(image, 0, 0);
  return canvas;
}
function cleanRun(raw) {
  return raw.replace(/[.\- ]+/g, "/").replace(/\/{2,}/g, "/").replace(/^\/+|\/+$/g, "");
}
function usable(token) {
  if (token.length < 6 || token.length > 32) return false;
  if (!token.includes("/")) return false;
  if ((token.match(/\d/g) || []).length < 5) return false;
  return !token.split("/").some((group) => NOT_A_NUMBER.includes(group));
}
function score(token, isLabelled) {
  let value = isLabelled ? 60 : 0;
  const groups = token.split("/");
  value += Math.min(groups.length, 5) * 6;
  if (/^[A-Z]{1,4}\//.test(token)) value += 12;
  const digits = (token.match(/\d/g) || []).length;
  value -= Math.abs(digits - 8);
  if (/\d{4}/.test(token)) value += 6;
  return value;
}
function numberCandidates(text) {
  const lines = String(text || "").toUpperCase().split(/\n+/);
  const best = /* @__PURE__ */ new Map();
  const offer = (raw, isLabelled) => {
    const token = cleanRun(raw);
    if (!usable(token)) return;
    const value = score(token, isLabelled);
    if (!best.has(token) || best.get(token) < value) best.set(token, value);
  };
  for (const line of lines) {
    for (const pattern of LABELLED) {
      pattern.lastIndex = 0;
      let match = pattern.exec(line);
      while (match) {
        offer(match[1], true);
        match = pattern.exec(line);
      }
    }
    for (const raw of line.match(/[A-Z0-9][A-Z0-9./-]{4,34}[A-Z0-9]/g) || []) offer(raw, false);
  }
  return [...best.entries()].sort((a, b) => b[1] - a[1]).map((entry) => entry[0]);
}
async function nativeText(file) {
  if (typeof window.TextDetector !== "function") return "";
  let bitmap = null;
  try {
    bitmap = await window.createImageBitmap(file);
    const blocks = await new window.TextDetector({ mode: "single" }).detect(bitmap);
    if (!Array.isArray(blocks) || !blocks.length) return "";
    return blocks.slice().sort((a, b) => {
      var _a, _b, _c, _d;
      return (((_b = (_a = a.boundingBox) == null ? void 0 : _a.origin) == null ? void 0 : _b.y) || 0) - (((_d = (_c = b.boundingBox) == null ? void 0 : _c.origin) == null ? void 0 : _d.y) || 0);
    }).map((block) => String((block == null ? void 0 : block.rawValue) || "")).join("\n");
  } catch (error) {
    console.warn("The on-device text reader could not be used:", error);
    return "";
  } finally {
    bitmap == null ? void 0 : bitmap.close();
  }
}
function withDeadline(promise, ms, message) {
  let timer;
  return Promise.race([
    promise.then((value) => {
      clearTimeout(timer);
      return value;
    }),
    new Promise((_, reject) => {
      timer = window.setTimeout(() => reject(new Error(message)), ms);
    })
  ]);
}
async function readNumberFromPhoto(file, onStage = () => {
}) {
  if (!file) return { ok: false, message: "Take a photo of the document first." };
  const text = [];
  const pooled = await nativeText(file).catch(() => "");
  const onDevice = numberCandidates(pooled);
  if (onDevice.length) return { ok: true, number: onDevice[0], native: true };
  text.push(pooled);
  onStage("engine");
  let worker = null;
  try {
    const Tesseract = await engine();
    const canvas = await preprocess(file).catch(() => null);
    onStage("read");
    worker = await withDeadline(
      Tesseract.createWorker("eng", 1, { logger: () => {
      } }),
      LOAD_TIMEOUT_MS,
      "The reader took too long to start."
    );
    const { data } = await withDeadline(
      worker.recognize(canvas || file),
      SCAN_TIMEOUT_MS,
      "The reader took too long over this photo."
    );
    text.push(String((data == null ? void 0 : data.text) || ""));
  } catch (error) {
    console.warn("The photograph could not be read:", error);
    const message = String((error == null ? void 0 : error.message) || "");
    return {
      ok: false,
      message: /download|network|start|too long/i.test(message) ? "The reader could not be loaded. Check your connection and type the number." : "The number could not be read from this photo. Type it as it is printed."
    };
  } finally {
    if (worker) worker.terminate().catch(() => {
    });
  }
  const found = numberCandidates(text.join("\n"));
  if (found.length) return { ok: true, number: found[0] };
  return { ok: false, message: "Nothing on that photo looks like a registration number. Type it yourself." };
}
const clearPreloadRetry = installVitePreloadRecovery();
initializeLanguageSelector();
initializeAppInstallation();
const $ = (id) => document.getElementById(id);
const themeToggle = $("theme-toggle");
function renderThemeLabel() {
  themeToggle.textContent = translate(isDark() ? "☀️ Day Mode" : "🌙 Night Mode");
  themeToggle.setAttribute("aria-pressed", String(isDark()));
}
initializeTheme(renderThemeLabel);
themeToggle.addEventListener("click", () => {
  toggleThemeMode();
  renderThemeLabel();
});
const DEPARTMENTS = [
  { key: "accommodation", label: "🏠 Hostels", section: "bed-section" },
  { key: "catering", label: "🍽 Catering", section: "catering-section" },
  { key: "chaplaincy", label: "✝ Chaplaincy", section: "chaplaincy-section" }
];
const WEEKDAYS = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
let user = null;
let profile = null;
let school = "";
let pack = null;
let packReady = false;
let hostelGenderFilter = "";
let selectedHostelId = "";
let myBeds = [];
let officeBeds = [];
let myMealSubscriptions = [];
let officeMealSubscriptions = [];
let roomAvailability = /* @__PURE__ */ new Map();
let roomAvailabilityReady = false;
let prayers = [];
let myFounds = [];
let myReports = [];
let deskFounds = [];
function state(message) {
  const element = $("page-status");
  element.textContent = translate(message);
  element.hidden = !message;
}
function setStatus(element, message, kind = "") {
  element.textContent = translate(message);
  element.className = "status ".concat(kind).trim();
}
function loadFailed(message) {
  state(message);
  $("none-panel").hidden = true;
  $("dept-chips").hidden = true;
  DEPARTMENTS.forEach((department) => {
    $(department.section).hidden = true;
  });
}
function moneyOf(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0) return "";
  return "KES ".concat(amount.toLocaleString("en-KE"));
}
function suggestedSemester() {
  const now = /* @__PURE__ */ new Date();
  const year = now.getFullYear();
  return now.getMonth() >= 7 ? "".concat(year, "/").concat(year + 1, "-1") : "".concat(year - 1, "/").concat(year, "-2");
}
const GENDER_LABELS = { men: "Men", women: "Women", mixed: "Mixed" };
const BED_STATUS = {
  pending: "waiting for the office",
  approved: "booked",
  rejected: "refused",
  cancelled: "withdrawn"
};
const MEAL_KINDS = {
  full: "Three meals a day",
  half: "Two meals a day",
  light: "One meal a day",
  self_catering: "Self catering",
  other: "Other"
};
const EVENT_KINDS = {
  chapel: "Chapel service",
  crusade: "Crusade",
  prayer: "Prayer meeting",
  fellowship: "Fellowship",
  service: "Worship service",
  retreat: "Retreat",
  other: "Something else"
};
const REQUEST_KINDS = {
  prayer: "A prayer",
  counsel: "Someone to talk to",
  thanksgiving: "Thanks",
  other: "Something else"
};
function isOffice() {
  if (!profile) return false;
  if (profile.role === "admin") return true;
  const sameSchool = normalizeSchool(profile.university) === normalizeSchool(school);
  return sameSchool && (profile.role === "lecturer" || profile.role === "security") && profile.employment_status !== "passive";
}
function isHousingOffice() {
  if (!profile) return false;
  if (profile.role === "admin") return true;
  return normalizeSchool(profile.university) === normalizeSchool(school) && (profile.staff_titles || []).includes("housing_officer") && profile.employment_status !== "passive";
}
function isChaplain() {
  if (!profile) return false;
  if (profile.role === "admin") return true;
  return profile.role === "chaplain" && normalizeSchool(profile.university) === normalizeSchool(school);
}
function renderChips() {
  const row = $("dept-chips");
  if (!packReady) {
    row.hidden = true;
    return;
  }
  const open = DEPARTMENTS.filter((department) => {
    var _a;
    return Boolean((_a = pack == null ? void 0 : pack.switches) == null ? void 0 : _a[department.key]);
  });
  row.hidden = !open.length;
  row.replaceChildren(...open.map((department) => {
    const chip = document.createElement("a");
    chip.className = "dept-chip on";
    chip.href = "#".concat(department.section);
    chip.textContent = translate(department.label);
    return chip;
  }));
  DEPARTMENTS.forEach((department) => {
    $(department.section).hidden = !open.some((item) => item.key === department.key);
  });
  $("none-panel").hidden = Boolean(pack == null ? void 0 : pack.switches) && open.length > 0;
}
function bedRow(bed) {
  const card = document.createElement("div");
  card.className = "uni-card";
  const head = document.createElement("div");
  head.className = "uni-head";
  const name = document.createElement("h3");
  name.className = "uni-name";
  name.textContent = "".concat(bed.hostel_name || bed.hostel || "—", " · ").concat(bed.room_label || bed.room);
  const meta = document.createElement("span");
  meta.className = "uni-meta";
  meta.textContent = "".concat(bed.semester, " · ").concat(translate(BED_STATUS[bed.status] || "waiting for the office"));
  head.append(name, meta);
  card.appendChild(head);
  if (bed.request_note) {
    const note = document.createElement("p");
    note.className = "uni-note";
    note.textContent = bed.request_note;
    card.appendChild(note);
  }
  if (bed.decision_note) {
    const note = document.createElement("p");
    note.className = "uni-note";
    note.textContent = "".concat(translate("The office said"), ": ").concat(bed.decision_note);
    card.appendChild(note);
  }
  const payment = bed.payment_details || {};
  if (payment.paybill_number || payment.bank_account_number) {
    const details = document.createElement("p");
    details.className = "uni-note";
    const lines = [];
    if (payment.paybill_number) lines.push("Paybill: ".concat(payment.paybill_number).concat(payment.paybill_account_hint ? " · Account: ".concat(payment.paybill_account_hint) : ""));
    if (payment.bank_account_number) lines.push("Bank: ".concat([payment.bank_name, payment.bank_branch, payment.bank_account_name, payment.bank_account_number].filter(Boolean).join(" · ")));
    if (payment.note) lines.push(payment.note);
    details.textContent = "University payment details · ".concat(lines.join(" | "));
    card.appendChild(details);
  }
  const paymentState = document.createElement("p");
  paymentState.className = "uni-note";
  paymentState.textContent = "Payment: ".concat(translate({ instructions_sent: "awaiting your payment", submitted: "reference submitted for review", verified: "verified by the housing office", rejected: "reference needs correction" }[bed.payment_status] || bed.payment_status || "not submitted"));
  card.appendChild(paymentState);
  if (bed.payment_reference) {
    const reference = document.createElement("p");
    reference.className = "uni-note";
    reference.textContent = "Payment reference: ".concat(bed.payment_reference);
    card.appendChild(reference);
  }
  if (bed.payment_review_note) {
    const reviewNote = document.createElement("p");
    reviewNote.className = "uni-note";
    reviewNote.textContent = "Housing office: ".concat(bed.payment_review_note);
    card.appendChild(reviewNote);
  }
  if (bed.status === "pending" && ["instructions_sent", "rejected"].includes(bed.payment_status)) {
    const entry = document.createElement("div");
    entry.className = "room-row";
    const reference = document.createElement("input");
    reference.type = "text";
    reference.maxLength = 120;
    reference.autocomplete = "off";
    reference.placeholder = translate("M-Pesa transaction code or bank reference");
    reference.setAttribute("aria-label", reference.placeholder);
    reference.style.cssText = "flex:1;min-width:180px;padding:9px 10px;border:1px solid var(--border);border-radius:10px;background:var(--input);color:var(--text);font:inherit;font-size:14px";
    const send = document.createElement("button");
    send.type = "button";
    send.className = "go";
    send.textContent = translate("Submit payment reference");
    send.addEventListener("click", async () => {
      send.disabled = true;
      const result = await submitHostelPayment(supabase, { bookingId: bed.booking_id, reference: reference.value });
      setStatus($("hostel-status"), result.message, result.ok ? "success" : "error");
      if (result.ok) await refreshBeds();
      else send.disabled = false;
    });
    entry.append(reference, send);
    card.appendChild(entry);
  }
  if (bed.status === "pending" || bed.status === "approved") {
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.textContent = translate(bed.status === "approved" ? "Cancel this booking" : "Withdraw this request");
    cancel.addEventListener("click", async () => {
      cancel.disabled = true;
      const done = await cancelBedRequest(supabase, bed.booking_id || bed.id);
      state(done.message);
      if (done.ok) {
        await refreshBeds();
        await refreshRoomAvailability();
      } else cancel.disabled = false;
    });
    card.appendChild(cancel);
  }
  return card;
}
function roomRow(hostel, room) {
  const row = document.createElement("div");
  row.className = "room-row";
  const label = document.createElement("span");
  label.className = "room-label";
  label.textContent = room.label;
  const meta = document.createElement("span");
  meta.className = "room-meta";
  const fee = moneyOf(room.fee_semester);
  const available = roomAvailability.get(room.id);
  meta.textContent = [
    "".concat(translate("Room capacity"), ": ").concat(room.capacity),
    available === void 0 ? "" : "".concat(available, " ").concat(translate("available")),
    room.meal_included ? translate("meals included") : "",
    fee ? "".concat(translate("fee"), " ").concat(fee) : ""
  ].filter(Boolean).join(" · ");
  row.append(label, meta);
  const ask = document.createElement("button");
  ask.type = "button";
  ask.className = "go";
  if (!user) {
    ask.textContent = translate("Sign in to book this room");
    ask.addEventListener("click", () => {
      window.location.href = "/#loginForm";
    });
  } else {
    ask.textContent = translate(available === void 0 ? "Request this room" : "Book this room");
    ask.disabled = available !== void 0 && available < 1;
    if (available < 1) ask.textContent = translate("Fully booked");
    ask.addEventListener("click", () => openAskForm(row, hostel, room, ask));
  }
  row.appendChild(ask);
  return row;
}
function openAskForm(row, hostel, room, ask) {
  if (row.querySelector(".ask-form")) {
    row.querySelector(".ask-form").remove();
    ask.textContent = translate("Book a place");
    return;
  }
  ask.textContent = translate("Close");
  const form = document.createElement("div");
  form.className = "ask-form";
  form.style.flexBasis = "100%";
  const semester = document.createElement("input");
  semester.type = "text";
  semester.maxLength = 40;
  semester.value = suggestedSemester();
  semester.setAttribute("aria-label", translate("Which semester"));
  const note = document.createElement("input");
  note.type = "text";
  note.maxLength = 400;
  note.placeholder = translate("Anything the office should know");
  note.setAttribute("aria-label", translate("Anything the office should know"));
  const send = document.createElement("button");
  send.type = "button";
  send.className = "go";
  send.textContent = translate("Confirm booking");
  send.addEventListener("click", async () => {
    send.disabled = true;
    const done = await bookHostelRoom(supabase, { roomId: room.id, semester: semester.value, note: note.value });
    setStatus($("hostel-status"), done.message, done.ok ? "success" : "error");
    if (done.missing) mountSetupCard();
    if (done.ok) {
      form.remove();
      await refreshBeds();
      await refreshRoomAvailability();
    } else {
      send.disabled = false;
      await refreshRoomAvailability();
    }
  });
  const style = { width: "100%", margin: "6px 0 0", padding: "8px 10px", border: "1px solid var(--border)", borderRadius: "10px", background: "var(--input)", color: "var(--text)", font: "inherit", fontSize: "14px" };
  Object.assign(semester.style, style);
  Object.assign(note.style, style);
  form.append(semester, note, send);
  row.appendChild(form);
}
function roomOfficeEditor(room) {
  if (!isHousingOffice()) return null;
  const controls = document.createElement("div");
  controls.className = "room-row";
  const label = document.createElement("input");
  label.type = "text";
  label.maxLength = 40;
  label.value = room.label;
  label.setAttribute("aria-label", translate("Official room number"));
  const places = document.createElement("select");
  places.setAttribute("aria-label", translate("Students per room"));
  for (const count of [1, 2, 3]) {
    const option = document.createElement("option");
    option.value = String(count);
    option.textContent = "".concat(count, " ").concat(translate(count === 1 ? "student" : "students"));
    places.appendChild(option);
  }
  places.value = String([1, 2, 3].includes(Number(room.capacity)) ? room.capacity : 1);
  const save = document.createElement("button");
  save.type = "button";
  save.textContent = translate("Save room details");
  save.addEventListener("click", async () => {
    save.disabled = true;
    const result = await updateHostelRoom(supabase, { roomId: room.id, label: label.value, capacity: places.value });
    setStatus($("hostel-status"), result.message, result.ok ? "success" : "error");
    if (result.ok) await loadSchool(school);
    else save.disabled = false;
  });
  const style = { minWidth: "110px", padding: "8px 10px", border: "1px solid var(--border)", borderRadius: "10px", background: "var(--input)", color: "var(--text)", font: "inherit", fontSize: "14px" };
  Object.assign(label.style, style);
  Object.assign(places.style, style);
  controls.append(label, places, save);
  return controls;
}
function renderHostels() {
  const list = $("hostel-list");
  list.replaceChildren();
  const hostels = (pack == null ? void 0 : pack.hostels) || [];
  if (!hostels.length) {
    const empty = document.createElement("p");
    empty.className = "state";
    empty.textContent = translate("This school has not named a hostel yet. Somebody who works there adds the first one below.");
    list.appendChild(empty);
  }
  if (hostels.length) {
    const categories = document.createElement("div");
    categories.className = "room-row";
    categories.setAttribute("aria-label", selectedHostelId ? "Return to hostels" : hostelGenderFilter ? "Return to hostel categories" : "Choose a hostel category");
    if (selectedHostelId) {
      const back = document.createElement("button");
      back.type = "button";
      back.textContent = "< Back to hostels";
      back.addEventListener("click", () => {
        selectedHostelId = "";
        renderHostels();
      });
      categories.appendChild(back);
    } else if (hostelGenderFilter) {
      const back = document.createElement("button");
      back.type = "button";
      back.textContent = "< Back to hostel options";
      back.addEventListener("click", () => {
        hostelGenderFilter = "";
        renderHostels();
      });
      categories.appendChild(back);
    } else {
      for (const category of [
        { gender: "women", label: "Women's hostels" },
        { gender: "men", label: "Men's hostels" }
      ]) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "go";
        button.textContent = category.label;
        button.setAttribute("aria-pressed", "false");
        button.addEventListener("click", () => {
          hostelGenderFilter = category.gender;
          selectedHostelId = "";
          renderHostels();
        });
        categories.appendChild(button);
      }
    }
    list.appendChild(categories);
  }
  const visibleHostels = hostelGenderFilter ? hostels.filter((hostel) => hostel.gender === hostelGenderFilter || hostel.gender === "mixed") : [];
  if (selectedHostelId && !visibleHostels.some((hostel) => hostel.id === selectedHostelId)) {
    selectedHostelId = "";
  }
  if (hostelGenderFilter && !selectedHostelId) {
    for (const hostel of visibleHostels) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "go";
      const available = hostel.rooms.filter((room) => (roomAvailability.get(room.id) || 0) > 0).length;
      const count = user && roomAvailabilityReady ? "".concat(available, " rooms available") : "".concat(hostel.rooms.length, " rooms");
      button.textContent = "".concat(hostel.name, " · ").concat(count);
      button.style.cssText = "display:block;width:100%;margin:8px 0;text-align:left";
      button.addEventListener("click", () => {
        selectedHostelId = hostel.id;
        renderHostels();
      });
      list.appendChild(button);
    }
  }
  const chosenHostel = selectedHostelId ? visibleHostels.find((hostel) => hostel.id === selectedHostelId) : null;
  for (const hostel of chosenHostel ? [chosenHostel] : []) {
    const card = document.createElement("div");
    card.className = "uni-card";
    const head = document.createElement("div");
    head.className = "uni-head";
    const name = document.createElement("h3");
    name.className = "uni-name";
    name.textContent = hostel.name;
    const chip = document.createElement("span");
    chip.className = "kind-chip kind-".concat(hostel.gender);
    chip.textContent = translate(GENDER_LABELS[hostel.gender] || "Mixed");
    head.append(name, chip);
    if (hostel.address || hostel.note) {
      const meta = document.createElement("span");
      meta.className = "uni-meta";
      meta.textContent = [hostel.address, hostel.note].filter(Boolean).join(" · ");
      head.appendChild(meta);
    }
    card.appendChild(head);
    const roomCount = document.createElement("p");
    roomCount.className = "uni-meta";
    const studentView = Boolean(user);
    const availableRoomCount = hostel.rooms.filter((room) => (roomAvailability.get(room.id) || 0) > 0).length;
    roomCount.textContent = studentView ? roomAvailabilityReady ? "".concat(availableRoomCount, " / ").concat(hostel.rooms.length, " ").concat(translate("rooms available this semester")) : translate("Live availability is unavailable. You can still request a room; the server will check capacity.") : "".concat(hostel.rooms.length, " ").concat(translate("rooms listed"));
    card.appendChild(roomCount);
    if (studentView && !roomAvailabilityReady) {
      const waiting = document.createElement("p");
      waiting.className = "uni-note";
      waiting.textContent = translate("Live availability could not be loaded. You can still request a room; it will be reserved only if the server confirms space.");
      card.appendChild(waiting);
    } else if (!hostel.rooms.length) {
      const none = document.createElement("p");
      none.className = "uni-note";
      none.textContent = translate("No room has been listed here yet.");
      card.appendChild(none);
    } else if (studentView && availableRoomCount < 1) {
      const none = document.createElement("p");
      none.className = "uni-note";
      none.textContent = translate("No rooms are available for this semester.");
      card.appendChild(none);
    }
    const visibleRooms = studentView && roomAvailabilityReady ? hostel.rooms.filter((room) => (roomAvailability.get(room.id) || 0) > 0) : hostel.rooms;
    for (const room of visibleRooms) {
      card.appendChild(roomRow(hostel, room));
      const editor = roomOfficeEditor(room);
      if (editor) card.appendChild(editor);
    }
    list.appendChild(card);
  }
  const select = $("room-hostel");
  select.replaceChildren(...hostels.map((hostel) => {
    const option = document.createElement("option");
    option.value = hostel.id;
    option.textContent = hostel.name;
    return option;
  }));
  $("hostel-add-panel").hidden = !isHousingOffice();
  $("office-panel").hidden = !isHousingOffice();
}
function renderBeds() {
  const mine = $("my-bed-list");
  mine.replaceChildren();
  $("my-bed-heading").hidden = !myBeds.length;
  for (const bed of myBeds) mine.appendChild(bedRow(bed));
  const office = $("office-list");
  office.replaceChildren();
  for (const bed of officeBeds) {
    const card = document.createElement("div");
    card.className = "uni-card";
    const head = document.createElement("div");
    head.className = "uni-head";
    const name = document.createElement("h3");
    name.className = "uni-name";
    name.textContent = "".concat(bed.student_name || translate("A student"), " · ").concat(bed.hostel_name, " ").concat(bed.room_label);
    const meta = document.createElement("span");
    meta.className = "uni-meta";
    const approved = "".concat(bed.beds_approved || 0, "/").concat(bed.room_capacity || "?");
    meta.textContent = "".concat(bed.semester, " · ").concat(translate(BED_STATUS[bed.status] || bed.status), " · ").concat(translate("beds given"), " ").concat(approved);
    head.append(name, meta);
    card.appendChild(head);
    if (bed.registration_number) {
      const reg = document.createElement("p");
      reg.className = "uni-note";
      reg.textContent = bed.registration_number;
      card.appendChild(reg);
    }
    if (bed.request_note) {
      const note = document.createElement("p");
      note.className = "uni-note";
      note.textContent = bed.request_note;
      card.appendChild(note);
    }
    const pay = document.createElement("p");
    pay.className = "uni-note";
    pay.textContent = "Payment: ".concat(bed.payment_status || "not submitted").concat(bed.payment_reference ? " · ".concat(bed.payment_reference) : "");
    card.appendChild(pay);
    if (bed.payment_review_note) {
      const review = document.createElement("p");
      review.className = "uni-note";
      review.textContent = "Review note: ".concat(bed.payment_review_note);
      card.appendChild(review);
    }
    if (bed.status === "pending") {
      const decide = document.createElement("div");
      decide.className = "room-row";
      const note = document.createElement("input");
      note.type = "text";
      note.maxLength = 400;
      note.placeholder = translate("Say why, so the student knows");
      note.setAttribute("aria-label", translate("Say why, so the student knows"));
      note.style.cssText = "flex:1;min-width:140px;padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--input);color:var(--text);font:inherit;font-size:14px";
      decide.appendChild(note);
      if (bed.payment_status === "submitted") {
        for (const verified of [true, false]) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = verified ? "go" : "";
          button.textContent = translate(verified ? "Verify payment" : "Decline payment");
          button.addEventListener("click", async () => {
            button.disabled = true;
            const result = await reviewHostelPayment(supabase, { bookingId: bed.booking_id, verified, note: note.value });
            setStatus($("office-status"), result.message, result.ok ? "success" : "error");
            if (result.ok) await refreshBeds();
            else button.disabled = false;
          });
          decide.appendChild(button);
        }
      }
      for (const decision of ["approved", "rejected"]) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = decision === "approved" ? "go" : "";
        button.textContent = translate(decision === "approved" ? "Give the bed" : "Refuse");
        if (decision === "approved" && bed.payment_status !== "verified") {
          button.disabled = true;
          button.title = translate("Verify the student's payment reference first");
        }
        button.addEventListener("click", async () => {
          button.disabled = true;
          const done = await decideBed(supabase, { bookingId: bed.booking_id, decision, note: note.value });
          setStatus($("office-status"), done.message, done.ok ? "success" : "error");
          if (done.ok) await refreshBeds();
          else button.disabled = false;
        });
        decide.appendChild(button);
      }
      card.appendChild(decide);
    }
    office.appendChild(card);
  }
  if (isHousingOffice() && !officeBeds.length) {
    const empty = document.createElement("p");
    empty.className = "state";
    empty.textContent = translate("No bed is waiting for a decision.");
    office.appendChild(empty);
  }
}
async function refreshBeds() {
  myBeds = user ? await loadMyBedRequests(supabase) || [] : [];
  officeBeds = isHousingOffice() ? await loadBedRequestsForSchool(supabase, school) || [] : [];
  renderBeds();
}
async function refreshRoomAvailability() {
  roomAvailabilityReady = false;
  roomAvailability = /* @__PURE__ */ new Map();
  if (user) {
    const availability = await loadHostelAvailability(supabase, { school, semester: suggestedSemester() });
    roomAvailability = availability || /* @__PURE__ */ new Map();
    roomAvailabilityReady = Boolean(availability);
  }
  renderHostels();
}
function renderMeals() {
  const list = $("meal-list");
  list.replaceChildren();
  const plans = (pack == null ? void 0 : pack.mealPlans) || [];
  if (!plans.length) {
    const empty = document.createElement("p");
    empty.className = "state";
    empty.textContent = translate("The catering office has not put a plan up yet.");
    list.appendChild(empty);
  }
  for (const plan of plans) {
    const card = document.createElement("div");
    card.className = "uni-card";
    const head = document.createElement("div");
    head.className = "uni-head";
    const name = document.createElement("h3");
    name.className = "uni-name";
    name.textContent = plan.name;
    const chip = document.createElement("span");
    chip.className = "kind-chip kind-site";
    chip.textContent = translate(MEAL_KINDS[plan.kind] || "Other");
    head.append(name, chip);
    card.appendChild(head);
    const price = [
      moneyOf(plan.price_weekly) && "".concat(translate("per week"), " ").concat(moneyOf(plan.price_weekly)),
      moneyOf(plan.price_semester) && "".concat(translate("per semester"), " ").concat(moneyOf(plan.price_semester))
    ].filter(Boolean).join(" · ");
    if (price) {
      const meta = document.createElement("p");
      meta.className = "uni-meta";
      meta.textContent = price;
      card.appendChild(meta);
    }
    if (plan.menu) {
      const menu = document.createElement("p");
      menu.className = "uni-note";
      menu.textContent = plan.menu;
      menu.style.whiteSpace = "pre-line";
      card.appendChild(menu);
    }
    if (plan.note) {
      const note = document.createElement("p");
      note.className = "uni-note";
      note.textContent = plan.note;
      card.appendChild(note);
    }
    list.appendChild(card);
  }
  $("meal-add-panel").hidden = !isOffice();
  renderMealSubscriptions();
}
function mealSubscriptionCard(titleText, detailText) {
  const card = document.createElement("article");
  card.className = "uni-card";
  const title = document.createElement("strong");
  title.textContent = String(titleText || "");
  const detail = document.createElement("p");
  detail.className = "uni-meta";
  detail.textContent = String(detailText || "");
  card.append(title, detail);
  return card;
}
function renderMealSubscriptions() {
  const panel = $("meal-subscription-panel");
  const form = $("meal-subscription-form");
  const planSelect = $("meal-subscription-plan");
  const mineList = $("meal-subscription-list");
  const officePanel = $("meal-subscription-office-panel");
  const officeList = $("meal-subscription-office-list");
  if (!panel || !form || !planSelect || !mineList || !officePanel || !officeList) return;
  const plans = (pack == null ? void 0 : pack.mealPlans) || [];
  panel.hidden = !user || !departmentOpen(pack, "catering");
  form.hidden = !user || plans.length === 0;
  planSelect.replaceChildren(...plans.map((plan) => {
    const option = document.createElement("option");
    option.value = plan.id;
    const meals = plan.kind === "full" ? translate("Three meals a day") : plan.kind === "half" ? translate("Two meals a day") : translate(MEAL_KINDS[plan.kind] || "Other");
    const price = moneyOf(plan.price_semester) ? "".concat(moneyOf(plan.price_semester), " ").concat(translate("per semester")) : translate("price set by catering office");
    option.textContent = "".concat(plan.name, " · ").concat(meals, " · ").concat(price);
    return option;
  }));
  const semesterInput = $("meal-subscription-semester");
  if (semesterInput && !semesterInput.value) semesterInput.value = suggestedSemester();
  mineList.replaceChildren();
  if (myMealSubscriptions.length) {
    for (const item of myMealSubscriptions) {
      const card = mealSubscriptionCard(
        item.plan_name,
        "".concat(item.semester, " · ").concat(translate(item.status)).concat(item.ends_at ? " · ".concat(translate("ends"), " ").concat(new Date(item.ends_at).toLocaleDateString()) : "")
      );
      if (["requested", "active"].includes(item.status)) {
        const cancel = document.createElement("button");
        cancel.type = "button";
        cancel.className = "secondary";
        cancel.textContent = translate("Cancel meal-plan request");
        cancel.addEventListener("click", async () => {
          cancel.disabled = true;
          const result = await cancelMealSubscription(supabase, item.subscription_id);
          setStatus($("meal-subscription-status"), result.message, result.ok ? "success" : "error");
          if (result.ok) await refreshMealSubscriptions();
          else cancel.disabled = false;
        });
        card.appendChild(cancel);
      }
      if (item.decision_note) {
        const note = document.createElement("p");
        note.className = "uni-note";
        note.textContent = "".concat(translate("The office said"), ": ").concat(item.decision_note);
        card.appendChild(note);
      }
      mineList.appendChild(card);
    }
  } else {
    const empty = document.createElement("p");
    empty.className = "state";
    empty.textContent = translate("No meal-plan requests yet.");
    mineList.appendChild(empty);
  }
  officePanel.hidden = !isOffice();
  officeList.replaceChildren();
  if (isOffice() && !officeMealSubscriptions.length) {
    const empty = document.createElement("p");
    empty.className = "state";
    empty.textContent = translate("No meal-plan requests are waiting.");
    officeList.appendChild(empty);
  }
  for (const item of officeMealSubscriptions) {
    const registration = item.registration_number || translate("No registration number");
    const card = mealSubscriptionCard(
      "".concat(item.student_name || translate("A student"), " · ").concat(item.plan_name),
      "".concat(registration, " · ").concat(item.semester, " · ").concat(translate(item.status))
    );
    if (item.status === "requested") {
      for (const [approve, label] of [[true, "Approve subscription"], [false, "Decline"]]) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = approve ? "go" : "secondary";
        button.textContent = translate(label);
        button.addEventListener("click", async () => {
          button.disabled = true;
          const result = await reviewMealSubscription(supabase, {
            subscriptionId: item.subscription_id,
            approve
          });
          setStatus($("meal-subscription-status"), result.message, result.ok ? "success" : "error");
          if (result.ok) await refreshMealSubscriptions();
          else button.disabled = false;
        });
        card.appendChild(button);
      }
    }
    officeList.appendChild(card);
  }
}
async function refreshMealSubscriptions() {
  if (!user || !school) {
    myMealSubscriptions = [];
    officeMealSubscriptions = [];
    renderMealSubscriptions();
    return;
  }
  const result = await loadMealSubscriptions(supabase, school, { includeOffice: isOffice() });
  myMealSubscriptions = result.mine;
  officeMealSubscriptions = isOffice() ? result.office : [];
  if (result.mineError) {
    console.warn("Meal plan requests could not be loaded:", result.mineError);
    const message = result.mineError.code === "PGRST202" || result.mineError.code === "PGRST203" ? "The meal-plan service is updating. Refresh this page in a moment." : result.mineError.message || "Your meal-plan requests could not be loaded. Check your connection and try again.";
    setStatus($("meal-subscription-status"), message, "error");
  } else if (isOffice() && result.officeError) {
    console.warn("Catering office requests could not be loaded:", result.officeError);
    setStatus($("meal-subscription-status"), result.officeError.message || "Catering requests could not be loaded.", "error");
  } else {
    setStatus($("meal-subscription-status"), "");
  }
  renderMealSubscriptions();
}
function eventLine(event) {
  const card = document.createElement("div");
  card.className = "uni-card";
  const head = document.createElement("div");
  head.className = "uni-head";
  const name = document.createElement("h3");
  name.className = "uni-name";
  name.textContent = event.title;
  const chip = document.createElement("span");
  chip.className = "kind-chip kind-site";
  chip.textContent = translate(EVENT_KINDS[event.kind] || "Worship service");
  head.append(name, chip);
  if (event.term) {
    const term = document.createElement("span");
    term.className = "uni-meta";
    term.textContent = event.term;
    head.appendChild(term);
  }
  card.appendChild(head);
  const when = event.repeat !== "none" ? "".concat(translate("Every"), " ").concat(translate(WEEKDAYS[event.weekday] || ""), " ").concat(event.start_time || "") : formatWhen(event.starts_at, event.ends_at);
  const meta = document.createElement("p");
  meta.className = "uni-meta";
  meta.textContent = [when, event.venue].filter(Boolean).join(" · ");
  card.appendChild(meta);
  if (event.description) {
    const note = document.createElement("p");
    note.className = "uni-note";
    note.textContent = event.description;
    card.appendChild(note);
  }
  if (event.contact) {
    const contact = document.createElement("p");
    contact.className = "uni-note";
    contact.textContent = "".concat(translate("Ask"), ": ").concat(event.contact);
    card.appendChild(contact);
  }
  return card;
}
function formatWhen(startsAt, endsAt) {
  const start2 = new Date(startsAt);
  if (Number.isNaN(start2.getTime())) return "";
  const date = start2.toLocaleDateString(void 0, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const time = start2.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
  if (!endsAt) return "".concat(date, " · ").concat(time);
  const end = new Date(endsAt);
  if (Number.isNaN(end.getTime())) return "".concat(date, " · ").concat(time);
  const sameDay = end.toDateString() === start2.toDateString();
  return sameDay ? "".concat(date, " · ").concat(time, "–").concat(end.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" })) : "".concat(date, " · ").concat(time, " → ").concat(end.toLocaleDateString(void 0, { day: "numeric", month: "short" }));
}
function renderEvents() {
  const list = $("event-list");
  list.replaceChildren();
  const events = (pack == null ? void 0 : pack.events) || [];
  if (!events.length) {
    const empty = document.createElement("p");
    empty.className = "state";
    empty.textContent = translate("The chaplaincy has not published this year's programme yet.");
    list.appendChild(empty);
    return;
  }
  const byTerm = /* @__PURE__ */ new Map();
  for (const event of events) {
    const term = event.term || translate("Undated");
    if (!byTerm.has(term)) byTerm.set(term, []);
    byTerm.get(term).push(event);
  }
  for (const [term, items] of byTerm) {
    const heading = document.createElement("div");
    heading.className = "uni-meta";
    heading.textContent = term;
    list.appendChild(heading);
    for (const event of items) list.appendChild(eventLine(event));
  }
  $("event-add-panel").hidden = !isChaplain();
  $("prayer-panel").hidden = !isChaplain();
  renderPrayers();
}
function renderPrayers() {
  const list = $("prayer-list");
  list.replaceChildren();
  for (const request of prayers) {
    const card = document.createElement("div");
    card.className = "uni-card";
    const body = document.createElement("p");
    body.className = "uni-note";
    body.textContent = request.request;
    card.appendChild(body);
    const meta = document.createElement("p");
    meta.className = "uni-meta";
    meta.textContent = "".concat(translate(REQUEST_KINDS[request.kind] || "A prayer"), " · ").concat(translate(request.status === "answered" ? "answered" : "waiting"));
    card.appendChild(meta);
    if (request.reply) {
      const reply = document.createElement("p");
      reply.className = "uni-note";
      reply.textContent = "".concat(translate("Your reply"), ": ").concat(request.reply);
      card.appendChild(reply);
    } else if (request.answerable) {
      const box = document.createElement("input");
      box.type = "text";
      box.maxLength = 1e3;
      box.placeholder = translate("Write what you want to say back");
      box.setAttribute("aria-label", translate("Write what you want to say back"));
      box.style.cssText = "width:100%;padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--input);color:var(--text);font:inherit;font-size:14px";
      const send = document.createElement("button");
      send.type = "button";
      send.className = "go";
      send.textContent = translate("Reply");
      send.addEventListener("click", async () => {
        send.disabled = true;
        const done = await answerPrayerRequest(supabase, { requestId: request.id, chaplainId: user == null ? void 0 : user.id, reply: box.value });
        setStatus($("prayer-status"), done.message, done.ok ? "success" : "error");
        if (done.ok) await refreshPrayers();
        else send.disabled = false;
      });
      card.append(box, send);
    }
    list.appendChild(card);
  }
  if (isChaplain() && !prayers.length) {
    const empty = document.createElement("p");
    empty.className = "state";
    empty.textContent = translate("Nothing has been sent in.");
    list.appendChild(empty);
  }
}
async function refreshPrayers() {
  prayers = isChaplain() ? await loadPrayerRequests(supabase) || [] : [];
  renderPrayers();
}
function fillFoundSelects() {
  $("found-kind").replaceChildren(...FOUND_KINDS.map((item) => {
    const option = document.createElement("option");
    option.value = item.value;
    option.textContent = translate(item.label);
    return option;
  }));
  $("found-here").replaceChildren(...KEPT_PLACES.map((item) => {
    const option = document.createElement("option");
    option.value = item.value;
    option.textContent = translate(item.label);
    return option;
  }));
}
function whenLabel(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return "".concat(date.toLocaleDateString(void 0, { day: "numeric", month: "short" }), " · ") + "".concat(date.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" }));
}
function actionRow(card, runner, failureTarget) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = translate(runner.label);
  if (runner.primary) button.className = "go";
  button.addEventListener("click", async () => {
    button.disabled = true;
    const done = await runner.run();
    setStatus(failureTarget, done.message, done.ok ? "success" : "error");
    if (done.ok) await refreshFound();
    else button.disabled = false;
  });
  card.appendChild(button);
}
function ownerFoundRow(row) {
  const card = document.createElement("div");
  card.className = "uni-card".concat(row.owner_seen_at ? "" : " found-alert");
  const head = document.createElement("div");
  head.className = "uni-head";
  const name = document.createElement("h3");
  name.className = "uni-name";
  name.textContent = translate(row.status === "returned" ? "Was found and given back" : "Something of yours was found");
  const meta = document.createElement("span");
  meta.className = "uni-meta";
  meta.textContent = "".concat(translate(foundKindLabel(row.kind))).concat(row.number_key ? " · ".concat(row.number_key) : "");
  head.append(name, meta);
  card.append(head);
  const where = document.createElement("p");
  where.className = "uni-note";
  where.textContent = "".concat(translate("Found at"), ": ").concat(row.place);
  const when = document.createElement("p");
  when.className = "uni-note";
  when.textContent = "".concat(translate("When"), ": ").concat(whenLabel(row.found_at));
  const kept = document.createElement("p");
  kept.className = "uni-note";
  kept.textContent = "".concat(translate("It is with"), ": ").concat(translate(keptPlaceLabel(row.held_at)));
  card.append(where, when, kept);
  if (row.status !== "returned") {
    actionRow(card, {
      label: "I have picked it up",
      primary: true,
      run: () => collectFoundItem(supabase, row.item_id)
    }, $("found-mine-status"));
  }
  if (!row.owner_seen_at) {
    actionRow(card, {
      label: "This is not mine",
      run: () => hideFoundItem(supabase, row.item_id)
    }, $("found-mine-status"));
  }
  return card;
}
async function collectFoundItem(supabase2, itemId) {
  const done = await setFoundItemResult(supabase2, { itemId, status: "returned" });
  if (done.ok) await markFoundItemSeen(supabase2, itemId);
  return done;
}
async function hideFoundItem(supabase2, itemId) {
  const done = await markFoundItemSeen(supabase2, itemId);
  return done.ok ? { ok: true, message: "The alert is gone. The desk still holds the record." } : done;
}
function myReportRow(row) {
  const card = document.createElement("div");
  card.className = "uni-card";
  const head = document.createElement("div");
  head.className = "uni-head";
  const name = document.createElement("h3");
  name.className = "uni-name";
  name.textContent = translate(foundKindLabel(row.kind));
  const meta = document.createElement("span");
  meta.className = "uni-meta";
  meta.textContent = "".concat(row.number_key, " · ").concat(whenLabel(row.found_at));
  head.append(name, meta);
  card.append(head);
  const where = document.createElement("p");
  where.className = "uni-note";
  where.textContent = "".concat(translate("Found at"), ": ").concat(row.place, " · ").concat(translate(keptPlaceLabel(row.held_at)));
  const answer = document.createElement("p");
  answer.className = "uni-note";
  answer.textContent = row.status === "returned" ? translate("Given back.") : row.was_matched ? translate("Its owner was told, privately.") : translate("No account here carries that number yet.");
  card.append(where, answer);
  if (row.status !== "returned") {
    actionRow(card, {
      label: "It has been given back",
      primary: true,
      run: () => setFoundItemResult(supabase, { itemId: row.item_id, status: "returned" })
    }, $("found-reports-status"));
  }
  return card;
}
function deskFoundRow(row) {
  const card = document.createElement("div");
  card.className = "uni-card";
  const head = document.createElement("div");
  head.className = "uni-head";
  const name = document.createElement("h3");
  name.className = "uni-name";
  name.textContent = "".concat(translate(foundKindLabel(row.kind)), " · ").concat(row.number_input || row.number_key || "—");
  const meta = document.createElement("span");
  meta.className = "uni-meta";
  meta.textContent = "".concat(whenLabel(row.found_at), " · ").concat(translate(keptPlaceLabel(row.held_at)));
  head.append(name, meta);
  card.append(head);
  const where = document.createElement("p");
  where.className = "uni-note";
  where.textContent = "".concat(translate("Found at"), ": ").concat(row.place);
  const finder = document.createElement("p");
  finder.className = "uni-note";
  finder.textContent = "".concat(translate("Handed in by"), ": ").concat(row.finder_name || "—").concat(row.finder_phone ? " · ".concat(row.finder_phone) : "");
  card.append(where, finder);
  if (row.owner_name) {
    const owner = document.createElement("p");
    owner.className = "uni-note";
    owner.textContent = "".concat(translate("Belongs to"), ": ").concat(row.owner_name).concat(row.owner_phone ? " · ".concat(row.owner_phone) : "");
    card.append(owner);
  }
  if (row.photo_path) {
    const open = document.createElement("button");
    open.type = "button";
    open.textContent = translate("Open the photo");
    open.addEventListener("click", async () => {
      open.disabled = true;
      const url = await resolveFoundPhoto(supabase, row.photo_path);
      if (!url) {
        setStatus($("found-desk-status"), "That photograph could not be opened.", "error");
        open.disabled = false;
        return;
      }
      const image = document.createElement("img");
      image.className = "found-photo";
      image.alt = translate("The photograph of the document");
      image.src = url;
      card.append(image);
      open.remove();
    });
    card.appendChild(open);
  }
  if (row.status !== "returned") {
    actionRow(card, {
      label: "Marked as given back",
      primary: true,
      run: () => setFoundItemResult(supabase, { itemId: row.item_id, status: "returned" })
    }, $("found-desk-status"));
  } else {
    actionRow(card, {
      label: "Open the record again",
      run: () => setFoundItemResult(supabase, { itemId: row.item_id, status: "open" })
    }, $("found-desk-status"));
  }
  return card;
}
function renderFound() {
  const signed = Boolean(user);
  $("found-section").hidden = !signed;
  if (!signed) return;
  const unseen = myFounds.filter((row) => !row.owner_seen_at);
  $("found-report-panel").hidden = false;
  $("found-mine-list").replaceChildren(...myFounds.map(ownerFoundRow));
  $("found-mine-panel").hidden = !myFounds.length;
  if (unseen.length) $("found-mine-heading").textContent = translate("🔎 Something of yours was found");
  else $("found-mine-heading").textContent = translate("Things of yours that were found");
  $("found-reports-panel").hidden = !myReports.length;
  $("found-reports-list").replaceChildren(...myReports.map(myReportRow));
  const desk = isOffice() && Boolean(school);
  $("found-desk-panel").hidden = !desk;
  if (desk) $("found-desk-list").replaceChildren(...deskFounds.map(deskFoundRow));
}
async function refreshFound() {
  if (!user) {
    myFounds = [];
    myReports = [];
    deskFounds = [];
    renderFound();
    return;
  }
  const wanted = isOffice() && Boolean(school);
  const results = await Promise.all([
    loadMyFoundItems(supabase),
    loadMyFoundReports(supabase),
    wanted ? loadSchoolFoundItems(supabase, school) : Promise.resolve([])
  ]);
  myFounds = results[0] || [];
  myReports = results[1] || [];
  deskFounds = results[2] || [];
  renderFound();
  if (isFoundItemsMissing()) {
    $("found-section").hidden = true;
    mountSetupCard();
  }
}
function render() {
  renderChips();
  if (!packReady) return;
  $("switch-panel").hidden = !isOffice();
  const switches = pack == null ? void 0 : pack.switches;
  $("switch-accommodation").checked = Boolean(switches == null ? void 0 : switches.accommodation);
  $("switch-catering").checked = Boolean(switches == null ? void 0 : switches.catering);
  $("switch-chaplaincy").checked = Boolean(switches == null ? void 0 : switches.chaplaincy);
  $("hostel-payment-settings").hidden = !isHousingOffice();
  if (switches) {
    $("hostel-email-domains").value = (switches.student_email_domains || []).join(", ");
    $("hostel-paybill").value = switches.hostel_paybill_number || "";
    $("hostel-paybill-hint").value = switches.hostel_paybill_account_hint || "";
    $("hostel-bank-name").value = switches.hostel_bank_name || "";
    $("hostel-bank-branch").value = switches.hostel_bank_branch || "";
    $("hostel-bank-account-name").value = switches.hostel_bank_account_name || "";
    $("hostel-bank-account-number").value = switches.hostel_bank_account_number || "";
    $("hostel-payment-note").value = switches.hostel_payment_note || "";
  }
  renderHostels();
  renderBeds();
  renderMeals();
  renderEvents();
}
async function loadSchool(name) {
  school = String(name || "").trim();
  $("school-input").value = school;
  if (!school) {
    packReady = false;
    pack = null;
    render();
    state("Type your school's name to see what it offers.");
    return;
  }
  state("Reading what this school offers…");
  $("none-panel").hidden = true;
  const result = await loadCampusServices(supabase, school, { force: true });
  packReady = Boolean(result);
  pack = result;
  if (!result) {
    DEPARTMENTS.forEach((department) => {
      $(department.section).hidden = true;
    });
    $("dept-chips").hidden = true;
    loadFailed(isCampusServicesMissing() ? "The campus service tables have not been created in your database yet." : isCampusServicesAccessDenied() ? serviceAccessMessage() : "This school could not be read. Check your connection.");
    if (isCampusServicesMissing()) mountSetupCard();
    return;
  }
  state("");
  render();
  await Promise.all([refreshBeds(), refreshPrayers(), refreshRoomAvailability(), refreshMealSubscriptions()]);
}
function mountSetupCard() {
  showSetupCard({
    target: $("page-status"),
    reason: "The campus service tables are the ones the setup file creates. Run it once and this page fills up."
  });
}
function serviceAccessMessage() {
  const language = String(document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  return {
    en: "Sign in to view this school's campus services, then try again.",
    fr: "Connectez-vous pour consulter les services de ce campus, puis réessayez.",
    sw: "Ingia ili kuona huduma za chuo hiki, kisha ujaribu tena.",
    es: "Inicia sesión para ver los servicios de este campus e inténtalo de nuevo."
  }[language] || "Sign in to view this school's campus services, then try again.";
}
async function readMyProfile() {
  var _a;
  profile = null;
  if (!user) return;
  let result = await supabase.from("profiles").select("id, full_name, role, university, employment_status, staff_titles").eq("id", user.id).maybeSingle();
  if (result.error && /staff_titles|schema cache|column/i.test(result.error.message || "")) {
    result = await supabase.from("profiles").select("id, full_name, role, university, employment_status").eq("id", user.id).maybeSingle();
  }
  const { data } = result;
  profile = data || null;
  if (!(profile == null ? void 0 : profile.university)) {
    const claim = String(((_a = user.user_metadata) == null ? void 0 : _a.university) || "").trim();
    if (claim) profile = { ...profile || { id: user.id, role: "student" }, university: claim };
  }
}
$("school-go").addEventListener("click", () => void lookUpSchool($("school-input").value));
$("school-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    void lookUpSchool($("school-input").value);
  }
});
$("switch-save").addEventListener("click", async () => {
  const button = $("switch-save");
  button.disabled = true;
  const saved = await saveSchoolSwitches(supabase, {
    school,
    updatedBy: user == null ? void 0 : user.id,
    switches: {
      accommodation: $("switch-accommodation").checked,
      catering: $("switch-catering").checked,
      chaplaincy: $("switch-chaplaincy").checked
    }
  });
  setStatus($("switch-status"), saved.message, saved.ok ? "success" : "error");
  button.disabled = false;
  if (saved.ok) await loadSchool(school);
});
$("hostel-payment-save").addEventListener("click", async () => {
  const button = $("hostel-payment-save");
  button.disabled = true;
  const saved = await saveHostelPaymentSettings(supabase, {
    school,
    emailDomains: $("hostel-email-domains").value,
    paybillNumber: $("hostel-paybill").value,
    paybillAccountHint: $("hostel-paybill-hint").value,
    bankName: $("hostel-bank-name").value,
    bankBranch: $("hostel-bank-branch").value,
    bankAccountName: $("hostel-bank-account-name").value,
    bankAccountNumber: $("hostel-bank-account-number").value,
    paymentNote: $("hostel-payment-note").value
  });
  setStatus($("hostel-payment-status"), saved.message, saved.ok ? "success" : "error");
  button.disabled = false;
  if (saved.ok) await loadSchool(school);
});
$("hostel-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("hostel-form").querySelector("button[type=submit]");
  button.disabled = true;
  const added = await addHostel(supabase, {
    school,
    name: $("hostel-name").value,
    gender: $("hostel-gender").value,
    address: $("hostel-address").value,
    note: $("hostel-note").value,
    addedBy: user == null ? void 0 : user.id
  });
  setStatus($("hostel-status"), added.message, added.ok ? "success" : "error");
  button.disabled = false;
  if (!added.ok) {
    if (added.missing) mountSetupCard();
    return;
  }
  $("hostel-form").reset();
  await loadSchool(school);
});
$("room-save").addEventListener("click", async () => {
  const button = $("room-save");
  const hostelId = $("room-hostel").value;
  if (!hostelId) {
    setStatus($("hostel-status"), "Add the hostel first, then its rooms.", "error");
    return;
  }
  button.disabled = true;
  const added = await addRoom(supabase, {
    hostelId,
    label: $("room-label").value,
    sharing: $("room-sharing").value,
    capacity: $("room-beds").value,
    feeSemester: $("room-fee").value,
    mealIncluded: $("room-meals").checked
  });
  setStatus($("hostel-status"), added.message, added.ok ? "success" : "error");
  button.disabled = false;
  if (added.ok) {
    $("room-label").value = "";
    $("room-fee").value = "";
    await loadSchool(school);
  }
});
$("meal-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("meal-form").querySelector("button[type=submit]");
  button.disabled = true;
  const added = await addMealPlan(supabase, {
    school,
    name: $("meal-name").value,
    kind: $("meal-kind").value,
    priceWeekly: $("meal-week").value,
    priceSemester: $("meal-term").value,
    menu: $("meal-menu").value,
    createdBy: user == null ? void 0 : user.id
  });
  setStatus($("meal-status"), added.message, added.ok ? "success" : "error");
  button.disabled = false;
  if (added.ok) {
    $("meal-form").reset();
    await loadSchool(school);
  }
});
$("meal-subscription-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("meal-subscription-form").querySelector("button[type=submit]");
  button.disabled = true;
  const result = await requestMealSubscription(supabase, {
    planId: $("meal-subscription-plan").value,
    semester: $("meal-subscription-semester").value
  });
  setStatus($("meal-subscription-status"), result.message, result.ok ? "success" : "error");
  button.disabled = false;
  if (result.ok) await refreshMealSubscriptions();
});
$("event-repeat").addEventListener("change", () => {
  const series = $("event-repeat").value !== "none";
  $("event-series").hidden = !series;
  $("event-dated").hidden = series;
});
$("event-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!user) {
    setStatus($("event-status"), "Open the app and sign in first.", "error");
    return;
  }
  const button = $("event-form").querySelector("button[type=submit]");
  button.disabled = true;
  const added = await addChaplaincyEvent(supabase, {
    school,
    title: $("event-title").value,
    kind: $("event-kind").value,
    term: $("event-term").value,
    repeat: $("event-repeat").value,
    weekday: $("event-weekday").value,
    startTime: $("event-time").value,
    startsAt: $("event-start").value,
    endsAt: $("event-end").value,
    venue: $("event-venue").value,
    description: $("event-about").value,
    createdBy: user.id
  });
  setStatus($("event-status"), added.message, added.ok ? "success" : "error");
  button.disabled = false;
  if (added.ok) {
    $("event-form").reset();
    await loadSchool(school);
  }
});
$("request-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!user) {
    setStatus($("request-status"), "Open the app and sign in first.", "error");
    return;
  }
  const button = $("request-form").querySelector("button[type=submit]");
  button.disabled = true;
  const sent = await sendPrayerRequest(supabase, {
    school: (profile == null ? void 0 : profile.university) || school,
    studentId: user.id,
    request: $("request-text").value,
    kind: $("request-kind").value,
    answerable: $("request-answerable").checked
  });
  setStatus($("request-status"), sent.message, sent.ok ? "success" : "error");
  button.disabled = false;
  if (sent.ok) $("request-text").value = "";
});
let photoReads = 0;
$("found-photo").addEventListener("change", async () => {
  var _a;
  const field = $("found-number");
  const status = $("found-read-status");
  const file = (_a = $("found-photo").files) == null ? void 0 : _a[0];
  const attempt = ++photoReads;
  if (!file) {
    status.textContent = "";
    return;
  }
  if (field.value.trim() && field.dataset.read !== "1") {
    setStatus(status, "You typed the number, so the photo is left alone.");
    return;
  }
  setStatus(status, "Reading the photo…");
  const read = await readNumberFromPhoto(file, (stage) => {
    if (attempt === photoReads && stage === "engine") setStatus(status, "Fetching the reader, only the first time…");
  });
  if (attempt !== photoReads) return;
  if (!read.ok) {
    setStatus(status, read.message, "error");
    return;
  }
  field.value = read.number;
  field.dataset.read = "1";
  setStatus(status, "".concat(translate("Read from the photo:"), " ").concat(read.number), "success");
});
$("found-form").addEventListener("submit", async (event) => {
  var _a;
  event.preventDefault();
  if (!user) {
    setStatus($("found-status"), "Open the app and sign in first.", "error");
    return;
  }
  const button = $("found-form").querySelector("button[type=submit]");
  button.disabled = true;
  setStatus($("found-status"), "Reading the number on it…");
  const sent = await reportFoundItem(supabase, {
    userId: user.id,
    kind: $("found-kind").value,
    number: $("found-number").value,
    place: $("found-place").value,
    heldAt: $("found-here").value,
    photo: ((_a = $("found-photo").files) == null ? void 0 : _a[0]) || null,
    foundAt: $("found-when").value
  });
  setStatus($("found-status"), sent.message, sent.ok ? "success" : "error");
  if (sent.ok) {
    const confirmation = sent.message;
    window.setTimeout(() => {
      const status = $("found-status");
      if (status.textContent === confirmation) status.textContent = "";
    }, 5e3);
  }
  button.disabled = false;
  if (!sent.ok) {
    if (isFoundItemsMissing()) mountSetupCard();
    return;
  }
  $("found-form").reset();
  $("found-number").dataset.read = "";
  $("found-read-status").textContent = "";
  await refreshFound();
});
async function lookUpSchool(name) {
  await loadSchool(name);
  await refreshFound();
}
fillFoundSelects();
async function start() {
  state("Reading the campus services…");
  const boot = await resolveBootUser(supabase);
  user = boot.user;
  setOfflineBanner(boot.offline);
  await readMyProfile();
  await Promise.all([loadSchool((profile == null ? void 0 : profile.university) || ""), refreshFound()]);
}
window.addEventListener("pagehide", () => {
  clearCampusServices();
  clearPreloadRetry();
}, { once: true });
void start();
export {
  __vite_legacy_guard
};

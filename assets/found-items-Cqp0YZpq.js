const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/media-Bc4h7MV7.js","assets/_commonjsHelpers-DWwsNxpa.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./preload-helper-BsroaPdf.js";
import { r as readSnapshot, a as saveSnapshot, s as snapshotKey } from "./offline-store-DjoQFWCz.js";
const MISSING_CODES$1 = ["42P01", "42703", "42883", "PGRST202", "PGRST204", "PGRST205"];
const ACCESS_CODES = ["42501", "PGRST301"];
const SERVICES_TTL_MS = 3 * 60 * 1e3;
const SWITCHES = ["accommodation", "catering", "chaplaincy"];
let cache = null;
let cacheSchoolKey = "";
let cacheLoadedAt = 0;
let servicesMissing = false;
let servicesAccessDenied = false;
function clearCampusServices() {
  cache = null;
  cacheSchoolKey = "";
  cacheLoadedAt = 0;
  servicesMissing = false;
  servicesAccessDenied = false;
}
function isCampusServicesMissing() {
  return servicesMissing;
}
function isCampusServicesAccessDenied() {
  return servicesAccessDenied;
}
function normalizeSchool(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
}
function isMissingObjects$1(error) {
  return MISSING_CODES$1.includes(String((error == null ? void 0 : error.code) || "")) || /does not exist|not found|relation|schema cache|could not find/i.test(String((error == null ? void 0 : error.message) || ""));
}
function isAccessDenied(error) {
  return ACCESS_CODES.includes(String((error == null ? void 0 : error.code) || ""));
}
function textOf$1(value, max) {
  return String(value != null ? value : "").trim().slice(0, max);
}
async function readSchoolTable(supabase, table, schoolKey, columns, limit) {
  const { data, error } = await supabase.from(table).select(columns).eq("school_key", schoolKey).limit(limit);
  if (error) {
    console.warn("".concat(table, " is unavailable:"), error);
    return { rows: null, error };
  }
  return { rows: data || [], error: null };
}
function servicesSnapshotKey(school) {
  return snapshotKey("shared", "services:".concat(normalizeSchool(school) || "any"));
}
async function loadCampusServices(supabase, school, { force = false } = {}) {
  const schoolKey = normalizeSchool(school);
  if (!schoolKey) return null;
  if (!force && cache && cacheSchoolKey === schoolKey && Date.now() - cacheLoadedAt < SERVICES_TTL_MS) {
    return cache;
  }
  servicesMissing = false;
  servicesAccessDenied = false;
  const reads = await Promise.all([
    readSchoolTable(supabase, "campus_services", schoolKey, "*", 1),
    readSchoolTable(supabase, "hostels", schoolKey, "id, name, gender, address, note, verified", 60),
    readSchoolTable(
      supabase,
      "meal_plans",
      schoolKey,
      "id, name, kind, price_weekly, price_semester, menu, note, starts_on, ends_on, hostel_id",
      40
    ),
    readSchoolTable(
      supabase,
      "chaplaincy_events",
      schoolKey,
      "id, title, kind, term, starts_at, ends_at, venue, description, repeat, weekday, start_time, contact",
      120
    )
  ]);
  const [servicesRead, hostelsRead, plansRead, eventsRead] = reads;
  const failed = reads.filter((read) => !read.rows);
  if (failed.length) {
    const saved = await readSnapshot(servicesSnapshotKey(school));
    if ((saved == null ? void 0 : saved.switches) !== void 0) {
      cache = saved;
      cacheSchoolKey = schoolKey;
      cacheLoadedAt = Date.now();
      servicesMissing = false;
      servicesAccessDenied = false;
      return cache;
    }
    servicesMissing = failed.some((read) => isMissingObjects$1(read.error));
    servicesAccessDenied = failed.some((read) => isAccessDenied(read.error));
    cache = null;
    return null;
  }
  const hostelRows = hostelsRead.rows;
  const planRows = plansRead.rows;
  const eventRows = eventsRead.rows;
  const roomRows = [];
  if (hostelRows.length) {
    for (let from = 0; ; from += 1e3) {
      const { data, error } = await supabase.from("hostel_rooms").select("id, hostel_id, label, sharing, capacity, fee_semester, meal_included, note").in("hostel_id", hostelRows.map((hostel) => hostel.id)).order("label").range(from, from + 999);
      if (error) {
        console.warn("hostel_rooms is unavailable:", error);
        servicesMissing = isMissingObjects$1(error);
        servicesAccessDenied = isAccessDenied(error);
        cache = null;
        return null;
      }
      const page = data || [];
      roomRows.push(...page);
      if (page.length < 1e3) break;
    }
  }
  const pack = {
    school,
    schoolKey,
    switches: servicesRead.rows[0] || null,
    hostels: hostelRows.map((hostel) => ({
      ...hostel,
      rooms: roomRows.filter((room) => room.hostel_id === hostel.id).sort((a, b) => String(a.label).localeCompare(String(b.label)))
    })),
    mealPlans: planRows,
    events: eventRows.sort((a, b) => String(a.starts_at || a.term).localeCompare(String(b.starts_at || b.term)))
  };
  cache = pack;
  cacheSchoolKey = schoolKey;
  cacheLoadedAt = Date.now();
  servicesMissing = false;
  servicesAccessDenied = false;
  void saveSnapshot(servicesSnapshotKey(school), pack);
  return pack;
}
async function saveSchoolSwitches(supabase, { school, switches, updatedBy }) {
  const cleanSchool = textOf$1(school, 100);
  if (cleanSchool.length < 3) {
    return { ok: false, message: "Name the school exactly as its own students write it." };
  }
  const payload = {
    school: cleanSchool,
    school_key: normalizeSchool(cleanSchool),
    updated_by: updatedBy || null
  };
  SWITCHES.forEach((name) => {
    payload[name] = Boolean(switches == null ? void 0 : switches[name]);
  });
  const { data, error } = await supabase.from("campus_services").upsert(payload, { onConflict: "school_key" }).select("school_key").maybeSingle();
  if (error) return writeFailure("the departments of that school", error);
  clearCampusServices();
  return { ok: true, name: (data == null ? void 0 : data.school_key) || payload.school_key, message: "".concat(cleanSchool, " now offers what you switched on.") };
}
function writeFailure(what, error) {
  if (isMissingObjects$1(error)) {
    return { ok: false, missing: true, message: "The campus service tables have not been created in your database yet." };
  }
  if (String((error == null ? void 0 : error.code) || "") === "42501") {
    return { ok: false, message: "Only the office of that school can change ".concat(what, ".") };
  }
  return { ok: false, message: "That could not be saved: ".concat((error == null ? void 0 : error.message) || "the database refused") };
}
async function addHostel(supabase, { school, name, gender, address, note, addedBy }) {
  const cleanName = textOf$1(name, 80);
  if (cleanName.length < 2) return { ok: false, message: "Enter the name of the hostel as the school writes it." };
  const cleanSchool = textOf$1(school, 100);
  const { data, error } = await supabase.from("hostels").insert({
    school: cleanSchool,
    name: cleanName,
    gender: ["men", "women", "mixed"].includes(gender) ? gender : "mixed",
    address: textOf$1(address, 160),
    note: textOf$1(note, 400),
    verified: false,
    added_by: addedBy || null
  }).select("id, name, gender").maybeSingle();
  if (error) {
    if (String((error == null ? void 0 : error.code) || "") === "23505") {
      clearCampusServices();
      return { ok: true, existed: true, message: "".concat(cleanName, " is already in that school's list.") };
    }
    return writeFailure("the hostel list", error);
  }
  clearCampusServices();
  return { ok: true, id: data == null ? void 0 : data.id, message: "".concat(cleanName, " is in the list. Add its rooms, then students can ask for a bed.") };
}
async function addRoom(supabase, { hostelId, label, sharing, capacity, feeSemester, mealIncluded, note }) {
  const cleanLabel = textOf$1(label, 40);
  if (!cleanLabel) return { ok: false, message: "Give the room a label the student will recognise." };
  const beds = Math.min(12, Math.max(1, Number(capacity) || 1));
  const fee = textOf$1(feeSemester, 12).replace(/[^0-9.]/g, "");
  const { error } = await supabase.from("hostel_rooms").insert({
    hostel_id: hostelId,
    label: cleanLabel,
    sharing: ["single", "twin", "double", "four", "other"].includes(sharing) ? sharing : "other",
    capacity: beds,
    fee_semester: fee ? Number(fee) : null,
    meal_included: Boolean(mealIncluded),
    note: textOf$1(note, 200)
  });
  if (error) {
    if (String((error == null ? void 0 : error.code) || "") === "23505") return { ok: true, existed: true, message: "Room ".concat(cleanLabel, " is already listed.") };
    return writeFailure("that room", error);
  }
  clearCampusServices();
  return { ok: true, message: "Room ".concat(cleanLabel, " is open for requests.") };
}
async function updateHostelRoom(supabase, { roomId, label, capacity }) {
  const cleanLabel = textOf$1(label, 40);
  const places = Math.min(3, Math.max(1, Number(capacity) || 1));
  if (!cleanLabel) return { ok: false, message: "Give the room a label students will recognise." };
  const { data, error } = await supabase.from("hostel_rooms").update({ label: cleanLabel, capacity: places, sharing: places === 1 ? "single" : places === 2 ? "twin" : "other" }).eq("id", roomId).select("id").maybeSingle();
  if (error) {
    if (String((error == null ? void 0 : error.code) || "") === "23505") return { ok: false, message: "Room ".concat(cleanLabel, " is already listed in this hostel.") };
    return writeFailure("that room", error);
  }
  if (!data) return { ok: false, message: "Only the housing office of this school can edit its rooms." };
  clearCampusServices();
  return { ok: true, message: "".concat(cleanLabel, " now has ").concat(places, " booking place").concat(places === 1 ? "" : "s", ".") };
}
async function loadHostelAvailability(supabase, { school, semester }) {
  const schoolKey = normalizeSchool(school);
  const cleanSemester = textOf$1(semester, 40);
  if (!schoolKey || cleanSemester.length < 3) return null;
  const { data, error } = await supabase.rpc("hostel_room_availability", {
    p_school_key: schoolKey,
    p_semester: cleanSemester
  });
  if (error) {
    console.warn("Hostel room availability is unavailable:", error);
    return null;
  }
  return new Map((data || []).map((row) => [row.room_id, Number(row.beds_available) || 0]));
}
async function bookHostelRoom(supabase, { roomId, semester, note }) {
  const cleanSemester = textOf$1(semester, 40);
  if (cleanSemester.length < 3) return { ok: false, message: "Say which semester you need the room for, like 2026/2027-1." };
  const { data, error } = await supabase.rpc("book_hostel_room", {
    p_room_id: roomId,
    p_semester: cleanSemester,
    p_note: textOf$1(note, 400)
  });
  if (error) {
    if (String((error == null ? void 0 : error.code) || "") === "23505") {
      return { ok: false, message: "You already have a booking or request for this semester. Cancel it before booking another room." };
    }
    return { ok: false, message: friendlyFailure(error, "the room could not be booked") };
  }
  return {
    ok: true,
    id: (data == null ? void 0 : data.booking_id) || data,
    booking: data,
    message: "Room request created. Pay using the university details below, submit the transaction reference, then wait for the housing office to verify it."
  };
}
async function submitHostelPayment(supabase, { bookingId, reference }) {
  const clean = textOf$1(reference, 120);
  if (clean.length < 4) return { ok: false, message: "Enter the M-Pesa transaction code or bank payment reference." };
  const { error } = await supabase.rpc("submit_hostel_payment", {
    p_booking_id: bookingId,
    p_reference: clean
  });
  if (error) return { ok: false, message: friendlyFailure(error, "the payment reference could not be submitted") };
  return { ok: true, message: "Payment reference sent to the housing office for checking." };
}
async function reviewHostelPayment(supabase, { bookingId, verified, note }) {
  const { error } = await supabase.rpc("review_hostel_payment", {
    p_booking_id: bookingId,
    p_verified: Boolean(verified),
    p_note: textOf$1(note, 400)
  });
  if (error) return { ok: false, message: friendlyFailure(error, "the payment could not be reviewed") };
  return { ok: true, message: verified ? "Payment verified. The housing office can now approve this room." : "Payment reference declined; the student can submit a corrected reference." };
}
async function saveHostelPaymentSettings(supabase, { school, emailDomains, paybillNumber, paybillAccountHint, bankName, bankBranch, bankAccountName, bankAccountNumber, paymentNote }) {
  const { error } = await supabase.rpc("save_hostel_payment_settings", {
    p_school: textOf$1(school, 100),
    p_email_domains: String(emailDomains || "").split(/[\s,;]+/).map((value) => value.trim().replace(/^@/, "")).filter(Boolean).slice(0, 20),
    p_paybill_number: textOf$1(paybillNumber, 40),
    p_paybill_account_hint: textOf$1(paybillAccountHint, 120),
    p_bank_name: textOf$1(bankName, 100),
    p_bank_branch: textOf$1(bankBranch, 100),
    p_bank_account_name: textOf$1(bankAccountName, 120),
    p_bank_account_number: textOf$1(bankAccountNumber, 60),
    p_payment_note: textOf$1(paymentNote, 400)
  });
  if (error) return { ok: false, message: friendlyFailure(error, "the university payment details could not be saved") };
  clearCampusServices();
  return { ok: true, message: "University hostel payment instructions saved." };
}
async function cancelBedRequest(supabase, bookingId) {
  const { error } = await supabase.rpc("cancel_hostel_booking", { p_booking_id: bookingId });
  if (error) return { ok: false, message: friendlyFailure(error, "that booking could not be cancelled") };
  return { ok: true, message: "Booking cancelled. The room place is available again." };
}
async function decideBed(supabase, { bookingId, decision, note }) {
  if (!["approved", "rejected", "cancelled"].includes(decision)) {
    return { ok: false, message: "That decision is not one the office can make." };
  }
  const { error } = await supabase.rpc("decide_hostel_booking", {
    p_booking_id: bookingId,
    p_decision: decision,
    p_note: textOf$1(note, 400)
  });
  if (error) return { ok: false, message: friendlyFailure(error, decision === "approved" ? "that room is already full" : "the decision was refused") };
  return { ok: true, message: decision === "approved" ? "Bed approved." : "Decision sent." };
}
function friendlyFailure(error, fallback) {
  const message = String((error == null ? void 0 : error.message) || "").replace(/^[^:]*:\s*/, "").trim();
  if (isMissingObjects$1(error)) return "The campus service tables have not been created in your database yet.";
  return message || fallback;
}
async function loadMyBedRequests(supabase) {
  const { data, error } = await supabase.rpc("my_bed_requests");
  if (error) {
    console.warn("My bed requests are unavailable:", error);
    return null;
  }
  return data || [];
}
async function loadBedRequestsForSchool(supabase, school) {
  const schoolKey = normalizeSchool(school);
  if (!schoolKey) return null;
  const { data, error } = await supabase.rpc("school_bed_requests", { p_school_key: schoolKey });
  if (error) {
    console.warn("The housing office list is unavailable:", error);
    return null;
  }
  return data || [];
}
async function addMealPlan(supabase, { school, name, kind, priceWeekly, priceSemester, menu, note, hostelId, createdBy }) {
  const cleanName = textOf$1(name, 80);
  if (cleanName.length < 2) return { ok: false, message: "Give the plan a name students will search for." };
  const cleanSchool = textOf$1(school, 100);
  const { error } = await supabase.from("meal_plans").insert({
    school: cleanSchool,
    hostel_id: hostelId || null,
    name: cleanName,
    kind: ["full", "half", "light", "self_catering", "other"].includes(kind) ? kind : "full",
    price_weekly: money(priceWeekly),
    price_semester: money(priceSemester),
    menu: textOf$1(menu, 2e3),
    note: textOf$1(note, 400),
    created_by: createdBy || null
  });
  if (error) return writeFailure("the catering list", error);
  clearCampusServices();
  return { ok: true, message: "".concat(cleanName, " is on the catering board.") };
}
async function loadMealSubscriptions(supabase, school, { includeOffice = false } = {}) {
  const mineResult = await supabase.rpc("my_meal_subscriptions_v1");
  const mineError = mineResult.error || null;
  let officeRows = [];
  let officeError = null;
  if (school && includeOffice) {
    const officeResult = await supabase.rpc("school_meal_subscriptions_v1", {
      p_school_key: normalizeSchool(school)
    });
    officeRows = officeResult.data || [];
    officeError = officeResult.error || null;
  }
  return {
    mine: mineResult.data || [],
    mineError,
    office: officeRows,
    officeError
  };
}
async function requestMealSubscription(supabase, { planId, semester }) {
  const cleanSemester = textOf$1(semester, 40);
  if (!planId) return { ok: false, message: "Choose a meal plan first." };
  if (cleanSemester.length < 3) return { ok: false, message: "Enter the semester, for example 2026/2027-1." };
  const { data, error } = await supabase.rpc("request_meal_subscription_v1", {
    p_meal_plan_id: planId,
    p_semester: cleanSemester
  });
  if (error) return { ok: false, message: mealSubscriptionFailure(error) };
  return { ok: true, id: data, message: "Your request was sent to the catering office." };
}
async function reviewMealSubscription(supabase, { subscriptionId, approve, note = "" }) {
  const { data, error } = await supabase.rpc("review_meal_subscription_v1", {
    p_subscription_id: subscriptionId,
    p_approve: Boolean(approve),
    p_note: textOf$1(note, 400)
  });
  if (error) return { ok: false, message: mealSubscriptionFailure(error) };
  return { ok: true, status: data, message: approve ? "Meal plan approved for this semester." : "Meal plan request declined." };
}
async function cancelMealSubscription(supabase, subscriptionId) {
  const { data, error } = await supabase.rpc("cancel_my_meal_subscription_v1", {
    p_subscription_id: subscriptionId
  });
  if (error) return { ok: false, message: mealSubscriptionFailure(error) };
  return data ? { ok: true, message: "Meal-plan request cancelled." } : { ok: false, message: "This request can no longer be cancelled." };
}
function mealSubscriptionFailure(error) {
  if (isMissingObjects$1(error)) return "The meal-plan service is not ready on the server yet. Refresh after the database setup is applied.";
  if (String((error == null ? void 0 : error.code) || "") === "42501") return error.message || "Sign in again or check that you are using the correct school account.";
  return (error == null ? void 0 : error.message) || "The meal-plan request could not be completed. Check your connection and try again.";
}
function money(value) {
  const digits = textOf$1(value, 12).replace(/[^0-9.]/g, "");
  return digits ? Number(digits) : null;
}
async function addChaplaincyEvent(supabase, {
  school,
  title,
  kind,
  term,
  startsAt,
  endsAt,
  venue,
  description,
  repeat,
  weekday,
  startTime,
  contact,
  createdBy
}) {
  const cleanTitle = textOf$1(title, 120);
  if (cleanTitle.length < 3) return { ok: false, message: "Write the name of the programme as it appears on the notice board." };
  const recurring = ["weekly", "monthly"].includes(repeat);
  if (!recurring && !startsAt) return { ok: false, message: "Give the date, or make it a programme that repeats." };
  if (recurring && !(weekday && startTime)) return { ok: false, message: "A repeating programme needs a day and a time." };
  const kinds = ["chapel", "crusade", "prayer", "fellowship", "service", "retreat", "other"];
  const { error } = await supabase.from("chaplaincy_events").insert({
    school: textOf$1(school, 100),
    title: cleanTitle,
    kind: kinds.includes(kind) ? kind : "chapel",
    term: textOf$1(term, 60),
    starts_at: recurring ? null : new Date(startsAt).toISOString(),
    ends_at: endsAt ? new Date(endsAt).toISOString() : null,
    venue: textOf$1(venue, 160),
    description: textOf$1(description, 2e3),
    repeat: recurring ? repeat : "none",
    weekday: recurring ? Math.min(7, Math.max(1, Number(weekday) || 1)) : null,
    start_time: recurring ? textOf$1(startTime, 8) : null,
    contact: textOf$1(contact, 120),
    created_by: createdBy || null
  });
  if (error) return writeFailure("the chaplaincy calendar", error);
  clearCampusServices();
  return { ok: true, message: "".concat(cleanTitle, " is on the year's programme.") };
}
async function sendPrayerRequest(supabase, { school, studentId, request, kind, answerable }) {
  const clean = textOf$1(request, 1e3);
  if (!studentId) return { ok: false, message: "Open the app and sign in before sending a request." };
  if (clean.length < 3) return { ok: false, message: "Write what you want prayed for." };
  const { error } = await supabase.from("prayer_requests").insert({
    school: textOf$1(school, 100),
    student_id: studentId,
    request: clean,
    kind: ["prayer", "counsel", "thanksgiving", "other"].includes(kind) ? kind : "prayer",
    answerable: answerable !== false
  });
  if (error) return writeFailure("the chaplaincy", error);
  return { ok: true, message: "Sent to the chaplaincy. Only the chaplain and you will see it." };
}
async function loadPrayerRequests(supabase, { mine = false, userId = "" } = {}) {
  let query = supabase.from("prayer_requests").select("id, school, request, kind, status, reply, answered_at, created_at, answerable").order("created_at", { ascending: false }).limit(60);
  if (mine) query = query.eq("student_id", userId);
  const { data, error } = await query;
  if (error) {
    console.warn("prayer_requests is unavailable:", error);
    return null;
  }
  return data || [];
}
async function answerPrayerRequest(supabase, { requestId, chaplainId, reply }) {
  const clean = textOf$1(reply, 1e3);
  if (clean.length < 2) return { ok: false, message: "Write what you want to say back." };
  const { error } = await supabase.from("prayer_requests").update({
    status: "answered",
    reply: clean,
    answered_by: chaplainId || null,
    answered_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", requestId);
  if (error) return writeFailure("that reply", error);
  return { ok: true, message: "Your reply is with the student." };
}
const MISSING_CODES = ["42P01", "42703", "42883", "PGRST202", "PGRST204", "PGRST205", "PGRST301"];
const PHOTO_FOLDER = "found-items/";
const PHOTO_BUCKET = "campus-private-media";
const FOUND_KINDS = [
  { value: "student_id", label: "Student ID" },
  { value: "national_id", label: "National ID" },
  { value: "passport", label: "Passport" },
  { value: "drivers_license", label: "Driving licence" },
  { value: "bank_card", label: "Bank card" },
  { value: "phone", label: "Phone" },
  { value: "laptop", label: "Laptop" },
  { value: "book", label: "Book or notes" },
  { value: "keys", label: "Keys" },
  { value: "wallet", label: "Wallet" },
  { value: "other", label: "Something else" }
];
const KEPT_PLACES = [
  { value: "with_finder", label: "I am keeping it myself" },
  { value: "security_desk", label: "It is with the campus security desk" },
  { value: "lost_office", label: "It is at the lost and found office" }
];
let foundMissing = false;
function isFoundItemsMissing() {
  return foundMissing;
}
function clearFoundItemsMissing() {
  foundMissing = false;
}
function isMissingObjects(error) {
  return MISSING_CODES.includes(String((error == null ? void 0 : error.code) || "")) || /does not exist|not found|relation|schema cache|could not find/i.test(String((error == null ? void 0 : error.message) || ""));
}
function textOf(value, max) {
  return String(value != null ? value : "").trim().slice(0, max);
}
function foundKindLabel(value) {
  const kind = FOUND_KINDS.find((item) => item.value === value);
  return kind ? kind.label : "Something else";
}
function keptPlaceLabel(value) {
  const place = KEPT_PLACES.find((item) => item.value === value);
  return place ? place.label : "I am keeping it myself";
}
function readFailure(error, fallback) {
  if (isMissingObjects(error)) {
    foundMissing = true;
    return "Found documents are not set up in your database yet. Use Finish setup.";
  }
  const message = String((error == null ? void 0 : error.message) || "").replace(/^[^:]*:\s*/, "").trim();
  return message || fallback;
}
async function uploadFoundPhoto(supabase, userId, file) {
  const { uploadCampusMedia, validateCampusMedia, prepareImageForUpload } = await __vitePreload(async () => {
    const { uploadCampusMedia: uploadCampusMedia2, validateCampusMedia: validateCampusMedia2, prepareImageForUpload: prepareImageForUpload2 } = await import("./media-Bc4h7MV7.js");
    return { uploadCampusMedia: uploadCampusMedia2, validateCampusMedia: validateCampusMedia2, prepareImageForUpload: prepareImageForUpload2 };
  }, true ? __vite__mapDeps([0,1]) : void 0);
  await validateCampusMedia(file);
  return uploadCampusMedia(
    supabase,
    userId,
    await prepareImageForUpload(file),
    () => {
    },
    PHOTO_BUCKET,
    PHOTO_FOLDER
  );
}
async function reportFoundItem(supabase, {
  userId,
  kind,
  number,
  place,
  heldAt,
  photo,
  foundAt
}) {
  const cleanNumber = textOf(number, 32);
  if (cleanNumber.replace(/\s+/g, "").length < 3) {
    return { ok: false, message: "Type the number printed on the document, as it is printed." };
  }
  const cleanPlace = textOf(place, 200);
  if (cleanPlace.length < 3) {
    return { ok: false, message: "Say where you found it, so the owner knows where to come." };
  }
  if (!userId) return { ok: false, message: "Open the app and sign in first." };
  let photoPath = "";
  if (photo) {
    try {
      photoPath = await uploadFoundPhoto(supabase, userId, photo);
    } catch (error2) {
      console.warn("The photograph of the document could not be uploaded:", error2);
      return {
        ok: false,
        message: (error2 == null ? void 0 : error2.message) && !/storage|bucket|400|403/i.test(String(error2 == null ? void 0 : error2.message)) ? String(error2.message) : "That photograph could not be uploaded. Send the report without it, or try again."
      };
    }
  }
  const { data, error } = await supabase.rpc("report_found_item", {
    p_kind: FOUND_KINDS.some((item) => item.value === kind) ? kind : "other",
    p_number: cleanNumber,
    p_place: cleanPlace,
    p_held_at: KEPT_PLACES.some((item) => item.value === heldAt) ? heldAt : "with_finder",
    p_photo_path: photoPath || null,
    p_found_at: foundAt ? new Date(foundAt).toISOString() : null
  });
  if (error) return { ok: false, message: readFailure(error, "that report could not be filed") };
  const result = String((data == null ? void 0 : data.result) || "");
  if (result === "matched") {
    return {
      ok: true,
      matched: true,
      id: (data == null ? void 0 : data.id) || null,
      message: "The owner has been told, privately. Only the desk of your school ever sees your name."
    };
  }
  if (result === "own") {
    return {
      ok: true,
      matched: true,
      id: (data == null ? void 0 : data.id) || null,
      message: "That number is your own account. The report is on record for the desk."
    };
  }
  if (result === "duplicate") {
    return {
      ok: true,
      duplicate: true,
      message: "You already sent that number in. Nothing was repeated."
    };
  }
  if (result === "too_many") {
    return {
      ok: false,
      limited: true,
      message: "One account files six documents a day, so numbers cannot be walked through this page. The desk will take your next one tomorrow."
    };
  }
  return {
    ok: true,
    matched: false,
    id: (data == null ? void 0 : data.id) || null,
    message: "No account here carries that number yet. The report stays with the desk, so the owner can ask there."
  };
}
async function loadMyFoundItems(supabase) {
  const { data, error } = await supabase.rpc("my_found_items");
  if (error) {
    console.warn("Your found documents are unavailable:", error);
    if (isMissingObjects(error)) foundMissing = true;
    return null;
  }
  return data || [];
}
async function markFoundItemSeen(supabase, itemId) {
  const { error } = await supabase.rpc("seen_found_item", { p_item_id: itemId });
  if (error) {
    console.warn("The alert could not be marked as read:", error);
    return { ok: false, message: readFailure(error, "that alert could not be cleared") };
  }
  return { ok: true };
}
async function loadMyFoundReports(supabase) {
  const { data, error } = await supabase.rpc("my_found_reports");
  if (error) {
    console.warn("Your own reports are unavailable:", error);
    if (isMissingObjects(error)) foundMissing = true;
    return null;
  }
  return (data || []).filter((row) => !row.was_matched);
}
async function loadSchoolFoundItems(supabase, school) {
  const { data, error } = await supabase.rpc("school_found_items", {
    p_school_key: normalizeSchool(school)
  });
  if (error) {
    console.warn("The found documents desk is unavailable:", error);
    if (isMissingObjects(error)) foundMissing = true;
    return null;
  }
  return data || [];
}
async function setFoundItemResult(supabase, { itemId, status, heldAt }) {
  if (!["open", "returned"].includes(status)) {
    return { ok: false, message: "That is not a state a found document can be in." };
  }
  const { error } = await supabase.rpc("set_found_item_result", {
    p_item_id: itemId,
    p_status: status,
    p_held_at: KEPT_PLACES.some((item) => item.value === heldAt) ? heldAt : null
  });
  if (error) {
    const message = readFailure(error, "the desk refused that change");
    if (String((error == null ? void 0 : error.code) || "") === "42501") {
      return { ok: false, message: "Only the finder, the owner or the desk of that school can change this." };
    }
    return { ok: false, message };
  }
  return {
    ok: true,
    message: status === "returned" ? "Marked as given back." : "The record of this document is open again."
  };
}
async function resolveFoundPhoto(supabase, token) {
  if (!token) return "";
  const { resolveCampusMediaUrl } = await __vitePreload(async () => {
    const { resolveCampusMediaUrl: resolveCampusMediaUrl2 } = await import("./media-Bc4h7MV7.js");
    return { resolveCampusMediaUrl: resolveCampusMediaUrl2 };
  }, true ? __vite__mapDeps([0,1]) : void 0);
  try {
    return await resolveCampusMediaUrl(supabase, token);
  } catch (error) {
    console.warn("That photograph could not be opened:", error);
    return "";
  }
}
const foundItems = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  FOUND_KINDS,
  KEPT_PLACES,
  clearFoundItemsMissing,
  foundKindLabel,
  isFoundItemsMissing,
  keptPlaceLabel,
  loadMyFoundItems,
  loadMyFoundReports,
  loadSchoolFoundItems,
  markFoundItemSeen,
  reportFoundItem,
  resolveFoundPhoto,
  setFoundItemResult
}, Symbol.toStringTag, { value: "Module" }));
export {
  loadMealSubscriptions as A,
  setFoundItemResult as B,
  markFoundItemSeen as C,
  loadMyFoundItems as D,
  loadMyFoundReports as E,
  FOUND_KINDS as F,
  loadSchoolFoundItems as G,
  isFoundItemsMissing as H,
  addChaplaincyEvent as I,
  sendPrayerRequest as J,
  KEPT_PLACES as K,
  reportFoundItem as L,
  clearCampusServices as M,
  foundItems as N,
  saveHostelPaymentSettings as a,
  addHostel as b,
  addRoom as c,
  addMealPlan as d,
  isCampusServicesAccessDenied as e,
  loadMyBedRequests as f,
  loadBedRequestsForSchool as g,
  loadPrayerRequests as h,
  isCampusServicesMissing as i,
  loadHostelAvailability as j,
  cancelMealSubscription as k,
  loadCampusServices as l,
  reviewMealSubscription as m,
  normalizeSchool as n,
  reviewHostelPayment as o,
  decideBed as p,
  answerPrayerRequest as q,
  requestMealSubscription as r,
  saveSchoolSwitches as s,
  foundKindLabel as t,
  keptPlaceLabel as u,
  resolveFoundPhoto as v,
  updateHostelRoom as w,
  submitHostelPayment as x,
  cancelBedRequest as y,
  bookHostelRoom as z
};

const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/esm-ChQbw_O0.js","assets/preload-helper-BsroaPdf.js","assets/supabase-D6o4bOde.js","assets/index-1ExBtk0x.js","assets/media-Bc4h7MV7.js","assets/_commonjsHelpers-DWwsNxpa.js","assets/media-save-iVrOlR7-.js","assets/video-convert-MXT8gnJH.js","assets/post-media-editor-DQphPX8_.js","assets/found-items-Cqp0YZpq.js","assets/offline-store-DjoQFWCz.js","assets/chat-organize-bRdRge5-.js","assets/offline-banner-WF-gBRW1.js","assets/offline-banner-Bag5Wzp0.css","assets/profile-identity-DicoBvRH.js","assets/esm-BNX8Al15.js"])))=>i.map(i=>d[i]);
function __vite_legacy_guard() {
  import.meta.url;
  import("_").catch(() => 1);
  (async function* () {
  })().next();
}
;
import "./modulepreload-polyfill-DaKOjhqt.js";
import { _ as __vitePreload } from "./preload-helper-BsroaPdf.js";
import { t as translate, f as showSetupCard, i as installVitePreloadRecovery, a as initializeLanguageSelector, b as initializeAppInstallation, g as initializeAppSharing, h as themeMode, j as setThemeMode, s as setOfflineBanner, k as copyLink, c as initializeTheme, S as Share } from "./offline-banner-WF-gBRW1.js";
import { i as installProfilePhotoViewer, a as initializeSettingsMenus, f as followTarget, g as guessMediaType, o as openInPhonePlayer, s as setMessageBadge, b as buildInviteUrl, n as normalizeUsername, c as isValidUsername, d as isPhoneAccount, e as callWatchListening, h as startCallWatch, r as registerPush, m as markCallWatchPush, j as isChatMutedHere, p as playMessageTone, k as clearUserChatCache, l as canonicalPhone, q as storedPhone, t as renderInviteQr, u as shareMyInvite, v as loadGroups, w as confirmContentWarning, x as announcePush, y as lookupPhoneAccount, z as phoneAccountEmail, A as initializeAppLock, B as callWatchLaunchTarget } from "./chat-organize-bRdRge5-.js";
import { C as Capacitor, s as supabase, a as registerPlugin, i as isServiceRestrictedMode, b as rememberOfflineUser, f as forgetOfflineUser, c as isServiceRestrictedError, d as isNetworkError, e as readOfflineUser, r as resolveBootUser } from "./supabase-D6o4bOde.js";
import { i as isMissingSchemaObject, s as setMemberAvatar, m as memberDisplayName, a as appendRoleBadge, r as roleName, b as memberRole, c as roleColumn, n as noteMissingRoleColumn } from "./profile-identity-DicoBvRH.js";
import { l as loadCompanyDirectory, b as loadPendingProfile, d as syncPendingProfile, e as savePendingProfile, f as clearPendingProfile } from "./company-directory-0nWEIXvX.js";
import { e as ensureStaffAccess } from "./staff-verification-6eymyzkz.js";
import { loadLivePromotions, loadPromotionLedger, isPromotionsMissing, savePromotion, retirePromotion } from "./promotions-CMFgdSVI.js";
import { c as clearUserSnapshots, s as snapshotKey, r as readSnapshot, a as saveSnapshot, b as clearSnapshot } from "./offline-store-DjoQFWCz.js";
import "./index-1ExBtk0x.js";
const LIVE_BANNER_ID = String("").trim();
const BANNER_ID = LIVE_BANNER_ID;
let sdkReady = false;
let bannerCreated = false;
let bannerVisible = false;
let admobPromise;
let pluginPromise;
function isAndroidNative() {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
}
async function loadPlugin() {
  if (!pluginPromise) pluginPromise = __vitePreload(() => import("./esm-ChQbw_O0.js"), true ? __vite__mapDeps([0,1,2,3]) : void 0);
  return pluginPromise;
}
async function initializeAdMob() {
  if (sdkReady) return true;
  if (!admobPromise) {
    admobPromise = (async () => {
      const { AdMob, AdmobConsentStatus } = await loadPlugin();
      let consent = await AdMob.requestConsentInfo();
      if (consent.isConsentFormAvailable && consent.status === AdmobConsentStatus.REQUIRED) {
        consent = await AdMob.showConsentForm();
      }
      if (!consent.canRequestAds) return false;
      const { MaxAdContentRating } = await loadPlugin();
      await AdMob.initialize({ maxAdContentRating: MaxAdContentRating.General });
      sdkReady = true;
      return true;
    })().catch((error) => {
      admobPromise = null;
      console.info("Campus Connect ads are unavailable right now.", error);
      return false;
    });
  }
  return admobPromise;
}
async function syncFeedAd(shouldShow) {
  if (!isAndroidNative()) return;
  if (!shouldShow || !BANNER_ID) {
    if (bannerVisible) {
      try {
        const { AdMob } = await loadPlugin();
        await AdMob.hideBanner();
      } catch (error) {
        console.info("Campus Connect could not hide its feed ad.", error);
      }
      bannerVisible = false;
    }
    return;
  }
  if (bannerVisible || !await initializeAdMob()) return;
  try {
    const { AdMob, BannerAdPosition, BannerAdSize } = await loadPlugin();
    if (bannerCreated) {
      await AdMob.resumeBanner();
    } else {
      await AdMob.showBanner({
        adId: BANNER_ID,
        adSize: BannerAdSize.ADAPTIVE_BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        /* Keep the native banner above the app's bottom navigation. */
        margin: 88,
        npa: true,
        isTesting: false
      });
      bannerCreated = true;
    }
    bannerVisible = true;
  } catch (error) {
    console.info("Campus Connect feed ad did not load.", error);
  }
}
async function showAdPrivacyOptions() {
  if (!isAndroidNative()) return false;
  try {
    const { AdMob } = await loadPlugin();
    await AdMob.showPrivacyOptionsForm();
    return true;
  } catch (error) {
    console.info("Campus Connect ad privacy options are unavailable.", error);
    return false;
  }
}
function initializePasswordVisibility() {
  const passwordInputs = [...document.querySelectorAll('input[type="password"]')];
  const controls = [];
  for (const input of passwordInputs) {
    const wrapper = document.createElement("div");
    wrapper.className = "password-control";
    input.parentElement.insertBefore(wrapper, input);
    wrapper.appendChild(input);
    const toggle = document.createElement("button");
    toggle.className = "secondary password-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-controls", input.id);
    toggle.setAttribute("aria-pressed", "false");
    toggle.addEventListener("click", () => {
      const visible = input.type === "text";
      input.type = visible ? "password" : "text";
      toggle.setAttribute("aria-pressed", String(!visible));
      updateToggle(toggle, !visible);
      input.focus();
    });
    wrapper.appendChild(toggle);
    controls.push(toggle);
    updateToggle(toggle, false);
  }
  document.addEventListener("campus-connect:language-change", () => {
    for (const toggle of controls) {
      updateToggle(toggle, toggle.getAttribute("aria-pressed") === "true");
    }
  });
}
function updateToggle(button2, visible) {
  const label = translate(visible ? "Hide password" : "Show password");
  button2.textContent = label;
  button2.setAttribute("aria-label", label);
}
const PROFILE_COLUMNS = "username, full_name, university, programme_id, role, employment_status, staff_id_number, lecturer_since, created_at";
const SUBMISSION_COLUMNS = "id, user_id, national_id_number, staff_id_number, introduction_letter_number, national_id_path, staff_id_path, introduction_letter_path, status, review_note, created_at";
const DOCS = [
  { number: "national_id_number", path: "national_id_path", file: "National ID" },
  { number: "staff_id_number", path: "staff_id_path", file: "Staff ID card" },
  { number: "introduction_letter_number", path: "introduction_letter_path", file: "Letter of introduction" }
];
function injectStyles$1() {
  if (document.getElementById("admin-staff-styles")) return;
  const style = document.createElement("style");
  style.id = "admin-staff-styles";
  style.textContent = "\n.admin-staff-row{margin:0 0 10px;padding:12px;border:1px solid var(--border,#e9edef);\n  border-radius:12px;background:color-mix(in srgb, var(--primary,#00a884) 5%, var(--panel,#fff))}\n.admin-staff-who{margin:0 0 8px;font-size:13.5px;font-weight:700;overflow-wrap:anywhere}\n.admin-staff-when{margin:0 0 10px;font-size:12px;color:var(--muted,#667781)}\n.admin-staff-docs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}\n.admin-staff-doc{display:flex;flex-wrap:wrap;align-items:center;gap:6px;width:100%;font-size:12.5px;color:var(--muted,#667781)}\n.admin-staff-doc code{flex:1 1 auto;min-width:120px;font-size:12.5px;color:var(--text,#111b21);overflow-wrap:anywhere}\n.admin-staff-doc button{flex:0 0 auto;padding:5px 10px;font-size:12px}\n.admin-staff-note{width:100%;margin:0 0 8px;font-size:13px}\n.admin-staff-actions{display:flex;flex-wrap:wrap;gap:8px}\n.admin-staff-actions button{flex:1 1 auto;min-width:120px}\n.admin-staff-yes{background:var(--primary,#00a884);border:none;color:#04150f;font-weight:800}\n.admin-staff-no{border:1px solid #e1306c;color:#e1306c;background:transparent}\n.admin-staff-empty{margin:0;font-size:13px;color:var(--muted,#667781)}\n.admin-staff-hint{margin:0 0 10px;font-size:12.5px;line-height:1.5;color:var(--muted,#667781)}\n.admin-staff-fix{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}\n.admin-staff-fix input,.admin-staff-fix select{flex:1 1 150px;min-width:0;padding:7px 9px;font-size:12.5px;\n  border:1px solid var(--border,#e9edef);border-radius:9px;background:var(--panel,#fff);color:var(--text,#111b21)}\n.admin-staff-fix button{flex:1 1 auto;min-width:150px}\n";
  document.head.appendChild(style);
}
function button(label, className, onClick) {
  const el = document.createElement("button");
  el.type = "button";
  el.textContent = translate(label);
  if (className) el.className = className;
  el.addEventListener("click", onClick);
  return el;
}
function note(text) {
  const p = document.createElement("p");
  p.className = "admin-staff-empty";
  p.textContent = text;
  return p;
}
function when(dateValue) {
  if (!dateValue) return "";
  const date = new Date(dateValue);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
}
function fill(target, nodes) {
  if (!target) return;
  target.replaceChildren(...nodes);
}
async function setBusy(row, busy) {
  for (const el of row.querySelectorAll("button")) el.disabled = busy;
}
async function openDocument(anchor, submission, pathKey) {
  anchor.textContent = translate("Opening…");
  try {
    const { resolveCampusMediaUrl } = await __vitePreload(async () => {
      const { resolveCampusMediaUrl: resolveCampusMediaUrl2 } = await import("./media-Bc4h7MV7.js");
      return { resolveCampusMediaUrl: resolveCampusMediaUrl2 };
    }, true ? __vite__mapDeps([4,5]) : void 0);
    const url = await resolveCampusMediaUrl(supabase, submission[pathKey]);
    window.open(url, "_blank", "noopener,noreferrer");
    anchor.textContent = translate("View photo");
  } catch (error) {
    console.error("Could not open a staff document:", error);
    anchor.textContent = translate("Could not open");
  }
}
function buildSubmissionRow(submission, member) {
  const row = document.createElement("div");
  row.className = "admin-staff-row";
  const who = document.createElement("p");
  who.className = "admin-staff-who";
  who.textContent = [
    "@".concat((member == null ? void 0 : member.username) || "?"),
    (member == null ? void 0 : member.full_name) || translate("(no name)"),
    (member == null ? void 0 : member.university) || ""
  ].filter(Boolean).join(" · ");
  row.appendChild(who);
  const sent = when(submission.created_at);
  if (sent) {
    const date = document.createElement("p");
    date.className = "admin-staff-when";
    date.textContent = "".concat(translate("Sent"), ": ").concat(sent);
    row.appendChild(date);
  }
  const docs = document.createElement("div");
  docs.className = "admin-staff-docs";
  for (const doc of DOCS) {
    const line = document.createElement("div");
    line.className = "admin-staff-doc";
    const name = document.createElement("span");
    name.textContent = "".concat(translate(doc.file), ": ");
    const value = document.createElement("code");
    value.textContent = submission[doc.number] || "-";
    const view = button("View photo", "", (event) => {
      const anchor = event.currentTarget;
      void openDocument(anchor, submission, doc.path);
    });
    line.append(name, value, view);
    docs.appendChild(line);
  }
  row.appendChild(docs);
  const noteInput = document.createElement("input");
  noteInput.className = "admin-staff-note";
  noteInput.type = "text";
  noteInput.maxLength = 300;
  noteInput.placeholder = translate("Reason shown to the lecturer if you reject (optional)");
  row.appendChild(noteInput);
  const actions = document.createElement("div");
  actions.className = "admin-staff-actions";
  actions.append(
    button("Approve", "admin-staff-yes", () => void decide(row, submission, true, noteInput.value)),
    button("Reject", "admin-staff-no", () => void decide(row, submission, false, noteInput.value))
  );
  row.appendChild(actions);
  return row;
}
async function decide(row, submission, approve, noteText) {
  await setBusy(row, true);
  try {
    const { error } = await supabase.rpc("review_lecturer_submission", {
      p_submission_id: submission.id,
      p_approve: approve,
      p_note: String(noteText || "").trim().slice(0, 300)
    });
    if (error) throw error;
    await loadStaffReviews();
  } catch (error) {
    console.error("Staff review failed:", error);
    reportStatus(error);
    await setBusy(row, false);
  }
}
function reportStatus(error) {
  const status = document.getElementById("adminStatus");
  if (!status) return;
  status.className = "status error";
  status.textContent = (error == null ? void 0 : error.code) === "42501" ? translate("Only an app admin can do that.") : (error == null ? void 0 : error.message) || translate("That action did not work. Try again.");
}
let programmeChoices = null;
async function loadProgrammeChoices() {
  if (programmeChoices) return programmeChoices;
  const { data, error } = await supabase.from("programmes").select("id, school, name").order("school", { ascending: true }).order("name", { ascending: true }).limit(400);
  if (error || !(data == null ? void 0 : data.length)) return null;
  programmeChoices = data;
  return programmeChoices;
}
async function applyIdentityFix(member, schoolField, programmeField, save) {
  const original = save.textContent;
  save.disabled = true;
  save.textContent = translate("Saving...");
  try {
    const university = schoolField.value.trim().slice(0, 100);
    if (university && university !== (member.university || "")) {
      const { error } = await supabase.rpc("set_member_university", {
        p_user: member.id,
        p_university: university
      });
      if (error) throw error;
    }
    const programmeId = programmeField.value || null;
    if ((member.programme_id || null) !== programmeId) {
      const { error } = await supabase.rpc("set_member_programme", {
        p_user: member.id,
        p_programme_id: programmeId
      });
      if (error) throw error;
    }
    await loadStaffReviews();
  } catch (error) {
    console.error("Could not correct a member's school or programme:", error);
    reportStatus(error);
    save.disabled = false;
    save.textContent = original;
  }
}
function buildIdentityFix(member) {
  if (!programmeChoices) return null;
  const wrap = document.createElement("div");
  wrap.className = "admin-staff-fix";
  const schoolField = document.createElement("input");
  schoolField.type = "text";
  schoolField.maxLength = 100;
  schoolField.value = member.university || "";
  schoolField.placeholder = translate("University");
  schoolField.setAttribute("aria-label", translate("University"));
  const programmeField = document.createElement("select");
  programmeField.setAttribute("aria-label", translate("My programme"));
  const blank = document.createElement("option");
  blank.value = "";
  blank.textContent = translate("No programme");
  programmeField.append(blank);
  const schools = /* @__PURE__ */ new Map();
  for (const programme of programmeChoices) {
    if (!schools.has(programme.school)) schools.set(programme.school, []);
    schools.get(programme.school).push(programme);
  }
  for (const [school, list] of schools) {
    const group = document.createElement("optgroup");
    group.label = school;
    for (const programme of list) {
      const option = document.createElement("option");
      option.value = programme.id;
      option.textContent = programme.name;
      group.appendChild(option);
    }
    programmeField.appendChild(group);
  }
  if (member.programme_id) programmeField.value = member.programme_id;
  const save = button("Save school and programme", "admin-staff-yes", (event) => {
    void applyIdentityFix(member, schoolField, programmeField, event.currentTarget);
  });
  wrap.append(schoolField, programmeField, save);
  return wrap;
}
function buildLecturerRow(member) {
  const row = document.createElement("div");
  row.className = "admin-staff-row";
  const who = document.createElement("p");
  who.className = "admin-staff-who";
  who.textContent = [
    "@".concat(member.username),
    member.full_name || translate("(no name)"),
    member.staff_id_number ? "".concat(translate("Staff ID card"), ": ").concat(member.staff_id_number) : translate("No staff ID card yet")
  ].filter(Boolean).join(" · ");
  row.appendChild(who);
  const since = when(member.lecturer_since);
  if (since) {
    const date = document.createElement("p");
    date.className = "admin-staff-when";
    date.textContent = "".concat(translate("Lecturer since"), ": ").concat(since);
    row.appendChild(date);
  }
  const fix = buildIdentityFix(member);
  if (fix) row.appendChild(fix);
  const actions = document.createElement("div");
  actions.className = "admin-staff-actions";
  if (member.employment_status !== "passive") {
    let armed = false;
    const archive = button("Archive as a former lecturer", "admin-staff-no", (event) => {
      const el = event.currentTarget;
      if (!armed) {
        armed = true;
        el.textContent = translate("Tap again to confirm");
        return;
      }
      void confirmArchive(el, member);
    });
    actions.appendChild(archive);
  }
  let armedStudent = false;
  const toStudent = button("Make a Student", "admin-staff-no", (event) => {
    const el = event.currentTarget;
    if (!armedStudent) {
      armedStudent = true;
      el.textContent = translate("Tap again to confirm");
      return;
    }
    void confirmMakeStudent(el, member);
  });
  actions.appendChild(toStudent);
  row.appendChild(actions);
  return row;
}
async function confirmMakeStudent(buttonEl, member) {
  const row = buttonEl.closest(".admin-staff-row") || buttonEl.parentElement;
  await setBusy(row, true);
  try {
    const { error } = await supabase.rpc("set_user_role", {
      p_user_id: member.id,
      p_role: "student"
    });
    if (error) throw error;
    const status = document.getElementById("adminStatus");
    if (status) {
      status.className = "status";
      status.textContent = "".concat(translate("Role updated"), ": @").concat(member.username);
    }
    await loadStaffReviews();
  } catch (error) {
    console.error("Could not return the member to the student side:", error);
    reportStatus(error);
    await setBusy(row, false);
  }
}
async function confirmArchive(buttonEl, member) {
  const row = buttonEl.closest(".admin-staff-row") || buttonEl.parentElement;
  await setBusy(row, true);
  try {
    const { error } = await supabase.rpc("archive_lecturer", { p_user_id: member.id });
    if (error) throw error;
    await loadStaffReviews();
  } catch (error) {
    console.error("Could not archive a lecturer:", error);
    reportStatus(error);
    await setBusy(row, false);
  }
}
async function loadSubmissions() {
  const list = document.getElementById("staffSubmissionList");
  if (!list) return;
  const { data, error } = await supabase.from("lecturer_submissions").select(SUBMISSION_COLUMNS).eq("status", "pending").order("created_at", { ascending: true }).limit(50);
  if (error) throw error;
  const rows = data || [];
  if (!rows.length) {
    fill(list, [note(translate("No lecturer documents are waiting."))]);
    return;
  }
  const ids = [...new Set(rows.map((row) => row.user_id))];
  const { data: people, error: peopleError } = await supabase.from("profiles").select("id, ".concat(PROFILE_COLUMNS)).in("id", ids);
  if (peopleError) throw peopleError;
  const byId = new Map((people || []).map((person) => [person.id, person]));
  fill(list, rows.map((submission) => buildSubmissionRow(submission, byId.get(submission.user_id))));
}
async function loadLecturers() {
  const active = document.getElementById("staffActiveList");
  const passive = document.getElementById("staffPassiveList");
  if (!active && !passive) return;
  await loadProgrammeChoices();
  const { data, error } = await supabase.from("profiles").select("id, ".concat(PROFILE_COLUMNS)).eq("role", "lecturer").order("employment_status", { ascending: true }).order("lecturer_since", { ascending: false }).limit(100);
  if (error) throw error;
  const lecturers = data || [];
  const serving = lecturers.filter((member) => member.employment_status !== "passive");
  const former = lecturers.filter((member) => member.employment_status === "passive");
  fill(active, serving.length ? serving.map(buildLecturerRow) : [note(translate("No lecturer is on the staff list yet."))]);
  fill(passive, former.length ? former.map(buildLecturerRow) : [note(translate("No lecturer has left the university."))]);
}
async function loadStaffReviews() {
  const list = document.getElementById("staffSubmissionList");
  if (!list) return;
  injectStyles$1();
  try {
    await Promise.all([loadSubmissions(), loadLecturers()]);
  } catch (error) {
    console.error("Could not load staff records:", error);
    if (!isMissingSchemaObject(error)) {
      fill(list, [note((error == null ? void 0 : error.message) || translate("That action did not work. Try again."))]);
      return;
    }
    fill(list, [note(translate("Run the setup in Supabase before staff records can be reviewed."))]);
    showSetupCard({
      target: list,
      reason: translate("The staff records need one database update before a lecturer can be verified."),
      position: "before"
    });
  }
}
const TITLES = [
  ["dean", "Dean"],
  ["school_dean", "School / faculty dean"],
  ["provost", "Provost"],
  ["vice_chancellor", "Vice chancellor"],
  ["finance_manager", "Finance manager"],
  ["housing_officer", "Hostel / housing officer"]
];
const labelFor = (key) => {
  var _a;
  return translate(((_a = TITLES.find(([value]) => value === key)) == null ? void 0 : _a[1]) || key);
};
const make = (tag, text, className = "") => {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
};
function addStyles() {
  if (document.getElementById("staff-designation-style")) return;
  const style = document.createElement("style");
  style.id = "staff-designation-style";
  style.textContent = ".staff-designation-card{margin:14px 0;padding:14px;border:1px solid var(--border);border-radius:14px;background:var(--surface, var(--panel,#fff))}.staff-designation-card h3{margin:0 0 7px}.staff-designation-card p{font-size:13px;line-height:1.45;color:var(--muted);margin:6px 0}.staff-designation-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:7px;margin:12px 0}.staff-designation-options label{display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--border);border-radius:10px}.staff-designation-context{display:grid;grid-template-columns:1fr 1fr;gap:8px}.staff-designation-context input{min-width:0}.staff-designation-row{padding:11px 0;border-bottom:1px solid var(--border)}.staff-designation-row:last-child{border:0}.staff-title-badge{display:inline-flex;margin:3px 4px 0 0;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--primary,#5d4bd0) 18%,transparent);font-size:.78em;font-weight:700}";
  document.head.appendChild(style);
}
function addBadgeLabels() {
  const module = document.querySelector("#staff-designation-panel");
  if (!module) return;
  const current = make("p", "", "staff-designation-current");
  module.appendChild(current);
  return current;
}
async function loadOwnState() {
  const { data: auth } = await supabase.auth.getUser();
  if (!(auth == null ? void 0 : auth.user)) return null;
  let result = await supabase.from("profiles").select("id, role, verification_status, employment_status, staff_id_number, university, staff_titles").eq("id", auth.user.id).maybeSingle();
  if (result.error && /staff_titles|schema cache|column/i.test(result.error.message || "")) {
    result = await supabase.from("profiles").select("id, role, verification_status, employment_status, staff_id_number, university").eq("id", auth.user.id).maybeSingle();
  }
  if (result.error) throw result.error;
  return result.data;
}
async function renderOwnRequestForm(profile) {
  var _a;
  const host = document.getElementById("roleRequestFields");
  if (!host) return;
  (_a = document.getElementById("staff-designation-panel")) == null ? void 0 : _a.remove();
  const panel = make("section", "", "staff-designation-card");
  panel.id = "staff-designation-panel";
  panel.appendChild(make("h3", translate("Official university roles")));
  const currentRoles = addBadgeLabels();
  if (currentRoles) {
    currentRoles.replaceChildren(make("strong", translate("Approved designations: ")));
    const titles = profile.staff_titles || [];
    currentRoles.append(titles.length ? titles.map(labelFor).join(" · ") : translate("None yet"));
  }
  const verified = ["lecturer", "chaplain", "security"].includes(profile.role) && profile.verification_status === "approved" && profile.employment_status !== "passive" && Boolean(profile.staff_id_number) && Boolean(profile.university);
  const isAdmin = profile.role === "admin";
  if (!verified || isAdmin) {
    panel.appendChild(make("p", translate("Official titles are available after your staff ID and university role have been verified by an app admin.")));
    host.appendChild(panel);
    return;
  }
  const { data: pending, error } = await supabase.from("staff_designation_requests").select("id, titles, faculty, department, status, review_note").eq("user_id", profile.id).eq("status", "pending").maybeSingle();
  if (error && !/staff_designation_requests|schema cache/i.test(error.message || "")) {
    panel.appendChild(make("p", error.message));
    host.appendChild(panel);
    return;
  }
  if (pending) {
    panel.appendChild(make("p", "".concat(translate("Your designation request is waiting for an app admin:"), " ").concat((pending.titles || []).map(labelFor).join(", "))));
    host.appendChild(panel);
    return;
  }
  panel.appendChild(make("p", translate("Choose each official role that matches your verified university staff position. An app admin checks the request before any title appears to students.")));
  const options = make("div", "", "staff-designation-options");
  for (const [value, label] of TITLES) {
    if ((profile.staff_titles || []).includes(value)) continue;
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = value;
    input.name = "staff-designation-title";
    const option = make("label");
    option.append(input, make("span", translate(label)));
    options.appendChild(option);
  }
  panel.appendChild(options);
  const context = make("div", "", "staff-designation-context");
  const faculty = document.createElement("input");
  faculty.maxLength = 120;
  faculty.placeholder = translate("School or faculty (if relevant)");
  faculty.setAttribute("aria-label", faculty.placeholder);
  const department = document.createElement("input");
  department.maxLength = 120;
  department.placeholder = translate("Department (if relevant)");
  department.setAttribute("aria-label", department.placeholder);
  context.append(faculty, department);
  panel.appendChild(context);
  const status = make("p", "", "staff-designation-status");
  status.setAttribute("role", "status");
  const submit = make("button", translate("Request selected roles"));
  submit.type = "button";
  submit.addEventListener("click", async () => {
    const titles = [...options.querySelectorAll("input:checked")].map((input) => input.value);
    if (!titles.length) {
      status.textContent = translate("Select at least one role.");
      return;
    }
    submit.disabled = true;
    status.textContent = translate("Sending your request…");
    const { error: sendError } = await supabase.from("staff_designation_requests").insert({
      user_id: profile.id,
      school: profile.university,
      staff_id_number: profile.staff_id_number,
      titles,
      faculty: faculty.value.trim(),
      department: department.value.trim()
    });
    if (sendError) {
      status.textContent = translate(sendError.message || "Could not send this request.");
      submit.disabled = false;
      return;
    }
    await renderOwnRequestForm(profile);
  });
  panel.append(status, submit);
  host.appendChild(panel);
}
async function renderAdminQueue() {
  const panel = document.getElementById("staffDesignationRequests");
  if (!panel) return;
  const { data: userData } = await supabase.auth.getUser();
  if (!(userData == null ? void 0 : userData.user)) return;
  const { data: admin } = await supabase.from("profiles").select("role").eq("id", userData.user.id).maybeSingle();
  if ((admin == null ? void 0 : admin.role) !== "admin") return;
  panel.hidden = false;
  const { data: requests, error } = await supabase.from("staff_designation_requests").select("id, user_id, school, titles, faculty, department, staff_id_number, created_at").eq("status", "pending").order("created_at", { ascending: true }).limit(50);
  panel.replaceChildren();
  if (error) {
    panel.appendChild(make("p", translate(error.message || "Could not load role requests.")));
    if (/staff_designation_requests|schema cache/i.test(error.message || "")) {
      showSetupCard({ target: panel, reason: translate("University designations need the staff roles database update before requests can be reviewed.") });
    }
    return;
  }
  if (!(requests == null ? void 0 : requests.length)) {
    panel.appendChild(make("p", translate("No staff designation requests are waiting.")));
    return;
  }
  const { data: profiles } = await supabase.from("profiles").select("id, username, full_name, role, university").in("id", [...new Set(requests.map((row) => row.user_id))]);
  const byId = new Map((profiles || []).map((item) => [item.id, item]));
  for (const request of requests) {
    const person = byId.get(request.user_id) || {};
    const row = make("div", "", "staff-designation-row");
    const who = [
      person.username ? "@".concat(person.username) : "Staff member",
      person.full_name,
      request.school,
      (request.titles || []).map(labelFor).join(", "),
      request.faculty,
      request.department,
      "".concat(translate("Staff ID"), ": ").concat(request.staff_id_number)
    ].filter(Boolean).join(" · ");
    row.appendChild(make("p", who));
    const note2 = document.createElement("input");
    note2.maxLength = 400;
    note2.placeholder = translate("Review note (optional)");
    row.appendChild(note2);
    for (const approve of [true, false]) {
      const button2 = make("button", translate(approve ? "Approve roles" : "Reject"));
      button2.type = "button";
      button2.disabled = false;
      button2.addEventListener("click", async () => {
        button2.disabled = true;
        const { error: reviewError } = await supabase.rpc("review_staff_designation_request", {
          p_request_id: request.id,
          p_approve: approve,
          p_note: note2.value.trim()
        });
        if (reviewError) {
          row.appendChild(make("p", reviewError.message));
          button2.disabled = false;
          return;
        }
        await renderAdminQueue();
      });
      row.appendChild(button2);
    }
    panel.appendChild(row);
  }
}
async function initialize() {
  addStyles();
  try {
    const profile = await loadOwnState();
    if (profile) await renderOwnRequestForm(profile);
    await renderAdminQueue();
  } catch (error) {
    console.warn("University role request panel is unavailable until its database update is applied:", error);
  }
}
window.addEventListener("DOMContentLoaded", () => void initialize());
supabase.auth.onAuthStateChange(() => window.setTimeout(() => void initialize(), 0));
const SCOPE_KEY = "campus-connect:campus-scope";
const ROSTER_TTL_MS = 90 * 1e3;
let roster = null;
let rosterLoadedAt = 0;
let companyRoster = null;
let companyRosterLoadedAt = 0;
function normalizeCampus(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
}
const normalizeCompany = normalizeCampus;
function campusScope() {
  try {
    return localStorage.getItem(SCOPE_KEY) === "all" ? "all" : "campus";
  } catch (e) {
    return "campus";
  }
}
function setCampusScope(scope) {
  try {
    localStorage.setItem(SCOPE_KEY, scope === "all" ? "all" : "campus");
  } catch (e) {
  }
}
function clearCampusRoster() {
  roster = null;
  rosterLoadedAt = 0;
}
function clearCompanyRoster() {
  companyRoster = null;
  companyRosterLoadedAt = 0;
}
async function fetchRoster(supabase2, column, label) {
  const { data, error } = await supabase2.from("profiles").select("id, ".concat(column));
  if (error) {
    console.warn("".concat(label, " roster unavailable, so every member stays visible:"), error);
    return null;
  }
  return new Map((data || []).map((profile) => [profile.id, normalizeCampus(profile[column])]));
}
async function loadCampusRoster(supabase2) {
  if (roster && Date.now() - rosterLoadedAt < ROSTER_TTL_MS) return roster;
  roster = await fetchRoster(supabase2, "university", "Campus");
  rosterLoadedAt = Date.now();
  return roster;
}
async function loadCompanyRoster(supabase2) {
  if (companyRoster && Date.now() - companyRosterLoadedAt < ROSTER_TTL_MS) return companyRoster;
  companyRoster = await fetchRoster(supabase2, "company", "Company");
  companyRosterLoadedAt = Date.now();
  return companyRoster;
}
function partition(rows, memberRoster, mine, key) {
  const own = [];
  const other = [];
  for (const row of rows) {
    const theirs = normalizeCampus(memberRoster.get(row[key]));
    (!theirs || theirs === mine ? own : other).push(row);
  }
  return { own, other };
}
function partitionByCampus(rows, memberRoster, myCampus, key = "user_id") {
  if (!memberRoster || !myCampus) return { own: rows, other: [] };
  return partition(rows, memberRoster, normalizeCampus(myCampus), key);
}
function partitionByCompany(rows, memberRoster, myCompany, key = "user_id") {
  if (!memberRoster || !myCompany) return { own: rows, other: [] };
  return partition(rows, memberRoster, normalizeCampus(myCompany), key);
}
let mounted = null;
const STYLE_RULES = "\n.registration-gate{\n  position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:18px;\n  background:color-mix(in srgb, #000 62%, transparent);\n}\n.registration-gate-card{\n  width:min(420px,100%);padding:18px 16px 16px;border-radius:16px;\n  background:var(--surface);border:1px solid var(--border);color:var(--text);\n  box-shadow:0 18px 46px rgb(0 0 0 / 32%);\n}\n.registration-gate-card h2{margin:0 0 6px;font-size:18px;font-weight:800}\n.registration-gate-card p{margin:0 0 12px;font-size:13.5px;line-height:1.5;color:var(--muted)}\n.registration-gate-card label{display:block;margin:0 0 6px;font-size:12.5px;font-weight:700;color:var(--text)}\n.registration-gate-card input{\n  width:100%;box-sizing:border-box;margin:0 0 12px;padding:11px 12px;font-size:16px;\n  border:1px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text);\n}\n.registration-gate-actions{display:flex;flex-wrap:wrap;gap:8px}\n.registration-gate-actions button{flex:1 1 auto;min-width:126px;padding:11px 12px;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer}\n.registration-gate-save{border:none;background:var(--blue);color:#fff}\n.registration-gate-leave{border:1px solid var(--border);background:transparent;color:var(--muted)}\n.registration-gate-error{margin:10px 0 0;font-size:12.5px;line-height:1.45;color:#c0392b;overflow-wrap:anywhere}\nbody.dark .registration-gate-error{color:#ff8a80}\n";
function injectStyles() {
  if (document.getElementById("registration-gate-styles")) return;
  const style = document.createElement("style");
  style.id = "registration-gate-styles";
  style.textContent = STYLE_RULES;
  document.head.appendChild(style);
}
function closeRegistrationGate() {
  mounted == null ? void 0 : mounted.remove();
  mounted = null;
}
function showRegistrationGate({ staff = false, university = false, askNumber = true, onSubmit, onLeave }) {
  if (mounted) return mounted;
  injectStyles();
  const heading = !askNumber ? translate("Your university is needed") : staff ? translate("Your staff ID is needed") : translate("Your registration number is needed");
  const fieldLabel = staff ? translate("Your staff ID card number") : translate("Your registration number");
  const introText = !askNumber ? "Campus Connect keeps the notices, the classes and the people of one school together. Name your university or college and the app opens." : staff ? "Campus Connect is for students and staff. Enter the number printed on your staff ID card and the app opens. Only you and an app admin can read it." : "Campus Connect is for students and staff. Enter the registration number printed on your student card and the app opens. Only you and an app admin can read it.";
  const sheet = document.createElement("div");
  sheet.className = "registration-gate";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", heading);
  const card = document.createElement("div");
  card.className = "registration-gate-card";
  const title = document.createElement("h2");
  title.textContent = heading;
  const intro = document.createElement("p");
  intro.textContent = translate(introText);
  let label = null;
  let input = null;
  if (askNumber) {
    label = document.createElement("label");
    label.textContent = fieldLabel;
    input = document.createElement("input");
    input.type = "text";
    input.maxLength = 32;
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = "KU01-1234-2024";
    label.setAttribute("for", "registrationGateNumber");
    input.id = "registrationGateNumber";
  }
  let schoolLabel = null;
  let school = null;
  if (university) {
    schoolLabel = document.createElement("label");
    schoolLabel.textContent = translate("Your university or college");
    schoolLabel.setAttribute("for", "registrationGateUniversity");
    school = document.createElement("input");
    school.id = "registrationGateUniversity";
    school.type = "text";
    school.maxLength = 100;
    school.autocomplete = "organization";
    school.spellcheck = false;
    school.placeholder = "Kabarak University";
  }
  const actions = document.createElement("div");
  actions.className = "registration-gate-actions";
  const save = document.createElement("button");
  save.type = "button";
  save.className = "registration-gate-save";
  save.textContent = translate("Save and continue");
  const leave = document.createElement("button");
  leave.type = "button";
  leave.className = "registration-gate-leave";
  leave.textContent = translate("Log out");
  leave.addEventListener("click", () => void (onLeave == null ? void 0 : onLeave()));
  const error = document.createElement("p");
  error.className = "registration-gate-error";
  error.hidden = true;
  async function submit() {
    var _a;
    error.hidden = true;
    save.disabled = true;
    const previous = save.textContent;
    save.textContent = translate("Saving...");
    let result;
    try {
      if (askNumber && !input.value.trim()) {
        result = { ok: false, message: heading };
      } else if (school && school.value.trim().length < 2) {
        result = { ok: false, message: translate("Name your university or college.") };
      } else {
        result = await onSubmit(input ? input.value : "", school ? school.value.trim() : "");
      }
    } catch (submitError) {
      result = { ok: false, message: String((submitError == null ? void 0 : submitError.message) || submitError) };
    }
    save.disabled = false;
    save.textContent = previous;
    if (result == null ? void 0 : result.ok) {
      closeRegistrationGate();
      return;
    }
    error.hidden = false;
    error.textContent = (result == null ? void 0 : result.message) || translate("That number does not look right.");
    (_a = askNumber && input && !input.value.trim() ? input : school || input) == null ? void 0 : _a.focus();
  }
  save.addEventListener("click", () => void submit());
  const submitOnEnter = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      void submit();
    }
  };
  input == null ? void 0 : input.addEventListener("keydown", submitOnEnter);
  school == null ? void 0 : school.addEventListener("keydown", submitOnEnter);
  actions.append(save, leave);
  if (label && input) card.append(title, intro, label, input);
  else card.append(title, intro);
  if (schoolLabel && school) card.append(schoolLabel, school);
  card.append(actions, error);
  sheet.appendChild(card);
  document.body.appendChild(sheet);
  mounted = sheet;
  window.setTimeout(() => {
    var _a;
    return (_a = askNumber && input ? input : school) == null ? void 0 : _a.focus();
  }, 120);
  return sheet;
}
const PUBLICATION_LIFETIME_MS = 24 * 60 * 60 * 1e3;
function publishedSince(now = Date.now()) {
  return new Date(now - PUBLICATION_LIFETIME_MS).toISOString();
}
function isFresh(createdAt, now = Date.now()) {
  const published = Date.parse(createdAt || "");
  return Number.isFinite(published) && now - published < PUBLICATION_LIFETIME_MS;
}
function keepFresh(items, now = Date.now()) {
  return (items || []).filter((item) => isFresh(item == null ? void 0 : item.created_at, now));
}
function freshFeed(feed) {
  return feed || {};
}
const SEED_URL = "/bulletin/news.json";
const SECTIONS = ["world", "university", "people", "company"];
const SECTION_TITLES = {
  world: "World news",
  university: "University news",
  people: "People news",
  company: "Company news"
};
const MISSING_CODES = ["42P01", "42703", "42883", "42501", "PGRST202", "PGRST204", "PGRST205", "PGRST301"];
function isMissingBoard(error) {
  return MISSING_CODES.includes(String((error == null ? void 0 : error.code) || "")) || /bulletins.*(does not exist|not found|relation)|could not find the|schema cache/i.test(String((error == null ? void 0 : error.message) || ""));
}
function seedItems(seed) {
  const items = [];
  for (const section of SECTIONS) {
    for (const entry of (seed == null ? void 0 : seed[section]) || []) {
      items.push({
        id: "seed-".concat(section, "-").concat(entry.title),
        section,
        title: entry.title,
        body: entry.body,
        link_url: "",
        author_id: "",
        created_at: "",
        is_note: Boolean(entry.note)
      });
    }
  }
  return items;
}
async function readSeed() {
  try {
    const response = await fetch("".concat(window.location.origin).concat(SEED_URL), { cache: "no-store" });
    if (!response.ok) return [];
    return seedItems(await response.json());
  } catch (error) {
    console.warn("Campus Connect could not read the shipped bulletin notes:", error);
    return [];
  }
}
const BOARD_COLUMNS = "id, author_id, section, title, body, link_url, created_at";
function isMissingMediaColumn(error) {
  return /media_url/i.test(String((error == null ? void 0 : error.message) || ""));
}
function readBoard(columns) {
  return supabase.from("bulletins").select(columns).gte("created_at", publishedSince()).order("created_at", { ascending: false }).limit(60);
}
async function loadBulletins() {
  let { data, error } = await readBoard("".concat(BOARD_COLUMNS, ", media_url"));
  if (error && isMissingMediaColumn(error)) ({ data, error } = await readBoard(BOARD_COLUMNS));
  if (error) {
    if (!isMissingBoard(error)) throw error;
    return { items: await readSeed(), boardReady: false };
  }
  const rows = keepFresh(data).map((item) => ({ ...item, is_note: false }));
  if (rows.length === 0) return { items: await readSeed(), boardReady: true, boardEmpty: true };
  return { items: rows, boardReady: true };
}
function buildItem(item, authorName, buildMedia) {
  const article = document.createElement("article");
  article.className = item.is_note ? "bulletin-item note" : "bulletin-item";
  const meta = document.createElement("p");
  meta.className = "bulletin-meta";
  const parts = [];
  if (item.is_note) {
    parts.push(translate("About this board"));
  } else {
    parts.push(translate(SECTION_TITLES[item.section] || SECTION_TITLES.university));
    if (authorName) parts.push(authorName);
    if (item.created_at) parts.push(new Date(item.created_at).toLocaleDateString());
  }
  parts.forEach((part, index) => {
    const span = document.createElement("span");
    span.textContent = part;
    if (index === 0) span.className = "bulletin-section";
    meta.appendChild(span);
  });
  const heading = document.createElement("h3");
  heading.textContent = item.title;
  article.append(meta, heading);
  if (item.body) {
    const body = document.createElement("p");
    body.textContent = item.body;
    article.appendChild(body);
  }
  if (item.media_url && buildMedia) {
    const slot = document.createElement("div");
    slot.className = "bulletin-media";
    article.appendChild(slot);
    void Promise.resolve(buildMedia(item.media_url)).then((media) => {
      if (media) slot.appendChild(media);
      else slot.remove();
    }).catch((error) => {
      console.warn("This announcement's picture or video could not be shown:", error);
      slot.remove();
    });
  }
  if (item.link_url && /^https?:\/\//i.test(item.link_url)) {
    const link = document.createElement("a");
    link.className = "bulletin-link";
    link.href = item.link_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = translate("Open link");
    article.appendChild(link);
  }
  return article;
}
async function renderBulletin({ container, lookupAuthors, onStatus, cache, buildMedia }) {
  if (!container) return;
  let loaded;
  let cachedNames = null;
  try {
    loaded = await loadBulletins();
  } catch (error) {
    const saved = cache ? await cache.read() : null;
    if (!saved) {
      console.error("Could not load the bulletin:", error);
      onStatus == null ? void 0 : onStatus(translate("Could not load the bulletin: ") + ((error == null ? void 0 : error.message) || ""), "error");
      return;
    }
    const notes = (saved.items || []).filter((item) => item.is_note);
    const fresh = keepFresh((saved.items || []).filter((item) => !item.is_note));
    loaded = fresh.length ? { items: fresh, boardReady: true } : { items: notes, boardReady: true, boardEmpty: true };
    cachedNames = saved.names;
  }
  const authors = /* @__PURE__ */ new Map();
  const authorIds = loaded.items.map((item) => item.author_id).filter(Boolean);
  if (cachedNames) {
    for (const [id, name] of Object.entries(cachedNames)) authors.set(id, name);
  } else if (authorIds.length) {
    try {
      for (const profile of await (lookupAuthors == null ? void 0 : lookupAuthors(authorIds)) || []) {
        authors.set(profile.id, profile.full_name || profile.username || "");
      }
    } catch (error) {
      console.warn("Bulletin authors could not be named, so items show without an author:", error);
    }
  }
  container.textContent = "";
  for (const item of loaded.items) {
    container.appendChild(buildItem(item, authors.get(item.author_id) || "", buildMedia));
  }
  if (loaded.boardEmpty) {
    const empty = document.createElement("p");
    empty.className = "bulletin-empty";
    empty.textContent = translate("Nobody has written an announcement yet.");
    container.prepend(empty);
  }
  if (!loaded.boardReady) {
    const note2 = document.createElement("p");
    note2.className = "bulletin-empty";
    note2.textContent = translate("Announcements cannot be saved yet: the database setup has not been finished. The notes below explain what each column is for.");
    container.prepend(note2);
  }
  if (cache && loaded.items.length) {
    void cache.save({ items: loaded.items, names: Object.fromEntries(authors) });
  }
  onStatus == null ? void 0 : onStatus(cachedNames ? translate("Offline. Showing the announcements saved on this phone.") : "");
}
async function publishBulletin({ authorId, section, title, body, linkUrl, mediaUrl }) {
  if (!authorId) return { ok: false, message: translate("Sign in to write an announcement.") };
  const cleanTitle = String(title || "").trim();
  const cleanBody = String(body || "").trim();
  const cleanMedia = String(mediaUrl || "").trim();
  if (cleanMedia && !cleanMedia.startsWith("private-media:")) {
    return { ok: false, message: translate("Could not attach this picture or video.") };
  }
  if (cleanTitle.length < 3) return { ok: false, message: translate("Write a headline of at least 3 letters.") };
  if (!cleanBody && !cleanMedia) return { ok: false, message: translate("Write what happened or add a photo or video.") };
  const cleanLink = String(linkUrl || "").trim();
  if (cleanLink && !/^https?:\/\//i.test(cleanLink)) {
    return { ok: false, message: translate("A link has to start with http:// or https://") };
  }
  const { error } = await supabase.from("bulletins").insert({
    author_id: authorId,
    section: SECTIONS.includes(section) ? section : "university",
    title: cleanTitle.slice(0, 120),
    body: cleanBody.slice(0, 4e3),
    link_url: cleanLink.slice(0, 400) || null,
    ...cleanMedia ? { media_url: cleanMedia } : {}
  });
  if (error) {
    console.error("Could not publish the announcement:", error);
    return isMissingBoard(error) ? { ok: false, message: translate("Announcements cannot be saved yet: finish the database setup first.") } : { ok: false, message: translate("Could not publish it: ") + (error.message || "") };
  }
  return { ok: true, message: translate("Your announcement is on the board.") };
}
const MAX_CONCURRENT_WARM = 2;
const MAX_FAILED_TRIES = 2;
const started = /* @__PURE__ */ new Set();
const tries = /* @__PURE__ */ new Map();
const queue = [];
let running = 0;
function isSupabaseMedia(url) {
  try {
    const parsed = new URL(url, window.location.href);
    return /^https?:$/.test(parsed.protocol) && parsed.hostname.endsWith(".supabase.co") && parsed.pathname.includes("/storage/");
  } catch (e) {
    return false;
  }
}
async function drain(response) {
  if (!response.ok && response.type !== "opaque") {
    throw new Error(String(response.status));
  }
  if (response.body) {
    const reader = response.body.getReader();
    for (; ; ) {
      const next = await reader.read();
      if (next.done) break;
    }
  }
}
function pump() {
  while (running < MAX_CONCURRENT_WARM && queue.length) {
    const url = queue.shift();
    running += 1;
    const settle = (failed) => {
      if (failed) {
        const attempts = (tries.get(url) || 0) + 1;
        if (attempts < MAX_FAILED_TRIES) {
          tries.set(url, attempts);
          started.delete(url);
        }
      }
      running -= 1;
      pump();
    };
    fetch(url, { credentials: "omit", mode: "no-cors" }).then(drain).then(() => settle(false), () => settle(true));
  }
}
function warmMedia(url) {
  if (!navigator.onLine) return;
  if (typeof url !== "string" || !url) return;
  if (!isSupabaseMedia(url) || started.has(url)) return;
  started.add(url);
  queue.push(url);
  pump();
}
const CampusShareFiles = registerPlugin("CampusShareFiles");
const clearPreloadRetry = installVitePreloadRecovery();
initializeLanguageSelector();
installProfilePhotoViewer();
initializeAppInstallation();
initializeAppSharing();
initializePasswordVisibility();
initializeSettingsMenus();
followTarget(document.getElementById("appSection"), "profile");
(async () => {
  try {
    let requirePaidMode = function(statusId) {
      return true;
    }, voicePlayerOptions = function() {
      return {
        translate,
        onError: (message) => setStatus("feedStatus", message, "error")
      };
    }, retireFeedVideoChrome = function(replacement) {
      var _a;
      const wrap = replacement.closest(".post-video-wrap");
      if (!wrap) return;
      (_a = wrap.querySelector(".post-video-mute")) == null ? void 0 : _a.remove();
      wrap.classList.add("media-retired");
    }, buildMediaFallbackNotice = function(url) {
      const holder = document.createElement("div");
      holder.className = "post-media-fallback";
      const video = isVideoUrl(url) || /^video\//.test(guessMediaType(url));
      const button2 = document.createElement("button");
      button2.type = "button";
      button2.className = "post-media-open";
      button2.textContent = translate(video ? "▶ Play video" : "Open");
      button2.addEventListener("click", async () => {
        const opened = await openInPhonePlayer(url, guessMediaType(url));
        if (!opened.ok) void downloadCampusMedia(url, "status", video, "feedStatus");
      });
      holder.append(button2);
      return holder;
    }, mediaFallbackNotice = function(element, url) {
      const holder = buildMediaFallbackNotice(url);
      element.replaceWith(holder);
      retireFeedVideoChrome(holder);
      holder.dispatchEvent(new CustomEvent("campus-media-dead", { bubbles: true }));
    }, overlayUnplayableVideo = function(video, url) {
      var _a;
      const wrap = video.closest(".post-video-wrap");
      if (!wrap) {
        mediaFallbackNotice(video, url);
        return;
      }
      if (wrap.querySelector(".post-media-overlay")) return;
      (_a = wrap.querySelector(".post-video-mute")) == null ? void 0 : _a.remove();
      wrap.classList.add("media-retired");
      const holder = buildMediaFallbackNotice(url);
      holder.classList.add("post-media-overlay");
      wrap.append(holder);
      holder.dispatchEvent(new CustomEvent("campus-media-dead", { bubbles: true }));
    }, observeFeedVideo = function(video) {
      if (!("IntersectionObserver" in window) || watchedFeedVideos.has(video)) return;
      watchedFeedVideos.add(video);
      if (!feedVideoWatcher) {
        feedVideoWatcher = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              entry.target.pause();
              return;
            }
            void entry.target.play().catch(() => {
            });
          });
        }, { threshold: 0.6 });
      }
      feedVideoWatcher.observe(video);
    }, refreshStorageLine = function() {
      const line = $("storageLine");
      if (!line) return;
      if (!navigator.storage || !navigator.storage.estimate) {
        line.hidden = true;
        return;
      }
      navigator.storage.estimate().then((info) => {
        const mb = Math.round((info.usage || 0) / 1048576);
        line.textContent = mb === 0 ? translate("Almost nothing kept on this phone yet") : "".concat(mb, " MB ").concat(translate("of campus kept on this phone"));
        const clear = $("clearSavedMedia");
        if (clear) clear.hidden = mb < 5;
      }).catch(() => {
        line.hidden = true;
      });
    }, hydratePostMedia = function(root) {
      root.querySelectorAll("[data-voice-src]").forEach((holder) => {
        const url = holder.dataset.voiceSrc;
        warmFeedMediaWhenNear(holder, url);
        delete holder.dataset.voiceSrc;
        holder.appendChild(createVoicePlayer(url, voicePlayerOptions()));
      });
      root.querySelectorAll("video").forEach((video) => {
        let repairs = 0;
        const showAsAudio = () => {
          const url = video.currentSrc || video.src;
          const options = voicePlayerOptions();
          const holder = replaceWithVoicePlayer(video, {
            ...options,
            note: translate("No picture in this file, so it plays as audio."),
            onError: (message) => {
              options.onError(message);
              if (holder.isConnected) mediaFallbackNotice(holder, url);
            }
          });
          retireFeedVideoChrome(holder);
        };
        const giveUp = () => {
          const url = video.currentSrc || video.src;
          overlayUnplayableVideo(video, url);
        };
        const handleFailure = () => {
          repairs += 1;
          if (repairs === 1) {
            void relinkMedia(video).then((relinked) => {
              if (!relinked) giveUp();
            });
            return;
          }
          giveUp();
        };
        paintFirstFrame(video);
        onAudioOnlyVideo(video, showAsAudio);
        video.addEventListener("error", handleFailure);
        onMediaStall(video, handleFailure);
        if (root.id === "feed") observeFeedVideo(video);
      });
      root.querySelectorAll("img[data-media-source]").forEach((image) => {
        image.addEventListener("error", () => {
          void relinkMedia(image);
        }, { once: true });
      });
      root.querySelectorAll("a.post-file").forEach((link) => {
        link.addEventListener("click", (event) => {
          event.preventDefault();
          void downloadCampusMedia(link.href, "post", isVideoUrl(link.href), "feedStatus");
        });
      });
    }, warmFeedMediaWhenNear = function(element, url) {
      if (!element || !url) return;
      if (!("IntersectionObserver" in window)) {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.5 && rect.bottom > -window.innerHeight) warmMedia(url);
        return;
      }
      if (!feedMediaWarmObserver) {
        feedMediaWarmObserver = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const source = feedMediaWarmUrls.get(entry.target);
            feedMediaWarmObserver.unobserve(entry.target);
            feedMediaWarmUrls.delete(entry.target);
            if (source) warmMedia(source);
          }
        }, { rootMargin: "250px 0px" });
      }
      feedMediaWarmUrls.set(element, url);
      feedMediaWarmObserver.observe(element);
    }, stopFeedVideoPlayback = function() {
      feedVideoObserver == null ? void 0 : feedVideoObserver.disconnect();
      feedVideoObserver = void 0;
      feedMediaWarmObserver == null ? void 0 : feedMediaWarmObserver.disconnect();
      feedMediaWarmObserver = void 0;
      document.querySelectorAll("#feed video.post-video, #reelsList video.reel-video").forEach((video) => video.pause());
      activeFeedVideo = void 0;
    }, syncReelMuteControl = function(video) {
      var _a;
      const button2 = (_a = video == null ? void 0 : video.closest(".reel-card")) == null ? void 0 : _a.querySelector('[data-action="toggle-video-mute"]');
      if (!button2) return;
      const label = translate(video.muted ? "Unmute video" : "Mute video");
      button2.textContent = video.muted ? "🔇" : "🔊";
      button2.setAttribute("aria-label", label);
      button2.setAttribute("aria-pressed", String(!video.muted));
      button2.title = label;
    }, playVisibleVideo = function(video) {
      const isReel = video.matches("#reelsList video.reel-video");
      video.muted = isReel ? reelsMuted : true;
      if (isReel) syncReelMuteControl(video);
      video.play().catch((error) => {
        if (isReel && !video.muted && (error == null ? void 0 : error.name) === "NotAllowedError") {
          video.muted = true;
          syncReelMuteControl(video);
          video.play().catch((playError) => {
            console.warn("Reel autoplay was blocked:", playError);
          });
          return;
        }
        console.warn(isReel ? "Reel autoplay was blocked:" : "Feed video autoplay was blocked:", error);
      });
    }, observeFeedVideos = function() {
      feedVideoObserver == null ? void 0 : feedVideoObserver.disconnect();
      feedVideoObserver = void 0;
      const videos = [...document.querySelectorAll("#feed video.post-video, #reelsList video.reel-video")];
      if (!videos.length || !("IntersectionObserver" in window)) return;
      feedVideoObserver = new IntersectionObserver((entries) => {
        var _a;
        if (document.visibilityState !== "visible") {
          stopFeedVideoPlayback();
          return;
        }
        const nextVideo = (_a = entries.filter((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.6).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]) == null ? void 0 : _a.target;
        if (nextVideo) {
          if (activeFeedVideo !== nextVideo) {
            activeFeedVideo == null ? void 0 : activeFeedVideo.pause();
            activeFeedVideo = nextVideo;
            playVisibleVideo(activeFeedVideo);
          }
        }
        for (const entry of entries) {
          if (entry.target === activeFeedVideo && (!entry.isIntersecting || entry.intersectionRatio < 0.35)) {
            entry.target.pause();
            activeFeedVideo = void 0;
          }
        }
      }, { threshold: [0, 0.35, 0.6, 0.85] });
      videos.forEach((video) => feedVideoObserver.observe(video));
    }, safeHttpURL = function(value) {
      const raw = String(value || "").trim();
      if (!raw) return "";
      try {
        const candidate = /^[a-z][a-z\d+.-]*:/i.test(raw) || raw.startsWith("//") ? raw : raw.startsWith("/") ? raw : "https://".concat(raw);
        const url = new URL(candidate, window.location.origin);
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
      } catch (e) {
        return "";
      }
    }, safeFileLabel = function(value) {
      const file = String(value || "").split("?")[0].split("/").pop() || "";
      try {
        return decodeURIComponent(file);
      } catch (e) {
        return file;
      }
    }, setStatus = function(id, message, type = "") {
      const element = $(id);
      if (!element) return;
      element.textContent = message;
      const statusType = type === "error" && message === SERVICE_QUOTA_MESSAGE ? "service-paused" : type;
      element.className = "status " + statusType;
    }, formatPhoneNumber = function(countryCodeInput, nationalNumberInput) {
      const countryCode = countryCodeInput.value.trim();
      const nationalNumber = nationalNumberInput.value.replace(/\D/g, "");
      const internationalDigits = "".concat(countryCode.slice(1)).concat(nationalNumber);
      if (!/^\+[1-9]\d{0,2}$/.test(countryCode) || nationalNumber.length < 4 || internationalDigits.length < 8 || internationalDigits.length > 15) {
        return null;
      }
      return "".concat(countryCode).concat(nationalNumber);
    }, markPasswordRecovery = function() {
      try {
        localStorage.setItem(RECOVERY_KEY, String(Date.now()));
      } catch (e) {
      }
    }, readPasswordRecovery = function() {
      try {
        const askedAt = Number(localStorage.getItem(RECOVERY_KEY));
        return Number.isFinite(askedAt) && Date.now() - askedAt < RECOVERY_WINDOW_MS;
      } catch (e) {
        return false;
      }
    }, clearPasswordRecovery = function() {
      try {
        localStorage.removeItem(RECOVERY_KEY);
      } catch (e) {
      }
    }, openRecoveryDialog = function() {
      clearPasswordRecovery();
      const dialog = $("newPasswordDialog");
      if (!dialog.open) dialog.showModal();
      $("newPassword").focus();
    }, isPhoneSmsUnavailable = function(error) {
      const message = String((error == null ? void 0 : error.message) || "").toLowerCase();
      return message.includes("sms provider") || message.includes("twilio") || message.includes("sms delivery") || message.includes("phone provider is not enabled") || message.includes("phone logins are disabled") || message.includes("phone login is disabled") || message.includes("phone sign-in is disabled") || message.includes("phone signups are disabled");
    }, explainAuthError = function(error, action) {
      const message = String((error == null ? void 0 : error.message) || "").toLowerCase();
      const code = String((error == null ? void 0 : error.code) || "").toLowerCase();
      if (message.includes("exceed_cached_egress_quota") || message.includes("cached egress exceeded") || message.includes("service for this project is restricted") || message.includes("your organization has used up its quota")) {
        return SERVICE_QUOTA_MESSAGE;
      }
      if (message.includes("invalid login credentials")) {
        if (action.includes("saved phone")) {
          return "That phone account is not saved on this device. Use phone and password, or return to the device where you registered it.";
        }
        if (action.includes("number")) {
          return "Phone number or password is incorrect. Check both, or use the saved-phone option on the device where you registered this account.";
        }
        return "Email or password is incorrect. Check both, or use Forgot your password? to reset it.";
      }
      if (message.includes("not found") || message.includes("user not found")) {
        return "No Campus Connect account is known for that email address. Register first, or check the address for a typing mistake.";
      }
      if (action.includes("verify phone") && (message.includes("invalid otp") || message.includes("invalid token") || message.includes("token has expired"))) {
        return "That SMS code is incorrect or expired. Request a new code and try again.";
      }
      if (code === "phone_not_confirmed" || message.includes("phone not confirmed")) {
        return "Verify this phone number with the SMS code before signing in.";
      }
      if (code === "email_not_confirmed" || message.includes("email not confirmed")) {
        $("resendConfirmation").classList.add("hidden");
        return "This older account is still marked as unconfirmed. Logging in does not send a confirmation email. If the email and password are correct, try again later or use Forgot your password? to recover access.";
      }
      if (message.includes("user already registered") || message.includes("already been registered")) {
        return "An account may already use this email. Try logging in or resetting the password.";
      }
      if (message.includes("password") && (message.includes("weak") || message.includes("short") || message.includes("least"))) {
        return "Choose a stronger password that meets the minimum length shown above.";
      }
      if (message.includes("invalid email") || message.includes("email address")) {
        return "Enter a valid email address, such as name@example.com.";
      }
      if (isPhoneSmsUnavailable(error)) {
        return "We couldn't send a verification code right now. Try again later or sign in with email.";
      }
      if (message.includes("provider is disabled") || message.includes("email provider is disabled")) {
        return "This sign-in option isn't available right now. Try another sign-in method.";
      }
      if (code === "23505" || message.includes("profiles_username_key")) {
        return "That username is already in use. Choose another username.";
      }
      if (message.includes("database error saving new user")) {
        return "The system refused this account because one of its numbers is already known — a registration number or staff ID card can only ever belong to one account. If this is really yours, log in with the account you already have, or use Forgot your password? to recover it by email.";
      }
      if (message.includes("failed to fetch") || message.includes("network") || message.includes("load failed")) {
        return "Could not reach the sign-in service. Check your internet connection and try again.";
      }
      if (code === "over_email_send_rate_limit" || message.includes("email rate limit exceeded") || message.includes("email sending limit")) {
        return "Email sending is temporarily rate-limited by Supabase. Wait before trying again; for reliable delivery to all students, configure custom SMTP in Supabase Authentication → Emails.";
      }
      if (code === "over_request_rate_limit" || message.includes("too many requests") || message.includes("rate limit")) {
        return "Too many attempts in a row. Wait about a minute, then try again.";
      }
      if (message.includes("redirect") || message.includes("callback")) {
        return "The sign-in callback URL is not allowed in Supabase. Add this site URL under Authentication → URL Configuration → Redirect URLs.";
      }
      console.error("Authentication ".concat(action, " failed:"), error);
      return (error == null ? void 0 : error.message) || "Could not ".concat(action, ". Please try again.");
    }, setAuthFormBusy = function(form, busy, buttonText) {
      const button2 = form.querySelector('button[type="submit"]');
      if (busy) {
        button2.dataset.originalText = button2.textContent;
        button2.textContent = buttonText;
      } else if (button2.dataset.originalText) {
        button2.textContent = button2.dataset.originalText;
        delete button2.dataset.originalText;
      }
      button2.disabled = busy;
    }, showLogin = function() {
      $("loginForm").classList.remove("hidden");
      $("registerForm").classList.add("hidden");
      $("phoneSmsHelp").classList.add("hidden");
      $("showLoginButton").classList.remove("secondary");
      $("showRegisterButton").classList.add("secondary");
    }, showRegister = function() {
      $("registerForm").classList.remove("hidden");
      $("loginForm").classList.add("hidden");
      $("phoneSmsHelp").classList.add("hidden");
      $("showRegisterButton").classList.remove("secondary");
      $("showLoginButton").classList.add("secondary");
      void fillUniversityOptions();
    }, foldAuth = function() {
      $("authSection").classList.add("hidden");
      $("authEntry").classList.add("hidden");
      document.body.classList.remove("auth-start-screen");
    }, showAuthEntry = function() {
      $("authSection").classList.add("hidden");
      $("authEntry").classList.remove("hidden");
      document.body.classList.add("auth-start-screen");
      let accepted = false;
      try {
        accepted = localStorage.getItem("campus-connect-phone-welcome-accepted") === "yes";
      } catch (e) {
      }
      $("authWelcomeStage").hidden = accepted;
      $("phoneEntryStage").hidden = !accepted;
    }, revealAuth = function(mode) {
      $("authEntry").classList.add("hidden");
      $("authSection").classList.remove("hidden");
      document.body.classList.remove("auth-start-screen");
      if (mode === "register") showRegister();
      else showLogin();
      $("authSection").scrollIntoView({ behavior: "smooth", block: "start" });
    }, guessUniversityFromNumber = function() {
      const field = $("registerUniversity");
      if (!field || field.value.trim()) return;
      const code = (normalizeIdNumber($("registerNumber").value).match(/^[A-Z]{2,4}/) || [""])[0].toLowerCase();
      if (!code) return;
      const hit = curatedUniversityEntries.find((entry) => (entry.aliases || []).some((alias) => String(alias).toLowerCase() === code));
      if (hit) field.value = hit.name;
    }, updateLoginMethod = function() {
      if (pendingPhoneLogin) {
        pendingPhoneLogin = null;
        $("phoneLoginCodeFields").classList.add("hidden");
        $("loginPhoneCode").required = false;
        $("loginPhoneCode").value = "";
        $("loginPhoneCountryCode").disabled = false;
        $("loginPhoneNumber").disabled = false;
        $("loginSubmitButton").textContent = translate("Log in");
      }
      const method = $("loginMethod").value;
      const phoneLogin = method === "phone" || method === "phone-device" || method === "phone-code";
      const registrationLogin = method === "registration-number";
      const passwordLogin = ["email-password", "phone", "registration-number"].includes(method);
      $("emailLoginFields").classList.toggle("hidden", phoneLogin || registrationLogin);
      $("registrationLoginFields").classList.toggle("hidden", !registrationLogin);
      $("passwordLoginFields").classList.toggle("hidden", !passwordLogin);
      $("phoneLoginFields").classList.toggle("hidden", !phoneLogin);
      $("loginEmail").required = !phoneLogin && !registrationLogin && method !== "email-link";
      $("loginRegistrationNumber").required = registrationLogin;
      $("loginPassword").required = passwordLogin;
      $("loginPhoneCountryCode").required = phoneLogin;
      $("loginPhoneNumber").required = phoneLogin;
      $("forgotPasswordButton").parentElement.classList.toggle("hidden", method !== "email-password");
      $("resendEmailLogin").classList.add("hidden");
      $("resendConfirmation").classList.add("hidden");
      $("loginSubmitButton").textContent = translate(
        method === "email-link" ? "Send email sign-in link" : method === "phone-code" ? "Continue" : "Log in"
      );
    }, isOutsideCampusRole = function(role) {
      return role === "member" || role === "company";
    }, isCommunityRole = function(role) {
      return role === "community";
    }, hasNoCampusRole = function(role) {
      return isOutsideCampusRole(role) || isCommunityRole(role);
    }, updateRegistrationMethod = function() {
      if (pendingPhoneSignup) {
        pendingPhoneSignup = null;
        $("phoneSignupCodeFields").classList.add("hidden");
        $("registerPhoneCode").required = false;
        $("registerPhoneCode").value = "";
        $("registerPhoneCountryCode").disabled = false;
        $("registerPhoneNumber").disabled = false;
        $("registerSubmitButton").textContent = translate("Create account");
      }
      const role = $("registerRole").value;
      const phoneRegistration = $("registerMethod").value === "phone";
      const student = role === "student";
      $("emailRegistrationFields").classList.toggle("hidden", phoneRegistration);
      $("phoneRegistrationFields").classList.toggle("hidden", !phoneRegistration);
      $("registerEmail").required = !phoneRegistration;
      $("registrationPasswordField").classList.remove("hidden");
      $("registerPassword").required = true;
      $("registerPhoneCountryCode").required = phoneRegistration;
      $("registerPhoneNumber").required = phoneRegistration;
      $("registerNumber").required = !hasNoCampusRole(role) && !(phoneRegistration && student);
      $("registerNumberLabel").textContent = translate(
        phoneRegistration && student ? "Registration number (optional)" : student ? "Your registration number" : "Your staff ID card number"
      );
    }, updateSignupRoleFields = function() {
      const role = $("registerRole").value;
      const outside = isOutsideCampusRole(role);
      const community = isCommunityRole(role);
      const campusless = outside || community;
      const company = role === "company";
      const number = $("registerNumber");
      $("registerCampusFields").hidden = campusless;
      $("registerCompanyFields").hidden = !company;
      $("registerCompany").required = company;
      $("registerMemberNote").hidden = role !== "member";
      $("registerCommunityNote").hidden = !community;
      $("registerRoleHint").hidden = campusless;
      $("registerStudyModeFields").hidden = role !== "student";
      $("registerNumberFields").hidden = campusless;
      number.required = !campusless;
      $("registerUniversity").required = !campusless;
      $("registerNumberLabel").textContent = translate(role === "student" ? "Your registration number" : "Your staff ID card number");
      number.placeholder = role === "student" ? "KU01-1234-2024" : "KU/STF/2026/0041";
      updateRegistrationMethod();
    }, switchPhoneLoginToEmail = function() {
      $("loginMethod").value = "email-password";
      $("loginMethod").dispatchEvent(new Event("change", { bubbles: true }));
      $("loginEmail").focus();
    }, syncReelsMode = function() {
      var _a, _b, _c;
      const showingReels = window.location.hash === "#reels";
      const reelsScreen = $("reelsScreen");
      const appSection = $("appSection");
      if (showingReels && reelsScreen && reelsScreen.parentElement !== document.body) {
        document.body.appendChild(reelsScreen);
      } else if (!showingReels && (reelsScreen == null ? void 0 : reelsScreen.parentElement) === document.body && appSection) {
        appSection.appendChild(reelsScreen);
      }
      if (reelsScreen) {
        if (showingReels) {
          Object.assign(reelsScreen.style, {
            position: "fixed",
            inset: "0",
            width: "100vw",
            minWidth: "100vw",
            maxWidth: "none",
            height: "100dvh",
            margin: "0",
            padding: "0",
            overflow: "hidden",
            transform: "none",
            zIndex: "1000"
          });
          const reelsList = $("reelsList");
          if (reelsList) Object.assign(reelsList.style, {
            position: "absolute",
            inset: "0",
            width: "100vw",
            minWidth: "100vw",
            maxWidth: "none",
            height: "100dvh",
            margin: "0",
            padding: "0",
            overflowX: "hidden",
            transform: "none"
          });
          reelsList == null ? void 0 : reelsList.querySelectorAll(":scope > .reel-card").forEach((card) => {
            Object.assign(card.style, {
              width: "100vw",
              minWidth: "100vw",
              maxWidth: "none",
              height: "100dvh",
              minHeight: "100dvh",
              margin: "0",
              padding: "0",
              border: "0",
              borderRadius: "0",
              transform: "none"
            });
            const wrap = card.querySelector(":scope > .reel-video-wrap");
            if (wrap) Object.assign(wrap.style, {
              position: "absolute",
              inset: "0",
              width: "100vw",
              minWidth: "100vw",
              maxWidth: "none",
              height: "100dvh",
              margin: "0",
              padding: "0",
              transform: "none"
            });
            const video = wrap == null ? void 0 : wrap.querySelector(":scope > .reel-video");
            if (video) Object.assign(video.style, {
              position: "absolute",
              inset: "0",
              width: "100vw",
              minWidth: "100vw",
              maxWidth: "none",
              height: "100dvh",
              maxHeight: "none",
              margin: "0",
              padding: "0",
              objectFit: "cover",
              transform: "none"
            });
          });
        } else {
          reelsScreen.removeAttribute("style");
          (_a = $("reelsList")) == null ? void 0 : _a.removeAttribute("style");
          (_b = $("reelsList")) == null ? void 0 : _b.querySelectorAll(":scope > .reel-card").forEach((card) => {
            var _a2, _b2;
            card.removeAttribute("style");
            (_a2 = card.querySelector(":scope > .reel-video-wrap")) == null ? void 0 : _a2.removeAttribute("style");
            (_b2 = card.querySelector(":scope > .reel-video-wrap > .reel-video")) == null ? void 0 : _b2.removeAttribute("style");
          });
        }
      }
      document.body.classList.toggle("reels-mode", showingReels);
      document.querySelectorAll('.bottom-nav [data-destination="reels"]').forEach((link) => {
        link.classList.toggle("active", showingReels);
        if (showingReels) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      document.querySelectorAll('.bottom-nav [data-destination="updates"]').forEach((link) => {
        const active = !showingReels && (!window.location.hash || window.location.hash === "#stories");
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      if (showingReels) observeFeedVideos();
      const updatesVisible = !showingReels && (!window.location.hash || window.location.hash === "#stories");
      void syncFeedAd(adsAccountEligible && updatesVisible && !((_c = $("storyViewer")) == null ? void 0 : _c.open));
    }, renderThemeButton = function() {
      renderThemeValue();
    }, renderThemeValue = function() {
      const labels = { light: "Light", dark: "Dark", system: "Follow system" };
      const current = themeMode();
      $("youThemeValue").textContent = translate(labels[current]);
      document.querySelectorAll("#youAppearanceSheet [data-theme-mode]").forEach((button2) => {
        button2.setAttribute("aria-pressed", String(button2.dataset.themeMode === current));
      });
    }, setThemePreference = function(mode) {
      setThemeMode(mode);
      renderThemeButton();
    }, renderProfileDetails = function() {
      $("profileDetails").innerHTML = "\n        ".concat(currentProfile.avatar_url ? '<img class="profile-avatar" src="'.concat(escapeHTML(currentProfile.avatar_url), '" alt="Profile picture">') : "", "\n        <strong>").concat(escapeHTML(currentProfile.full_name || "Student"), "</strong><br>\n        Username: @").concat(escapeHTML(currentProfile.username || ""), "<br>\n        ").concat(escapeHTML(translate("Gender")), ": ").concat(escapeHTML(currentProfile.gender ? translate(currentProfile.gender === "other" ? "Other genders" : currentProfile.gender === "male" ? "Male" : "Female") : translate("Prefer not to say")), "<br>\n        Course: ").concat(escapeHTML(currentProfile.course || "Not specified"), "<br>\n        About: ").concat(escapeHTML(currentProfile.bio || "No bio yet."), "<br>\n        Email: ").concat(escapeHTML(currentUser.email || ""), "<br>\n        ").concat(currentProfile.share_email && currentProfile.contact_email ? "Shared contact email: ".concat(escapeHTML(currentProfile.contact_email), "<br>") : "", "\n        ").concat(currentProfile.share_phone && currentProfile.contact_phone ? "Shared contact phone: ".concat(escapeHTML(currentProfile.contact_phone)) : "", "\n      ");
      renderYouTab();
    }, filled = function(element, value) {
      element.textContent = value || "";
      element.classList.toggle("hidden", !value);
    }, renderYouIdentity = function() {
      const profile = currentProfile || {};
      setMemberAvatar($("youAvatar"), profile);
      setMemberAvatar($("navProfilePhoto"), profile);
      $("youName").textContent = profile.full_name || memberDisplayName(profile) || translate("Student");
      $("youRoleSlot").replaceChildren();
      appendRoleBadge($("youRoleSlot"), profile);
      const bio = (profile.bio || "").trim();
      $("youStatusText").textContent = bio ? bio.slice(0, 90) : translate("Share a thought!");
      $("youStatusButton").classList.toggle("has-status", Boolean(bio));
      filled($("youAccountValue"), profile.username ? "@".concat(profile.username) : "");
      filled($("youPrivacyValue"), profile.is_discoverable ? translate("Discoverable") : translate("Hidden from search"));
    }, renderYouSetup = function() {
      const card = $("youSetupCard");
      const missing = YOU_SETUP_ITEMS.filter((item) => {
        var _a;
        return ((_a = item.show) == null ? void 0 : _a.call(item)) !== false && !item.done();
      });
      let dismissed = false;
      try {
        dismissed = localStorage.getItem(YOU_SETUP_KEY) === (currentUser == null ? void 0 : currentUser.id);
      } catch (error) {
        console.warn("Could not read the profile checklist preference:", error);
      }
      if (!currentProfile || dismissed || !missing.length) {
        card.classList.add("hidden");
        return;
      }
      card.classList.remove("hidden");
      youSetupFirstKey = missing[0].key;
      const list = $("youSetupList");
      list.replaceChildren();
      for (const item of missing) {
        const li = document.createElement("li");
        li.textContent = translate(item.label);
        li.addEventListener("click", () => openYouEditor(item.key));
        list.appendChild(li);
      }
    }, renderYouTab = function() {
      renderYouIdentity();
      renderYouSetup();
      renderSavedPosts();
    }, hideYouSheets = function(except) {
      $("youAppearanceSheet").classList.toggle("hidden", except !== "appearance");
      $("youInviteSheet").classList.toggle("hidden", except !== "invite");
      $("youSavedSheet").classList.toggle("hidden", except !== "saved");
    }, openYouEditor = function(key) {
      const row = YOU_ROWS[key] || YOU_ROWS.edit;
      if (row.pickAvatar) {
        openYouEditor("edit");
        $("profileAvatarFile").click();
        return;
      }
      hideYouSheets();
      $("profileForm").classList.remove("hidden");
      $("youAccountFields").hidden = row.fields === "privacy";
      $("youPrivacyFields").hidden = row.fields === "account";
      const field = $(row.focus);
      if (field) {
        field.focus({ preventScroll: true });
        field.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        $("profileForm").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, openYouPanel = function(name) {
      if (name === "chats") {
        window.location.href = "/messages.html";
        return;
      }
      if (name === "appearance") {
        const show = $("youAppearanceSheet").classList.contains("hidden");
        hideYouSheets(show ? "appearance" : "");
        return;
      }
      if (name === "invite") {
        if ($("youInviteSheet").classList.contains("hidden")) void showInviteSheet();
        else hideYouSheets("");
        return;
      }
      if (name === "saved") {
        const show = $("youSavedSheet").classList.contains("hidden");
        renderSavedPosts();
        hideYouSheets(show ? "saved" : "");
        return;
      }
      if (name === "mpesa") {
        setStatus("mpesaStatus", "");
        $("mpesaDialog").showModal();
        return;
      }
      if (name === "fees") {
        openFeesDialog();
        return;
      }
      openYouEditor(name);
    }, renderChatUnread = function() {
      const badge = $("navChatsBadge");
      badge.textContent = chatUnreadCount > 99 ? "99+" : String(chatUnreadCount);
      badge.classList.toggle("hidden", chatUnreadCount <= 0);
      filled($("youChatsValue"), chatUnreadCount > 0 ? String(chatUnreadCount) : "");
      void setMessageBadge(chatUnreadCount + groupUnreadCount);
    }, renderUsernameAndInvite = function() {
      const handle = (currentProfile == null ? void 0 : currentProfile.username) || "";
      if (document.activeElement !== $("profileUsername")) {
        $("profileUsername").value = handle;
      }
      $("myInviteLink").value = handle ? buildInviteUrl(handle) : "";
    }, checkUsernameAvailability = function() {
      window.clearTimeout(usernameCheckTimer);
      const handle = normalizeUsername($("profileUsername").value);
      if (!handle || handle === normalizeUsername(currentProfile == null ? void 0 : currentProfile.username)) {
        setStatus("usernameStatus", "");
        return;
      }
      if (!isValidUsername(handle)) {
        setStatus("usernameStatus", translate("Usernames are 3-30 characters: a-z, 0-9, underscore."), "error");
        return;
      }
      usernameCheckTimer = window.setTimeout(async () => {
        const { data, error } = await supabase2.rpc("username_available", { p_username: handle });
        if (error && isMissingSchemaObject(error)) {
          setStatus("usernameStatus", translate("Usernames need the Supabase find-people migration first."), "error");
          return;
        }
        if (error) {
          console.error("Could not check that username:", error);
          setStatus("usernameStatus", translate("That username could not be checked just now. Check your connection and try again."), "error");
          return;
        }
        setStatus(
          "usernameStatus",
          data ? translate("That username is free.") : translate("That username is already taken.")
        );
      }, 400);
    }, profileProgrammeById = function(id) {
      return programmeCatalogue.find((item) => item.id === id) || null;
    }, classLevelCode = function(programme, year, semester) {
      if (!programme || !year) return "";
      const prefix = programme.level === "masters" ? "M" : programme.level === "phd" ? "P" : "";
      return "".concat(prefix).concat(year, ".").concat(semester || 1);
    }, populateClassYearOptions = function() {
      const programme = profileProgrammeById($("profileProgramme").value);
      const yearSelect = $("profileStudyYear");
      const current = yearSelect.value;
      yearSelect.replaceChildren();
      const blank = document.createElement("option");
      blank.value = "";
      blank.textContent = translate("Select year");
      yearSelect.append(blank);
      if (!programme) {
        yearSelect.disabled = true;
        $("profileSemester").disabled = true;
        return;
      }
      yearSelect.disabled = false;
      $("profileSemester").disabled = false;
      const isPostgrad = programme.level === "masters" || programme.level === "phd";
      for (let year = 1; year <= Math.min(programme.max_year || 4, 6); year += 1) {
        const option = document.createElement("option");
        option.value = String(year);
        option.textContent = isPostgrad ? "M Year ".concat(year) : translate("Year ".concat(year));
        yearSelect.append(option);
      }
      if ([...yearSelect.options].some((option) => option.value === current)) {
        yearSelect.value = current;
      }
    }, renderProgrammeOptions = function() {
      const select = $("profileProgramme");
      const current = select.value;
      select.replaceChildren();
      const blank = document.createElement("option");
      blank.value = "";
      blank.textContent = translate("Not listed / other");
      select.append(blank);
      const schools = /* @__PURE__ */ new Map();
      for (const programme of programmeCatalogue) {
        if (!schools.has(programme.school)) schools.set(programme.school, []);
        schools.get(programme.school).push(programme);
      }
      for (const [school, list] of schools) {
        const group = document.createElement("optgroup");
        group.label = school;
        for (const programme of list) {
          const option = document.createElement("option");
          option.value = programme.id;
          option.textContent = programme.name;
          group.append(option);
        }
        select.append(group);
      }
      if (current && profileProgrammeById(current)) select.value = current;
      populateClassYearOptions();
    }, updateClassLevelPreview = function() {
      const preview = $("class-level-preview");
      const programme = profileProgrammeById($("profileProgramme").value);
      const level = classLevelCode(
        programme,
        Number($("profileStudyYear").value),
        Number($("profileSemester").value)
      );
      preview.textContent = programme && level ? "".concat(translate("My class:"), " ").concat(level, " · ").concat(programme.name) : "";
    }, syncClassLevelFromProfile = function() {
      if (!currentProfile || !programmeCatalogue.length) return;
      $("profileProgramme").value = currentProfile.programme_id || "";
      populateClassYearOptions();
      $("profileStudyYear").value = currentProfile.study_year ? String(currentProfile.study_year) : "";
      $("profileSemester").value = currentProfile.semester ? String(currentProfile.semester) : "";
      updateClassLevelPreview();
    }, isMissingRoleColumns = function(error) {
      return isMissingSchemaObject(error);
    }, note2 = function(text) {
      const p = document.createElement("p");
      p.className = "muted";
      p.textContent = text;
      return p;
    }, actionButton = function(label, handler) {
      const button2 = document.createElement("button");
      button2.type = "button";
      button2.textContent = translate(label);
      button2.addEventListener("click", handler);
      return button2;
    }, describeAdminError = function(error) {
      if ((error == null ? void 0 : error.code) === "42501") return translate("Only an app admin can do that.");
      if ((error == null ? void 0 : error.code) === "P0001") return translate("That is the last admin. Appoint another admin first.");
      if ((error == null ? void 0 : error.code) === "P0002") return translate("That member no longer exists.");
      return translate("Could not update that member: ") + ((error == null ? void 0 : error.message) || "");
    }, renderMembership = function() {
      const role = (currentProfile == null ? void 0 : currentProfile.role) || "student";
      const status = (currentProfile == null ? void 0 : currentProfile.verification_status) || "approved";
      const requested = (currentProfile == null ? void 0 : currentProfile.requested_role) || "";
      const roleLine = $("myRoleLine");
      roleLine.replaceChildren();
      const caption = document.createElement("span");
      caption.textContent = translate("Your role") + ": ";
      const value = document.createElement("strong");
      value.textContent = roleName(role) || translate("Student");
      roleLine.appendChild(caption);
      roleLine.appendChild(value);
      appendRoleBadge(roleLine, { ...currentProfile, role });
      $("roleRequestFields").hidden = role === "admin";
      $("profileRoleRequest").value = ROLE_REQUESTS.includes(requested) ? requested : "";
      const banner = $("membershipStatus");
      banner.classList.remove("warning");
      if (status === "pending") {
        banner.hidden = false;
        banner.classList.add("warning");
        banner.textContent = translate("Your role request is waiting for an app admin to review it. You have full student access while you wait.");
      } else if (status === "rejected") {
        banner.hidden = false;
        banner.classList.add("warning");
        banner.textContent = translate("An app admin could not confirm your last role request. You still have full student access, and you can ask again with proof.");
      } else {
        banner.hidden = true;
        banner.textContent = "";
      }
      $("adminPanel").hidden = role !== "admin";
      if (role === "admin") {
        if (!adminRequestsLoaded) void loadAdminRequests();
        void loadStaffReviews();
        void refreshPromotionLedger();
      }
    }, accountKind = function() {
      var _a;
      const kind = String(((_a = currentUser == null ? void 0 : currentUser.user_metadata) == null ? void 0 : _a.account_kind) || (currentProfile == null ? void 0 : currentProfile.role) || "student").toLowerCase();
      return ["student", "lecturer", "security", "admin", "member", "company", "community"].includes(kind) ? kind : "student";
    }, hasUniversity = function() {
      var _a;
      return Boolean(String((currentProfile == null ? void 0 : currentProfile.university) || ((_a = currentUser == null ? void 0 : currentUser.user_metadata) == null ? void 0 : _a.university) || "").trim());
    }, askForRegistrationNumber = function() {
      if (hasNoCampusRole(accountKind())) return;
      if (offlineMode) return;
      const phoneAccount = isPhoneAccount(currentUser);
      if (phoneAccount && hasUniversity()) return;
      const staff = accountKind() === "lecturer" || accountKind() === "security";
      showRegistrationGate({
        staff,
        askNumber: !phoneAccount && !myRegistrationNumber,
        university: !hasUniversity(),
        onSubmit: async (raw, schoolName) => {
          const number = normalizeIdNumber(raw);
          if (number && !ID_NUMBER_PATTERN.test(number)) {
            return {
              ok: false,
              message: translate("That number does not look right. Enter it exactly as it appears on your card or student record: 3 to 32 letters, numbers, spaces, dashes, dots or slashes.")
            };
          }
          if (number) {
            try {
              const { error } = await supabase2.auth.updateUser({
                data: staff ? { staff_id_number: number } : { registration_number: number }
              });
              if (error) throw error;
            } catch (error) {
              console.error("Could not keep this number on the account:", error);
              return { ok: false, message: "Could not save it: " + ((error == null ? void 0 : error.message) || "Unknown error") };
            }
          }
          if (schoolName) {
            const stored2 = await saveUniversity(schoolName);
            if (!stored2.ok) {
              return { ok: false, message: "Could not save your university: " + stored2.message };
            }
            $("profileUniversity").value = schoolName;
            clearCampusRoster();
          }
          if (!number || staff) return { ok: true };
          showSavedRegistrationNumber(number);
          const stored = await saveRegistrationNumber(number);
          if (!stored.ok) {
            console.warn("Number kept on the account; the shared table refused it:", stored.message);
          }
          return { ok: true };
        },
        onLeave: () => $("logoutButton").click()
      });
    }, showSavedRegistrationNumber = function(number) {
      const input = $("profileRegistration");
      myRegistrationNumber = number;
      input.value = number;
      input.disabled = true;
      $("registrationHint").textContent = translate("Your registration number is saved. Only you and an app admin can see it - ask an admin if it needs correcting.");
      renderYouSetup();
    }, askSchoolOnly = function() {
      if (hasNoCampusRole(accountKind()) || hasUniversity()) return;
      void askForRegistrationNumber();
    }, renderAdminRequests = function(members) {
      const list = $("pendingMemberList");
      list.replaceChildren();
      if (!members.length) {
        list.appendChild(note2(translate("No role requests are waiting.")));
        return;
      }
      for (const member of members) {
        const row = document.createElement("div");
        row.className = "pending-member";
        const meta = document.createElement("p");
        meta.className = "pending-meta";
        meta.textContent = [
          "@".concat(member.username),
          member.full_name || translate("(no name)"),
          translate("Wants") + ": " + (roleName(member.requested_role) || translate("Unknown")),
          member.university || ""
        ].filter(Boolean).join(" · ");
        row.appendChild(meta);
        row.appendChild(actionButton("Approve", () => runAdminAction(row, () => supabase2.rpc("approve_membership", { p_user_id: member.id }), translate("Approved") + ": @".concat(member.username))));
        row.appendChild(actionButton("Reject", () => runAdminAction(row, () => supabase2.rpc("reject_membership", { p_user_id: member.id }), translate("Rejected") + ": @".concat(member.username))));
        list.appendChild(row);
      }
    }, renderAdminMember = function(member) {
      adminMember = member;
      const box = $("adminMemberResult");
      box.replaceChildren();
      box.hidden = false;
      const meta = document.createElement("p");
      meta.className = "pending-meta";
      meta.textContent = [
        "@".concat(member.username),
        member.full_name || translate("(no name)"),
        translate("Current role") + ": " + (roleName(member.role) || translate("Student")),
        member.verification_status === "pending" ? translate("Waiting for review") : ""
      ].filter(Boolean).join(" · ");
      box.appendChild(meta);
      const select = document.createElement("select");
      select.setAttribute("aria-label", translate("Role"));
      for (const role of ["student", "lecturer", "security", "chaplain", "admin"]) {
        const option = document.createElement("option");
        option.value = role;
        option.textContent = roleName(role);
        if (role === member.role) option.selected = true;
        select.appendChild(option);
      }
      box.appendChild(select);
      box.appendChild(actionButton("Save role", async () => {
        const role = select.value;
        if (role === member.role) {
          setStatus("adminStatus", translate("That is already their role."), "error");
          return;
        }
        setStatus("adminStatus", translate("Saving..."));
        try {
          const { error } = await supabase2.rpc("set_user_role", { p_user_id: member.id, p_role: role });
          if (error) throw error;
          setStatus("adminStatus", translate("Role updated") + ": @".concat(member.username), "success");
          await loadAdminRequests();
          $("adminMemberUsername").value = member.username;
          await showAdminMember(member.username);
        } catch (error) {
          console.error("Could not change the role:", error);
          setStatus("adminStatus", describeAdminError(error), "error");
        }
      }));
      if (member.role === "student" && member.study_mode !== void 0) {
        const modes = document.createElement("select");
        modes.setAttribute("aria-label", translate("How you study"));
        const labels = { normal: "Normal studies", retake: "Retake / supplementary", online: "Online studies" };
        for (const mode of STUDY_MODES) {
          const option = document.createElement("option");
          option.value = mode;
          option.textContent = translate(labels[mode]);
          if (mode === member.study_mode) option.selected = true;
          modes.appendChild(option);
        }
        box.appendChild(modes);
        box.appendChild(actionButton("Save study mode", async () => {
          if (modes.value === member.study_mode) {
            setStatus("adminStatus", translate("That is already how they study."), "error");
            return;
          }
          setStatus("adminStatus", translate("Saving..."));
          try {
            const { error } = await supabase2.rpc("set_member_study_mode", {
              p_user_id: member.id,
              p_mode: modes.value
            });
            if (error) throw error;
            setStatus("adminStatus", translate("Study mode updated") + ": @".concat(member.username), "success");
            await loadStaffReviews();
            await showAdminMember(member.username);
          } catch (error) {
            console.error("Could not change the study mode:", error);
            setStatus("adminStatus", describeAdminError(error), "error");
          }
        }));
      }
    }, startLiveHomeUpdates = function() {
      if (!currentUser || offlineMode || accountKind() === "member") return;
      {
        watchNotifications();
        void checkFoundItems();
        window.clearInterval(storyRefreshTimer);
        storyRefreshTimer = window.setInterval(() => {
          if (document.visibilityState === "visible") void loadStories();
        }, 6e4);
        if (!offlineMode) {
          void callWatchListening(false);
          void startCallWatch();
          void notifyAlreadyAllowed().then((allowed) => {
            if (!allowed) return;
            void registerPush(supabase2, (data) => {
              if ((data == null ? void 0 : data.kind) === "call") {
                window.location.href = "/messages.html?call=".concat(encodeURIComponent(data.call || ""), "&peer=").concat(encodeURIComponent(data.from || data.thread || ""));
                return;
              }
              void loadChatUnreadCount();
            }).then((result) => {
              void markCallWatchPush(result);
            });
          });
        }
      }
    }, reconnectAfterOffline = function() {
      if (!currentUser || isServiceRestrictedMode()) return;
      const wasOffline = offlineMode;
      void (async () => {
        var _a;
        try {
          const { data } = await supabase2.auth.getSession();
          if ((_a = data.session) == null ? void 0 : _a.user) {
            currentUser = data.session.user;
            rememberOfflineUser(currentUser);
          }
        } catch (error) {
          console.warn("Session could not be renewed yet:", error);
        }
        offlineMode = false;
        setOfflineBanner(false);
        if (wasOffline) startLiveHomeUpdates();
        void syncOfflineProfile();
        void loadProfile();
        void refreshBulletin();
        if (accountKind() !== "member") {
          void loadStories();
          void loadChannels();
          void loadFeed();
          void loadNotifications();
        }
      })();
    }, myCampus = function() {
      return normalizeCampus(currentProfile == null ? void 0 : currentProfile.university);
    }, myCompany = function() {
      var _a;
      return normalizeCompany((currentProfile == null ? void 0 : currentProfile.company) || ((_a = currentUser == null ? void 0 : currentUser.user_metadata) == null ? void 0 : _a.company));
    }, zoneLabel = function(value) {
      const name = String(value || "").trim();
      return name.length > 28 ? name.slice(0, 27) + "…" : name;
    }, zoneHeadingLabel = function(rank) {
      return rank === 1 ? translate("From your campus") : translate(myCampus() ? "From other schools" : "From everyone else");
    }, renderCampusZone = function() {
      var _a;
      const chip = $("campusScopeButton");
      if (!chip) return;
      if (!myCampus() && !myCompany()) {
        chip.classList.add("unknown");
        chip.textContent = translate("Add your university or company to get your own feed");
        return;
      }
      chip.classList.remove("unknown");
      if (campusScope() !== "campus") {
        chip.textContent = "🌍 ".concat(translate("All schools"));
        return;
      }
      const parts = [];
      if (myCompany()) parts.push("🏢 ".concat(zoneLabel((currentProfile == null ? void 0 : currentProfile.company) || ((_a = currentUser == null ? void 0 : currentUser.user_metadata) == null ? void 0 : _a.company))));
      if (myCampus()) parts.push("🏫 ".concat(zoneLabel(currentProfile == null ? void 0 : currentProfile.university)));
      chip.textContent = "".concat(parts.join(" · "), " · ").concat(translate("Your zone first"));
    }, applyMemberView = function() {
      var _a;
      const readerOnly = accountKind() === "member";
      document.body.classList.toggle("bulletin-only", readerOnly);
      (_a = $("bulletinWrite")) == null ? void 0 : _a.classList.toggle("hidden", !currentUser);
      if (accountKind() === "company") $("bulletinSection").value = "company";
    }, promotionDaysLeft = function(row) {
      const ms = new Date(row.ends_at).getTime() - Date.now();
      return Number.isFinite(ms) && ms > 0 ? Math.ceil(ms / 864e5) : 0;
    }, promotionIsRunning = function(row) {
      const starts = new Date(row.starts_at).getTime();
      return Number.isFinite(starts) && starts <= Date.now() && promotionDaysLeft(row) > 0;
    }, promotionWindowLabel = function(row) {
      if (new Date(row.starts_at).getTime() > Date.now()) return translate("Not started yet");
      const left = promotionDaysLeft(row);
      if (!left) return translate("Closed");
      return left === 1 ? translate("Closes today") : "".concat(left, " ").concat(translate("days left"));
    }, promotedCardHTML = function(row) {
      const actions = [];
      const dial = String(row.contact || "").replace(/[^0-9+]/g, "");
      if (dial) actions.push('<a href="tel:'.concat(dial, '">').concat(escapeHTML(translate("Call")), "</a>"));
      const safeLink = safeHttpURL(row.link);
      if (safeLink) {
        actions.push('<a href="'.concat(escapeHTML(safeLink), '" target="_blank" rel="noopener noreferrer">').concat(escapeHTML(translate("Open")), "</a>"));
      }
      return '<span class="promoted-flag">'.concat(escapeHTML(translate("Promoted")), '</span>\n        <h3 class="promoted-business">').concat(escapeHTML(row.business), '</h3>\n        <p class="promoted-headline">').concat(escapeHTML(row.headline), "</p>\n        ").concat(row.image_url ? '<img class="promoted-image" loading="lazy" decoding="async" src="'.concat(escapeHTML(row.image_url), '" alt="').concat(escapeHTML(row.business), '">') : "", "\n        ").concat(row.body ? '<p class="promoted-body">'.concat(escapeHTML(row.body), "</p>") : "", '\n        <div class="promoted-actions">').concat(actions.join(""), '<span class="promoted-closes">').concat(escapeHTML(promotionWindowLabel(row)), "</span></div>");
    }, reelPromotionHTML = function(row) {
      const contact = String(row.contact || "").replace(/[^+\d]/g, "");
      const safeLink = safeHttpURL(row.link);
      const href = safeLink || (contact ? "tel:".concat(contact) : "");
      const actions = href ? '<div class="promoted-actions"><a href="'.concat(escapeHTML(href), '" ').concat(safeLink ? 'target="_blank" rel="noopener noreferrer"' : "", ">").concat(escapeHTML(translate("Open")), "</a></div>") : "";
      return '<article class="reel-card reel-sponsored-card" data-sponsored-placement="true" aria-label="'.concat(escapeHTML(translate("Sponsored")), '">\n        <div class="reel-sponsored-content"><span class="promoted-flag">').concat(escapeHTML(translate("Sponsored")), '</span>\n        <h2 class="promoted-business">').concat(escapeHTML(row.business), '</h2><p class="promoted-headline">').concat(escapeHTML(row.headline), "</p>\n        ").concat(row.image_url ? '<img class="promoted-image" loading="lazy" decoding="async" src="'.concat(escapeHTML(row.image_url), '" alt="').concat(escapeHTML(row.business), '">') : "", "\n        ").concat(row.body ? '<p class="promoted-body">'.concat(escapeHTML(row.body), "</p>") : "").concat(actions, "</div></article>");
    }, renderReelPromotions = function(rows = livePromotionRows) {
      const list = $("reelsList");
      if (!list) return;
      list.querySelectorAll("[data-sponsored-placement]").forEach((card) => card.remove());
      const organicReels = [...list.querySelectorAll(".reel-card:not([data-sponsored-placement])")];
      if (!organicReels.length || !(rows == null ? void 0 : rows.length)) return;
      [3, 8].forEach((afterCount, index) => {
        const row = rows[index];
        if (!row || organicReels.length < afterCount) return;
        organicReels[afterCount - 1].insertAdjacentHTML("afterend", reelPromotionHTML(row));
      });
    }, renderPromotionLedger = function(rows, missing) {
      const box = $("promotionList");
      box.textContent = "";
      if (missing) {
        const note22 = document.createElement("p");
        note22.className = "muted";
        note22.textContent = translate("The placements table is not in the database yet. Apply the promotions section from database/RUN_ALL.sql in Supabase, then reload.");
        box.appendChild(note22);
        return;
      }
      if (rows.length === 0) {
        const empty = document.createElement("p");
        empty.className = "muted";
        empty.textContent = translate("No placement has been sold yet.");
        box.appendChild(empty);
        return;
      }
      for (const row of rows) {
        const line = document.createElement("div");
        line.className = "promotion-row";
        const meta = document.createElement("span");
        meta.className = "promotion-meta";
        meta.textContent = [row.business, row.headline, promotionWindowLabel(row), row.school_key || translate("every campus"), row.price_note].filter(Boolean).join(" · ");
        line.appendChild(meta);
        if (promotionIsRunning(row)) {
          const retire = document.createElement("button");
          retire.type = "button";
          retire.className = "secondary";
          retire.dataset.retirePromotion = row.id;
          retire.textContent = translate("Take it off now");
          line.appendChild(retire);
        }
        box.appendChild(line);
      }
    }, updateLoadOlderPostsButton = function() {
      const button2 = $("loadOlderPostsButton");
      if (button2) {
        button2.hidden = !feedHasMore;
        button2.disabled = isLoadingOlderPosts;
        button2.textContent = isLoadingOlderPosts ? translate("Loading…") : translate("Load older posts");
      }
    }, mergeFeedPage = function(current, page) {
      const mergeUnique = (left = [], right = [], keyOf = (item) => item.id) => {
        const seen = /* @__PURE__ */ new Set();
        return [...left, ...right].filter((item) => {
          const key = keyOf(item);
          if (key == null || seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      };
      return {
        ...current,
        posts: mergeUnique(current.posts, page.posts),
        companyPosts: mergeUnique(current.companyPosts, page.companyPosts),
        ownPosts: mergeUnique(current.ownPosts, page.ownPosts),
        otherPosts: mergeUnique(current.otherPosts, page.otherPosts),
        profiles: mergeUnique(current.profiles, page.profiles, (item) => item.id || item.user_id),
        comments: mergeUnique(current.comments, page.comments),
        reactionRows: mergeUnique(current.reactionRows, page.reactionRows, (item) => "".concat(item.post_id, ":").concat(item.user_id || item.reaction || "count")),
        likedPreviewRows: mergeUnique(current.likedPreviewRows, page.likedPreviewRows, (item) => "".concat(item.post_id, ":").concat(item.user_id)),
        repostRows: mergeUnique(current.repostRows, page.repostRows, (item) => "".concat(item.post_id, ":").concat(item.user_id)),
        hasReactionSummary: current.hasReactionSummary && page.hasReactionSummary,
        feedStatus: page.feedStatus || current.feedStatus,
        feedStatusKind: page.feedStatusKind || current.feedStatusKind,
        hasMorePosts: page.hasMorePosts
      };
    }, likedByButtonMarkup = function(postId, likeRows, profileMap, likeCount, extraClass = "") {
      if (!likeCount) return "";
      const people = [...new Map((likeRows || []).filter((row) => row == null ? void 0 : row.user_id).map((row) => [row.user_id, row])).values()];
      const preview = people.slice(0, 3);
      const first = people[0];
      const firstProfile = first ? profileMap.get(first.user_id) : null;
      const firstName = (first == null ? void 0 : first.user_id) === (currentUser == null ? void 0 : currentUser.id) ? translate("You") : (firstProfile == null ? void 0 : firstProfile.full_name) || (firstProfile == null ? void 0 : firstProfile.username) || translate("Campus Connect member");
      const avatars = preview.map((row) => {
        const profile = profileMap.get(row.user_id);
        const name = (profile == null ? void 0 : profile.full_name) || (profile == null ? void 0 : profile.username) || translate("Campus Connect member");
        return '<span class="ig-liked-avatar">'.concat((profile == null ? void 0 : profile.avatar_url) ? '<img src="'.concat(escapeHTML(profile.avatar_url), '" alt="" loading="lazy" decoding="async">') : escapeHTML(name.trim().charAt(0).toUpperCase() || "C"), "</span>");
      }).join("");
      const copy = people.length ? "".concat(escapeHTML(translate("Liked by")), " <strong>").concat(escapeHTML(firstName), "</strong>").concat(likeCount > 1 ? " ".concat(escapeHTML(translate("and others"))) : "") : "<strong>".concat(escapeHTML(String(likeCount)), "</strong> ").concat(escapeHTML(translate(likeCount === 1 ? "like" : "likes")));
      return '<button type="button" class="ig-social-proof '.concat(extraClass, '" data-action="show-likers" data-id="').concat(escapeHTML(postId), '" aria-label="').concat(escapeHTML(translate("View people who liked this post")), '"><span class="ig-liked-avatars" aria-hidden="true">').concat(avatars, "</span><span>").concat(copy, "</span></button>");
    }, renderReels = function(posts, profileMap, reactionsByPost, commentsByPost, repostRows, hasReactionSummary, likedPreviewRows = []) {
      const reels = (posts || []).filter((post) => isVideoUrl(post.image_url));
      const repostCounts = /* @__PURE__ */ new Map();
      const myReposts = /* @__PURE__ */ new Set();
      for (const repost of repostRows || []) {
        repostCounts.set(repost.post_id, (repostCounts.get(repost.post_id) || 0) + 1);
        if (repost.user_id === currentUser.id) myReposts.add(repost.post_id);
      }
      const likesByPost = /* @__PURE__ */ new Map();
      for (const like of likedPreviewRows || []) {
        if (!likesByPost.has(like.post_id)) likesByPost.set(like.post_id, []);
        likesByPost.get(like.post_id).push(like);
      }
      const list = $("reelsList");
      if (!list) return;
      if (!reels.length) {
        list.innerHTML = '<div class="reel-list-empty">' + escapeHTML(translate("No video Reels yet. Share a video post to start the feed.")) + "</div>";
        return;
      }
      list.innerHTML = reels.map((post) => {
        var _a, _b;
        const author = profileMap.get(post.user_id);
        const authorName = (author == null ? void 0 : author.full_name) || (author == null ? void 0 : author.username) || translate("Student");
        const caption = post.caption || "";
        const postReactions = reactionsByPost.get(post.id) || /* @__PURE__ */ new Map();
        const myReaction = ((_a = [...postReactions.values()].find((reaction) => reaction.my_reaction)) == null ? void 0 : _a.my_reaction) || "";
        const likeCount = ((_b = postReactions.get("❤️")) == null ? void 0 : _b.reaction_count) || 0;
        const postComments = commentsByPost.get(post.id) || [];
        const postId = escapeHTML(post.id);
        const captionLong = caption.length > 100;
        const commentsMarkup = postComments.map((comment) => {
          const commenter = profileMap.get(comment.user_id);
          return '<p class="ig-comment"><strong>' + escapeHTML((commenter == null ? void 0 : commenter.full_name) || (commenter == null ? void 0 : commenter.username) || translate("Student")) + "</strong> " + escapeHTML(comment.content || "") + "</p>";
        }).join("");
        const shortCaption = escapeHTML(caption.slice(0, 100)) + (captionLong ? '… <button type="button" class="ig-more" data-action="expand-caption">' + escapeHTML(translate("more")) + "</button>" : "");
        const fullCaption = captionLong ? '<span class="ig-caption-full">' + escapeHTML(caption) + "</span>" : "";
        return '<article class="ig-post reel-card' + (openReelCommentsPostId === post.id ? " reel-comments-open" : "") + '" id="reel-' + postId + '" data-post-id="' + postId + '" data-author="' + escapeHTML(authorName) + '" data-audience="' + escapeHTML(post.audience || "people") + '" data-media="' + escapeHTML(post.image_url) + '" data-kind="video" data-own="' + (post.user_id === currentUser.id) + '"><div class="post-video-wrap reel-video-wrap"><video class="reel-video" playsinline preload="metadata" data-media-source="' + escapeHTML(post.media_source || post.image_url) + '" src="' + escapeHTML(post.image_url) + '" aria-label="' + escapeHTML(authorName) + '\'s video"></video><div class="reel-like-burst" aria-hidden="true">' + POST_ICONS.heart + '</div><div class="reel-ended"><button type="button" class="reel-watch-more" data-action="reel-more"><span aria-hidden="true">▶</span>' + escapeHTML(translate("Watch more Reels")) + '</button><button type="button" class="reel-watch-again" data-action="reel-replay">' + escapeHTML(translate("Watch again")) + '</button></div></div><div class="reel-shade"></div><header class="reel-head"><span class="reel-author-ring"><span class="reel-author-avatar">' + ((author == null ? void 0 : author.avatar_url) ? '<img src="' + escapeHTML(author.avatar_url) + '" alt="" loading="lazy" decoding="async">' : escapeHTML(authorName.charAt(0).toUpperCase() || "S")) + '</span></span><span class="reel-headline"><span class="reel-username">' + escapeHTML((author == null ? void 0 : author.username) || authorName) + '</span><span class="reel-audio">♫ ' + escapeHTML((author == null ? void 0 : author.username) || authorName) + " · " + escapeHTML(translate("Original audio")) + '</span></span><button type="button" class="reel-head-action" data-action="post-menu" data-id="' + postId + '" aria-label="' + escapeHTML(translate("More options")) + '">' + POST_ICONS.dots + '</button><button type="button" class="reel-head-action" data-action="toggle-video-mute" aria-label="' + escapeHTML(translate("Unmute video")) + '" aria-pressed="false">🔇</button></header><div class="reel-actions" aria-label="' + escapeHTML(translate("Reel actions")) + '"><button type="button" class="reel-action ig-like' + (myReaction === "❤️" ? " is-on" : "") + '" data-action="reaction" data-id="' + postId + '" data-reaction="❤️" ' + (hasReactionSummary ? "" : "disabled") + ' aria-pressed="' + (myReaction === "❤️") + '" aria-label="' + escapeHTML(translate("Like")) + '">' + POST_ICONS.heart + '<span class="reel-action-count">' + (hasReactionSummary && likeCount ? likeCount : "") + '</span></button><button type="button" class="reel-action" data-action="focus-comment" data-id="' + postId + '" aria-label="' + escapeHTML(translate("Comment")) + '">' + POST_ICONS.comment + '<span class="reel-action-count">' + (postComments.length || "") + '</span></button><button type="button" class="reel-action' + (myReposts.has(post.id) ? " is-on" : "") + '" data-action="reel-repost" data-id="' + postId + '" aria-pressed="' + myReposts.has(post.id) + '" aria-label="' + escapeHTML(translate("Repost")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3l4 4-4 4"/><path d="M3 11V9a2 2 0 0 1 2-2h16M7 21l-4-4 4-4"/><path d="M21 13v2a2 2 0 0 1-2 2H3"/></svg><span class="reel-action-count">' + (repostCounts.get(post.id) || "") + '</span></button><button type="button" class="reel-action" data-action="share-post" data-id="' + postId + '" data-text="' + escapeHTML(caption.slice(0, 180)) + '" data-author="' + escapeHTML(authorName) + '" aria-label="' + escapeHTML(translate("Share")) + '">' + POST_ICONS.share + '</button><button type="button" class="reel-action ig-save' + (isPostSaved(post.id) ? " is-on" : "") + '" data-action="save-post" data-id="' + postId + '" data-author="' + escapeHTML(authorName) + '" data-snippet="' + escapeHTML(caption.slice(0, 90)) + '" data-created="' + escapeHTML(post.created_at || "") + '" aria-pressed="' + isPostSaved(post.id) + '" aria-label="' + escapeHTML(translate("Save")) + '">' + POST_ICONS.bookmark + "</button></div>" + likedByButtonMarkup(postId, likesByPost.get(post.id) || [], profileMap, likeCount, "reel-likers") + '<p class="reel-caption ig-post-caption"><strong class="ig-caption-author">' + escapeHTML(authorName) + '</strong> <span class="ig-caption-short">' + shortCaption + "</span>" + fullCaption + '<span class="reel-time">' + escapeHTML(timeAgo(post.created_at)) + '</span></p><section class="reel-comments" aria-label="' + escapeHTML(translate("Comments")) + '"><button type="button" class="reel-comment-close" data-action="close-reel-comments" aria-label="' + escapeHTML(translate("Close")) + '">×</button><div class="ig-comments">' + (commentsMarkup || '<p class="muted">' + escapeHTML(translate("No comments yet.")) + "</p>") + '</div><form class="comment-form ig-comment-form reel-comment-form" data-post-id="' + postId + '"><input name="comment" maxlength="1000" placeholder="' + escapeHTML(translate("Write a comment...")) + '" required><button type="submit" class="ig-send">' + escapeHTML(translate("Send")) + "</button></form></section></article>";
      }).join("");
      renderReelPromotions();
      list.querySelectorAll("video.reel-video").forEach((video) => {
        video.addEventListener("ended", () => {
          var _a;
          return (_a = video.closest(".reel-card")) == null ? void 0 : _a.classList.add("ended");
        });
        video.addEventListener("play", () => {
          var _a;
          return (_a = video.closest(".reel-card")) == null ? void 0 : _a.classList.remove("ended");
        });
      });
      hydratePostMedia(list);
      $("reelsStatus").textContent = "";
    }, renderFeed = function(savedFeed) {
      var _a;
      stopFeedVideoPlayback();
      const feed = freshFeed(savedFeed);
      const {
        companyPosts,
        ownPosts,
        otherPosts,
        posts,
        profiles,
        comments,
        reactionRows,
        likedPreviewRows = [],
        repostRows = [],
        hasReactionSummary,
        feedStatus,
        feedStatusKind
      } = feed;
      if (posts.length === 0) {
        $("feed").textContent = "";
        const emptyFeed = document.createElement("p");
        emptyFeed.textContent = translate("No posts yet. Be the first to share!");
        $("feed").appendChild(emptyFeed);
        renderReels([], /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), [], hasReactionSummary, []);
        setStatus("feedStatus", "");
        return;
      }
      const profileMap = new Map((profiles || []).map((profile) => [profile.id, profile]));
      const reactionsByPost = /* @__PURE__ */ new Map();
      for (const reaction of reactionRows) {
        if (!reactionsByPost.has(reaction.post_id)) {
          reactionsByPost.set(reaction.post_id, /* @__PURE__ */ new Map());
        }
        reactionsByPost.get(reaction.post_id).set(reaction.reaction, reaction);
      }
      const commentsByPost = /* @__PURE__ */ new Map();
      for (const comment of comments) {
        if (!commentsByPost.has(comment.post_id)) commentsByPost.set(comment.post_id, []);
        commentsByPost.get(comment.post_id).push(comment);
      }
      const likesByPost = /* @__PURE__ */ new Map();
      for (const like of likedPreviewRows) {
        if (!likesByPost.has(like.post_id)) likesByPost.set(like.post_id, []);
        likesByPost.get(like.post_id).push(like);
      }
      const repostCounts = /* @__PURE__ */ new Map();
      const myReposts = /* @__PURE__ */ new Set();
      for (const repost of repostRows) {
        repostCounts.set(repost.post_id, (repostCounts.get(repost.post_id) || 0) + 1);
        if (repost.user_id === currentUser.id) myReposts.add(repost.post_id);
      }
      const postCard = (post) => {
        var _a2, _b;
        const author = profileMap.get(post.user_id);
        const postReactions = reactionsByPost.get(post.id) || /* @__PURE__ */ new Map();
        const postComments = commentsByPost.get(post.id) || [];
        const myReaction = ((_a2 = [...postReactions.values()].find((reaction) => reaction.my_reaction)) == null ? void 0 : _a2.my_reaction) || "";
        const authorName = (author == null ? void 0 : author.full_name) || (author == null ? void 0 : author.username) || "Student";
        const audienceLabel = post.audience === "world" ? translate("World") : post.audience === "school" ? translate("My school") : translate("Campus Connect members");
        const postId = escapeHTML(post.id);
        const captionText = post.caption || "";
        const likeCount = ((_b = postReactions.get("❤️")) == null ? void 0 : _b.reaction_count) || 0;
        const canLike = hasReactionSummary;
        const likeRows = likesByPost.get(post.id) || [];
        const likedByHTML = likedByButtonMarkup(postId, likeRows, profileMap, likeCount);
        const mediaURL = post.image_url || "";
        const mediaSource = post.media_source || mediaURL;
        const isVoice = isVoiceUrl(mediaURL);
        const isVideo = isVideoUrl(mediaURL);
        const hasKnownExtension = /\.(mp4|webm|mov|m4v|3gp|mkv|avi|mp3|m4a|wav|aac|flac|opus|oga|weba|wma|aiff|amr|avif|bmp|gif|jpe?g|png|svg|webp|heic|heif)(\?.*)?$/i.test(mediaURL);
        const isImage = !isVoice && !isVideo && (!hasKnownExtension || isImageUrl(mediaURL));
        const mediaKind = isVoice ? "voice" : isVideo ? "video" : isImage ? "photo" : "file";
        const postMediaItems = (Array.isArray(post.media_items) && post.media_items.length ? post.media_items : mediaURL ? [{ url: mediaURL, source_url: mediaSource }] : []).filter((item) => item == null ? void 0 : item.url);
        const renderPostMediaItem = (item, index) => {
          const url = item.url;
          const source = item.source_url || url;
          const itemIsVideo = item.type === "video" || isVideoUrl(url);
          const itemIsVoice = isVoiceUrl(url);
          const itemIsImage = !itemIsVideo && !itemIsVoice && isImageUrl(url);
          const content = itemIsVideo ? '<div class="post-video-wrap"><video class="post-video" controls muted loop preload="metadata" playsinline data-media-source="'.concat(escapeHTML(source), '" src="').concat(escapeHTML(url), '"></video><button type="button" class="post-video-mute" data-action="toggle-video-mute" aria-label="').concat(escapeHTML(translate("Unmute video")), '" aria-pressed="false" title="').concat(escapeHTML(translate("Unmute video")), '">🔇</button></div>') : itemIsVoice ? '<div class="post-voice-wrap" data-voice-src="'.concat(escapeHTML(url), '" data-media-source="').concat(escapeHTML(source), '"></div>') : itemIsImage ? '<img loading="lazy" decoding="async" data-media-source="'.concat(escapeHTML(source), '" src="').concat(escapeHTML(url), '" alt="Post media ').concat(index + 1, '">') : safeHttpURL(url) ? '<a class="post-file" href="'.concat(escapeHTML(safeHttpURL(url)), '" target="_blank" rel="noopener noreferrer">📎 ').concat(escapeHTML(translate("Open file")), "</a>") : '<span class="post-file">📎 '.concat(escapeHTML(translate("Open file")), "</span>");
          return '<div class="post-media-slide">'.concat(content, "</div>");
        };
        const mediaHTML = postMediaItems.length > 1 ? '<div class="post-media-carousel" data-media-carousel><span class="post-media-count">1 / '.concat(postMediaItems.length, '</span><div class="post-media-track">').concat(postMediaItems.map(renderPostMediaItem).join(""), '</div><button type="button" class="post-media-nav post-media-prev" data-action="media-prev" aria-label="Previous media">‹</button><button type="button" class="post-media-nav post-media-next" data-action="media-next" aria-label="Next media">›</button><div class="post-media-dots">').concat(postMediaItems.map((_, index) => "<i".concat(index === 0 ? ' class="is-active"' : "", "></i>")).join(""), "</div></div>") : postMediaItems.length ? renderPostMediaItem(postMediaItems[0], 0) : !mediaURL ? "" : isVoice ? '<div class="post-voice-wrap" data-voice-src="'.concat(escapeHTML(mediaURL), '" data-media-source="').concat(escapeHTML(mediaSource), '"></div>') : isVideo ? '<div class="post-video-wrap"><video class="post-video" controls muted loop preload="metadata" playsinline data-media-source="'.concat(escapeHTML(mediaSource), '" src="').concat(escapeHTML(mediaURL), '"></video><button type="button" class="post-video-mute" data-action="toggle-video-mute" aria-label="').concat(escapeHTML(translate("Unmute video")), '" aria-pressed="false" title="').concat(escapeHTML(translate("Unmute video")), '">🔇</button></div>') : isImage ? '<img class="post-image" loading="lazy" decoding="async" data-media-source="'.concat(escapeHTML(mediaSource), '" src="').concat(escapeHTML(mediaURL), '" alt="Post media">') : safeHttpURL(mediaURL) ? '<a class="post-file" href="'.concat(escapeHTML(safeHttpURL(mediaURL)), '" target="_blank" rel="noopener noreferrer">📎 ').concat(escapeHTML(safeFileLabel(mediaURL) || translate("Open file")), "</a>") : '<span class="post-file">📎 '.concat(escapeHTML(translate("Open file")), "</span>");
        const longCaption = captionText.length > 140;
        const captionHTML = captionText ? '<p class="ig-post-caption"><strong class="ig-caption-author">'.concat(escapeHTML(authorName), '</strong> <span class="ig-caption-short">').concat(escapeHTML(captionText.slice(0, 140))).concat(longCaption ? '… <button type="button" class="ig-more" data-action="expand-caption">'.concat(escapeHTML(translate("more")), "</button>") : "", "</span>").concat(longCaption ? '<span class="ig-caption-full">'.concat(escapeHTML(captionText), "</span>") : "", "</p>") : "";
        const commentsLabel = "".concat(translate("View all"), " ").concat(postComments.length, " ").concat(translate(postComments.length === 1 ? "comment" : "comments"));
        const commentsHTML = "\n            ".concat(postComments.length ? '<button type="button" class="ig-comments-toggle" data-action="toggle-comments"\n              data-label="'.concat(escapeHTML(commentsLabel), '" aria-expanded="false">').concat(escapeHTML(commentsLabel), "</button>") : "", '\n            <div class="ig-comments hidden">\n              ').concat(postComments.map((comment) => {
          const commenter = profileMap.get(comment.user_id);
          return '<p class="ig-comment"><strong>'.concat(escapeHTML((commenter == null ? void 0 : commenter.full_name) || (commenter == null ? void 0 : commenter.username) || "Student"), "</strong> ").concat(escapeHTML(comment.content || ""), "</p>");
        }).join(""), "\n            </div>\n          ");
        return '\n            <article class="ig-post" id="post-'.concat(postId, '" data-post-id="').concat(postId, '"\n              data-author="').concat(escapeHTML(authorName), '" data-audience="').concat(escapeHTML(post.audience || "people"), '" data-media="').concat(escapeHTML(mediaURL), '"\n              data-kind="').concat(mediaKind, '" data-own="').concat(post.user_id === currentUser.id, '">\n              <header class="ig-post-head">\n                <span class="ig-post-avatar">').concat((author == null ? void 0 : author.avatar_url) ? '<img src="'.concat(escapeHTML(author.avatar_url), '" alt="" loading="lazy" decoding="async">') : escapeHTML(authorName.charAt(0).toUpperCase() || "S"), '</span>\n                <span class="ig-post-headline">\n                  <span class="ig-post-author">').concat(escapeHTML(authorName)).concat(memberRole(author) ? ' <span class="role-badge '.concat(memberRole(author), '">').concat(escapeHTML(roleName(author.role)), "</span>") : "", '</span>\n                  <span class="ig-post-time">').concat(post.created_at ? escapeHTML(timeAgo(post.created_at)) : "", " · ").concat(escapeHTML(audienceLabel), '</span>\n                </span>\n                <button type="button" class="ig-icon-button ig-post-menu" data-action="post-menu"\n                        data-id="').concat(postId, '" aria-label="').concat(escapeHTML(translate("More options")), '"\n                        title="').concat(escapeHTML(translate("More options")), '">').concat(POST_ICONS.dots, "</button>\n              </header>\n\n              ").concat(mediaHTML, '\n\n              <div class="ig-post-bar">\n                <button type="button" class="ig-icon-button ig-like').concat(myReaction === "❤️" ? " is-on" : "", '"\n                        data-action="reaction" data-id="').concat(postId, '" data-reaction="❤️"\n                        ').concat(canLike ? "" : "disabled", ' aria-pressed="').concat(myReaction === "❤️", '"\n                        aria-label="').concat(escapeHTML(translate("Like")), '" title="').concat(escapeHTML(translate("Like")), '">\n                  ').concat(POST_ICONS.heart, '<span class="ig-count">').concat(canLike && likeCount ? likeCount : "", '</span>\n                </button>\n                <button type="button" class="ig-icon-button" data-action="focus-comment" data-id="').concat(postId, '"\n                        aria-label="').concat(escapeHTML(translate("Comment")), '" title="').concat(escapeHTML(translate("Comment")), '">\n                  ').concat(POST_ICONS.comment, '<span class="ig-count">').concat(postComments.length || "", '</span>\n                </button>\n                <button type="button" class="ig-icon-button ig-repost').concat(myReposts.has(post.id) ? " is-on" : "", '"\n                        data-action="repost" data-id="').concat(postId, '" aria-pressed="').concat(myReposts.has(post.id), '"\n                        aria-label="').concat(escapeHTML(translate("Repost")), '" title="').concat(escapeHTML(translate("Repost")), '">\n                  ').concat(POST_ICONS.repost, '<span class="ig-count">').concat(repostCounts.get(post.id) || "", '</span>\n                </button>\n                <button type="button" class="ig-icon-button" data-action="share-post" data-id="').concat(postId, '"\n                        data-text="').concat(escapeHTML(captionText.slice(0, 180)), '" data-author="').concat(escapeHTML(authorName), '"\n                        aria-label="').concat(escapeHTML(translate("Share")), '" title="').concat(escapeHTML(translate("Share")), '">').concat(POST_ICONS.share, '</button>\n                <button type="button" class="ig-icon-button ig-save').concat(isPostSaved(post.id) ? " is-on" : "", '"\n                        data-action="save-post" data-id="').concat(postId, '" data-author="').concat(escapeHTML(authorName), '"\n                        data-snippet="').concat(escapeHTML(captionText.slice(0, 90)), '" data-created="').concat(escapeHTML(post.created_at || ""), '" aria-pressed="').concat(isPostSaved(post.id), '"\n                        aria-label="').concat(escapeHTML(translate("Save")), '" title="').concat(escapeHTML(translate("Save")), '">').concat(POST_ICONS.bookmark, "</button>\n              </div>\n\n              ").concat(likedByHTML, "\n              ").concat(captionHTML, "\n              ").concat(post.created_at ? '<p class="ig-post-date">'.concat(escapeHTML(timeAgo(post.created_at)), "</p>") : "", "\n              ").concat(commentsHTML, '\n\n              <form class="comment-form ig-comment-form" data-post-id="').concat(postId, '">\n                <input name="comment" maxlength="1000"\n                  placeholder="').concat(escapeHTML(translate("Write a comment...")), '" required>\n                <button type="submit" class="ig-send">').concat(escapeHTML(translate("Send")), "</button>\n              </form>\n            </article>\n          ");
      };
      const feedGroups = [
        { rows: companyPosts, rank: 0 },
        { rows: ownPosts, rank: 1 },
        { rows: otherPosts, rank: 2 }
      ].filter((group) => group.rows.length);
      $("feed").innerHTML = feedGroups.map((group, index) => {
        let heading = index > 0 ? zoneHeadingLabel(group.rank) : "";
        if (!heading && group.rank === 2 && myCampus() && !myCompany()) {
          heading = translate("Nothing from your campus yet. Other schools are below.");
        }
        return (heading ? '<p class="campus-other-heading">'.concat(escapeHTML(heading), "</p>") : "") + group.rows.map(postCard).join("");
      }).join("");
      hydratePostMedia($("feed"));
      renderReels(posts, profileMap, reactionsByPost, commentsByPost, repostRows, hasReactionSummary, likedPreviewRows);
      observeFeedVideos();
      const sharedPostId = (_a = window.location.hash.match(/^#post-([0-9a-f-]{36})$/i)) == null ? void 0 : _a[1];
      if (sharedPostId) {
        window.requestAnimationFrame(() => {
          var _a2;
          (_a2 = document.getElementById("post-".concat(sharedPostId))) == null ? void 0 : _a2.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      }
      setStatus("feedStatus", feedStatus, feedStatusKind);
    }, watchNotifications = function() {
      if (offlineMode || isServiceRestrictedMode()) return;
      if (notificationChannel) {
        supabase2.removeChannel(notificationChannel);
      }
      window.clearTimeout(notificationRefreshTimer);
      notificationChannel = supabase2.channel("notifications-".concat(currentUser.id)).on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "notifications",
        filter: "recipient_id=eq.".concat(currentUser.id)
      }, () => {
        window.clearTimeout(notificationRefreshTimer);
        notificationRefreshTimer = window.setTimeout(() => {
          if (document.visibilityState === "visible") {
            void loadNotifications();
            void checkFoundItems({ announce: true });
          }
        }, 500);
      }).on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: "receiver_id=eq.".concat(currentUser.id)
      }, ({ new: message }) => {
        if (isChatMutedHere(currentUser == null ? void 0 : currentUser.id, message == null ? void 0 : message.sender_id)) return;
        void playMessageTone();
        void loadChatUnreadCount();
      }).subscribe((status) => {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          setStatus("notificationStatus", "Live notifications are unavailable. They will appear when the page reloads.", "error");
        }
      });
    }, mediaFileExtension = function(name) {
      const match = /\.(mp4|webm|ogg|mov|m4v|m4a|mp3|wav|jpg|jpeg|png|gif|webp|avif|heic|heif)$/i.exec(name || "");
      return match ? match[0].toLowerCase() : "";
    }, mediaFileName = function(url, author, isVideo) {
      let leaf;
      try {
        const path = decodeURIComponent(new URL(url, window.location.origin).pathname);
        leaf = path.split("/").pop() || "";
      } catch (e) {
        leaf = "";
      }
      const extension = mediaFileExtension(leaf) || (isVideo ? ".mp4" : ".jpg");
      const slug = String(author || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 28);
      return "".concat(slug || "campus-connect", "-").concat((/* @__PURE__ */ new Date()).toISOString().slice(0, 10)).concat(extension);
    }, storyDwellMs = function(story) {
      const characters = String((story == null ? void 0 : story.content) || "").length;
      return Math.min(24e3, STORY_AUTO_ADVANCE_MS + Math.max(0, characters - 45) * 95);
    }, clearStoryAdvance = function() {
      if (storyAdvanceTimer) window.clearTimeout(storyAdvanceTimer);
      storyAdvanceTimer = 0;
    }, timeAgo = function(value) {
      const created = new Date(value).getTime();
      if (!Number.isFinite(created)) return translate("Just now");
      const seconds = Math.max(0, Math.floor((Date.now() - created) / 1e3));
      if (seconds < 60) return translate("Just now");
      const minutes = Math.floor(seconds / 60);
      if (minutes < 60) return "".concat(minutes, "m");
      const hours = Math.floor(minutes / 60);
      if (hours < 24) return "".concat(hours, "h");
      return "".concat(Math.floor(hours / 24), "d");
    }, readSavedPosts = function() {
      try {
        const saved = JSON.parse(localStorage.getItem(savedPostsKey()) || "[]");
        return Array.isArray(saved) ? saved : [];
      } catch (error) {
        console.warn("Could not read saved posts:", error);
        return [];
      }
    }, writeSavedPosts = function(saved) {
      try {
        localStorage.setItem(savedPostsKey(), JSON.stringify(saved.slice(-100)));
      } catch (error) {
        console.warn("Could not store saved posts on this device:", error);
      }
    }, isPostSaved = function(postId) {
      return readSavedPosts().some((item) => item.id === postId);
    }, toggleSavedPost = function(postId, author, snippet, createdAt = "") {
      const saved = readSavedPosts();
      const index = saved.findIndex((item) => item.id === postId);
      if (index >= 0) saved.splice(index, 1);
      else saved.push({ id: postId, author, snippet, createdAt, savedAt: (/* @__PURE__ */ new Date()).toISOString() });
      writeSavedPosts(saved);
      renderSavedPosts();
      return index < 0;
    }, renderSavedPosts = function() {
      const saved = readSavedPosts();
      const count = $("youSavedCount");
      if (count) count.textContent = saved.length ? String(saved.length) : "";
      const list = $("youSavedList");
      if (!list) return;
      list.replaceChildren(...saved.slice().reverse().map((item) => {
        const row = document.createElement("div");
        row.className = "you-saved-row";
        const open = document.createElement("button");
        open.type = "button";
        open.className = "you-saved-open";
        open.textContent = "".concat(item.author || translate("Student"), ": ").concat(item.snippet || translate("Photo or video"));
        open.addEventListener("click", () => {
          var _a;
          hideYouSheets("");
          window.location.hash = "#post-".concat(item.id);
          (_a = document.getElementById("post-".concat(item.id))) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "center" });
        });
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "you-saved-remove";
        remove.textContent = "✕";
        remove.setAttribute("aria-label", translate("Remove from saved posts"));
        remove.addEventListener("click", () => toggleSavedPost(item.id, "", ""));
        row.append(open, remove);
        return row;
      }));
      const empty = $("youSavedEmpty");
      if (empty) empty.hidden = saved.length > 0;
    }, postShareUrl = function(postId, audience = "", previewImage = "") {
      const configuredBase = "https://joakim-12.github.io" == null ? void 0 : "https://joakim-12.github.io".trim();
      const base = configuredBase && /^https?:\/\//i.test(configuredBase) ? configuredBase : window.location.origin;
      const shareUrl = new URL("/share.html", base);
      shareUrl.searchParams.set("post", postId);
      if (audience === "world") shareUrl.searchParams.set("audience", "world");
      if (previewImage) shareUrl.searchParams.set("preview", previewImage);
      return shareUrl.toString();
    }, copyPostLink = function(postId, audience = "") {
      copyLink(postShareUrl(postId, audience));
      setStatus("feedStatus", translate("Link to this post copied."), "success");
    }, shareCaptionWithBrand = function(author, text) {
      const caption = String(text || "").trim();
      const authorLine = author ? "".concat(author, " · Campus Connect") : "Campus Connect";
      return [authorLine, caption, "campus-connect.com"].filter(Boolean).join("\n\n");
    }, addPostMenuOption = function(rows, label, onClick, tone) {
      const button2 = document.createElement("button");
      button2.type = "button";
      button2.className = "post-menu-option" + (tone ? " ".concat(tone) : "");
      button2.textContent = translate(label);
      button2.addEventListener("click", () => {
        $("postMenuDialog").close();
        onClick();
      });
      rows.push(button2);
    }, openPostMenu = function(article) {
      const rows = [];
      const postId = article.dataset.postId;
      const author = article.dataset.author || "";
      const media = article.dataset.media || "";
      if (media) {
        const kind = article.dataset.kind || "photo";
        const isVideo = kind === "video";
        const saveLabel = {
          video: "Save video",
          voice: "Save audio",
          file: "Save file"
        }[kind] || "Save photo";
        addPostMenuOption(rows, saveLabel, () => {
          void downloadCampusMedia(media, author, isVideo, "feedStatus");
        });
      }
      addPostMenuOption(rows, "Copy link", () => copyPostLink(postId, article.dataset.audience));
      if (article.dataset.own === "true") {
        addPostMenuOption(rows, "Delete post", async () => {
          try {
            await deleteFeedPost(postId);
          } catch (error) {
            alert("Could not delete post: " + error.message);
          }
        }, "danger");
      }
      $("postMenuOptions").replaceChildren(...rows);
      $("postMenuDialog").showModal();
    }, storyIndicesForUser = function(userId) {
      const indices = [];
      stories.forEach((story, index) => {
        if (story.user_id === userId) indices.push(index);
      });
      return indices;
    }, renderStoryProgress = function(position, total) {
      const bars = [];
      for (let index = 0; index < total; index += 1) {
        const bar = document.createElement("span");
        bar.className = "story-bar" + (index < position ? " done" : index === position ? " active" : "");
        bar.appendChild(document.createElement("i"));
        bars.push(bar);
      }
      $("storyProgress").replaceChildren(...bars);
    }, advanceStory = function() {
      if (activeStoryIndex >= stories.length - 1) {
        $("storyViewer").close();
        return;
      }
      activeStoryIndex += 1;
      renderStory();
    }, bindStoryBarToMedia = function(activeBar, element) {
      const apply = () => {
        if (activeBar && Number.isFinite(element.duration) && element.duration > 0) {
          activeBar.style.animationDuration = "".concat(element.duration, "s");
        }
      };
      element.addEventListener("loadedmetadata", apply, { once: true });
      apply();
    }, applyStorySound = function(video) {
      if (!video) return;
      video.muted = !storySoundOn;
      if (storySoundOn && video.paused) {
        video.play().catch(() => {
          video.muted = true;
        });
      }
    }, onStoryMediaDead = function() {
      clearStoryAdvance();
      storyAdvanceTimer = window.setTimeout(advanceStory, storyMediaDwellMs);
    }, renderStory = function() {
      var _a;
      const story = stories[activeStoryIndex];
      clearStoryAdvance();
      if (!story) {
        $("storyViewer").close();
        return;
      }
      markStorySeen(story.id);
      void recordStoryView(story);
      const mediaURL = story.media_url || "";
      const storyVoice = isVoiceUrl(mediaURL);
      const storyVideo = isVideoUrl(mediaURL);
      const author = storyDisplayName(story.profile);
      const stage = $("storyViewerContent");
      const mediaSource = story.media_source || mediaURL;
      stage.innerHTML = mediaURL ? storyVoice ? '<div class="story-voice" data-voice-src="'.concat(escapeHTML(mediaURL), '" data-media-source="').concat(escapeHTML(mediaSource), '"></div>') : storyVideo ? '<video class="story-media" controls autoplay muted playsinline data-media-source="'.concat(escapeHTML(mediaSource), '" src="').concat(escapeHTML(mediaURL), '"></video>') : '<img class="story-media" data-media-source="'.concat(escapeHTML(mediaSource), '" src="').concat(escapeHTML(mediaURL), '" alt="').concat(escapeHTML(author), "'s status\">") : story.content ? '<p class="story-stage-text">'.concat(escapeHTML(story.content), "</p>") : '<p class="story-empty">'.concat(escapeHTML(translate(story.media_error ? "This status media is unavailable." : "This status has no text or media.")), "</p>");
      if (mediaURL) hydratePostMedia(stage);
      if (mediaURL && story.content) {
        const caption = document.createElement("p");
        caption.className = "story-caption";
        caption.textContent = story.content;
        stage.appendChild(caption);
      }
      const downloadButton = $("downloadStoryButton");
      if (downloadButton) {
        const saveLabel = translate(storyVoice ? "Save audio" : storyVideo ? "Save video" : "Save photo");
        downloadButton.hidden = !mediaURL;
        downloadButton.title = saveLabel;
        downloadButton.setAttribute("aria-label", saveLabel);
      }
      const linkButton = $("storyLinkButton");
      if (linkButton) {
        const linkLabel = translate("Copy status link");
        linkButton.title = linkLabel;
        linkButton.setAttribute("aria-label", linkLabel);
      }
      const soundButton = $("storySoundButton");
      if (soundButton) {
        const soundLabel = translate(storySoundOn ? "Sound on" : "Sound off");
        soundButton.hidden = !storyVideo;
        soundButton.classList.toggle("sound-muted", !storySoundOn);
        soundButton.title = soundLabel;
        soundButton.setAttribute("aria-label", soundLabel);
      }
      const thumb = $("storyViewerAvatar");
      thumb.replaceChildren();
      if ((_a = story.profile) == null ? void 0 : _a.avatar_url) {
        const image = document.createElement("img");
        image.src = story.profile.avatar_url;
        image.alt = "";
        thumb.appendChild(image);
      } else {
        thumb.textContent = author.charAt(0).toUpperCase() || "S";
      }
      $("storyViewerAuthor").textContent = author;
      $("storyViewerTime").textContent = timeAgo(story.created_at);
      void refreshStoryFooter(story);
      const block = storyIndicesForUser(story.user_id);
      renderStoryProgress(block.indexOf(activeStoryIndex), block.length);
      const activeBar = $("storyProgress").querySelector(".story-bar.active > i");
      const dwell = storyDwellMs(story);
      if (activeBar) activeBar.style.animationDuration = "".concat(dwell, "ms");
      $("previousStoryButton").disabled = activeStoryIndex <= 0;
      $("nextStoryButton").disabled = activeStoryIndex >= stories.length - 1;
      stage.removeEventListener("ended", advanceStory, true);
      stage.removeEventListener("campus-media-dead", onStoryMediaDead, true);
      const media = mediaURL ? stage.querySelector("video, audio") : null;
      if (media) {
        storyMediaDwellMs = dwell;
        bindStoryBarToMedia(activeBar, media);
        if (media.tagName === "VIDEO") applyStorySound(media);
        stage.addEventListener("ended", advanceStory, true);
        stage.addEventListener("campus-media-dead", onStoryMediaDead, true);
        return;
      }
      storyAdvanceTimer = window.setTimeout(advanceStory, dwell);
    }, buildStoryReactionRow = function() {
      const row = $("storyReactionRow");
      if (!row || row.childElementCount) return;
      for (const emoji of STORY_REACTIONS) {
        const button2 = document.createElement("button");
        button2.type = "button";
        button2.textContent = emoji;
        button2.dataset.emoji = emoji;
        button2.classList.toggle("mine", emoji === myStoryEmoji);
        button2.addEventListener("click", () => {
          void setStoryReaction(emoji);
        });
        row.appendChild(button2);
      }
    }, storySnippet = function(story) {
      const words = String(story.content || "").replace(/\s+/g, " ").trim();
      if (words) return words.slice(0, 140);
      const media = story.media_url || "";
      if (isVoiceUrl(media)) return translate("Voice message");
      if (isVideoUrl(media)) return translate("Video");
      if (media) return translate("Photo");
      return translate("This status has no text or media.");
    }, storyReplyContext = function(story) {
      if (!story || !story.id) return null;
      return {
        message_id: null,
        story_id: story.id,
        text: storySnippet(story),
        forwarded: false
      };
    }, rememberStoryLink = function(storyId) {
      pendingStoryLink = storyId;
      pendingStoryLinkAt = Date.now();
    }, takeStoryLink = function() {
      const match = /^#story-([0-9a-f-]{36})$/i.exec(window.location.hash || "");
      if (!match) return "";
      window.history.replaceState(
        "",
        document.title,
        "".concat(window.location.pathname).concat(window.location.search)
      );
      return match[1];
    }, openStoryFromLink = function(storyId) {
      const target = storyId || pendingStoryLink;
      if (!target) return;
      if (!storyId && Date.now() - pendingStoryLinkAt > 2e4) {
        pendingStoryLink = "";
        storyLinkRetried = false;
        return;
      }
      const index = stories.findIndex((story) => story.id === target);
      pendingStoryLink = "";
      if (index < 0) {
        if (!storyLinkRetried) {
          storyLinkRetried = true;
          rememberStoryLink(target);
          void loadStories();
          return;
        }
        storyLinkRetried = false;
        setStatus("storyStatus", translate("This status is no longer available."), "error");
        return;
      }
      storyLinkRetried = false;
      activeStoryIndex = index;
      renderStory();
      if (!$("storyViewer").open) $("storyViewer").showModal();
    }, publicAppBase = function() {
      const configured = "https://joakim-12.github.io" == null ? void 0 : "https://joakim-12.github.io".trim();
      if (configured && /^https:\/\//i.test(configured)) return configured.replace(/\/+$/, "");
      return window.location.origin;
    }, readSeenStories = function() {
      try {
        return new Set(JSON.parse(localStorage.getItem(seenStoriesKey()) || "[]"));
      } catch (e) {
        return /* @__PURE__ */ new Set();
      }
    }, markStorySeen = function(storyId) {
      const seen = readSeenStories();
      if (!seen.has(storyId)) {
        seen.add(storyId);
        try {
          localStorage.setItem(seenStoriesKey(), JSON.stringify([...seen].slice(-200)));
        } catch (e) {
        }
      }
    }, formatStoryViewTime = function(value) {
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? "" : date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
    }, storyDisplayName = function(profile, fallback = "Student") {
      return (profile == null ? void 0 : profile.full_name) || (profile == null ? void 0 : profile.username) || fallback;
    }, buildStoryThumb = function(profile) {
      const thumb = document.createElement("span");
      thumb.className = "story-thumb";
      const url = profile == null ? void 0 : profile.avatar_url;
      if (url) {
        const image = document.createElement("img");
        image.src = url;
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";
        thumb.appendChild(image);
      }
      return thumb;
    }, buildStoryAddBadge = function() {
      const add = document.createElement("span");
      add.className = "story-add-badge";
      add.textContent = "+";
      return add;
    }, buildStoryCard = function(userId, story, unseen) {
      const isMine = userId === currentUser.id;
      const name = isMine ? translate("My status") : storyDisplayName(story.profile);
      const button2 = document.createElement("button");
      button2.type = "button";
      button2.className = "story-card";
      button2.setAttribute("aria-label", "View ".concat(name, "'s status"));
      const ring = document.createElement("span");
      ring.className = "story-ring " + (unseen ? "unseen" : "seen");
      const thumb = buildStoryThumb(story.profile);
      if (!thumb.firstChild) thumb.textContent = name.charAt(0).toUpperCase() || "S";
      ring.append(thumb);
      if (isMine) ring.append(buildStoryAddBadge());
      const label = document.createElement("span");
      label.className = "story-label";
      label.textContent = name;
      button2.append(ring, label);
      button2.addEventListener("click", () => {
        const index = stories.findIndex((item) => item.id === story.id);
        if (index < 0) {
          void loadStories();
          return;
        }
        activeStoryIndex = index;
        renderStory();
        $("storyViewer").showModal();
      });
      return button2;
    }, buildMyStatusCard = function() {
      const button2 = document.createElement("button");
      button2.type = "button";
      button2.className = "story-card";
      button2.setAttribute("aria-label", translate("Add status"));
      const ring = document.createElement("span");
      ring.className = "story-ring seen";
      const thumb = buildStoryThumb(currentProfile);
      if (!thumb.firstChild) {
        thumb.textContent = (storyDisplayName(currentProfile, "") || "S").charAt(0).toUpperCase();
      }
      ring.append(thumb, buildStoryAddBadge());
      const label = document.createElement("span");
      label.className = "story-label";
      label.textContent = translate("My status");
      button2.append(ring, label);
      button2.addEventListener("click", () => openStoryForm("text"));
      return button2;
    }, openStoryForm = function(mode) {
      const dialog = $("storyFormDialog");
      if (!dialog) return;
      if (mode === "media") $("storyMedia").click();
      dialog.showModal();
      if (mode !== "media") $("storyText").focus();
    }, updateStatusAudienceNote = function() {
      const audience = $("statusAudienceMessage");
      if (!audience) return;
      audience.textContent = translate((currentProfile == null ? void 0 : currentProfile.allow_follower_statuses) ? "Your followers, mutual connections and chat contacts can see your statuses." : "Mutual connections and people you've exchanged messages with can see your statuses.");
    }, renderStories = function(payload) {
      const live = payload.storyList.filter(
        (story) => !story.expires_at || new Date(story.expires_at).getTime() > Date.now()
      );
      stories = live.map((story) => ({ ...story, profile: payload.profiles[story.user_id] }));
      const latestByStudent = /* @__PURE__ */ new Map();
      for (const story of stories) {
        if (!latestByStudent.has(story.user_id)) latestByStudent.set(story.user_id, story);
      }
      const studentIds = [...latestByStudent.keys()];
      if (latestByStudent.has(currentUser.id)) {
        studentIds.splice(studentIds.indexOf(currentUser.id), 1);
        studentIds.unshift(currentUser.id);
      }
      stories = studentIds.flatMap((userId) => stories.filter((story) => story.user_id === userId));
      const list = $("storiesList");
      const seenStories = readSeenStories();
      const cards = [];
      const ownStory = latestByStudent.get(currentUser.id);
      cards.push(ownStory ? buildStoryCard(currentUser.id, ownStory, !seenStories.has(ownStory.id)) : buildMyStatusCard());
      let headingRank = -1;
      for (const [userId, story] of latestByStudent) {
        if (userId === currentUser.id) continue;
        if (headingRank < 0) headingRank = story.zone_rank;
        if (story.zone_rank > headingRank) {
          headingRank = story.zone_rank;
          const zoneHeading = document.createElement("p");
          zoneHeading.className = "campus-other-heading";
          zoneHeading.textContent = zoneHeadingLabel(story.zone_rank);
          cards.push(zoneHeading);
        }
        cards.push(buildStoryCard(userId, story, !seenStories.has(story.id)));
      }
      list.replaceChildren(...cards);
      setStatus(
        "storyStatus",
        payload.lookupMessage || (payload.unavailableMediaCount ? "Some status media could not be loaded. Other statuses are still available." : live.length ? "" : "No statuses yet. Share the first one!"),
        payload.lookupKind || (payload.unavailableMediaCount ? "warning" : "")
      );
      if (pendingStoryLink) openStoryFromLink();
    }, readChannelSeen = function() {
      try {
        return JSON.parse(localStorage.getItem(channelSeenKey()) || "{}");
      } catch (e) {
        return {};
      }
    }, rememberChannelSeen = function(channelId) {
      const seen = readChannelSeen();
      seen[channelId] = Date.now();
      try {
        localStorage.setItem(channelSeenKey(), JSON.stringify(seen));
      } catch (e) {
      }
    }, formatChannelTime = function(value) {
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return "";
      const now = /* @__PURE__ */ new Date();
      const sameDay = date.toDateString() === now.toDateString();
      if (sameDay) return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const yesterday = new Date(now.getTime() - 864e5);
      if (date.toDateString() === yesterday.toDateString()) return translate("Yesterday");
      return date.toLocaleDateString([], { day: "2-digit", month: "2-digit", year: "2-digit" });
    }, channelPreview = function(message) {
      if (!message) return translate("No posts yet");
      const content = (message.content || "").replace(/\s+/g, " ").trim();
      if (content.startsWith("🎤")) return translate("Voice message");
      if (content.startsWith("📷")) return translate("Photo");
      if (content.startsWith("🎥")) return translate("Video");
      if (content.startsWith("📎")) return translate("Document");
      return content || translate("Channel update");
    }, buildChannelRow = function(channel, latest, unreadCount) {
      const row = document.createElement("a");
      row.className = "channel-row";
      row.href = "/messages.html?filter=groups";
      row.addEventListener("click", () => rememberChannelSeen(channel.id));
      const avatar = document.createElement("span");
      avatar.className = "channel-avatar";
      avatar.textContent = (channel.name || "C").charAt(0).toUpperCase();
      const body = document.createElement("span");
      body.className = "channel-body";
      const name = document.createElement("span");
      name.className = "channel-name";
      name.textContent = channel.name || "Channel";
      const preview = document.createElement("span");
      preview.className = "channel-preview";
      preview.textContent = channelPreview(latest);
      body.append(name, preview);
      const meta = document.createElement("span");
      meta.className = "channel-meta";
      const time = document.createElement("span");
      time.className = "channel-time" + (unreadCount ? "" : " read");
      time.textContent = latest ? formatChannelTime(latest.created_at) : "";
      meta.appendChild(time);
      if (unreadCount) {
        const badge = document.createElement("span");
        badge.className = "channel-unread";
        badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
        meta.appendChild(badge);
      }
      row.append(avatar, body, meta);
      return row;
    }, feesStorageKey = function() {
      const university = String((currentProfile == null ? void 0 : currentProfile.university) || "").trim().toLowerCase() || "school";
      return "campus-connect:school-fees:".concat(university);
    }, readSavedFees = function() {
      try {
        return JSON.parse(localStorage.getItem(feesStorageKey()) || "{}") || {};
      } catch (e) {
        return {};
      }
    }, fillFeesFields = function(values) {
      for (const id of FEES_FIELDS) $(id).value = String(values[id] || "");
    }, openFeesDialog = function() {
      fillFeesFields(readSavedFees());
      setStatus("feesStatus", "");
      $("feesDialog").showModal();
    }, forgetSignedInDevice = function(userId) {
      adsAccountEligible = false;
      void syncFeedAd(false);
      forgetOfflineUser();
      clearUserChatCache(userId);
      void clearUserSnapshots(userId);
      offlineMode = false;
      setOfflineBanner(false);
    }, renderPostMediaPreviews = function() {
      for (const url of postMediaPreviewUrls) URL.revokeObjectURL(url);
      postMediaPreviewUrls = [];
      const previews = $("postMediaPreviews");
      previews.innerHTML = selectedPostMediaFiles.map((file, index) => {
        const url = URL.createObjectURL(file);
        postMediaPreviewUrls.push(url);
        const preview = file.type.startsWith("video/") ? '<video src="'.concat(escapeHTML(url), '" muted playsinline preload="metadata"></video>') : '<img src="'.concat(escapeHTML(url), '" alt="Selected photo ').concat(index + 1, '">');
        return '<div class="post-media-preview">'.concat(preview, '<span class="post-media-preview-number">').concat(index + 1, '</span><button class="post-media-preview-edit" type="button" data-edit-post-media="').concat(index, '">Edit</button><button class="post-media-preview-remove" type="button" data-remove-post-media="').concat(index, '" aria-label="Remove item ').concat(index + 1, '">×</button></div>');
      }).join("");
      $("postMediaPickerNote").textContent = selectedPostMediaFiles.length ? "".concat(selectedPostMediaFiles.length, " of 10 selected · choose more to add them to this post") : "Select several items at once. Photos and videos will appear together in a swipeable post.";
      $("mediaUpload").disabled = selectedPostMediaFiles.length >= 10;
    }, mediaEditorFilter = function() {
      const brightness = Number($("mediaEditBrightness").value);
      const contrast = Number($("mediaEditContrast").value);
      const saturation = Number($("mediaEditSaturation").value);
      return "brightness(".concat(brightness, "%) contrast(").concat(contrast, "%) saturate(").concat(saturation, "%)");
    }, refreshMediaEditorPreview = function() {
      const file = selectedPostMediaFiles[editingPostMediaIndex];
      if (!file) return;
      const preview = $("mediaEditorPreview");
      const media = file.type.startsWith("video/") ? document.createElement("video") : document.createElement("img");
      media.src = mediaEditorPreviewUrl;
      media.className = "media-editor-preview-content";
      if (media instanceof HTMLVideoElement) {
        media.controls = true;
        media.muted = true;
        media.playsInline = true;
        media.preload = "metadata";
      } else {
        media.alt = "Preview of edited photo";
      }
      media.style.filter = mediaEditorFilter();
      media.style.transform = "rotate(".concat(mediaEditorRotation, "deg)");
      preview.replaceChildren(media);
      for (const inputId of ["mediaEditBrightness", "mediaEditContrast", "mediaEditSaturation"]) {
        const input = $(inputId);
        input.nextElementSibling.value = "".concat(input.value, "%");
      }
    }, closePostMediaEditor = function() {
      if (mediaEditorBusy) return;
      if (mediaEditorPreviewUrl) URL.revokeObjectURL(mediaEditorPreviewUrl);
      mediaEditorPreviewUrl = "";
      editingPostMediaIndex = -1;
      $("mediaEditorPreview").replaceChildren();
      $("mediaEditDialog").close();
    }, openPostMediaEditor = function(index) {
      const file = selectedPostMediaFiles[index];
      if (!file || mediaEditorBusy) return;
      editingPostMediaIndex = index;
      mediaEditorRotation = 0;
      if (mediaEditorPreviewUrl) URL.revokeObjectURL(mediaEditorPreviewUrl);
      mediaEditorPreviewUrl = URL.createObjectURL(file);
      for (const inputId of ["mediaEditBrightness", "mediaEditContrast", "mediaEditSaturation"]) {
        $(inputId).value = "100";
      }
      $("mediaEditStatus").textContent = "";
      $("mediaEditRotate").hidden = !file.type.startsWith("image/") && !/\.(mp4|m4v|mov|webm|mkv|avi|3gp)$/i.test(file.name || "");
      refreshMediaEditorPreview();
      $("mediaEditDialog").showModal();
    }, readVideoDuration = function(file) {
      const url = URL.createObjectURL(file);
      const video = document.createElement("video");
      video.preload = "metadata";
      return new Promise((resolve, reject) => {
        const timeout = window.setTimeout(() => finish(new Error("This video could not be checked. Choose a different clip.")), 1e4);
        const finish = (error, duration = 0) => {
          window.clearTimeout(timeout);
          URL.revokeObjectURL(url);
          video.removeAttribute("src");
          if (error) reject(error);
          else resolve(duration);
        };
        video.onloadedmetadata = () => finish(null, video.duration);
        video.onerror = () => finish(new Error("This video could not be read. Choose a playable video."));
        video.src = url;
      });
    }, updatePostAudienceNote = function() {
      const key = $("postAudience").value === "world" ? "Anyone can see this post and its media, even without an account." : $("postAudience").value === "people" ? "All signed-in Campus Connect members can see this post." : "Only people at your school can see this post.";
      $("postAudienceNote").textContent = translate(key);
    }, renderPostLikerRows = function() {
      const list = $("postLikersList");
      list.replaceChildren();
      const state = postLikerState;
      if (!(state == null ? void 0 : state.rows.length)) {
        const empty = document.createElement("p");
        empty.className = "muted";
        empty.textContent = translate("No likes yet.");
        list.appendChild(empty);
        return;
      }
      for (const reaction of state.rows) {
        const userId = reaction.user_id;
        const profile = state.profiles.get(userId);
        const name = (profile == null ? void 0 : profile.full_name) || (profile == null ? void 0 : profile.username) || translate("Campus Connect member");
        const row = document.createElement("div");
        row.className = "post-liker-row";
        const avatar = document.createElement("span");
        avatar.className = "post-liker-avatar";
        if (profile == null ? void 0 : profile.avatar_url) {
          const image = document.createElement("img");
          image.src = profile.avatar_url;
          image.alt = "";
          image.loading = "lazy";
          image.decoding = "async";
          avatar.appendChild(image);
        } else {
          avatar.textContent = name.trim().charAt(0).toUpperCase() || "C";
        }
        const label = document.createElement("span");
        label.className = "post-liker-name";
        label.textContent = userId === (currentUser == null ? void 0 : currentUser.id) ? "".concat(name, " (").concat(translate("You"), ")") : name;
        row.append(avatar, label);
        if (userId !== (currentUser == null ? void 0 : currentUser.id)) {
          const actions = document.createElement("div");
          actions.className = "post-liker-actions";
          const following = state.following.has(userId);
          const followsYou = state.followers.has(userId);
          const followButton = document.createElement("button");
          followButton.type = "button";
          followButton.textContent = translate(following ? "Following" : followsYou ? "Follow back" : "Follow");
          followButton.setAttribute("aria-pressed", String(following));
          followButton.addEventListener("click", async () => {
            followButton.disabled = true;
            const result = following ? await supabase2.from("follows").delete().eq("follower_id", currentUser.id).eq("following_id", userId) : await supabase2.from("follows").insert({
              follower_id: currentUser.id,
              following_id: userId
            });
            if (result.error) {
              console.error("Could not update follow from the likes list:", result.error);
              $("postLikersStatus").textContent = "".concat(translate("Could not update follow:"), " ").concat(result.error.message);
              followButton.disabled = false;
              return;
            }
            if (following) state.following.delete(userId);
            else state.following.add(userId);
            $("postLikersStatus").textContent = translate(following ? "You unfollowed this member." : followsYou ? "You follow each other now. You can message them." : "You followed them. Chat opens when they follow you back.");
            renderPostLikerRows();
          });
          actions.appendChild(followButton);
          if (following && followsYou) {
            const messageButton = document.createElement("button");
            messageButton.type = "button";
            messageButton.className = "post-liker-message";
            messageButton.textContent = translate("Message");
            messageButton.addEventListener("click", () => {
              window.location.href = "/messages.html?chat=".concat(encodeURIComponent(userId));
            });
            actions.appendChild(messageButton);
          }
          row.appendChild(actions);
        }
        list.appendChild(row);
      }
    };
    const [
      { supabase: supabase2, supabaseUrl, getAuthRedirectUrl },
      { uploadCampusMedia, resolveCampusMediaUrl, validateCampusMedia, prepareImageForUpload },
      { createVoicePlayer, isImageUrl, isVideoUrl, isVoiceUrl, onAudioOnlyVideo, onMediaStall, paintFirstFrame, replaceWithVoicePlayer },
      { saveMediaToPhone, saveResultMessage },
      { prepareVideoForUpload, isVideoFile, watermarkPostVideo },
      { editPostMedia }
    ] = await Promise.all([
      __vitePreload(() => import("./supabase-D6o4bOde.js").then((n) => n.h), true ? __vite__mapDeps([2,3,1]) : void 0),
      __vitePreload(() => import("./media-Bc4h7MV7.js"), true ? __vite__mapDeps([4,5]) : void 0),
      __vitePreload(() => import("./voice-player-Tjf0S92J.js"), true ? [] : void 0),
      __vitePreload(() => import("./media-save-iVrOlR7-.js"), true ? __vite__mapDeps([6,1,2,3]) : void 0),
      __vitePreload(() => import("./video-convert-MXT8gnJH.js"), true ? __vite__mapDeps([7,1]) : void 0),
      __vitePreload(() => import("./post-media-editor-DQphPX8_.js"), true ? __vite__mapDeps([8,7,1]) : void 0)
    ]);
    clearPreloadRetry();
    const $ = (id) => document.getElementById(id);
    const STUDY_MODES = ["normal", "retake", "online"];
    const ROLE_REQUESTS = ["lecturer", "security", "chaplain"];
    const ID_NUMBER_PATTERN = /^[A-Za-z0-9][-./ A-Za-z0-9]{2,31}$/;
    const normalizeIdNumber = (value) => String(value || "").trim().replace(/ +/g, " ").toUpperCase();
    let currentUser = null;
    let selectedPostMediaFiles = [];
    let postMediaPreviewUrls = [];
    let editingPostMediaIndex = -1;
    let mediaEditorRotation = 0;
    let mediaEditorPreviewUrl = "";
    let mediaEditorBusy = false;
    let openReelCommentsPostId = null;
    let livePromotionRows = [];
    const reelLastTapByVideo = /* @__PURE__ */ new WeakMap();
    let currentProfile = null;
    let appLock;
    let pendingAvatarPreviewUrl;
    let profileSyncInProgress = false;
    let offlineMode = false;
    let adsAccountEligible = false;
    let stories = [];
    let activeStoryIndex = 0;
    const storyViewsRecorded = /* @__PURE__ */ new Set();
    let storySwipeStartY = null;
    let storyRefreshTimer;
    let notificationChannel;
    let notificationRefreshTimer;
    window.addEventListener("campus-connect:service-restricted", () => {
      offlineMode = true;
      adsAccountEligible = false;
      void syncFeedAd(false);
      setOfflineBanner(true);
      if (notificationChannel) {
        void supabase2.removeChannel(notificationChannel).catch(() => {
        });
        notificationChannel = null;
      }
      void callWatchListening(false);
    });
    let isLoadingFeed = false;
    let feedReloadPending = false;
    const FEED_PAGE_SIZE = 15;
    const FEED_RESUME_REFRESH_MS = 6e4;
    let lastFeedRefreshAt = 0;
    let feedPageOffset = 0;
    let feedHasMore = false;
    let isLoadingOlderPosts = false;
    let currentFeedData = null;
    let feedVideoObserver;
    let activeFeedVideo;
    let feedMediaWarmObserver;
    let reelsMuted = false;
    const feedMediaWarmUrls = /* @__PURE__ */ new WeakMap();
    let isLoadingStories = false;
    let storiesReloadPending = false;
    let isLoadingNotifications = false;
    let notificationsReloadPending = false;
    let authRequestInProgress = false;
    let pendingPhoneSignup = null;
    let pendingPhoneLogin = null;
    let pendingSignInPhone = null;
    const POST_ICONS = {
      heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2 4.7 13a4.5 4.5 0 0 1 6.4-6.4l.9.9.9-.9A4.5 4.5 0 1 1 19.3 13Z"/></svg>',
      comment: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6a8.4 8.4 0 1 0 4.6 15.4L21 20l-.9-4.4A8.4 8.4 0 0 0 12 3.6Z"/></svg>',
      repost: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m17 3 4 4-4 4"/><path d="M3 11V9a2 2 0 0 1 2-2h16M7 21l-4-4 4-4"/><path d="M21 13v2a2 2 0 0 1-2 2H3"/></svg>',
      share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3 3.5 10.4l7.3 2.8L13.6 21Z"/><path d="M21 3 10.8 13.2"/></svg>',
      bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.6h11v17.2l-5.5-4-5.5 4Z"/></svg>',
      dots: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18.5" cy="12" r="1.7"/></svg>'
    };
    const relinkedMedia = /* @__PURE__ */ new WeakSet();
    async function relinkMedia(element) {
      const source = element.dataset.mediaSource;
      if (!(source == null ? void 0 : source.startsWith("private-media:")) || relinkedMedia.has(element)) return false;
      relinkedMedia.add(element);
      try {
        const fresh = await resolveCampusMediaUrl(supabase2, source);
        if (!fresh) return false;
        element.src = fresh;
        element.load();
        if (element.tagName === "VIDEO") void element.play().catch(() => {
        });
        return true;
      } catch (error) {
        console.warn("Could not refresh this media link:", error);
        return false;
      }
    }
    const watchedFeedVideos = /* @__PURE__ */ new WeakSet();
    let feedVideoWatcher = null;
    const MEDIA_CACHE = "campus-connect-media-v2";
    const clearSavedButton = $("clearSavedMedia");
    if (clearSavedButton) {
      clearSavedButton.addEventListener("click", () => {
        const finish = () => {
          const note22 = $("storageNote");
          if (note22) note22.textContent = translate("Saved media cleared");
          refreshStorageLine();
          setTimeout(refreshStorageLine, 2e3);
        };
        if ("caches" in window) {
          caches.delete(MEDIA_CACHE).then(finish, finish);
        } else {
          finish();
        }
      });
    }
    refreshStorageLine();
    const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
    const SERVICE_QUOTA_MESSAGE = "Campus Connect could not complete that request right now. Saved content on this phone is still available.";
    async function loadProfilesByIds(ids) {
      const uniqueIds = [...new Set(ids.filter(Boolean))];
      const batches = [];
      for (let index = 0; index < uniqueIds.length; index += 100) {
        batches.push(uniqueIds.slice(index, index + 100));
      }
      const runBatch = (columns) => Promise.all(batches.map(
        (batch) => supabase2.from("profiles").select(columns).in("id", batch)
      ));
      const baseColumns = "id, username, full_name, avatar_url";
      let results = await runBatch(baseColumns + roleColumn());
      let failedResult = results.find((result) => result.error);
      if (failedResult && noteMissingRoleColumn(failedResult.error)) {
        results = await runBatch(baseColumns);
        failedResult = results.find((result) => result.error);
      }
      if (failedResult) throw failedResult.error;
      return results.flatMap((result) => result.data || []).map((profile) => ({ ...profile, full_name: memberDisplayName(profile) }));
    }
    const RECOVERY_KEY = "campus-connect:password-recovery";
    const RECOVERY_WINDOW_MS = 30 * 60 * 1e3;
    async function keepPhoneOnProfile(userId, phone) {
      const digits = canonicalPhone(phone);
      try {
        const { error } = await supabase2.from("profiles").update({ contact_phone: storedPhone(phone), share_phone: false }).eq("id", userId);
        if (error) throw error;
      } catch (error) {
        if (!isMissingSchemaObject(error)) {
          console.error("Could not keep this phone number on the profile:", error);
        }
      }
      try {
        const { error } = await supabase2.auth.updateUser({ data: { phone: digits } });
        if (error) throw error;
      } catch (error) {
        console.error("Could not keep this phone number on the account:", error);
      }
    }
    $("agreeContinueButton").addEventListener("click", () => {
      try {
        localStorage.setItem("campus-connect-phone-welcome-accepted", "yes");
      } catch (e) {
      }
      $("authWelcomeStage").hidden = true;
      $("phoneEntryStage").hidden = false;
      $("phoneStartNumber").focus();
    });
    $("phoneStartBack").addEventListener("click", () => {
      $("phoneEntryStage").hidden = true;
      $("authWelcomeStage").hidden = false;
    });
    $("authEntryLogin").addEventListener("click", () => {
      $("loginMethod").value = "email-password";
      updateLoginMethod();
      revealAuth("login");
    });
    $("authEntryRegister").addEventListener("click", () => revealAuth("register"));
    $("authCloseButton").addEventListener("click", showAuthEntry);
    $("phoneStartForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const phone = formatPhoneNumber($("phoneStartCountryCode"), $("phoneStartNumber"));
      if (!phone) {
        setStatus("phoneStartStatus", "Enter a valid country calling code and phone number.", "error");
        $("phoneStartNumber").focus();
        return;
      }
      $("loginMethod").value = "phone";
      updateLoginMethod();
      $("loginPhoneCountryCode").value = $("phoneStartCountryCode").value.trim();
      $("loginPhoneNumber").value = $("phoneStartNumber").value.replace(/\D/g, "");
      revealAuth("login");
      $("loginForm").requestSubmit();
    });
    let universityOptionsLoaded = false;
    let curatedUniversityEntries = [];
    async function fillUniversityOptions() {
      if (universityOptionsLoaded) return;
      try {
        const { curatedUniversities } = await __vitePreload(async () => {
          const { curatedUniversities: curatedUniversities2 } = await import("./university-portals-CuARW_aV.js");
          return { curatedUniversities: curatedUniversities2 };
        }, true ? [] : void 0);
        const list = $("universityOptions");
        curatedUniversityEntries = curatedUniversities();
        list.replaceChildren();
        for (const entry of curatedUniversities()) {
          const option = document.createElement("option");
          option.value = entry.name;
          list.appendChild(option);
        }
        universityOptionsLoaded = true;
      } catch (error) {
        console.warn("University suggestions could not load:", error);
      }
    }
    let companyOptionsLoaded = false;
    async function fillCompanyOptions() {
      const list = $("companyOptions");
      if (!list || !currentUser || companyOptionsLoaded) return;
      const rows = await loadCompanyDirectory(supabase2);
      if (!rows) return;
      list.replaceChildren();
      for (const company of rows) {
        const option = document.createElement("option");
        option.value = company.name;
        list.appendChild(option);
      }
      companyOptionsLoaded = true;
    }
    $("showLoginButton").addEventListener("click", showLogin);
    $("showRegisterButton").addEventListener("click", showRegister);
    $("loginMethod").addEventListener("change", () => {
      $("phoneLoginLinkHelp").classList.add("hidden");
      $("phoneSmsHelp").classList.add("hidden");
      updateLoginMethod();
    });
    $("phoneLoginUseEmail").addEventListener("click", switchPhoneLoginToEmail);
    $("phoneSmsUseEmail").addEventListener("click", switchPhoneLoginToEmail);
    $("registerMethod").addEventListener("change", updateRegistrationMethod);
    $("registerRole").addEventListener("change", updateSignupRoleFields);
    $("registerNumber").addEventListener("change", guessUniversityFromNumber);
    updateSignupRoleFields();
    $("loginPhoneCountryCode").addEventListener("change", (event) => {
      $("registerPhoneCountryCode").value = event.currentTarget.value;
    });
    $("registerPhoneCountryCode").addEventListener("change", (event) => {
      $("loginPhoneCountryCode").value = event.currentTarget.value;
    });
    document.addEventListener("campus-connect:language-change", updateLoginMethod);
    document.addEventListener("campus-connect:language-change", updateSignupRoleFields);
    updateLoginMethod();
    updateRegistrationMethod();
    document.querySelectorAll(".bottom-nav a").forEach((link) => {
      const destination = link.dataset.destination;
      if (destination === "reels" && window.location.hash === "#reels" || destination === "updates" && window.location.hash === "#stories" || destination === "profile" && window.location.hash === "#profile" || destination === "updates" && !window.location.hash) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
    syncReelsMode();
    window.addEventListener("hashchange", syncReelsMode);
    $("storyViewer").addEventListener("toggle", syncReelsMode);
    $("adPrivacyOptionsButton").addEventListener("click", async () => {
      const status = $("adPrivacyOptionsStatus");
      status.textContent = "";
      const opened = await showAdPrivacyOptions();
      if (!opened) status.textContent = "Advertising privacy choices are not available on this device right now.";
    });
    $("reelsBackButton").addEventListener("click", () => {
      window.location.hash = "stories";
    });
    $("reelsCreateButton").addEventListener("click", () => {
      window.location.hash = "stories";
      window.setTimeout(() => {
        const composer = document.querySelector(".post-composer");
        composer.open = true;
        composer.scrollIntoView({ behavior: "smooth", block: "start" });
        $("postText").focus({ preventScroll: true });
      }, 80);
    });
    initializeTheme(renderThemeButton);
    document.addEventListener("campus-connect:language-change", renderThemeButton);
    document.querySelectorAll("#youAppearanceSheet [data-theme-mode]").forEach((button2) => {
      button2.addEventListener("click", () => setThemePreference(button2.dataset.themeMode));
    });
    const YOU_SETUP_KEY = "campus-connect-you-setup-dismissed";
    const YOU_ROWS = {
      account: { fields: "account", focus: "profileName" },
      privacy: { fields: "privacy", focus: "profileContactEmail" },
      edit: { fields: "all", focus: "profileName" },
      status: { fields: "account", focus: "profileBio" },
      username: { fields: "account", focus: "profileUsername" },
      university: { fields: "account", focus: "profileUniversity" },
      company: { fields: "account", focus: "profileCompany" },
      course: { fields: "account", focus: "profileCourse" },
      registration: { fields: "account", focus: "profileRegistration" },
      avatar: { pickAvatar: true }
    };
    const YOU_SETUP_ITEMS = [
      { key: "username", label: "Choose a username", done: () => Boolean(currentProfile == null ? void 0 : currentProfile.username) },
      { key: "avatar", label: "Add a profile picture", done: () => Boolean(((currentProfile == null ? void 0 : currentProfile.avatar_url) || "").trim()) },
      // A company account names an employer, not a campus, so the checklist
      // asks for whichever of the two belongs to this kind of account.
      { key: "university", label: "Add your university", show: () => accountKind() !== "company" && !isCommunityRole(accountKind()), done: () => Boolean(((currentProfile == null ? void 0 : currentProfile.university) || "").trim()) },
      { key: "company", label: "Add your company", show: () => accountKind() === "company", done: () => Boolean(myCompany()) },
      { key: "course", label: "Add your course", done: () => Boolean(((currentProfile == null ? void 0 : currentProfile.course) || "").trim()) },
      { key: "status", label: "Share a thought", done: () => Boolean(((currentProfile == null ? void 0 : currentProfile.bio) || "").trim()) },
      // A disabled field means the registrations table is not there yet, or
      // the account is outside the university and has no number to add.
      { key: "registration", label: "Add your registration number", show: () => !hasNoCampusRole(accountKind()), done: () => Boolean(myRegistrationNumber) || $("profileRegistration").disabled }
    ];
    let youSetupFirstKey = "";
    async function showInviteSheet() {
      const handle = (currentProfile == null ? void 0 : currentProfile.username) || "";
      const url = handle ? buildInviteUrl(handle) : "";
      $("myInviteLink").value = url;
      await populateYouInvite(url);
      $("youInviteSheet").classList.remove("hidden");
      $("youAppearanceSheet").classList.add("hidden");
    }
    let invitedInviteUrl = "";
    async function populateYouInvite(url) {
      const qr = $("youInviteQr");
      if (!url) {
        qr.replaceChildren();
        invitedInviteUrl = "";
        return;
      }
      if (invitedInviteUrl === url) return;
      invitedInviteUrl = url;
      await renderInviteQr(qr, url);
    }
    document.querySelectorAll("[data-you-target]").forEach((button2) => {
      button2.addEventListener("click", () => openYouPanel(button2.dataset.youTarget));
    });
    $("youQrButton").addEventListener("click", () => openYouPanel("invite"));
    $("youEditButton").addEventListener("click", () => openYouEditor("edit"));
    $("youStatusButton").addEventListener("click", () => openYouEditor("status"));
    $("youAvatarButton").addEventListener("click", () => openYouEditor("avatar"));
    $("youSetupAction").addEventListener("click", () => openYouEditor(youSetupFirstKey));
    $("youSetupClose").addEventListener("click", async () => {
      try {
        localStorage.setItem(YOU_SETUP_KEY, (currentUser == null ? void 0 : currentUser.id) || "");
      } catch (error) {
        console.warn("Could not save the profile checklist preference:", error);
      }
      $("youSetupCard").classList.add("hidden");
    });
    $("youNameRow").addEventListener("click", () => {
      const collapsed = $("youDetails").classList.toggle("hidden");
      $("youNameRow").setAttribute("aria-expanded", String(!collapsed));
    });
    $("shareMyInviteButton").addEventListener("click", async () => {
      const handle = (currentProfile == null ? void 0 : currentProfile.username) || "";
      if (!handle) {
        setStatus("profileStatus", translate("Choose a username first so people can find you."), "error");
        return;
      }
      try {
        await shareMyInvite(handle);
      } catch (error) {
        if ((error == null ? void 0 : error.name) !== "AbortError") console.error("Could not share your invite link:", error);
      }
    });
    document.addEventListener("campus-connect:language-change", () => {
      renderYouTab();
      renderThemeValue();
    });
    let chatUnreadCount = 0;
    let groupUnreadCount = 0;
    async function loadChatUnreadCount() {
      if (!currentUser) return;
      if (offlineMode || isServiceRestrictedMode()) {
        renderChatUnread();
        return;
      }
      const { count, error } = await supabase2.from("messages").select("id", { count: "exact", head: true }).eq("receiver_id", currentUser.id).eq("is_read", false);
      chatUnreadCount = error ? 0 : count || 0;
      try {
        const groups = await loadGroups(supabase2);
        groupUnreadCount = groups.reduce((sum, group) => sum + (group.unread_count || 0), 0);
      } catch (e) {
        groupUnreadCount = 0;
      }
      renderChatUnread();
    }
    let usernameCheckTimer;
    $("profileUsername").addEventListener("input", checkUsernameAvailability);
    $("copyMyInviteLink").addEventListener("click", () => {
      copyLink(buildInviteUrl(currentProfile == null ? void 0 : currentProfile.username));
    });
    let myRegistrationNumber = "";
    let adminMember = null;
    let adminRequestsLoaded = false;
    let programmeCatalogue = [];
    async function loadProgrammeCatalogue() {
      if (programmeCatalogue.length) {
        syncClassLevelFromProfile();
        return;
      }
      if (offlineMode || isServiceRestrictedMode()) return;
      const { data, error } = await supabase2.from("programmes").select("id, school, name, level, max_year").order("school", { ascending: true }).order("name", { ascending: true }).limit(300);
      if (error || !(data == null ? void 0 : data.length)) return;
      programmeCatalogue = data;
      $("class-level-fields").hidden = false;
      renderProgrammeOptions();
      syncClassLevelFromProfile();
    }
    $("profileProgramme").addEventListener("change", () => {
      populateClassYearOptions();
      const programme = profileProgrammeById($("profileProgramme").value);
      if (programme) $("profileCourse").value = programme.name;
      updateClassLevelPreview();
    });
    $("profileStudyYear").addEventListener("change", updateClassLevelPreview);
    $("profileSemester").addEventListener("change", updateClassLevelPreview);
    async function saveUniversity(name) {
      try {
        const { error } = await supabase2.from("profiles").update({ university: name }).eq("id", currentUser.id);
        if (error) throw error;
        currentProfile = { ...currentProfile, university: name };
        return { ok: true };
      } catch (error) {
        if (!isMissingSchemaObject(error)) {
          return { ok: false, message: (error == null ? void 0 : error.message) || "Unknown error" };
        }
        try {
          const { error: metaError } = await supabase2.auth.updateUser({ data: { university: name } });
          if (metaError) throw metaError;
          currentUser = { ...currentUser, user_metadata: { ...currentUser.user_metadata, university: name } };
          return { ok: true };
        } catch (metaError) {
          return { ok: false, message: (metaError == null ? void 0 : metaError.message) || "Unknown error" };
        }
      }
    }
    async function loadRegistrationNumber() {
      var _a, _b, _c, _d;
      const input = $("profileRegistration");
      const hint = $("registrationHint");
      myRegistrationNumber = "";
      input.disabled = false;
      input.value = "";
      if (hasNoCampusRole(accountKind())) {
        input.disabled = true;
        hint.textContent = translate("Units and timetables belong to students and staff, so an account outside the university has no registration number.");
        return;
      }
      if (offlineMode || isServiceRestrictedMode()) {
        const localNumber = normalizeIdNumber((_a = currentUser == null ? void 0 : currentUser.user_metadata) == null ? void 0 : _a.registration_number) || normalizeIdNumber((_b = currentUser == null ? void 0 : currentUser.user_metadata) == null ? void 0 : _b.staff_id_number) || normalizeIdNumber(currentProfile == null ? void 0 : currentProfile.registration_number);
        if (localNumber) showSavedRegistrationNumber(localNumber);
        else {
          input.disabled = true;
          hint.textContent = translate("Your registration details will be checked when the connection is available.");
        }
        return;
      }
      hint.textContent = translate("Only you and an app admin can read this. It lets a found ID be matched back to you, and nobody can browse a list of these numbers.");
      const onAccount = normalizeIdNumber((_c = currentUser == null ? void 0 : currentUser.user_metadata) == null ? void 0 : _c.registration_number) || normalizeIdNumber((_d = currentUser == null ? void 0 : currentUser.user_metadata) == null ? void 0 : _d.staff_id_number) || normalizeIdNumber(currentProfile == null ? void 0 : currentProfile.registration_number);
      try {
        const { data, error } = await supabase2.from("student_registrations").select("registration_number").eq("user_id", currentUser.id).maybeSingle();
        if (error) throw error;
        if (!data) {
          if (onAccount) {
            showSavedRegistrationNumber(onAccount);
            askSchoolOnly();
          } else void askForRegistrationNumber();
          return;
        }
        myRegistrationNumber = data.registration_number;
        input.value = myRegistrationNumber;
        input.disabled = true;
        hint.textContent = translate("Your registration number is saved. Only you and an app admin can see it - ask an admin if it needs correcting.");
        askSchoolOnly();
      } catch (error) {
        console.error("Could not read your registration number:", error);
        if (onAccount) {
          showSavedRegistrationNumber(onAccount);
          askSchoolOnly();
          return;
        }
        input.disabled = true;
        hint.textContent = isMissingSchemaObject(error) ? translate("Registration numbers are not available yet: run the roles migration in Supabase.") : translate("Could not read your registration number.");
        if (isMissingSchemaObject(error)) void askForRegistrationNumber();
      }
    }
    async function saveRegistrationNumber(number) {
      try {
        const { error } = await supabase2.from("student_registrations").upsert({ user_id: currentUser.id, registration_number: number }, { onConflict: "user_id" });
        if (error) throw error;
        return { ok: true, message: translate("Your registration number is saved. Only you and an app admin can see it.") };
      } catch (error) {
        console.error("Could not save your registration number:", error);
        if (error.code === "23505") {
          return { ok: false, message: translate("That registration number already belongs to another account. Check it, or ask an app admin.") };
        }
        if (isMissingSchemaObject(error)) {
          return { ok: false, message: translate("Registration numbers are not available yet: run the roles migration in Supabase.") };
        }
        return { ok: false, message: translate("Could not save your registration number: ") + error.message };
      }
    }
    async function loadAdminRequests() {
      const list = $("pendingMemberList");
      try {
        const { data, error } = await supabase2.from("profiles").select("id, username, full_name, course, university, role, requested_role, verification_status, created_at").eq("verification_status", "pending").order("created_at", { ascending: true }).limit(50);
        if (error) throw error;
        adminRequestsLoaded = true;
        renderAdminRequests(data || []);
      } catch (error) {
        console.error("Could not load role requests:", error);
        list.replaceChildren(note2(isMissingRoleColumns(error) ? translate("Run the roles migration in Supabase first.") : describeAdminError(error)));
      }
    }
    async function runAdminAction(row, operation, successMessage) {
      for (const button2 of row.querySelectorAll("button")) button2.disabled = true;
      try {
        const { error } = await operation();
        if (error) throw error;
        setStatus("adminStatus", successMessage, "success");
        await loadAdminRequests();
      } catch (error) {
        console.error("Admin action failed:", error);
        setStatus("adminStatus", describeAdminError(error), "error");
        for (const button2 of row.querySelectorAll("button")) button2.disabled = false;
      }
    }
    async function showAdminMember(handle) {
      const box = $("adminMemberResult");
      box.hidden = true;
      for (const columns of [
        "id, username, full_name, role, requested_role, verification_status, study_mode",
        "id, username, full_name, role, requested_role, verification_status"
      ]) {
        const { data, error } = await supabase2.from("profiles").select(columns).eq("username", handle).maybeSingle();
        if (!error) {
          if (!data) {
            setStatus("adminStatus", translate("No member has that username."), "error");
            return;
          }
          setStatus("adminStatus", "");
          renderAdminMember(data);
          return;
        }
        if (columns.includes("study_mode")) continue;
        setStatus("adminStatus", describeAdminError(error), "error");
        return;
      }
    }
    $("adminLookupButton").addEventListener("click", () => {
      const handle = normalizeUsername($("adminMemberUsername").value);
      if (!isValidUsername(handle)) {
        setStatus("adminStatus", translate("Enter a username to look up."), "error");
        return;
      }
      void showAdminMember(handle);
    });
    $("adminMemberUsername").addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        $("adminLookupButton").click();
      }
    });
    async function loadProfile() {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y;
      const profileCacheKey = snapshotKey(currentUser.id, "profile");
      let cachedProfile = null;
      try {
        cachedProfile = await readSnapshot(profileCacheKey);
      } catch (cacheError) {
        console.warn("Could not read the saved profile:", cacheError);
      }
      let data = null;
      let error = null;
      if (offlineMode || isServiceRestrictedMode()) {
        currentProfile = cachedProfile || {
          id: currentUser.id,
          full_name: ((_a = currentUser.user_metadata) == null ? void 0 : _a.full_name) || ((_b = currentUser.email) == null ? void 0 : _b.split("@")[0]) || "Member",
          username: ((_c = currentUser.user_metadata) == null ? void 0 : _c.username) || "",
          course: ((_d = currentUser.user_metadata) == null ? void 0 : _d.course) || "",
          university: ((_e = currentUser.user_metadata) == null ? void 0 : _e.university) || "",
          company: ((_f = currentUser.user_metadata) == null ? void 0 : _f.company) || ""
        };
      } else {
        ({ data, error } = await supabase2.from("profiles").select("*").eq("id", currentUser.id).maybeSingle());
      }
      if (error && isServiceRestrictedError(error)) {
        currentProfile = cachedProfile || {
          id: currentUser.id,
          full_name: ((_g = currentUser.user_metadata) == null ? void 0 : _g.full_name) || ((_h = currentUser.email) == null ? void 0 : _h.split("@")[0]) || "Member",
          username: ((_i = currentUser.user_metadata) == null ? void 0 : _i.username) || "",
          course: ((_j = currentUser.user_metadata) == null ? void 0 : _j.course) || "",
          university: ((_k = currentUser.user_metadata) == null ? void 0 : _k.university) || "",
          company: ((_l = currentUser.user_metadata) == null ? void 0 : _l.company) || ""
        };
      } else if (error) {
        throw error;
      }
      if (!error && !data && !offlineMode && !isServiceRestrictedMode()) {
        const requestedUsername = (_m = currentUser.user_metadata) == null ? void 0 : _m.username;
        const usernameBase = typeof requestedUsername === "string" && /^[a-z0-9_]{3,30}$/.test(requestedUsername) ? requestedUsername : (((_n = currentUser.email) == null ? void 0 : _n.split("@")[0]) || "student").replace(/[^A-Za-z0-9_]/g, "").slice(0, 20) || "student";
        let profileUsername = usernameBase === requestedUsername ? requestedUsername : "".concat(usernameBase, "_").concat(currentUser.id.slice(0, 6));
        const signupRole = (_o = currentUser.user_metadata) == null ? void 0 : _o.requested_role;
        const signupGender = ["male", "female", "other"].includes((_p = currentUser.user_metadata) == null ? void 0 : _p.gender) ? currentUser.user_metadata.gender : "";
        const profileValues = {
          id: currentUser.id,
          full_name: ((_q = currentUser.user_metadata) == null ? void 0 : _q.full_name) || "Member",
          course: ((_r = currentUser.user_metadata) == null ? void 0 : _r.course) || "",
          university: String(((_s = currentUser.user_metadata) == null ? void 0 : _s.university) || "").slice(0, 100),
          company: String(((_t = currentUser.user_metadata) == null ? void 0 : _t.company) || "").slice(0, 120),
          company_role: ["director", "staff"].includes((_u = currentUser.user_metadata) == null ? void 0 : _u.company_role) ? currentUser.user_metadata.company_role : "",
          gender: signupGender,
          study_mode: STUDY_MODES.includes((_v = currentUser.user_metadata) == null ? void 0 : _v.study_mode) ? currentUser.user_metadata.study_mode : "normal",
          requested_role: signupRole === "lecturer" || signupRole === "security" ? signupRole : ""
        };
        for (let attempt = 0; attempt < 7; attempt += 1) {
          const { data: newProfile, error: insertError } = await supabase2.from("profiles").insert({ ...profileValues, username: profileUsername }).select().single();
          if (!insertError) {
            currentProfile = newProfile;
            break;
          }
          if (isMissingSchemaObject(insertError)) {
            if (profileValues.requested_role !== void 0) {
              delete profileValues.requested_role;
              continue;
            }
            if (profileValues.gender !== void 0) {
              delete profileValues.gender;
              continue;
            }
            if (profileValues.study_mode !== void 0) {
              delete profileValues.study_mode;
              continue;
            }
            if (profileValues.university !== void 0) {
              delete profileValues.university;
              continue;
            }
            if (profileValues.company_role !== void 0) {
              delete profileValues.company_role;
              continue;
            }
            if (profileValues.company !== void 0) {
              delete profileValues.company;
              continue;
            }
          }
          const usernameConflict = insertError.code === "23505" || ((_w = insertError.message) == null ? void 0 : _w.toLowerCase().includes("profiles_username_key"));
          if (!usernameConflict || attempt === 4) {
            if (usernameConflict) {
              throw new Error("Your account is signed in, but a unique username could not be created. Sign out and contact the app owner.");
            }
            throw insertError;
          }
          profileUsername = "".concat(usernameBase.slice(0, 20), "_").concat(currentUser.id.slice(0, 6)).concat(attempt ? "_".concat(attempt) : "");
        }
      } else if (!error && data) {
        currentProfile = data;
      }
      const pending = await loadPendingProfile(currentUser.id);
      if (pending) {
        Object.assign(currentProfile, pending.profile);
        if (pendingAvatarPreviewUrl) URL.revokeObjectURL(pendingAvatarPreviewUrl);
        pendingAvatarPreviewUrl = pending.avatarFile ? URL.createObjectURL(pending.avatarFile) : null;
        if (pendingAvatarPreviewUrl) currentProfile.avatar_url = pendingAvatarPreviewUrl;
      } else if (pendingAvatarPreviewUrl) {
        URL.revokeObjectURL(pendingAvatarPreviewUrl);
        pendingAvatarPreviewUrl = null;
      }
      renderProfileDetails();
      $("profileName").value = currentProfile.full_name || "";
      $("profileBio").value = currentProfile.bio || "";
      $("profileCourse").value = currentProfile.course || "";
      $("profileStudyMode").value = STUDY_MODES.includes(currentProfile.study_mode) ? currentProfile.study_mode : "normal";
      syncClassLevelFromProfile();
      $("profileUniversity").value = currentProfile.university || "";
      $("profileCompany").value = currentProfile.company || String(((_x = currentUser.user_metadata) == null ? void 0 : _x.company) || "").slice(0, 120);
      $("profileCompanyRole").value = currentProfile.company_role || (["director", "staff"].includes((_y = currentUser.user_metadata) == null ? void 0 : _y.company_role) ? currentUser.user_metadata.company_role : "");
      renderCampusZone();
      void fillCompanyOptions();
      $("profileContactEmail").value = currentProfile.contact_email || currentUser.email || "";
      $("profileContactPhone").value = currentProfile.contact_phone || currentUser.phone || "";
      const verifiedEmail = String(currentUser.email || "").trim();
      const verifiedPhone = String(currentUser.phone || "").trim();
      $("signInEmailState").textContent = verifiedEmail ? "Email sign-in: " + verifiedEmail : "No email sign-in is linked yet.";
      $("signInPhoneState").textContent = verifiedPhone ? "Verified phone sign-in: " + verifiedPhone : "No phone sign-in is linked yet.";
      $("addSignInEmailFields").hidden = Boolean(verifiedEmail);
      $("addSignInPhoneFields").hidden = Boolean(verifiedPhone);
      $("changeSignInPhoneButton").hidden = !verifiedPhone;
      $("shareProfileEmail").checked = currentProfile.share_email === true;
      $("shareProfilePhone").checked = currentProfile.share_phone === true;
      $("discoverProfile").checked = currentProfile.is_discoverable === true;
      $("allowFollowerStatuses").checked = currentProfile.allow_follower_statuses === true;
      updateStatusAudienceNote();
      renderUsernameAndInvite();
      renderMembership();
      void loadRegistrationNumber().then(renderYouSetup);
      const avatarPreview = $("profileAvatarPreview");
      if (pendingAvatarPreviewUrl) {
        avatarPreview.src = pendingAvatarPreviewUrl;
        avatarPreview.hidden = false;
      } else if (currentProfile.avatar_url) {
        avatarPreview.src = currentProfile.avatar_url;
        avatarPreview.hidden = false;
      } else {
        avatarPreview.removeAttribute("src");
        avatarPreview.hidden = true;
      }
      if (currentProfile == null ? void 0 : currentProfile.id) void saveSnapshot(profileCacheKey, currentProfile);
    }
    async function syncOfflineProfile() {
      if (!currentUser || !navigator.onLine || profileSyncInProgress) return;
      profileSyncInProgress = true;
      try {
        const profile = await syncPendingProfile(
          supabase2,
          currentUser.id,
          (file, onProgress) => uploadMedia(file, onProgress),
          (sent, total) => setStatus("profileStatus", "Syncing profile picture: ".concat(Math.round(sent / total * 100), "%"))
        );
        if (!profile) return;
        currentProfile = profile;
        await loadProfile();
        setStatus("profileStatus", "Your saved profile changes are synced.", "success");
      } catch (error) {
        console.error("Could not sync the saved offline profile:", error);
        setStatus("profileStatus", "Your profile changes remain saved on this device. Sync failed: " + error.message, "error");
      } finally {
        profileSyncInProgress = false;
      }
    }
    window.addEventListener("online", () => void syncOfflineProfile());
    window.addEventListener("online", reconnectAfterOffline);
    window.addEventListener("campus-connect:service-restored", reconnectAfterOffline);
    window.addEventListener("offline", () => {
      if (!currentUser) return;
      offlineMode = true;
      setOfflineBanner(true);
    });
    async function splitByZone(rows) {
      const campus = myCampus();
      const company = myCompany();
      if (campusScope() !== "campus" || !campus && !company) {
        return { company: [], campus: rows, other: [] };
      }
      let rest = rows;
      let fromCompany = [];
      if (company) {
        const roster2 = await loadCompanyRoster(supabase2);
        if (roster2) {
          const split = partitionByCompany(rest, roster2, company);
          fromCompany = split.own;
          rest = split.other;
        }
      }
      if (!campus) return { company: fromCompany, campus: rest, other: [] };
      const splitCampus = partitionByCampus(rest, await loadCampusRoster(supabase2), campus);
      return { company: fromCompany, campus: splitCampus.own, other: splitCampus.other };
    }
    $("campusScopeButton").addEventListener("click", () => {
      if (!myCampus() && !myCompany()) {
        window.location.hash = "profile";
        window.setTimeout(() => {
          var _a;
          return (_a = $("profileUniversity")) == null ? void 0 : _a.focus();
        }, 250);
        return;
      }
      setCampusScope(campusScope() === "campus" ? "all" : "campus");
      renderCampusZone();
      void loadFeed();
      void loadStories();
    });
    const bulletinCacheKey = snapshotKey("shared", "bulletin");
    async function buildBulletinMedia(source) {
      const url = await resolveCampusMediaUrl(supabase2, source);
      if (!url) return null;
      const holder = document.createElement("div");
      holder.className = "bulletin-media-frame";
      const isVideo = isVideoUrl(url) || isVideoUrl(source);
      const media = document.createElement(isVideo ? "video" : "img");
      media.dataset.mediaSource = source;
      media.src = url;
      if (isVideo) {
        media.controls = true;
        media.playsInline = true;
        media.preload = "metadata";
        holder.className += " post-video-wrap";
      } else {
        media.alt = translate("Announcement photo");
        media.loading = "lazy";
        media.decoding = "async";
      }
      holder.appendChild(media);
      hydratePostMedia(holder);
      return holder;
    }
    async function refreshBulletin() {
      if (isServiceRestrictedMode()) return;
      await renderBulletin({
        container: $("bulletinBody"),
        lookupAuthors: loadProfilesByIds,
        onStatus: (message, kind) => setStatus("bulletinStatus", message, kind),
        buildMedia: buildBulletinMedia,
        cache: {
          read: () => readSnapshot(bulletinCacheKey),
          save: (value) => saveSnapshot(bulletinCacheKey, value)
        }
      });
    }
    void refreshBulletin();
    $("bulletinPublish").addEventListener("click", async () => {
      if (!currentUser) {
        setStatus("bulletinStatus", translate("Sign in to write an announcement."), "error");
        return;
      }
      const file = $("bulletinMedia").files[0];
      const button2 = $("bulletinPublish");
      button2.disabled = true;
      try {
        let mediaUrl = "";
        if (file) {
          try {
            await validateMediaFile(file);
          } catch (error) {
            setStatus("bulletinStatus", translate(error.message), "error");
            return;
          }
          if (!confirmContentWarning($("bulletinBodyInput").value, file)) return;
          mediaUrl = await uploadMedia(file, (sent, total) => {
            setStatus("bulletinStatus", "".concat(translate("Uploading media:"), " ").concat(Math.round(sent / total * 100), "%"));
          }, "campus-private-media", "bulletinStatus");
        }
        const result = await publishBulletin({
          authorId: currentUser.id,
          section: $("bulletinSection").value,
          title: $("bulletinTitle").value,
          body: $("bulletinBodyInput").value,
          linkUrl: $("bulletinLink").value,
          mediaUrl
        });
        setStatus("bulletinStatus", result.message, result.ok ? "success" : "error");
        if (!result.ok) return;
        $("bulletinTitle").value = "";
        $("bulletinBodyInput").value = "";
        $("bulletinLink").value = "";
        $("bulletinMedia").value = "";
        void refreshBulletin();
      } catch (error) {
        setStatus("bulletinStatus", translate("Could not publish it: ") + ((error == null ? void 0 : error.message) || ""), "error");
      } finally {
        button2.disabled = false;
      }
    });
    async function refreshPromotions() {
      const box = $("promotedList");
      box.textContent = "";
      box.hidden = true;
      livePromotionRows = [];
      if (!currentUser || accountKind() === "member") {
        renderReelPromotions([]);
        return;
      }
      let rows = [];
      try {
        rows = await loadLivePromotions(myCampus());
      } catch (error) {
        console.warn("Paid placements are unavailable:", error);
        renderReelPromotions([]);
        return;
      }
      livePromotionRows = rows;
      for (const row of rows) {
        const card = document.createElement("article");
        card.className = "promoted-card";
        card.innerHTML = promotedCardHTML(row);
        box.appendChild(card);
      }
      box.hidden = rows.length === 0;
      renderReelPromotions(rows);
    }
    async function refreshPromotionLedger() {
      const { rows, error } = await loadPromotionLedger();
      renderPromotionLedger(rows, Boolean(error) && isPromotionsMissing());
    }
    $("promotionSaveButton").addEventListener("click", async () => {
      if (!currentUser) return;
      const days = Math.min(365, Math.max(1, Math.round(Number($("promotionDays").value) || 7)));
      const starts = /* @__PURE__ */ new Date();
      const button2 = $("promotionSaveButton");
      button2.disabled = true;
      try {
        let imageUrl = "";
        const picture = $("promotionPicture").files[0];
        if (picture) {
          try {
            await validateMediaFile(picture);
            imageUrl = await uploadMedia(picture, () => {
            }, "campus-media", "adminStatus");
          } catch (uploadError) {
            setStatus(
              "adminStatus",
              "".concat(translate("The picture could not be uploaded, so the card is saved without it:"), " ").concat(uploadError.message),
              "error"
            );
          }
        }
        await savePromotion({
          business: $("promotionBusiness").value,
          headline: $("promotionHeadline").value,
          body: $("promotionBody").value,
          contact: $("promotionContact").value,
          link: $("promotionLink").value,
          schoolKey: $("promotionSchool").value,
          priceNote: $("promotionPrice").value,
          imageUrl,
          startsAt: starts.toISOString(),
          endsAt: new Date(starts.getTime() + days * 864e5).toISOString(),
          createdBy: currentUser.id
        });
        setStatus("adminStatus", translate("That placement is on the feed."), "success");
        for (const field of [
          "promotionBusiness",
          "promotionHeadline",
          "promotionBody",
          "promotionContact",
          "promotionLink",
          "promotionPrice",
          "promotionPicture"
        ]) {
          $(field).value = "";
        }
        void refreshPromotionLedger();
        void refreshPromotions();
      } catch (error) {
        setStatus("adminStatus", "".concat(translate("Could not save that placement:"), " ").concat(error.message), "error");
      } finally {
        button2.disabled = false;
      }
    });
    $("promotionList").addEventListener("click", async (event) => {
      var _a, _b;
      const id = (_b = (_a = event.target) == null ? void 0 : _a.dataset) == null ? void 0 : _b.retirePromotion;
      if (!id) return;
      event.target.disabled = true;
      try {
        await retirePromotion(id);
        setStatus("adminStatus", translate("That placement is off the feed."), "success");
      } catch (error) {
        setStatus("adminStatus", "".concat(translate("Could not take it off:"), " ").concat(error.message), "error");
      }
      void refreshPromotionLedger();
      void refreshPromotions();
    });
    async function loadFeed() {
      if (isLoadingFeed) {
        feedReloadPending = true;
        return;
      }
      isLoadingFeed = true;
      stopFeedVideoPlayback();
      $("refreshFeedButton").disabled = true;
      const cacheKey = snapshotKey(currentUser.id, "feed");
      let saved = null;
      try {
        saved = await readSnapshot(cacheKey);
        if (saved) {
          currentFeedData = saved;
          feedPageOffset = Array.isArray(saved.posts) ? saved.posts.length : 0;
          feedHasMore = saved.hasMorePosts !== false;
          renderFeed(saved);
          setStatus("feedStatus", navigator.onLine ? translate("Updating posts…") : translate("Offline. Showing your last saved posts."));
        } else {
          currentFeedData = null;
          feedPageOffset = 0;
          feedHasMore = false;
          setStatus("feedStatus", translate("Loading posts…"));
        }
      } catch (cacheError) {
        console.warn("Could not read the saved feed:", cacheError);
        setStatus("feedStatus", translate("Loading posts…"));
      }
      if (offlineMode || isServiceRestrictedMode()) {
        setStatus("feedStatus", saved ? translate("Offline. Showing your last saved posts.") : translate("Posts saved on this phone will appear here when available."));
        isLoadingFeed = false;
        $("refreshFeedButton").disabled = false;
        updateLoadOlderPostsButton();
        return;
      }
      if (!offlineMode && !isServiceRestrictedMode()) void refreshPromotions();
      try {
        const payload = await fetchFeedData(0);
        lastFeedRefreshAt = Date.now();
        currentFeedData = payload;
        feedPageOffset = payload.posts.length;
        feedHasMore = payload.hasMorePosts;
        void saveSnapshot(cacheKey, payload);
        renderFeed(payload);
      } catch (error) {
        if (saved) {
          setStatus("feedStatus", translate("Offline. Showing your last saved posts."), "");
        } else {
          console.error("Could not load the feed:", error);
          setStatus(
            "feedStatus",
            "Could not load the feed: " + error.message + (String(error.message).includes("get_post_reaction_summary") ? " Apply the latest database/RUN_ALL.sql in Supabase." : ""),
            "error"
          );
        }
      } finally {
        renderCampusZone();
        isLoadingFeed = false;
        $("refreshFeedButton").disabled = false;
        updateLoadOlderPostsButton();
        if (feedReloadPending && currentUser) {
          feedReloadPending = false;
          void loadFeed();
        }
      }
    }
    async function fetchFeedData(offset = 0) {
      let { data: postRows, error } = await supabase2.from("posts").select("id, user_id, caption, image_url, media_items, created_at, audience").order("created_at", { ascending: false }).range(offset, offset + FEED_PAGE_SIZE - 1);
      if (error && /media_items/i.test(error.message || "")) {
        ({ data: postRows, error } = await supabase2.from("posts").select("id, user_id, caption, image_url, created_at, audience").order("created_at", { ascending: false }).range(offset, offset + FEED_PAGE_SIZE - 1));
      }
      if (error) throw error;
      const zoneSplit = await splitByZone(postRows || []);
      const decoratePost = async (post) => {
        var _a, _b;
        const storedItems = Array.isArray(post.media_items) ? post.media_items : [];
        const sources = storedItems.length ? storedItems.map((item) => typeof item === "string" ? item : item.url).filter(Boolean) : post.image_url ? [post.image_url] : [];
        const mediaItems = await Promise.all(sources.map(async (source, index) => ({
          ...typeof storedItems[index] === "object" ? storedItems[index] : {},
          source_url: source,
          url: await resolveCampusMediaUrl(supabase2, source)
        })));
        return {
          ...post,
          media_source: ((_a = mediaItems[0]) == null ? void 0 : _a.source_url) || post.image_url,
          media_items: mediaItems,
          image_url: ((_b = mediaItems[0]) == null ? void 0 : _b.url) || await resolveCampusMediaUrl(supabase2, post.image_url)
        };
      };
      const [companyPosts, ownPosts, otherPosts] = await Promise.all([
        Promise.all(zoneSplit.company.map(decoratePost)),
        Promise.all(zoneSplit.campus.map(decoratePost)),
        Promise.all(zoneSplit.other.map(decoratePost))
      ]);
      const posts = [...companyPosts, ...ownPosts, ...otherPosts];
      if (posts.length === 0) {
        return {
          companyPosts: [],
          ownPosts: [],
          otherPosts: [],
          posts: [],
          profiles: [],
          comments: [],
          reactionRows: [],
          likedPreviewRows: [],
          repostRows: [],
          hasReactionSummary: true,
          feedStatus: "",
          feedStatusKind: "",
          hasMorePosts: false
        };
      }
      const postIds = posts.map((post) => post.id);
      const [reactionsResult, commentsResult, repostsResult, likedPreviewResult] = await Promise.all([
        supabase2.rpc("get_post_reaction_summary", { p_post_ids: postIds }),
        supabase2.from("comments").select("id, post_id, user_id, content, created_at").in("post_id", postIds).order("created_at", { ascending: false }).limit(FEED_PAGE_SIZE * 3),
        supabase2.from("post_reposts").select("post_id, user_id").in("post_id", postIds),
        supabase2.from("post_reactions").select("post_id, user_id, created_at").in("post_id", postIds).eq("reaction", "❤️").order("created_at", { ascending: false }).limit(FEED_PAGE_SIZE * 3)
      ]);
      if (commentsResult.error) throw commentsResult.error;
      if (repostsResult.error && !isMissingSchemaObject(repostsResult.error)) {
        throw repostsResult.error;
      }
      if (likedPreviewResult.error) {
        console.warn("Could not load like profile previews:", likedPreviewResult.error);
      }
      let reactionRows = reactionsResult.data || [];
      let reactionFallbackError = null;
      if (reactionsResult.error) {
        const missingSummaryFunction = reactionsResult.error.code === "PGRST202" || reactionsResult.error.code === "42883" || /get_post_reaction_summary.*(not found|schema cache|does not exist)|could not find the function/i.test(reactionsResult.error.message || "");
        if (missingSummaryFunction) {
          console.warn(
            "Reaction summary RPC is not available; loading reaction rows as a compatibility fallback. Apply database/RUN_ALL.sql in Supabase."
          );
          try {
            reactionRows = await loadReactionRows(postIds);
          } catch (fallbackError) {
            reactionFallbackError = fallbackError;
            console.error("Could not load post reactions:", fallbackError);
          }
        } else {
          reactionFallbackError = reactionsResult.error;
          console.error("Could not load grouped post reactions:", reactionsResult.error);
        }
      }
      const hasReactionSummary = !reactionFallbackError;
      const comments = (commentsResult.data || []).reverse();
      const likedPreviewRows = likedPreviewResult.error ? [] : likedPreviewResult.data || [];
      const userIds = [...new Set([
        ...posts.map((post) => post.user_id),
        ...comments.map((comment) => comment.user_id),
        ...likedPreviewRows.map((reaction) => reaction.user_id)
      ].filter(Boolean))];
      const profiles = await loadProfilesByIds(userIds);
      return {
        companyPosts,
        ownPosts,
        otherPosts,
        posts,
        profiles: profiles || [],
        comments,
        reactionRows,
        likedPreviewRows,
        repostRows: repostsResult.error ? [] : repostsResult.data || [],
        hasReactionSummary,
        feedStatus: hasReactionSummary ? reactionsResult.error ? "Reaction counts are available using a compatibility fallback. Apply database/RUN_ALL.sql in Supabase for faster grouped counts." : "" : "Posts loaded, but reaction counts are unavailable: " + reactionFallbackError.message + " Apply the latest database/RUN_ALL.sql in Supabase and reload its schema cache.",
        feedStatusKind: hasReactionSummary ? "" : "error",
        hasMorePosts: (postRows || []).length === FEED_PAGE_SIZE
      };
    }
    async function loadOlderPosts() {
      if (isLoadingOlderPosts || !feedHasMore || !currentUser) return;
      isLoadingOlderPosts = true;
      updateLoadOlderPostsButton();
      try {
        const page = await fetchFeedData(feedPageOffset);
        currentFeedData = mergeFeedPage(currentFeedData || {}, page);
        feedPageOffset += page.posts.length;
        feedHasMore = page.hasMorePosts;
        currentFeedData.hasMorePosts = feedHasMore;
        renderFeed(currentFeedData);
        void saveSnapshot(snapshotKey(currentUser.id, "feed"), currentFeedData);
      } catch (error) {
        setStatus("feedStatus", "Could not load older posts: " + error.message, "error");
      } finally {
        isLoadingOlderPosts = false;
        updateLoadOlderPostsButton();
      }
    }
    async function loadReactionRows(postIds) {
      const pageSize = 1e3;
      const reactionMap = /* @__PURE__ */ new Map();
      for (let offset = 0; ; offset += pageSize) {
        const { data, error } = await supabase2.from("post_reactions").select("post_id, user_id, reaction").in("post_id", postIds).order("post_id").order("user_id").range(offset, offset + pageSize - 1);
        if (error) throw error;
        const page = data || [];
        for (const row of page) {
          const key = "".concat(row.post_id, ":").concat(row.reaction);
          const existing = reactionMap.get(key);
          if (existing) {
            existing.reaction_count += 1;
            if (row.user_id === currentUser.id) existing.my_reaction = row.reaction;
          } else {
            reactionMap.set(key, {
              post_id: row.post_id,
              reaction: row.reaction,
              reaction_count: 1,
              my_reaction: row.user_id === currentUser.id ? row.reaction : null
            });
          }
        }
        if (page.length < pageSize) return [...reactionMap.values()];
      }
    }
    async function loadNotifications() {
      if (!currentUser || offlineMode || isServiceRestrictedMode()) return;
      if (isLoadingNotifications) {
        notificationsReloadPending = true;
        return;
      }
      isLoadingNotifications = true;
      try {
        do {
          notificationsReloadPending = false;
          const { data: notifications, error } = await supabase2.from("notifications").select("id, actor_id, kind, post_id, created_at, is_read").order("created_at", { ascending: false }).limit(30);
          if (error) throw error;
          const items = notifications || [];
          const unreadCount = items.filter((item) => !item.is_read).length;
          if (unreadCount) {
            void supabase2.rpc("mark_notifications_read");
          }
        } while (notificationsReloadPending);
      } catch (error) {
        console.error("Could not load notifications:", error);
        setStatus("notificationStatus", "Could not load notifications: " + error.message, "error");
      } finally {
        isLoadingNotifications = false;
        if (notificationsReloadPending && currentUser) {
          notificationsReloadPending = false;
          void loadNotifications();
        }
      }
    }
    let foundAlertIds = /* @__PURE__ */ new Set();
    async function checkFoundItems({ announce = false } = {}) {
      if (!currentUser || accountKind() === "member") return;
      let rows = null;
      let foundKindLabel = null;
      try {
        const module = await __vitePreload(() => import("./found-items-Cqp0YZpq.js").then((n) => n.N), true ? __vite__mapDeps([9,1,10]) : void 0);
        foundKindLabel = module.foundKindLabel;
        rows = await module.loadMyFoundItems(supabase2);
      } catch (error) {
        console.warn("Found documents are unavailable:", error);
        return;
      }
      const unseen = (rows || []).filter((row) => !row.owner_seen_at && row.status !== "returned");
      const banner = $("foundNotice");
      banner.hidden = !unseen.length;
      if (!unseen.length) return;
      const first = unseen[0];
      const label = translate(foundKindLabel(first.kind));
      $("foundNoticeText").textContent = unseen.length > 1 ? translate("Some things of yours were found") : translate("Something of yours was found");
      $("foundNoticeNote").textContent = "".concat(label, " · ").concat(first.place);
      if (!announce) return;
      const fresh = unseen.filter((row) => !foundAlertIds.has(row.item_id));
      fresh.forEach((row) => foundAlertIds.add(row.item_id));
      if (!fresh.length) return;
      const { notifyIncomingMessage } = await __vitePreload(async () => {
        const { notifyIncomingMessage: notifyIncomingMessage2 } = await import("./chat-organize-bRdRge5-.js").then((n) => n.aK);
        return { notifyIncomingMessage: notifyIncomingMessage2 };
      }, true ? __vite__mapDeps([11,12,2,3,1,13,14]) : void 0);
      void Promise.all(fresh.map((row) => notifyIncomingMessage({
        peerId: "found-".concat(row.item_id),
        title: translate("Something of yours was found"),
        body: "".concat(translate(foundKindLabel(row.kind)), " · ").concat(row.place),
        unread: fresh.length
      })));
    }
    async function validateMediaFile(file) {
      return validateCampusMedia(file);
    }
    async function uploadMedia(file, onProgress, bucketName = "campus-media", statusId = "postStatus") {
      const prepared = await prepareVideoForUpload(file, {
        onStage: (stage, ratio) => {
          if (stage === "loading") {
            setStatus(statusId, translate("Getting the video converter ready..."));
            return;
          }
          setStatus(statusId, "".concat(translate("Converting your video so every phone can play it"), " ").concat(Math.round(ratio * 100), "%"));
        }
      });
      if (prepared.warning) setStatus(statusId, translate(prepared.warning), "error");
      let uploadSource = prepared.file;
      if (isVideoFile(uploadSource) && bucketName === "campus-media") {
        setStatus(statusId, translate("Adding the Campus Connect mark to your video…"));
        uploadSource = await watermarkPostVideo(uploadSource, {}, (ratio) => {
          setStatus(statusId, "".concat(translate("Adding the Campus Connect mark to your video…"), " ").concat(Math.round(ratio * 100), "%"));
        });
      }
      const uploadFile = await prepareImageForUpload(uploadSource);
      if (bucketName === "avatars" && uploadFile.size > 10 * 1024 * 1024) {
        throw new Error("This picture is still larger than 10 MB after compression. Choose a smaller image.");
      }
      return uploadCampusMedia(
        supabase2,
        currentUser.id,
        uploadFile,
        onProgress,
        bucketName
      );
    }
    async function downloadCampusMedia(url, author, isVideo, statusId) {
      const notify = (message, tone) => {
        if (statusId) setStatus(statusId, message, tone);
      };
      if (!url) {
        notify(translate("There is nothing to download here."), "error");
        return;
      }
      notify(translate("Saving to your device..."), "");
      const result = await saveMediaToPhone(url, { filename: mediaFileName(url, author, isVideo) });
      const detail = result.ok || !result.detail ? "" : " ".concat(result.detail);
      notify(translate(result.ok ? saveResultMessage(result.mode) : result.message) + detail, result.ok ? "success" : "error");
    }
    const STORY_AUTO_ADVANCE_MS = 6e3;
    let storyAdvanceTimer = 0;
    let storySoundOn = false;
    const savedPostsKey = () => "campus-connect-saved-posts:".concat((currentUser == null ? void 0 : currentUser.id) || "anon");
    async function createVideoSharePreview(postId, audience) {
      if (audience !== "world" || !currentUser) return "";
      const card = document.getElementById("post-".concat(postId)) || document.getElementById("reel-".concat(postId));
      const sourceVideo = card == null ? void 0 : card.querySelector("video");
      const source = (sourceVideo == null ? void 0 : sourceVideo.currentSrc) || (sourceVideo == null ? void 0 : sourceVideo.dataset.mediaSource) || (sourceVideo == null ? void 0 : sourceVideo.src) || "";
      if (!source || /^(?:private-media|view-once-media):/i.test(source)) return "";
      const video = document.createElement("video");
      video.crossOrigin = "anonymous";
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      try {
        await new Promise((resolve, reject) => {
          const timeout = window.setTimeout(() => reject(new Error("Video preview timed out")), 1e4);
          const done = (error) => {
            window.clearTimeout(timeout);
            video.removeEventListener("loadeddata", onLoaded);
            video.removeEventListener("error", onError);
            error ? reject(error) : resolve();
          };
          const onLoaded = () => done();
          const onError = () => done(new Error("Could not read this video for a preview"));
          video.addEventListener("loadeddata", onLoaded, { once: true });
          video.addEventListener("error", onError, { once: true });
          video.src = source;
        });
        if (video.videoWidth < 2 || video.videoHeight < 2) return "";
        const scale = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight));
        const canvas = document.createElement("canvas");
        const frameWidth = Math.max(2, Math.round(video.videoWidth * scale));
        const frameHeight = Math.max(2, Math.round(video.videoHeight * scale));
        const footerHeight = Math.max(72, Math.round(frameWidth * 0.105));
        canvas.width = frameWidth;
        canvas.height = frameHeight + footerHeight;
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) return "";
        context.fillStyle = "#090b14";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(video, 0, 0, frameWidth, frameHeight);
        context.fillStyle = "#090b14";
        context.fillRect(0, frameHeight, canvas.width, footerHeight);
        context.fillStyle = "#ffffff";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font = "700 ".concat(Math.max(22, Math.round(frameWidth * 0.045)), "px system-ui, sans-serif");
        context.fillText("campus-connect.com", canvas.width / 2, frameHeight + footerHeight / 2, canvas.width - 32);
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.84));
        if (!blob) return "";
        return new File([blob], "post-".concat(postId, "-preview.jpg"), { type: "image/jpeg" });
      } catch (error) {
        console.warn("Could not create a video share preview:", error);
        return "";
      } finally {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
    }
    async function writeVideoPosterToCache(file, postId) {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || "").split(",")[1] || "");
        reader.onerror = () => reject(reader.error || new Error("Could not prepare the video preview."));
        reader.readAsDataURL(file);
      });
      if (!dataUrl) throw new Error("Could not prepare the video preview image.");
      const result = await CampusShareFiles.writePoster({ fileName: "post-".concat(postId, ".jpg"), data: dataUrl });
      if (!(result == null ? void 0 : result.uri)) throw new Error("Could not prepare the video preview image.");
      return result.uri;
    }
    async function shareFeedPost(postId, author, text, audience = "") {
      const title = "".concat(author || translate("Student"), " · Campus Connect");
      const shareText = shareCaptionWithBrand(author, text);
      const url = postShareUrl(postId, audience);
      if (Capacitor.isNativePlatform()) {
        try {
          await Share.share({
            title,
            text: shareText,
            url,
            dialogTitle: translate("Share post")
          });
          return;
        } catch (error) {
          console.warn("Android share sheet was not used:", error);
        }
      }
      if (navigator.share) {
        try {
          await navigator.share({ title, text: shareText, url });
          return;
        } catch (error) {
          if ((error == null ? void 0 : error.name) === "AbortError") return;
          console.warn("Share sheet was not used:", error);
        }
      }
      copyPostLink(postId, audience);
    }
    async function deleteFeedPost(postId) {
      if (!window.confirm("Delete this post and its comments? This cannot be undone.")) return;
      const { error } = await supabase2.from("posts").delete().eq("id", postId).eq("user_id", currentUser.id);
      if (error) throw error;
      await loadFeed();
    }
    let storyMediaDwellMs = STORY_AUTO_ADVANCE_MS;
    let storyLikeBusy = false;
    let myStoryEmoji = "";
    async function refreshStoryFooter(story) {
      var _a;
      const footer = $("storyFooter");
      if (!footer) return;
      const isOwnStory = story.user_id === currentUser.id;
      footer.hidden = false;
      $("storyViewersButton").hidden = !isOwnStory;
      $("storyLikeButton").hidden = isOwnStory;
      $("storyReactButton").hidden = isOwnStory;
      $("storyReplyForm").hidden = isOwnStory;
      $("storyShareButton").hidden = isOwnStory;
      document.querySelectorAll(".story-quick-reaction").forEach((button2) => {
        button2.hidden = isOwnStory;
      });
      if (isOwnStory) {
        void loadStoryViewCount(story);
        return;
      }
      const input = $("storyReplyInput");
      if (input) input.value = "";
      const status = $("storyReplyStatus");
      if (status) status.textContent = "";
      const reactionRow = $("storyReactionRow");
      if (reactionRow) reactionRow.hidden = true;
      const [{ data, error }, { data: reactionData, error: reactionError }] = await Promise.all([
        supabase2.from("story_likes").select("user_id").eq("story_id", story.id),
        supabase2.from("story_reactions").select("user_id, emoji").eq("story_id", story.id)
      ]);
      if (((_a = stories[activeStoryIndex]) == null ? void 0 : _a.id) !== story.id) return;
      if (error) {
        console.error("Could not load status likes:", error.message);
        return;
      }
      const likes = data || [];
      const reactions = reactionError ? [] : reactionData || [];
      myStoryEmoji = (reactions.find((row) => row.user_id === currentUser.id) || {}).emoji || "";
      for (const button2 of reactionRow ? Array.from(reactionRow.children) : []) {
        button2.classList.toggle("mine", button2.dataset.emoji === myStoryEmoji);
      }
      const people = new Set(likes.map((row) => row.user_id));
      for (const row of reactions) people.add(row.user_id);
      const liked = likes.some((row) => row.user_id === currentUser.id) || Boolean(myStoryEmoji);
      const likeButton = $("storyLikeButton");
      if (likeButton) {
        likeButton.classList.toggle("liked", liked);
        likeButton.setAttribute("aria-pressed", liked ? "true" : "false");
      }
      const count = $("storyLikeCount");
      if (count) count.textContent = people.size ? String(people.size) : "";
    }
    async function toggleStoryLike() {
      const story = stories[activeStoryIndex];
      if (!story || story.user_id === currentUser.id || storyLikeBusy) return;
      const button2 = $("storyLikeButton");
      storyLikeBusy = true;
      if (button2) button2.disabled = true;
      const wasLiked = button2 == null ? void 0 : button2.classList.contains("liked");
      const { error } = wasLiked ? await supabase2.from("story_likes").delete().eq("story_id", story.id).eq("user_id", currentUser.id) : await supabase2.from("story_likes").insert({ story_id: story.id, user_id: currentUser.id });
      if (error) console.error("Could not update status like:", error.message);
      if (button2) button2.disabled = false;
      storyLikeBusy = false;
      void refreshStoryFooter(story);
    }
    const STORY_REACTIONS = ["❤️", "😂", "😮", "😢", "🙏", "🔥"];
    let storyReactionBusy = false;
    async function setStoryReaction(emoji) {
      const story = stories[activeStoryIndex];
      if (!story || story.user_id === currentUser.id || storyReactionBusy) return;
      storyReactionBusy = true;
      try {
        const { error: deleteError } = await supabase2.from("story_reactions").delete().eq("story_id", story.id).eq("user_id", currentUser.id);
        if (deleteError) throw deleteError;
        if (myStoryEmoji !== emoji) {
          const { error: insertError } = await supabase2.from("story_reactions").insert({ story_id: story.id, user_id: currentUser.id, emoji });
          if (insertError) throw insertError;
        }
        await supabase2.from("story_likes").delete().eq("story_id", story.id).eq("user_id", currentUser.id);
      } catch (error) {
        console.error("Could not save the story reaction:", error.message);
      }
      const row = $("storyReactionRow");
      if (row) row.hidden = true;
      storyReactionBusy = false;
      void refreshStoryFooter(story);
    }
    async function sendStoryReply(event) {
      event.preventDefault();
      const story = stories[activeStoryIndex];
      const input = $("storyReplyInput");
      const status = $("storyReplyStatus");
      if (!story || story.user_id === currentUser.id || !input) return;
      const text = input.value.trim();
      if (!text) return;
      const sendButton = $("storyReplySend");
      if (sendButton) sendButton.disabled = true;
      if (status) status.textContent = "";
      const statusContext = storyReplyContext(story);
      const payload = {
        sender_id: currentUser.id,
        receiver_id: story.user_id,
        content: text
      };
      if (statusContext) payload.reply_preview = statusContext;
      const { error } = await supabase2.from("messages").insert(payload);
      if (sendButton) sendButton.disabled = false;
      if (error) {
        console.error("Could not send status reply:", error.message);
        status.textContent = statusContext && isMissingSchemaObject(error) ? translate("Status replies need a database update before they can link to the status.") : translate("Could not send your reply.");
        return;
      }
      input.value = "";
      if (status) status.textContent = translate("Reply sent.");
      window.setTimeout(() => {
        if (status) status.textContent = "";
      }, 2500);
      void announcePush(supabase2, {
        toUser: story.user_id,
        title: (currentProfile == null ? void 0 : currentProfile.full_name) || (currentUser == null ? void 0 : currentUser.username) || "Campus Connect",
        text: statusContext ? "".concat(translate("In reply to your status"), ": ").concat(statusContext.text) : text,
        thread: currentUser.id
      });
    }
    let pendingStoryLink = "";
    let pendingStoryLinkAt = 0;
    let storyLinkRetried = false;
    async function copyStatusLink(link = "") {
      const story = stories[activeStoryIndex];
      if (!story) return;
      link || (link = "".concat(publicAppBase(), "/#story-").concat(story.id));
      const word = translate("Link to this status copied.");
      let copied = false;
      try {
        await navigator.clipboard.writeText(link);
        copied = true;
      } catch (error) {
        console.warn("Campus Connect could not copy the status link:", error);
        window.prompt(translate("Copy this app link and share it:"), link);
      }
      if (!copied) return;
      setStatus("storyStatus", word, "success");
      const footer = $("storyFooter");
      const line = $("storyReplyStatus");
      if (line && footer && !footer.hidden) {
        line.textContent = word;
        window.setTimeout(() => {
          line.textContent = "";
        }, 2500);
      }
    }
    async function shareStatus() {
      var _a, _b;
      const story = stories[activeStoryIndex];
      if (!story) return;
      const link = "".concat(publicAppBase(), "/#story-").concat(story.id);
      const shareData = {
        title: ((_a = story.profile) == null ? void 0 : _a.full_name) || ((_b = story.profile) == null ? void 0 : _b.username) || translate("Campus Connect status"),
        text: translate("View this status on Campus Connect"),
        url: link
      };
      try {
        if (Capacitor.isNativePlatform()) {
          await Share.share({ ...shareData, dialogTitle: translate("Share status") });
        } else if (navigator.share) {
          await navigator.share(shareData);
        } else {
          await copyStatusLink(link);
        }
      } catch (error) {
        if ((error == null ? void 0 : error.name) === "AbortError") return;
        console.warn("Campus Connect could not share this status:", error);
        await copyStatusLink(link);
      }
    }
    const seenStoriesKey = () => "campus-connect-seen-stories:".concat((currentUser == null ? void 0 : currentUser.id) || "anon");
    async function recordStoryView(story) {
      if (!currentUser || !(story == null ? void 0 : story.id) || story.user_id === currentUser.id || storyViewsRecorded.has(story.id) || !navigator.onLine) return;
      try {
        const { error } = await supabase2.from("story_views").upsert(
          { story_id: story.id, viewer_id: currentUser.id },
          { onConflict: "story_id,viewer_id", ignoreDuplicates: true }
        );
        if (error) throw error;
        storyViewsRecorded.add(story.id);
      } catch (error) {
        console.warn("Could not save status view:", error.message);
      }
    }
    async function loadStoryViewCount(story) {
      var _a, _b;
      const button2 = $("storyViewersButton");
      const countNode = $("storyViewersCount");
      if (!button2 || !countNode || story.user_id !== (currentUser == null ? void 0 : currentUser.id)) return;
      try {
        const { count, error } = await supabase2.from("story_views").select("viewer_id", { count: "exact", head: true }).eq("story_id", story.id);
        if (error) throw error;
        if (((_a = stories[activeStoryIndex]) == null ? void 0 : _a.id) === story.id) {
          countNode.textContent = String(count || 0);
          button2.setAttribute("aria-label", "".concat(translate("Viewed by"), " ").concat(count || 0));
        }
      } catch (error) {
        console.warn("Could not load status view count:", error.message);
        if (((_b = stories[activeStoryIndex]) == null ? void 0 : _b.id) === story.id) countNode.textContent = "0";
      }
    }
    async function openStoryViewers(story) {
      if (!story || story.user_id !== (currentUser == null ? void 0 : currentUser.id)) return;
      const dialog = $("storyViewersDialog");
      const list = $("storyViewersList");
      const status = $("storyViewersStatus");
      list.replaceChildren();
      status.textContent = translate("Loading viewers…");
      dialog.showModal();
      try {
        const { data, error } = await supabase2.from("story_views").select("viewer_id, viewed_at").eq("story_id", story.id).order("viewed_at", { ascending: false });
        if (error) throw error;
        const views = data || [];
        const profiles = await loadProfilesByIds(views.map((view) => view.viewer_id));
        const profileById = new Map(profiles.map((profile) => [profile.id, profile]));
        for (const view of views) {
          const profile = profileById.get(view.viewer_id);
          const row = document.createElement("div");
          row.className = "story-viewer-row";
          const avatar = document.createElement("span");
          avatar.className = "story-viewer-avatar";
          if (profile == null ? void 0 : profile.avatar_url) {
            const image = document.createElement("img");
            image.src = profile.avatar_url;
            image.alt = "";
            avatar.appendChild(image);
          } else {
            avatar.textContent = storyDisplayName(profile).charAt(0).toUpperCase();
          }
          const details = document.createElement("span");
          details.className = "story-viewer-details";
          const name = document.createElement("span");
          name.className = "story-viewer-name";
          name.textContent = storyDisplayName(profile);
          const time = document.createElement("time");
          time.className = "story-viewer-time";
          time.dateTime = view.viewed_at || "";
          time.textContent = formatStoryViewTime(view.viewed_at);
          details.append(name, time);
          row.append(avatar, details);
          list.appendChild(row);
        }
        status.textContent = views.length ? "".concat(views.length, " ").concat(translate("views")) : translate("No one has viewed this status yet.");
      } catch (error) {
        console.warn("Could not load status viewers:", error.message);
        status.textContent = translate("Status viewers are unavailable. Update the app database and try again.");
      }
    }
    async function loadStories() {
      if (isLoadingStories) {
        storiesReloadPending = true;
        return;
      }
      isLoadingStories = true;
      $("refreshStoriesButton").disabled = true;
      const cacheKey = snapshotKey(currentUser.id, "stories");
      let saved = null;
      try {
        saved = await readSnapshot(cacheKey);
        if (saved) {
          renderStories(saved);
          setStatus("storyStatus", navigator.onLine ? translate("Updating statuses…") : translate("Offline. Showing the statuses saved on this phone."));
        }
      } catch (cacheError) {
        console.warn("Could not read saved statuses:", cacheError);
      }
      if (offlineMode || isServiceRestrictedMode()) {
        setStatus("storyStatus", saved ? translate("Offline. Showing the statuses saved on this phone.") : translate("Statuses saved on this phone will appear here when available."));
        isLoadingStories = false;
        $("refreshStoriesButton").disabled = false;
        return;
      }
      try {
        const payload = await fetchStoryData();
        void saveSnapshot(cacheKey, payload);
        renderStories(payload);
      } catch (error) {
        if (saved) {
          setStatus("storyStatus", translate("Offline. Showing the statuses saved on this phone."), "");
        } else {
          console.error("Could not load statuses:", error);
          setStatus("storyStatus", "Could not load statuses: " + error.message, "error");
        }
      } finally {
        isLoadingStories = false;
        $("refreshStoriesButton").disabled = false;
        if (storiesReloadPending && currentUser) {
          storiesReloadPending = false;
          void loadStories();
        }
      }
    }
    async function fetchStoryData() {
      const { data, error } = await supabase2.from("stories").select("id, user_id, media_url, content, created_at, expires_at").gt("expires_at", (/* @__PURE__ */ new Date()).toISOString()).order("created_at", { ascending: false }).limit(200);
      if (error) throw error;
      const zoneSplit = await splitByZone(data || []);
      let unavailableMediaCount = 0;
      const decorateStory = async (story) => {
        let mediaURL = "";
        let mediaError = false;
        try {
          mediaURL = await resolveCampusMediaUrl(supabase2, story.media_url);
        } catch (error2) {
          unavailableMediaCount += 1;
          mediaError = true;
          console.warn("Status media is unavailable:", story.id, error2);
        }
        return {
          ...story,
          media_source: story.media_url,
          media_url: mediaURL,
          media_error: mediaError
        };
      };
      const rankedStories = [
        ...zoneSplit.company.map((story) => ({ story, zone_rank: 0 })),
        ...zoneSplit.campus.map((story) => ({ story, zone_rank: 1 })),
        ...zoneSplit.other.map((story) => ({ story, zone_rank: 2 }))
      ];
      const storyList = (await Promise.all(
        rankedStories.map((entry) => decorateStory(entry.story))
      )).map((story, index) => ({ ...story, zone_rank: rankedStories[index].zone_rank }));
      let profileLookupError = null;
      let profiles = [];
      try {
        const authorIds = [...new Set(storyList.map((story) => story.user_id))];
        if (authorIds.length) {
          const { data: storyAuthors, error: storyAuthorError } = await supabase2.rpc("get_story_author_profiles", { p_user_ids: authorIds });
          if (storyAuthorError && isMissingSchemaObject(storyAuthorError)) {
            profiles = await loadProfilesByIds(authorIds);
          } else if (storyAuthorError) {
            throw storyAuthorError;
          } else {
            profiles = storyAuthors || [];
          }
        }
      } catch (lookupError) {
        profileLookupError = lookupError;
        console.error("Could not load status author profiles:", lookupError);
      }
      return {
        storyList,
        profiles: Object.fromEntries((profiles || []).map((profile) => [profile.id, profile])),
        unavailableMediaCount,
        lookupMessage: profileLookupError ? "Statuses loaded, but some student names could not be loaded: " + profileLookupError.message : "",
        lookupKind: profileLookupError ? "error" : ""
      };
    }
    const channelSeenKey = () => "campus-connect-channel-seen:".concat((currentUser == null ? void 0 : currentUser.id) || "anon");
    async function loadChannels() {
      const list = $("channelsList");
      if (!list || !currentUser) return;
      if (offlineMode || isServiceRestrictedMode()) return;
      try {
        const [channelsResult, membersResult] = await Promise.all([
          supabase2.from("communities").select("id, owner_id, name, description, kind, created_at").eq("kind", "channel").order("created_at", { ascending: false }).limit(60),
          supabase2.from("community_members").select("community_id").eq("user_id", currentUser.id)
        ]);
        if (channelsResult.error) {
          if (isMissingSchemaObject(channelsResult.error)) {
            list.replaceChildren();
            return;
          }
          throw channelsResult.error;
        }
        const channels = channelsResult.data || [];
        const joined = new Set((membersResult.data || []).map((row) => row.community_id));
        const visible = [
          ...channels.filter((channel) => joined.has(channel.id)),
          ...channels.filter((channel) => !joined.has(channel.id))
        ];
        let rows = [];
        if (visible.length) {
          const { data } = await supabase2.from("community_messages").select("community_id, content, created_at").in("community_id", visible.map((channel) => channel.id)).order("created_at", { ascending: false }).limit(400);
          rows = data || [];
        }
        const latest = /* @__PURE__ */ new Map();
        const unread = /* @__PURE__ */ new Map();
        const seen = readChannelSeen();
        for (const row of rows) {
          if (!latest.has(row.community_id)) latest.set(row.community_id, row);
          if (Date.parse(row.created_at) > Number(seen[row.community_id] || 0)) {
            unread.set(row.community_id, (unread.get(row.community_id) || 0) + 1);
          }
        }
        const cards = visible.map((channel) => buildChannelRow(channel, latest.get(channel.id), unread.get(channel.id) || 0));
        if (!cards.length) {
          const empty = document.createElement("p");
          empty.className = "channels-empty";
          empty.textContent = translate("No channels yet. Create one from the Groups tab.");
          cards.push(empty);
        }
        list.replaceChildren(...cards);
      } catch (error) {
        console.error("Could not load channels:", error);
      }
    }
    const storyMediaInput = $("storyMedia");
    const storyMediaSelectionCount = $("storyMediaSelectionCount");
    storyMediaInput.addEventListener("change", () => {
      const files = Array.from(storyMediaInput.files || []);
      if (files.length > 30) {
        storyMediaInput.value = "";
        storyMediaSelectionCount.textContent = "Choose no more than 30 photos at a time.";
        setStatus("storyStatus", "Choose no more than 30 photos at a time.", "error");
        return;
      }
      if (files.length > 1 && files.some((file) => !file.type.startsWith("image/"))) {
        storyMediaInput.value = "";
        storyMediaSelectionCount.textContent = "Choose up to 30 photos together, or choose one video by itself.";
        setStatus("storyStatus", "Choose up to 30 photos together, or choose one video by itself.", "error");
        return;
      }
      storyMediaSelectionCount.textContent = files.length > 1 ? "".concat(files.length, " photos selected (up to 30).") : files.length === 1 ? files[0].type.startsWith("video/") ? "1 video selected." : "1 photo selected." : "Choose up to 30 photos, or one video. Videos can be up to 10 minutes and 500 MiB; each photo can be up to 50 MiB.";
    });
    $("storyForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!requirePaidMode("storyStatus")) ;
      const content = $("storyText").value.trim();
      const files = Array.from(storyMediaInput.files || []);
      if (!content && !files.length) {
        setStatus("storyStatus", "Write a status or choose a photo/video.", "error");
        return;
      }
      if (content.length > 500) {
        setStatus("storyStatus", "Statuses must be 500 characters or fewer.", "error");
        return;
      }
      if (files.length > 30) {
        setStatus("storyStatus", "Choose no more than 30 photos at a time.", "error");
        return;
      }
      if (files.length > 1 && files.some((file) => !file.type.startsWith("image/"))) {
        setStatus("storyStatus", "Choose up to 30 photos together, or choose one video by itself.", "error");
        return;
      }
      for (const file of files) {
        try {
          await validateMediaFile(file);
        } catch (error) {
          setStatus("storyStatus", error.message, "error");
          return;
        }
      }
      if (!confirmContentWarning(content, files[0])) return;
      $("publishStoryButton").disabled = true;
      setStatus("storyStatus", "Sharing your status...");
      try {
        const mediaURLs = [];
        for (const [index, file] of files.entries()) {
          const itemLabel = files.length > 1 ? "Photo ".concat(index + 1, " of ").concat(files.length) : "Status media";
          const mediaURL = await uploadMedia(file, (sent, total) => {
            setStatus("storyStatus", "".concat(itemLabel, ": ").concat(Math.round(sent / total * 100), "%"));
          }, "campus-private-media", "storyStatus");
          mediaURLs.push(mediaURL);
        }
        const rows = mediaURLs.length ? mediaURLs.map((media_url) => ({ user_id: currentUser.id, content, media_url })) : [{ user_id: currentUser.id, content, media_url: null }];
        const { error } = await supabase2.from("stories").insert(rows);
        if (error) throw error;
        $("storyText").value = "";
        storyMediaInput.value = "";
        storyMediaSelectionCount.textContent = "Choose up to 30 photos, or one video. Videos can be up to 10 minutes and 500 MiB; each photo can be up to 50 MiB.";
        await loadStories();
        $("storyFormDialog").close();
        setStatus("storyStatus", "Your status is live for 24 hours.", "success");
      } catch (error) {
        setStatus("storyStatus", "Could not share status: " + error.message, "error");
      } finally {
        $("publishStoryButton").disabled = false;
      }
    });
    $("refreshStoriesButton").addEventListener("click", loadStories);
    $("statusTextButton").addEventListener("click", () => openStoryForm("text"));
    $("statusCameraButton").addEventListener("click", () => openStoryForm("media"));
    $("storyFormCancel").addEventListener("click", () => $("storyFormDialog").close());
    $("exploreChannelsButton").addEventListener("click", () => {
      window.location.href = "/messages.html?filter=groups";
    });
    $("downloadStoryButton").addEventListener("click", () => {
      const story = stories[activeStoryIndex];
      if (!story) return;
      const mediaURL = story.media_url || "";
      void downloadCampusMedia(
        mediaURL,
        storyDisplayName(story.profile),
        isVideoUrl(mediaURL),
        "storyStatus"
      );
    });
    $("storySoundButton").addEventListener("click", () => {
      storySoundOn = !storySoundOn;
      const button2 = $("storySoundButton");
      const soundLabel = translate(storySoundOn ? "Sound on" : "Sound off");
      button2.classList.toggle("sound-muted", !storySoundOn);
      button2.title = soundLabel;
      button2.setAttribute("aria-label", soundLabel);
      applyStorySound($("storyViewerContent").querySelector("video"));
    });
    $("storyViewersButton").addEventListener("click", () => {
      void openStoryViewers(stories[activeStoryIndex]);
    });
    $("storyViewersClose").addEventListener("click", () => $("storyViewersDialog").close());
    $("closeStoryButton").addEventListener("click", () => $("storyViewer").close());
    $("storyViewer").addEventListener("touchstart", (event) => {
      if (event.touches.length !== 1 || event.target.closest("button, input, textarea, form")) return;
      storySwipeStartY = event.touches[0].clientY;
    }, { passive: true });
    $("storyViewer").addEventListener("touchend", (event) => {
      if (storySwipeStartY === null || !event.changedTouches.length) return;
      const deltaY = event.changedTouches[0].clientY - storySwipeStartY;
      storySwipeStartY = null;
      if (deltaY > 88) $("storyViewer").close();
    }, { passive: true });
    $("storyViewer").addEventListener("touchcancel", () => {
      storySwipeStartY = null;
    }, { passive: true });
    $("storyViewer").addEventListener("close", () => {
      clearStoryAdvance();
      $("storyViewerContent").querySelectorAll("video, audio").forEach((element) => element.pause());
      void loadStories();
    });
    $("storyViewersDialog").addEventListener("click", (event) => {
      if (event.target === $("storyViewersDialog")) $("storyViewersDialog").close();
    });
    window.addEventListener("online", () => {
      if ($("storyViewer").open) void recordStoryView(stories[activeStoryIndex]);
    });
    $("storyViewer").addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        advanceStory();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        activeStoryIndex = Math.max(0, activeStoryIndex - 1);
        renderStory();
      }
    });
    $("previousStoryButton").addEventListener("click", () => {
      activeStoryIndex = Math.max(0, activeStoryIndex - 1);
      renderStory();
    });
    $("nextStoryButton").addEventListener("click", advanceStory);
    $("storyLikeButton").addEventListener("click", () => void toggleStoryLike());
    $("storyReactButton").addEventListener("click", () => {
      buildStoryReactionRow();
      const row = $("storyReactionRow");
      if (row) row.hidden = !row.hidden;
    });
    $("storyReplyForm").addEventListener("submit", (event) => void sendStoryReply(event));
    document.querySelectorAll(".story-quick-reaction").forEach((button2) => {
      button2.addEventListener("click", () => void setStoryReaction(button2.dataset.storyEmoji));
    });
    $("storyShareButton").addEventListener("click", () => void shareStatus());
    $("storyLinkButton").addEventListener("click", () => void copyStatusLink());
    window.addEventListener("hashchange", () => {
      const target = takeStoryLink();
      if (!target) return;
      rememberStoryLink(target);
      openStoryFromLink(target);
    });
    $("storyReplyInput").addEventListener("focus", () => clearStoryAdvance());
    $("registerForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      if (authRequestInProgress) return;
      if (pendingPhoneSignup) {
        const token = $("registerPhoneCode").value.trim();
        if (!/^\d{6}$/.test(token)) {
          setStatus("registerStatus", "Enter the six-digit SMS verification code.", "error");
          $("registerPhoneCode").focus();
          return;
        }
        authRequestInProgress = true;
        setAuthFormBusy($("registerForm"), true, "Verifying code...");
        setStatus("registerStatus", "Verifying your phone number...");
        try {
          const pending = pendingPhoneSignup;
          const { data, error } = await supabase2.auth.verifyOtp({
            phone: pending.phone,
            token,
            type: "sms"
          });
          if (error) throw error;
          if (!data.user || !data.session) {
            throw new Error("Phone verification completed without a sign-in session. Please try again.");
          }
          pendingPhoneSignup = null;
          $("phoneSignupCodeFields").classList.add("hidden");
          $("registerPhoneCode").required = false;
          $("registerPhoneCountryCode").disabled = false;
          $("registerPhoneNumber").disabled = false;
          await keepPhoneOnProfile(data.user.id, pending.phone);
          setStatus("registerStatus", "Phone verified. Setting up your profile...", "success");
          await startApp(data.user);
        } catch (error) {
          setStatus("registerStatus", explainAuthError(error, "verify phone"), "error");
        } finally {
          authRequestInProgress = false;
          if ($("registerForm").querySelector('button[type="submit"]').disabled) {
            setAuthFormBusy($("registerForm"), false);
          }
        }
        return;
      }
      const fullName = $("registerName").value.trim();
      const username = $("registerUsername").value.trim().toLowerCase();
      const phoneRegistration = $("registerMethod").value === "phone";
      const email = $("registerEmail").value.trim().toLowerCase();
      const phone = phoneRegistration ? formatPhoneNumber($("registerPhoneCountryCode"), $("registerPhoneNumber")) : "";
      const course = $("registerCourse").value.trim();
      const gender = ["male", "female", "other"].includes($("registerGender").value) ? $("registerGender").value : "";
      const requestedRole = $("registerRole").value === "lecturer" || $("registerRole").value === "security" ? $("registerRole").value : "";
      const accountKind2 = ["student", "lecturer", "security", "member", "company", "community"].includes($("registerRole").value) ? $("registerRole").value : "student";
      const outside = hasNoCampusRole(accountKind2);
      const company = accountKind2 === "company" ? $("registerCompany").value.trim().slice(0, 120) : "";
      const companyRole = accountKind2 === "company" ? $("registerCompanyRole").value === "staff" ? "staff" : "director" : "";
      const university = outside ? "" : $("registerUniversity").value.trim().slice(0, 100);
      const idNumber = outside ? "" : normalizeIdNumber($("registerNumber").value);
      const signupData = {
        account_kind: accountKind2,
        university,
        company,
        company_role: companyRole,
        registration_number: accountKind2 === "student" ? idNumber : "",
        staff_id_number: accountKind2 === "lecturer" || accountKind2 === "security" ? idNumber : ""
      };
      const studyMode = STUDY_MODES.includes($("registerStudyMode").value) ? $("registerStudyMode").value : "normal";
      const password = $("registerPassword").value;
      setStatus("registerStatus", "");
      $("resendConfirmation").classList.add("hidden");
      if (!fullName) {
        setStatus("registerStatus", "Enter your name to create an account.", "error");
        $("registerName").focus();
        return;
      }
      if (!/^[a-zA-Z0-9_]{3,30}$/.test(username)) {
        setStatus("registerStatus", "Use 3 to 30 letters, numbers and underscores in your username.", "error");
        $("registerUsername").focus();
        return;
      }
      if (accountKind2 === "company" && company.length < 2) {
        setStatus("registerStatus", "Enter the company name exactly as it appears on its letterhead.", "error");
        $("registerCompany").focus();
        return;
      }
      if (!outside) {
        const numberFree = phoneRegistration && accountKind2 === "student";
        if (!idNumber && !numberFree) {
          setStatus("registerStatus", accountKind2 === "student" ? "Your registration number is required to create a student account." : "Your staff ID card number is required to create this account.", "error");
          $("registerNumber").focus();
          return;
        }
        if (idNumber && !ID_NUMBER_PATTERN.test(idNumber)) {
          setStatus("registerStatus", "That number does not look right. Enter it exactly as it appears on your card or student record: 3 to 32 letters, numbers, spaces, dashes, dots or slashes.", "error");
          $("registerNumber").focus();
          return;
        }
        if (!university) {
          setStatus("registerStatus", "Name your university or college. It is what opens your own school's notices, classes and people to you.", "error");
          $("registerUniversity").focus();
          return;
        }
      }
      if (phoneRegistration && !phone) {
        setStatus("registerStatus", "Enter a valid country calling code and phone number. Together they must contain 8 to 15 digits.", "error");
        $("registerPhoneCountryCode").focus();
        return;
      }
      if (!phoneRegistration && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus("registerStatus", "Enter a valid email address you can access to create your account.", "error");
        $("registerEmail").focus();
        return;
      }
      if (password.length < 6) {
        setStatus("registerStatus", "Your password must contain at least 6 characters.", "error");
        $("registerPassword").focus();
        return;
      }
      authRequestInProgress = true;
      setAuthFormBusy($("registerForm"), true, "Creating account...");
      setStatus("registerStatus", "Creating your account...");
      try {
        const userData = {
          full_name: fullName,
          username,
          phone: phoneRegistration ? phone : "",
          course,
          gender,
          requested_role: requestedRole,
          study_mode: studyMode,
          ...signupData
        };
        const { data, error } = phoneRegistration ? await supabase2.auth.signUp({
          phone,
          password,
          options: { channel: "sms", data: userData }
        }) : await supabase2.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: getAuthRedirectUrl(), data: userData }
        });
        if (error) throw error;
        if (data.session && data.user) {
          if (phoneRegistration) await keepPhoneOnProfile(data.user.id, phone);
          setStatus("registerStatus", "Account created. Setting up your profile...", "success");
          await startApp(data.user);
        } else if (phoneRegistration && data.user) {
          pendingPhoneSignup = { phone };
          $("phoneSignupCodeFields").classList.remove("hidden");
          $("registerPhoneCode").required = true;
          $("registerPhoneCode").value = "";
          $("registerPhoneCountryCode").disabled = true;
          $("registerPhoneNumber").disabled = true;
          $("registerSubmitButton").textContent = translate("Verify phone");
          $("registerPhoneCode").focus();
          setStatus("registerStatus", "A six-digit code was sent by SMS. Enter it below to verify your phone and finish creating your account.", "success");
        } else if (phoneRegistration) {
          throw new Error("Supabase did not return a phone account. Please try again.");
        } else if (data.user) {
          setStatus("registerStatus", "We couldn't sign you in automatically. This email may already have an account. Log in with it, or use Forgot your password? if needed.", "success");
          $("loginMethod").value = "email-password";
          $("loginEmail").value = email;
          updateLoginMethod();
          showLogin();
          setStatus("loginStatus", "Enter your email and password to log in. No confirmation email is sent during login.", "success");
        }
      } catch (error) {
        setStatus("registerStatus", explainAuthError(error, "create your account"), "error");
      } finally {
        authRequestInProgress = false;
        if ($("registerForm").querySelector('button[type="submit"]').disabled) {
          setAuthFormBusy($("registerForm"), false);
        }
      }
    });
    $("resendPhoneSignupCode").addEventListener("click", async () => {
      if (!pendingPhoneSignup || authRequestInProgress) return;
      const button2 = $("resendPhoneSignupCode");
      button2.disabled = true;
      try {
        const { error } = await supabase2.auth.resend({
          type: "sms",
          phone: pendingPhoneSignup.phone
        });
        if (error) throw error;
        setStatus("registerStatus", "A new SMS verification code is on its way.", "success");
      } catch (error) {
        setStatus("registerStatus", explainAuthError(error, "resend phone code"), "error");
      } finally {
        button2.disabled = false;
      }
    });
    $("resendPhoneLoginCode").addEventListener("click", async () => {
      if (!pendingPhoneLogin || authRequestInProgress) return;
      authRequestInProgress = true;
      const button2 = $("resendPhoneLoginCode");
      button2.disabled = true;
      try {
        const { error } = await supabase2.auth.resend({
          type: "sms",
          phone: pendingPhoneLogin.phone
        });
        if (error) throw error;
        setStatus("loginStatus", "A new SMS verification code is on its way.", "success");
      } catch (error) {
        const unavailable = isPhoneSmsUnavailable(error);
        setStatus("loginStatus", explainAuthError(error, "resend phone code"), unavailable ? "service-paused" : "error");
        $("phoneSmsHelp").classList.toggle("hidden", !unavailable);
      } finally {
        authRequestInProgress = false;
        button2.disabled = false;
      }
    });
    $("loginForm").addEventListener("submit", async (event) => {
      var _a, _b, _c;
      event.preventDefault();
      if (authRequestInProgress) return;
      $("phoneLoginLinkHelp").classList.add("hidden");
      const method = $("loginMethod").value;
      const phoneOtpLogin = method === "phone-code";
      const phoneLogin = method === "phone" || method === "phone-device" || phoneOtpLogin;
      const savedPhoneLogin = method === "phone-device";
      const registrationLogin = method === "registration-number";
      const emailLinkLogin = method === "email-link";
      const email = $("loginEmail").value.trim().toLowerCase();
      const phone = phoneLogin ? formatPhoneNumber($("loginPhoneCountryCode"), $("loginPhoneNumber")) : "";
      const registrationNumber = registrationLogin ? normalizeIdNumber($("loginRegistrationNumber").value) : "";
      const password = $("loginPassword").value;
      if (phoneLogin && !phone) {
        setStatus("loginStatus", "Enter a valid country calling code and phone number. Together they must contain 8 to 15 digits.", "error");
        $("loginPhoneCountryCode").focus();
        return;
      }
      if (phoneLogin && pendingPhoneLogin) {
        const token = $("loginPhoneCode").value.trim();
        if (!/^\d{6}$/.test(token)) {
          setStatus("loginStatus", "Enter the six-digit SMS verification code.", "error");
          $("loginPhoneCode").focus();
          return;
        }
        authRequestInProgress = true;
        setAuthFormBusy($("loginForm"), true, "Verifying code...");
        setStatus("loginStatus", "Verifying your phone number...");
        try {
          const { data, error } = await supabase2.auth.verifyOtp({
            phone: pendingPhoneLogin.phone,
            token,
            type: "sms"
          });
          if (error) throw error;
          if (!data.user || !data.session) {
            throw new Error("Phone verification completed without a sign-in session. Please try again.");
          }
          pendingPhoneLogin = null;
          $("phoneLoginCodeFields").classList.add("hidden");
          $("loginPhoneCode").required = false;
          $("loginPhoneCountryCode").disabled = false;
          $("loginPhoneNumber").disabled = false;
          await keepPhoneOnProfile(data.user.id, phone);
          await startApp(data.user);
        } catch (error) {
          setStatus("loginStatus", explainAuthError(error, "verify phone"), "error");
        } finally {
          authRequestInProgress = false;
          if ($("loginForm").querySelector('button[type="submit"]').disabled) {
            setAuthFormBusy($("loginForm"), false);
          }
        }
        return;
      }
      if (phoneOtpLogin) {
        authRequestInProgress = true;
        setAuthFormBusy($("loginForm"), true, "Sending code...");
        setStatus("loginStatus", "Sending a verification code by SMS...");
        try {
          const { error } = await supabase2.auth.signInWithOtp({
            phone,
            options: { shouldCreateUser: true }
          });
          if (error) throw error;
          pendingPhoneLogin = { phone };
          $("phoneLoginCodeFields").classList.remove("hidden");
          $("loginPhoneCode").required = true;
          $("loginPhoneCode").value = "";
          $("loginPhoneCountryCode").disabled = true;
          $("loginPhoneNumber").disabled = true;
          $("loginSubmitButton").textContent = translate("Verify phone");
          $("loginPhoneCode").focus();
          setStatus("loginStatus", "Enter the six-digit SMS code to verify your number and continue.", "success");
        } catch (error) {
          const unavailable = isPhoneSmsUnavailable(error);
          setStatus("loginStatus", explainAuthError(error, "send phone verification code"), unavailable ? "service-paused" : "error");
          $("phoneSmsHelp").classList.toggle("hidden", !unavailable);
        } finally {
          authRequestInProgress = false;
          setAuthFormBusy($("loginForm"), false);
        }
        return;
      }
      if (registrationLogin && !ID_NUMBER_PATTERN.test(registrationNumber)) {
        setStatus("loginStatus", "Enter your student registration number as it appears on your student record.", "error");
        $("loginRegistrationNumber").focus();
        return;
      }
      if (savedPhoneLogin) {
        const account = lookupPhoneAccount(phone);
        if (!account) {
          setStatus("loginStatus", "This device does not hold that number yet. A phone-number account opens on the device that registered it - or you can register this number here now.", "error");
          return;
        }
        authRequestInProgress = true;
        $("resendConfirmation").classList.add("hidden");
        setAuthFormBusy($("loginForm"), true, "Logging in...");
        setStatus("loginStatus", "Logging in...");
        try {
          const { data, error } = await supabase2.auth.signInWithPassword({
            email: phoneAccountEmail(account.digits),
            password: account.secret
          });
          if (error) throw error;
          if (!data.user) throw new Error("Sign-in completed without a user session. Please try again.");
          await startApp(data.user);
        } catch (error) {
          setStatus("loginStatus", explainAuthError(error, "log in with saved phone"), "error");
        } finally {
          authRequestInProgress = false;
          if ($("loginForm").querySelector('button[type="submit"]').disabled) {
            setAuthFormBusy($("loginForm"), false);
          }
        }
        return;
      }
      const phonePasswordLogin = method === "phone";
      if (registrationLogin || phonePasswordLogin) {
        if (!password) {
          setStatus("loginStatus", phonePasswordLogin ? "Enter your phone number and password." : "Enter your registration number and password.", "error");
          $("loginPassword").focus();
          return;
        }
        authRequestInProgress = true;
        $("resendConfirmation").classList.add("hidden");
        setAuthFormBusy($("loginForm"), true, "Logging in...");
        setStatus("loginStatus", "Logging in...");
        try {
          if (phonePasswordLogin) {
            let { data: data2, error: error2 } = await supabase2.auth.signInWithPassword({
              phone,
              password
            });
            const phoneError = String((error2 == null ? void 0 : error2.message) || "").toLowerCase();
            if (error2 && (phoneError.includes("invalid login credentials") || phoneError.includes("phone provider is not enabled") || phoneError.includes("phone logins are disabled") || phoneError.includes("phone login is disabled") || phoneError.includes("phone sign-in is disabled") || phoneError.includes("provider is disabled") || phoneError.includes("phone signups are disabled"))) {
              const legacyResult = await supabase2.auth.signInWithPassword({
                email: phoneAccountEmail(phone),
                password
              });
              if (!legacyResult.error) ({ data: data2, error: error2 } = legacyResult);
            }
            const phoneAuthCode = String((error2 == null ? void 0 : error2.code) || "").toLowerCase();
            const phoneAuthMessage = String((error2 == null ? void 0 : error2.message) || "").toLowerCase();
            if (error2 && (phoneAuthCode === "phone_not_confirmed" || phoneAuthMessage.includes("phone not confirmed") || phoneAuthMessage.includes("phone number is not confirmed"))) {
              pendingPhoneLogin = { phone };
              $("phoneLoginCodeFields").classList.remove("hidden");
              $("loginPhoneCode").required = true;
              $("loginPhoneCode").value = "";
              $("loginPhoneCountryCode").disabled = true;
              $("loginPhoneNumber").disabled = true;
              $("loginSubmitButton").textContent = translate("Verify phone");
              $("loginPhoneCode").focus();
              setStatus("loginStatus", "Verify this number by SMS before signing in. Tap Resend SMS code, then enter the six-digit code.", "error");
              return;
            }
            if (error2) throw error2;
            if (!data2.user) throw new Error("Sign-in completed without a user session. Please try again.");
            await startApp(data2.user);
            return;
          }
          const identifierType = "registration-number";
          const identifier = registrationNumber;
          const { data, error } = await supabase2.functions.invoke("sign-in-by-identifier", {
            body: { identifierType, identifier, password }
          });
          if (error) {
            const status = (_a = error.context) == null ? void 0 : _a.status;
            if (status === 429) throw new Error("Too many sign-in attempts. Wait a little and try again.");
            if (status === 404 || status === 503) throw new Error("Registration-number sign-in is not set up yet. Ask the administrator to finish Supabase setup.");
            throw new Error("Registration number or password is incorrect.");
          }
          if (!((_b = data == null ? void 0 : data.session) == null ? void 0 : _b.access_token) || !((_c = data == null ? void 0 : data.session) == null ? void 0 : _c.refresh_token)) {
            throw new Error("Registration number or password is incorrect.");
          }
          const { data: authData, error: sessionError } = await supabase2.auth.setSession(data.session);
          if (sessionError) throw sessionError;
          if (!authData.user) throw new Error("Sign-in completed without a user session. Please try again.");
          await startApp(authData.user);
        } catch (error) {
          const authMessage = String((error == null ? void 0 : error.message) || "").toLowerCase();
          if (phonePasswordLogin && authMessage.includes("invalid login credentials")) {
            setStatus("loginStatus", "This phone and password were not accepted. If this is the password for your email account, the phone may not yet be verified and linked to that same account.", "error");
            $("phoneLoginLinkHelp").classList.remove("hidden");
          } else {
            setStatus("loginStatus", explainAuthError(error, phonePasswordLogin ? "log in with number" : "log in with registration number"), "error");
          }
        } finally {
          authRequestInProgress = false;
          if ($("loginForm").querySelector('button[type="submit"]').disabled) {
            setAuthFormBusy($("loginForm"), false);
          }
        }
        return;
      }
      if (emailLinkLogin) {
        if (!email) {
          setStatus("loginStatus", "Enter your email address first.", "error");
          $("loginEmail").focus();
          return;
        }
        authRequestInProgress = true;
        setAuthFormBusy($("loginForm"), true, "Sending code...");
        setStatus("loginStatus", "Sending a sign-in link to your email...");
        try {
          const { error } = await supabase2.auth.signInWithOtp({
            email,
            options: {
              shouldCreateUser: false,
              emailRedirectTo: getAuthRedirectUrl()
            }
          });
          if (error) throw error;
          $("resendEmailLogin").classList.remove("hidden");
          setStatus("loginStatus", "A sign-in link has been sent to ".concat(email, ". Open it to finish logging in. Check your spam folder too."), "success");
        } catch (error) {
          setStatus("loginStatus", explainAuthError(error, "send an email sign-in link"), "error");
        } finally {
          authRequestInProgress = false;
          setAuthFormBusy($("loginForm"), false);
        }
        return;
      }
      if (!email || !password) {
        setStatus("loginStatus", "Enter both your email and password.", "error");
        return;
      }
      authRequestInProgress = true;
      $("resendConfirmation").classList.add("hidden");
      setAuthFormBusy($("loginForm"), true, "Logging in...");
      setStatus("loginStatus", "Logging in...");
      try {
        const { data, error } = await supabase2.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (!data.user) throw new Error("Sign-in completed without a user session. Please try again.");
        await startApp(data.user);
      } catch (error) {
        setStatus("loginStatus", explainAuthError(error, "log in"), "error");
      } finally {
        authRequestInProgress = false;
        if ($("loginForm").querySelector('button[type="submit"]').disabled) {
          setAuthFormBusy($("loginForm"), false);
        }
      }
    });
    $("resendEmailLoginLink").addEventListener("click", async (event) => {
      const email = $("loginEmail").value.trim().toLowerCase();
      if (!email || authRequestInProgress) {
        if (!email) setStatus("loginStatus", "Enter your email address first.", "error");
        return;
      }
      const button2 = event.currentTarget;
      button2.disabled = true;
      try {
        const { error } = await supabase2.auth.signInWithOtp({
          email,
          options: {
            shouldCreateUser: false,
            emailRedirectTo: getAuthRedirectUrl()
          }
        });
        if (error) throw error;
        setStatus("loginStatus", "A new sign-in link has been sent to ".concat(email, "."), "success");
      } catch (error) {
        setStatus("loginStatus", explainAuthError(error, "resend your email sign-in link"), "error");
      } finally {
        button2.disabled = false;
      }
    });
    $("forgotPasswordButton").addEventListener("click", () => {
      $("resetEmail").value = $("loginEmail").value.trim();
      setStatus("resetStatus", "");
      $("passwordResetDialog").showModal();
      $("resetEmail").focus();
    });
    $("closeResetDialogButton").addEventListener("click", () => {
      $("passwordResetDialog").close();
    });
    $("passwordResetForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const email = $("resetEmail").value.trim().toLowerCase();
      const form = $("passwordResetForm");
      setAuthFormBusy(form, true, "Sending...");
      setStatus("resetStatus", "Sending reset link...");
      try {
        const redirectTo = getAuthRedirectUrl();
        const { error } = await supabase2.auth.resetPasswordForEmail(email, { redirectTo });
        if (error) throw error;
        markPasswordRecovery();
        setStatus(
          "resetStatus",
          "If an account exists for this email, a password reset link is on its way. Check your inbox and spam folder.",
          "success"
        );
      } catch (error) {
        setStatus("resetStatus", explainAuthError(error, "send a password reset email"), "error");
      } finally {
        setAuthFormBusy(form, false);
      }
    });
    $("newPasswordForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = $("newPasswordForm");
      const password = $("newPassword").value;
      if (password.length < 6) {
        setStatus("newPasswordStatus", "Your password must contain at least 6 characters.", "error");
        return;
      }
      setAuthFormBusy(form, true, "Saving...");
      setStatus("newPasswordStatus", "Updating your password...");
      try {
        const { error } = await supabase2.auth.updateUser({ password });
        if (error) throw error;
        const { error: signOutError } = await supabase2.auth.signOut();
        if (signOutError) {
          setStatus("newPasswordStatus", "Password changed, but you could not be signed out automatically. Log out, then log in with your new password.", "error");
          return;
        }
        $("newPasswordDialog").close();
        $("newPassword").value = "";
        clearPasswordRecovery();
        setStatus("loginStatus", "Password updated. You can now log in with your new password.", "success");
        forgetSignedInDevice(currentUser == null ? void 0 : currentUser.id);
        currentUser = null;
        appLock == null ? void 0 : appLock.destroy();
        appLock = null;
        $("biometric-lock-toggle").hidden = true;
        $("appSection").classList.add("hidden");
        revealAuth("login");
        document.querySelector(".bottom-nav").hidden = true;
        $("logoutButton").classList.add("hidden");
      } catch (error) {
        setStatus("newPasswordStatus", explainAuthError(error, "update your password"), "error");
      } finally {
        setAuthFormBusy(form, false);
      }
    });
    $("cancelNewPasswordButton").addEventListener("click", async () => {
      clearPasswordRecovery();
      $("newPasswordDialog").close();
      $("newPassword").value = "";
      try {
        await supabase2.auth.signOut();
        forgetSignedInDevice(currentUser == null ? void 0 : currentUser.id);
        currentUser = null;
      } finally {
        setStatus("loginStatus", "Nothing was changed. Open the reset link again when you are ready to choose a new password.");
      }
    });
    const MPESA_LOCAL_NUMBER = "0793172970";
    const MPESA_INTERNATIONAL_NUMBER = "+254793172970";
    async function copyMpesaNumber(number, copiedMessage, fallbackMessage) {
      try {
        await navigator.clipboard.writeText(number);
        setStatus("mpesaStatus", copiedMessage, "success");
      } catch (error) {
        console.warn("Campus Connect could not copy the M-Pesa number:", error);
        setStatus("mpesaStatus", fallbackMessage, "error");
      }
    }
    $("copyMpesaButton").addEventListener("click", () => void copyMpesaNumber(
      MPESA_LOCAL_NUMBER,
      translate("Number copied. Paste it into Send Money."),
      translate("Copy it by hand: 0793 172 970")
    ));
    $("copyMpesaInternationalButton").addEventListener("click", () => void copyMpesaNumber(
      MPESA_INTERNATIONAL_NUMBER,
      translate("Number copied. The sender pastes it into their money app."),
      translate("Copy it by hand: +254 793 172 970")
    ));
    $("closeMpesaDialogButton").addEventListener("click", () => $("mpesaDialog").close());
    const FEES_FIELDS = ["feesPaybill", "feesAccount", "feesAmount", "feesBankName", "feesBankAccount", "feesBankSwift"];
    $("closeFeesDialogButton").addEventListener("click", () => $("feesDialog").close());
    $("saveFeesButton").addEventListener("click", () => {
      const values = {};
      for (const id of FEES_FIELDS) values[id] = $(id).value.trim();
      try {
        localStorage.setItem(feesStorageKey(), JSON.stringify(values));
        setStatus("feesStatus", translate("Saved on this phone."), "success");
      } catch (error) {
        console.warn("Campus Connect could not save the school payment details:", error);
        setStatus("feesStatus", translate("This phone refused to save the details."), "error");
      }
    });
    $("clearFeesButton").addEventListener("click", () => {
      try {
        localStorage.removeItem(feesStorageKey());
      } catch (error) {
        console.warn("Campus Connect could not clear the school payment details:", error);
      }
      fillFeesFields({});
      setStatus("feesStatus", translate("Details cleared from this phone."), "success");
    });
    async function copyFeesField(field) {
      const value = field.value.trim();
      if (!value) {
        setStatus("feesStatus", translate("Type the number first, then copy it."), "error");
        return;
      }
      try {
        await navigator.clipboard.writeText(value);
        setStatus("feesStatus", translate("Copied. Paste it into the payment app."), "success");
      } catch (error) {
        console.warn("Campus Connect could not copy the payment detail:", error);
        setStatus("feesStatus", "".concat(translate("Copy it by hand:"), " ").concat(value), "error");
      }
    }
    for (const button2 of document.querySelectorAll("[data-fees-copy]")) {
      button2.addEventListener("click", () => void copyFeesField($(button2.dataset.feesCopy)));
    }
    async function startApp(user, { offline = false } = {}) {
      var _a;
      currentUser = user;
      offlineMode = offline || isServiceRestrictedMode();
      rememberStoryLink(takeStoryLink());
      void openCallFromNativeLaunch();
      rememberOfflineUser(user);
      setOfflineBanner(offlineMode);
      appLock == null ? void 0 : appLock.destroy();
      appLock = initializeAppLock($("biometric-lock-toggle"), currentUser.id);
      $("biometric-lock-toggle").hidden = false;
      foldAuth();
      $("appSection").classList.remove("hidden");
      document.querySelector(".bottom-nav").hidden = false;
      $("logoutButton").classList.remove("hidden");
      const readerOnly = accountKind() === "member";
      adsAccountEligible = !offlineMode && !readerOnly;
      applyMemberView();
      syncReelsMode();
      const initialLoads = await Promise.allSettled([
        loadProfile(),
        readerOnly ? Promise.resolve(null) : loadStories(),
        readerOnly || offlineMode ? Promise.resolve(null) : loadChannels(),
        readerOnly ? Promise.resolve(null) : loadFeed(),
        readerOnly || offlineMode ? Promise.resolve(null) : loadNotifications(),
        readerOnly || offlineMode ? Promise.resolve(null) : loadChatUnreadCount(),
        readerOnly ? Promise.resolve(null) : loadProgrammeCatalogue()
      ]);
      const profileLoad = initialLoads[0];
      if (profileLoad.status === "fulfilled") await syncOfflineProfile();
      void ensureStaffAccess();
      if (readerOnly) applyMemberView();
      if (profileLoad.status === "rejected") {
        const error = profileLoad.reason;
        console.error("Signed in, but profile setup did not finish:", error);
        setStatus(
          "profileStatus",
          "You are signed in, but your profile could not load: " + ((error == null ? void 0 : error.message) || "Unknown error") + " If the message mentions a table, policy, or permission, ask the app owner to apply database/RUN_ALL.sql in Supabase.",
          "error"
        );
      }
      void refreshBulletin();
      if (!readerOnly && !offlineMode) startLiveHomeUpdates();
      if (["#profile", "#stories", "#bulletin"].includes(window.location.hash)) {
        (_a = document.querySelector(window.location.hash)) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
      }
      const noteDraft = localStorage.getItem("campus-connect-note-draft");
      if (noteDraft) {
        localStorage.removeItem("campus-connect-note-draft");
        openStoryForm("text");
        $("storyText").value = noteDraft;
      }
      await restoreOfflinePostDraft();
      return profileLoad.status === "fulfilled";
    }
    async function openCallFromNativeLaunch() {
      const target = await callWatchLaunchTarget();
      if (!(target == null ? void 0 : target.callId) && !(target == null ? void 0 : target.chatPeerId)) return;
      const params = new URLSearchParams();
      if (target.callId) params.set("call", target.callId);
      if (target.peerId) params.set("peer", target.peerId);
      if (target.chatPeerId) params.set("chat", target.chatPeerId);
      window.location.href = "/messages.html?".concat(params.toString());
    }
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") void openCallFromNativeLaunch();
    });
    async function notifyAlreadyAllowed() {
      try {
        const { LocalNotifications } = await __vitePreload(async () => {
          const { LocalNotifications: LocalNotifications2 } = await import("./esm-BNX8Al15.js");
          return { LocalNotifications: LocalNotifications2 };
        }, true ? __vite__mapDeps([15,1,2,3]) : void 0);
        const checked = await LocalNotifications.checkPermissions();
        return checked.display === "granted";
      } catch (e) {
        return true;
      }
    }
    $("logoutButton").addEventListener("click", async () => {
      try {
        const { stopCallWatch } = await __vitePreload(async () => {
          const { stopCallWatch: stopCallWatch2 } = await import("./chat-organize-bRdRge5-.js").then((n) => n.aL);
          return { stopCallWatch: stopCallWatch2 };
        }, true ? __vite__mapDeps([11,12,2,3,1,13,14]) : void 0);
        await stopCallWatch();
      } catch (error2) {
        console.warn("Could not stop the background call listener:", error2);
      }
      const { error } = await supabase2.auth.signOut();
      if (error) {
        alert("Could not log out: " + error.message);
        return;
      }
      forgetSignedInDevice(currentUser == null ? void 0 : currentUser.id);
      currentUser = null;
      currentProfile = null;
      appLock == null ? void 0 : appLock.destroy();
      appLock = null;
      $("biometric-lock-toggle").hidden = true;
      if (pendingAvatarPreviewUrl) {
        URL.revokeObjectURL(pendingAvatarPreviewUrl);
        pendingAvatarPreviewUrl = null;
      }
      window.clearInterval(storyRefreshTimer);
      if (notificationChannel) {
        await supabase2.removeChannel(notificationChannel);
        notificationChannel = null;
      }
      $("appSection").classList.add("hidden");
      showAuthEntry();
      document.querySelector(".bottom-nav").hidden = true;
      $("logoutButton").classList.add("hidden");
      $("feed").innerHTML = "";
      $("profileDetails").textContent = "";
      showLogin();
    });
    for (const inputId of ["mediaEditBrightness", "mediaEditContrast", "mediaEditSaturation"]) {
      $(inputId).addEventListener("input", refreshMediaEditorPreview);
    }
    $("mediaEditRotate").addEventListener("click", () => {
      mediaEditorRotation = (mediaEditorRotation + 90) % 360;
      refreshMediaEditorPreview();
    });
    $("mediaEditClose").addEventListener("click", closePostMediaEditor);
    $("mediaEditCancel").addEventListener("click", closePostMediaEditor);
    $("mediaEditDialog").addEventListener("cancel", (event) => {
      if (mediaEditorBusy) event.preventDefault();
      else closePostMediaEditor();
    });
    $("mediaEditApply").addEventListener("click", async () => {
      const index = editingPostMediaIndex;
      const file = selectedPostMediaFiles[index];
      if (!file || mediaEditorBusy) return;
      mediaEditorBusy = true;
      $("mediaEditApply").disabled = true;
      $("mediaEditCancel").disabled = true;
      $("mediaEditClose").disabled = true;
      $("mediaEditStatus").textContent = file.type.startsWith("video/") ? "Adding the mark and editing your video. Keep Campus Connect open…" : "Applying your edits…";
      try {
        const edited = await editPostMedia(file, {
          brightness: $("mediaEditBrightness").value,
          contrast: $("mediaEditContrast").value,
          saturation: $("mediaEditSaturation").value,
          rotation: mediaEditorRotation
        }, (ratio) => {
          $("mediaEditStatus").textContent = "Adding the Campus Connect mark to your video… ".concat(Math.round(ratio * 100), "%");
        });
        selectedPostMediaFiles[index] = edited;
        renderPostMediaPreviews();
        setStatus("postStatus", "Edits applied. The Campus Connect mark will stay on the post and downloads.", "success");
        mediaEditorBusy = false;
        closePostMediaEditor();
      } catch (error) {
        $("mediaEditStatus").textContent = error.message || "Could not edit this media.";
        mediaEditorBusy = false;
      } finally {
        $("mediaEditApply").disabled = false;
        $("mediaEditCancel").disabled = false;
        $("mediaEditClose").disabled = false;
      }
    });
    $("mediaUpload").addEventListener("change", () => {
      const newlySelected = [...$("mediaUpload").files];
      $("mediaUpload").value = "";
      const nextFiles = [...selectedPostMediaFiles, ...newlySelected];
      if (nextFiles.length > 10) {
        setStatus("postStatus", "Choose up to 10 photos and videos for one post.", "error");
      }
      selectedPostMediaFiles = nextFiles.slice(0, 10);
      renderPostMediaPreviews();
      if (selectedPostMediaFiles.length) setStatus("postStatus", "Media selected. Add a caption and publish your post.", "success");
    });
    $("postMediaPreviews").addEventListener("click", (event) => {
      const edit = event.target.closest("[data-edit-post-media]");
      if (edit) {
        openPostMediaEditor(Number(edit.dataset.editPostMedia));
        return;
      }
      const remove = event.target.closest("[data-remove-post-media]");
      if (!remove) return;
      selectedPostMediaFiles.splice(Number(remove.dataset.removePostMedia), 1);
      renderPostMediaPreviews();
    });
    async function saveOfflinePostDraft(caption, files, audience) {
      if (!currentUser) return false;
      const saved = await saveSnapshot(snapshotKey(currentUser.id, "post-draft"), {
        caption,
        files,
        audience
      });
      if (saved) {
        $("discardPostDraft").hidden = false;
        setStatus("postStatus", "Draft saved on this phone. Tap Publish when the connection is available.", "success");
      } else {
        setStatus("postStatus", "This phone could not save the draft. Keep this page open and try again.", "error");
      }
      return saved;
    }
    async function restoreOfflinePostDraft() {
      if (!currentUser) return;
      const draft = await readSnapshot(snapshotKey(currentUser.id, "post-draft"));
      if (!draft) return;
      $("postText").value = draft.caption || "";
      $("postAudience").value = ["school", "people", "world"].includes(draft.audience) ? draft.audience : "school";
      selectedPostMediaFiles = Array.isArray(draft.files) ? draft.files : [];
      renderPostMediaPreviews();
      updatePostAudienceNote();
      $("discardPostDraft").hidden = false;
      setStatus("postStatus", "Your saved draft is ready in Create a post.");
    }
    $("discardPostDraft").addEventListener("click", async () => {
      if (!currentUser || !window.confirm("Discard the saved draft on this phone?")) return;
      await clearSnapshot(snapshotKey(currentUser.id, "post-draft"));
      $("postText").value = "";
      selectedPostMediaFiles = [];
      $("mediaUpload").value = "";
      $("postAudience").value = "school";
      renderPostMediaPreviews();
      updatePostAudienceNote();
      $("discardPostDraft").hidden = true;
      setStatus("postStatus", "Saved draft discarded.");
    });
    $("postForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!requirePaidMode("postStatus")) ;
      const caption = $("postText").value.trim();
      const files = [...selectedPostMediaFiles];
      const audience = $("postAudience").value;
      if (audience === "school" && !myCampus()) {
        setStatus("postStatus", "Add your school to your profile before sharing with your school.", "error");
        return;
      }
      if (!caption && !files.length) {
        setStatus("postStatus", "Write something or choose a picture/video.", "error");
        return;
      }
      for (const file of files) {
        try {
          await validateMediaFile(file);
          if (file.type.startsWith("video/")) {
            const duration = await readVideoDuration(file);
            if (duration > 300) throw new Error("Short videos in a photo post must be 5 minutes or less.");
          }
        } catch (error) {
          setStatus("postStatus", error.message, "error");
          return;
        }
      }
      if (!confirmContentWarning(caption, files[0])) return;
      if (!navigator.onLine || offlineMode || isServiceRestrictedMode()) {
        await saveOfflinePostDraft(caption, files, audience);
        return;
      }
      if (files.length > 1) {
        const { error: mediaSchemaError } = await supabase2.from("posts").select("media_items").limit(1);
        if (mediaSchemaError) {
          if (isNetworkError(mediaSchemaError) || isServiceRestrictedError(mediaSchemaError) || isServiceRestrictedMode()) {
            await saveOfflinePostDraft(caption, files, audience);
            return;
          }
          setStatus("postStatus", "Multi-photo posts need the POST_CAROUSEL_MEDIA.sql update on the server before they can be published.", "error");
          return;
        }
      }
      $("publishButton").disabled = true;
      setStatus("postStatus", "Publishing your post...");
      try {
        const mediaItems = [];
        for (let index = 0; index < files.length; index += 1) {
          const file = files[index];
          const mediaURL = await uploadMedia(file, (sent, total) => {
            setStatus("postStatus", "Uploading item ".concat(index + 1, " of ").concat(files.length, ": ").concat(Math.round(sent / total * 100), "%"));
          }, audience === "world" ? "campus-world-media" : "campus-private-media");
          mediaItems.push({ url: mediaURL, type: file.type.startsWith("video/") ? "video" : "image" });
        }
        const { error } = await supabase2.from("posts").insert({
          user_id: currentUser.id,
          caption,
          audience,
          ...mediaItems.length ? {
            image_url: mediaItems[0].url,
            ...mediaItems.length > 1 ? { media_items: mediaItems } : {}
          } : {}
        });
        if (error) throw error;
        await clearSnapshot(snapshotKey(currentUser.id, "post-draft"));
        $("discardPostDraft").hidden = true;
        $("postText").value = "";
        selectedPostMediaFiles = [];
        renderPostMediaPreviews();
        $("mediaUpload").value = "";
        $("postAudience").value = "school";
        updatePostAudienceNote();
        setStatus("postStatus", "Your post has been published!", "success");
        await loadFeed();
      } catch (error) {
        if (isNetworkError(error) || isServiceRestrictedError(error) || isServiceRestrictedMode()) {
          await saveOfflinePostDraft(caption, files, audience);
          return;
        }
        const uploadError = String((error == null ? void 0 : error.message) || "");
        if (/bucket not found|bucket.*does not exist|response code:\s*404/i.test(uploadError)) {
          setStatus("postStatus", "The selected post audience's media storage is missing on the connected server. Apply the storage repair below, then publish again.", "error");
          const { showSetupCard: showSetupCard2 } = await __vitePreload(async () => {
            const { showSetupCard: showSetupCard3 } = await import("./offline-banner-WF-gBRW1.js").then((n) => n.o);
            return { showSetupCard: showSetupCard3 };
          }, true ? __vite__mapDeps([12,2,3,1,13]) : void 0);
          showSetupCard2({
            target: $("postStatus"),
            reason: "The connected Supabase project is missing a post media bucket or its upload policy. This small repair creates both audience buckets without changing posts, accounts, or other data.",
            sqlPath: "/database/POST_MEDIA_STORAGE.sql",
            steps: [
              "Copy the post media storage repair below.",
              "Open the Supabase SQL editor for this app's connected project.",
              "Paste the repair and press Run.",
              "Return here and try publishing again."
            ]
          });
        } else {
          setStatus("postStatus", "Could not publish: " + (uploadError || "Unknown error"), "error");
        }
      } finally {
        $("publishButton").disabled = false;
      }
    });
    $("postAudience").addEventListener("change", updatePostAudienceNote);
    $("refreshFeedButton").addEventListener("click", loadFeed);
    $("loadOlderPostsButton").addEventListener("click", loadOlderPosts);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") {
        stopFeedVideoPlayback();
        return;
      }
      if (!currentUser) return;
      if (Date.now() - lastFeedRefreshAt >= FEED_RESUME_REFRESH_MS) void loadFeed();
      void loadStories();
      void loadNotifications();
    });
    document.addEventListener("campus-connect:language-change", () => {
      updatePostAudienceNote();
      updateStatusAudienceNote();
      if (!currentUser) return;
      void loadFeed();
      void loadStories();
      void loadNotifications();
    });
    let usernameNotChanged = false;
    $("profileForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      usernameNotChanged = false;
      const requestedUsername = normalizeUsername($("profileUsername").value);
      if (requestedUsername !== normalizeUsername(currentProfile == null ? void 0 : currentProfile.username)) {
        if (!isValidUsername(requestedUsername)) {
          setStatus("profileStatus", translate("Usernames are 3-30 characters: a-z, 0-9, underscore."), "error");
          return;
        }
        const { error: usernameError } = await supabase2.rpc("set_my_username", { p_username: requestedUsername });
        if (usernameError && isMissingSchemaObject(usernameError)) {
          console.error("Could not change the username:", usernameError);
          usernameNotChanged = true;
        } else if (usernameError) {
          setStatus("profileStatus", translate("That username is already taken."), "error");
          return;
        } else {
          currentProfile = { ...currentProfile, username: requestedUsername };
          window.clearTimeout(usernameCheckTimer);
          setStatus("usernameStatus", "");
        }
      }
      const fullName = $("profileName").value.trim();
      const avatarFile = $("profileAvatarFile").files[0];
      const registrationInput = $("profileRegistration");
      const registrationNumber = registrationInput.disabled ? myRegistrationNumber : registrationInput.value.trim().toUpperCase();
      if (registrationNumber && !/^[A-Z0-9][-./ A-Z0-9]{2,31}$/.test(registrationNumber)) {
        setStatus("profileStatus", translate("A registration number is 3 to 32 letters, numbers, spaces, dots, dashes or slashes."), "error");
        registrationInput.focus();
        return;
      }
      if (!fullName) {
        setStatus("profileStatus", "Enter a display name before saving.", "error");
        return;
      }
      $("saveProfileButton").disabled = true;
      const selectedProgramme = profileProgrammeById($("profileProgramme").value);
      const selectedLevel = classLevelCode(
        selectedProgramme,
        Number($("profileStudyYear").value),
        Number($("profileSemester").value)
      );
      const composedCourse = selectedProgramme ? (selectedLevel ? "".concat(selectedProgramme.name, " · ").concat(selectedLevel) : selectedProgramme.name).slice(0, 120) : $("profileCourse").value.trim();
      const profileUpdate = {
        full_name: fullName,
        bio: $("profileBio").value.trim(),
        course: composedCourse,
        contact_email: $("shareProfileEmail").checked ? $("profileContactEmail").value.trim() : "",
        /* The number is always kept: it is how a classmate finds you, how the
           dial pad opens a call, and - for an account born from a phone - the
           only address you have. The tick box decides whether the card shows
           it, not whether the school can reach you. */
        contact_phone: $("profileContactPhone").value.trim().slice(0, 32),
        share_email: $("shareProfileEmail").checked,
        share_phone: $("shareProfilePhone").checked,
        is_discoverable: $("discoverProfile").checked,
        allow_follower_statuses: $("allowFollowerStatuses").checked,
        university: $("profileUniversity").value.trim(),
        company: $("profileCompany").value.trim().slice(0, 120),
        company_role: $("profileCompanyRole").value === "director" || $("profileCompanyRole").value === "staff" ? $("profileCompanyRole").value : null,
        study_mode: STUDY_MODES.includes($("profileStudyMode").value) ? $("profileStudyMode").value : "normal",
        requested_role: ROLE_REQUESTS.includes($("profileRoleRequest").value) ? $("profileRoleRequest").value : ""
      };
      const claimedCompany = profileUpdate.company;
      const claimedCompanyRole = profileUpdate.company_role;
      if (programmeCatalogue.length) {
        profileUpdate.programme_id = (selectedProgramme == null ? void 0 : selectedProgramme.id) || null;
        profileUpdate.study_year = selectedLevel ? Number($("profileStudyYear").value) || null : null;
        profileUpdate.semester = selectedLevel ? Number($("profileSemester").value) || null : null;
      }
      setStatus("profileStatus", navigator.onLine ? translate("Saving your profile...") : translate("Saving profile changes on this device..."));
      try {
        if (avatarFile) await validateMediaFile(avatarFile);
        if (!navigator.onLine) {
          await savePendingProfile(currentUser.id, profileUpdate, avatarFile);
          currentProfile = { ...currentProfile, ...profileUpdate };
          updateStatusAudienceNote();
          if (avatarFile) {
            if (pendingAvatarPreviewUrl) URL.revokeObjectURL(pendingAvatarPreviewUrl);
            pendingAvatarPreviewUrl = URL.createObjectURL(avatarFile);
            $("profileAvatarPreview").src = pendingAvatarPreviewUrl;
            $("profileAvatarPreview").hidden = false;
            currentProfile.avatar_url = pendingAvatarPreviewUrl;
          }
          renderProfileDetails();
          $("profileStatus").textContent = registrationNumber && registrationNumber !== myRegistrationNumber ? translate("Profile changes saved on this device. Your registration number needs a connection, so save it again once you are online.") : translate("Profile changes saved on this device. They will sync automatically when you reconnect.");
          $("profileStatus").className = "status success";
          return;
        }
        const avatarURL = avatarFile ? await uploadMedia(avatarFile, (sent, total) => {
          setStatus("profileStatus", "".concat(translate("Uploading your profile picture"), ": ").concat(Math.round(sent / total * 100), "%"));
        }, "avatars", "profileStatus") : currentProfile.avatar_url;
        const payload = { ...profileUpdate, avatar_url: avatarURL };
        let roleColumnsMissing = false;
        let followerVisibilityColumnMissing = false;
        let result = await supabase2.from("profiles").update(payload).eq("id", currentUser.id).select().single();
        if (result.error && isMissingSchemaObject(result.error) && String(result.error.message || "").toLowerCase().includes("allow_follower_statuses")) {
          delete payload.allow_follower_statuses;
          followerVisibilityColumnMissing = true;
          result = await supabase2.from("profiles").update(payload).eq("id", currentUser.id).select().single();
        }
        if (result.error && isMissingRoleColumns(result.error)) {
          roleColumnsMissing = true;
          delete payload.university;
          delete payload.requested_role;
          delete payload.study_mode;
          delete payload.company;
          delete payload.company_role;
          result = await supabase2.from("profiles").update(payload).eq("id", currentUser.id).select().single();
          if (result.error && !followerVisibilityColumnMissing && isMissingSchemaObject(result.error) && String(result.error.message || "").toLowerCase().includes("allow_follower_statuses")) {
            delete payload.allow_follower_statuses;
            followerVisibilityColumnMissing = true;
            result = await supabase2.from("profiles").update(payload).eq("id", currentUser.id).select().single();
          }
        }
        if (result.error) throw result.error;
        if (roleColumnsMissing && claimedCompany) {
          await supabase2.auth.updateUser({
            data: { company: claimedCompany, company_role: claimedCompanyRole }
          });
        }
        const { data } = result;
        await clearPendingProfile(currentUser.id);
        $("profileAvatarFile").value = "";
        currentProfile = data;
        updateStatusAudienceNote();
        clearCampusRoster();
        clearCompanyRoster();
        await loadProfile();
        void ensureStaffAccess();
        if (followerVisibilityColumnMissing) {
          setStatus("profileStatus", translate("Profile saved, but follower status visibility needs a database update before it can be changed."), "warning");
        } else if (roleColumnsMissing) {
          setStatus("profileStatus", translate("Saved: your picture, name and study details. NOT saved: university, lecturer request, study mode and company, because this database does not have those columns yet."), "warning");
          const { showSetupCard: showSetupCard2 } = await __vitePreload(async () => {
            const { showSetupCard: showSetupCard3 } = await import("./offline-banner-WF-gBRW1.js").then((n) => n.o);
            return { showSetupCard: showSetupCard3 };
          }, true ? __vite__mapDeps([12,2,3,1,13]) : void 0);
          showSetupCard2({
            target: $("profileStatus"),
            reason: "Some profile fields need the profile columns from the complete database/RUN_ALL.sql setup. Apply it once in Supabase, then save your profile again."
          });
        } else if (registrationNumber && registrationNumber !== myRegistrationNumber) {
          const saved = await saveRegistrationNumber(registrationNumber);
          setStatus("profileStatus", saved.message, saved.ok ? "success" : "error");
        } else {
          setStatus("profileStatus", usernameNotChanged ? translate("Your profile is saved. Changing your username needs the find-people migration in Supabase first.") : translate("Your profile has been updated."), "success");
        }
      } catch (error) {
        if (error instanceof TypeError || !navigator.onLine) {
          try {
            await savePendingProfile(currentUser.id, profileUpdate, avatarFile);
            if (avatarFile) {
              if (pendingAvatarPreviewUrl) URL.revokeObjectURL(pendingAvatarPreviewUrl);
              pendingAvatarPreviewUrl = URL.createObjectURL(avatarFile);
              $("profileAvatarPreview").src = pendingAvatarPreviewUrl;
              $("profileAvatarPreview").hidden = false;
              currentProfile.avatar_url = pendingAvatarPreviewUrl;
            }
            currentProfile = { ...currentProfile, ...profileUpdate };
            updateStatusAudienceNote();
            renderProfileDetails();
            $("profileStatus").textContent = "Connection lost. Your profile changes are saved on this device and will sync automatically when you reconnect.";
            $("profileStatus").className = "status success";
            return;
          } catch (queueError) {
            console.error("Could not save profile changes for offline sync:", queueError);
            setStatus("profileStatus", "Could not save profile changes offline: " + queueError.message, "error");
            return;
          }
        }
        const message = String((error == null ? void 0 : error.message) || "Unknown error");
        if (avatarFile && /bucket not found|bucket.*does not exist/i.test(message)) {
          setStatus("profileStatus", "Photo storage is not set up. Apply the avatar bucket and policy section from database/RUN_ALL.sql in Supabase, then try again.", "error");
        } else if (avatarFile && /row-level security|not allowed|permission denied|403/i.test(message)) {
          setStatus("profileStatus", "Supabase blocked this photo upload. Check the authenticated avatar upload policy in database/RUN_ALL.sql and make sure you are signed in.", "error");
        } else {
          setStatus("profileStatus", "Could not update your profile: " + message, "error");
        }
      } finally {
        $("saveProfileButton").disabled = false;
      }
    });
    $("sendSignInEmailChange").addEventListener("click", async () => {
      if (!currentUser || !navigator.onLine) {
        setStatus("signInMethodStatus", "Connect to the internet and sign in before linking an email.", "error");
        return;
      }
      const email = $("signInEmailInput").value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus("signInMethodStatus", "Enter a valid email address you can access.", "error");
        $("signInEmailInput").focus();
        return;
      }
      if (email === String(currentUser.email || "").toLowerCase()) {
        setStatus("signInMethodStatus", "That email is already linked to this account.", "error");
        return;
      }
      const button2 = $("sendSignInEmailChange");
      button2.disabled = true;
      setStatus("signInMethodStatus", "Sending an email verification link...");
      try {
        const { error } = await supabase2.auth.updateUser(
          { email },
          { emailRedirectTo: getAuthRedirectUrl() }
        );
        if (error) throw error;
        $("signInEmailInput").value = "";
        setStatus("signInMethodStatus", "Check that email and follow its verification link. It will then sign in to this same Campus Connect account.", "success");
      } catch (error) {
        console.error("Could not link a sign-in email:", error);
        setStatus("signInMethodStatus", explainAuthError(error, "link email sign-in"), "error");
      } finally {
        button2.disabled = false;
      }
    });
    $("changeSignInPhoneButton").addEventListener("click", () => {
      pendingSignInPhone = null;
      $("signInPhoneCountryCode").value = "+254";
      $("signInPhoneNumber").value = "";
      $("signInPhoneCode").value = "";
      $("signInPhoneCodeFields").hidden = true;
      $("signInPhoneCountryCode").disabled = false;
      $("signInPhoneNumber").disabled = false;
      $("sendSignInPhoneCode").textContent = "Send SMS verification code";
      $("addSignInPhoneFields").hidden = false;
      $("changeSignInPhoneButton").hidden = true;
      setStatus("signInMethodStatus", "Enter the new number. Your current sign-in number will stay active until the new one is verified.");
      $("signInPhoneNumber").focus();
    });
    $("cancelSignInPhoneChange").addEventListener("click", () => {
      pendingSignInPhone = null;
      $("signInPhoneCodeFields").hidden = true;
      $("signInPhoneCountryCode").disabled = false;
      $("signInPhoneNumber").disabled = false;
      $("signInPhoneNumber").value = "";
      $("signInPhoneCode").value = "";
      $("sendSignInPhoneCode").textContent = "Send SMS verification code";
      const hasPhone = Boolean(String((currentUser == null ? void 0 : currentUser.phone) || "").trim());
      $("addSignInPhoneFields").hidden = hasPhone;
      $("changeSignInPhoneButton").hidden = !hasPhone;
      setStatus("signInMethodStatus", "Phone number change cancelled.");
    });
    $("sendSignInPhoneCode").addEventListener("click", async () => {
      if (!currentUser || !navigator.onLine) {
        setStatus("signInMethodStatus", "Connect to the internet and sign in before linking a phone.", "error");
        return;
      }
      const phone = pendingSignInPhone || formatPhoneNumber(
        $("signInPhoneCountryCode"),
        $("signInPhoneNumber")
      );
      if (!phone) {
        setStatus("signInMethodStatus", "Enter a valid country code and phone number.", "error");
        $("signInPhoneNumber").focus();
        return;
      }
      if (phone === String(currentUser.phone || "")) {
        setStatus("signInMethodStatus", "That phone is already linked to this account.", "error");
        return;
      }
      const button2 = $("sendSignInPhoneCode");
      button2.disabled = true;
      setStatus("signInMethodStatus", pendingSignInPhone ? "Resending the SMS verification code..." : "Sending the SMS verification code...");
      try {
        if (pendingSignInPhone) {
          const { error } = await supabase2.auth.resend({ type: "phone_change", phone: pendingSignInPhone });
          if (error) throw error;
        } else {
          const { error } = await supabase2.auth.updateUser({ phone });
          if (error) throw error;
          pendingSignInPhone = phone;
          $("signInPhoneCodeFields").hidden = false;
          $("signInPhoneCountryCode").disabled = true;
          $("signInPhoneNumber").disabled = true;
          button2.textContent = "Resend SMS code";
        }
        setStatus("signInMethodStatus", "Enter the six-digit code sent to your phone. After verification, this number and your email will open the same account.", "success");
        $("signInPhoneCode").focus();
      } catch (error) {
        console.error("Could not start phone sign-in verification:", error);
        setStatus("signInMethodStatus", explainAuthError(error, "verify phone"), "error");
      } finally {
        button2.disabled = false;
      }
    });
    $("changeAccountPasswordButton").addEventListener("click", async () => {
      var _a;
      if (!currentUser || !navigator.onLine) {
        setStatus("changeAccountPasswordStatus", "Connect to the internet and sign in before changing your password.", "error");
        return;
      }
      const currentPassword = $("currentAccountPassword").value;
      const newPassword = $("newAccountPassword").value;
      const confirmPassword = $("confirmAccountPassword").value;
      if (!currentPassword) {
        setStatus("changeAccountPasswordStatus", "Enter your current password to confirm this change.", "error");
        $("currentAccountPassword").focus();
        return;
      }
      if (newPassword.length < 8) {
        setStatus("changeAccountPasswordStatus", "Choose a new password with at least 8 characters.", "error");
        $("newAccountPassword").focus();
        return;
      }
      if (newPassword !== confirmPassword) {
        setStatus("changeAccountPasswordStatus", "The new passwords do not match.", "error");
        $("confirmAccountPassword").focus();
        return;
      }
      if (newPassword === currentPassword) {
        setStatus("changeAccountPasswordStatus", "Choose a password different from your current password.", "error");
        $("newAccountPassword").focus();
        return;
      }
      const identifier = String(currentUser.email || currentUser.phone || "").trim();
      if (!identifier) {
        setStatus("changeAccountPasswordStatus", "Add and verify an email or phone sign-in before changing your password.", "error");
        return;
      }
      const button2 = $("changeAccountPasswordButton");
      button2.disabled = true;
      setStatus("changeAccountPasswordStatus", "Confirming your current password...");
      try {
        const credentials = currentUser.email ? { email: currentUser.email, password: currentPassword } : { phone: currentUser.phone, password: currentPassword };
        const { data: authData, error: authError2 } = await supabase2.auth.signInWithPassword(credentials);
        if (authError2) throw new Error("Your current password could not be confirmed. Nothing was changed.");
        if (((_a = authData.user) == null ? void 0 : _a.id) !== currentUser.id) {
          await supabase2.auth.signOut();
          throw new Error("The sign-in details did not match the account currently open. Sign in again, then retry.");
        }
        const { error } = await supabase2.auth.updateUser({ password: newPassword });
        if (error) throw error;
        $("currentAccountPassword").value = "";
        $("newAccountPassword").value = "";
        $("confirmAccountPassword").value = "";
        setStatus("changeAccountPasswordStatus", "Password updated. Your email and linked phone now use the new password.", "success");
      } catch (error) {
        setStatus("changeAccountPasswordStatus", (error == null ? void 0 : error.message) || explainAuthError(error, "update your password"), "error");
      } finally {
        button2.disabled = false;
      }
    });
    $("deleteAccountButton").addEventListener("click", async () => {
      if (!currentUser || !navigator.onLine) {
        setStatus("deleteAccountStatus", "Connect to the internet and sign in before deleting your account.", "error");
        return;
      }
      const password = $("deleteAccountPassword").value;
      const confirmation = $("deleteAccountConfirmation").value.trim();
      if (!password) {
        setStatus("deleteAccountStatus", "Enter your current password to confirm deletion.", "error");
        $("deleteAccountPassword").focus();
        return;
      }
      if (confirmation !== "DELETE") {
        setStatus("deleteAccountStatus", "Type DELETE exactly as shown to confirm.", "error");
        $("deleteAccountConfirmation").focus();
        return;
      }
      if (!window.confirm("Permanently delete your Campus Connect account and account media? This cannot be undone.")) return;
      const button2 = $("deleteAccountButton");
      button2.disabled = true;
      setStatus("deleteAccountStatus", "Deleting your account and account media...");
      try {
        const { error } = await supabase2.functions.invoke("delete-account", {
          body: { confirm: confirmation, password }
        });
        if (error) throw error;
        await supabase2.auth.signOut({ scope: "local" });
        window.location.replace("/");
      } catch (error) {
        console.error("Could not delete account:", error);
        setStatus("deleteAccountStatus", (error == null ? void 0 : error.message) || "Account deletion could not be completed. Contact support before trying again.", "error");
      } finally {
        button2.disabled = false;
      }
    });
    $("confirmSignInPhoneCode").addEventListener("click", async () => {
      var _a;
      if (!pendingSignInPhone) return;
      const token = $("signInPhoneCode").value.trim();
      if (!/^\d{6}$/.test(token)) {
        setStatus("signInMethodStatus", "Enter the six-digit SMS verification code.", "error");
        $("signInPhoneCode").focus();
        return;
      }
      const button2 = $("confirmSignInPhoneCode");
      button2.disabled = true;
      setStatus("signInMethodStatus", "Verifying your phone number...");
      try {
        const { data, error } = await supabase2.auth.verifyOtp({
          phone: pendingSignInPhone,
          token,
          type: "phone_change"
        });
        if (error) throw error;
        if (!data.user) throw new Error("Phone verification finished without an account. Please sign in and try again.");
        currentUser = data.user;
        pendingSignInPhone = null;
        $("signInPhoneCodeFields").hidden = true;
        $("signInPhoneCountryCode").disabled = false;
        $("signInPhoneNumber").disabled = false;
        $("signInPhoneNumber").value = "";
        $("signInPhoneCode").value = "";
        $("sendSignInPhoneCode").textContent = "Send SMS verification code";
        await keepPhoneOnProfile(data.user.id, data.user.phone || ((_a = data.user.user_metadata) == null ? void 0 : _a.phone) || "");
        await loadProfile();
        setStatus("signInMethodStatus", "Phone number updated and verified. Use the new number or your email with the same password to sign in to this account.", "success");
      } catch (error) {
        console.error("Could not verify the sign-in phone:", error);
        setStatus("signInMethodStatus", explainAuthError(error, "verify phone"), "error");
      } finally {
        button2.disabled = false;
      }
    });
    $("profileAvatarFile").addEventListener("change", () => {
      const file = $("profileAvatarFile").files[0];
      const preview = $("profileAvatarPreview");
      if (!file) {
        if (preview.src.startsWith("blob:")) URL.revokeObjectURL(preview.src);
        if (currentProfile.avatar_url) {
          preview.src = currentProfile.avatar_url;
          preview.hidden = false;
        } else {
          preview.removeAttribute("src");
          preview.hidden = true;
        }
        return;
      }
      if (!file.type.startsWith("image/")) {
        setStatus("profileStatus", "Choose an image for your profile picture.", "error");
        $("profileAvatarFile").value = "";
        return;
      }
      if (file.size > 50 * 1024 * 1024) {
        setStatus("profileStatus", translate("Choose a profile picture smaller than 50 MB."), "error");
        $("profileAvatarFile").value = "";
        return;
      }
      if (preview.src.startsWith("blob:")) URL.revokeObjectURL(preview.src);
      preview.src = URL.createObjectURL(file);
      preview.hidden = false;
      setStatus("profileStatus", translate("Picture selected. Tap Save profile to upload it."), "success");
    });
    let postLikerState = null;
    async function openPostLikers(postId) {
      const dialog = $("postLikersDialog");
      const status = $("postLikersStatus");
      const list = $("postLikersList");
      status.textContent = translate("Loading...");
      list.replaceChildren();
      if (!dialog.open) dialog.showModal();
      try {
        const likes = [];
        const pageSize = 500;
        for (let offset = 0; ; offset += pageSize) {
          const { data, error } = await supabase2.from("post_reactions").select("user_id, created_at").eq("post_id", postId).eq("reaction", "❤️").order("created_at", { ascending: false }).range(offset, offset + pageSize - 1);
          if (error) throw error;
          likes.push(...data || []);
          if (!data || data.length < pageSize) break;
        }
        const uniqueLikes = [...new Map(likes.filter((row) => row.user_id).map((row) => [row.user_id, row])).values()];
        const userIds = uniqueLikes.map((row) => row.user_id);
        const profiles = await loadProfilesByIds(userIds);
        const profileMap = new Map((profiles || []).map((profile) => [profile.id, profile]));
        const others = userIds.filter((id) => id !== currentUser.id);
        const batches = [];
        for (let i = 0; i < others.length; i += 100) batches.push(others.slice(i, i + 100));
        let followStatusNotice = "";
        const loadEdges = async (selectedColumn, peerColumn) => {
          const results = await Promise.all(batches.map((batch) => supabase2.from("follows").select(selectedColumn).eq(peerColumn === "following_id" ? "follower_id" : "following_id", currentUser.id).in(peerColumn, batch)));
          const failed = results.find((result) => result.error);
          if (failed) throw failed.error;
          return new Set(results.flatMap((result) => (result.data || []).map((edge) => edge[selectedColumn])));
        };
        let following = /* @__PURE__ */ new Set();
        let followers = /* @__PURE__ */ new Set();
        if (batches.length) {
          try {
            [following, followers] = await Promise.all([
              loadEdges("following_id", "following_id"),
              loadEdges("follower_id", "follower_id")
            ]);
          } catch (error) {
            console.warn("Could not read all follow states for the likes list:", error);
            followStatusNotice = translate("Follow status could not be loaded. You can still try to follow someone.");
          }
        }
        postLikerState = { postId, rows: uniqueLikes, profiles: profileMap, following, followers };
        renderPostLikerRows();
        status.textContent = followStatusNotice || translate("Chat is available when you follow each other.");
      } catch (error) {
        console.error("Could not load the people who liked this post:", error);
        postLikerState = { postId, rows: [], profiles: /* @__PURE__ */ new Map(), following: /* @__PURE__ */ new Set(), followers: /* @__PURE__ */ new Set() };
        status.textContent = "".concat(translate("Could not load people who liked this post:"), " ").concat(error.message);
      }
    }
    $("postLikersClose").addEventListener("click", () => $("postLikersDialog").close());
    async function handlePostAction(event) {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i;
      const video = event.target.closest("video.reel-video");
      if (video && !event.target.closest("button")) {
        const now = Date.now();
        const point = { time: now, x: event.clientX, y: event.clientY };
        const previousTap = reelLastTapByVideo.get(video);
        const isDoubleTap = previousTap && now - previousTap.time < 320 && Math.hypot(point.x - previousTap.x, point.y - previousTap.y) < 64;
        if (isDoubleTap) {
          reelLastTapByVideo.delete(video);
          const card = video.closest(".reel-card");
          const burst = card == null ? void 0 : card.querySelector(".reel-like-burst");
          if (burst) {
            burst.classList.remove("play");
            void burst.offsetWidth;
            burst.classList.add("play");
            window.setTimeout(() => burst.classList.remove("play"), 850);
          }
          const likeButton = card == null ? void 0 : card.querySelector('button[data-action="reaction"]');
          if (likeButton && !likeButton.classList.contains("is-on")) likeButton.click();
        } else {
          reelLastTapByVideo.set(video, point);
          if (video.paused) video.play().catch((error) => console.warn("Reel playback was blocked:", error));
          else video.pause();
        }
        return;
      }
      const button2 = event.target.closest("button[data-action]");
      if (!button2) return;
      const postId = button2.dataset.id;
      const action = button2.dataset.action;
      if (action === "show-likers") {
        void openPostLikers(postId);
        return;
      }
      if (action === "media-prev" || action === "media-next") {
        const carousel = button2.closest("[data-media-carousel]");
        const track = carousel == null ? void 0 : carousel.querySelector(".post-media-track");
        if (track) track.scrollBy({ left: (action === "media-next" ? 1 : -1) * track.clientWidth, behavior: "smooth" });
        return;
      }
      if (action === "toggle-video-mute") {
        const video2 = ((_a = button2.closest(".post-video-wrap")) == null ? void 0 : _a.querySelector("video")) || ((_b = button2.closest(".reel-card")) == null ? void 0 : _b.querySelector("video"));
        if (!video2) return;
        video2.muted = !video2.muted;
        if (video2.matches("#reelsList video.reel-video")) {
          reelsMuted = video2.muted;
          document.querySelectorAll("#reelsList video.reel-video").forEach((reel) => {
            reel.muted = reelsMuted;
            syncReelMuteControl(reel);
          });
          if (!video2.muted && video2.paused) {
            video2.play().catch((error) => console.warn("Reel playback with sound was blocked:", error));
          }
          return;
        }
        const label = translate(video2.muted ? "Unmute video" : "Mute video");
        button2.textContent = video2.muted ? "🔇" : "🔊";
        button2.setAttribute("aria-label", label);
        button2.setAttribute("aria-pressed", String(!video2.muted));
        button2.title = label;
        return;
      }
      if (action === "post-menu") {
        const article = button2.closest("article.ig-post");
        if (article) openPostMenu(article);
        return;
      }
      if (action === "share-post") {
        await shareFeedPost(
          postId,
          button2.dataset.author,
          button2.dataset.text,
          ((_c = button2.closest(".ig-post")) == null ? void 0 : _c.dataset.audience) || ""
        );
        return;
      }
      if (action === "save-post") {
        const saved = toggleSavedPost(postId, button2.dataset.author, button2.dataset.snippet, button2.dataset.created);
        button2.classList.toggle("is-on", saved);
        button2.setAttribute("aria-pressed", String(saved));
        setStatus("feedStatus", saved ? translate("Saved. Open it again in More, Saved posts.") : translate("Removed from your saved posts."), "success");
        return;
      }
      if (action === "expand-caption") {
        (_d = button2.closest(".ig-post-caption")) == null ? void 0 : _d.classList.toggle("open");
        return;
      }
      if (action === "toggle-comments") {
        const thread = (_e = button2.closest("article.ig-post")) == null ? void 0 : _e.querySelector(".ig-comments");
        if (!thread) return;
        const open = !thread.classList.toggle("hidden");
        button2.setAttribute("aria-expanded", String(open));
        button2.textContent = open ? translate("Hide comments") : button2.dataset.label;
        return;
      }
      if (action === "focus-comment") {
        if (!requirePaidMode("feedStatus")) ;
        const article = button2.closest("article.ig-post");
        if (article == null ? void 0 : article.classList.contains("reel-card")) {
          if (article.classList.contains("reel-comments-open")) {
            article.classList.remove("reel-comments-open");
            openReelCommentsPostId = null;
            return;
          }
          openReelCommentsPostId = postId;
          article.classList.add("reel-comments-open");
        }
        const form = article == null ? void 0 : article.querySelector('.comment-form[data-post-id="'.concat(CSS.escape(postId), '"]'));
        (_f = form == null ? void 0 : form.querySelector("input")) == null ? void 0 : _f.focus();
        return;
      }
      if (action === "close-reel-comments") {
        (_g = button2.closest(".reel-card")) == null ? void 0 : _g.classList.remove("reel-comments-open");
        openReelCommentsPostId = null;
        return;
      }
      if (action === "reel-more") {
        const current = button2.closest(".reel-card");
        const next = (_i = (_h = current == null ? void 0 : current.nextElementSibling) == null ? void 0 : _h.closest) == null ? void 0 : _i.call(_h, ".reel-card");
        if (next) next.scrollIntoView({ behavior: "smooth", block: "start" });
        else setStatus("reelsStatus", translate("You’re all caught up. Check back for new Reels."));
        return;
      }
      if (action === "reel-replay") {
        const card = button2.closest(".reel-card");
        const video2 = card == null ? void 0 : card.querySelector("video");
        if (video2) {
          video2.currentTime = 0;
          card.classList.remove("ended");
          video2.play().catch((error) => console.warn("Reel replay was blocked:", error));
        }
        return;
      }
      if (action === "reel-repost" || action === "repost") {
        if (!requirePaidMode("feedStatus")) ;
        const inReels = action === "reel-repost";
        const wasReposted = button2.classList.contains("is-on");
        const countElement = button2.querySelector(".reel-action-count, .ig-count");
        const previousCount = Number((countElement == null ? void 0 : countElement.textContent) || 0);
        const nextReposted = !wasReposted;
        button2.classList.toggle("is-on", nextReposted);
        button2.setAttribute("aria-pressed", String(nextReposted));
        if (countElement) countElement.textContent = String(Math.max(0, previousCount + (nextReposted ? 1 : -1)) || "");
        button2.disabled = true;
        try {
          const { data: existing, error: findError } = await supabase2.from("post_reposts").select("post_id").eq("post_id", postId).eq("user_id", currentUser.id).maybeSingle();
          if (findError) throw findError;
          const result = nextReposted ? existing ? { error: null } : await supabase2.from("post_reposts").insert({ post_id: postId, user_id: currentUser.id }) : existing ? await supabase2.from("post_reposts").delete().eq("post_id", postId).eq("user_id", currentUser.id) : { error: null };
          if (result.error) throw result.error;
          await loadFeed();
        } catch (error) {
          button2.classList.toggle("is-on", wasReposted);
          button2.setAttribute("aria-pressed", String(wasReposted));
          if (countElement) countElement.textContent = String(previousCount || "");
          const missingRepostTable = isMissingSchemaObject(error) && /post_reposts/i.test(error.message || "");
          if (missingRepostTable) {
            setStatus(inReels ? "reelsStatus" : "feedStatus", "Reposts need the latest database migration. Apply supabase/migrations/20261124000001_reels_reposts.sql to the Campus Connect Supabase project.", "error");
          } else {
            alert("Could not update repost: " + error.message);
          }
        } finally {
          button2.disabled = false;
        }
        return;
      }
      if (action === "reaction") {
        if (!requirePaidMode("feedStatus")) ;
        const wasLiked = button2.classList.contains("is-on");
        const countElement = button2.querySelector(".reel-action-count, .ig-count");
        const previousCount = Number((countElement == null ? void 0 : countElement.textContent) || 0);
        button2.classList.toggle("is-on", !wasLiked);
        button2.setAttribute("aria-pressed", String(!wasLiked));
        if (countElement) countElement.textContent = String(Math.max(0, previousCount + (wasLiked ? -1 : 1)) || "");
        button2.disabled = true;
        try {
          const { data: existing, error: findError } = await supabase2.from("post_reactions").select("reaction").eq("post_id", postId).eq("user_id", currentUser.id).maybeSingle();
          if (findError) throw findError;
          if ((existing == null ? void 0 : existing.reaction) === button2.dataset.reaction) {
            const { error } = await supabase2.from("post_reactions").delete().eq("post_id", postId).eq("user_id", currentUser.id);
            if (error) throw error;
          } else if (existing) {
            const { error } = await supabase2.from("post_reactions").update({ reaction: button2.dataset.reaction }).eq("post_id", postId).eq("user_id", currentUser.id);
            if (error) throw error;
          } else {
            const { error } = await supabase2.from("post_reactions").insert({
              post_id: postId,
              user_id: currentUser.id,
              reaction: button2.dataset.reaction
            });
            if (error) throw error;
          }
          await loadFeed();
        } catch (error) {
          button2.classList.toggle("is-on", wasLiked);
          button2.setAttribute("aria-pressed", String(wasLiked));
          if (countElement) countElement.textContent = String(previousCount || "");
          alert("Could not update reaction: " + error.message);
        } finally {
          button2.disabled = false;
        }
      }
    }
    $("feed").addEventListener("click", handlePostAction);
    $("reelsList").addEventListener("click", handlePostAction);
    $("feed").addEventListener("scroll", (event) => {
      var _a, _b;
      const track = (_b = (_a = event.target).closest) == null ? void 0 : _b.call(_a, ".post-media-track");
      if (!track) return;
      const carousel = track.closest("[data-media-carousel]");
      const slides = [...track.querySelectorAll(".post-media-slide")];
      if (!carousel || !slides.length) return;
      const index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
      const count = carousel.querySelector(".post-media-count");
      if (count) count.textContent = "".concat(index + 1, " / ").concat(slides.length);
      carousel.querySelectorAll(".post-media-dots i").forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === index));
      slides.forEach((slide, slideIndex) => {
        var _a2;
        if (slideIndex !== index) (_a2 = slide.querySelector("video")) == null ? void 0 : _a2.pause();
      });
    }, true);
    $("postMenuCancel").addEventListener("click", () => $("postMenuDialog").close());
    $("youSavedClose").addEventListener("click", () => hideYouSheets(""));
    async function handlePostComment(event) {
      const form = event.target.closest(".comment-form");
      if (!form) return;
      event.preventDefault();
      const input = form.querySelector('input[name="comment"]');
      const content = input.value.trim();
      if (!content) return;
      if (!confirmContentWarning(content)) return;
      if (!requirePaidMode("feedStatus")) ;
      const { error } = await supabase2.from("comments").insert({
        post_id: form.dataset.postId,
        user_id: currentUser.id,
        content
      });
      if (error) {
        alert("Could not add comment: " + error.message);
        return;
      }
      await loadFeed();
    }
    $("feed").addEventListener("submit", handlePostComment);
    $("reelsList").addEventListener("submit", handlePostComment);
    const authParams = new URLSearchParams(window.location.hash.slice(1));
    const queryParams = new URLSearchParams(window.location.search);
    const authError = authParams.get("error_description") || authParams.get("error") || queryParams.get("error_description") || queryParams.get("error");
    if (authError) {
      setStatus("loginStatus", authError, "error");
      window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
    }
    supabase2.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && (session == null ? void 0 : session.user) && readPasswordRecovery()) openRecoveryDialog();
    });
    const wantsRecovery = authParams.get("type") === "recovery" || queryParams.get("type") === "recovery" || readPasswordRecovery();
    const savedBoot = readOfflineUser();
    if (savedBoot && !wantsRecovery) {
      const loadsOk = await startApp(savedBoot, { offline: !navigator.onLine });
      const { watchNotificationChatTap } = await __vitePreload(async () => {
        const { watchNotificationChatTap: watchNotificationChatTap2 } = await import("./chat-organize-bRdRge5-.js").then((n) => n.aK);
        return { watchNotificationChatTap: watchNotificationChatTap2 };
      }, true ? __vite__mapDeps([11,12,2,3,1,13,14]) : void 0);
      void watchNotificationChatTap((peerId) => {
        window.location.href = "/messages.html?chat=".concat(peerId);
      });
      void resolveBootUser(supabase2).then((boot) => {
        if (boot.user && boot.user.id !== savedBoot.id) {
          forgetSignedInDevice(savedBoot.id);
          window.location.reload();
          return;
        }
        if (boot.user) {
          currentUser = boot.user;
          if (!boot.offline && (!loadsOk || offlineMode)) {
            reconnectAfterOffline();
          } else {
            offlineMode = boot.offline;
            setOfflineBanner(boot.offline);
          }
          return;
        }
        if (boot.offline) {
          offlineMode = true;
          setOfflineBanner(true);
          return;
        }
        forgetSignedInDevice(savedBoot.id);
        window.location.reload();
      });
    } else {
      const boot = await resolveBootUser(supabase2);
      if (boot.error && !boot.user) {
        setStatus("loginStatus", explainAuthError(boot.error, "restore your session"), "error");
      } else if (boot.user) {
        if (!boot.offline && wantsRecovery) {
          openRecoveryDialog();
        } else {
          await startApp(boot.user, { offline: boot.offline });
          const { watchNotificationChatTap } = await __vitePreload(async () => {
            const { watchNotificationChatTap: watchNotificationChatTap2 } = await import("./chat-organize-bRdRge5-.js").then((n) => n.aK);
            return { watchNotificationChatTap: watchNotificationChatTap2 };
          }, true ? __vite__mapDeps([11,12,2,3,1,13,14]) : void 0);
          void watchNotificationChatTap((peerId) => {
            window.location.href = "/messages.html?chat=".concat(peerId);
          });
        }
      }
    }
  } catch (error) {
    console.error("Campus Connect could not start:", error);
    const status = document.getElementById("loginStatus");
    status.textContent = error.message || "Campus Connect could not start. Check the app configuration.";
    status.className = "status error";
  }
})();
export {
  __vite_legacy_guard
};

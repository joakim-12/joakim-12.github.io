const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/media-Bc4h7MV7.js","assets/_commonjsHelpers-DWwsNxpa.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./preload-helper-BsroaPdf.js";
import { s as supabase } from "./supabase-D6o4bOde.js";
import { t as translate, f as showSetupCard } from "./offline-banner-WF-gBRW1.js";
import { i as isMissingSchemaObject } from "./profile-identity-DicoBvRH.js";
const CREDENTIAL_FOLDER = "lecturer-credentials";
const PROFILE_COLUMNS = "role, verification_status, requested_role, staff_id_number, employment_status";
const SELECT_ORDER = "created_at";
const DOCUMENTS = [
  {
    number: "national_id_number",
    path: "national_id_path",
    label: "National ID number",
    photo: "Photo of your National ID",
    pattern: /^[0-9]{5,12}$/,
    inputmode: "numeric",
    maxlength: 12
  },
  {
    number: "staff_id_number",
    path: "staff_id_path",
    label: "Staff ID card number",
    photo: "Photo of your staff ID card",
    pattern: /^[A-Za-z0-9][-./ A-Za-z0-9]{2,31}$/,
    inputmode: "text",
    maxlength: 32
  },
  {
    number: "introduction_letter_number",
    path: "introduction_letter_path",
    label: "Registration number on the letter of introduction",
    photo: "Photo of the letter of introduction",
    pattern: /^[A-Za-z0-9][-./ A-Za-z0-9]{2,47}$/,
    inputmode: "text",
    maxlength: 48
  }
];
const REASONS = {
  pending: {
    title: "Waiting for an admin",
    body: "Your documents are with an admin. As soon as they approve them, your lecturer account opens."
  },
  rejected: {
    title: "The documents were not accepted",
    body: "An admin looked at your documents and could not accept them. Send a new set, or ask the app owner why."
  },
  passive: {
    title: "You are no longer on the staff list",
    body: "Your record was set to passive, so the university system is closed to you. Back at Kabarak? Send a NEW staff ID card, because the old one stays retired."
  },
  documents: {
    title: "Prove you are a lecturer",
    body: "A lecturer must show a National ID, a staff ID card, and the registration number on the letter of introduction. Until an admin approves them, the university system stays closed."
  }
};
let gate = null;
let form = null;
let formOpen = false;
function injectStyles() {
  if (document.getElementById("staff-gate-styles")) return;
  const style = document.createElement("style");
  style.id = "staff-gate-styles";
  style.textContent = "\n.staff-gate{\n  position:fixed;inset:0;z-index:3000;display:grid;place-items:center;padding:18px;\n  background:var(--background, var(--page, #f0f2f5));overflow:auto;\n}\n.staff-gate-card{\n  width:min(430px,100%);padding:22px 20px;border-radius:18px;\n  background:var(--surface, var(--panel, #fff));\n  border:1px solid var(--border, #e9edef);\n  color:var(--text, #111b21);box-shadow:0 12px 30px rgb(0 0 0 / 12%);\n}\n.staff-gate-mark{font-size:34px;line-height:1;margin:0 0 10px}\n.staff-gate-title{margin:0 0 8px;font-size:19px;font-weight:800}\n.staff-gate-body{margin:0 0 16px;font-size:14px;line-height:1.55;color:var(--muted, #667781)}\n.staff-gate-actions{display:flex;flex-wrap:wrap;gap:8px}\n.staff-gate-actions button{flex:1 1 auto;min-width:140px}\n.staff-gate-primary{background:var(--primary, #00a884);border:none;color:#04150f;font-weight:800}\n.staff-gate-note{margin:14px 0 0;font-size:12.5px;line-height:1.5;color:var(--muted, #667781)}\n.staff-credentials{padding:0;border:none;max-width:min(460px,94vw);width:100%}\n.staff-credentials::backdrop{background:rgb(0 0 0 / 55%)}\n.staff-credentials-inner{padding:18px 18px 16px;background:var(--surface, var(--panel, #fff));color:var(--text, #111b21)}\n.staff-credentials h2{margin:0 0 4px;font-size:18px;font-weight:800}\n.staff-credentials p{margin:0 0 14px;font-size:13px;line-height:1.5;color:var(--muted, #667781)}\n.staff-doc{margin:0 0 14px;padding:12px;border-radius:12px;background:color-mix(in srgb, var(--primary, #00a884) 8%, transparent);border:1px solid var(--border, #e9edef)}\n.staff-doc-label{display:block;margin:0 0 6px;font-size:13px;font-weight:700}\n.staff-doc input[type=text]{width:100%;margin-bottom:8px}\n.staff-doc-file{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted, #667781)}\n.staff-doc-file input{flex:1 1 auto;min-width:0;font-size:12px}\n.staff-credentials-actions{display:flex;gap:8px;margin-top:6px}\n.staff-credentials-actions button{flex:1 1 auto}\n.staff-credentials-status{margin:12px 0 0;font-size:12.5px;line-height:1.5;color:var(--muted, #667781);overflow-wrap:anywhere}\n.staff-credentials-status.error{color:#e1306c}\nbody.dark .staff-gate,body.dark-mode .staff-gate{background:#0b141a}\nbody.dark .staff-gate-card,body.dark-mode .staff-gate-card,body.dark .staff-credentials-inner,body.dark-mode .staff-credentials-inner{\n  background:#111b21;border-color:#2f3b40;color:#e9edef;\n}\n";
  document.head.appendChild(style);
}
function lockReason(profile, submission) {
  if (!profile || profile.verification_status === void 0) return null;
  if (profile.role === "admin") return null;
  if (profile.role !== "student" && profile.employment_status === "passive") return "passive";
  if (profile.verification_status === "rejected") return "rejected";
  if (profile.role === "lecturer" && (!profile.staff_id_number || profile.verification_status !== "approved")) {
    return (submission == null ? void 0 : submission.status) === "pending" ? "pending" : "documents";
  }
  if (profile.requested_role === "lecturer" && profile.verification_status === "pending") {
    return (submission == null ? void 0 : submission.status) === "pending" ? "pending" : "documents";
  }
  return null;
}
async function loadMyStaffState() {
  var _a;
  const { data } = await supabase.auth.getSession();
  const user = (_a = data == null ? void 0 : data.session) == null ? void 0 : _a.user;
  if (!user) return null;
  const { data: profile, error } = await supabase.from("profiles").select(PROFILE_COLUMNS).eq("id", user.id).maybeSingle();
  if (error) {
    return isMissingSchemaObject(error) ? null : { error };
  }
  if (!profile) return null;
  const { data: submissions } = await supabase.from("lecturer_submissions").select("status, review_note, staff_id_number, created_at").eq("user_id", user.id).order(SELECT_ORDER, { ascending: false }).limit(1);
  const submission = (submissions == null ? void 0 : submissions[0]) || null;
  return { profile, submission, reason: lockReason(profile, submission) };
}
function closeGate() {
  gate == null ? void 0 : gate.remove();
  gate = null;
}
async function withdrawToStudent(button, card) {
  var _a, _b;
  const { data } = await supabase.auth.getSession();
  const userId = (_b = (_a = data == null ? void 0 : data.session) == null ? void 0 : _a.user) == null ? void 0 : _b.id;
  if (!userId) return;
  let status = card.querySelector(".staff-withdraw-status");
  if (!status) {
    status = document.createElement("p");
    status.className = "staff-withdraw-status staff-credentials-status";
    card.appendChild(status);
  }
  button.disabled = true;
  status.classList.remove("error");
  status.textContent = translate("Switching you to a student account…");
  const { error } = await supabase.from("profiles").update({ requested_role: "" }).eq("id", userId);
  if (error) {
    button.disabled = false;
    status.classList.add("error");
    status.textContent = translate("Could not switch you. Try again.");
    return;
  }
  await ensureStaffAccess();
}
async function signOutEverywhere() {
  try {
    await supabase.auth.signOut();
  } finally {
    window.location.assign("/");
  }
}
function buildGate(state) {
  var _a, _b, _c;
  const copy = REASONS[state.reason] || REASONS.documents;
  const wrap = document.createElement("div");
  wrap.className = "staff-gate";
  wrap.setAttribute("role", "dialog");
  wrap.setAttribute("aria-modal", "true");
  wrap.setAttribute("aria-label", translate(copy.title));
  const card = document.createElement("div");
  card.className = "staff-gate-card";
  const mark = document.createElement("p");
  mark.className = "staff-gate-mark";
  mark.textContent = state.reason === "pending" ? "⏳" : "🔒";
  const title = document.createElement("h2");
  title.className = "staff-gate-title";
  title.textContent = translate(copy.title);
  const body = document.createElement("p");
  body.className = "staff-gate-body";
  body.textContent = translate(copy.body);
  const actions = document.createElement("div");
  actions.className = "staff-gate-actions";
  if (state.reason !== "pending") {
    const send = document.createElement("button");
    send.type = "button";
    send.className = "staff-gate-primary";
    send.textContent = translate("Send my documents");
    send.addEventListener("click", () => openCredentialForm());
    actions.appendChild(send);
  }
  if (((_a = state.profile) == null ? void 0 : _a.role) === "student") {
    const asStudent = document.createElement("button");
    asStudent.type = "button";
    asStudent.className = "staff-gate-primary";
    asStudent.textContent = translate("Continue as a Student");
    asStudent.addEventListener("click", () => void withdrawToStudent(asStudent, card));
    actions.appendChild(asStudent);
  }
  const refresh = document.createElement("button");
  refresh.type = "button";
  refresh.textContent = translate("Check again");
  refresh.addEventListener("click", async () => {
    refresh.textContent = translate("Checking…");
    await ensureStaffAccess();
  });
  const out = document.createElement("button");
  out.type = "button";
  out.textContent = translate("Sign out");
  out.addEventListener("click", () => void signOutEverywhere());
  actions.append(refresh, out);
  card.append(mark, title, body, actions);
  if (state.reason === "pending" && ((_b = state.submission) == null ? void 0 : _b.staff_id_number)) {
    const note = document.createElement("p");
    note.className = "staff-gate-note";
    note.textContent = "".concat(translate("Staff ID card"), ": ").concat(state.submission.staff_id_number);
    card.appendChild(note);
  }
  if (((_c = state.submission) == null ? void 0 : _c.status) === "rejected" && state.submission.review_note) {
    const note = document.createElement("p");
    note.className = "staff-gate-note";
    note.textContent = "".concat(translate("The admin wrote:"), " ").concat(state.submission.review_note);
    card.appendChild(note);
  }
  wrap.appendChild(card);
  return wrap;
}
function buildForm() {
  const dialog = document.createElement("dialog");
  dialog.className = "staff-credentials";
  dialog.setAttribute("aria-label", translate("Send my documents"));
  const inner = document.createElement("div");
  inner.className = "staff-credentials-inner";
  const title = document.createElement("h2");
  title.textContent = translate("Send my documents");
  const intro = document.createElement("p");
  intro.textContent = translate("Type the number exactly as it is printed, then add a clear photo of each one. An admin reads them.");
  const fields = [];
  for (const doc of DOCUMENTS) {
    const block = document.createElement("div");
    block.className = "staff-doc";
    const label = document.createElement("label");
    label.className = "staff-doc-label";
    label.textContent = translate(doc.label);
    const numberInput = document.createElement("input");
    numberInput.type = "text";
    numberInput.inputMode = doc.inputmode;
    numberInput.maxLength = doc.maxlength;
    numberInput.autocomplete = "off";
    numberInput.required = true;
    label.htmlFor = numberInput.id = "staff-".concat(doc.number);
    const fileRow = document.createElement("div");
    fileRow.className = "staff-doc-file";
    const fileLabel = document.createElement("label");
    fileLabel.textContent = translate(doc.photo);
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*,application/pdf";
    fileInput.capture = "environment";
    fileInput.required = true;
    fileLabel.htmlFor = fileInput.id = "staff-".concat(doc.path);
    fileRow.append(fileLabel, fileInput);
    block.append(label, numberInput, fileRow);
    inner.appendChild(block);
    fields.push({ doc, numberInput, fileInput });
  }
  const actions = document.createElement("div");
  actions.className = "staff-credentials-actions";
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.textContent = translate("Cancel");
  cancel.addEventListener("click", () => dialog.close());
  const send = document.createElement("button");
  send.type = "submit";
  send.className = "staff-gate-primary";
  send.textContent = translate("Send to an admin");
  actions.append(cancel, send);
  const status = document.createElement("p");
  status.className = "staff-credentials-status";
  const formElement = document.createElement("form");
  formElement.append(inner, actions, status);
  formElement.addEventListener("submit", (event) => {
    event.preventDefault();
    void sendDocuments({ formElement, send, status, fields });
  });
  dialog.appendChild(formElement);
  dialog.addEventListener("close", () => {
    formOpen = false;
    dialog.remove();
    if (form === dialog) form = null;
  });
  return dialog;
}
async function sendDocuments({ formElement, send, status, fields }) {
  var _a, _b, _c, _d;
  for (const { doc, numberInput, fileInput } of fields) {
    numberInput.value = numberInput.value.trim();
    if (!doc.pattern.test(numberInput.value)) {
      status.classList.remove("error");
      status.textContent = "".concat(translate("Check this number:"), " ").concat(translate(doc.label));
      status.classList.add("error");
      numberInput.focus();
      return;
    }
    if (!((_a = fileInput.files) == null ? void 0 : _a[0])) {
      status.textContent = translate("Choose a photo of every document.");
      status.classList.add("error");
      fileInput.focus();
      return;
    }
  }
  const { data } = await supabase.auth.getSession();
  const userId = (_c = (_b = data == null ? void 0 : data.session) == null ? void 0 : _b.user) == null ? void 0 : _c.id;
  if (!userId) return;
  const { uploadCampusMedia } = await __vitePreload(async () => {
    const { uploadCampusMedia: uploadCampusMedia2 } = await import("./media-Bc4h7MV7.js");
    return { uploadCampusMedia: uploadCampusMedia2 };
  }, true ? __vite__mapDeps([0,1]) : void 0);
  status.classList.remove("error");
  send.disabled = true;
  const paths = [];
  try {
    for (let index = 0; index < fields.length; index += 1) {
      const { doc, fileInput } = fields[index];
      status.textContent = "".concat(translate("Uploading"), " ").concat(translate(doc.photo), "…");
      paths[index] = await uploadCampusMedia(
        supabase,
        userId,
        fileInput.files[0],
        () => {
        },
        "campus-private-media",
        "".concat(CREDENTIAL_FOLDER, "/")
      );
    }
    status.textContent = translate("Sending to an admin…");
    const payload = {};
    fields.forEach(({ doc, numberInput }, index) => {
      payload[doc.number] = numberInput.value;
      payload[doc.path] = paths[index];
    });
    const { error } = await supabase.rpc("submit_lecturer_credentials", payload);
    if (error) throw error;
    (_d = formElement.closest("dialog")) == null ? void 0 : _d.close();
    await ensureStaffAccess();
  } catch (error) {
    send.disabled = false;
    status.classList.add("error");
    if (isMissingSchemaObject(error)) {
      status.textContent = translate("This account cannot send documents yet: the university records are not set up. Use Finish setup.");
      showSetupCard({
        target: status,
        reason: translate("The staff records need one database update before a lecturer can be verified."),
        position: "before"
      });
    } else {
      status.textContent = (error == null ? void 0 : error.message) || translate("Could not send your documents. Try again.");
    }
  }
}
function openCredentialForm() {
  var _a;
  injectStyles();
  if ((form == null ? void 0 : form.isConnected) && formOpen) {
    (_a = form.querySelector("input")) == null ? void 0 : _a.focus();
    return;
  }
  form = buildForm();
  document.body.appendChild(form);
  formOpen = true;
  form.showModal();
}
async function ensureStaffAccess() {
  const state = await loadMyStaffState();
  if (!state || state.error) return state;
  if (!state.reason) {
    closeGate();
    return state;
  }
  injectStyles();
  closeGate();
  gate = buildGate(state);
  document.body.appendChild(gate);
  return state;
}
export {
  ensureStaffAccess as e
};

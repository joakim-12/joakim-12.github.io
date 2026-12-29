import { t as translate } from "./offline-banner-WF-gBRW1.js";
const ANONYMOUS_NAME = "Student";
const ROLE_LABELS = {
  student: "Student",
  lecturer: "Lecturer",
  security: "Security staff",
  chaplain: "Chaplain",
  dean: "Dean",
  school_dean: "School / faculty dean",
  provost: "Provost",
  vice_chancellor: "Vice chancellor",
  finance_manager: "Finance manager",
  housing_officer: "Hostel / housing officer",
  member: "Outside the university",
  community: "Community member",
  admin: "Admin"
};
const PLACEHOLDER_SVG_PATHS = [
  ["circle", { cx: "12", cy: "8", r: "3.5" }],
  ["path", { d: "M4.5 20a7.5 7.5 0 0 1 15 0" }]
];
function memberDisplayName(member) {
  var _a;
  const handle = (_a = member == null ? void 0 : member.username) == null ? void 0 : _a.trim();
  return handle ? "@".concat(handle) : ANONYMOUS_NAME;
}
function memberRole(member) {
  const role = member == null ? void 0 : member.role;
  return role === "lecturer" || role === "security" || role === "chaplain" ? role : "";
}
let roleColumnAvailable = true;
function roleColumn() {
  return roleColumnAvailable ? ", role, staff_titles" : "";
}
function isMissingSchemaObject(error) {
  const code = String((error == null ? void 0 : error.code) || "");
  if (["42703", "42P01", "PGRST202", "PGRST204", "PGRST205"].includes(code)) return true;
  const message = String((error == null ? void 0 : error.message) || "");
  return /does not exist|could not find the|did not find an image|schema cache/i.test(message);
}
function noteMissingRoleColumn(error) {
  if (!roleColumnAvailable) return false;
  if (isMissingSchemaObject(error)) roleColumnAvailable = false;
  return true;
}
function roleName(role) {
  const label = ROLE_LABELS[role];
  return label ? translate(label) : "";
}
function roleLabel(member) {
  return roleName(memberRole(member));
}
function appendRoleBadge(container, member) {
  const label = roleLabel(member);
  if (label) {
    const badge = document.createElement("span");
    badge.className = "role-badge ".concat(memberRole(member));
    badge.textContent = label;
    container.appendChild(badge);
  }
  for (const title of Array.isArray(member == null ? void 0 : member.staff_titles) ? member.staff_titles : []) {
    const titleText = roleName(title);
    if (!titleText) continue;
    const badge = document.createElement("span");
    badge.className = "role-badge staff-title-badge ".concat(title);
    badge.textContent = titleText;
    container.appendChild(badge);
  }
}
function buildPlaceholder() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  for (const [tag, attributes] of PLACEHOLDER_SVG_PATHS) {
    const shape = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [name, value] of Object.entries(attributes)) {
      shape.setAttribute(name, value);
    }
    svg.appendChild(shape);
  }
  return svg;
}
function setMemberAvatar(container, member) {
  container.replaceChildren();
  const url = typeof (member == null ? void 0 : member.avatar_url) === "string" ? member.avatar_url.trim() : "";
  if (/^https:\/\//.test(url)) {
    const image = document.createElement("img");
    image.src = url;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      if (image.parentElement === container) container.replaceChildren(buildPlaceholder());
    }, { once: true });
    container.appendChild(image);
    return;
  }
  container.appendChild(buildPlaceholder());
}
export {
  appendRoleBadge as a,
  memberRole as b,
  roleColumn as c,
  isMissingSchemaObject as i,
  memberDisplayName as m,
  noteMissingRoleColumn as n,
  roleName as r,
  setMemberAvatar as s
};

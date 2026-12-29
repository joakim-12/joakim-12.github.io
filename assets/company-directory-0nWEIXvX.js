import { i as isMissingSchemaObject } from "./profile-identity-DicoBvRH.js";
import { r as readSnapshot, a as saveSnapshot, s as snapshotKey } from "./offline-store-DjoQFWCz.js";
const DATABASE_NAME = "campus-connect-offline-profile";
const STORE_NAME = "pending-profiles";
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE_NAME, { keyPath: "userId" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("The offline profile store is blocked by another tab."));
  });
}
async function withStore(mode, operation) {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, mode);
      const request = operation(transaction.objectStore(STORE_NAME));
      transaction.oncomplete = () => resolve(request == null ? void 0 : request.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error || new Error("The offline profile update could not be saved."));
    });
  } finally {
    database.close();
  }
}
async function savePendingProfile(userId, profile, avatarFile) {
  const existing = avatarFile ? null : await loadPendingProfile(userId);
  return withStore("readwrite", (store) => store.put({
    userId,
    profile,
    avatarFile: avatarFile || (existing == null ? void 0 : existing.avatarFile) || null,
    savedAt: Date.now()
  }));
}
function loadPendingProfile(userId) {
  return withStore("readonly", (store) => store.get(userId));
}
function clearPendingProfile(userId) {
  return withStore("readwrite", (store) => store.delete(userId));
}
function missingColumnName(error) {
  const message = String((error == null ? void 0 : error.message) || "");
  const postgres = /column\s+"?([\w.]+)"?\s+(?:of\s+relation.*)?does not exist/i.exec(message);
  if (postgres) return postgres[1].split(".").pop();
  const postgrest = /find the '?([\w.]+)'? property/i.exec(message);
  return postgrest ? postgrest[1].split(".").pop() : "";
}
async function syncPendingProfile(supabase, userId, uploadAvatar, onProgress = () => {
}) {
  const queued = await withStore("readonly", (store) => store.get(userId));
  if (!queued) return null;
  const avatarUrl = queued.avatarFile ? await uploadAvatar(queued.avatarFile, onProgress) : queued.profile.avatar_url;
  const payload = { ...queued.profile, avatar_url: avatarUrl };
  if (payload.company_role === "") payload.company_role = null;
  let result = await supabase.from("profiles").update(payload).eq("id", userId).select().single();
  while (result.error && isMissingSchemaObject(result.error)) {
    const column = missingColumnName(result.error);
    if (!column || !(column in payload)) break;
    delete payload[column];
    result = await supabase.from("profiles").update(payload).eq("id", userId).select().single();
  }
  if (result.error) throw result.error;
  await clearPendingProfile(userId);
  return result.data;
}
const MISSING_CODES = ["42P01", "42703", "42883", "42501", "PGRST202", "PGRST204", "PGRST205", "PGRST301"];
const DIRECTORY_TTL_MS = 5 * 60 * 1e3;
const DIRECTORY_SNAPSHOT = snapshotKey("shared", "companies");
let cache = null;
let cacheLoadedAt = 0;
let directoryMissing = false;
function clearCompanyDirectory() {
  cache = null;
  cacheLoadedAt = 0;
  directoryMissing = false;
}
function isCompanyDirectoryMissing() {
  return directoryMissing;
}
function isMissingDirectory(error) {
  return MISSING_CODES.includes(String((error == null ? void 0 : error.code) || "")) || /companies.*(does not exist|not found|relation)|could not find the|schema cache/i.test(String((error == null ? void 0 : error.message) || ""));
}
function normalizeCompanyName(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
}
async function loadCompanyDirectory(supabase, { force = false } = {}) {
  if (!force && cache && Date.now() - cacheLoadedAt < DIRECTORY_TTL_MS) return cache;
  const { data, error } = await supabase.from("companies").select("id, name, country, city, industry, website, note").order("name", { ascending: true }).limit(2e3);
  if (error) {
    console.warn("Company directory is unavailable:", error);
    const saved = await readSnapshot(DIRECTORY_SNAPSHOT);
    if (saved == null ? void 0 : saved.length) {
      cache = saved;
      cacheLoadedAt = Date.now();
      directoryMissing = false;
      return cache;
    }
    cache = null;
    directoryMissing = isMissingDirectory(error);
    return null;
  }
  directoryMissing = false;
  cache = (data || []).map((company) => ({
    ...company,
    key: normalizeCompanyName(company.name)
  }));
  cacheLoadedAt = Date.now();
  if (cache.length) void saveSnapshot(DIRECTORY_SNAPSHOT, cache);
  return cache;
}
function searchDirectory(rows, query, limit = 60) {
  const needle = normalizeCompanyName(query);
  if (!needle) return (rows || []).slice(0, limit);
  return (rows || []).filter((company) => {
    const haystack = [company.name, company.country, company.city, company.industry].map((value) => normalizeCompanyName(value));
    return haystack.some((item) => item && (item.includes(needle) || needle.includes(item)));
  }).slice(0, limit);
}
async function addCompany(supabase, { name, country = "", city = "", industry = "", website = "", addedBy }) {
  const cleanName = String(name || "").trim().slice(0, 120);
  if (cleanName.length < 2) {
    return { ok: false, message: "Enter the company name as it appears on its letterhead." };
  }
  const cleanWebsite = String(website || "").trim();
  if (cleanWebsite && !/^https:\/\//i.test(cleanWebsite)) {
    return { ok: false, message: "A website has to start with https:// so nobody is sent to a look-alike page." };
  }
  const { error } = await supabase.from("companies").insert({
    name: cleanName,
    country: String(country || "").trim().slice(0, 80) || null,
    city: String(city || "").trim().slice(0, 80) || null,
    industry: String(industry || "").trim().slice(0, 80) || null,
    website: cleanWebsite || null,
    added_by: addedBy || null
  });
  if (error) {
    if (error.code === "23505") {
      clearCompanyDirectory();
      return { ok: true, existed: true, message: "That company is already in the list." };
    }
    if (isMissingDirectory(error)) {
      return { ok: false, missing: true, message: "The company list has not been created in your database yet." };
    }
    return { ok: false, message: "The company could not be added: ".concat(error.message) };
  }
  clearCompanyDirectory();
  return { ok: true, name: cleanName, message: "".concat(cleanName, " is now in the list.") };
}
export {
  addCompany as a,
  loadPendingProfile as b,
  clearCompanyDirectory as c,
  syncPendingProfile as d,
  savePendingProfile as e,
  clearPendingProfile as f,
  isCompanyDirectoryMissing as i,
  loadCompanyDirectory as l,
  missingColumnName as m,
  normalizeCompanyName as n,
  searchDirectory as s
};

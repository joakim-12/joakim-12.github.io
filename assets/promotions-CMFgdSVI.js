import { s as supabase } from "./supabase-D6o4bOde.js";
import "./index-1ExBtk0x.js";
import "./preload-helper-BsroaPdf.js";
const MISSING_CODES = ["42P01", "42703", "42883", "42501", "PGRST202", "PGRST204", "PGRST205", "PGRST301"];
const COLUMNS = "id, business, headline, body, image_url, contact, link, school_key, starts_at, ends_at";
let promotionsMissing = false;
function isPromotionsMissing() {
  return promotionsMissing;
}
function isMissingObjects(error) {
  if (MISSING_CODES.includes(String((error == null ? void 0 : error.code) || ""))) return true;
  const message = String((error == null ? void 0 : error.message) || "");
  return /promotions|live_promotions|retire_promotion/i.test(message) && /does not exist|not found|relation|schema cache|could not find/i.test(message);
}
function text(value, max) {
  return String(value != null ? value : "").trim().slice(0, max);
}
function normalizeSchoolKey(value) {
  return text(value, 120).toLowerCase().replace(/\s+/g, " ");
}
async function loadLivePromotions(schoolKey = "", client = supabase) {
  const key = normalizeSchoolKey(schoolKey);
  const asked = await client.rpc("live_promotions", { p_school_key: key });
  if (!asked.error) {
    promotionsMissing = false;
    return (asked.data || []).slice(0, 4);
  }
  console.warn("live_promotions is not answering, asking the table directly:", asked.error);
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const { data, error } = await client.from("promotions").select(COLUMNS).lte("starts_at", nowIso).gt("ends_at", nowIso).order("starts_at", { ascending: false }).limit(4);
  if (error) {
    promotionsMissing = isMissingObjects(error);
    return [];
  }
  promotionsMissing = false;
  return (data || []).filter((row) => !key || !text(row.school_key, 120) || normalizeSchoolKey(row.school_key) === key);
}
async function loadPromotionLedger(client = supabase) {
  const { data, error } = await client.from("promotions").select("".concat(COLUMNS, ", price_note, created_by, created_at, updated_at")).order("starts_at", { ascending: false }).limit(20);
  if (error) {
    promotionsMissing = isMissingObjects(error);
    return { rows: [], error };
  }
  promotionsMissing = false;
  return { rows: data || [], error: null };
}
async function savePromotion(details, client = supabase) {
  const filled = (value, max) => {
    const clean = text(value, max);
    return clean || null;
  };
  const linkOf = (value) => {
    const clean = text(value, 2048).replace(/\s+/g, "");
    if (!clean) return null;
    return /^https?:\/\//i.test(clean) ? clean : "https://".concat(clean);
  };
  const row = {
    business: text(details.business, 80),
    headline: text(details.headline, 120),
    body: filled(details.body, 600),
    image_url: filled(details.imageUrl, 2048),
    contact: filled(details.contact, 40),
    link: linkOf(details.link),
    school_key: normalizeSchoolKey(details.schoolKey),
    starts_at: details.startsAt,
    ends_at: details.endsAt,
    price_note: filled(details.priceNote, 200)
  };
  if (!row.business) throw new Error("Write the name of the business.");
  if (row.headline.length < 4) throw new Error("The headline needs at least four letters.");
  if (!row.contact && !row.link) {
    throw new Error("A placement needs a phone number or a link a student can act on.");
  }
  if (!row.starts_at || !row.ends_at || row.ends_at <= row.starts_at) {
    throw new Error("The last day has to come after the first day.");
  }
  if (details.id) {
    const { error: error2 } = await client.from("promotions").update(row).eq("id", details.id);
    if (error2) throw error2;
    return { id: details.id };
  }
  const { data, error } = await client.from("promotions").insert({ ...row, created_by: details.createdBy }).select("id").single();
  if (error) throw error;
  return data;
}
async function retirePromotion(id, client = supabase) {
  const { error } = await client.rpc("retire_promotion", { p_promotion_id: id });
  if (!error) return;
  const { error: updateError } = await client.from("promotions").update({ ends_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", id);
  if (updateError) throw updateError;
}
export {
  isPromotionsMissing,
  loadLivePromotions,
  loadPromotionLedger,
  normalizeSchoolKey,
  retirePromotion,
  savePromotion
};

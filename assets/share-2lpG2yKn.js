function __vite_legacy_guard() {
  import.meta.url;
  import("_").catch(() => 1);
  (async function* () {
  })().next();
}
;
import "./modulepreload-polyfill-DaKOjhqt.js";
import { c as createClient } from "./index-1ExBtk0x.js";
const projectUrl = "https://pbljfmmliwhhxjqgmrns.supabase.co" == null ? void 0 : "https://pbljfmmliwhhxjqgmrns.supabase.co".trim();
const publishableKey = "sb_publishable_2N4LicVxJjJFPQlXsdVgSA_Plv2nisk" == null ? void 0 : "sb_publishable_2N4LicVxJjJFPQlXsdVgSA_Plv2nisk".trim();
const appUrl = "https://joakim-12.github.io".replace(/\/+$/, "");
const params = new URLSearchParams(window.location.search);
const postId = params.get("post") || "";
const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(postId);
const status = document.getElementById("shareStatus");
const title = document.getElementById("shareTitle");
const caption = document.getElementById("shareCaption");
const video = document.getElementById("media");
const image = document.getElementById("image");
const openPost = document.getElementById("openPost");
openPost.href = isUuid && params.get("audience") === "world" ? "".concat(appUrl, "/world.html#post-").concat(encodeURIComponent(postId)) : "".concat(appUrl, "/");
function safePublicUrl(value, videoFile = false) {
  try {
    const url = new URL(String(value || ""));
    const allowedExtension = videoFile ? /\.(mp4|webm|m4v|mov|3gp)$/i : /\.(jpe?g|png|webp|avif)$/i;
    if (url.protocol !== "https:" || url.hostname !== new URL(projectUrl).hostname) return "";
    if (!url.pathname.startsWith("/storage/v1/object/public/campus-world-media/") || !allowedExtension.test(url.pathname)) return "";
    return url.href;
  } catch (e) {
    return "";
  }
}
function mediaDetails(post) {
  const items = Array.isArray(post.media_items) ? post.media_items : [];
  let videoUrl = "";
  let posterUrl = safePublicUrl(params.get("preview"));
  for (const item of items) {
    if (typeof item === "string") {
      videoUrl || (videoUrl = safePublicUrl(item, true));
      posterUrl || (posterUrl = safePublicUrl(item));
      continue;
    }
    const url = String((item == null ? void 0 : item.url) || "");
    const type = String((item == null ? void 0 : item.type) || "");
    if (/^video(?:\/|$)/i.test(type) || /\.(mp4|webm|m4v|mov|3gp)(?:\?|$)/i.test(url)) {
      videoUrl || (videoUrl = safePublicUrl(url, true));
    } else if (/^image(?:\/|$)/i.test(type)) {
      posterUrl || (posterUrl = safePublicUrl(url));
    }
    posterUrl || (posterUrl = safePublicUrl(item == null ? void 0 : item.thumbnail_url) || safePublicUrl(item == null ? void 0 : item.poster_url));
  }
  const postUrl = String(post.image_url || "");
  videoUrl || (videoUrl = safePublicUrl(postUrl, true));
  posterUrl || (posterUrl = safePublicUrl(postUrl));
  return { videoUrl, posterUrl };
}
async function showSharedPost() {
  if (!isUuid || params.get("audience") !== "world") {
    status.textContent = "This shared post is private or unavailable. Open Campus Connect to view it if you have access.";
    title.textContent = "Campus Connect";
    return;
  }
  if (!projectUrl || !publishableKey) {
    status.textContent = "Campus Connect could not load this post. Please try again later.";
    return;
  }
  try {
    const client = createClient(projectUrl, publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: post, error } = await client.from("posts").select("id,user_id,caption,image_url,media_items,audience").eq("id", postId).eq("audience", "world").maybeSingle();
    if (error || !post) throw error || new Error("This public post is no longer available.");
    const { data: profile } = await client.from("profiles").select("username,full_name").eq("id", post.user_id).maybeSingle();
    const author = String((profile == null ? void 0 : profile.username) || (profile == null ? void 0 : profile.full_name) || "A student").replace(/\s+/g, " ").trim().slice(0, 80);
    title.textContent = "".concat(author, " on Campus Connect");
    caption.textContent = String(post.caption || "View this post from the Campus Connect community.").slice(0, 800);
    const media = mediaDetails(post);
    if (media.videoUrl) {
      video.poster = media.posterUrl;
      video.src = media.videoUrl;
      video.hidden = false;
      video.addEventListener("error", () => {
        status.hidden = false;
        status.textContent = "This video could not play here. Try opening it directly or use Chrome or Safari.";
      }, { once: true });
    } else if (media.posterUrl) {
      image.src = media.posterUrl;
      image.id = "media";
      image.hidden = false;
    } else {
      status.textContent = "This post has no publicly available media.";
      return;
    }
    status.hidden = true;
  } catch (error) {
    console.error("Campus Connect shared post could not load:", error);
    status.textContent = "This post could not load. Check your internet connection and open the link again.";
  }
}
showSharedPost();
export {
  __vite_legacy_guard
};

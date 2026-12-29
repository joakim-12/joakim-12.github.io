function __vite_legacy_guard() {
  import.meta.url;
  import("_").catch(() => 1);
  (async function* () {
  })().next();
}
;
import "./modulepreload-polyfill-DaKOjhqt.js";
import { s as supabase } from "./supabase-D6o4bOde.js";
import "./index-1ExBtk0x.js";
import "./preload-helper-BsroaPdf.js";
const status = document.querySelector("#status");
const feed = document.querySelector("#feed");
const escapeText = (value) => String(value || "");
const isVideo = (url) => /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(url || "");
function renderPost(post) {
  const card = document.createElement("article");
  card.id = "post-".concat(post.id);
  const author = document.createElement("div");
  author.className = "author";
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  if (post.avatar_url && !post.avatar_url.startsWith("private-media:")) {
    const image = document.createElement("img");
    image.src = post.avatar_url;
    image.alt = "";
    avatar.append(image);
  } else {
    avatar.textContent = escapeText(post.full_name || post.username || "M").slice(0, 1).toUpperCase();
  }
  const name = document.createElement("div");
  const strong = document.createElement("strong");
  strong.textContent = escapeText(post.full_name || post.username || "Campus Connect member");
  const time = document.createElement("small");
  time.textContent = new Date(post.created_at).toLocaleString();
  name.append(strong, time);
  author.append(avatar, name);
  card.append(author);
  if (post.image_url) {
    const media = document.createElement(isVideo(post.image_url) ? "video" : "img");
    media.src = post.image_url;
    if (media.tagName === "VIDEO") {
      media.controls = true;
      media.playsInline = true;
    } else {
      media.alt = "Photo shared publicly";
      media.loading = "lazy";
    }
    card.append(media);
  }
  if (post.caption) {
    const caption = document.createElement("p");
    caption.className = "caption";
    caption.textContent = post.caption;
    card.append(caption);
  }
  return card;
}
async function loadPublicPosts() {
  try {
    const { data, error } = await supabase.from("world_posts_public").select("id, caption, image_url, created_at, full_name, username, avatar_url").order("created_at", { ascending: false }).limit(50);
    if (error) throw error;
    if (!(data == null ? void 0 : data.length)) {
      status.textContent = "No public posts yet.";
    } else {
      status.hidden = true;
      feed.replaceChildren(...data.map(renderPost));
      const requestedPost = window.location.hash.slice(1).replace(/^post-/, "");
      if (/^[0-9a-f-]{36}$/i.test(requestedPost)) {
        window.setTimeout(() => {
          var _a;
          return (_a = document.getElementById("post-".concat(requestedPost))) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
        }, 80);
      }
    }
  } catch (error) {
    console.error("Could not load public posts:", error);
    status.textContent = "Public posts are temporarily unavailable. Please try again later.";
  }
}
void loadPublicPosts();
export {
  __vite_legacy_guard
};

const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/offline-banner-WF-gBRW1.js","assets/supabase-D6o4bOde.js","assets/index-1ExBtk0x.js","assets/preload-helper-BsroaPdf.js","assets/offline-banner-Bag5Wzp0.css"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./preload-helper-BsroaPdf.js";
import { C as Capacitor, a as registerPlugin } from "./supabase-D6o4bOde.js";
import "./index-1ExBtk0x.js";
const Gallery = registerPlugin("Gallery");
async function fetchAsBlob(url) {
  const response = await fetch(url, { mode: "cors" });
  if (!response.ok) throw new Error("The media server replied ".concat(response.status, "."));
  return response.blob();
}
async function shareThroughSystem(filename, url) {
  try {
    const { Share } = await __vitePreload(async () => {
      const { Share: Share2 } = await import("./offline-banner-WF-gBRW1.js").then((n) => n.n);
      return { Share: Share2 };
    }, true ? __vite__mapDeps([0,1,2,3,4]) : void 0);
    await Share.share({ title: filename, url, dialogTitle: filename });
    return true;
  } catch (error) {
    console.error("Native share failed:", error);
    return false;
  }
}
async function downloadInBrowser(url, filename) {
  const blob = await fetchAsBlob(url);
  const link = document.createElement("a");
  if (typeof link.download !== "string") throw new Error("This browser blocks direct downloads.");
  const objectURL = URL.createObjectURL(blob);
  link.href = objectURL;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectURL), 6e4);
}
async function saveMediaToPhone(url, { filename = "campus-connect-media" } = {}) {
  var _a;
  if (!url) return { ok: false, message: "There is nothing to download here." };
  if (Capacitor.isNativePlatform()) {
    if (Capacitor.getPlatform() === "android") {
      const extension = (_a = String(filename).split(".").pop()) == null ? void 0 : _a.toLowerCase();
      const mimeType = extension === "mp4" || extension === "m4v" || extension === "mov" || extension === "webm" ? extension === "webm" ? "video/webm" : "video/mp4" : extension === "png" ? "image/png" : extension === "gif" ? "image/gif" : extension === "webp" ? "image/webp" : "image/jpeg";
      try {
        await Gallery.save({ url, filename, mimeType });
        return { ok: true, mode: "download" };
      } catch (error) {
        console.error("Could not save media to Android gallery:", error);
        return {
          ok: false,
          message: (error == null ? void 0 : error.message) || "Could not save this media to your phone. Check your connection and try again."
        };
      }
    }
    const opened = window.open(url, "_blank", "noopener");
    if (opened) return { ok: true, mode: "browser" };
    if (await shareThroughSystem(filename, url)) return { ok: true, mode: "share" };
    return {
      ok: false,
      message: "Could not save this media. Check your connection and try again."
    };
  }
  try {
    await downloadInBrowser(url, filename);
    return { ok: true, mode: "download" };
  } catch (error) {
    console.error("Could not download media:", error);
    const opened = window.open(url, "_blank", "noopener");
    return opened ? { ok: true, mode: "browser" } : { ok: false, message: "Could not save this file.", detail: error.message };
  }
}
async function saveMediaToGallery(url, { filename = "campus-connect-media", mimeType = "application/octet-stream" } = {}) {
  if (!url) return { ok: false, message: "There is nothing to download here." };
  if (Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android") {
    return Gallery.save({ url, filename, mimeType });
  }
  try {
    await downloadInBrowser(url, filename);
    return { ok: true, mode: "download" };
  } catch (error) {
    console.error("Could not save media:", error);
    return { ok: false, message: error.message };
  }
}
function saveResultMessage(mode) {
  switch (mode) {
    case "download":
      return "Saved. Check your Downloads or Photos app.";
    case "browser":
      return "Opened in your browser. Hold the image to save it, or use its menu.";
    case "share":
      return "Choose where to keep it in the panel that just opened.";
    default:
      return "";
  }
}
export {
  saveMediaToGallery,
  saveMediaToPhone,
  saveResultMessage
};

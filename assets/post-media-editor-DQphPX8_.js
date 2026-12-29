import { isVideoFile, watermarkPostVideo } from "./video-convert-MXT8gnJH.js";
import "./preload-helper-BsroaPdf.js";
const BRAND_ICON_URL = "/icons/icon-192.png";
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, Number(value) || 0));
}
async function iconImage() {
  const response = await fetch(BRAND_ICON_URL, { cache: "force-cache" });
  if (!response.ok) throw new Error("Campus Connect's watermark icon could not be loaded.");
  const blob = await response.blob();
  if (typeof createImageBitmap === "function") return createImageBitmap(blob);
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}
function loadPhoto(file) {
  if (typeof createImageBitmap === "function") return createImageBitmap(file);
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("This photo could not be opened for editing."));
    };
    image.src = url;
  });
}
function canvasBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("The edited photo could not be saved.")), type, quality);
  });
}
async function editPostMedia(file, options = {}, onProgress = () => {
}) {
  var _a, _b, _c, _d;
  if (!file) throw new Error("Choose a photo or video first.");
  const edits = {
    brightness: clamp((_a = options.brightness) != null ? _a : 100, 50, 150),
    contrast: clamp((_b = options.contrast) != null ? _b : 100, 50, 150),
    saturation: clamp((_c = options.saturation) != null ? _c : 100, 0, 200),
    rotation: ((Number(options.rotation) || 0) % 360 + 360) % 360
  };
  let result;
  if (isVideoFile(file)) {
    result = await watermarkPostVideo(file, edits, onProgress);
  } else {
    const bitmap = await loadPhoto(file);
    const quarterTurn = edits.rotation % 180 !== 0;
    const canvas = document.createElement("canvas");
    canvas.width = quarterTurn ? bitmap.height : bitmap.width;
    canvas.height = quarterTurn ? bitmap.width : bitmap.height;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("Photo editing is not available on this phone.");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.filter = "brightness(".concat(edits.brightness, "%) contrast(").concat(edits.contrast, "%) saturate(").concat(edits.saturation, "%)");
    context.translate(canvas.width / 2, canvas.height / 2);
    context.rotate(edits.rotation * Math.PI / 180);
    context.drawImage(bitmap, -bitmap.width / 2, -bitmap.height / 2);
    (_d = bitmap.close) == null ? void 0 : _d.call(bitmap);
    const icon = await iconImage();
    const minSide = Math.min(canvas.width, canvas.height);
    const markHeight = Math.max(30, Math.min(66, Math.round(minSide * 0.11)));
    const iconSize = Math.round(markHeight * 0.74);
    const fontSize = Math.max(12, Math.round(markHeight * 0.33));
    context.filter = "none";
    context.font = "700 ".concat(fontSize, "px system-ui, sans-serif");
    const text = "Campus Connect";
    const padding = Math.round(markHeight * 0.22);
    const pillWidth = Math.min(
      canvas.width - 20,
      iconSize + padding * 3 + context.measureText(text).width
    );
    const pillHeight = Math.min(markHeight, canvas.height - 20);
    const x = canvas.width - pillWidth - Math.max(10, Math.round(minSide * 0.025));
    const y = canvas.height - pillHeight - Math.max(10, Math.round(minSide * 0.025));
    const radius = pillHeight / 2;
    context.fillStyle = "rgba(10, 16, 24, 0.72)";
    context.beginPath();
    if (typeof context.roundRect === "function") context.roundRect(x, y, pillWidth, pillHeight, radius);
    else context.rect(x, y, pillWidth, pillHeight);
    context.fill();
    context.drawImage(icon, x + padding, y + (pillHeight - iconSize) / 2, iconSize, iconSize);
    icon.close();
    context.fillStyle = "#fff";
    context.textBaseline = "middle";
    context.fillText(
      text,
      x + padding * 2 + iconSize,
      y + pillHeight / 2,
      Math.max(0, pillWidth - iconSize - padding * 3)
    );
    const type = file.type === "image/png" ? "image/png" : "image/jpeg";
    const blob = await canvasBlob(canvas, type, 0.93);
    const extension = type === "image/png" ? ".png" : ".jpg";
    const basename = String(file.name || "photo").replace(/\.[^.]+$/, "");
    result = new File([blob], "".concat(basename, "-campus-connect").concat(extension), {
      type,
      lastModified: Date.now()
    });
  }
  return result;
}
export {
  editPostMedia
};

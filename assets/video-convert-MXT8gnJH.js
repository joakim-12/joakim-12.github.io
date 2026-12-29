import { _ as __vitePreload } from "./preload-helper-BsroaPdf.js";
const CORE_BASE = "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm";
const PROBE_TIMEOUT_MS = 7e3;
const LOAD_TIMEOUT_MS = 6e4;
const CONVERT_TIMEOUT_MS = 12e4;
const BRAND_TIMEOUT_MS = 6 * 60 * 1e3;
const MAX_CONVERT_BYTES = 80 * 1024 * 1024;
const TARGET_HEIGHT = 720;
function isVideoFile(file) {
  if (!file) return false;
  return String(file.type || "").startsWith("video/") || /\.(mp4|m4v|mov|webm|mkv|avi|3gp|3gpp)$/i.test(file.name || "");
}
function inspectVideo(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const element = document.createElement("video");
    let settled = false;
    const finish = (playable) => {
      if (settled) return;
      settled = true;
      const width = element.videoWidth || 0;
      const height = element.videoHeight || 0;
      URL.revokeObjectURL(url);
      element.removeAttribute("src");
      element.load();
      resolve({ playable: playable && width > 0, width, height });
    };
    element.muted = true;
    element.playsInline = true;
    element.preload = "auto";
    element.onloadeddata = () => finish(element.videoWidth > 0);
    element.onerror = () => finish(false);
    element.src = url;
    window.setTimeout(() => finish(false), PROBE_TIMEOUT_MS);
  });
}
let enginePromise = null;
async function engine() {
  if (!enginePromise) {
    enginePromise = (async () => {
      const [{ FFmpeg }, util] = await Promise.all([
        __vitePreload(() => import("./esm-CmE75Why.js"), true ? [] : void 0),
        __vitePreload(() => import("./esm-80B-vG-W.js"), true ? [] : void 0)
      ]);
      const instance = new FFmpeg();
      const loaded = await instance.load({
        coreURL: await util.toBlobURL("".concat(CORE_BASE, "/ffmpeg-core.js"), "text/javascript"),
        wasmURL: await util.toBlobURL("".concat(CORE_BASE, "/ffmpeg-core.wasm"), "application/wasm")
      });
      if (!loaded) throw new Error("The video converter could not start.");
      return { instance, util };
    })().catch((error) => {
      enginePromise = null;
      throw error;
    });
  }
  return enginePromise;
}
function outputName(file) {
  return String(file.name || "video").replace(/\.[^.]*$/, "") + ".mp4";
}
function withDeadline(promise, ms, stage) {
  let timer;
  return Promise.race([
    promise.then((value) => {
      clearTimeout(timer);
      return value;
    }),
    new Promise((_, reject) => {
      timer = window.setTimeout(
        () => reject(new Error("The video converter stalled while it was ".concat(stage, "."))),
        ms
      );
    })
  ]);
}
function dropEngine() {
  const settled = enginePromise;
  enginePromise = null;
  settled == null ? void 0 : settled.then(({ instance }) => instance.terminate()).catch(() => {
  });
}
async function convertToPlayableMp4(file, info = { height: 0 }, onRatio = () => {
}) {
  let entry;
  try {
    entry = await withDeadline(engine(), LOAD_TIMEOUT_MS, "starting");
  } catch (error) {
    dropEngine();
    throw error;
  }
  const { instance, util } = entry;
  const report = ({ progress }) => {
    const ratio = Number(progress);
    if (Number.isFinite(ratio)) onRatio(Math.min(1, Math.max(0, ratio)));
  };
  instance.on("progress", report);
  let alive = true;
  try {
    const data = await withDeadline(util.fetchFile(file), CONVERT_TIMEOUT_MS, "reading your video");
    await withDeadline(instance.writeFile("source", data), CONVERT_TIMEOUT_MS, "reading your video");
    const args = [
      "-i",
      "source",
      "-map",
      "0:v:0",
      "-map",
      "0:a:0?",
      "-sn"
    ];
    if (info.height > TARGET_HEIGHT) {
      args.push("-vf", "scale=-2:".concat(TARGET_HEIGHT));
    }
    args.push(
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "27",
      "-pix_fmt",
      "yuv420p",
      "-profile:v",
      "high",
      "-level",
      "4.0",
      "-c:a",
      "aac",
      "-b:a",
      "96k",
      "-ac",
      "2",
      "-movflags",
      "+faststart",
      "-y",
      "output.mp4"
    );
    await withDeadline(instance.exec(args), CONVERT_TIMEOUT_MS, "converting");
    const converted = await withDeadline(instance.readFile("output.mp4"), CONVERT_TIMEOUT_MS, "converting");
    if (!converted || !converted.length) throw new Error("The video converter produced nothing.");
    return new File([converted], outputName(file), { type: "video/mp4" });
  } catch (error) {
    alive = false;
    dropEngine();
    throw error;
  } finally {
    instance.off("progress", report);
    if (alive) {
      await instance.deleteFile("source").catch(() => {
      });
      await instance.deleteFile("output.mp4").catch(() => {
      });
    }
  }
}
async function watermarkPostVideo(file, edits = {}, onRatio = () => {
}) {
  if (!isVideoFile(file)) throw new Error("Choose a video to add the Campus Connect mark.");
  if (file.size > MAX_CONVERT_BYTES) {
    throw new Error("This video is too large to add the Campus Connect mark on this phone. Choose a smaller video.");
  }
  const entry = await withDeadline(engine(), LOAD_TIMEOUT_MS, "starting the video editor");
  const { instance, util } = entry;
  const report = ({ progress }) => {
    const ratio = Number(progress);
    if (Number.isFinite(ratio)) onRatio(Math.min(1, Math.max(0, ratio)));
  };
  instance.on("progress", report);
  let alive = true;
  try {
    const source = await withDeadline(util.fetchFile(file), BRAND_TIMEOUT_MS, "reading the video");
    const icon = await withDeadline(util.fetchFile("/icons/icon-192.png"), LOAD_TIMEOUT_MS, "loading the Campus Connect icon");
    await withDeadline(instance.writeFile("brand-source", source), BRAND_TIMEOUT_MS, "reading the video");
    await withDeadline(instance.writeFile("campus-mark.png", icon), LOAD_TIMEOUT_MS, "loading the Campus Connect icon");
    const brightness = Math.max(50, Math.min(150, Number(edits.brightness) || 100));
    const contrast = Math.max(50, Math.min(150, Number(edits.contrast) || 100));
    const saturationValue = Number(edits.saturation);
    const saturation = Math.max(0, Math.min(200, Number.isFinite(saturationValue) ? saturationValue : 100));
    const rotation = ((Number(edits.rotation) || 0) % 360 + 360) % 360;
    const rotate = rotation === 90 ? "transpose=1," : rotation === 180 ? "hflip,vflip," : rotation === 270 ? "transpose=2," : "";
    const filter = "[0:v]".concat(rotate, "eq=brightness=").concat(((brightness - 100) / 100).toFixed(2), ":contrast=").concat((contrast / 100).toFixed(2), ":saturation=").concat((saturation / 100).toFixed(2), "[base];[1:v]scale=96:-1,format=rgba,colorchannelmixer=aa=0.94[mark];[base][mark]overlay=W-w-18:H-h-18:format=auto[v]");
    await withDeadline(instance.exec([
      "-i",
      "brand-source",
      "-i",
      "campus-mark.png",
      "-filter_complex",
      filter,
      "-map",
      "[v]",
      "-map",
      "0:a?",
      "-sn",
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "25",
      "-pix_fmt",
      "yuv420p",
      "-profile:v",
      "high",
      "-c:a",
      "aac",
      "-b:a",
      "96k",
      "-movflags",
      "+faststart",
      "-y",
      "branded-output.mp4"
    ]), BRAND_TIMEOUT_MS, "adding the Campus Connect mark");
    const output = await withDeadline(instance.readFile("branded-output.mp4"), BRAND_TIMEOUT_MS, "finishing the edited video");
    if (!(output == null ? void 0 : output.length)) throw new Error("The edited video could not be created.");
    const filename = String(file.name || "video").replace(/\.[^.]*$/, "") + "-campus-connect.mp4";
    return new File([output], filename, { type: "video/mp4", lastModified: Date.now() });
  } catch (error) {
    alive = false;
    dropEngine();
    throw error;
  } finally {
    instance.off("progress", report);
    if (alive) {
      await instance.deleteFile("brand-source").catch(() => {
      });
      await instance.deleteFile("campus-mark.png").catch(() => {
      });
      await instance.deleteFile("branded-output.mp4").catch(() => {
      });
    }
  }
}
async function prepareVideoForUpload(file, { onStage = () => {
} } = {}) {
  if (!isVideoFile(file)) return { file, converted: false };
  const info = await inspectVideo(file);
  if (info.playable) return { file, converted: false };
  if (file.size > MAX_CONVERT_BYTES) {
    return {
      file,
      converted: false,
      warning: "This video is too big to convert on your phone, so it was sent as it is. Some students may not be able to play it."
    };
  }
  try {
    onStage("loading", 0);
    const converted = await convertToPlayableMp4(file, info, (ratio) => onStage("converting", ratio));
    return { file: converted, converted: true };
  } catch (error) {
    console.warn("Could not convert this video:", error);
    return {
      file,
      converted: false,
      warning: "The video could not be converted on your phone, so it was sent as it is. Some students may not be able to play it."
    };
  }
}
export {
  convertToPlayableMp4,
  inspectVideo,
  isVideoFile,
  prepareVideoForUpload,
  watermarkPostVideo
};

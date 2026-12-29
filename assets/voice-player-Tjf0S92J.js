const AUDIO_EXT = /\.(mp3|m4a|wav|aac|flac|opus|oga|ogg|weba|wma|aiff|amr)(\?.*)?$/i;
const VIDEO_EXT = /\.(mp4|webm|mov|m4v|3gp|3gpp|mkv|avi)(\?.*)?$/i;
const IMAGE_EXT = /\.(avif|bmp|gif|jpe?g|png|svg|webp|heic|heif)(\?.*)?$/i;
function isVoiceUrl(url) {
  return !!url && (/voice-message-/i.test(url) || AUDIO_EXT.test(url));
}
function isVideoUrl(url) {
  return !!url && !isVoiceUrl(url) && VIDEO_EXT.test(url);
}
function isImageUrl(url) {
  return !!url && IMAGE_EXT.test(url);
}
function formatDuration(value) {
  const seconds = Number(value);
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.round(seconds);
  return "".concat(Math.floor(total / 60), ":").concat(String(total % 60).padStart(2, "0"));
}
function voiceWaveHeights(seed) {
  let hash = 7;
  for (const char of String(seed)) hash = (hash * 31 + char.charCodeAt(0)) % 2147483647;
  return Array.from({ length: 44 }, () => {
    hash = hash * 48271 % 2147483647;
    return 25 + hash % 75;
  });
}
let playingVoiceAudio = null;
function stopVoicePlayback() {
  playingVoiceAudio == null ? void 0 : playingVoiceAudio.pause();
  playingVoiceAudio = null;
}
function createVoicePlayer(url, { translate = (value) => value } = {}) {
  const wrapper = document.createElement("span");
  wrapper.className = "voice-player";
  const playButton = document.createElement("button");
  playButton.type = "button";
  playButton.className = "voice-play";
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", translate("Play voice message"));
  playButton.title = playButton.getAttribute("aria-label");
  const wave = document.createElement("span");
  wave.className = "voice-wave";
  const bars = voiceWaveHeights(url).map((height) => {
    const bar = document.createElement("i");
    bar.style.height = "".concat(height, "%");
    return bar;
  });
  const dot = document.createElement("span");
  dot.className = "voice-dot";
  wave.append(...bars, dot);
  const row = document.createElement("span");
  row.className = "voice-row";
  row.append(playButton, wave);
  const duration = document.createElement("span");
  duration.className = "voice-duration";
  duration.textContent = "0:00";
  const meta = document.createElement("span");
  meta.className = "voice-meta";
  meta.appendChild(duration);
  const audio = document.createElement("audio");
  audio.className = "voice-audio";
  audio.src = url;
  audio.preload = "metadata";
  wrapper.append(row, meta, audio);
  const paint = () => {
    const ratio = audio.duration ? Math.min(1, audio.currentTime / audio.duration) : 0;
    bars.forEach((bar, index) => bar.classList.toggle("played", (index + 1) / bars.length <= ratio));
    dot.style.left = "".concat(ratio * 100, "%");
    dot.style.opacity = ratio > 0 ? "1" : "0";
  };
  const showDuration = (playing) => {
    duration.textContent = playing ? formatDuration(Math.max(0, (audio.duration || 0) - audio.currentTime)) : formatDuration(audio.duration);
  };
  const setPlaying = (playing) => {
    playButton.textContent = playing ? "❙❙" : "▶";
    playButton.classList.toggle("playing", playing);
    playButton.setAttribute("aria-label", translate(
      playing ? "Pause voice message" : "Play voice message"
    ));
  };
  audio.addEventListener("loadedmetadata", () => showDuration(false));
  audio.addEventListener("timeupdate", () => {
    paint();
    showDuration(true);
  });
  audio.addEventListener("pause", () => {
    setPlaying(false);
    showDuration(false);
  });
  audio.addEventListener("error", () => {
    setPlaying(false);
    duration.textContent = "—:—";
  });
  audio.addEventListener("ended", () => {
    setPlaying(false);
    paint();
    showDuration(false);
  });
  playButton.addEventListener("click", () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    playingVoiceAudio == null ? void 0 : playingVoiceAudio.pause();
    playingVoiceAudio = audio;
    audio.play().catch(() => setPlaying(false));
    setPlaying(true);
  });
  return wrapper;
}
function isAudioOnlyVideo(videoElement) {
  if (!videoElement) return false;
  if (videoElement.readyState < 2) return false;
  if (videoElement.videoWidth > 0 || videoElement.videoHeight > 0) return false;
  if (typeof videoElement.getVideoTracks === "function") {
    const tracks = videoElement.getVideoTracks();
    if (Array.isArray(tracks) && tracks.length) return false;
  }
  if (typeof videoElement.mozHasVideo === "boolean") return videoElement.mozHasVideo === false;
  if (typeof videoElement.webkitVideoDecodedByteCount === "number" && videoElement.readyState >= 3 && videoElement.webkitVideoDecodedByteCount > 0) {
    return false;
  }
  return !videoElement.videoWidth && !videoElement.videoHeight;
}
const audioOnlyVerdicts = /* @__PURE__ */ new WeakSet();
function onAudioOnlyVideo(videoElement, handler) {
  if (!videoElement) return;
  const decide = () => {
    if (!videoElement.isConnected || audioOnlyVerdicts.has(videoElement)) return;
    if (videoElement.readyState < 2 || videoElement.error) return;
    audioOnlyVerdicts.add(videoElement);
    videoElement.removeEventListener("loadeddata", decide);
    if (isAudioOnlyVideo(videoElement)) handler(videoElement);
  };
  decide();
  if (!audioOnlyVerdicts.has(videoElement)) {
    videoElement.addEventListener("loadeddata", decide);
  }
}
function paintFirstFrame(videoElement) {
  const seek = () => {
    if (videoElement.currentTime > 0 || !videoElement.videoWidth) return;
    if (Number.isNaN(videoElement.duration)) return;
    videoElement.currentTime = 1e-3;
  };
  if (videoElement.readyState >= 1) {
    seek();
    return;
  }
  videoElement.addEventListener("loadedmetadata", seek, { once: true });
}
function onMediaFailure(videoElement, handler) {
  if (videoElement.error) {
    handler(videoElement);
    return;
  }
  videoElement.addEventListener("error", () => handler(videoElement), { once: true });
}
function onMediaStall(videoElement, handler, timeoutMs = 8e3, deadlineMs = 28e3) {
  let started = 0;
  let timer = 0;
  const hasPicture = () => videoElement.readyState >= 2 || videoElement.videoWidth > 0;
  const check = () => {
    if (!videoElement.isConnected || hasPicture() || videoElement.error || videoElement.paused) return;
    if (!started) started = Date.now();
    const fetching = videoElement.networkState === HTMLMediaElement.NETWORK_LOADING;
    if (!fetching && Date.now() - started >= timeoutMs || Date.now() - started >= deadlineMs) {
      handler(videoElement);
      return;
    }
    timer = window.setTimeout(check, timeoutMs);
  };
  videoElement.addEventListener("play", () => {
    started = Date.now();
    window.clearTimeout(timer);
    timer = window.setTimeout(check, timeoutMs);
  });
  if (!videoElement.paused) {
    started = Date.now();
    timer = window.setTimeout(check, timeoutMs);
  }
}
function replaceWithVoicePlayer(videoElement, { translate, onError, note } = {}) {
  const player = createVoicePlayer(videoElement.currentSrc || videoElement.src, { translate });
  const holder = document.createElement("div");
  holder.className = "voice-swap";
  if (note) {
    holder.dataset.audioOnly = "true";
    const label = document.createElement("span");
    label.className = "voice-note";
    label.textContent = note;
    holder.appendChild(label);
  }
  holder.appendChild(player);
  videoElement.replaceWith(holder);
  return holder;
}
export {
  createVoicePlayer,
  isAudioOnlyVideo,
  isImageUrl,
  isVideoUrl,
  isVoiceUrl,
  onAudioOnlyVideo,
  onMediaFailure,
  onMediaStall,
  paintFirstFrame,
  replaceWithVoicePlayer,
  stopVoicePlayback
};

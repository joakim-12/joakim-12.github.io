;
(function () {
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  System.register([], function (exports, module) {
    'use strict';

    return {
      execute: function execute() {
        exports({
          createVoicePlayer: createVoicePlayer,
          isAudioOnlyVideo: isAudioOnlyVideo,
          isImageUrl: isImageUrl,
          isVideoUrl: isVideoUrl,
          isVoiceUrl: isVoiceUrl,
          onAudioOnlyVideo: onAudioOnlyVideo,
          onMediaFailure: onMediaFailure,
          onMediaStall: onMediaStall,
          paintFirstFrame: paintFirstFrame,
          replaceWithVoicePlayer: replaceWithVoicePlayer,
          stopVoicePlayback: stopVoicePlayback
        });

        /* Shared media-kind detection and the WhatsApp-style voice player.
           Behaviour lives here; each page styles the .voice-* markup itself. */

        var AUDIO_EXT = /\.(mp3|m4a|wav|aac|flac|opus|oga|ogg|weba|wma|aiff|amr)(\?.*)?$/i;
        var VIDEO_EXT = /\.(mp4|webm|mov|m4v|3gp|3gpp|mkv|avi)(\?.*)?$/i;
        var IMAGE_EXT = /\.(avif|bmp|gif|jpe?g|png|svg|webp|heic|heif)(\?.*)?$/i;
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
          var seconds = Number(value);
          if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
          var total = Math.round(seconds);
          return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
        }
        function voiceWaveHeights(seed) {
          var hash = 7;
          var _iterator = _createForOfIteratorHelper(String(seed)),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var char = _step.value;
              hash = (hash * 31 + char.charCodeAt(0)) % 2147483647;
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          return Array.from({
            length: 44
          }, () => {
            hash = hash * 48271 % 2147483647;
            return 25 + hash % 75;
          });
        }
        var playingVoiceAudio = null;
        function stopVoicePlayback() {
          playingVoiceAudio === null || playingVoiceAudio === void 0 || playingVoiceAudio.pause();
          playingVoiceAudio = null;
        }
        function createVoicePlayer(url, {
          translate = value => value
        } = {}) {
          var wrapper = document.createElement("span");
          wrapper.className = "voice-player";
          var playButton = document.createElement("button");
          playButton.type = "button";
          playButton.className = "voice-play";
          playButton.textContent = "▶";
          playButton.setAttribute("aria-label", translate("Play voice message"));
          playButton.title = playButton.getAttribute("aria-label");
          var wave = document.createElement("span");
          wave.className = "voice-wave";
          var bars = voiceWaveHeights(url).map(height => {
            var bar = document.createElement("i");
            bar.style.height = `${height}%`;
            return bar;
          });
          var dot = document.createElement("span");
          dot.className = "voice-dot";
          wave.append(...bars, dot);
          var row = document.createElement("span");
          row.className = "voice-row";
          row.append(playButton, wave);
          var duration = document.createElement("span");
          duration.className = "voice-duration";
          duration.textContent = "0:00";
          var meta = document.createElement("span");
          meta.className = "voice-meta";
          meta.appendChild(duration);
          var audio = document.createElement("audio");
          audio.className = "voice-audio";
          audio.src = url;
          audio.preload = "metadata";
          wrapper.append(row, meta, audio);
          var paint = () => {
            var ratio = audio.duration ? Math.min(1, audio.currentTime / audio.duration) : 0;
            bars.forEach((bar, index) => bar.classList.toggle("played", (index + 1) / bars.length <= ratio));
            dot.style.left = `${ratio * 100}%`;
            dot.style.opacity = ratio > 0 ? "1" : "0";
          };
          var showDuration = playing => {
            duration.textContent = playing ? formatDuration(Math.max(0, (audio.duration || 0) - audio.currentTime)) : formatDuration(audio.duration);
          };
          var setPlaying = playing => {
            playButton.textContent = playing ? "❙❙" : "▶";
            playButton.classList.toggle("playing", playing);
            playButton.setAttribute("aria-label", translate(playing ? "Pause voice message" : "Play voice message"));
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
            playingVoiceAudio === null || playingVoiceAudio === void 0 || playingVoiceAudio.pause();
            playingVoiceAudio = audio;
            audio.play().catch(() => setPlaying(false));
            setPlaying(true);
          });
          return wrapper;
        }

        /* A file ending in .mp4/.webm/.ogg is not necessarily a video: phone voice
           memos and audio exports share those containers. But this verdict is a
           one-way door - the video element is replaced by an audio bar and never
           comes back - so it may only be reached from positive evidence.
           getVideoTracks() is gone from current Chrome and mozHasVideo never existed
           there, so the old probe fell through to webkitVideoDecodedByteCount, which
           reads 0 for every video the moment metadata lands. Ordinary posts were
           being turned into voice notes on that single false zero. */
        function isAudioOnlyVideo(videoElement) {
          if (!videoElement) return false;
          /* HAVE_CURRENT_DATA is the first point where "no picture" means something.
             Before any data has been decoded, a frame size of nothing is just a file
             that has not arrived yet. */
          if (videoElement.readyState < 2) return false;
          if (videoElement.videoWidth > 0 || videoElement.videoHeight > 0) return false;
          if (typeof videoElement.getVideoTracks === "function") {
            var tracks = videoElement.getVideoTracks();
            if (Array.isArray(tracks) && tracks.length) return false;
          }
          if (typeof videoElement.mozHasVideo === "boolean") return videoElement.mozHasVideo === false;
          if (typeof videoElement.webkitVideoDecodedByteCount === "number" && videoElement.readyState >= 3 && videoElement.webkitVideoDecodedByteCount > 0) {
            return false;
          }
          return !videoElement.videoWidth && !videoElement.videoHeight;
        }

        /* One verdict per element, taken as soon as a frame exists. Deciding at
           loadedmetadata is what broke posts; deciding twice can only decide worse. */
        var audioOnlyVerdicts = new WeakSet();
        function onAudioOnlyVideo(videoElement, handler) {
          if (!videoElement) return;
          var decide = () => {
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

        /* Android WebViews leave a preload="metadata" clip on a black frame until a
           frame is actually decoded, so nudge it a millisecond into itself and the
           poster image appears. */
        function paintFirstFrame(videoElement) {
          var seek = () => {
            if (videoElement.currentTime > 0 || !videoElement.videoWidth) return;
            /* A recorded webm has no length in its header; it is still seekable,
               and seeking is what makes the first frame appear. */
            if (Number.isNaN(videoElement.duration)) return;
            videoElement.currentTime = 0.001;
          };
          if (videoElement.readyState >= 1) {
            seek();
            return;
          }
          videoElement.addEventListener("loadedmetadata", seek, {
            once: true
          });
        }
        function onMediaFailure(videoElement, handler) {
          if (videoElement.error) {
            handler(videoElement);
            return;
          }
          videoElement.addEventListener("error", () => handler(videoElement), {
            once: true
          });
        }

        /* A clip whose codec the device cannot decode never fires an error event: it
           just sits there as a black rectangle. But a campus connection downloading a
           40 MB video also sits at readyState 0 for a while, so declaring it dead after
           one fixed pause punishes the students who only have a slow signal. The check
           is repeated and only gives up once the element has stopped asking for data. */
        function onMediaStall(videoElement, handler, timeoutMs = 8000, deadlineMs = 28000) {
          var started = 0;
          var timer = 0;
          var hasPicture = () => videoElement.readyState >= 2 || videoElement.videoWidth > 0;
          var check = () => {
            if (!videoElement.isConnected || hasPicture() || videoElement.error || videoElement.paused) return;
            if (!started) started = Date.now();
            var fetching = videoElement.networkState === HTMLMediaElement.NETWORK_LOADING;
            /* readyState 0 while the browser is no longer fetching anything means it
               gave up on this source, so saying so early is the honest answer. Only
               watch after playback was requested: hidden reels sit idle by design. */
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
        function replaceWithVoicePlayer(videoElement, {
          translate,
          onError,
          note
        } = {}) {
          var player = createVoicePlayer(videoElement.currentSrc || videoElement.src, {
            translate
          });
          var holder = document.createElement("div");
          holder.className = "voice-swap";
          /* The student posted a video and is about to see a voice bar, so say why
             instead of letting it look like the app threw the picture away. */
          if (note) {
            holder.dataset.audioOnly = "true";
            var label = document.createElement("span");
            label.className = "voice-note";
            label.textContent = note;
            holder.appendChild(label);
          }
          holder.appendChild(player);
          videoElement.replaceWith(holder);
          return holder;
        }
      }
    };
  });
})();

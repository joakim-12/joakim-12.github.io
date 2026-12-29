;
(function () {
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./preload-helper-legacy-BE8yj2ir.js'], function (exports, module) {
    'use strict';

    var __vitePreload;
    return {
      setters: [module => {
        __vitePreload = module._;
      }],
      execute: function execute() {
        exports({
          convertToPlayableMp4: convertToPlayableMp4,
          inspectVideo: inspectVideo,
          isVideoFile: isVideoFile,
          prepareVideoForUpload: prepareVideoForUpload,
          watermarkPostVideo: watermarkPostVideo
        });

        /* The worker loads this with `import()`, so it must be the ESM build; the UMD
           one parses but never registers, and the conversion then hangs forever. */
        var CORE_BASE = "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm";
        var PROBE_TIMEOUT_MS = 7000;
        var LOAD_TIMEOUT_MS = 60000;
        var CONVERT_TIMEOUT_MS = 120000;
        var BRAND_TIMEOUT_MS = 6 * 60 * 1000;
        /* The converter keeps the clip in memory, so a huge file is refused rather than
           crashing the app halfway through a conversion. */
        var MAX_CONVERT_BYTES = 80 * 1024 * 1024;
        var TARGET_HEIGHT = 720;
        function isVideoFile(file) {
          if (!file) return false;
          return String(file.type || "").startsWith("video/") || /\.(mp4|m4v|mov|webm|mkv|avi|3gp|3gpp)$/i.test(file.name || "");
        }

        /* Reading the header is not enough: a phone happily reports the length of an
           HEVC clip and then shows a black frame, so the probe waits for a real
           decoded picture before it calls the file playable. */
        function inspectVideo(file) {
          return new Promise(resolve => {
            var url = URL.createObjectURL(file);
            var element = document.createElement("video");
            var settled = false;
            var finish = playable => {
              if (settled) return;
              settled = true;
              /* The frame size has to be read before the source is dropped, or the
                 element reports 0x0 and the clip is scaled on a wrong guess. */
              var width = element.videoWidth || 0;
              var height = element.videoHeight || 0;
              URL.revokeObjectURL(url);
              element.removeAttribute("src");
              element.load();
              resolve({
                playable: playable && width > 0,
                width,
                height
              });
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
        var enginePromise = null;

        /* The converter is 32 MB of WebAssembly, so it is fetched the first time a
           student actually needs it and kept for the rest of the session. */
        function engine() {
          return _engine.apply(this, arguments);
        }
        function _engine() {
          _engine = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  if (!enginePromise) {
                    enginePromise = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
                      var _yield$Promise$all, _yield$Promise$all2, FFmpeg, util, instance, loaded, _t, _t2, _t3;
                      return _regenerator().w(function (_context) {
                        while (1) switch (_context.n) {
                          case 0:
                            _context.n = 1;
                            return Promise.all([__vitePreload(() => module.import('./esm-legacy-DOHu5Q4u.js'), false              ? __VITE_PRELOAD__ : void 0), __vitePreload(() => module.import('./esm-legacy-B57Ds0ui.js'), false              ? __VITE_PRELOAD__ : void 0)]);
                          case 1:
                            _yield$Promise$all = _context.v;
                            _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 2);
                            FFmpeg = _yield$Promise$all2[0].FFmpeg;
                            util = _yield$Promise$all2[1];
                            instance = new FFmpeg();
                            _t = instance;
                            _context.n = 2;
                            return util.toBlobURL(`${CORE_BASE}/ffmpeg-core.js`, "text/javascript");
                          case 2:
                            _t2 = _context.v;
                            _context.n = 3;
                            return util.toBlobURL(`${CORE_BASE}/ffmpeg-core.wasm`, "application/wasm");
                          case 3:
                            _t3 = _context.v;
                            _context.n = 4;
                            return _t.load.call(_t, {
                              coreURL: _t2,
                              wasmURL: _t3
                            });
                          case 4:
                            loaded = _context.v;
                            if (loaded) {
                              _context.n = 5;
                              break;
                            }
                            throw new Error("The video converter could not start.");
                          case 5:
                            return _context.a(2, {
                              instance,
                              util
                            });
                        }
                      }, _callee);
                    }))().catch(error => {
                      enginePromise = null;
                      throw error;
                    });
                  }
                  return _context2.a(2, enginePromise);
              }
            }, _callee2);
          }));
          return _engine.apply(this, arguments);
        }
        function outputName(file) {
          return String(file.name || "video").replace(/\.[^.]*$/, "") + ".mp4";
        }

        /* A converter that never answers must never hold a post hostage. The engine is
           thrown away when it stalls, so the next clip gets a fresh worker. */
        function withDeadline(promise, ms, stage) {
          var timer;
          return Promise.race([promise.then(value => {
            clearTimeout(timer);
            return value;
          }), new Promise((_, reject) => {
            timer = window.setTimeout(() => reject(new Error(`The video converter stalled while it was ${stage}.`)), ms);
          })]);
        }
        function dropEngine() {
          var settled = enginePromise;
          enginePromise = null;
          settled === null || settled === void 0 || settled.then(({
            instance
          }) => instance.terminate()).catch(() => {});
        }
        function convertToPlayableMp4(_x) {
          return _convertToPlayableMp.apply(this, arguments);
        }
        function _convertToPlayableMp() {
          _convertToPlayableMp = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(file, info = {
            height: 0
          }, onRatio = () => {}) {
            var entry, _entry, instance, util, report, alive, data, args, converted, _t4, _t5;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.p = _context3.n) {
                case 0:
                  _context3.p = 0;
                  _context3.n = 1;
                  return withDeadline(engine(), LOAD_TIMEOUT_MS, "starting");
                case 1:
                  entry = _context3.v;
                  _context3.n = 3;
                  break;
                case 2:
                  _context3.p = 2;
                  _t4 = _context3.v;
                  dropEngine();
                  throw _t4;
                case 3:
                  _entry = entry, instance = _entry.instance, util = _entry.util;
                  report = ({
                    progress
                  }) => {
                    var ratio = Number(progress);
                    if (Number.isFinite(ratio)) onRatio(Math.min(1, Math.max(0, ratio)));
                  };
                  instance.on("progress", report);
                  alive = true;
                  _context3.p = 4;
                  _context3.n = 5;
                  return withDeadline(util.fetchFile(file), CONVERT_TIMEOUT_MS, "reading your video");
                case 5:
                  data = _context3.v;
                  _context3.n = 6;
                  return withDeadline(instance.writeFile("source", data), CONVERT_TIMEOUT_MS, "reading your video");
                case 6:
                  args = ["-i", "source", "-map", "0:v:0", "-map", "0:a:0?", "-sn"];
                  /* Scaling is what keeps a phone-sized clip down to seconds instead of
                     minutes, but an already short clip is left alone rather than blurred. */
                  if (info.height > TARGET_HEIGHT) {
                    args.push("-vf", `scale=-2:${TARGET_HEIGHT}`);
                  }
                  args.push("-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.0", "-c:a", "aac", "-b:a", "96k", "-ac", "2", "-movflags", "+faststart", "-y", "output.mp4");
                  _context3.n = 7;
                  return withDeadline(instance.exec(args), CONVERT_TIMEOUT_MS, "converting");
                case 7:
                  _context3.n = 8;
                  return withDeadline(instance.readFile("output.mp4"), CONVERT_TIMEOUT_MS, "converting");
                case 8:
                  converted = _context3.v;
                  if (!(!converted || !converted.length)) {
                    _context3.n = 9;
                    break;
                  }
                  throw new Error("The video converter produced nothing.");
                case 9:
                  return _context3.a(2, new File([converted], outputName(file), {
                    type: "video/mp4"
                  }));
                case 10:
                  _context3.p = 10;
                  _t5 = _context3.v;
                  alive = false;
                  dropEngine();
                  throw _t5;
                case 11:
                  _context3.p = 11;
                  instance.off("progress", report);
                  if (!alive) {
                    _context3.n = 13;
                    break;
                  }
                  _context3.n = 12;
                  return instance.deleteFile("source").catch(() => {});
                case 12:
                  _context3.n = 13;
                  return instance.deleteFile("output.mp4").catch(() => {});
                case 13:
                  return _context3.f(11);
                case 14:
                  return _context3.a(2);
              }
            }, _callee3, null, [[4, 10, 11, 14], [0, 2]]);
          }));
          return _convertToPlayableMp.apply(this, arguments);
        }
        /* Post videos are encoded with the Campus Connect mark, so the branding stays
           visible when a viewer saves the original uploaded file. The editor is
           optional; this final upload pass guarantees the watermark for every post. */
        function watermarkPostVideo(_x2) {
          return _watermarkPostVideo.apply(this, arguments);
        }
        function _watermarkPostVideo() {
          _watermarkPostVideo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(file, edits = {}, onRatio = () => {}) {
            var entry, instance, util, report, alive, source, icon, brightness, contrast, saturationValue, saturation, rotation, rotate, filter, output, filename, _t6;
            return _regenerator().w(function (_context4) {
              while (1) switch (_context4.p = _context4.n) {
                case 0:
                  if (isVideoFile(file)) {
                    _context4.n = 1;
                    break;
                  }
                  throw new Error("Choose a video to add the Campus Connect mark.");
                case 1:
                  if (!(file.size > MAX_CONVERT_BYTES)) {
                    _context4.n = 2;
                    break;
                  }
                  throw new Error("This video is too large to add the Campus Connect mark on this phone. Choose a smaller video.");
                case 2:
                  _context4.n = 3;
                  return withDeadline(engine(), LOAD_TIMEOUT_MS, "starting the video editor");
                case 3:
                  entry = _context4.v;
                  instance = entry.instance, util = entry.util;
                  report = ({
                    progress
                  }) => {
                    var ratio = Number(progress);
                    if (Number.isFinite(ratio)) onRatio(Math.min(1, Math.max(0, ratio)));
                  };
                  instance.on("progress", report);
                  alive = true;
                  _context4.p = 4;
                  _context4.n = 5;
                  return withDeadline(util.fetchFile(file), BRAND_TIMEOUT_MS, "reading the video");
                case 5:
                  source = _context4.v;
                  _context4.n = 6;
                  return withDeadline(util.fetchFile("/icons/icon-192.png"), LOAD_TIMEOUT_MS, "loading the Campus Connect icon");
                case 6:
                  icon = _context4.v;
                  _context4.n = 7;
                  return withDeadline(instance.writeFile("brand-source", source), BRAND_TIMEOUT_MS, "reading the video");
                case 7:
                  _context4.n = 8;
                  return withDeadline(instance.writeFile("campus-mark.png", icon), LOAD_TIMEOUT_MS, "loading the Campus Connect icon");
                case 8:
                  brightness = Math.max(50, Math.min(150, Number(edits.brightness) || 100));
                  contrast = Math.max(50, Math.min(150, Number(edits.contrast) || 100));
                  saturationValue = Number(edits.saturation);
                  saturation = Math.max(0, Math.min(200, Number.isFinite(saturationValue) ? saturationValue : 100));
                  rotation = ((Number(edits.rotation) || 0) % 360 + 360) % 360;
                  rotate = rotation === 90 ? "transpose=1," : rotation === 180 ? "hflip,vflip," : rotation === 270 ? "transpose=2," : "";
                  filter = `[0:v]${rotate}eq=brightness=${((brightness - 100) / 100).toFixed(2)}:contrast=${(contrast / 100).toFixed(2)}:saturation=${(saturation / 100).toFixed(2)}[base];[1:v]scale=96:-1,format=rgba,colorchannelmixer=aa=0.94[mark];[base][mark]overlay=W-w-18:H-h-18:format=auto[v]`;
                  _context4.n = 9;
                  return withDeadline(instance.exec(["-i", "brand-source", "-i", "campus-mark.png", "-filter_complex", filter, "-map", "[v]", "-map", "0:a?", "-sn", "-c:v", "libx264", "-preset", "veryfast", "-crf", "25", "-pix_fmt", "yuv420p", "-profile:v", "high", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", "-y", "branded-output.mp4"]), BRAND_TIMEOUT_MS, "adding the Campus Connect mark");
                case 9:
                  _context4.n = 10;
                  return withDeadline(instance.readFile("branded-output.mp4"), BRAND_TIMEOUT_MS, "finishing the edited video");
                case 10:
                  output = _context4.v;
                  if (output !== null && output !== void 0 && output.length) {
                    _context4.n = 11;
                    break;
                  }
                  throw new Error("The edited video could not be created.");
                case 11:
                  filename = String(file.name || "video").replace(/\.[^.]*$/, "") + "-campus-connect.mp4";
                  return _context4.a(2, new File([output], filename, {
                    type: "video/mp4",
                    lastModified: Date.now()
                  }));
                case 12:
                  _context4.p = 12;
                  _t6 = _context4.v;
                  alive = false;
                  dropEngine();
                  throw _t6;
                case 13:
                  _context4.p = 13;
                  instance.off("progress", report);
                  if (!alive) {
                    _context4.n = 16;
                    break;
                  }
                  _context4.n = 14;
                  return instance.deleteFile("brand-source").catch(() => {});
                case 14:
                  _context4.n = 15;
                  return instance.deleteFile("campus-mark.png").catch(() => {});
                case 15:
                  _context4.n = 16;
                  return instance.deleteFile("branded-output.mp4").catch(() => {});
                case 16:
                  return _context4.f(13);
                case 17:
                  return _context4.a(2);
              }
            }, _callee4, null, [[4, 12, 13, 17]]);
          }));
          return _watermarkPostVideo.apply(this, arguments);
        }
        /* Never blocks a post: when the converter cannot be fetched or the clip cannot
           be read, the original file is sent as it is and the caller is told to say so. */
        function prepareVideoForUpload(_x3) {
          return _prepareVideoForUpload.apply(this, arguments);
        }
        function _prepareVideoForUpload() {
          _prepareVideoForUpload = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(file, {
            onStage = () => {}
          } = {}) {
            var info, converted, _t7;
            return _regenerator().w(function (_context5) {
              while (1) switch (_context5.p = _context5.n) {
                case 0:
                  if (isVideoFile(file)) {
                    _context5.n = 1;
                    break;
                  }
                  return _context5.a(2, {
                    file,
                    converted: false
                  });
                case 1:
                  _context5.n = 2;
                  return inspectVideo(file);
                case 2:
                  info = _context5.v;
                  if (!info.playable) {
                    _context5.n = 3;
                    break;
                  }
                  return _context5.a(2, {
                    file,
                    converted: false
                  });
                case 3:
                  if (!(file.size > MAX_CONVERT_BYTES)) {
                    _context5.n = 4;
                    break;
                  }
                  return _context5.a(2, {
                    file,
                    converted: false,
                    warning: "This video is too big to convert on your phone, so it was sent as it is. Some students may not be able to play it."
                  });
                case 4:
                  _context5.p = 4;
                  onStage("loading", 0);
                  _context5.n = 5;
                  return convertToPlayableMp4(file, info, ratio => onStage("converting", ratio));
                case 5:
                  converted = _context5.v;
                  return _context5.a(2, {
                    file: converted,
                    converted: true
                  });
                case 6:
                  _context5.p = 6;
                  _t7 = _context5.v;
                  console.warn("Could not convert this video:", _t7);
                  return _context5.a(2, {
                    file,
                    converted: false,
                    warning: "The video could not be converted on your phone, so it was sent as it is. Some students may not be able to play it."
                  });
              }
            }, _callee5, null, [[4, 6]]);
          }));
          return _prepareVideoForUpload.apply(this, arguments);
        }
      }
    };
  });
})();

;
(function () {
  function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
  function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
  function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./modulepreload-polyfill-legacy-DbynL9wD.js', './offline-banner-legacy-BUvCFmJK.js', './supabase-legacy-BcOfJ_FC.js', './found-items-legacy-bdrhU5fN.js', './preload-helper-legacy-BE8yj2ir.js', './index-legacy-CypF8kLE.js', './offline-store-legacy-D-XN_81M.js'], function (exports, module) {
    'use strict';

    var installVitePreloadRecovery, initializeLanguageSelector, initializeAppInstallation, initializeTheme, toggleThemeMode, translate, isDark, showSetupCard, setOfflineBanner, supabase, resolveBootUser, saveSchoolSwitches, saveHostelPaymentSettings, addHostel, addRoom, addMealPlan, requestMealSubscription, loadCampusServices, isCampusServicesMissing, isCampusServicesAccessDenied, FOUND_KINDS, KEPT_PLACES, loadMyBedRequests, loadBedRequestsForSchool, loadPrayerRequests, loadHostelAvailability, cancelMealSubscription, reviewMealSubscription, normalizeSchool, reviewHostelPayment, decideBed, answerPrayerRequest, foundKindLabel, keptPlaceLabel, resolveFoundPhoto, updateHostelRoom, submitHostelPayment, cancelBedRequest, bookHostelRoom, loadMealSubscriptions, setFoundItemResult, markFoundItemSeen, loadMyFoundItems, loadMyFoundReports, loadSchoolFoundItems, isFoundItemsMissing, addChaplaincyEvent, sendPrayerRequest, reportFoundItem, clearCampusServices;
    return {
      setters: [null, module => {
        installVitePreloadRecovery = module.i;
        initializeLanguageSelector = module.a;
        initializeAppInstallation = module.b;
        initializeTheme = module.c;
        toggleThemeMode = module.d;
        translate = module.t;
        isDark = module.e;
        showSetupCard = module.f;
        setOfflineBanner = module.s;
      }, module => {
        supabase = module.s;
        resolveBootUser = module.r;
      }, module => {
        saveSchoolSwitches = module.s;
        saveHostelPaymentSettings = module.a;
        addHostel = module.b;
        addRoom = module.c;
        addMealPlan = module.d;
        requestMealSubscription = module.r;
        loadCampusServices = module.l;
        isCampusServicesMissing = module.i;
        isCampusServicesAccessDenied = module.e;
        FOUND_KINDS = module.F;
        KEPT_PLACES = module.K;
        loadMyBedRequests = module.f;
        loadBedRequestsForSchool = module.g;
        loadPrayerRequests = module.h;
        loadHostelAvailability = module.j;
        cancelMealSubscription = module.k;
        reviewMealSubscription = module.m;
        normalizeSchool = module.n;
        reviewHostelPayment = module.o;
        decideBed = module.p;
        answerPrayerRequest = module.q;
        foundKindLabel = module.t;
        keptPlaceLabel = module.u;
        resolveFoundPhoto = module.v;
        updateHostelRoom = module.w;
        submitHostelPayment = module.x;
        cancelBedRequest = module.y;
        bookHostelRoom = module.z;
        loadMealSubscriptions = module.A;
        setFoundItemResult = module.B;
        markFoundItemSeen = module.C;
        loadMyFoundItems = module.D;
        loadMyFoundReports = module.E;
        loadSchoolFoundItems = module.G;
        isFoundItemsMissing = module.H;
        addChaplaincyEvent = module.I;
        sendPrayerRequest = module.J;
        reportFoundItem = module.L;
        clearCampusServices = module.M;
      }, null, null, null],
      execute: function execute() {
        /* A phone camera returns a small, glare-washed picture of a card, and an eaten
           slash turns one student's number into somebody else's. So the photo is
           enlarged and pushed to flat black-on-white before anything reads it, and what
           comes back is always shown to the finder for a confirmation - a report is
           never sent on the machine's word alone. */

        var ENGINE_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js";
        var SCAN_WIDTH = 1800;
        var LOAD_TIMEOUT_MS = 90000;
        var SCAN_TIMEOUT_MS = 120000;

        /* Words a card prints ahead of its number. The reader mangles them often
           enough ("Adm No" came out as "Nim No") that the label only ever ranks a
           candidate - it never decides which token wins on its own. */
        var LABELLED = [/(?:^|[^A-Z])(?:ADM|ADMISSION|NIM|NUM|NUMBER|NO)[.\s]*[:-]\s*([A-Z][A-Z0-9./-]{5,34})/g, /(?:^|[^A-Z])(?:ADM|REG|REGISTR|INDEX|ROLL|MATRIC|ENROLL|SERIAL|COURSE)[A-Z.\s]{0,10}[:-]?\s*([A-Z][A-Z0-9./-]{5,34})/g];

        /* A validity line is the one thing on a card that looks exactly like a number:
           two four-digit years split by whatever the reader made of the words around
           them. Any group that reads as a month, a weekday or a range edge is a date,
           not an admission number. */
        var NOT_A_NUMBER = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC", "MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN", "TO", "TILL", "UNTIL", "FROM", "VALID", "EXPIRY", "DATE", "YEAR", "SEM", "TERM"];
        var enginePromise = null;

        /* The reader is several megabytes of WebAssembly and a language file, so it is
           fetched the first time a photo is actually taken - and thrown away if it
           stalls, so the next attempt gets a fresh copy. */
        function engine() {
          if (!enginePromise) {
            enginePromise = new Promise((resolve, reject) => {
              if (window.Tesseract) {
                resolve(window.Tesseract);
                return;
              }
              var script = document.createElement("script");
              script.src = ENGINE_URL;
              script.async = true;
              script.onload = () => {
                if (window.Tesseract) resolve(window.Tesseract);else reject(new Error("The reader did not start."));
              };
              script.onerror = () => reject(new Error("The reader could not be downloaded."));
              window.setTimeout(() => reject(new Error("The reader took too long to download.")), LOAD_TIMEOUT_MS);
              document.head.appendChild(script);
            }).catch(error => {
              enginePromise = null;
              throw error;
            });
          }
          return enginePromise;
        }

        /* Scale, grey, then clip: the card sits in a few hundred pixels of a photo and
           its background is a pale print, so without this the slashes are the first
           thing the reader loses. */
        function preprocess(_x) {
          return _preprocess.apply(this, arguments);
        }
        function _preprocess() {
          _preprocess = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(file) {
            var bitmap, ratio, width, height, canvas, context, image, data, i, grey;
            return _regenerator().w(function (_context20) {
              while (1) switch (_context20.n) {
                case 0:
                  _context20.n = 1;
                  return window.createImageBitmap(file);
                case 1:
                  bitmap = _context20.v;
                  ratio = Math.min(1, SCAN_WIDTH / Math.max(bitmap.width, bitmap.height));
                  width = Math.max(1, Math.round(bitmap.width * ratio));
                  height = Math.max(1, Math.round(bitmap.height * ratio));
                  canvas = document.createElement("canvas");
                  canvas.width = width;
                  canvas.height = height;
                  context = canvas.getContext("2d", {
                    willReadFrequently: true
                  });
                  context.imageSmoothingQuality = "high";
                  context.drawImage(bitmap, 0, 0, width, height);
                  bitmap.close();
                  image = context.getImageData(0, 0, width, height);
                  data = image.data;
                  for (i = 0; i < data.length; i += 4) {
                    grey = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
                    grey = grey < 96 ? 0 : grey > 190 ? 255 : (grey - 96) * (255 / 94);
                    data[i] = data[i + 1] = data[i + 2] = grey;
                  }
                  context.putImageData(image, 0, 0);
                  return _context20.a(2, canvas);
              }
            }, _callee20);
          }));
          return _preprocess.apply(this, arguments);
        }
        function cleanRun(raw) {
          return raw.replace(/[.\- ]+/g, "/").replace(/\/{2,}/g, "/").replace(/^\/+|\/+$/g, "");
        }
        function usable(token) {
          if (token.length < 6 || token.length > 32) return false;
          if (!token.includes("/")) return false;
          if ((token.match(/\d/g) || []).length < 5) return false;
          return !token.split("/").some(group => NOT_A_NUMBER.includes(group));
        }
        function score(token, isLabelled) {
          var value = isLabelled ? 60 : 0;
          var groups = token.split("/");
          value += Math.min(groups.length, 5) * 6;
          if (/^[A-Z]{1,4}\//.test(token)) value += 12;
          var digits = (token.match(/\d/g) || []).length;
          value -= Math.abs(digits - 8);
          if (/\d{4}/.test(token)) value += 6;
          return value;
        }

        /* Ranked, best first. The page fills the box with the first one and the finder
           is free to disagree with it. */
        function numberCandidates(text) {
          var lines = String(text || "").toUpperCase().split(/\n+/);
          var best = new Map();
          var offer = (raw, isLabelled) => {
            var token = cleanRun(raw);
            if (!usable(token)) return;
            var value = score(token, isLabelled);
            if (!best.has(token) || best.get(token) < value) best.set(token, value);
          };
          var _iterator = _createForOfIteratorHelper(lines),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var line = _step.value;
              for (var _i = 0, _LABELLED = LABELLED; _i < _LABELLED.length; _i++) {
                var pattern = _LABELLED[_i];
                pattern.lastIndex = 0;
                var match = pattern.exec(line);
                while (match) {
                  offer(match[1], true);
                  match = pattern.exec(line);
                }
              }
              var _iterator2 = _createForOfIteratorHelper(line.match(/[A-Z0-9][A-Z0-9./-]{4,34}[A-Z0-9]/g) || []),
                _step2;
              try {
                for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                  var raw = _step2.value;
                  offer(raw, false);
                }
              } catch (err) {
                _iterator2.e(err);
              } finally {
                _iterator2.f();
              }
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          return [...best.entries()].sort((a, b) => b[1] - a[1]).map(entry => entry[0]);
        }

        /* Some Android WebView builds ship an on-device text reader. It is free and
           fast, so it is tried first; when it is absent or comes back with nothing
           worth looking at, the WebAssembly reader takes over. */
        function nativeText(_x2) {
          return _nativeText.apply(this, arguments);
        }
        function _nativeText() {
          _nativeText = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(file) {
            var bitmap, blocks, _t;
            return _regenerator().w(function (_context21) {
              while (1) switch (_context21.p = _context21.n) {
                case 0:
                  if (!(typeof window.TextDetector !== "function")) {
                    _context21.n = 1;
                    break;
                  }
                  return _context21.a(2, "");
                case 1:
                  bitmap = null;
                  _context21.p = 2;
                  _context21.n = 3;
                  return window.createImageBitmap(file);
                case 3:
                  bitmap = _context21.v;
                  _context21.n = 4;
                  return new window.TextDetector({
                    mode: "single"
                  }).detect(bitmap);
                case 4:
                  blocks = _context21.v;
                  if (!(!Array.isArray(blocks) || !blocks.length)) {
                    _context21.n = 5;
                    break;
                  }
                  return _context21.a(2, "");
                case 5:
                  return _context21.a(2, blocks.slice().sort((a, b) => {
                    var _a$boundingBox, _b$boundingBox;
                    return (((_a$boundingBox = a.boundingBox) === null || _a$boundingBox === void 0 || (_a$boundingBox = _a$boundingBox.origin) === null || _a$boundingBox === void 0 ? void 0 : _a$boundingBox.y) || 0) - (((_b$boundingBox = b.boundingBox) === null || _b$boundingBox === void 0 || (_b$boundingBox = _b$boundingBox.origin) === null || _b$boundingBox === void 0 ? void 0 : _b$boundingBox.y) || 0);
                  }).map(block => String((block === null || block === void 0 ? void 0 : block.rawValue) || "")).join("\n"));
                case 6:
                  _context21.p = 6;
                  _t = _context21.v;
                  console.warn("The on-device text reader could not be used:", _t);
                  return _context21.a(2, "");
                case 7:
                  _context21.p = 7;
                  bitmap === null || bitmap === void 0 || bitmap.close();
                  return _context21.f(7);
                case 8:
                  return _context21.a(2);
              }
            }, _callee21, null, [[2, 6, 7, 8]]);
          }));
          return _nativeText.apply(this, arguments);
        }
        function withDeadline(promise, ms, message) {
          var timer;
          return Promise.race([promise.then(value => {
            clearTimeout(timer);
            return value;
          }), new Promise((_, reject) => {
            timer = window.setTimeout(() => reject(new Error(message)), ms);
          })]);
        }
        function readNumberFromPhoto(_x3) {
          return _readNumberFromPhoto.apply(this, arguments);
        }
        function _readNumberFromPhoto() {
          _readNumberFromPhoto = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(file, onStage = () => {}) {
            var text, pooled, onDevice, worker, Tesseract, canvas, _yield$withDeadline, data, message, found, _t2;
            return _regenerator().w(function (_context22) {
              while (1) switch (_context22.p = _context22.n) {
                case 0:
                  if (file) {
                    _context22.n = 1;
                    break;
                  }
                  return _context22.a(2, {
                    ok: false,
                    message: "Take a photo of the document first."
                  });
                case 1:
                  text = [];
                  _context22.n = 2;
                  return nativeText(file).catch(() => "");
                case 2:
                  pooled = _context22.v;
                  onDevice = numberCandidates(pooled);
                  if (!onDevice.length) {
                    _context22.n = 3;
                    break;
                  }
                  return _context22.a(2, {
                    ok: true,
                    number: onDevice[0],
                    native: true
                  });
                case 3:
                  text.push(pooled);
                  onStage("engine");
                  worker = null;
                  _context22.p = 4;
                  _context22.n = 5;
                  return engine();
                case 5:
                  Tesseract = _context22.v;
                  _context22.n = 6;
                  return preprocess(file).catch(() => null);
                case 6:
                  canvas = _context22.v;
                  onStage("read");
                  _context22.n = 7;
                  return withDeadline(Tesseract.createWorker("eng", 1, {
                    logger: () => {}
                  }), LOAD_TIMEOUT_MS, "The reader took too long to start.");
                case 7:
                  worker = _context22.v;
                  _context22.n = 8;
                  return withDeadline(worker.recognize(canvas || file), SCAN_TIMEOUT_MS, "The reader took too long over this photo.");
                case 8:
                  _yield$withDeadline = _context22.v;
                  data = _yield$withDeadline.data;
                  text.push(String((data === null || data === void 0 ? void 0 : data.text) || ""));
                  _context22.n = 10;
                  break;
                case 9:
                  _context22.p = 9;
                  _t2 = _context22.v;
                  console.warn("The photograph could not be read:", _t2);
                  message = String((_t2 === null || _t2 === void 0 ? void 0 : _t2.message) || "");
                  return _context22.a(2, {
                    ok: false,
                    message: /download|network|start|too long/i.test(message) ? "The reader could not be loaded. Check your connection and type the number." : "The number could not be read from this photo. Type it as it is printed."
                  });
                case 10:
                  _context22.p = 10;
                  if (worker) worker.terminate().catch(() => {});
                  return _context22.f(10);
                case 11:
                  found = numberCandidates(text.join("\n"));
                  if (!found.length) {
                    _context22.n = 12;
                    break;
                  }
                  return _context22.a(2, {
                    ok: true,
                    number: found[0]
                  });
                case 12:
                  return _context22.a(2, {
                    ok: false,
                    message: "Nothing on that photo looks like a registration number. Type it yourself."
                  });
              }
            }, _callee22, null, [[4, 9, 10, 11]]);
          }));
          return _readNumberFromPhoto.apply(this, arguments);
        }
        var clearPreloadRetry = installVitePreloadRecovery();
        initializeLanguageSelector();
        initializeAppInstallation();
        var $ = id => document.getElementById(id);
        var themeToggle = $("theme-toggle");
        function renderThemeLabel() {
          themeToggle.textContent = translate(isDark() ? "☀️ Day Mode" : "🌙 Night Mode");
          themeToggle.setAttribute("aria-pressed", String(isDark()));
        }
        initializeTheme(renderThemeLabel);
        themeToggle.addEventListener("click", () => {
          toggleThemeMode();
          renderThemeLabel();
        });
        var DEPARTMENTS = [{
          key: "accommodation",
          label: "🏠 Hostels",
          section: "bed-section"
        }, {
          key: "catering",
          label: "🍽 Catering",
          section: "catering-section"
        }, {
          key: "chaplaincy",
          label: "✝ Chaplaincy",
          section: "chaplaincy-section"
        }];
        var WEEKDAYS = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        var user = null;
        var profile = null;
        var school = "";
        var pack = null;
        var packReady = false;
        var hostelGenderFilter = "";
        var selectedHostelId = "";
        var myBeds = [];
        var officeBeds = [];
        var myMealSubscriptions = [];
        var officeMealSubscriptions = [];
        var roomAvailability = new Map();
        var roomAvailabilityReady = false;
        var prayers = [];
        var myFounds = [];
        var myReports = [];
        var deskFounds = [];
        function state(message) {
          var element = $("page-status");
          element.textContent = translate(message);
          element.hidden = !message;
        }
        function setStatus(element, message, kind = "") {
          element.textContent = translate(message);
          element.className = `status ${kind}`.trim();
        }
        function loadFailed(message) {
          state(message);
          $("none-panel").hidden = true;
          $("dept-chips").hidden = true;
          DEPARTMENTS.forEach(department => {
            $(department.section).hidden = true;
          });
        }
        function moneyOf(value) {
          var amount = Number(value);
          if (!Number.isFinite(amount) || amount <= 0) return "";
          return `KES ${amount.toLocaleString("en-KE")}`;
        }
        function suggestedSemester() {
          var now = new Date();
          var year = now.getFullYear();
          return now.getMonth() >= 7 ? `${year}/${year + 1}-1` : `${year - 1}/${year}-2`;
        }

        /* Database words are never shown as they are - each one is looked up here
           first so every language gets a sentence rather than a code. */
        var GENDER_LABELS = {
          men: "Men",
          women: "Women",
          mixed: "Mixed"
        };
        var BED_STATUS = {
          pending: "waiting for the office",
          approved: "booked",
          rejected: "refused",
          cancelled: "withdrawn"
        };
        var MEAL_KINDS = {
          full: "Three meals a day",
          half: "Two meals a day",
          light: "One meal a day",
          self_catering: "Self catering",
          other: "Other"
        };
        var EVENT_KINDS = {
          chapel: "Chapel service",
          crusade: "Crusade",
          prayer: "Prayer meeting",
          fellowship: "Fellowship",
          service: "Worship service",
          retreat: "Retreat",
          other: "Something else"
        };
        var REQUEST_KINDS = {
          prayer: "A prayer",
          counsel: "Someone to talk to",
          thanksgiving: "Thanks",
          other: "Something else"
        };
        function isOffice() {
          if (!profile) return false;
          if (profile.role === "admin") return true;
          var sameSchool = normalizeSchool(profile.university) === normalizeSchool(school);
          return sameSchool && (profile.role === "lecturer" || profile.role === "security") && profile.employment_status !== "passive";
        }
        function isHousingOffice() {
          if (!profile) return false;
          if (profile.role === "admin") return true;
          return normalizeSchool(profile.university) === normalizeSchool(school) && (profile.staff_titles || []).includes("housing_officer") && profile.employment_status !== "passive";
        }
        function isChaplain() {
          if (!profile) return false;
          if (profile.role === "admin") return true;
          return profile.role === "chaplain" && normalizeSchool(profile.university) === normalizeSchool(school);
        }

        /* ------------------------------------------------------------
         * Chips and section visibility
         * ------------------------------------------------------------ */

        function renderChips() {
          var row = $("dept-chips");
          if (!packReady) {
            row.hidden = true;
            return;
          }
          var open = DEPARTMENTS.filter(department => {
            var _pack$switches;
            return Boolean(pack === null || pack === void 0 || (_pack$switches = pack.switches) === null || _pack$switches === void 0 ? void 0 : _pack$switches[department.key]);
          });
          row.hidden = !open.length;
          row.replaceChildren(...open.map(department => {
            var chip = document.createElement("a");
            chip.className = "dept-chip on";
            chip.href = `#${department.section}`;
            chip.textContent = translate(department.label);
            return chip;
          }));
          DEPARTMENTS.forEach(department => {
            $(department.section).hidden = !open.some(item => item.key === department.key);
          });
          $("none-panel").hidden = Boolean(pack === null || pack === void 0 ? void 0 : pack.switches) && open.length > 0;
        }

        /* ------------------------------------------------------------
         * Accommodation
         * ------------------------------------------------------------ */

        function bedRow(bed) {
          var card = document.createElement("div");
          card.className = "uni-card";
          var head = document.createElement("div");
          head.className = "uni-head";
          var name = document.createElement("h3");
          name.className = "uni-name";
          name.textContent = `${bed.hostel_name || bed.hostel || "—"} · ${bed.room_label || bed.room}`;
          var meta = document.createElement("span");
          meta.className = "uni-meta";
          meta.textContent = `${bed.semester} · ${translate(BED_STATUS[bed.status] || "waiting for the office")}`;
          head.append(name, meta);
          card.appendChild(head);
          if (bed.request_note) {
            var note = document.createElement("p");
            note.className = "uni-note";
            note.textContent = bed.request_note;
            card.appendChild(note);
          }
          if (bed.decision_note) {
            var _note = document.createElement("p");
            _note.className = "uni-note";
            _note.textContent = `${translate("The office said")}: ${bed.decision_note}`;
            card.appendChild(_note);
          }
          var payment = bed.payment_details || {};
          if (payment.paybill_number || payment.bank_account_number) {
            var details = document.createElement("p");
            details.className = "uni-note";
            var lines = [];
            if (payment.paybill_number) lines.push(`Paybill: ${payment.paybill_number}${payment.paybill_account_hint ? ` · Account: ${payment.paybill_account_hint}` : ""}`);
            if (payment.bank_account_number) lines.push(`Bank: ${[payment.bank_name, payment.bank_branch, payment.bank_account_name, payment.bank_account_number].filter(Boolean).join(" · ")}`);
            if (payment.note) lines.push(payment.note);
            details.textContent = `University payment details · ${lines.join(" | ")}`;
            card.appendChild(details);
          }
          var paymentState = document.createElement("p");
          paymentState.className = "uni-note";
          paymentState.textContent = `Payment: ${translate({
            instructions_sent: "awaiting your payment",
            submitted: "reference submitted for review",
            verified: "verified by the housing office",
            rejected: "reference needs correction"
          }[bed.payment_status] || bed.payment_status || "not submitted")}`;
          card.appendChild(paymentState);
          if (bed.payment_reference) {
            var reference = document.createElement("p");
            reference.className = "uni-note";
            reference.textContent = `Payment reference: ${bed.payment_reference}`;
            card.appendChild(reference);
          }
          if (bed.payment_review_note) {
            var reviewNote = document.createElement("p");
            reviewNote.className = "uni-note";
            reviewNote.textContent = `Housing office: ${bed.payment_review_note}`;
            card.appendChild(reviewNote);
          }
          if (bed.status === "pending" && ["instructions_sent", "rejected"].includes(bed.payment_status)) {
            var entry = document.createElement("div");
            entry.className = "room-row";
            var _reference = document.createElement("input");
            _reference.type = "text";
            _reference.maxLength = 120;
            _reference.autocomplete = "off";
            _reference.placeholder = translate("M-Pesa transaction code or bank reference");
            _reference.setAttribute("aria-label", _reference.placeholder);
            _reference.style.cssText = "flex:1;min-width:180px;padding:9px 10px;border:1px solid var(--border);border-radius:10px;background:var(--input);color:var(--text);font:inherit;font-size:14px";
            var send = document.createElement("button");
            send.type = "button";
            send.className = "go";
            send.textContent = translate("Submit payment reference");
            send.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
              var result;
              return _regenerator().w(function (_context) {
                while (1) switch (_context.n) {
                  case 0:
                    send.disabled = true;
                    _context.n = 1;
                    return submitHostelPayment(supabase, {
                      bookingId: bed.booking_id,
                      reference: _reference.value
                    });
                  case 1:
                    result = _context.v;
                    setStatus($("hostel-status"), result.message, result.ok ? "success" : "error");
                    if (!result.ok) {
                      _context.n = 3;
                      break;
                    }
                    _context.n = 2;
                    return refreshBeds();
                  case 2:
                    _context.n = 4;
                    break;
                  case 3:
                    send.disabled = false;
                  case 4:
                    return _context.a(2);
                }
              }, _callee);
            })));
            entry.append(_reference, send);
            card.appendChild(entry);
          }
          if (bed.status === "pending" || bed.status === "approved") {
            var cancel = document.createElement("button");
            cancel.type = "button";
            cancel.textContent = translate(bed.status === "approved" ? "Cancel this booking" : "Withdraw this request");
            cancel.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
              var done;
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.n) {
                  case 0:
                    cancel.disabled = true;
                    _context2.n = 1;
                    return cancelBedRequest(supabase, bed.booking_id || bed.id);
                  case 1:
                    done = _context2.v;
                    state(done.message);
                    if (!done.ok) {
                      _context2.n = 4;
                      break;
                    }
                    _context2.n = 2;
                    return refreshBeds();
                  case 2:
                    _context2.n = 3;
                    return refreshRoomAvailability();
                  case 3:
                    _context2.n = 5;
                    break;
                  case 4:
                    cancel.disabled = false;
                  case 5:
                    return _context2.a(2);
                }
              }, _callee2);
            })));
            card.appendChild(cancel);
          }
          return card;
        }
        function roomRow(hostel, room) {
          var row = document.createElement("div");
          row.className = "room-row";
          var label = document.createElement("span");
          label.className = "room-label";
          label.textContent = room.label;
          var meta = document.createElement("span");
          meta.className = "room-meta";
          var fee = moneyOf(room.fee_semester);
          var available = roomAvailability.get(room.id);
          meta.textContent = [`${translate("Room capacity")}: ${room.capacity}`, available === undefined ? "" : `${available} ${translate("available")}`, room.meal_included ? translate("meals included") : "", fee ? `${translate("fee")} ${fee}` : ""].filter(Boolean).join(" · ");
          row.append(label, meta);
          var ask = document.createElement("button");
          ask.type = "button";
          ask.className = "go";
          if (!user) {
            ask.textContent = translate("Sign in to book this room");
            ask.addEventListener("click", () => {
              window.location.href = "/#loginForm";
            });
          } else {
            ask.textContent = translate(available === undefined ? "Request this room" : "Book this room");
            ask.disabled = available !== undefined && available < 1;
            if (available < 1) ask.textContent = translate("Fully booked");
            ask.addEventListener("click", () => openAskForm(row, hostel, room, ask));
          }
          row.appendChild(ask);
          return row;
        }

        /* The form for one room appears under that room, so the page never uses a
           browser dialog - an APK has no dialog box to answer. */
        function openAskForm(row, hostel, room, ask) {
          if (row.querySelector(".ask-form")) {
            row.querySelector(".ask-form").remove();
            ask.textContent = translate("Book a place");
            return;
          }
          ask.textContent = translate("Close");
          var form = document.createElement("div");
          form.className = "ask-form";
          form.style.flexBasis = "100%";
          var semester = document.createElement("input");
          semester.type = "text";
          semester.maxLength = 40;
          semester.value = suggestedSemester();
          semester.setAttribute("aria-label", translate("Which semester"));
          var note = document.createElement("input");
          note.type = "text";
          note.maxLength = 400;
          note.placeholder = translate("Anything the office should know");
          note.setAttribute("aria-label", translate("Anything the office should know"));
          var send = document.createElement("button");
          send.type = "button";
          send.className = "go";
          send.textContent = translate("Confirm booking");
          send.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
            var done;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  send.disabled = true;
                  _context3.n = 1;
                  return bookHostelRoom(supabase, {
                    roomId: room.id,
                    semester: semester.value,
                    note: note.value
                  });
                case 1:
                  done = _context3.v;
                  setStatus($("hostel-status"), done.message, done.ok ? "success" : "error");
                  if (done.missing) mountSetupCard();
                  if (!done.ok) {
                    _context3.n = 4;
                    break;
                  }
                  form.remove();
                  _context3.n = 2;
                  return refreshBeds();
                case 2:
                  _context3.n = 3;
                  return refreshRoomAvailability();
                case 3:
                  _context3.n = 5;
                  break;
                case 4:
                  send.disabled = false;
                  _context3.n = 5;
                  return refreshRoomAvailability();
                case 5:
                  return _context3.a(2);
              }
            }, _callee3);
          })));
          var style = {
            width: "100%",
            margin: "6px 0 0",
            padding: "8px 10px",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            background: "var(--input)",
            color: "var(--text)",
            font: "inherit",
            fontSize: "14px"
          };
          Object.assign(semester.style, style);
          Object.assign(note.style, style);
          form.append(semester, note, send);
          row.appendChild(form);
        }
        function roomOfficeEditor(room) {
          if (!isHousingOffice()) return null;
          var controls = document.createElement("div");
          controls.className = "room-row";
          var label = document.createElement("input");
          label.type = "text";
          label.maxLength = 40;
          label.value = room.label;
          label.setAttribute("aria-label", translate("Official room number"));
          var places = document.createElement("select");
          places.setAttribute("aria-label", translate("Students per room"));
          for (var _i2 = 0, _arr = [1, 2, 3]; _i2 < _arr.length; _i2++) {
            var count = _arr[_i2];
            var option = document.createElement("option");
            option.value = String(count);
            option.textContent = `${count} ${translate(count === 1 ? "student" : "students")}`;
            places.appendChild(option);
          }
          places.value = String([1, 2, 3].includes(Number(room.capacity)) ? room.capacity : 1);
          var save = document.createElement("button");
          save.type = "button";
          save.textContent = translate("Save room details");
          save.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
            var result;
            return _regenerator().w(function (_context4) {
              while (1) switch (_context4.n) {
                case 0:
                  save.disabled = true;
                  _context4.n = 1;
                  return updateHostelRoom(supabase, {
                    roomId: room.id,
                    label: label.value,
                    capacity: places.value
                  });
                case 1:
                  result = _context4.v;
                  setStatus($("hostel-status"), result.message, result.ok ? "success" : "error");
                  if (!result.ok) {
                    _context4.n = 3;
                    break;
                  }
                  _context4.n = 2;
                  return loadSchool(school);
                case 2:
                  _context4.n = 4;
                  break;
                case 3:
                  save.disabled = false;
                case 4:
                  return _context4.a(2);
              }
            }, _callee4);
          })));
          var style = {
            minWidth: "110px",
            padding: "8px 10px",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            background: "var(--input)",
            color: "var(--text)",
            font: "inherit",
            fontSize: "14px"
          };
          Object.assign(label.style, style);
          Object.assign(places.style, style);
          controls.append(label, places, save);
          return controls;
        }
        function renderHostels() {
          var list = $("hostel-list");
          list.replaceChildren();
          var hostels = (pack === null || pack === void 0 ? void 0 : pack.hostels) || [];
          if (!hostels.length) {
            var empty = document.createElement("p");
            empty.className = "state";
            empty.textContent = translate("This school has not named a hostel yet. Somebody who works there adds the first one below.");
            list.appendChild(empty);
          }
          if (hostels.length) {
            var categories = document.createElement("div");
            categories.className = "room-row";
            categories.setAttribute("aria-label", selectedHostelId ? "Return to hostels" : hostelGenderFilter ? "Return to hostel categories" : "Choose a hostel category");
            if (selectedHostelId) {
              var back = document.createElement("button");
              back.type = "button";
              back.textContent = "< Back to hostels";
              back.addEventListener("click", () => {
                selectedHostelId = "";
                renderHostels();
              });
              categories.appendChild(back);
            } else if (hostelGenderFilter) {
              var _back = document.createElement("button");
              _back.type = "button";
              _back.textContent = "< Back to hostel options";
              _back.addEventListener("click", () => {
                hostelGenderFilter = "";
                renderHostels();
              });
              categories.appendChild(_back);
            } else {
              var _loop = function _loop() {
                var category = _arr2[_i3];
                var button = document.createElement("button");
                button.type = "button";
                button.className = "go";
                button.textContent = category.label;
                button.setAttribute("aria-pressed", "false");
                button.addEventListener("click", () => {
                  hostelGenderFilter = category.gender;
                  selectedHostelId = "";
                  renderHostels();
                });
                categories.appendChild(button);
              };
              for (var _i3 = 0, _arr2 = [{
                  gender: "women",
                  label: "Women's hostels"
                }, {
                  gender: "men",
                  label: "Men's hostels"
                }]; _i3 < _arr2.length; _i3++) {
                _loop();
              }
            }
            list.appendChild(categories);
          }
          var visibleHostels = hostelGenderFilter ? hostels.filter(hostel => hostel.gender === hostelGenderFilter || hostel.gender === "mixed") : [];
          if (selectedHostelId && !visibleHostels.some(hostel => hostel.id === selectedHostelId)) {
            selectedHostelId = "";
          }
          if (hostelGenderFilter && !selectedHostelId) {
            var _iterator3 = _createForOfIteratorHelper(visibleHostels),
              _step3;
            try {
              var _loop2 = function _loop2() {
                var hostel = _step3.value;
                var button = document.createElement("button");
                button.type = "button";
                button.className = "go";
                var available = hostel.rooms.filter(room => (roomAvailability.get(room.id) || 0) > 0).length;
                var count = user && roomAvailabilityReady ? `${available} rooms available` : `${hostel.rooms.length} rooms`;
                button.textContent = `${hostel.name} · ${count}`;
                button.style.cssText = "display:block;width:100%;margin:8px 0;text-align:left";
                button.addEventListener("click", () => {
                  selectedHostelId = hostel.id;
                  renderHostels();
                });
                list.appendChild(button);
              };
              for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                _loop2();
              }
            } catch (err) {
              _iterator3.e(err);
            } finally {
              _iterator3.f();
            }
          }
          var chosenHostel = selectedHostelId ? visibleHostels.find(hostel => hostel.id === selectedHostelId) : null;
          for (var _i4 = 0, _arr3 = chosenHostel ? [chosenHostel] : []; _i4 < _arr3.length; _i4++) {
            var hostel = _arr3[_i4];
            var card = document.createElement("div");
            card.className = "uni-card";
            var head = document.createElement("div");
            head.className = "uni-head";
            var name = document.createElement("h3");
            name.className = "uni-name";
            name.textContent = hostel.name;
            var chip = document.createElement("span");
            chip.className = `kind-chip kind-${hostel.gender}`;
            chip.textContent = translate(GENDER_LABELS[hostel.gender] || "Mixed");
            head.append(name, chip);
            if (hostel.address || hostel.note) {
              var meta = document.createElement("span");
              meta.className = "uni-meta";
              meta.textContent = [hostel.address, hostel.note].filter(Boolean).join(" · ");
              head.appendChild(meta);
            }
            card.appendChild(head);
            var roomCount = document.createElement("p");
            roomCount.className = "uni-meta";
            // Show the booking controls to every signed-in member. The booking RPC
            // remains the authority and checks student role, university email and
            // registration number before it creates a booking.
            var studentView = Boolean(user);
            var availableRoomCount = hostel.rooms.filter(room => (roomAvailability.get(room.id) || 0) > 0).length;
            roomCount.textContent = studentView ? roomAvailabilityReady ? `${availableRoomCount} / ${hostel.rooms.length} ${translate("rooms available this semester")}` : translate("Live availability is unavailable. You can still request a room; the server will check capacity.") : `${hostel.rooms.length} ${translate("rooms listed")}`;
            card.appendChild(roomCount);
            if (studentView && !roomAvailabilityReady) {
              var waiting = document.createElement("p");
              waiting.className = "uni-note";
              waiting.textContent = translate("Live availability could not be loaded. You can still request a room; it will be reserved only if the server confirms space.");
              card.appendChild(waiting);
            } else if (!hostel.rooms.length) {
              var none = document.createElement("p");
              none.className = "uni-note";
              none.textContent = translate("No room has been listed here yet.");
              card.appendChild(none);
            } else if (studentView && availableRoomCount < 1) {
              var _none = document.createElement("p");
              _none.className = "uni-note";
              _none.textContent = translate("No rooms are available for this semester.");
              card.appendChild(_none);
            }
            var visibleRooms = studentView && roomAvailabilityReady ? hostel.rooms.filter(room => (roomAvailability.get(room.id) || 0) > 0) : hostel.rooms;
            var _iterator4 = _createForOfIteratorHelper(visibleRooms),
              _step4;
            try {
              for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                var room = _step4.value;
                card.appendChild(roomRow(hostel, room));
                var editor = roomOfficeEditor(room);
                if (editor) card.appendChild(editor);
              }
            } catch (err) {
              _iterator4.e(err);
            } finally {
              _iterator4.f();
            }
            list.appendChild(card);
          }
          var select = $("room-hostel");
          select.replaceChildren(...hostels.map(hostel => {
            var option = document.createElement("option");
            option.value = hostel.id;
            option.textContent = hostel.name;
            return option;
          }));
          $("hostel-add-panel").hidden = !isHousingOffice();
          $("office-panel").hidden = !isHousingOffice();
        }
        function renderBeds() {
          var mine = $("my-bed-list");
          mine.replaceChildren();
          $("my-bed-heading").hidden = !myBeds.length;
          var _iterator5 = _createForOfIteratorHelper(myBeds),
            _step5;
          try {
            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
              var bed = _step5.value;
              mine.appendChild(bedRow(bed));
            }
          } catch (err) {
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
          var office = $("office-list");
          office.replaceChildren();
          var _iterator6 = _createForOfIteratorHelper(officeBeds),
            _step6;
          try {
            var _loop3 = function _loop3() {
              var bed = _step6.value;
              var card = document.createElement("div");
              card.className = "uni-card";
              var head = document.createElement("div");
              head.className = "uni-head";
              var name = document.createElement("h3");
              name.className = "uni-name";
              name.textContent = `${bed.student_name || translate("A student")} · ${bed.hostel_name} ${bed.room_label}`;
              var meta = document.createElement("span");
              meta.className = "uni-meta";
              var approved = `${bed.beds_approved || 0}/${bed.room_capacity || "?"}`;
              meta.textContent = `${bed.semester} · ${translate(BED_STATUS[bed.status] || bed.status)} · ${translate("beds given")} ${approved}`;
              head.append(name, meta);
              card.appendChild(head);
              if (bed.registration_number) {
                var reg = document.createElement("p");
                reg.className = "uni-note";
                reg.textContent = bed.registration_number;
                card.appendChild(reg);
              }
              if (bed.request_note) {
                var note = document.createElement("p");
                note.className = "uni-note";
                note.textContent = bed.request_note;
                card.appendChild(note);
              }
              var pay = document.createElement("p");
              pay.className = "uni-note";
              pay.textContent = `Payment: ${bed.payment_status || "not submitted"}${bed.payment_reference ? ` · ${bed.payment_reference}` : ""}`;
              card.appendChild(pay);
              if (bed.payment_review_note) {
                var review = document.createElement("p");
                review.className = "uni-note";
                review.textContent = `Review note: ${bed.payment_review_note}`;
                card.appendChild(review);
              }
              if (bed.status === "pending") {
                var decide = document.createElement("div");
                decide.className = "room-row";
                var _note2 = document.createElement("input");
                _note2.type = "text";
                _note2.maxLength = 400;
                _note2.placeholder = translate("Say why, so the student knows");
                _note2.setAttribute("aria-label", translate("Say why, so the student knows"));
                _note2.style.cssText = "flex:1;min-width:140px;padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--input);color:var(--text);font:inherit;font-size:14px";
                decide.appendChild(_note2);
                if (bed.payment_status === "submitted") {
                  var _loop4 = function _loop4() {
                    var verified = _arr4[_i5];
                    var button = document.createElement("button");
                    button.type = "button";
                    button.className = verified ? "go" : "";
                    button.textContent = translate(verified ? "Verify payment" : "Decline payment");
                    button.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
                      var result;
                      return _regenerator().w(function (_context5) {
                        while (1) switch (_context5.n) {
                          case 0:
                            button.disabled = true;
                            _context5.n = 1;
                            return reviewHostelPayment(supabase, {
                              bookingId: bed.booking_id,
                              verified,
                              note: _note2.value
                            });
                          case 1:
                            result = _context5.v;
                            setStatus($("office-status"), result.message, result.ok ? "success" : "error");
                            if (!result.ok) {
                              _context5.n = 3;
                              break;
                            }
                            _context5.n = 2;
                            return refreshBeds();
                          case 2:
                            _context5.n = 4;
                            break;
                          case 3:
                            button.disabled = false;
                          case 4:
                            return _context5.a(2);
                        }
                      }, _callee5);
                    })));
                    decide.appendChild(button);
                  };
                  for (var _i5 = 0, _arr4 = [true, false]; _i5 < _arr4.length; _i5++) {
                    _loop4();
                  }
                }
                var _loop5 = function _loop5() {
                  var decision = _arr5[_i6];
                  var button = document.createElement("button");
                  button.type = "button";
                  button.className = decision === "approved" ? "go" : "";
                  button.textContent = translate(decision === "approved" ? "Give the bed" : "Refuse");
                  if (decision === "approved" && bed.payment_status !== "verified") {
                    button.disabled = true;
                    button.title = translate("Verify the student's payment reference first");
                  }
                  button.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
                    var done;
                    return _regenerator().w(function (_context6) {
                      while (1) switch (_context6.n) {
                        case 0:
                          button.disabled = true;
                          _context6.n = 1;
                          return decideBed(supabase, {
                            bookingId: bed.booking_id,
                            decision,
                            note: _note2.value
                          });
                        case 1:
                          done = _context6.v;
                          setStatus($("office-status"), done.message, done.ok ? "success" : "error");
                          if (!done.ok) {
                            _context6.n = 3;
                            break;
                          }
                          _context6.n = 2;
                          return refreshBeds();
                        case 2:
                          _context6.n = 4;
                          break;
                        case 3:
                          button.disabled = false;
                        case 4:
                          return _context6.a(2);
                      }
                    }, _callee6);
                  })));
                  decide.appendChild(button);
                };
                for (var _i6 = 0, _arr5 = ["approved", "rejected"]; _i6 < _arr5.length; _i6++) {
                  _loop5();
                }
                card.appendChild(decide);
              }
              office.appendChild(card);
            };
            for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
              _loop3();
            }
          } catch (err) {
            _iterator6.e(err);
          } finally {
            _iterator6.f();
          }
          if (isHousingOffice() && !officeBeds.length) {
            var empty = document.createElement("p");
            empty.className = "state";
            empty.textContent = translate("No bed is waiting for a decision.");
            office.appendChild(empty);
          }
        }
        function refreshBeds() {
          return _refreshBeds.apply(this, arguments);
        }
        function _refreshBeds() {
          _refreshBeds = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23() {
            var _t3, _t4, _t5, _t6;
            return _regenerator().w(function (_context23) {
              while (1) switch (_context23.n) {
                case 0:
                  if (!user) {
                    _context23.n = 3;
                    break;
                  }
                  _context23.n = 1;
                  return loadMyBedRequests(supabase);
                case 1:
                  _t4 = _context23.v;
                  if (_t4) {
                    _context23.n = 2;
                    break;
                  }
                  _t4 = [];
                case 2:
                  _t3 = _t4;
                  _context23.n = 4;
                  break;
                case 3:
                  _t3 = [];
                case 4:
                  myBeds = _t3;
                  if (!isHousingOffice()) {
                    _context23.n = 7;
                    break;
                  }
                  _context23.n = 5;
                  return loadBedRequestsForSchool(supabase, school);
                case 5:
                  _t6 = _context23.v;
                  if (_t6) {
                    _context23.n = 6;
                    break;
                  }
                  _t6 = [];
                case 6:
                  _t5 = _t6;
                  _context23.n = 8;
                  break;
                case 7:
                  _t5 = [];
                case 8:
                  officeBeds = _t5;
                  renderBeds();
                case 9:
                  return _context23.a(2);
              }
            }, _callee23);
          }));
          return _refreshBeds.apply(this, arguments);
        }
        function refreshRoomAvailability() {
          return _refreshRoomAvailability.apply(this, arguments);
        }
        function _refreshRoomAvailability() {
          _refreshRoomAvailability = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24() {
            var availability;
            return _regenerator().w(function (_context24) {
              while (1) switch (_context24.n) {
                case 0:
                  roomAvailabilityReady = false;
                  roomAvailability = new Map();
                  if (!user) {
                    _context24.n = 2;
                    break;
                  }
                  _context24.n = 1;
                  return loadHostelAvailability(supabase, {
                    school,
                    semester: suggestedSemester()
                  });
                case 1:
                  availability = _context24.v;
                  roomAvailability = availability || new Map();
                  roomAvailabilityReady = Boolean(availability);
                case 2:
                  renderHostels();
                case 3:
                  return _context24.a(2);
              }
            }, _callee24);
          }));
          return _refreshRoomAvailability.apply(this, arguments);
        }
        /* ------------------------------------------------------------
         * Catering
         * ------------------------------------------------------------ */
        function renderMeals() {
          var list = $("meal-list");
          list.replaceChildren();
          var plans = (pack === null || pack === void 0 ? void 0 : pack.mealPlans) || [];
          if (!plans.length) {
            var empty = document.createElement("p");
            empty.className = "state";
            empty.textContent = translate("The catering office has not put a plan up yet.");
            list.appendChild(empty);
          }
          var _iterator7 = _createForOfIteratorHelper(plans),
            _step7;
          try {
            for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
              var plan = _step7.value;
              var card = document.createElement("div");
              card.className = "uni-card";
              var head = document.createElement("div");
              head.className = "uni-head";
              var name = document.createElement("h3");
              name.className = "uni-name";
              name.textContent = plan.name;
              var chip = document.createElement("span");
              chip.className = "kind-chip kind-site";
              chip.textContent = translate(MEAL_KINDS[plan.kind] || "Other");
              head.append(name, chip);
              card.appendChild(head);
              var price = [moneyOf(plan.price_weekly) && `${translate("per week")} ${moneyOf(plan.price_weekly)}`, moneyOf(plan.price_semester) && `${translate("per semester")} ${moneyOf(plan.price_semester)}`].filter(Boolean).join(" · ");
              if (price) {
                var meta = document.createElement("p");
                meta.className = "uni-meta";
                meta.textContent = price;
                card.appendChild(meta);
              }
              if (plan.menu) {
                var menu = document.createElement("p");
                menu.className = "uni-note";
                menu.textContent = plan.menu;
                menu.style.whiteSpace = "pre-line";
                card.appendChild(menu);
              }
              if (plan.note) {
                var note = document.createElement("p");
                note.className = "uni-note";
                note.textContent = plan.note;
                card.appendChild(note);
              }
              list.appendChild(card);
            }
          } catch (err) {
            _iterator7.e(err);
          } finally {
            _iterator7.f();
          }
          $("meal-add-panel").hidden = !isOffice();
          renderMealSubscriptions();
        }
        function mealSubscriptionCard(titleText, detailText) {
          var card = document.createElement("article");
          card.className = "uni-card";
          var title = document.createElement("strong");
          title.textContent = String(titleText || "");
          var detail = document.createElement("p");
          detail.className = "uni-meta";
          detail.textContent = String(detailText || "");
          card.append(title, detail);
          return card;
        }
        function renderMealSubscriptions() {
          var panel = $("meal-subscription-panel");
          var form = $("meal-subscription-form");
          var planSelect = $("meal-subscription-plan");
          var mineList = $("meal-subscription-list");
          var officePanel = $("meal-subscription-office-panel");
          var officeList = $("meal-subscription-office-list");
          if (!panel || !form || !planSelect || !mineList || !officePanel || !officeList) return;
          var plans = (pack === null || pack === void 0 ? void 0 : pack.mealPlans) || [];
          panel.hidden = !user || !departmentOpen(pack, "catering");
          form.hidden = !user || plans.length === 0;
          planSelect.replaceChildren(...plans.map(plan => {
            var option = document.createElement("option");
            option.value = plan.id;
            var meals = plan.kind === "full" ? translate("Three meals a day") : plan.kind === "half" ? translate("Two meals a day") : translate(MEAL_KINDS[plan.kind] || "Other");
            var price = moneyOf(plan.price_semester) ? `${moneyOf(plan.price_semester)} ${translate("per semester")}` : translate("price set by catering office");
            option.textContent = `${plan.name} · ${meals} · ${price}`;
            return option;
          }));
          var semesterInput = $("meal-subscription-semester");
          if (semesterInput && !semesterInput.value) semesterInput.value = suggestedSemester();
          mineList.replaceChildren();
          if (myMealSubscriptions.length) {
            var _iterator8 = _createForOfIteratorHelper(myMealSubscriptions),
              _step8;
            try {
              var _loop6 = function _loop6() {
                var item = _step8.value;
                var card = mealSubscriptionCard(item.plan_name, `${item.semester} · ${translate(item.status)}${item.ends_at ? ` · ${translate("ends")} ${new Date(item.ends_at).toLocaleDateString()}` : ""}`);
                if (["requested", "active"].includes(item.status)) {
                  var cancel = document.createElement("button");
                  cancel.type = "button";
                  cancel.className = "secondary";
                  cancel.textContent = translate("Cancel meal-plan request");
                  cancel.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
                    var result;
                    return _regenerator().w(function (_context7) {
                      while (1) switch (_context7.n) {
                        case 0:
                          cancel.disabled = true;
                          _context7.n = 1;
                          return cancelMealSubscription(supabase, item.subscription_id);
                        case 1:
                          result = _context7.v;
                          setStatus($("meal-subscription-status"), result.message, result.ok ? "success" : "error");
                          if (!result.ok) {
                            _context7.n = 3;
                            break;
                          }
                          _context7.n = 2;
                          return refreshMealSubscriptions();
                        case 2:
                          _context7.n = 4;
                          break;
                        case 3:
                          cancel.disabled = false;
                        case 4:
                          return _context7.a(2);
                      }
                    }, _callee7);
                  })));
                  card.appendChild(cancel);
                }
                if (item.decision_note) {
                  var note = document.createElement("p");
                  note.className = "uni-note";
                  note.textContent = `${translate("The office said")}: ${item.decision_note}`;
                  card.appendChild(note);
                }
                mineList.appendChild(card);
              };
              for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
                _loop6();
              }
            } catch (err) {
              _iterator8.e(err);
            } finally {
              _iterator8.f();
            }
          } else {
            var empty = document.createElement("p");
            empty.className = "state";
            empty.textContent = translate("No meal-plan requests yet.");
            mineList.appendChild(empty);
          }
          officePanel.hidden = !isOffice();
          officeList.replaceChildren();
          if (isOffice() && !officeMealSubscriptions.length) {
            var _empty = document.createElement("p");
            _empty.className = "state";
            _empty.textContent = translate("No meal-plan requests are waiting.");
            officeList.appendChild(_empty);
          }
          var _iterator9 = _createForOfIteratorHelper(officeMealSubscriptions),
            _step9;
          try {
            var _loop7 = function _loop7() {
              var item = _step9.value;
              var registration = item.registration_number || translate("No registration number");
              var card = mealSubscriptionCard(`${item.student_name || translate("A student")} · ${item.plan_name}`, `${registration} · ${item.semester} · ${translate(item.status)}`);
              if (item.status === "requested") {
                var _loop8 = function _loop8() {
                  var _arr6$_i = _slicedToArray(_arr6[_i7], 2),
                    approve = _arr6$_i[0],
                    label = _arr6$_i[1];
                  var button = document.createElement("button");
                  button.type = "button";
                  button.className = approve ? "go" : "secondary";
                  button.textContent = translate(label);
                  button.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
                    var result;
                    return _regenerator().w(function (_context8) {
                      while (1) switch (_context8.n) {
                        case 0:
                          button.disabled = true;
                          _context8.n = 1;
                          return reviewMealSubscription(supabase, {
                            subscriptionId: item.subscription_id,
                            approve
                          });
                        case 1:
                          result = _context8.v;
                          setStatus($("meal-subscription-status"), result.message, result.ok ? "success" : "error");
                          if (!result.ok) {
                            _context8.n = 3;
                            break;
                          }
                          _context8.n = 2;
                          return refreshMealSubscriptions();
                        case 2:
                          _context8.n = 4;
                          break;
                        case 3:
                          button.disabled = false;
                        case 4:
                          return _context8.a(2);
                      }
                    }, _callee8);
                  })));
                  card.appendChild(button);
                };
                for (var _i7 = 0, _arr6 = [[true, "Approve subscription"], [false, "Decline"]]; _i7 < _arr6.length; _i7++) {
                  _loop8();
                }
              }
              officeList.appendChild(card);
            };
            for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
              _loop7();
            }
          } catch (err) {
            _iterator9.e(err);
          } finally {
            _iterator9.f();
          }
        }
        function refreshMealSubscriptions() {
          return _refreshMealSubscriptions.apply(this, arguments);
        }
        function _refreshMealSubscriptions() {
          _refreshMealSubscriptions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25() {
            var result, message;
            return _regenerator().w(function (_context25) {
              while (1) switch (_context25.n) {
                case 0:
                  if (!(!user || !school)) {
                    _context25.n = 1;
                    break;
                  }
                  myMealSubscriptions = [];
                  officeMealSubscriptions = [];
                  renderMealSubscriptions();
                  return _context25.a(2);
                case 1:
                  _context25.n = 2;
                  return loadMealSubscriptions(supabase, school, {
                    includeOffice: isOffice()
                  });
                case 2:
                  result = _context25.v;
                  myMealSubscriptions = result.mine;
                  officeMealSubscriptions = isOffice() ? result.office : [];
                  if (result.mineError) {
                    console.warn("Meal plan requests could not be loaded:", result.mineError);
                    message = result.mineError.code === "PGRST202" || result.mineError.code === "PGRST203" ? "The meal-plan service is updating. Refresh this page in a moment." : result.mineError.message || "Your meal-plan requests could not be loaded. Check your connection and try again.";
                    setStatus($("meal-subscription-status"), message, "error");
                  } else if (isOffice() && result.officeError) {
                    console.warn("Catering office requests could not be loaded:", result.officeError);
                    setStatus($("meal-subscription-status"), result.officeError.message || "Catering requests could not be loaded.", "error");
                  } else {
                    setStatus($("meal-subscription-status"), "");
                  }
                  renderMealSubscriptions();
                case 3:
                  return _context25.a(2);
              }
            }, _callee25);
          }));
          return _refreshMealSubscriptions.apply(this, arguments);
        }
        /* ------------------------------------------------------------
         * Chaplaincy
         * ------------------------------------------------------------ */
        function eventLine(event) {
          var card = document.createElement("div");
          card.className = "uni-card";
          var head = document.createElement("div");
          head.className = "uni-head";
          var name = document.createElement("h3");
          name.className = "uni-name";
          name.textContent = event.title;
          var chip = document.createElement("span");
          chip.className = "kind-chip kind-site";
          chip.textContent = translate(EVENT_KINDS[event.kind] || "Worship service");
          head.append(name, chip);
          if (event.term) {
            var term = document.createElement("span");
            term.className = "uni-meta";
            term.textContent = event.term;
            head.appendChild(term);
          }
          card.appendChild(head);
          var when = event.repeat !== "none" ? `${translate("Every")} ${translate(WEEKDAYS[event.weekday] || "")} ${event.start_time || ""}` : formatWhen(event.starts_at, event.ends_at);
          var meta = document.createElement("p");
          meta.className = "uni-meta";
          meta.textContent = [when, event.venue].filter(Boolean).join(" · ");
          card.appendChild(meta);
          if (event.description) {
            var note = document.createElement("p");
            note.className = "uni-note";
            note.textContent = event.description;
            card.appendChild(note);
          }
          if (event.contact) {
            var contact = document.createElement("p");
            contact.className = "uni-note";
            contact.textContent = `${translate("Ask")}: ${event.contact}`;
            card.appendChild(contact);
          }
          return card;
        }
        function formatWhen(startsAt, endsAt) {
          var start = new Date(startsAt);
          if (Number.isNaN(start.getTime())) return "";
          var date = start.toLocaleDateString(undefined, {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric"
          });
          var time = start.toLocaleTimeString(undefined, {
            hour: "2-digit",
            minute: "2-digit"
          });
          if (!endsAt) return `${date} · ${time}`;
          var end = new Date(endsAt);
          if (Number.isNaN(end.getTime())) return `${date} · ${time}`;
          var sameDay = end.toDateString() === start.toDateString();
          return sameDay ? `${date} · ${time}–${end.toLocaleTimeString(undefined, {
            hour: "2-digit",
            minute: "2-digit"
          })}` : `${date} · ${time} → ${end.toLocaleDateString(undefined, {
            day: "numeric",
            month: "short"
          })}`;
        }
        function renderEvents() {
          var list = $("event-list");
          list.replaceChildren();
          var events = (pack === null || pack === void 0 ? void 0 : pack.events) || [];
          if (!events.length) {
            var empty = document.createElement("p");
            empty.className = "state";
            empty.textContent = translate("The chaplaincy has not published this year's programme yet.");
            list.appendChild(empty);
            return;
          }
          var byTerm = new Map();
          var _iterator0 = _createForOfIteratorHelper(events),
            _step0;
          try {
            for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
              var event = _step0.value;
              var term = event.term || translate("Undated");
              if (!byTerm.has(term)) byTerm.set(term, []);
              byTerm.get(term).push(event);
            }
          } catch (err) {
            _iterator0.e(err);
          } finally {
            _iterator0.f();
          }
          var _iterator1 = _createForOfIteratorHelper(byTerm),
            _step1;
          try {
            for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
              var _step1$value = _slicedToArray(_step1.value, 2),
                _term = _step1$value[0],
                items = _step1$value[1];
              var heading = document.createElement("div");
              heading.className = "uni-meta";
              heading.textContent = _term;
              list.appendChild(heading);
              var _iterator10 = _createForOfIteratorHelper(items),
                _step10;
              try {
                for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
                  var _event = _step10.value;
                  list.appendChild(eventLine(_event));
                }
              } catch (err) {
                _iterator10.e(err);
              } finally {
                _iterator10.f();
              }
            }
          } catch (err) {
            _iterator1.e(err);
          } finally {
            _iterator1.f();
          }
          $("event-add-panel").hidden = !isChaplain();
          $("prayer-panel").hidden = !isChaplain();
          renderPrayers();
        }
        function renderPrayers() {
          var list = $("prayer-list");
          list.replaceChildren();
          var _iterator11 = _createForOfIteratorHelper(prayers),
            _step11;
          try {
            var _loop9 = function _loop9() {
              var request = _step11.value;
              var card = document.createElement("div");
              card.className = "uni-card";
              var body = document.createElement("p");
              body.className = "uni-note";
              body.textContent = request.request;
              card.appendChild(body);
              var meta = document.createElement("p");
              meta.className = "uni-meta";
              meta.textContent = `${translate(REQUEST_KINDS[request.kind] || "A prayer")} · ${translate(request.status === "answered" ? "answered" : "waiting")}`;
              card.appendChild(meta);
              if (request.reply) {
                var reply = document.createElement("p");
                reply.className = "uni-note";
                reply.textContent = `${translate("Your reply")}: ${request.reply}`;
                card.appendChild(reply);
              } else if (request.answerable) {
                var box = document.createElement("input");
                box.type = "text";
                box.maxLength = 1000;
                box.placeholder = translate("Write what you want to say back");
                box.setAttribute("aria-label", translate("Write what you want to say back"));
                box.style.cssText = "width:100%;padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--input);color:var(--text);font:inherit;font-size:14px";
                var send = document.createElement("button");
                send.type = "button";
                send.className = "go";
                send.textContent = translate("Reply");
                send.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
                  var done;
                  return _regenerator().w(function (_context9) {
                    while (1) switch (_context9.n) {
                      case 0:
                        send.disabled = true;
                        _context9.n = 1;
                        return answerPrayerRequest(supabase, {
                          requestId: request.id,
                          chaplainId: user === null || user === void 0 ? void 0 : user.id,
                          reply: box.value
                        });
                      case 1:
                        done = _context9.v;
                        setStatus($("prayer-status"), done.message, done.ok ? "success" : "error");
                        if (!done.ok) {
                          _context9.n = 3;
                          break;
                        }
                        _context9.n = 2;
                        return refreshPrayers();
                      case 2:
                        _context9.n = 4;
                        break;
                      case 3:
                        send.disabled = false;
                      case 4:
                        return _context9.a(2);
                    }
                  }, _callee9);
                })));
                card.append(box, send);
              }
              list.appendChild(card);
            };
            for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
              _loop9();
            }
          } catch (err) {
            _iterator11.e(err);
          } finally {
            _iterator11.f();
          }
          if (isChaplain() && !prayers.length) {
            var empty = document.createElement("p");
            empty.className = "state";
            empty.textContent = translate("Nothing has been sent in.");
            list.appendChild(empty);
          }
        }
        function refreshPrayers() {
          return _refreshPrayers.apply(this, arguments);
        }
        function _refreshPrayers() {
          _refreshPrayers = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26() {
            var _t7, _t8;
            return _regenerator().w(function (_context26) {
              while (1) switch (_context26.n) {
                case 0:
                  if (!isChaplain()) {
                    _context26.n = 3;
                    break;
                  }
                  _context26.n = 1;
                  return loadPrayerRequests(supabase);
                case 1:
                  _t8 = _context26.v;
                  if (_t8) {
                    _context26.n = 2;
                    break;
                  }
                  _t8 = [];
                case 2:
                  _t7 = _t8;
                  _context26.n = 4;
                  break;
                case 3:
                  _t7 = [];
                case 4:
                  prayers = _t7;
                  renderPrayers();
                case 5:
                  return _context26.a(2);
              }
            }, _callee26);
          }));
          return _refreshPrayers.apply(this, arguments);
        }
        /* ------------------------------------------------------------
         * Found and lost
         * ------------------------------------------------------------ */
        function fillFoundSelects() {
          $("found-kind").replaceChildren(...FOUND_KINDS.map(item => {
            var option = document.createElement("option");
            option.value = item.value;
            option.textContent = translate(item.label);
            return option;
          }));
          $("found-here").replaceChildren(...KEPT_PLACES.map(item => {
            var option = document.createElement("option");
            option.value = item.value;
            option.textContent = translate(item.label);
            return option;
          }));
        }
        function whenLabel(value) {
          var date = new Date(value);
          if (Number.isNaN(date.getTime())) return "";
          return `${date.toLocaleDateString(undefined, {
            day: "numeric",
            month: "short"
          })} · ` + `${date.toLocaleTimeString(undefined, {
            hour: "2-digit",
            minute: "2-digit"
          })}`;
        }
        function actionRow(card, runner, failureTarget) {
          var button = document.createElement("button");
          button.type = "button";
          button.textContent = translate(runner.label);
          if (runner.primary) button.className = "go";
          button.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
            var done;
            return _regenerator().w(function (_context0) {
              while (1) switch (_context0.n) {
                case 0:
                  button.disabled = true;
                  _context0.n = 1;
                  return runner.run();
                case 1:
                  done = _context0.v;
                  setStatus(failureTarget, done.message, done.ok ? "success" : "error");
                  if (!done.ok) {
                    _context0.n = 3;
                    break;
                  }
                  _context0.n = 2;
                  return refreshFound();
                case 2:
                  _context0.n = 4;
                  break;
                case 3:
                  button.disabled = false;
                case 4:
                  return _context0.a(2);
              }
            }, _callee0);
          })));
          card.appendChild(button);
        }

        /* The owner reads a place, a time and their own number. There is no finder in
           this row because there is no finder in the rows the database sends back. */
        function ownerFoundRow(row) {
          var card = document.createElement("div");
          card.className = `uni-card${row.owner_seen_at ? "" : " found-alert"}`;
          var head = document.createElement("div");
          head.className = "uni-head";
          var name = document.createElement("h3");
          name.className = "uni-name";
          name.textContent = translate(row.status === "returned" ? "Was found and given back" : "Something of yours was found");
          var meta = document.createElement("span");
          meta.className = "uni-meta";
          meta.textContent = `${translate(foundKindLabel(row.kind))}${row.number_key ? ` · ${row.number_key}` : ""}`;
          head.append(name, meta);
          card.append(head);
          var where = document.createElement("p");
          where.className = "uni-note";
          where.textContent = `${translate("Found at")}: ${row.place}`;
          var when = document.createElement("p");
          when.className = "uni-note";
          when.textContent = `${translate("When")}: ${whenLabel(row.found_at)}`;
          var kept = document.createElement("p");
          kept.className = "uni-note";
          kept.textContent = `${translate("It is with")}: ${translate(keptPlaceLabel(row.held_at))}`;
          card.append(where, when, kept);
          if (row.status !== "returned") {
            actionRow(card, {
              label: "I have picked it up",
              primary: true,
              run: () => collectFoundItem(supabase, row.item_id)
            }, $("found-mine-status"));
          }
          if (!row.owner_seen_at) {
            actionRow(card, {
              label: "This is not mine",
              run: () => hideFoundItem(supabase, row.item_id)
            }, $("found-mine-status"));
          }
          return card;
        }
        function collectFoundItem(_x4, _x5) {
          return _collectFoundItem.apply(this, arguments);
        }
        function _collectFoundItem() {
          _collectFoundItem = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(supabase, itemId) {
            var done;
            return _regenerator().w(function (_context27) {
              while (1) switch (_context27.n) {
                case 0:
                  _context27.n = 1;
                  return setFoundItemResult(supabase, {
                    itemId,
                    status: "returned"
                  });
                case 1:
                  done = _context27.v;
                  if (!done.ok) {
                    _context27.n = 2;
                    break;
                  }
                  _context27.n = 2;
                  return markFoundItemSeen(supabase, itemId);
                case 2:
                  return _context27.a(2, done);
              }
            }, _callee27);
          }));
          return _collectFoundItem.apply(this, arguments);
        }
        function hideFoundItem(_x6, _x7) {
          return _hideFoundItem.apply(this, arguments);
        }
        function _hideFoundItem() {
          _hideFoundItem = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(supabase, itemId) {
            var done;
            return _regenerator().w(function (_context28) {
              while (1) switch (_context28.n) {
                case 0:
                  _context28.n = 1;
                  return markFoundItemSeen(supabase, itemId);
                case 1:
                  done = _context28.v;
                  return _context28.a(2, done.ok ? {
                    ok: true,
                    message: "The alert is gone. The desk still holds the record."
                  } : done);
              }
            }, _callee28);
          }));
          return _hideFoundItem.apply(this, arguments);
        }
        function myReportRow(row) {
          var card = document.createElement("div");
          card.className = "uni-card";
          var head = document.createElement("div");
          head.className = "uni-head";
          var name = document.createElement("h3");
          name.className = "uni-name";
          name.textContent = translate(foundKindLabel(row.kind));
          var meta = document.createElement("span");
          meta.className = "uni-meta";
          meta.textContent = `${row.number_key} · ${whenLabel(row.found_at)}`;
          head.append(name, meta);
          card.append(head);
          var where = document.createElement("p");
          where.className = "uni-note";
          where.textContent = `${translate("Found at")}: ${row.place} · ${translate(keptPlaceLabel(row.held_at))}`;
          var answer = document.createElement("p");
          answer.className = "uni-note";
          answer.textContent = row.status === "returned" ? translate("Given back.") : row.was_matched ? translate("Its owner was told, privately.") : translate("No account here carries that number yet.");
          card.append(where, answer);
          if (row.status !== "returned") {
            actionRow(card, {
              label: "It has been given back",
              primary: true,
              run: () => setFoundItemResult(supabase, {
                itemId: row.item_id,
                status: "returned"
              })
            }, $("found-reports-status"));
          }
          return card;
        }

        /* The desk is the one screen allowed to know whose hands the document passed
           through, and the only screen that can open the photograph. */
        function deskFoundRow(row) {
          var card = document.createElement("div");
          card.className = "uni-card";
          var head = document.createElement("div");
          head.className = "uni-head";
          var name = document.createElement("h3");
          name.className = "uni-name";
          name.textContent = `${translate(foundKindLabel(row.kind))} · ${row.number_input || row.number_key || "—"}`;
          var meta = document.createElement("span");
          meta.className = "uni-meta";
          meta.textContent = `${whenLabel(row.found_at)} · ${translate(keptPlaceLabel(row.held_at))}`;
          head.append(name, meta);
          card.append(head);
          var where = document.createElement("p");
          where.className = "uni-note";
          where.textContent = `${translate("Found at")}: ${row.place}`;
          var finder = document.createElement("p");
          finder.className = "uni-note";
          finder.textContent = `${translate("Handed in by")}: ${row.finder_name || "—"}${row.finder_phone ? ` · ${row.finder_phone}` : ""}`;
          card.append(where, finder);
          if (row.owner_name) {
            var owner = document.createElement("p");
            owner.className = "uni-note";
            owner.textContent = `${translate("Belongs to")}: ${row.owner_name}${row.owner_phone ? ` · ${row.owner_phone}` : ""}`;
            card.append(owner);
          }
          if (row.photo_path) {
            var open = document.createElement("button");
            open.type = "button";
            open.textContent = translate("Open the photo");
            open.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
              var url, image;
              return _regenerator().w(function (_context1) {
                while (1) switch (_context1.n) {
                  case 0:
                    open.disabled = true;
                    _context1.n = 1;
                    return resolveFoundPhoto(supabase, row.photo_path);
                  case 1:
                    url = _context1.v;
                    if (url) {
                      _context1.n = 2;
                      break;
                    }
                    setStatus($("found-desk-status"), "That photograph could not be opened.", "error");
                    open.disabled = false;
                    return _context1.a(2);
                  case 2:
                    image = document.createElement("img");
                    image.className = "found-photo";
                    image.alt = translate("The photograph of the document");
                    image.src = url;
                    card.append(image);
                    open.remove();
                  case 3:
                    return _context1.a(2);
                }
              }, _callee1);
            })));
            card.appendChild(open);
          }
          if (row.status !== "returned") {
            actionRow(card, {
              label: "Marked as given back",
              primary: true,
              run: () => setFoundItemResult(supabase, {
                itemId: row.item_id,
                status: "returned"
              })
            }, $("found-desk-status"));
          } else {
            actionRow(card, {
              label: "Open the record again",
              run: () => setFoundItemResult(supabase, {
                itemId: row.item_id,
                status: "open"
              })
            }, $("found-desk-status"));
          }
          return card;
        }
        function renderFound() {
          var signed = Boolean(user);
          $("found-section").hidden = !signed;
          if (!signed) return;
          var unseen = myFounds.filter(row => !row.owner_seen_at);
          $("found-report-panel").hidden = false;
          $("found-mine-list").replaceChildren(...myFounds.map(ownerFoundRow));
          $("found-mine-panel").hidden = !myFounds.length;
          if (unseen.length) $("found-mine-heading").textContent = translate("🔎 Something of yours was found");else $("found-mine-heading").textContent = translate("Things of yours that were found");
          $("found-reports-panel").hidden = !myReports.length;
          $("found-reports-list").replaceChildren(...myReports.map(myReportRow));
          var desk = isOffice() && Boolean(school);
          $("found-desk-panel").hidden = !desk;
          if (desk) $("found-desk-list").replaceChildren(...deskFounds.map(deskFoundRow));
        }
        function refreshFound() {
          return _refreshFound.apply(this, arguments);
        }
        function _refreshFound() {
          _refreshFound = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29() {
            var wanted, results;
            return _regenerator().w(function (_context29) {
              while (1) switch (_context29.n) {
                case 0:
                  if (user) {
                    _context29.n = 1;
                    break;
                  }
                  myFounds = [];
                  myReports = [];
                  deskFounds = [];
                  renderFound();
                  return _context29.a(2);
                case 1:
                  wanted = isOffice() && Boolean(school);
                  _context29.n = 2;
                  return Promise.all([loadMyFoundItems(supabase), loadMyFoundReports(supabase), wanted ? loadSchoolFoundItems(supabase, school) : Promise.resolve([])]);
                case 2:
                  results = _context29.v;
                  myFounds = results[0] || [];
                  myReports = results[1] || [];
                  deskFounds = results[2] || [];
                  renderFound();
                  if (isFoundItemsMissing()) {
                    $("found-section").hidden = true;
                    mountSetupCard();
                  }
                case 3:
                  return _context29.a(2);
              }
            }, _callee29);
          }));
          return _refreshFound.apply(this, arguments);
        }
        /* ------------------------------------------------------------
         * The whole page
         * ------------------------------------------------------------ */
        function render() {
          renderChips();
          if (!packReady) return;
          $("switch-panel").hidden = !isOffice();
          var switches = pack === null || pack === void 0 ? void 0 : pack.switches;
          $("switch-accommodation").checked = Boolean(switches === null || switches === void 0 ? void 0 : switches.accommodation);
          $("switch-catering").checked = Boolean(switches === null || switches === void 0 ? void 0 : switches.catering);
          $("switch-chaplaincy").checked = Boolean(switches === null || switches === void 0 ? void 0 : switches.chaplaincy);
          $("hostel-payment-settings").hidden = !isHousingOffice();
          if (switches) {
            $("hostel-email-domains").value = (switches.student_email_domains || []).join(", ");
            $("hostel-paybill").value = switches.hostel_paybill_number || "";
            $("hostel-paybill-hint").value = switches.hostel_paybill_account_hint || "";
            $("hostel-bank-name").value = switches.hostel_bank_name || "";
            $("hostel-bank-branch").value = switches.hostel_bank_branch || "";
            $("hostel-bank-account-name").value = switches.hostel_bank_account_name || "";
            $("hostel-bank-account-number").value = switches.hostel_bank_account_number || "";
            $("hostel-payment-note").value = switches.hostel_payment_note || "";
          }
          renderHostels();
          renderBeds();
          renderMeals();
          renderEvents();
        }
        function loadSchool(_x8) {
          return _loadSchool.apply(this, arguments);
        }
        function _loadSchool() {
          _loadSchool = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(name) {
            var result;
            return _regenerator().w(function (_context30) {
              while (1) switch (_context30.n) {
                case 0:
                  school = String(name || "").trim();
                  $("school-input").value = school;
                  if (school) {
                    _context30.n = 1;
                    break;
                  }
                  packReady = false;
                  pack = null;
                  render();
                  state("Type your school's name to see what it offers.");
                  return _context30.a(2);
                case 1:
                  state("Reading what this school offers…");
                  $("none-panel").hidden = true;
                  _context30.n = 2;
                  return loadCampusServices(supabase, school, {
                    force: true
                  });
                case 2:
                  result = _context30.v;
                  packReady = Boolean(result);
                  pack = result;
                  if (result) {
                    _context30.n = 3;
                    break;
                  }
                  DEPARTMENTS.forEach(department => {
                    $(department.section).hidden = true;
                  });
                  $("dept-chips").hidden = true;
                  loadFailed(isCampusServicesMissing() ? "The campus service tables have not been created in your database yet." : isCampusServicesAccessDenied() ? serviceAccessMessage() : "This school could not be read. Check your connection.");
                  if (isCampusServicesMissing()) mountSetupCard();
                  return _context30.a(2);
                case 3:
                  state("");
                  render();
                  _context30.n = 4;
                  return Promise.all([refreshBeds(), refreshPrayers(), refreshRoomAvailability(), refreshMealSubscriptions()]);
                case 4:
                  return _context30.a(2);
              }
            }, _callee30);
          }));
          return _loadSchool.apply(this, arguments);
        }
        function mountSetupCard() {
          showSetupCard({
            target: $("page-status"),
            reason: "The campus service tables are the ones the setup file creates. Run it once and this page fills up."
          });
        }
        function serviceAccessMessage() {
          var language = String(document.documentElement.lang || "en").slice(0, 2).toLowerCase();
          return {
            en: "Sign in to view this school's campus services, then try again.",
            fr: "Connectez-vous pour consulter les services de ce campus, puis réessayez.",
            sw: "Ingia ili kuona huduma za chuo hiki, kisha ujaribu tena.",
            es: "Inicia sesión para ver los servicios de este campus e inténtalo de nuevo."
          }[language] || "Sign in to view this school's campus services, then try again.";
        }
        function readMyProfile() {
          return _readMyProfile.apply(this, arguments);
        }
        function _readMyProfile() {
          _readMyProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31() {
            var result, _result, data, _user$user_metadata, claim;
            return _regenerator().w(function (_context31) {
              while (1) switch (_context31.n) {
                case 0:
                  profile = null;
                  if (user) {
                    _context31.n = 1;
                    break;
                  }
                  return _context31.a(2);
                case 1:
                  _context31.n = 2;
                  return supabase.from("profiles").select("id, full_name, role, university, employment_status, staff_titles").eq("id", user.id).maybeSingle();
                case 2:
                  result = _context31.v;
                  if (!(result.error && /staff_titles|schema cache|column/i.test(result.error.message || ""))) {
                    _context31.n = 4;
                    break;
                  }
                  _context31.n = 3;
                  return supabase.from("profiles").select("id, full_name, role, university, employment_status").eq("id", user.id).maybeSingle();
                case 3:
                  result = _context31.v;
                case 4:
                  _result = result, data = _result.data;
                  profile = data || null;
                  if (!(profile !== null && profile !== void 0 && profile.university)) {
                    claim = String(((_user$user_metadata = user.user_metadata) === null || _user$user_metadata === void 0 ? void 0 : _user$user_metadata.university) || "").trim();
                    if (claim) profile = _objectSpread(_objectSpread({}, profile || {
                      id: user.id,
                      role: "student"
                    }), {}, {
                      university: claim
                    });
                  }
                case 5:
                  return _context31.a(2);
              }
            }, _callee31);
          }));
          return _readMyProfile.apply(this, arguments);
        }
        $("school-go").addEventListener("click", () => void lookUpSchool($("school-input").value));
        $("school-input").addEventListener("keydown", event => {
          if (event.key === "Enter") {
            event.preventDefault();
            void lookUpSchool($("school-input").value);
          }
        });
        $("switch-save").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
          var button, saved;
          return _regenerator().w(function (_context10) {
            while (1) switch (_context10.n) {
              case 0:
                button = $("switch-save");
                button.disabled = true;
                _context10.n = 1;
                return saveSchoolSwitches(supabase, {
                  school,
                  updatedBy: user === null || user === void 0 ? void 0 : user.id,
                  switches: {
                    accommodation: $("switch-accommodation").checked,
                    catering: $("switch-catering").checked,
                    chaplaincy: $("switch-chaplaincy").checked
                  }
                });
              case 1:
                saved = _context10.v;
                setStatus($("switch-status"), saved.message, saved.ok ? "success" : "error");
                button.disabled = false;
                if (!saved.ok) {
                  _context10.n = 2;
                  break;
                }
                _context10.n = 2;
                return loadSchool(school);
              case 2:
                return _context10.a(2);
            }
          }, _callee10);
        })));
        $("hostel-payment-save").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
          var button, saved;
          return _regenerator().w(function (_context11) {
            while (1) switch (_context11.n) {
              case 0:
                button = $("hostel-payment-save");
                button.disabled = true;
                _context11.n = 1;
                return saveHostelPaymentSettings(supabase, {
                  school,
                  emailDomains: $("hostel-email-domains").value,
                  paybillNumber: $("hostel-paybill").value,
                  paybillAccountHint: $("hostel-paybill-hint").value,
                  bankName: $("hostel-bank-name").value,
                  bankBranch: $("hostel-bank-branch").value,
                  bankAccountName: $("hostel-bank-account-name").value,
                  bankAccountNumber: $("hostel-bank-account-number").value,
                  paymentNote: $("hostel-payment-note").value
                });
              case 1:
                saved = _context11.v;
                setStatus($("hostel-payment-status"), saved.message, saved.ok ? "success" : "error");
                button.disabled = false;
                if (!saved.ok) {
                  _context11.n = 2;
                  break;
                }
                _context11.n = 2;
                return loadSchool(school);
              case 2:
                return _context11.a(2);
            }
          }, _callee11);
        })));
        $("hostel-form").addEventListener("submit", /*#__PURE__*/function () {
          var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(event) {
            var button, added;
            return _regenerator().w(function (_context12) {
              while (1) switch (_context12.n) {
                case 0:
                  event.preventDefault();
                  button = $("hostel-form").querySelector("button[type=submit]");
                  button.disabled = true;
                  _context12.n = 1;
                  return addHostel(supabase, {
                    school,
                    name: $("hostel-name").value,
                    gender: $("hostel-gender").value,
                    address: $("hostel-address").value,
                    note: $("hostel-note").value,
                    addedBy: user === null || user === void 0 ? void 0 : user.id
                  });
                case 1:
                  added = _context12.v;
                  setStatus($("hostel-status"), added.message, added.ok ? "success" : "error");
                  button.disabled = false;
                  if (added.ok) {
                    _context12.n = 2;
                    break;
                  }
                  if (added.missing) mountSetupCard();
                  return _context12.a(2);
                case 2:
                  $("hostel-form").reset();
                  _context12.n = 3;
                  return loadSchool(school);
                case 3:
                  return _context12.a(2);
              }
            }, _callee12);
          }));
          return function (_x9) {
            return _ref12.apply(this, arguments);
          };
        }());
        $("room-save").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
          var button, hostelId, added;
          return _regenerator().w(function (_context13) {
            while (1) switch (_context13.n) {
              case 0:
                button = $("room-save");
                hostelId = $("room-hostel").value;
                if (hostelId) {
                  _context13.n = 1;
                  break;
                }
                setStatus($("hostel-status"), "Add the hostel first, then its rooms.", "error");
                return _context13.a(2);
              case 1:
                button.disabled = true;
                _context13.n = 2;
                return addRoom(supabase, {
                  hostelId,
                  label: $("room-label").value,
                  sharing: $("room-sharing").value,
                  capacity: $("room-beds").value,
                  feeSemester: $("room-fee").value,
                  mealIncluded: $("room-meals").checked
                });
              case 2:
                added = _context13.v;
                setStatus($("hostel-status"), added.message, added.ok ? "success" : "error");
                button.disabled = false;
                if (!added.ok) {
                  _context13.n = 3;
                  break;
                }
                $("room-label").value = "";
                $("room-fee").value = "";
                _context13.n = 3;
                return loadSchool(school);
              case 3:
                return _context13.a(2);
            }
          }, _callee13);
        })));
        $("meal-form").addEventListener("submit", /*#__PURE__*/function () {
          var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(event) {
            var button, added;
            return _regenerator().w(function (_context14) {
              while (1) switch (_context14.n) {
                case 0:
                  event.preventDefault();
                  button = $("meal-form").querySelector("button[type=submit]");
                  button.disabled = true;
                  _context14.n = 1;
                  return addMealPlan(supabase, {
                    school,
                    name: $("meal-name").value,
                    kind: $("meal-kind").value,
                    priceWeekly: $("meal-week").value,
                    priceSemester: $("meal-term").value,
                    menu: $("meal-menu").value,
                    createdBy: user === null || user === void 0 ? void 0 : user.id
                  });
                case 1:
                  added = _context14.v;
                  setStatus($("meal-status"), added.message, added.ok ? "success" : "error");
                  button.disabled = false;
                  if (!added.ok) {
                    _context14.n = 2;
                    break;
                  }
                  $("meal-form").reset();
                  _context14.n = 2;
                  return loadSchool(school);
                case 2:
                  return _context14.a(2);
              }
            }, _callee14);
          }));
          return function (_x0) {
            return _ref14.apply(this, arguments);
          };
        }());
        $("meal-subscription-form").addEventListener("submit", /*#__PURE__*/function () {
          var _ref15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(event) {
            var button, result;
            return _regenerator().w(function (_context15) {
              while (1) switch (_context15.n) {
                case 0:
                  event.preventDefault();
                  button = $("meal-subscription-form").querySelector("button[type=submit]");
                  button.disabled = true;
                  _context15.n = 1;
                  return requestMealSubscription(supabase, {
                    planId: $("meal-subscription-plan").value,
                    semester: $("meal-subscription-semester").value
                  });
                case 1:
                  result = _context15.v;
                  setStatus($("meal-subscription-status"), result.message, result.ok ? "success" : "error");
                  button.disabled = false;
                  if (!result.ok) {
                    _context15.n = 2;
                    break;
                  }
                  _context15.n = 2;
                  return refreshMealSubscriptions();
                case 2:
                  return _context15.a(2);
              }
            }, _callee15);
          }));
          return function (_x1) {
            return _ref15.apply(this, arguments);
          };
        }());
        $("event-repeat").addEventListener("change", () => {
          var series = $("event-repeat").value !== "none";
          $("event-series").hidden = !series;
          $("event-dated").hidden = series;
        });
        $("event-form").addEventListener("submit", /*#__PURE__*/function () {
          var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(event) {
            var button, added;
            return _regenerator().w(function (_context16) {
              while (1) switch (_context16.n) {
                case 0:
                  event.preventDefault();
                  if (user) {
                    _context16.n = 1;
                    break;
                  }
                  setStatus($("event-status"), "Open the app and sign in first.", "error");
                  return _context16.a(2);
                case 1:
                  button = $("event-form").querySelector("button[type=submit]");
                  button.disabled = true;
                  _context16.n = 2;
                  return addChaplaincyEvent(supabase, {
                    school,
                    title: $("event-title").value,
                    kind: $("event-kind").value,
                    term: $("event-term").value,
                    repeat: $("event-repeat").value,
                    weekday: $("event-weekday").value,
                    startTime: $("event-time").value,
                    startsAt: $("event-start").value,
                    endsAt: $("event-end").value,
                    venue: $("event-venue").value,
                    description: $("event-about").value,
                    createdBy: user.id
                  });
                case 2:
                  added = _context16.v;
                  setStatus($("event-status"), added.message, added.ok ? "success" : "error");
                  button.disabled = false;
                  if (!added.ok) {
                    _context16.n = 3;
                    break;
                  }
                  $("event-form").reset();
                  _context16.n = 3;
                  return loadSchool(school);
                case 3:
                  return _context16.a(2);
              }
            }, _callee16);
          }));
          return function (_x10) {
            return _ref16.apply(this, arguments);
          };
        }());
        $("request-form").addEventListener("submit", /*#__PURE__*/function () {
          var _ref17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(event) {
            var button, sent;
            return _regenerator().w(function (_context17) {
              while (1) switch (_context17.n) {
                case 0:
                  event.preventDefault();
                  if (user) {
                    _context17.n = 1;
                    break;
                  }
                  setStatus($("request-status"), "Open the app and sign in first.", "error");
                  return _context17.a(2);
                case 1:
                  button = $("request-form").querySelector("button[type=submit]");
                  button.disabled = true;
                  _context17.n = 2;
                  return sendPrayerRequest(supabase, {
                    school: (profile === null || profile === void 0 ? void 0 : profile.university) || school,
                    studentId: user.id,
                    request: $("request-text").value,
                    kind: $("request-kind").value,
                    answerable: $("request-answerable").checked
                  });
                case 2:
                  sent = _context17.v;
                  setStatus($("request-status"), sent.message, sent.ok ? "success" : "error");
                  button.disabled = false;
                  if (sent.ok) $("request-text").value = "";
                case 3:
                  return _context17.a(2);
              }
            }, _callee17);
          }));
          return function (_x11) {
            return _ref17.apply(this, arguments);
          };
        }());

        /* A photo is read before the report is sent, never instead of the finder: one
           eaten slash turns one student's number into another's, so the box always shows
           what was recognised and stays editable. */
        var photoReads = 0;
        $("found-photo").addEventListener("change", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18() {
          var _$$files;
          var field, status, file, attempt, read;
          return _regenerator().w(function (_context18) {
            while (1) switch (_context18.n) {
              case 0:
                field = $("found-number");
                status = $("found-read-status");
                file = (_$$files = $("found-photo").files) === null || _$$files === void 0 ? void 0 : _$$files[0];
                attempt = ++photoReads;
                if (file) {
                  _context18.n = 1;
                  break;
                }
                status.textContent = "";
                return _context18.a(2);
              case 1:
                if (!(field.value.trim() && field.dataset.read !== "1")) {
                  _context18.n = 2;
                  break;
                }
                setStatus(status, "You typed the number, so the photo is left alone.");
                return _context18.a(2);
              case 2:
                setStatus(status, "Reading the photo…");
                _context18.n = 3;
                return readNumberFromPhoto(file, stage => {
                  if (attempt === photoReads && stage === "engine") setStatus(status, "Fetching the reader, only the first time…");
                });
              case 3:
                read = _context18.v;
                if (!(attempt !== photoReads)) {
                  _context18.n = 4;
                  break;
                }
                return _context18.a(2);
              case 4:
                if (read.ok) {
                  _context18.n = 5;
                  break;
                }
                setStatus(status, read.message, "error");
                return _context18.a(2);
              case 5:
                field.value = read.number;
                field.dataset.read = "1";
                setStatus(status, `${translate("Read from the photo:")} ${read.number}`, "success");
              case 6:
                return _context18.a(2);
            }
          }, _callee18);
        })));
        $("found-form").addEventListener("submit", /*#__PURE__*/function () {
          var _ref19 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(event) {
            var _$$files2;
            var button, sent, confirmation;
            return _regenerator().w(function (_context19) {
              while (1) switch (_context19.n) {
                case 0:
                  event.preventDefault();
                  if (user) {
                    _context19.n = 1;
                    break;
                  }
                  setStatus($("found-status"), "Open the app and sign in first.", "error");
                  return _context19.a(2);
                case 1:
                  button = $("found-form").querySelector("button[type=submit]");
                  button.disabled = true;
                  setStatus($("found-status"), "Reading the number on it…");
                  _context19.n = 2;
                  return reportFoundItem(supabase, {
                    userId: user.id,
                    kind: $("found-kind").value,
                    number: $("found-number").value,
                    place: $("found-place").value,
                    heldAt: $("found-here").value,
                    photo: ((_$$files2 = $("found-photo").files) === null || _$$files2 === void 0 ? void 0 : _$$files2[0]) || null,
                    foundAt: $("found-when").value
                  });
                case 2:
                  sent = _context19.v;
                  setStatus($("found-status"), sent.message, sent.ok ? "success" : "error");
                  if (sent.ok) {
                    confirmation = sent.message;
                    window.setTimeout(() => {
                      var status = $("found-status");
                      if (status.textContent === confirmation) status.textContent = "";
                    }, 5000);
                  }
                  button.disabled = false;
                  if (sent.ok) {
                    _context19.n = 3;
                    break;
                  }
                  if (isFoundItemsMissing()) mountSetupCard();
                  return _context19.a(2);
                case 3:
                  $("found-form").reset();
                  $("found-number").dataset.read = "";
                  $("found-read-status").textContent = "";
                  _context19.n = 4;
                  return refreshFound();
                case 4:
                  return _context19.a(2);
              }
            }, _callee19);
          }));
          return function (_x12) {
            return _ref19.apply(this, arguments);
          };
        }());

        /* The desk list belongs to whichever school the page is reading, so a lookup
           pulls the found documents again as well. */
        function lookUpSchool(_x13) {
          return _lookUpSchool.apply(this, arguments);
        }
        function _lookUpSchool() {
          _lookUpSchool = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(name) {
            return _regenerator().w(function (_context32) {
              while (1) switch (_context32.n) {
                case 0:
                  _context32.n = 1;
                  return loadSchool(name);
                case 1:
                  _context32.n = 2;
                  return refreshFound();
                case 2:
                  return _context32.a(2);
              }
            }, _callee32);
          }));
          return _lookUpSchool.apply(this, arguments);
        }
        fillFoundSelects();
        function start() {
          return _start.apply(this, arguments);
        }
        function _start() {
          _start = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33() {
            var boot;
            return _regenerator().w(function (_context33) {
              while (1) switch (_context33.n) {
                case 0:
                  state("Reading the campus services…");
                  _context33.n = 1;
                  return resolveBootUser(supabase);
                case 1:
                  boot = _context33.v;
                  user = boot.user;
                  setOfflineBanner(boot.offline);
                  _context33.n = 2;
                  return readMyProfile();
                case 2:
                  _context33.n = 3;
                  return Promise.all([loadSchool((profile === null || profile === void 0 ? void 0 : profile.university) || ""), refreshFound()]);
                case 3:
                  return _context33.a(2);
              }
            }, _callee33);
          }));
          return _start.apply(this, arguments);
        }
        window.addEventListener("pagehide", () => {
          clearCampusServices();
          clearPreloadRetry();
        }, {
          once: true
        });
        void start();
      }
    };
  });
})();

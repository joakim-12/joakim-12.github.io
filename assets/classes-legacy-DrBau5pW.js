;
(function () {
  function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
  function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
  function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./modulepreload-polyfill-legacy-DbynL9wD.js', './preload-helper-legacy-BE8yj2ir.js', './offline-banner-legacy-BUvCFmJK.js', './staff-verification-legacy-GyqJV2bT.js', './member-view-legacy-BFunu67W.js', './supabase-legacy-BcOfJ_FC.js', './profile-identity-legacy-MnIfW25i.js', './index-legacy-CypF8kLE.js'], function (exports, module) {
    'use strict';

    var __vitePreload, translate, installVitePreloadRecovery, initializeLanguageSelector, initializeAppInstallation, initializeTheme, toggleThemeMode, isDark, setOfflineBanner, showSetupCard, ensureStaffAccess, sendMembersToBulletin, resolveBootUser;
    return {
      setters: [null, module => {
        __vitePreload = module._;
      }, module => {
        translate = module.t;
        installVitePreloadRecovery = module.i;
        initializeLanguageSelector = module.a;
        initializeAppInstallation = module.b;
        initializeTheme = module.c;
        toggleThemeMode = module.d;
        isDark = module.e;
        setOfflineBanner = module.s;
        showSetupCard = module.f;
      }, module => {
        ensureStaffAccess = module.e;
      }, module => {
        sendMembersToBulletin = module.s;
      }, module => {
        resolveBootUser = module.r;
      }, null, null],
      execute: function execute() {
        // Classes, units and lecturer lists belong to the university. The database
        // already refuses the rows (public.may_use_classes()), so this panel only
        // explains why an empty page is empty and says what to do about it.
        var COPY = {
          student: {
            title: "Your registration number is missing",
            body: "This account was made before every student had to give a registration number. Add yours on the profile page and the classes open straight away.",
            action: "Go to my profile"
          },
          member: {
            title: "Classes belong to the university",
            body: "Your account is not a student, lecturer or staff account, so units, timetables and lecturer lists stay closed. Chat, status and the rest of the app are yours to use.",
            action: ""
          },
          staff: {
            title: "Waiting for an admin",
            body: "A lecturer or staff account opens Classes once an admin has accepted the documents. Send them from the lock screen on the home page.",
            action: ""
          }
        };
        var panel = null;
        function injectStyles() {
          if (document.getElementById("class-access-styles")) return;
          var style = document.createElement("style");
          style.id = "class-access-styles";
          style.textContent = `
.class-access-lock{
  margin:14px 0;padding:18px;border-radius:16px;
  border:1px solid var(--border,#e9edef);
  background:color-mix(in srgb, var(--primary,#00a884) 7%, var(--panel,#fff));
}
.class-access-lock h2{margin:0 0 6px;font-size:17px;font-weight:800;color:var(--text,#111b21)}
.class-access-lock p{margin:0 0 12px;font-size:13.5px;line-height:1.55;color:var(--muted,#667781)}
.class-access-lock a{
  display:inline-block;padding:9px 14px;border-radius:999px;font-size:13.5px;
  font-weight:700;text-decoration:none;color:#04150f;background:var(--primary,#00a884);
}
body.dark-mode .class-access-lock{background:#111b21;border-color:#2f3b40}
`;
          document.head.appendChild(style);
        }
        function buildPanel(kind) {
          var copy = COPY[kind] || COPY.student;
          var wrap = document.createElement("div");
          wrap.className = "class-access-lock";
          var title = document.createElement("h2");
          title.textContent = translate(copy.title);
          var body = document.createElement("p");
          body.textContent = translate(copy.body);
          wrap.append(title, body);
          if (copy.action) {
            var link = document.createElement("a");
            link.href = "/#profile";
            link.textContent = translate(copy.action);
            wrap.appendChild(link);
          }
          return wrap;
        }
        function show(kind) {
          injectStyles();
          var main = document.querySelector("main");
          if (!main) return false;
          if (!panel) panel = buildPanel(kind);
          if (!panel.isConnected) main.prepend(panel);
          return true;
        }

        // True means the page may load its classes. A database that has not run the
        // update yet has no rule to apply, so nobody is ever blocked for that reason.
        function ensureClassAccess(_x) {
          return _ensureClassAccess.apply(this, arguments);
        }
        function _ensureClassAccess() {
          _ensureClassAccess = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(profile) {
            var _yield$__vitePreload, supabase, _yield$supabase$rpc, data, error, waiting, kind;
            return _regenerator().w(function (_context9) {
              while (1) switch (_context9.n) {
                case 0:
                  _context9.n = 1;
                  return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
                    var _yield$module$import$, supabase;
                    return _regenerator().w(function (_context8) {
                      while (1) switch (_context8.n) {
                        case 0:
                          _context8.n = 1;
                          return module.import('./supabase-legacy-BcOfJ_FC.js').then(n => n.h);
                        case 1:
                          _yield$module$import$ = _context8.v;
                          supabase = _yield$module$import$.supabase;
                          return _context8.a(2, {
                            supabase
                          });
                      }
                    }, _callee8);
                  })), false              ? __VITE_PRELOAD__ : void 0);
                case 1:
                  _yield$__vitePreload = _context9.v;
                  supabase = _yield$__vitePreload.supabase;
                  _context9.n = 2;
                  return supabase.rpc("may_use_classes");
                case 2:
                  _yield$supabase$rpc = _context9.v;
                  data = _yield$supabase$rpc.data;
                  error = _yield$supabase$rpc.error;
                  if (!(error || data)) {
                    _context9.n = 3;
                    break;
                  }
                  panel === null || panel === void 0 || panel.remove();
                  panel = null;
                  return _context9.a(2, true);
                case 3:
                  /* A card number on the row means "staff waiting for approval" only while
                     the account is staff-flavoured. A returned student keeps his old card
                     forever by rule, and must not be told to wait like a lecturer. */
                  waiting = Boolean(profile === null || profile === void 0 ? void 0 : profile.staff_id_number) && (profile === null || profile === void 0 ? void 0 : profile.role) !== "student" || (profile === null || profile === void 0 ? void 0 : profile.requested_role) === "lecturer" || (profile === null || profile === void 0 ? void 0 : profile.requested_role) === "security";
                  kind = (profile === null || profile === void 0 ? void 0 : profile.role) === "member" || (profile === null || profile === void 0 ? void 0 : profile.role) === "community" ? "member" : waiting ? "staff" : "student";
                  show(kind);
                  return _context9.a(2, false);
              }
            }, _callee9);
          }));
          return _ensureClassAccess.apply(this, arguments);
        }
        /* The class register. A lecturer opens a window, the students inside the
           room press once, and the list of names is built by the database from
           those presses - so an attendance record is never something a student
           typed. Three things hold here: only the lecturer who takes the class can
           open it, only a code that is still on the board is accepted, and a class
           that has no register columns yet says so instead of breaking Classes. */
        var MISSING_CODES = ["42P01", "42703", "42883", "42501", "PGRST202", "PGRST204", "PGRST205", "PGRST301"];
        function missing(error) {
          return MISSING_CODES.includes(String((error === null || error === void 0 ? void 0 : error.code) || "")) || /does not exist|not found|relation|schema cache|could not find/i.test(String((error === null || error === void 0 ? void 0 : error.message) || ""));
        }
        function reason(error, fallback) {
          if (missing(error)) return "The class register has not been created in your database yet.";
          var message = String((error === null || error === void 0 ? void 0 : error.message) || "").replace(/^[^:]*:\s*/, "").trim();
          return message || fallback;
        }
        function openRegister(_x2, _x3) {
          return _openRegister.apply(this, arguments);
        }
        function _openRegister() {
          _openRegister = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(supabase, {
            classId,
            minutes = 20
          }) {
            var _yield$supabase$rpc2, data, error;
            return _regenerator().w(function (_context0) {
              while (1) switch (_context0.n) {
                case 0:
                  _context0.n = 1;
                  return supabase.rpc("open_class_checkin", {
                    p_class_id: classId,
                    p_minutes: Math.min(120, Math.max(1, Number(minutes) || 20))
                  });
                case 1:
                  _yield$supabase$rpc2 = _context0.v;
                  data = _yield$supabase$rpc2.data;
                  error = _yield$supabase$rpc2.error;
                  if (!error) {
                    _context0.n = 2;
                    break;
                  }
                  return _context0.a(2, {
                    ok: false,
                    missing: missing(error),
                    message: reason(error, "The register could not be opened.")
                  });
                case 2:
                  return _context0.a(2, {
                    ok: true,
                    code: String(data || ""),
                    message: `The register is open. Anyone in the class types ${data}.`
                  });
              }
            }, _callee0);
          }));
          return _openRegister.apply(this, arguments);
        }
        function checkIntoClass(_x4, _x5) {
          return _checkIntoClass.apply(this, arguments);
        }
        function _checkIntoClass() {
          _checkIntoClass = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(supabase, {
            classId,
            code
          }) {
            var clean, _yield$supabase$rpc3, error;
            return _regenerator().w(function (_context1) {
              while (1) switch (_context1.n) {
                case 0:
                  clean = String(code || "").trim().toUpperCase();
                  if (!(clean.length < 4)) {
                    _context1.n = 1;
                    break;
                  }
                  return _context1.a(2, {
                    ok: false,
                    message: "Type the six-letter code the lecturer shows."
                  });
                case 1:
                  _context1.n = 2;
                  return supabase.rpc("check_into_class", {
                    p_class_id: classId,
                    p_code: clean
                  });
                case 2:
                  _yield$supabase$rpc3 = _context1.v;
                  error = _yield$supabase$rpc3.error;
                  if (!error) {
                    _context1.n = 3;
                    break;
                  }
                  return _context1.a(2, {
                    ok: false,
                    missing: missing(error),
                    message: reason(error, "You were not put on the list.")
                  });
                case 3:
                  return _context1.a(2, {
                    ok: true,
                    message: "You are on the class list."
                  });
              }
            }, _callee1);
          }));
          return _checkIntoClass.apply(this, arguments);
        }
        function loadAttendance(_x6, _x7) {
          return _loadAttendance.apply(this, arguments);
        }
        function _loadAttendance() {
          _loadAttendance = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(supabase, {
            classId,
            occurrence = null
          }) {
            var _yield$supabase$rpc4, data, error;
            return _regenerator().w(function (_context10) {
              while (1) switch (_context10.n) {
                case 0:
                  _context10.n = 1;
                  return supabase.rpc("class_attendance", {
                    p_class_id: classId,
                    p_occurrence: occurrence
                  });
                case 1:
                  _yield$supabase$rpc4 = _context10.v;
                  data = _yield$supabase$rpc4.data;
                  error = _yield$supabase$rpc4.error;
                  if (!error) {
                    _context10.n = 2;
                    break;
                  }
                  console.warn("The attendance list is unavailable:", error);
                  return _context10.a(2, {
                    rows: null,
                    missing: missing(error),
                    message: reason(error, "The attendance list could not be read.")
                  });
                case 2:
                  return _context10.a(2, {
                    rows: data || [],
                    missing: false,
                    message: ""
                  });
              }
            }, _callee10);
          }));
          return _loadAttendance.apply(this, arguments);
        }
        /* The page only ever knows when the register was opened, so the countdown
           is drawn from what the row says rather than from a timer that drifts. */
        function registerState(session, now = Date.now()) {
          var expiresAt = Date.parse(String((session === null || session === void 0 ? void 0 : session.checkin_expires_at) || ""));
          if (!(session !== null && session !== void 0 && session.checkin_code) || Number.isNaN(expiresAt)) return {
            open: false,
            minutesLeft: 0,
            code: ""
          };
          var minutesLeft = Math.max(0, Math.round((expiresAt - now) / 60000));
          return {
            open: minutesLeft > 0,
            minutesLeft,
            code: session.checkin_code
          };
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
        var supabase;
        var currentUser;
        var myProfile = null;
        var programmes = [];
        var units = [];
        var sessions = [];
        var lecturerNames = new Map();
        var catalogueReady = true;
        var registerReady = true;
        var WEEKDAYS = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        var REGISTER_CODES = ["42P01", "42703", "42883", "PGRST202", "PGRST204", "PGRST205"];
        var REGISTER_COLUMNS = "checkin_code, checkin_opens_at, checkin_expires_at, checkin_occurrence";
        var REGISTER_WINDOW_MINUTES = 20;
        var myCheckins = new Set();
        function registerUnavailable(error) {
          if (REGISTER_CODES.includes(String((error === null || error === void 0 ? void 0 : error.code) || ""))) return true;
          return /checkin_code|checkin_opens_at|checkin_expires_at|checkin_occurrence|class_checkins/i.test(String((error === null || error === void 0 ? void 0 : error.message) || ""));
        }
        function showNotice(message, isError = false) {
          var notice = $("classes-notice");
          notice.textContent = message ? translate(message) : "";
          notice.className = `notice ${isError ? "error" : ""}`.trim();
        }
        function programmeById(id) {
          return programmes.find(programme => programme.id === id);
        }
        function levelLabel({
          programme_id: programmeId,
          study_year: studyYear,
          semester
        }) {
          var _programmeById, _programmeById2;
          var prefix = ((_programmeById = programmeById(programmeId)) === null || _programmeById === void 0 ? void 0 : _programmeById.level) === "masters" ? "M" : ((_programmeById2 = programmeById(programmeId)) === null || _programmeById2 === void 0 ? void 0 : _programmeById2.level) === "phd" ? "P" : "";
          return `${prefix}${studyYear}.${semester}`;
        }
        function formatTime(value = "") {
          return value.slice(0, 5);
        }
        function cacheKey() {
          return `campus-classes-cache:${currentUser.id}`;
        }
        function saveSnapshot() {
          try {
            localStorage.setItem(cacheKey(), JSON.stringify({
              savedAt: Date.now(),
              programmes,
              units,
              sessions,
              profile: myProfile,
              lecturerNames: [...lecturerNames.entries()]
            }));
          } catch (_unused) {
            // A full device storage only costs the offline view.
          }
        }
        function loadSnapshot() {
          try {
            var _raw$programmes;
            var raw = JSON.parse(localStorage.getItem(cacheKey()) || "null");
            if (!(raw !== null && raw !== void 0 && (_raw$programmes = raw.programmes) !== null && _raw$programmes !== void 0 && _raw$programmes.length)) return false;
            programmes = raw.programmes;
            units = raw.units || [];
            sessions = raw.sessions || [];
            lecturerNames = new Map(raw.lecturerNames || []);
            if (!myProfile && raw.profile) myProfile = raw.profile;
            return true;
          } catch (_unused2) {
            return false;
          }
        }
        function loadMyProfile() {
          return _loadMyProfile.apply(this, arguments);
        }
        function _loadMyProfile() {
          _loadMyProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
            var full, basic, _raw$profile, raw;
            return _regenerator().w(function (_context11) {
              while (1) switch (_context11.n) {
                case 0:
                  _context11.n = 1;
                  return supabase.from("profiles").select("id, full_name, username, role, staff_id_number, requested_role, programme_id, study_year, semester").eq("id", currentUser.id).maybeSingle();
                case 1:
                  full = _context11.v;
                  if (full.error) {
                    _context11.n = 2;
                    break;
                  }
                  myProfile = full.data;
                  return _context11.a(2);
                case 2:
                  _context11.n = 3;
                  return supabase.from("profiles").select("id, full_name, username").eq("id", currentUser.id).maybeSingle();
                case 3:
                  basic = _context11.v;
                  myProfile = basic.data ? _objectSpread(_objectSpread({}, basic.data), {}, {
                    role: "student"
                  }) : null;
                  if (!myProfile) {
                    // Nothing can be read without a connection, so the last known copy of
                    // this student's own row is used to decide what the page may show.
                    try {
                      raw = JSON.parse(localStorage.getItem(cacheKey()) || "null");
                      if ((raw === null || raw === void 0 || (_raw$profile = raw.profile) === null || _raw$profile === void 0 ? void 0 : _raw$profile.id) === currentUser.id) myProfile = raw.profile;
                    } catch (_unused3) {
                      // A broken cache leaves the page on its default (student) role.
                    }
                  }
                case 4:
                  return _context11.a(2);
              }
            }, _callee11);
          }));
          return _loadMyProfile.apply(this, arguments);
        }
        function myRole() {
          return (myProfile === null || myProfile === void 0 ? void 0 : myProfile.role) || "student";
        }
        function canManage() {
          return catalogueReady && (myRole() === "lecturer" || myRole() === "admin");
        }
        var LEVEL_NAMES = {
          phd: "PhD",
          masters: "Masters",
          undergraduate: "Bachelor",
          diploma: "Diploma",
          certificate: "Certificate"
        };
        function populateProgrammeSelect() {
          var _programmeById3;
          var select = $("programme-filter");
          var level = $("level-filter").value;
          select.replaceChildren();
          var schools = new Map();
          var _iterator = _createForOfIteratorHelper(programmes),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var programme = _step.value;
              if (level && programme.level !== level) continue;
              if (!schools.has(programme.school)) schools.set(programme.school, []);
              schools.get(programme.school).push(programme);
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          var _iterator2 = _createForOfIteratorHelper(schools),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var _step2$value = _slicedToArray(_step2.value, 2),
                school = _step2$value[0],
                list = _step2$value[1];
              var group = document.createElement("optgroup");
              group.label = school;
              var _iterator3 = _createForOfIteratorHelper(list),
                _step3;
              try {
                for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                  var _programme = _step3.value;
                  var option = document.createElement("option");
                  option.value = _programme.id;
                  option.textContent = _programme.name;
                  group.appendChild(option);
                }
              } catch (err) {
                _iterator3.e(err);
              } finally {
                _iterator3.f();
              }
              select.appendChild(group);
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          var firstOption = [...select.querySelectorAll("option")][0];
          var preferred = myProfile !== null && myProfile !== void 0 && myProfile.programme_id && (!level || ((_programmeById3 = programmeById(myProfile.programme_id)) === null || _programmeById3 === void 0 ? void 0 : _programmeById3.level) === level) && programmes.some(programme => programme.id === myProfile.programme_id) ? myProfile.programme_id : firstOption === null || firstOption === void 0 ? void 0 : firstOption.value;
          if (preferred) select.value = preferred;
          select.disabled = !firstOption;
          populateYearSelects();
          renderProgrammeInfo();
        }
        function selectedProgramme() {
          return programmeById($("programme-filter").value);
        }
        function renderProgrammeInfo() {
          var info = $("programme-info");
          if (!info) return;
          info.replaceChildren();
          var programme = selectedProgramme();
          if (!programme) return;
          var head = document.createElement("p");
          var level = LEVEL_NAMES[programme.level] || programme.level;
          head.textContent = `🎓 ${translate(level)} · 📍 ${translate(programme.campus || "Main")}`;
          info.appendChild(head);
          if (programme.specializations) {
            var options = document.createElement("p");
            var strong = document.createElement("strong");
            strong.textContent = `${translate("Options:")} `;
            options.append(strong, programme.specializations);
            info.appendChild(options);
          }
        }
        function populateYearSelects() {
          var _yearFilter$querySele;
          var programme = selectedProgramme();
          var maxYear = (programme === null || programme === void 0 ? void 0 : programme.max_year) || 4;
          var isMasters = (programme === null || programme === void 0 ? void 0 : programme.level) === "masters" || (programme === null || programme === void 0 ? void 0 : programme.level) === "phd";
          var label = year => translate(isMasters ? `M Year ${year}` : `Year ${year}`);
          var yearFilter = $("year-filter");
          var allYears = ((_yearFilter$querySele = yearFilter.querySelector("option")) === null || _yearFilter$querySele === void 0 ? void 0 : _yearFilter$querySele.outerHTML) || `<option value="">${translate("All years")}</option>`;
          yearFilter.replaceChildren();
          yearFilter.insertAdjacentHTML("beforeend", allYears);
          $("unit-year").replaceChildren();
          $("study-year").replaceChildren();
          for (var year = 1; year <= maxYear; year += 1) {
            for (var _i = 0, _arr = [yearFilter, $("unit-year"), $("study-year")]; _i < _arr.length; _i++) {
              var select = _arr[_i];
              var option = document.createElement("option");
              option.value = String(year);
              option.textContent = label(year);
              select.appendChild(option);
            }
          }
          if (myProfile !== null && myProfile !== void 0 && myProfile.study_year) {
            yearFilter.value = String(myProfile.study_year);
            $("study-year").value = String(myProfile.study_year);
          }
          if (myProfile !== null && myProfile !== void 0 && myProfile.semester) {
            $("semester-filter").value = String(myProfile.semester);
            $("study-semester").value = String(myProfile.semester);
          }
        }
        function visibleUnitIds() {
          var programmeId = $("programme-filter").value;
          var year = $("year-filter").value;
          var semester = $("semester-filter").value;
          var ids = new Set();
          var _iterator4 = _createForOfIteratorHelper(units),
            _step4;
          try {
            for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
              var unit = _step4.value;
              if (unit.programme_id !== programmeId) continue;
              if (year && unit.study_year !== Number(year)) continue;
              if (semester && unit.semester !== Number(semester)) continue;
              ids.add(unit.id);
            }
          } catch (err) {
            _iterator4.e(err);
          } finally {
            _iterator4.f();
          }
          return ids;
        }
        function renderMyClassLine() {
          var line = $("my-class-line");
          line.replaceChildren();
          if (!myProfile) return;
          var programme = programmeById(myProfile.programme_id);
          if (programme && myProfile.study_year && myProfile.semester) {
            var strong = document.createElement("strong");
            strong.textContent = `${translate("My class")}: ${levelLabel({
              programme_id: programme.id,
              study_year: myProfile.study_year,
              semester: myProfile.semester
            })} · ${programme.name}`;
            line.appendChild(strong);
          } else {
            line.textContent = translate("Set your programme and year in your profile to see your class here.");
            var link = document.createElement("a");
            link.href = "/#profile";
            link.textContent = ` ${translate("Open profile")}`;
            line.appendChild(link);
          }
        }
        function registerKey(session) {
          return `${session.id}:${session.checkin_occurrence || ""}`;
        }
        function note(message, kind = "") {
          var line = document.createElement("p");
          line.className = `register-note ${kind}`.trim();
          line.textContent = translate(message);
          return line;
        }
        function buildRegister(session) {
          if (!registerReady || !session.checkin_opens_at) return null;
          var state = registerState(session);
          var box = document.createElement("div");
          box.className = "session-register";
          if (myCheckins.has(registerKey(session))) {
            box.appendChild(note("You are on this class list.", "success"));
            return box;
          }
          if (!state.open) {
            box.appendChild(note("The register for this class has closed."));
            return box;
          }
          box.appendChild(note(`${translate("Register open")} · ${state.minutesLeft} ${translate("min left")}`, "success"));
          var row = document.createElement("div");
          row.className = "register-row";
          var input = document.createElement("input");
          input.className = "register-input";
          input.type = "text";
          input.autocomplete = "off";
          input.spellcheck = false;
          input.maxLength = 6;
          input.placeholder = translate("Code");
          input.setAttribute("aria-label", translate("Attendance code"));
          var button = document.createElement("button");
          button.type = "button";
          button.className = "register-button";
          button.textContent = translate("I am in class");
          var status = document.createElement("div");
          row.append(input, button, status);
          box.appendChild(row);
          button.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
            var result;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  button.disabled = true;
                  status.replaceChildren();
                  _context.n = 1;
                  return checkIntoClass(supabase, {
                    classId: session.id,
                    code: input.value
                  });
                case 1:
                  result = _context.v;
                  button.disabled = false;
                  status.replaceChildren(note(result.message, result.ok ? "success" : "error"));
                  if (!(!result.ok && result.missing)) {
                    _context.n = 2;
                    break;
                  }
                  registerReady = false;
                  renderTimetable();
                  return _context.a(2);
                case 2:
                  if (result.ok) {
                    myCheckins.add(registerKey(session));
                    input.value = "";
                    renderTimetable();
                  }
                case 3:
                  return _context.a(2);
              }
            }, _callee);
          })));
          return box;
        }
        function renderTimetable() {
          var container = $("timetable");
          container.replaceChildren();
          var visible = visibleUnitIds();
          var unitById = new Map(units.map(unit => [unit.id, unit]));
          var shown = 0;
          var _loop = function _loop(weekday) {
            var daySessions = sessions.filter(session => session.weekday === weekday && visible.has(session.unit_id)).sort((left, right) => left.start_time.localeCompare(right.start_time));
            if (!daySessions.length) return 1; // continue
            shown += daySessions.length;
            var group = document.createElement("div");
            group.className = "day-group";
            var title = document.createElement("h2");
            title.className = "day-title";
            title.textContent = translate(WEEKDAYS[weekday]);
            group.appendChild(title);
            var _iterator5 = _createForOfIteratorHelper(daySessions),
              _step5;
            try {
              for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
                var session = _step5.value;
                var unit = unitById.get(session.unit_id);
                if (!unit) continue;
                var card = document.createElement("div");
                card.className = "session-card";
                var time = document.createElement("div");
                time.className = "session-time";
                time.textContent = `${formatTime(session.start_time)}–${formatTime(session.end_time)}`;
                var body = document.createElement("div");
                var heading = document.createElement("p");
                heading.className = "session-unit";
                heading.textContent = `${unit.code} · ${unit.title}`;
                var chip = document.createElement("span");
                chip.className = "level-chip";
                chip.textContent = levelLabel(unit);
                heading.appendChild(chip);
                var meta = document.createElement("p");
                meta.className = "session-meta";
                var lecturer = lecturerNames.get(session.lecturer_id) || translate("Lecturer");
                meta.textContent = session.mode === "online" ? `${lecturer} · ${translate("Online")}` : `${lecturer} · 📍 ${session.location || translate("To be announced")}`;
                if (session.note) meta.textContent += ` · ${session.note}`;
                body.append(heading, meta);
                if (session.mode === "online" && session.link) {
                  var open = document.createElement("a");
                  open.className = "session-open";
                  open.href = session.link;
                  open.target = "_blank";
                  open.rel = "noopener noreferrer";
                  open.textContent = translate("Open class link");
                  body.appendChild(open);
                }
                var register = buildRegister(session);
                if (register) body.appendChild(register);
                card.append(time, body);
                group.appendChild(card);
              }
            } catch (err) {
              _iterator5.e(err);
            } finally {
              _iterator5.f();
            }
            container.appendChild(group);
          };
          for (var weekday = 1; weekday <= 6; weekday += 1) {
            if (_loop(weekday)) continue;
          }
          if (!shown) {
            var empty = document.createElement("div");
            empty.className = "empty-timetable";
            empty.textContent = translate("No classes planned for this selection yet.");
            container.appendChild(empty);
          }
        }
        function loadCatalogue() {
          return _loadCatalogue.apply(this, arguments);
        }
        function _loadCatalogue() {
          _loadCatalogue = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
            var programmeRows, programmeError, fullResult, oldResult, restored, plainColumns, sessionColumns, _yield$Promise$all, _yield$Promise$all2, unitResult, firstSessionResult, sessionResult, _unitResult$error, _sessionResult$error, lecturerIds, _yield$supabase$from$5, lecturers;
            return _regenerator().w(function (_context12) {
              while (1) switch (_context12.n) {
                case 0:
                  _context12.n = 1;
                  return supabase.from("programmes").select("id, school, name, level, max_year, campus, specializations").order("school").order("name").limit(300);
                case 1:
                  fullResult = _context12.v;
                  if (!fullResult.error) {
                    _context12.n = 3;
                    break;
                  }
                  _context12.n = 2;
                  return supabase.from("programmes").select("id, school, name, level, max_year").order("school").order("name").limit(300);
                case 2:
                  oldResult = _context12.v;
                  programmeRows = oldResult.data;
                  programmeError = oldResult.error;
                  _context12.n = 4;
                  break;
                case 3:
                  programmeRows = fullResult.data;
                case 4:
                  if (!programmeError) {
                    _context12.n = 6;
                    break;
                  }
                  catalogueReady = false;
                  restored = loadSnapshot();
                  if (restored) {
                    _context12.n = 5;
                    break;
                  }
                  showSetupCard({
                    target: "#classes-notice",
                    reason: translate("Units and timetables need one database update before lecturers can add classes.")
                  });
                  $("lecturer-panel").hidden = true;
                  renderTimetable();
                  return _context12.a(2, false);
                case 5:
                  showNotice("Showing the saved copy of the timetable. Reconnect to refresh it.");
                  _context12.n = 7;
                  break;
                case 6:
                  programmes = programmeRows || [];
                case 7:
                  if (!catalogueReady) {
                    _context12.n = 15;
                    break;
                  }
                  plainColumns = "id, unit_id, lecturer_id, weekday, start_time, end_time, mode, location, link, note"; // A student's copy of the timetable never carries the code itself -
                  // only the window it is valid for, so nobody can read another
                  // class's register off the wire.
                  sessionColumns = canManage() ? `${plainColumns}, ${REGISTER_COLUMNS}` : `${plainColumns}, checkin_opens_at, checkin_expires_at, checkin_occurrence`;
                  _context12.n = 8;
                  return Promise.all([supabase.from("units").select("id, programme_id, code, title, study_year, semester, created_by").limit(2000), supabase.from("class_sessions").select(sessionColumns).limit(2000)]);
                case 8:
                  _yield$Promise$all = _context12.v;
                  _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 2);
                  unitResult = _yield$Promise$all2[0];
                  firstSessionResult = _yield$Promise$all2[1];
                  sessionResult = firstSessionResult;
                  if (!(sessionResult.error && registerUnavailable(sessionResult.error))) {
                    _context12.n = 10;
                    break;
                  }
                  registerReady = false;
                  _context12.n = 9;
                  return supabase.from("class_sessions").select(plainColumns).limit(2000);
                case 9:
                  sessionResult = _context12.v;
                case 10:
                  if (!(unitResult.error || sessionResult.error)) {
                    _context12.n = 11;
                    break;
                  }
                  catalogueReady = false;
                  showNotice(`Could not load classes: ${((_unitResult$error = unitResult.error) === null || _unitResult$error === void 0 ? void 0 : _unitResult$error.message) || ((_sessionResult$error = sessionResult.error) === null || _sessionResult$error === void 0 ? void 0 : _sessionResult$error.message)}`, true);
                  if (!loadSnapshot()) {
                    units = [];
                    sessions = [];
                  }
                  _context12.n = 15;
                  break;
                case 11:
                  units = unitResult.data || [];
                  sessions = sessionResult.data || [];
                  lecturerIds = [...new Set(sessions.map(session => session.lecturer_id))];
                  if (!lecturerIds.length) {
                    _context12.n = 13;
                    break;
                  }
                  _context12.n = 12;
                  return supabase.from("profiles").select("id, full_name, username").in("id", lecturerIds);
                case 12:
                  _yield$supabase$from$5 = _context12.v;
                  lecturers = _yield$supabase$from$5.data;
                  lecturerNames = new Map((lecturers || []).map(profile => [profile.id, profile.full_name || profile.username || translate("Lecturer")]));
                  _context12.n = 14;
                  break;
                case 13:
                  lecturerNames = new Map();
                case 14:
                  if (programmes.length) saveSnapshot();
                case 15:
                  populateProgrammeSelect();
                  renderMyClassLine();
                  renderTimetable();
                  renderExplore();
                  $("lecturer-panel").hidden = !canManage();
                  if (canManage()) renderMyProgramme();
                  $("my-studies-card").hidden = !(currentUser && programmes.length);
                  renderManagedList();
                  return _context12.a(2, catalogueReady);
              }
            }, _callee12);
          }));
          return _loadCatalogue.apply(this, arguments);
        }
        function unitOptionLabel(unit) {
          return `${unit.code} · ${unit.title} (${levelLabel(unit)})`;
        }
        function renderExplore() {
          var unitsList = $("explore-units-list");
          var lecturersList = $("explore-lecturers-list");
          if (!unitsList || !lecturersList) return;
          unitsList.replaceChildren();
          lecturersList.replaceChildren();
          var visible = visibleUnitIds();
          var sessionByUnit = new Map();
          var _iterator6 = _createForOfIteratorHelper(sessions),
            _step6;
          try {
            for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
              var session = _step6.value;
              if (visible.has(session.unit_id) && !sessionByUnit.has(session.unit_id)) {
                sessionByUnit.set(session.unit_id, session);
              }
            }
          } catch (err) {
            _iterator6.e(err);
          } finally {
            _iterator6.f();
          }
          var shownUnits = units.filter(unit => visible.has(unit.id)).sort((left, right) => left.code.localeCompare(right.code, "en"));
          var _iterator7 = _createForOfIteratorHelper(shownUnits),
            _step7;
          try {
            for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
              var unit = _step7.value;
              var row = document.createElement("div");
              row.className = "browse-row";
              var title = document.createElement("strong");
              title.textContent = `${unit.code} · ${unit.title}`;
              var chip = document.createElement("span");
              chip.className = "level-chip";
              chip.textContent = levelLabel(unit);
              var meta = document.createElement("p");
              meta.className = "browse-meta";
              var _session = sessionByUnit.get(unit.id);
              if (_session) {
                var lecturer = lecturerNames.get(_session.lecturer_id) || translate("Lecturer");
                var where = _session.mode === "online" ? translate("Online") : `📍 ${_session.location || translate("To be announced")}`;
                meta.textContent = `${lecturer} · ${translate(WEEKDAYS[_session.weekday])} ${formatTime(_session.start_time)}–${formatTime(_session.end_time)} · ${where}`;
              } else {
                meta.textContent = translate("No class planned yet.");
              }
              row.append(title, chip, meta);
              unitsList.appendChild(row);
            }
          } catch (err) {
            _iterator7.e(err);
          } finally {
            _iterator7.f();
          }
          if (!shownUnits.length) {
            var empty = document.createElement("p");
            empty.className = "browse-empty";
            empty.textContent = translate("No units match these filters yet. Lecturers add units from their tools below.");
            unitsList.appendChild(empty);
          }
          var byLecturer = new Map();
          var _iterator8 = _createForOfIteratorHelper(sessions),
            _step8;
          try {
            for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
              var _session2 = _step8.value;
              if (!visible.has(_session2.unit_id)) continue;
              if (!byLecturer.has(_session2.lecturer_id)) byLecturer.set(_session2.lecturer_id, []);
              byLecturer.get(_session2.lecturer_id).push(_session2);
            }
          } catch (err) {
            _iterator8.e(err);
          } finally {
            _iterator8.f();
          }
          var unitById = new Map(units.map(unit => [unit.id, unit]));
          var lecturers = [...byLecturer.entries()].map(([lecturerId, lecturerSessions]) => {
            var codes = [...new Set(lecturerSessions.map(session => {
              var _unitById$get;
              return (_unitById$get = unitById.get(session.unit_id)) === null || _unitById$get === void 0 ? void 0 : _unitById$get.code;
            }).filter(Boolean))];
            return {
              name: lecturerNames.get(lecturerId) || translate("Lecturer"),
              codes,
              days: [...new Set(lecturerSessions.map(session => translate(WEEKDAYS[session.weekday])))]
            };
          }).sort((left, right) => left.name.localeCompare(right.name, "en"));
          var _iterator9 = _createForOfIteratorHelper(lecturers),
            _step9;
          try {
            for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
              var _lecturer = _step9.value;
              var _row = document.createElement("div");
              _row.className = "browse-row lecturer-head";
              var avatar = document.createElement("span");
              avatar.className = "lecturer-avatar";
              avatar.textContent = (_lecturer.name[0] || "?").toUpperCase();
              var body = document.createElement("div");
              var _title = document.createElement("strong");
              _title.textContent = _lecturer.name;
              var _meta = document.createElement("p");
              _meta.className = "browse-meta";
              var unitCount = translate(_lecturer.codes.length === 1 ? "unit" : "units");
              _meta.textContent = `${_lecturer.codes.length} ${unitCount}: ${_lecturer.codes.join(", ")} · ${_lecturer.days.join(", ")}`;
              body.append(_title, _meta);
              _row.append(avatar, body);
              lecturersList.appendChild(_row);
            }
          } catch (err) {
            _iterator9.e(err);
          } finally {
            _iterator9.f();
          }
          if (!lecturers.length) {
            var _empty = document.createElement("p");
            _empty.className = "browse-empty";
            _empty.textContent = translate("No lecturers have planned classes in this selection yet.");
            lecturersList.appendChild(_empty);
          }
        }
        function renderSessionUnitSelect() {
          var select = $("session-unit");
          select.replaceChildren();
          var programmeId = $("programme-filter").value;
          var mine = units.filter(unit => unit.programme_id === programmeId && (unit.created_by === currentUser.id || myRole() === "admin"));
          var _iterator0 = _createForOfIteratorHelper(mine),
            _step0;
          try {
            for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
              var unit = _step0.value;
              var option = document.createElement("option");
              option.value = unit.id;
              option.textContent = unitOptionLabel(unit);
              select.appendChild(option);
            }
          } catch (err) {
            _iterator0.e(err);
          } finally {
            _iterator0.f();
          }
          select.disabled = !mine.length;
        }
        function renderAttendanceRows(list, rows) {
          list.replaceChildren();
          if (!rows.length) {
            var empty = document.createElement("li");
            empty.textContent = translate("Nobody has pressed the code yet.");
            list.appendChild(empty);
            return;
          }
          var _iterator1 = _createForOfIteratorHelper(rows),
            _step1;
          try {
            for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
              var row = _step1.value;
              var line = document.createElement("li");
              line.textContent = row.full_name || row.username || translate("Member");
              var detail = document.createElement("span");
              var parts = [row.registration_number, row.programme && `${row.programme} ${row.study_year}.${row.semester}`, row.checked_at ? new Date(row.checked_at).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
              }) : ""].filter(Boolean);
              detail.textContent = parts.length ? ` · ${parts.join(" · ")}` : "";
              line.appendChild(detail);
              list.appendChild(line);
            }
          } catch (err) {
            _iterator1.e(err);
          } finally {
            _iterator1.f();
          }
        }
        function buildLecturerRegister(session) {
          if (!registerReady) return null;
          var box = document.createElement("div");
          box.className = "register-box";
          var state = registerState(session);
          var row = document.createElement("div");
          row.className = "register-row";
          var openButton = document.createElement("button");
          openButton.type = "button";
          openButton.className = "register-button";
          openButton.textContent = translate("Open register");
          var listButton = document.createElement("button");
          listButton.type = "button";
          listButton.className = "register-button ghost";
          listButton.textContent = translate("Attendance list");
          var code = document.createElement("span");
          code.className = "register-code";
          code.textContent = state.open ? session.checkin_code || "" : "";
          var status = document.createElement("div");
          var list = document.createElement("ul");
          list.className = "register-list";
          list.hidden = true;
          if (state.open) {
            status.replaceChildren(note(`${translate("Open for")} ${state.minutesLeft} ${translate("min")}`, "success"));
          }
          openButton.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
            var result, now;
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  openButton.disabled = true;
                  _context2.n = 1;
                  return openRegister(supabase, {
                    classId: session.id,
                    minutes: REGISTER_WINDOW_MINUTES
                  });
                case 1:
                  result = _context2.v;
                  openButton.disabled = false;
                  if (result.ok) {
                    _context2.n = 2;
                    break;
                  }
                  status.replaceChildren(note(result.message, "error"));
                  if (result.missing) {
                    registerReady = false;
                    renderManagedList();
                  }
                  return _context2.a(2);
                case 2:
                  now = Date.now();
                  session.checkin_code = result.code;
                  session.checkin_opens_at = new Date(now).toISOString();
                  session.checkin_expires_at = new Date(now + REGISTER_WINDOW_MINUTES * 60000).toISOString();
                  code.textContent = result.code;
                  status.replaceChildren(note(result.message, "success"));
                case 3:
                  return _context2.a(2);
              }
            }, _callee2);
          })));
          listButton.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
            var result;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  listButton.disabled = true;
                  _context3.n = 1;
                  return loadAttendance(supabase, {
                    classId: session.id
                  });
                case 1:
                  result = _context3.v;
                  listButton.disabled = false;
                  if (result.rows) {
                    _context3.n = 2;
                    break;
                  }
                  status.replaceChildren(note(result.message, "error"));
                  if (result.missing) {
                    registerReady = false;
                    renderManagedList();
                  }
                  return _context3.a(2);
                case 2:
                  renderAttendanceRows(list, result.rows);
                  list.hidden = false;
                  status.replaceChildren(note(`${translate("On the list")}: ${result.rows.length}`, "success"));
                case 3:
                  return _context3.a(2);
              }
            }, _callee3);
          })));
          row.append(openButton, listButton, code, status);
          box.append(row, list);
          return box;
        }
        function renderManagedList() {
          var list = $("managed-list");
          if (!list) return;
          list.replaceChildren();
          if (!canManage()) return;
          var myUnits = units.filter(unit => unit.created_by === currentUser.id || myRole() === "admin");
          var mySessions = sessions.filter(session => session.lecturer_id === currentUser.id || myRole() === "admin");
          var unitById = new Map(units.map(unit => [unit.id, unit]));
          var _iterator10 = _createForOfIteratorHelper(myUnits),
            _step10;
          try {
            var _loop2 = function _loop2() {
              var unit = _step10.value;
              var row = document.createElement("div");
              row.className = "managed-row";
              var label = document.createElement("span");
              label.textContent = `${translate("Unit")}: ${unitOptionLabel(unit)}`;
              var remove = document.createElement("button");
              remove.type = "button";
              remove.className = "managed-delete";
              remove.textContent = translate("Remove");
              remove.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
                var _yield$supabase$from$, error;
                return _regenerator().w(function (_context4) {
                  while (1) switch (_context4.n) {
                    case 0:
                      if (window.confirm(translate("Remove this unit and its class plans?"))) {
                        _context4.n = 1;
                        break;
                      }
                      return _context4.a(2);
                    case 1:
                      _context4.n = 2;
                      return supabase.from("units").delete().eq("id", unit.id);
                    case 2:
                      _yield$supabase$from$ = _context4.v;
                      error = _yield$supabase$from$.error;
                      if (!error) {
                        _context4.n = 3;
                        break;
                      }
                      showNotice(`Could not remove the unit: ${error.message}`, true);
                      _context4.n = 4;
                      break;
                    case 3:
                      _context4.n = 4;
                      return loadCatalogue();
                    case 4:
                      return _context4.a(2);
                  }
                }, _callee4);
              })));
              row.append(label, remove);
              list.appendChild(row);
            };
            for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
              _loop2();
            }
          } catch (err) {
            _iterator10.e(err);
          } finally {
            _iterator10.f();
          }
          var _iterator11 = _createForOfIteratorHelper(mySessions),
            _step11;
          try {
            var _loop3 = function _loop3() {
              var session = _step11.value;
              var unit = unitById.get(session.unit_id);
              var row = document.createElement("div");
              row.className = "managed-row wrap";
              var label = document.createElement("span");
              label.textContent = `${translate("Class")}: ${unit ? unit.code : "?"} · ${translate(WEEKDAYS[session.weekday])} ${formatTime(session.start_time)}–${formatTime(session.end_time)} · ${session.mode === "online" ? translate("Online") : session.location}`;
              var remove = document.createElement("button");
              remove.type = "button";
              remove.className = "managed-delete";
              remove.textContent = translate("Remove");
              remove.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
                var _yield$supabase$from$2, error;
                return _regenerator().w(function (_context5) {
                  while (1) switch (_context5.n) {
                    case 0:
                      if (window.confirm(translate("Remove this class plan?"))) {
                        _context5.n = 1;
                        break;
                      }
                      return _context5.a(2);
                    case 1:
                      _context5.n = 2;
                      return supabase.from("class_sessions").delete().eq("id", session.id);
                    case 2:
                      _yield$supabase$from$2 = _context5.v;
                      error = _yield$supabase$from$2.error;
                      if (!error) {
                        _context5.n = 3;
                        break;
                      }
                      showNotice(`Could not remove the class plan: ${error.message}`, true);
                      _context5.n = 4;
                      break;
                    case 3:
                      _context5.n = 4;
                      return loadCatalogue();
                    case 4:
                      return _context5.a(2);
                  }
                }, _callee5);
              })));
              var register = buildLecturerRegister(session);
              row.append(label, remove);
              if (register) row.appendChild(register);
              list.appendChild(row);
            };
            for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
              _loop3();
            }
          } catch (err) {
            _iterator11.e(err);
          } finally {
            _iterator11.f();
          }
          if (!myUnits.length && !mySessions.length) {
            var hint = document.createElement("p");
            hint.className = "session-meta";
            hint.textContent = translate("Nothing added yet. Create a unit, then plan its weekly class.");
            list.appendChild(hint);
          }
        }
        $("programme-filter").addEventListener("change", () => {
          populateYearSelects();
          renderProgrammeInfo();
          renderTimetable();
          renderExplore();
          renderSessionUnitSelect();
        });
        $("level-filter").addEventListener("change", () => {
          populateProgrammeSelect();
          renderTimetable();
          renderExplore();
          renderSessionUnitSelect();
        });
        $("year-filter").addEventListener("change", () => {
          renderTimetable();
          renderExplore();
        });
        $("semester-filter").addEventListener("change", () => {
          renderTimetable();
          renderExplore();
        });
        function saveMyStudies(_x8) {
          return _saveMyStudies.apply(this, arguments);
        }
        function _saveMyStudies() {
          _saveMyStudies = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(clear) {
            var programme, values, _yield$supabase$from$6, error;
            return _regenerator().w(function (_context13) {
              while (1) switch (_context13.n) {
                case 0:
                  if (currentUser) {
                    _context13.n = 1;
                    break;
                  }
                  return _context13.a(2);
                case 1:
                  programme = selectedProgramme();
                  if (!(!clear && !programme)) {
                    _context13.n = 2;
                    break;
                  }
                  showNotice("Pick a programme at the top first.", true);
                  return _context13.a(2);
                case 2:
                  values = clear ? {
                    programme_id: null,
                    study_year: null,
                    semester: null
                  } : {
                    programme_id: programme.id,
                    study_year: Number($("study-year").value) || 1,
                    semester: Number($("study-semester").value) || 1
                  };
                  _context13.n = 3;
                  return supabase.from("profiles").update(values).eq("id", currentUser.id);
                case 3:
                  _yield$supabase$from$6 = _context13.v;
                  error = _yield$supabase$from$6.error;
                  if (!error) {
                    _context13.n = 4;
                    break;
                  }
                  showNotice(clear ? `Could not remove your programme: ${error.message}` : `Could not save your programme: ${error.message}`.trim(), true);
                  return _context13.a(2);
                case 4:
                  _context13.n = 5;
                  return loadMyProfile();
                case 5:
                  renderMyClassLine();
                  showNotice(clear ? translate("Your programme was removed from your profile.") : translate(`Saved: ${programme.name} (${levelLabel(values)}).`));
                case 6:
                  return _context13.a(2);
              }
            }, _callee13);
          }));
          return _saveMyStudies.apply(this, arguments);
        }
        $("save-studies").addEventListener("click", () => void saveMyStudies(false));
        $("clear-studies").addEventListener("click", () => void saveMyStudies(true));

        /* The private corner of the lecturer area: he fixes the one programme his work
           belongs to. The list is the school's own catalogue, so nothing invented can
           be saved; only his profile row is written; and every lecturer keeps exactly
           the same tools either way. */
        function renderMyProgramme() {
          var select = $("my-programme");
          if (!select) return;
          var current = (myProfile === null || myProfile === void 0 ? void 0 : myProfile.programme_id) || "";
          select.replaceChildren();
          var blank = document.createElement("option");
          blank.value = "";
          blank.textContent = translate("Not fixed yet");
          select.append(blank);
          var schools = new Map();
          var _iterator12 = _createForOfIteratorHelper(programmes),
            _step12;
          try {
            for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
              var programme = _step12.value;
              if (!schools.has(programme.school)) schools.set(programme.school, []);
              schools.get(programme.school).push(programme);
            }
          } catch (err) {
            _iterator12.e(err);
          } finally {
            _iterator12.f();
          }
          var _iterator13 = _createForOfIteratorHelper(schools),
            _step13;
          try {
            for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
              var _step13$value = _slicedToArray(_step13.value, 2),
                school = _step13$value[0],
                list = _step13$value[1];
              var group = document.createElement("optgroup");
              group.label = school;
              var _iterator14 = _createForOfIteratorHelper(list),
                _step14;
              try {
                for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
                  var _programme2 = _step14.value;
                  var option = document.createElement("option");
                  option.value = _programme2.id;
                  option.textContent = _programme2.name;
                  group.appendChild(option);
                }
              } catch (err) {
                _iterator14.e(err);
              } finally {
                _iterator14.f();
              }
              select.appendChild(group);
            }
          } catch (err) {
            _iterator13.e(err);
          } finally {
            _iterator13.f();
          }
          if (current && programmeById(current)) select.value = current;
          var chosen = programmeById(current);
          $("my-programme-line").textContent = chosen ? `${translate("Fixed:")} ${chosen.name} · ${chosen.school}` : translate("Pick the programme you teach. You can change it whenever you want.");
        }
        function saveMyProgramme() {
          return _saveMyProgramme.apply(this, arguments);
        }
        function _saveMyProgramme() {
          _saveMyProgramme = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
            var _programmeById4;
            var programmeId, _yield$supabase$from$7, error;
            return _regenerator().w(function (_context14) {
              while (1) switch (_context14.n) {
                case 0:
                  if (currentUser) {
                    _context14.n = 1;
                    break;
                  }
                  return _context14.a(2);
                case 1:
                  programmeId = $("my-programme").value || null;
                  _context14.n = 2;
                  return supabase.from("profiles").update({
                    programme_id: programmeId
                  }).eq("id", currentUser.id);
                case 2:
                  _yield$supabase$from$7 = _context14.v;
                  error = _yield$supabase$from$7.error;
                  if (!error) {
                    _context14.n = 3;
                    break;
                  }
                  showNotice(`Could not save your programme: ${error.message}`, true);
                  return _context14.a(2);
                case 3:
                  _context14.n = 4;
                  return loadMyProfile();
                case 4:
                  renderMyProgramme();
                  populateProgrammeSelect();
                  showNotice(programmeId ? `${translate("Fixed:")} ${((_programmeById4 = programmeById(programmeId)) === null || _programmeById4 === void 0 ? void 0 : _programmeById4.name) || ""}`.trim() : translate("Your programme was removed from your profile."));
                case 5:
                  return _context14.a(2);
              }
            }, _callee14);
          }));
          return _saveMyProgramme.apply(this, arguments);
        }
        $("save-my-programme").addEventListener("click", () => void saveMyProgramme());
        $("session-mode").addEventListener("change", () => {
          var online = $("session-mode").value === "online";
          $("session-online-field").hidden = !online;
          $("session-room-field").hidden = online;
        });
        $("unit-form").addEventListener("submit", /*#__PURE__*/function () {
          var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(event) {
            var programmeId, code, title, _yield$supabase$from$3, error;
            return _regenerator().w(function (_context6) {
              while (1) switch (_context6.n) {
                case 0:
                  event.preventDefault();
                  if (canManage()) {
                    _context6.n = 1;
                    break;
                  }
                  return _context6.a(2);
                case 1:
                  programmeId = $("programme-filter").value;
                  if (programmeId) {
                    _context6.n = 2;
                    break;
                  }
                  return _context6.a(2);
                case 2:
                  code = $("unit-code").value.trim().toUpperCase();
                  title = $("unit-title").value.trim();
                  if (/^[A-Z][-. /A-Z0-9]{1,15}$/.test(code)) {
                    _context6.n = 3;
                    break;
                  }
                  showNotice("Unit codes start with a letter and use letters, numbers, dots, slashes or spaces (2-16 characters).", true);
                  return _context6.a(2);
                case 3:
                  if (!(title.length < 2)) {
                    _context6.n = 4;
                    break;
                  }
                  showNotice("Give the unit a title.", true);
                  return _context6.a(2);
                case 4:
                  _context6.n = 5;
                  return supabase.from("units").insert({
                    programme_id: programmeId,
                    code,
                    title,
                    study_year: Number($("unit-year").value) || 1,
                    semester: Number($("unit-semester").value) || 1,
                    created_by: currentUser.id
                  });
                case 5:
                  _yield$supabase$from$3 = _context6.v;
                  error = _yield$supabase$from$3.error;
                  if (!error) {
                    _context6.n = 6;
                    break;
                  }
                  showNotice(error.code === "23505" ? `The code ${code} already exists in this programme.` : `Could not add the unit: ${error.message}`, true);
                  return _context6.a(2);
                case 6:
                  $("unit-code").value = "";
                  $("unit-title").value = "";
                  showNotice(translate("Unit added."));
                  _context6.n = 7;
                  return loadCatalogue();
                case 7:
                  return _context6.a(2);
              }
            }, _callee6);
          }));
          return function (_x9) {
            return _ref6.apply(this, arguments);
          };
        }());
        $("session-form").addEventListener("submit", /*#__PURE__*/function () {
          var _ref7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(event) {
            var unitId, startTime, endTime, mode, link, _yield$supabase$from$4, error;
            return _regenerator().w(function (_context7) {
              while (1) switch (_context7.n) {
                case 0:
                  event.preventDefault();
                  if (canManage()) {
                    _context7.n = 1;
                    break;
                  }
                  return _context7.a(2);
                case 1:
                  unitId = $("session-unit").value;
                  if (unitId) {
                    _context7.n = 2;
                    break;
                  }
                  showNotice("Add a unit first, then plan its class.", true);
                  return _context7.a(2);
                case 2:
                  startTime = $("session-start").value;
                  endTime = $("session-end").value;
                  if (!(!startTime || !endTime || endTime <= startTime)) {
                    _context7.n = 3;
                    break;
                  }
                  showNotice("The class must end after it starts.", true);
                  return _context7.a(2);
                case 3:
                  mode = $("session-mode").value;
                  link = $("session-link").value.trim();
                  if (!(mode === "online" && !/^https?:\/\/.+/.test(link))) {
                    _context7.n = 4;
                    break;
                  }
                  showNotice("Online classes need a full meeting link (https://...).", true);
                  return _context7.a(2);
                case 4:
                  _context7.n = 5;
                  return supabase.from("class_sessions").insert({
                    unit_id: unitId,
                    lecturer_id: currentUser.id,
                    weekday: Number($("session-weekday").value),
                    start_time: startTime,
                    end_time: endTime,
                    mode,
                    location: mode === "physical" ? $("session-location").value.trim() : "",
                    link: mode === "online" ? link : "",
                    note: $("session-note").value.trim()
                  });
                case 5:
                  _yield$supabase$from$4 = _context7.v;
                  error = _yield$supabase$from$4.error;
                  if (!error) {
                    _context7.n = 6;
                    break;
                  }
                  showNotice(`Could not save the class plan: ${error.message}`, true);
                  return _context7.a(2);
                case 6:
                  $("session-note").value = "";
                  showNotice(translate("Class plan saved."));
                  _context7.n = 7;
                  return loadCatalogue();
                case 7:
                  return _context7.a(2);
              }
            }, _callee7);
          }));
          return function (_x0) {
            return _ref7.apply(this, arguments);
          };
        }());
        function initialize() {
          return _initialize.apply(this, arguments);
        }
        function _initialize() {
          _initialize = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
            var _yield$__vitePreload2, boot, _t;
            return _regenerator().w(function (_context15) {
              while (1) switch (_context15.p = _context15.n) {
                case 0:
                  renderThemeLabel();
                  _context15.p = 1;
                  _context15.n = 2;
                  return __vitePreload(() => module.import('./supabase-legacy-BcOfJ_FC.js').then(n => n.h), false              ? __VITE_PRELOAD__ : void 0);
                case 2:
                  _yield$__vitePreload2 = _context15.v;
                  supabase = _yield$__vitePreload2.supabase;
                  clearPreloadRetry();
                  _context15.n = 3;
                  return resolveBootUser(supabase);
                case 3:
                  boot = _context15.v;
                  currentUser = boot.user;
                  setOfflineBanner(boot.offline);
                  if (!sendMembersToBulletin(currentUser)) {
                    _context15.n = 4;
                    break;
                  }
                  return _context15.a(2);
                case 4:
                  if (currentUser) {
                    _context15.n = 5;
                    break;
                  }
                  showNotice("Sign in on the home page to open Classes.", true);
                  return _context15.a(2);
                case 5:
                  _context15.n = 6;
                  return loadMyProfile();
                case 6:
                  void ensureStaffAccess();
                  _context15.n = 7;
                  return ensureClassAccess(myProfile);
                case 7:
                  if (_context15.v) {
                    _context15.n = 8;
                    break;
                  }
                  return _context15.a(2);
                case 8:
                  _context15.n = 9;
                  return loadCatalogue();
                case 9:
                  renderSessionUnitSelect();
                  _context15.n = 11;
                  break;
                case 10:
                  _context15.p = 10;
                  _t = _context15.v;
                  console.error("Could not initialize classes:", _t);
                  showNotice(_t.message || "Classes could not connect.", true);
                case 11:
                  return _context15.a(2);
              }
            }, _callee15, null, [[1, 10]]);
          }));
          return _initialize.apply(this, arguments);
        }
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible" && currentUser && catalogueReady) {
            void loadCatalogue();
          }
        });
        void initialize();
      }
    };
  });
})();

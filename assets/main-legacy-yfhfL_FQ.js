;
(function () {
  function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(typeof e + " is not iterable"); }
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
  System.register(['./modulepreload-polyfill-legacy-DbynL9wD.js', './preload-helper-legacy-BE8yj2ir.js', './offline-banner-legacy-BUvCFmJK.js', './chat-organize-legacy-BeIhyliL.js', './supabase-legacy-BcOfJ_FC.js', './profile-identity-legacy-MnIfW25i.js', './company-directory-legacy-Ctby6Ye2.js', './staff-verification-legacy-GyqJV2bT.js', './promotions-legacy-DOVRqZ_M.js', './offline-store-legacy-D-XN_81M.js', './index-legacy-CypF8kLE.js'], function (exports, module) {
    'use strict';

    var __vitePreload, translate, showSetupCard, installVitePreloadRecovery, initializeLanguageSelector, initializeAppInstallation, initializeAppSharing, themeMode, setThemeMode, setOfflineBanner, copyLink, initializeTheme, Share, installProfilePhotoViewer, initializeSettingsMenus, followTarget, guessMediaType, openInPhonePlayer, setMessageBadge, buildInviteUrl, normalizeUsername, isValidUsername, isPhoneAccount, callWatchListening, startCallWatch, registerPush, markCallWatchPush, isChatMutedHere, playMessageTone, clearUserChatCache, canonicalPhone, storedPhone, renderInviteQr, shareMyInvite, loadGroups, confirmContentWarning, announcePush, lookupPhoneAccount, phoneAccountEmail, initializeAppLock, callWatchLaunchTarget, Capacitor, supabase, registerPlugin, isServiceRestrictedMode, rememberOfflineUser, forgetOfflineUser, isServiceRestrictedError, isNetworkError, readOfflineUser, resolveBootUser, isMissingSchemaObject, setMemberAvatar, memberDisplayName, appendRoleBadge, roleName, memberRole, roleColumn, noteMissingRoleColumn, loadCompanyDirectory, loadPendingProfile, syncPendingProfile, savePendingProfile, clearPendingProfile, ensureStaffAccess, loadLivePromotions, loadPromotionLedger, isPromotionsMissing, savePromotion, retirePromotion, clearUserSnapshots, snapshotKey, readSnapshot, saveSnapshot, clearSnapshot;
    return {
      setters: [null, module => {
        __vitePreload = module._;
      }, module => {
        translate = module.t;
        showSetupCard = module.f;
        installVitePreloadRecovery = module.i;
        initializeLanguageSelector = module.a;
        initializeAppInstallation = module.b;
        initializeAppSharing = module.g;
        themeMode = module.h;
        setThemeMode = module.j;
        setOfflineBanner = module.s;
        copyLink = module.k;
        initializeTheme = module.c;
        Share = module.S;
      }, module => {
        installProfilePhotoViewer = module.i;
        initializeSettingsMenus = module.a;
        followTarget = module.f;
        guessMediaType = module.g;
        openInPhonePlayer = module.o;
        setMessageBadge = module.s;
        buildInviteUrl = module.b;
        normalizeUsername = module.n;
        isValidUsername = module.c;
        isPhoneAccount = module.d;
        callWatchListening = module.e;
        startCallWatch = module.h;
        registerPush = module.r;
        markCallWatchPush = module.m;
        isChatMutedHere = module.j;
        playMessageTone = module.p;
        clearUserChatCache = module.k;
        canonicalPhone = module.l;
        storedPhone = module.q;
        renderInviteQr = module.t;
        shareMyInvite = module.u;
        loadGroups = module.v;
        confirmContentWarning = module.w;
        announcePush = module.x;
        lookupPhoneAccount = module.y;
        phoneAccountEmail = module.z;
        initializeAppLock = module.A;
        callWatchLaunchTarget = module.B;
      }, module => {
        Capacitor = module.C;
        supabase = module.s;
        registerPlugin = module.a;
        isServiceRestrictedMode = module.i;
        rememberOfflineUser = module.b;
        forgetOfflineUser = module.f;
        isServiceRestrictedError = module.c;
        isNetworkError = module.d;
        readOfflineUser = module.e;
        resolveBootUser = module.r;
      }, module => {
        isMissingSchemaObject = module.i;
        setMemberAvatar = module.s;
        memberDisplayName = module.m;
        appendRoleBadge = module.a;
        roleName = module.r;
        memberRole = module.b;
        roleColumn = module.c;
        noteMissingRoleColumn = module.n;
      }, module => {
        loadCompanyDirectory = module.l;
        loadPendingProfile = module.b;
        syncPendingProfile = module.d;
        savePendingProfile = module.e;
        clearPendingProfile = module.f;
      }, module => {
        ensureStaffAccess = module.e;
      }, module => {
        loadLivePromotions = module.loadLivePromotions;
        loadPromotionLedger = module.loadPromotionLedger;
        isPromotionsMissing = module.isPromotionsMissing;
        savePromotion = module.savePromotion;
        retirePromotion = module.retirePromotion;
      }, module => {
        clearUserSnapshots = module.c;
        snapshotKey = module.s;
        readSnapshot = module.r;
        saveSnapshot = module.a;
        clearSnapshot = module.b;
      }, null],
      execute: function execute() {
        var LIVE_BANNER_ID = String("").trim();
        var BANNER_ID = LIVE_BANNER_ID;
        var sdkReady = false;
        var bannerCreated = false;
        var bannerVisible = false;
        var admobPromise;
        var pluginPromise;
        function isAndroidNative() {
          return Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
        }
        function loadPlugin() {
          return _loadPlugin.apply(this, arguments);
        }
        function _loadPlugin() {
          _loadPlugin = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee103() {
            return _regenerator().w(function (_context106) {
              while (1) switch (_context106.n) {
                case 0:
                  if (!pluginPromise) pluginPromise = __vitePreload(() => module.import('./esm-legacy-BW7ohPAm.js'), false              ? __VITE_PRELOAD__ : void 0);
                  return _context106.a(2, pluginPromise);
              }
            }, _callee103);
          }));
          return _loadPlugin.apply(this, arguments);
        }
        function initializeAdMob() {
          return _initializeAdMob.apply(this, arguments);
        }
        function _initializeAdMob() {
          _initializeAdMob = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee105() {
            return _regenerator().w(function (_context108) {
              while (1) switch (_context108.n) {
                case 0:
                  if (!sdkReady) {
                    _context108.n = 1;
                    break;
                  }
                  return _context108.a(2, true);
                case 1:
                  if (!admobPromise) {
                    admobPromise = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee104() {
                      var _yield$loadPlugin, AdMob, AdmobConsentStatus, consent, _yield$loadPlugin2, MaxAdContentRating;
                      return _regenerator().w(function (_context107) {
                        while (1) switch (_context107.n) {
                          case 0:
                            _context107.n = 1;
                            return loadPlugin();
                          case 1:
                            _yield$loadPlugin = _context107.v;
                            AdMob = _yield$loadPlugin.AdMob;
                            AdmobConsentStatus = _yield$loadPlugin.AdmobConsentStatus;
                            _context107.n = 2;
                            return AdMob.requestConsentInfo();
                          case 2:
                            consent = _context107.v;
                            if (!(consent.isConsentFormAvailable && consent.status === AdmobConsentStatus.REQUIRED)) {
                              _context107.n = 4;
                              break;
                            }
                            _context107.n = 3;
                            return AdMob.showConsentForm();
                          case 3:
                            consent = _context107.v;
                          case 4:
                            if (consent.canRequestAds) {
                              _context107.n = 5;
                              break;
                            }
                            return _context107.a(2, false);
                          case 5:
                            _context107.n = 6;
                            return loadPlugin();
                          case 6:
                            _yield$loadPlugin2 = _context107.v;
                            MaxAdContentRating = _yield$loadPlugin2.MaxAdContentRating;
                            _context107.n = 7;
                            return AdMob.initialize({
                              maxAdContentRating: MaxAdContentRating.General
                            });
                          case 7:
                            sdkReady = true;
                            return _context107.a(2, true);
                        }
                      }, _callee104);
                    }))().catch(error => {
                      admobPromise = null;
                      console.info("Campus Connect ads are unavailable right now.", error);
                      return false;
                    });
                  }
                  return _context108.a(2, admobPromise);
              }
            }, _callee105);
          }));
          return _initializeAdMob.apply(this, arguments);
        }
        function syncFeedAd(_x) {
          return _syncFeedAd.apply(this, arguments);
        }
        function _syncFeedAd() {
          _syncFeedAd = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee106(shouldShow) {
            var _yield$loadPlugin3, AdMob, _yield$loadPlugin4, _AdMob, BannerAdPosition, BannerAdSize, _t102, _t103, _t104;
            return _regenerator().w(function (_context109) {
              while (1) switch (_context109.p = _context109.n) {
                case 0:
                  if (isAndroidNative()) {
                    _context109.n = 1;
                    break;
                  }
                  return _context109.a(2);
                case 1:
                  if (!(!shouldShow || !BANNER_ID)) {
                    _context109.n = 8;
                    break;
                  }
                  if (!bannerVisible) {
                    _context109.n = 7;
                    break;
                  }
                  _context109.p = 2;
                  _context109.n = 3;
                  return loadPlugin();
                case 3:
                  _yield$loadPlugin3 = _context109.v;
                  AdMob = _yield$loadPlugin3.AdMob;
                  _context109.n = 4;
                  return AdMob.hideBanner();
                case 4:
                  _context109.n = 6;
                  break;
                case 5:
                  _context109.p = 5;
                  _t102 = _context109.v;
                  console.info("Campus Connect could not hide its feed ad.", _t102);
                case 6:
                  bannerVisible = false;
                case 7:
                  return _context109.a(2);
                case 8:
                  _t103 = bannerVisible;
                  if (_t103) {
                    _context109.n = 10;
                    break;
                  }
                  _context109.n = 9;
                  return initializeAdMob();
                case 9:
                  _t103 = !_context109.v;
                case 10:
                  if (!_t103) {
                    _context109.n = 11;
                    break;
                  }
                  return _context109.a(2);
                case 11:
                  _context109.p = 11;
                  _context109.n = 12;
                  return loadPlugin();
                case 12:
                  _yield$loadPlugin4 = _context109.v;
                  _AdMob = _yield$loadPlugin4.AdMob;
                  BannerAdPosition = _yield$loadPlugin4.BannerAdPosition;
                  BannerAdSize = _yield$loadPlugin4.BannerAdSize;
                  if (!bannerCreated) {
                    _context109.n = 14;
                    break;
                  }
                  _context109.n = 13;
                  return _AdMob.resumeBanner();
                case 13:
                  _context109.n = 16;
                  break;
                case 14:
                  _context109.n = 15;
                  return _AdMob.showBanner({
                    adId: BANNER_ID,
                    adSize: BannerAdSize.ADAPTIVE_BANNER,
                    position: BannerAdPosition.BOTTOM_CENTER,
                    /* Keep the native banner above the app's bottom navigation. */
                    margin: 88,
                    npa: true,
                    isTesting: false
                  });
                case 15:
                  bannerCreated = true;
                case 16:
                  bannerVisible = true;
                  _context109.n = 18;
                  break;
                case 17:
                  _context109.p = 17;
                  _t104 = _context109.v;
                  console.info("Campus Connect feed ad did not load.", _t104);
                case 18:
                  return _context109.a(2);
              }
            }, _callee106, null, [[11, 17], [2, 5]]);
          }));
          return _syncFeedAd.apply(this, arguments);
        }
        function showAdPrivacyOptions() {
          return _showAdPrivacyOptions.apply(this, arguments);
        }
        function _showAdPrivacyOptions() {
          _showAdPrivacyOptions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee107() {
            var _yield$loadPlugin5, AdMob, _t105;
            return _regenerator().w(function (_context110) {
              while (1) switch (_context110.p = _context110.n) {
                case 0:
                  if (isAndroidNative()) {
                    _context110.n = 1;
                    break;
                  }
                  return _context110.a(2, false);
                case 1:
                  _context110.p = 1;
                  _context110.n = 2;
                  return loadPlugin();
                case 2:
                  _yield$loadPlugin5 = _context110.v;
                  AdMob = _yield$loadPlugin5.AdMob;
                  _context110.n = 3;
                  return AdMob.showPrivacyOptionsForm();
                case 3:
                  return _context110.a(2, true);
                case 4:
                  _context110.p = 4;
                  _t105 = _context110.v;
                  console.info("Campus Connect ad privacy options are unavailable.", _t105);
                  return _context110.a(2, false);
              }
            }, _callee107, null, [[1, 4]]);
          }));
          return _showAdPrivacyOptions.apply(this, arguments);
        }
        function initializePasswordVisibility() {
          var passwordInputs = [...document.querySelectorAll('input[type="password"]')];
          var controls = [];
          var _loop = function _loop() {
            var input = _passwordInputs[_i];
            var wrapper = document.createElement("div");
            wrapper.className = "password-control";
            input.parentElement.insertBefore(wrapper, input);
            wrapper.appendChild(input);
            var toggle = document.createElement("button");
            toggle.className = "secondary password-toggle";
            toggle.type = "button";
            toggle.setAttribute("aria-controls", input.id);
            toggle.setAttribute("aria-pressed", "false");
            toggle.addEventListener("click", () => {
              var visible = input.type === "text";
              input.type = visible ? "password" : "text";
              toggle.setAttribute("aria-pressed", String(!visible));
              updateToggle(toggle, !visible);
              input.focus();
            });
            wrapper.appendChild(toggle);
            controls.push(toggle);
            updateToggle(toggle, false);
          };
          for (var _i = 0, _passwordInputs = passwordInputs; _i < _passwordInputs.length; _i++) {
            _loop();
          }
          document.addEventListener("campus-connect:language-change", () => {
            for (var _i2 = 0, _controls = controls; _i2 < _controls.length; _i2++) {
              var toggle = _controls[_i2];
              updateToggle(toggle, toggle.getAttribute("aria-pressed") === "true");
            }
          });
        }
        function updateToggle(button, visible) {
          var label = translate(visible ? "Hide password" : "Show password");
          button.textContent = label;
          button.setAttribute("aria-label", label);
        }
        var PROFILE_COLUMNS = "username, full_name, university, programme_id, role, employment_status, staff_id_number, lecturer_since, created_at";
        var SUBMISSION_COLUMNS = "id, user_id, national_id_number, staff_id_number, introduction_letter_number, national_id_path, staff_id_path, introduction_letter_path, status, review_note, created_at";
        var DOCS = [{
          number: "national_id_number",
          path: "national_id_path",
          file: "National ID"
        }, {
          number: "staff_id_number",
          path: "staff_id_path",
          file: "Staff ID card"
        }, {
          number: "introduction_letter_number",
          path: "introduction_letter_path",
          file: "Letter of introduction"
        }];
        function injectStyles$1() {
          if (document.getElementById("admin-staff-styles")) return;
          var style = document.createElement("style");
          style.id = "admin-staff-styles";
          style.textContent = `
.admin-staff-row{margin:0 0 10px;padding:12px;border:1px solid var(--border,#e9edef);
  border-radius:12px;background:color-mix(in srgb, var(--primary,#00a884) 5%, var(--panel,#fff))}
.admin-staff-who{margin:0 0 8px;font-size:13.5px;font-weight:700;overflow-wrap:anywhere}
.admin-staff-when{margin:0 0 10px;font-size:12px;color:var(--muted,#667781)}
.admin-staff-docs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
.admin-staff-doc{display:flex;flex-wrap:wrap;align-items:center;gap:6px;width:100%;font-size:12.5px;color:var(--muted,#667781)}
.admin-staff-doc code{flex:1 1 auto;min-width:120px;font-size:12.5px;color:var(--text,#111b21);overflow-wrap:anywhere}
.admin-staff-doc button{flex:0 0 auto;padding:5px 10px;font-size:12px}
.admin-staff-note{width:100%;margin:0 0 8px;font-size:13px}
.admin-staff-actions{display:flex;flex-wrap:wrap;gap:8px}
.admin-staff-actions button{flex:1 1 auto;min-width:120px}
.admin-staff-yes{background:var(--primary,#00a884);border:none;color:#04150f;font-weight:800}
.admin-staff-no{border:1px solid #e1306c;color:#e1306c;background:transparent}
.admin-staff-empty{margin:0;font-size:13px;color:var(--muted,#667781)}
.admin-staff-hint{margin:0 0 10px;font-size:12.5px;line-height:1.5;color:var(--muted,#667781)}
.admin-staff-fix{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
.admin-staff-fix input,.admin-staff-fix select{flex:1 1 150px;min-width:0;padding:7px 9px;font-size:12.5px;
  border:1px solid var(--border,#e9edef);border-radius:9px;background:var(--panel,#fff);color:var(--text,#111b21)}
.admin-staff-fix button{flex:1 1 auto;min-width:150px}
`;
          document.head.appendChild(style);
        }
        function button(label, className, onClick) {
          var el = document.createElement("button");
          el.type = "button";
          el.textContent = translate(label);
          if (className) el.className = className;
          el.addEventListener("click", onClick);
          return el;
        }
        function note(text) {
          var p = document.createElement("p");
          p.className = "admin-staff-empty";
          p.textContent = text;
          return p;
        }
        function when(dateValue) {
          if (!dateValue) return "";
          var date = new Date(dateValue);
          return Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
        }
        function fill(target, nodes) {
          if (!target) return;
          target.replaceChildren(...nodes);
        }
        function setBusy(_x2, _x3) {
          return _setBusy.apply(this, arguments);
        }
        function _setBusy() {
          _setBusy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee108(row, busy) {
            var _iterator38, _step38, el;
            return _regenerator().w(function (_context111) {
              while (1) switch (_context111.n) {
                case 0:
                  _iterator38 = _createForOfIteratorHelper(row.querySelectorAll("button"));
                  try {
                    for (_iterator38.s(); !(_step38 = _iterator38.n()).done;) {
                      el = _step38.value;
                      el.disabled = busy;
                    }
                  } catch (err) {
                    _iterator38.e(err);
                  } finally {
                    _iterator38.f();
                  }
                case 1:
                  return _context111.a(2);
              }
            }, _callee108);
          }));
          return _setBusy.apply(this, arguments);
        } // Signed links are opened straight away, so an admin only has to tap a name.
        function openDocument(_x4, _x5, _x6) {
          return _openDocument.apply(this, arguments);
        }
        function _openDocument() {
          _openDocument = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee110(anchor, submission, pathKey) {
            var _yield$__vitePreload9, _resolveCampusMediaUrl, url, _t106;
            return _regenerator().w(function (_context113) {
              while (1) switch (_context113.p = _context113.n) {
                case 0:
                  anchor.textContent = translate("Opening…");
                  _context113.p = 1;
                  _context113.n = 2;
                  return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee109() {
                    var _yield$module$import3, resolveCampusMediaUrl;
                    return _regenerator().w(function (_context112) {
                      while (1) switch (_context112.n) {
                        case 0:
                          _context112.n = 1;
                          return module.import('./media-legacy-CsLexFXB.js');
                        case 1:
                          _yield$module$import3 = _context112.v;
                          resolveCampusMediaUrl = _yield$module$import3.resolveCampusMediaUrl;
                          return _context112.a(2, {
                            resolveCampusMediaUrl
                          });
                      }
                    }, _callee109);
                  })), false              ? __VITE_PRELOAD__ : void 0);
                case 2:
                  _yield$__vitePreload9 = _context113.v;
                  _resolveCampusMediaUrl = _yield$__vitePreload9.resolveCampusMediaUrl;
                  _context113.n = 3;
                  return _resolveCampusMediaUrl(supabase, submission[pathKey]);
                case 3:
                  url = _context113.v;
                  window.open(url, "_blank", "noopener,noreferrer");
                  anchor.textContent = translate("View photo");
                  _context113.n = 5;
                  break;
                case 4:
                  _context113.p = 4;
                  _t106 = _context113.v;
                  console.error("Could not open a staff document:", _t106);
                  anchor.textContent = translate("Could not open");
                case 5:
                  return _context113.a(2);
              }
            }, _callee110, null, [[1, 4]]);
          }));
          return _openDocument.apply(this, arguments);
        }
        function buildSubmissionRow(submission, member) {
          var row = document.createElement("div");
          row.className = "admin-staff-row";
          var who = document.createElement("p");
          who.className = "admin-staff-who";
          who.textContent = [`@${(member === null || member === void 0 ? void 0 : member.username) || "?"}`, (member === null || member === void 0 ? void 0 : member.full_name) || translate("(no name)"), (member === null || member === void 0 ? void 0 : member.university) || ""].filter(Boolean).join(" · ");
          row.appendChild(who);
          var sent = when(submission.created_at);
          if (sent) {
            var date = document.createElement("p");
            date.className = "admin-staff-when";
            date.textContent = `${translate("Sent")}: ${sent}`;
            row.appendChild(date);
          }
          var docs = document.createElement("div");
          docs.className = "admin-staff-docs";
          var _iterator = _createForOfIteratorHelper(DOCS),
            _step;
          try {
            var _loop2 = function _loop2() {
              var doc = _step.value;
              var line = document.createElement("div");
              line.className = "admin-staff-doc";
              var name = document.createElement("span");
              name.textContent = `${translate(doc.file)}: `;
              var value = document.createElement("code");
              value.textContent = submission[doc.number] || "-";
              var view = button("View photo", "", event => {
                var anchor = event.currentTarget;
                void openDocument(anchor, submission, doc.path);
              });
              line.append(name, value, view);
              docs.appendChild(line);
            };
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              _loop2();
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          row.appendChild(docs);
          var noteInput = document.createElement("input");
          noteInput.className = "admin-staff-note";
          noteInput.type = "text";
          noteInput.maxLength = 300;
          noteInput.placeholder = translate("Reason shown to the lecturer if you reject (optional)");
          row.appendChild(noteInput);
          var actions = document.createElement("div");
          actions.className = "admin-staff-actions";
          actions.append(button("Approve", "admin-staff-yes", () => void decide(row, submission, true, noteInput.value)), button("Reject", "admin-staff-no", () => void decide(row, submission, false, noteInput.value)));
          row.appendChild(actions);
          return row;
        }
        function decide(_x7, _x8, _x9, _x0) {
          return _decide.apply(this, arguments);
        }
        function _decide() {
          _decide = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee111(row, submission, approve, noteText) {
            var _yield$supabase$rpc4, error, _t107;
            return _regenerator().w(function (_context114) {
              while (1) switch (_context114.p = _context114.n) {
                case 0:
                  _context114.n = 1;
                  return setBusy(row, true);
                case 1:
                  _context114.p = 1;
                  _context114.n = 2;
                  return supabase.rpc("review_lecturer_submission", {
                    p_submission_id: submission.id,
                    p_approve: approve,
                    p_note: String(noteText || "").trim().slice(0, 300)
                  });
                case 2:
                  _yield$supabase$rpc4 = _context114.v;
                  error = _yield$supabase$rpc4.error;
                  if (!error) {
                    _context114.n = 3;
                    break;
                  }
                  throw error;
                case 3:
                  _context114.n = 4;
                  return loadStaffReviews();
                case 4:
                  _context114.n = 6;
                  break;
                case 5:
                  _context114.p = 5;
                  _t107 = _context114.v;
                  console.error("Staff review failed:", _t107);
                  reportStatus(_t107);
                  _context114.n = 6;
                  return setBusy(row, false);
                case 6:
                  return _context114.a(2);
              }
            }, _callee111, null, [[1, 5]]);
          }));
          return _decide.apply(this, arguments);
        }
        function reportStatus(error) {
          var status = document.getElementById("adminStatus");
          if (!status) return;
          status.className = "status error";
          status.textContent = (error === null || error === void 0 ? void 0 : error.code) === "42501" ? translate("Only an app admin can do that.") : (error === null || error === void 0 ? void 0 : error.message) || translate("That action did not work. Try again.");
        }

        /* The school's half of a lecturer's private zone: he picks his own programme,
           but an admin can correct the university he named and the programme he fixed.
           Both answers come from the school's own catalogue, so a programme nobody
           published cannot be handed out. */
        var programmeChoices = null;
        function loadProgrammeChoices() {
          return _loadProgrammeChoices.apply(this, arguments);
        }
        function _loadProgrammeChoices() {
          _loadProgrammeChoices = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee112() {
            var _yield$supabase$from$, data, error;
            return _regenerator().w(function (_context115) {
              while (1) switch (_context115.n) {
                case 0:
                  if (!programmeChoices) {
                    _context115.n = 1;
                    break;
                  }
                  return _context115.a(2, programmeChoices);
                case 1:
                  _context115.n = 2;
                  return supabase.from("programmes").select("id, school, name").order("school", {
                    ascending: true
                  }).order("name", {
                    ascending: true
                  }).limit(400);
                case 2:
                  _yield$supabase$from$ = _context115.v;
                  data = _yield$supabase$from$.data;
                  error = _yield$supabase$from$.error;
                  if (!(error || !(data !== null && data !== void 0 && data.length))) {
                    _context115.n = 3;
                    break;
                  }
                  return _context115.a(2, null);
                case 3:
                  programmeChoices = data;
                  return _context115.a(2, programmeChoices);
              }
            }, _callee112);
          }));
          return _loadProgrammeChoices.apply(this, arguments);
        }
        function applyIdentityFix(_x1, _x10, _x11, _x12) {
          return _applyIdentityFix.apply(this, arguments);
        }
        function _applyIdentityFix() {
          _applyIdentityFix = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee113(member, schoolField, programmeField, save) {
            var original, university, _yield$supabase$rpc5, error, programmeId, _yield$supabase$rpc6, _error1, _t108;
            return _regenerator().w(function (_context116) {
              while (1) switch (_context116.p = _context116.n) {
                case 0:
                  original = save.textContent;
                  save.disabled = true;
                  save.textContent = translate("Saving...");
                  _context116.p = 1;
                  university = schoolField.value.trim().slice(0, 100);
                  if (!(university && university !== (member.university || ""))) {
                    _context116.n = 3;
                    break;
                  }
                  _context116.n = 2;
                  return supabase.rpc("set_member_university", {
                    p_user: member.id,
                    p_university: university
                  });
                case 2:
                  _yield$supabase$rpc5 = _context116.v;
                  error = _yield$supabase$rpc5.error;
                  if (!error) {
                    _context116.n = 3;
                    break;
                  }
                  throw error;
                case 3:
                  programmeId = programmeField.value || null;
                  if (!((member.programme_id || null) !== programmeId)) {
                    _context116.n = 5;
                    break;
                  }
                  _context116.n = 4;
                  return supabase.rpc("set_member_programme", {
                    p_user: member.id,
                    p_programme_id: programmeId
                  });
                case 4:
                  _yield$supabase$rpc6 = _context116.v;
                  _error1 = _yield$supabase$rpc6.error;
                  if (!_error1) {
                    _context116.n = 5;
                    break;
                  }
                  throw _error1;
                case 5:
                  _context116.n = 6;
                  return loadStaffReviews();
                case 6:
                  _context116.n = 8;
                  break;
                case 7:
                  _context116.p = 7;
                  _t108 = _context116.v;
                  console.error("Could not correct a member's school or programme:", _t108);
                  reportStatus(_t108);
                  save.disabled = false;
                  save.textContent = original;
                case 8:
                  return _context116.a(2);
              }
            }, _callee113, null, [[1, 7]]);
          }));
          return _applyIdentityFix.apply(this, arguments);
        }
        function buildIdentityFix(member) {
          if (!programmeChoices) return null;
          var wrap = document.createElement("div");
          wrap.className = "admin-staff-fix";
          var schoolField = document.createElement("input");
          schoolField.type = "text";
          schoolField.maxLength = 100;
          schoolField.value = member.university || "";
          schoolField.placeholder = translate("University");
          schoolField.setAttribute("aria-label", translate("University"));
          var programmeField = document.createElement("select");
          programmeField.setAttribute("aria-label", translate("My programme"));
          var blank = document.createElement("option");
          blank.value = "";
          blank.textContent = translate("No programme");
          programmeField.append(blank);
          var schools = new Map();
          var _iterator2 = _createForOfIteratorHelper(programmeChoices),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var programme = _step2.value;
              if (!schools.has(programme.school)) schools.set(programme.school, []);
              schools.get(programme.school).push(programme);
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          var _iterator3 = _createForOfIteratorHelper(schools),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var _step3$value = _slicedToArray(_step3.value, 2),
                school = _step3$value[0],
                list = _step3$value[1];
              var group = document.createElement("optgroup");
              group.label = school;
              var _iterator4 = _createForOfIteratorHelper(list),
                _step4;
              try {
                for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                  var _programme = _step4.value;
                  var option = document.createElement("option");
                  option.value = _programme.id;
                  option.textContent = _programme.name;
                  group.appendChild(option);
                }
              } catch (err) {
                _iterator4.e(err);
              } finally {
                _iterator4.f();
              }
              programmeField.appendChild(group);
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          if (member.programme_id) programmeField.value = member.programme_id;
          var save = button("Save school and programme", "admin-staff-yes", event => {
            void applyIdentityFix(member, schoolField, programmeField, event.currentTarget);
          });
          wrap.append(schoolField, programmeField, save);
          return wrap;
        }
        function buildLecturerRow(member) {
          var row = document.createElement("div");
          row.className = "admin-staff-row";
          var who = document.createElement("p");
          who.className = "admin-staff-who";
          who.textContent = [`@${member.username}`, member.full_name || translate("(no name)"), member.staff_id_number ? `${translate("Staff ID card")}: ${member.staff_id_number}` : translate("No staff ID card yet")].filter(Boolean).join(" · ");
          row.appendChild(who);
          var since = when(member.lecturer_since);
          if (since) {
            var date = document.createElement("p");
            date.className = "admin-staff-when";
            date.textContent = `${translate("Lecturer since")}: ${since}`;
            row.appendChild(date);
          }
          var fix = buildIdentityFix(member);
          if (fix) row.appendChild(fix);
          var actions = document.createElement("div");
          actions.className = "admin-staff-actions";
          if (member.employment_status !== "passive") {
            var armed = false;
            var archive = button("Archive as a former lecturer", "admin-staff-no", event => {
              var el = event.currentTarget;
              if (!armed) {
                armed = true;
                el.textContent = translate("Tap again to confirm");
                return;
              }
              void confirmArchive(el, member);
            });
            actions.appendChild(archive);
          }

          /* The way back. A granted lecturer never gets an escape route on his
             own screen (the gate hides it from anyone whose role already flipped),
             and raw updates to somebody else's profile row are invisible to RLS -
             they match zero rows and report success. So the flip goes through the
             role RPC the database has always guarded for admins, and it is offered
             to serving and retired members alike: retirement keeps the lecturer
             role, which is a different thing from being a student again. */
          var armedStudent = false;
          var toStudent = button("Make a Student", "admin-staff-no", event => {
            var el = event.currentTarget;
            if (!armedStudent) {
              armedStudent = true;
              el.textContent = translate("Tap again to confirm");
              return;
            }
            void confirmMakeStudent(el, member);
          });
          actions.appendChild(toStudent);
          row.appendChild(actions);
          return row;
        }
        function confirmMakeStudent(_x13, _x14) {
          return _confirmMakeStudent.apply(this, arguments);
        }
        function _confirmMakeStudent() {
          _confirmMakeStudent = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee114(buttonEl, member) {
            var row, _yield$supabase$rpc7, error, status, _t109;
            return _regenerator().w(function (_context117) {
              while (1) switch (_context117.p = _context117.n) {
                case 0:
                  row = buttonEl.closest(".admin-staff-row") || buttonEl.parentElement;
                  _context117.n = 1;
                  return setBusy(row, true);
                case 1:
                  _context117.p = 1;
                  _context117.n = 2;
                  return supabase.rpc("set_user_role", {
                    p_user_id: member.id,
                    p_role: "student"
                  });
                case 2:
                  _yield$supabase$rpc7 = _context117.v;
                  error = _yield$supabase$rpc7.error;
                  if (!error) {
                    _context117.n = 3;
                    break;
                  }
                  throw error;
                case 3:
                  status = document.getElementById("adminStatus");
                  if (status) {
                    status.className = "status";
                    status.textContent = `${translate("Role updated")}: @${member.username}`;
                  }
                  _context117.n = 4;
                  return loadStaffReviews();
                case 4:
                  _context117.n = 6;
                  break;
                case 5:
                  _context117.p = 5;
                  _t109 = _context117.v;
                  console.error("Could not return the member to the student side:", _t109);
                  reportStatus(_t109);
                  _context117.n = 6;
                  return setBusy(row, false);
                case 6:
                  return _context117.a(2);
              }
            }, _callee114, null, [[1, 5]]);
          }));
          return _confirmMakeStudent.apply(this, arguments);
        }
        function confirmArchive(_x15, _x16) {
          return _confirmArchive.apply(this, arguments);
        }
        function _confirmArchive() {
          _confirmArchive = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee115(buttonEl, member) {
            var row, _yield$supabase$rpc8, error, _t110;
            return _regenerator().w(function (_context118) {
              while (1) switch (_context118.p = _context118.n) {
                case 0:
                  row = buttonEl.closest(".admin-staff-row") || buttonEl.parentElement;
                  _context118.n = 1;
                  return setBusy(row, true);
                case 1:
                  _context118.p = 1;
                  _context118.n = 2;
                  return supabase.rpc("archive_lecturer", {
                    p_user_id: member.id
                  });
                case 2:
                  _yield$supabase$rpc8 = _context118.v;
                  error = _yield$supabase$rpc8.error;
                  if (!error) {
                    _context118.n = 3;
                    break;
                  }
                  throw error;
                case 3:
                  _context118.n = 4;
                  return loadStaffReviews();
                case 4:
                  _context118.n = 6;
                  break;
                case 5:
                  _context118.p = 5;
                  _t110 = _context118.v;
                  console.error("Could not archive a lecturer:", _t110);
                  reportStatus(_t110);
                  _context118.n = 6;
                  return setBusy(row, false);
                case 6:
                  return _context118.a(2);
              }
            }, _callee115, null, [[1, 5]]);
          }));
          return _confirmArchive.apply(this, arguments);
        }
        function loadSubmissions() {
          return _loadSubmissions.apply(this, arguments);
        }
        function _loadSubmissions() {
          _loadSubmissions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee116() {
            var list, _yield$supabase$from$2, data, error, rows, ids, _yield$supabase$from$3, people, peopleError, byId;
            return _regenerator().w(function (_context119) {
              while (1) switch (_context119.n) {
                case 0:
                  list = document.getElementById("staffSubmissionList");
                  if (list) {
                    _context119.n = 1;
                    break;
                  }
                  return _context119.a(2);
                case 1:
                  _context119.n = 2;
                  return supabase.from("lecturer_submissions").select(SUBMISSION_COLUMNS).eq("status", "pending").order("created_at", {
                    ascending: true
                  }).limit(50);
                case 2:
                  _yield$supabase$from$2 = _context119.v;
                  data = _yield$supabase$from$2.data;
                  error = _yield$supabase$from$2.error;
                  if (!error) {
                    _context119.n = 3;
                    break;
                  }
                  throw error;
                case 3:
                  rows = data || [];
                  if (rows.length) {
                    _context119.n = 4;
                    break;
                  }
                  fill(list, [note(translate("No lecturer documents are waiting."))]);
                  return _context119.a(2);
                case 4:
                  ids = [...new Set(rows.map(row => row.user_id))];
                  _context119.n = 5;
                  return supabase.from("profiles").select(`id, ${PROFILE_COLUMNS}`).in("id", ids);
                case 5:
                  _yield$supabase$from$3 = _context119.v;
                  people = _yield$supabase$from$3.data;
                  peopleError = _yield$supabase$from$3.error;
                  if (!peopleError) {
                    _context119.n = 6;
                    break;
                  }
                  throw peopleError;
                case 6:
                  byId = new Map((people || []).map(person => [person.id, person]));
                  fill(list, rows.map(submission => buildSubmissionRow(submission, byId.get(submission.user_id))));
                case 7:
                  return _context119.a(2);
              }
            }, _callee116);
          }));
          return _loadSubmissions.apply(this, arguments);
        }
        function loadLecturers() {
          return _loadLecturers.apply(this, arguments);
        }
        function _loadLecturers() {
          _loadLecturers = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee117() {
            var active, passive, _yield$supabase$from$4, data, error, lecturers, serving, former;
            return _regenerator().w(function (_context120) {
              while (1) switch (_context120.n) {
                case 0:
                  active = document.getElementById("staffActiveList");
                  passive = document.getElementById("staffPassiveList");
                  if (!(!active && !passive)) {
                    _context120.n = 1;
                    break;
                  }
                  return _context120.a(2);
                case 1:
                  _context120.n = 2;
                  return loadProgrammeChoices();
                case 2:
                  _context120.n = 3;
                  return supabase.from("profiles").select(`id, ${PROFILE_COLUMNS}`).eq("role", "lecturer").order("employment_status", {
                    ascending: true
                  }).order("lecturer_since", {
                    ascending: false
                  }).limit(100);
                case 3:
                  _yield$supabase$from$4 = _context120.v;
                  data = _yield$supabase$from$4.data;
                  error = _yield$supabase$from$4.error;
                  if (!error) {
                    _context120.n = 4;
                    break;
                  }
                  throw error;
                case 4:
                  lecturers = data || [];
                  serving = lecturers.filter(member => member.employment_status !== "passive");
                  former = lecturers.filter(member => member.employment_status === "passive");
                  fill(active, serving.length ? serving.map(buildLecturerRow) : [note(translate("No lecturer is on the staff list yet."))]);
                  fill(passive, former.length ? former.map(buildLecturerRow) : [note(translate("No lecturer has left the university."))]);
                case 5:
                  return _context120.a(2);
              }
            }, _callee117);
          }));
          return _loadLecturers.apply(this, arguments);
        }
        function loadStaffReviews() {
          return _loadStaffReviews.apply(this, arguments);
        }
        function _loadStaffReviews() {
          _loadStaffReviews = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee118() {
            var list, _t111;
            return _regenerator().w(function (_context121) {
              while (1) switch (_context121.p = _context121.n) {
                case 0:
                  list = document.getElementById("staffSubmissionList");
                  if (list) {
                    _context121.n = 1;
                    break;
                  }
                  return _context121.a(2);
                case 1:
                  injectStyles$1();
                  _context121.p = 2;
                  _context121.n = 3;
                  return Promise.all([loadSubmissions(), loadLecturers()]);
                case 3:
                  _context121.n = 6;
                  break;
                case 4:
                  _context121.p = 4;
                  _t111 = _context121.v;
                  console.error("Could not load staff records:", _t111);
                  if (isMissingSchemaObject(_t111)) {
                    _context121.n = 5;
                    break;
                  }
                  fill(list, [note((_t111 === null || _t111 === void 0 ? void 0 : _t111.message) || translate("That action did not work. Try again."))]);
                  return _context121.a(2);
                case 5:
                  // His Supabase can still be on the old schema; say so and hand over
                  // the one button that fixes it instead of showing an empty queue.
                  fill(list, [note(translate("Run the setup in Supabase before staff records can be reviewed."))]);
                  showSetupCard({
                    target: list,
                    reason: translate("The staff records need one database update before a lecturer can be verified."),
                    position: "before"
                  });
                case 6:
                  return _context121.a(2);
              }
            }, _callee118, null, [[2, 4]]);
          }));
          return _loadStaffReviews.apply(this, arguments);
        }
        var TITLES = [["dean", "Dean"], ["school_dean", "School / faculty dean"], ["provost", "Provost"], ["vice_chancellor", "Vice chancellor"], ["finance_manager", "Finance manager"], ["housing_officer", "Hostel / housing officer"]];
        var labelFor = key => {
          var _TITLES$find;
          return translate(((_TITLES$find = TITLES.find(([value]) => value === key)) === null || _TITLES$find === void 0 ? void 0 : _TITLES$find[1]) || key);
        };
        var make = (tag, text, className = "") => {
          var element = document.createElement(tag);
          if (text) element.textContent = text;
          if (className) element.className = className;
          return element;
        };
        function addStyles() {
          if (document.getElementById("staff-designation-style")) return;
          var style = document.createElement("style");
          style.id = "staff-designation-style";
          style.textContent = `.staff-designation-card{margin:14px 0;padding:14px;border:1px solid var(--border);border-radius:14px;background:var(--surface, var(--panel,#fff))}.staff-designation-card h3{margin:0 0 7px}.staff-designation-card p{font-size:13px;line-height:1.45;color:var(--muted);margin:6px 0}.staff-designation-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:7px;margin:12px 0}.staff-designation-options label{display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--border);border-radius:10px}.staff-designation-context{display:grid;grid-template-columns:1fr 1fr;gap:8px}.staff-designation-context input{min-width:0}.staff-designation-row{padding:11px 0;border-bottom:1px solid var(--border)}.staff-designation-row:last-child{border:0}.staff-title-badge{display:inline-flex;margin:3px 4px 0 0;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--primary,#5d4bd0) 18%,transparent);font-size:.78em;font-weight:700}`;
          document.head.appendChild(style);
        }
        function addBadgeLabels() {
          var module = document.querySelector("#staff-designation-panel");
          if (!module) return;
          var current = make("p", "", "staff-designation-current");
          module.appendChild(current);
          return current;
        }
        function loadOwnState() {
          return _loadOwnState.apply(this, arguments);
        }
        function _loadOwnState() {
          _loadOwnState = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee119() {
            var _yield$supabase$auth$3, auth, result;
            return _regenerator().w(function (_context122) {
              while (1) switch (_context122.n) {
                case 0:
                  _context122.n = 1;
                  return supabase.auth.getUser();
                case 1:
                  _yield$supabase$auth$3 = _context122.v;
                  auth = _yield$supabase$auth$3.data;
                  if (auth !== null && auth !== void 0 && auth.user) {
                    _context122.n = 2;
                    break;
                  }
                  return _context122.a(2, null);
                case 2:
                  _context122.n = 3;
                  return supabase.from("profiles").select("id, role, verification_status, employment_status, staff_id_number, university, staff_titles").eq("id", auth.user.id).maybeSingle();
                case 3:
                  result = _context122.v;
                  if (!(result.error && /staff_titles|schema cache|column/i.test(result.error.message || ""))) {
                    _context122.n = 5;
                    break;
                  }
                  _context122.n = 4;
                  return supabase.from("profiles").select("id, role, verification_status, employment_status, staff_id_number, university").eq("id", auth.user.id).maybeSingle();
                case 4:
                  result = _context122.v;
                case 5:
                  if (!result.error) {
                    _context122.n = 6;
                    break;
                  }
                  throw result.error;
                case 6:
                  return _context122.a(2, result.data);
              }
            }, _callee119);
          }));
          return _loadOwnState.apply(this, arguments);
        }
        function renderOwnRequestForm(_x17) {
          return _renderOwnRequestForm.apply(this, arguments);
        }
        function _renderOwnRequestForm() {
          _renderOwnRequestForm = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee121(profile) {
            var _document$getElementB3;
            var host, panel, currentRoles, titles, verified, isAdmin, _yield$supabase$from$5, pending, error, options, _iterator39, _step39, _step39$value, value, label, input, option, context, faculty, department, status, submit, _t112;
            return _regenerator().w(function (_context124) {
              while (1) switch (_context124.p = _context124.n) {
                case 0:
                  host = document.getElementById("roleRequestFields");
                  if (host) {
                    _context124.n = 1;
                    break;
                  }
                  return _context124.a(2);
                case 1:
                  (_document$getElementB3 = document.getElementById("staff-designation-panel")) === null || _document$getElementB3 === void 0 || _document$getElementB3.remove();
                  panel = make("section", "", "staff-designation-card");
                  panel.id = "staff-designation-panel";
                  panel.appendChild(make("h3", translate("Official university roles")));
                  currentRoles = addBadgeLabels();
                  if (currentRoles) {
                    currentRoles.replaceChildren(make("strong", translate("Approved designations: ")));
                    titles = profile.staff_titles || [];
                    currentRoles.append(titles.length ? titles.map(labelFor).join(" · ") : translate("None yet"));
                  }
                  verified = ["lecturer", "chaplain", "security"].includes(profile.role) && profile.verification_status === "approved" && profile.employment_status !== "passive" && Boolean(profile.staff_id_number) && Boolean(profile.university);
                  isAdmin = profile.role === "admin";
                  if (!(!verified || isAdmin)) {
                    _context124.n = 2;
                    break;
                  }
                  panel.appendChild(make("p", translate("Official titles are available after your staff ID and university role have been verified by an app admin.")));
                  host.appendChild(panel);
                  return _context124.a(2);
                case 2:
                  _context124.n = 3;
                  return supabase.from("staff_designation_requests").select("id, titles, faculty, department, status, review_note").eq("user_id", profile.id).eq("status", "pending").maybeSingle();
                case 3:
                  _yield$supabase$from$5 = _context124.v;
                  pending = _yield$supabase$from$5.data;
                  error = _yield$supabase$from$5.error;
                  if (!(error && !/staff_designation_requests|schema cache/i.test(error.message || ""))) {
                    _context124.n = 4;
                    break;
                  }
                  panel.appendChild(make("p", error.message));
                  host.appendChild(panel);
                  return _context124.a(2);
                case 4:
                  if (!pending) {
                    _context124.n = 5;
                    break;
                  }
                  panel.appendChild(make("p", `${translate("Your designation request is waiting for an app admin:")} ${(pending.titles || []).map(labelFor).join(", ")}`));
                  host.appendChild(panel);
                  return _context124.a(2);
                case 5:
                  panel.appendChild(make("p", translate("Choose each official role that matches your verified university staff position. An app admin checks the request before any title appears to students.")));
                  options = make("div", "", "staff-designation-options");
                  _iterator39 = _createForOfIteratorHelper(TITLES);
                  _context124.p = 6;
                  _iterator39.s();
                case 7:
                  if ((_step39 = _iterator39.n()).done) {
                    _context124.n = 10;
                    break;
                  }
                  _step39$value = _slicedToArray(_step39.value, 2), value = _step39$value[0], label = _step39$value[1];
                  if (!(profile.staff_titles || []).includes(value)) {
                    _context124.n = 8;
                    break;
                  }
                  return _context124.a(3, 9);
                case 8:
                  input = document.createElement("input");
                  input.type = "checkbox";
                  input.value = value;
                  input.name = "staff-designation-title";
                  option = make("label");
                  option.append(input, make("span", translate(label)));
                  options.appendChild(option);
                case 9:
                  _context124.n = 7;
                  break;
                case 10:
                  _context124.n = 12;
                  break;
                case 11:
                  _context124.p = 11;
                  _t112 = _context124.v;
                  _iterator39.e(_t112);
                case 12:
                  _context124.p = 12;
                  _iterator39.f();
                  return _context124.f(12);
                case 13:
                  panel.appendChild(options);
                  context = make("div", "", "staff-designation-context");
                  faculty = document.createElement("input");
                  faculty.maxLength = 120;
                  faculty.placeholder = translate("School or faculty (if relevant)");
                  faculty.setAttribute("aria-label", faculty.placeholder);
                  department = document.createElement("input");
                  department.maxLength = 120;
                  department.placeholder = translate("Department (if relevant)");
                  department.setAttribute("aria-label", department.placeholder);
                  context.append(faculty, department);
                  panel.appendChild(context);
                  status = make("p", "", "staff-designation-status");
                  status.setAttribute("role", "status");
                  submit = make("button", translate("Request selected roles"));
                  submit.type = "button";
                  submit.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee120() {
                    var titles, _yield$supabase$from$6, sendError;
                    return _regenerator().w(function (_context123) {
                      while (1) switch (_context123.n) {
                        case 0:
                          titles = [...options.querySelectorAll("input:checked")].map(input => input.value);
                          if (titles.length) {
                            _context123.n = 1;
                            break;
                          }
                          status.textContent = translate("Select at least one role.");
                          return _context123.a(2);
                        case 1:
                          submit.disabled = true;
                          status.textContent = translate("Sending your request…");
                          _context123.n = 2;
                          return supabase.from("staff_designation_requests").insert({
                            user_id: profile.id,
                            school: profile.university,
                            staff_id_number: profile.staff_id_number,
                            titles,
                            faculty: faculty.value.trim(),
                            department: department.value.trim()
                          });
                        case 2:
                          _yield$supabase$from$6 = _context123.v;
                          sendError = _yield$supabase$from$6.error;
                          if (!sendError) {
                            _context123.n = 3;
                            break;
                          }
                          status.textContent = translate(sendError.message || "Could not send this request.");
                          submit.disabled = false;
                          return _context123.a(2);
                        case 3:
                          _context123.n = 4;
                          return renderOwnRequestForm(profile);
                        case 4:
                          return _context123.a(2);
                      }
                    }, _callee120);
                  })));
                  panel.append(status, submit);
                  host.appendChild(panel);
                case 14:
                  return _context124.a(2);
              }
            }, _callee121, null, [[6, 11, 12, 13]]);
          }));
          return _renderOwnRequestForm.apply(this, arguments);
        }
        function renderAdminQueue() {
          return _renderAdminQueue.apply(this, arguments);
        }
        function _renderAdminQueue() {
          _renderAdminQueue = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee123() {
            var panel, _yield$supabase$auth$4, userData, _yield$supabase$from$7, admin, _yield$supabase$from$8, requests, error, _yield$supabase$from$9, profiles, byId, _iterator40, _step40, _loop1, _t113;
            return _regenerator().w(function (_context128) {
              while (1) switch (_context128.p = _context128.n) {
                case 0:
                  panel = document.getElementById("staffDesignationRequests");
                  if (panel) {
                    _context128.n = 1;
                    break;
                  }
                  return _context128.a(2);
                case 1:
                  _context128.n = 2;
                  return supabase.auth.getUser();
                case 2:
                  _yield$supabase$auth$4 = _context128.v;
                  userData = _yield$supabase$auth$4.data;
                  if (userData !== null && userData !== void 0 && userData.user) {
                    _context128.n = 3;
                    break;
                  }
                  return _context128.a(2);
                case 3:
                  _context128.n = 4;
                  return supabase.from("profiles").select("role").eq("id", userData.user.id).maybeSingle();
                case 4:
                  _yield$supabase$from$7 = _context128.v;
                  admin = _yield$supabase$from$7.data;
                  if (!((admin === null || admin === void 0 ? void 0 : admin.role) !== "admin")) {
                    _context128.n = 5;
                    break;
                  }
                  return _context128.a(2);
                case 5:
                  panel.hidden = false;
                  _context128.n = 6;
                  return supabase.from("staff_designation_requests").select("id, user_id, school, titles, faculty, department, staff_id_number, created_at").eq("status", "pending").order("created_at", {
                    ascending: true
                  }).limit(50);
                case 6:
                  _yield$supabase$from$8 = _context128.v;
                  requests = _yield$supabase$from$8.data;
                  error = _yield$supabase$from$8.error;
                  panel.replaceChildren();
                  if (!error) {
                    _context128.n = 7;
                    break;
                  }
                  panel.appendChild(make("p", translate(error.message || "Could not load role requests.")));
                  if (/staff_designation_requests|schema cache/i.test(error.message || "")) {
                    showSetupCard({
                      target: panel,
                      reason: translate("University designations need the staff roles database update before requests can be reviewed.")
                    });
                  }
                  return _context128.a(2);
                case 7:
                  if (requests !== null && requests !== void 0 && requests.length) {
                    _context128.n = 8;
                    break;
                  }
                  panel.appendChild(make("p", translate("No staff designation requests are waiting.")));
                  return _context128.a(2);
                case 8:
                  _context128.n = 9;
                  return supabase.from("profiles").select("id, username, full_name, role, university").in("id", [...new Set(requests.map(row => row.user_id))]);
                case 9:
                  _yield$supabase$from$9 = _context128.v;
                  profiles = _yield$supabase$from$9.data;
                  byId = new Map((profiles || []).map(item => [item.id, item]));
                  _iterator40 = _createForOfIteratorHelper(requests);
                  _context128.p = 10;
                  _loop1 = /*#__PURE__*/_regenerator().m(function _loop1() {
                    var request, person, row, who, note, _loop10, _i11, _arr7;
                    return _regenerator().w(function (_context127) {
                      while (1) switch (_context127.n) {
                        case 0:
                          request = _step40.value;
                          person = byId.get(request.user_id) || {};
                          row = make("div", "", "staff-designation-row");
                          who = [person.username ? `@${person.username}` : "Staff member", person.full_name, request.school, (request.titles || []).map(labelFor).join(", "), request.faculty, request.department, `${translate("Staff ID")}: ${request.staff_id_number}`].filter(Boolean).join(" · ");
                          row.appendChild(make("p", who));
                          note = document.createElement("input");
                          note.maxLength = 400;
                          note.placeholder = translate("Review note (optional)");
                          row.appendChild(note);
                          _loop10 = /*#__PURE__*/_regenerator().m(function _loop10() {
                            var approve, button;
                            return _regenerator().w(function (_context126) {
                              while (1) switch (_context126.n) {
                                case 0:
                                  approve = _arr7[_i11];
                                  button = make("button", translate(approve ? "Approve roles" : "Reject"));
                                  button.type = "button";
                                  button.disabled = false;
                                  button.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee122() {
                                    var _yield$supabase$rpc9, reviewError;
                                    return _regenerator().w(function (_context125) {
                                      while (1) switch (_context125.n) {
                                        case 0:
                                          button.disabled = true;
                                          _context125.n = 1;
                                          return supabase.rpc("review_staff_designation_request", {
                                            p_request_id: request.id,
                                            p_approve: approve,
                                            p_note: note.value.trim()
                                          });
                                        case 1:
                                          _yield$supabase$rpc9 = _context125.v;
                                          reviewError = _yield$supabase$rpc9.error;
                                          if (!reviewError) {
                                            _context125.n = 2;
                                            break;
                                          }
                                          row.appendChild(make("p", reviewError.message));
                                          button.disabled = false;
                                          return _context125.a(2);
                                        case 2:
                                          _context125.n = 3;
                                          return renderAdminQueue();
                                        case 3:
                                          return _context125.a(2);
                                      }
                                    }, _callee122);
                                  })));
                                  row.appendChild(button);
                                case 1:
                                  return _context126.a(2);
                              }
                            }, _loop10);
                          });
                          _i11 = 0, _arr7 = [true, false];
                        case 1:
                          if (!(_i11 < _arr7.length)) {
                            _context127.n = 3;
                            break;
                          }
                          return _context127.d(_regeneratorValues(_loop10()), 2);
                        case 2:
                          _i11++;
                          _context127.n = 1;
                          break;
                        case 3:
                          panel.appendChild(row);
                        case 4:
                          return _context127.a(2);
                      }
                    }, _loop1);
                  });
                  _iterator40.s();
                case 11:
                  if ((_step40 = _iterator40.n()).done) {
                    _context128.n = 13;
                    break;
                  }
                  return _context128.d(_regeneratorValues(_loop1()), 12);
                case 12:
                  _context128.n = 11;
                  break;
                case 13:
                  _context128.n = 15;
                  break;
                case 14:
                  _context128.p = 14;
                  _t113 = _context128.v;
                  _iterator40.e(_t113);
                case 15:
                  _context128.p = 15;
                  _iterator40.f();
                  return _context128.f(15);
                case 16:
                  return _context128.a(2);
              }
            }, _callee123, null, [[10, 14, 15, 16]]);
          }));
          return _renderAdminQueue.apply(this, arguments);
        }
        function initialize() {
          return _initialize.apply(this, arguments);
        }
        function _initialize() {
          _initialize = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee124() {
            var profile, _t114;
            return _regenerator().w(function (_context129) {
              while (1) switch (_context129.p = _context129.n) {
                case 0:
                  addStyles();
                  _context129.p = 1;
                  _context129.n = 2;
                  return loadOwnState();
                case 2:
                  profile = _context129.v;
                  if (!profile) {
                    _context129.n = 3;
                    break;
                  }
                  _context129.n = 3;
                  return renderOwnRequestForm(profile);
                case 3:
                  _context129.n = 4;
                  return renderAdminQueue();
                case 4:
                  _context129.n = 6;
                  break;
                case 5:
                  _context129.p = 5;
                  _t114 = _context129.v;
                  console.warn("University role request panel is unavailable until its database update is applied:", _t114);
                case 6:
                  return _context129.a(2);
              }
            }, _callee124, null, [[1, 5]]);
          }));
          return _initialize.apply(this, arguments);
        }
        window.addEventListener("DOMContentLoaded", () => void initialize());
        supabase.auth.onAuthStateChange(() => window.setTimeout(() => void initialize(), 0));

        /* A campus is a zone of its own: a student at one university should not have
           the whole world's posts pushed at them before they have said hello. A company
           is a second zone on top of that - the people you work with come before the
           people you study with. The columns that carry either may not exist on every
           database yet, and a member who has never named a school or an employer must
           not vanish because of it, so every path here answers "show everything"
           rather than hiding people. */

        var SCOPE_KEY = "campus-connect:campus-scope";
        var ROSTER_TTL_MS = 90 * 1000;
        var roster = null;
        var rosterLoadedAt = 0;
        var companyRoster = null;
        var companyRosterLoadedAt = 0;
        function normalizeCampus(value) {
          return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
        }

        /* A company is normalised exactly like a university: one space between
           words, no trailing space, no case. */
        var normalizeCompany = normalizeCampus;
        function campusScope() {
          try {
            return localStorage.getItem(SCOPE_KEY) === "all" ? "all" : "campus";
          } catch (_unused) {
            return "campus";
          }
        }
        function setCampusScope(scope) {
          try {
            localStorage.setItem(SCOPE_KEY, scope === "all" ? "all" : "campus");
          } catch (_unused2) {
            // Private mode can refuse storage; the choice simply resets next launch.
          }
        }
        function clearCampusRoster() {
          roster = null;
          rosterLoadedAt = 0;
        }
        function clearCompanyRoster() {
          companyRoster = null;
          companyRosterLoadedAt = 0;
        }
        function fetchRoster(_x18, _x19, _x20) {
          return _fetchRoster.apply(this, arguments);
        }
        function _fetchRoster() {
          _fetchRoster = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee125(supabase, column, label) {
            var _yield$supabase$from$0, data, error;
            return _regenerator().w(function (_context130) {
              while (1) switch (_context130.n) {
                case 0:
                  _context130.n = 1;
                  return supabase.from("profiles").select(`id, ${column}`);
                case 1:
                  _yield$supabase$from$0 = _context130.v;
                  data = _yield$supabase$from$0.data;
                  error = _yield$supabase$from$0.error;
                  if (!error) {
                    _context130.n = 2;
                    break;
                  }
                  // No column, or no permission to read it: there is no zone to apply
                  // and the app must behave exactly as it did before this existed.
                  console.warn(`${label} roster unavailable, so every member stays visible:`, error);
                  return _context130.a(2, null);
                case 2:
                  return _context130.a(2, new Map((data || []).map(profile => [profile.id, normalizeCampus(profile[column])])));
              }
            }, _callee125);
          }));
          return _fetchRoster.apply(this, arguments);
        }
        function loadCampusRoster(_x21) {
          return _loadCampusRoster.apply(this, arguments);
        }
        function _loadCampusRoster() {
          _loadCampusRoster = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee126(supabase) {
            return _regenerator().w(function (_context131) {
              while (1) switch (_context131.n) {
                case 0:
                  if (!(roster && Date.now() - rosterLoadedAt < ROSTER_TTL_MS)) {
                    _context131.n = 1;
                    break;
                  }
                  return _context131.a(2, roster);
                case 1:
                  _context131.n = 2;
                  return fetchRoster(supabase, "university", "Campus");
                case 2:
                  roster = _context131.v;
                  rosterLoadedAt = Date.now();
                  return _context131.a(2, roster);
              }
            }, _callee126);
          }));
          return _loadCampusRoster.apply(this, arguments);
        }
        function loadCompanyRoster(_x22) {
          return _loadCompanyRoster.apply(this, arguments);
        }
        function _loadCompanyRoster() {
          _loadCompanyRoster = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee127(supabase) {
            return _regenerator().w(function (_context132) {
              while (1) switch (_context132.n) {
                case 0:
                  if (!(companyRoster && Date.now() - companyRosterLoadedAt < ROSTER_TTL_MS)) {
                    _context132.n = 1;
                    break;
                  }
                  return _context132.a(2, companyRoster);
                case 1:
                  _context132.n = 2;
                  return fetchRoster(supabase, "company", "Company");
                case 2:
                  companyRoster = _context132.v;
                  companyRosterLoadedAt = Date.now();
                  return _context132.a(2, companyRoster);
              }
            }, _callee127);
          }));
          return _loadCompanyRoster.apply(this, arguments);
        }
        function partition(rows, memberRoster, mine, key) {
          var own = [];
          var other = [];
          var _iterator5 = _createForOfIteratorHelper(rows),
            _step5;
          try {
            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
              var row = _step5.value;
              var theirs = normalizeCampus(memberRoster.get(row[key]));
              (!theirs || theirs === mine ? own : other).push(row);
            }
          } catch (err) {
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
          return {
            own,
            other
          };
        }

        /* The zone leads with the member's own campus instead of walling the rest off:
           a student who named a university still wants to read what other schools
           publish, so the others move underneath a heading rather than vanishing.
           A blank university is a missing answer, not a different campus, so those
           members sit in the reader's own group until they say where they study. */
        function partitionByCampus(rows, memberRoster, myCampus, key = "user_id") {
          if (!memberRoster || !myCampus) return {
            own: rows,
            other: []
          };
          return partition(rows, memberRoster, normalizeCampus(myCampus), key);
        }

        /* The same rule one level up: people from the member's own company lead, and a
           member who has never named an employer is not filed under somebody else's. */
        function partitionByCompany(rows, memberRoster, myCompany, key = "user_id") {
          if (!memberRoster || !myCompany) return {
            own: rows,
            other: []
          };
          return partition(rows, memberRoster, normalizeCampus(myCompany), key);
        }

        /* A student account without a registration number cannot be matched to a
           class list, a found ID card, or an admin's check, so the app stops at this
           sheet until the number is given. Nothing here can be dismissed - logging
           out is the only way out - and the caller decides where the number is kept. */

        var mounted = null;
        var STYLE_RULES = `
.registration-gate{
  position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:18px;
  background:color-mix(in srgb, #000 62%, transparent);
}
.registration-gate-card{
  width:min(420px,100%);padding:18px 16px 16px;border-radius:16px;
  background:var(--surface);border:1px solid var(--border);color:var(--text);
  box-shadow:0 18px 46px rgb(0 0 0 / 32%);
}
.registration-gate-card h2{margin:0 0 6px;font-size:18px;font-weight:800}
.registration-gate-card p{margin:0 0 12px;font-size:13.5px;line-height:1.5;color:var(--muted)}
.registration-gate-card label{display:block;margin:0 0 6px;font-size:12.5px;font-weight:700;color:var(--text)}
.registration-gate-card input{
  width:100%;box-sizing:border-box;margin:0 0 12px;padding:11px 12px;font-size:16px;
  border:1px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text);
}
.registration-gate-actions{display:flex;flex-wrap:wrap;gap:8px}
.registration-gate-actions button{flex:1 1 auto;min-width:126px;padding:11px 12px;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer}
.registration-gate-save{border:none;background:var(--blue);color:#fff}
.registration-gate-leave{border:1px solid var(--border);background:transparent;color:var(--muted)}
.registration-gate-error{margin:10px 0 0;font-size:12.5px;line-height:1.45;color:#c0392b;overflow-wrap:anywhere}
body.dark .registration-gate-error{color:#ff8a80}
`;
        function injectStyles() {
          if (document.getElementById("registration-gate-styles")) return;
          var style = document.createElement("style");
          style.id = "registration-gate-styles";
          style.textContent = STYLE_RULES;
          document.head.appendChild(style);
        }
        function closeRegistrationGate() {
          mounted === null || mounted === void 0 || mounted.remove();
          mounted = null;
        }
        function showRegistrationGate({
          staff = false,
          university = false,
          askNumber = true,
          onSubmit,
          onLeave
        }) {
          if (mounted) return mounted;
          injectStyles();
          var heading = !askNumber ? translate("Your university is needed") : staff ? translate("Your staff ID is needed") : translate("Your registration number is needed");
          var fieldLabel = staff ? translate("Your staff ID card number") : translate("Your registration number");
          var introText = !askNumber ? "Campus Connect keeps the notices, the classes and the people of one school together. Name your university or college and the app opens." : staff ? "Campus Connect is for students and staff. Enter the number printed on your staff ID card and the app opens. Only you and an app admin can read it." : "Campus Connect is for students and staff. Enter the registration number printed on your student card and the app opens. Only you and an app admin can read it.";
          var sheet = document.createElement("div");
          sheet.className = "registration-gate";
          sheet.setAttribute("role", "dialog");
          sheet.setAttribute("aria-modal", "true");
          sheet.setAttribute("aria-label", heading);
          var card = document.createElement("div");
          card.className = "registration-gate-card";
          var title = document.createElement("h2");
          title.textContent = heading;
          var intro = document.createElement("p");
          intro.textContent = translate(introText);
          var label = null;
          var input = null;
          if (askNumber) {
            label = document.createElement("label");
            label.textContent = fieldLabel;
            input = document.createElement("input");
            input.type = "text";
            input.maxLength = 32;
            input.autocomplete = "off";
            input.spellcheck = false;
            input.placeholder = "KU01-1234-2024";
            label.setAttribute("for", "registrationGateNumber");
            input.id = "registrationGateNumber";
          }

          /* The notices, the people zone and the class lists all hang off one school
             name, so a campus account that never gave one is asked here too. */
          var schoolLabel = null;
          var school = null;
          if (university) {
            schoolLabel = document.createElement("label");
            schoolLabel.textContent = translate("Your university or college");
            schoolLabel.setAttribute("for", "registrationGateUniversity");
            school = document.createElement("input");
            school.id = "registrationGateUniversity";
            school.type = "text";
            school.maxLength = 100;
            school.autocomplete = "organization";
            school.spellcheck = false;
            school.placeholder = "Kabarak University";
          }
          var actions = document.createElement("div");
          actions.className = "registration-gate-actions";
          var save = document.createElement("button");
          save.type = "button";
          save.className = "registration-gate-save";
          save.textContent = translate("Save and continue");
          var leave = document.createElement("button");
          leave.type = "button";
          leave.className = "registration-gate-leave";
          leave.textContent = translate("Log out");
          leave.addEventListener("click", () => void (onLeave === null || onLeave === void 0 ? void 0 : onLeave()));
          var error = document.createElement("p");
          error.className = "registration-gate-error";
          error.hidden = true;
          function submit() {
            return _submit.apply(this, arguments);
          }
          function _submit() {
            _submit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
              var _ref2;
              var previous, result, _t;
              return _regenerator().w(function (_context) {
                while (1) switch (_context.p = _context.n) {
                  case 0:
                    error.hidden = true;
                    save.disabled = true;
                    previous = save.textContent;
                    save.textContent = translate("Saving...");
                    _context.p = 1;
                    if (!(askNumber && !input.value.trim())) {
                      _context.n = 2;
                      break;
                    }
                    result = {
                      ok: false,
                      message: heading
                    };
                    _context.n = 5;
                    break;
                  case 2:
                    if (!(school && school.value.trim().length < 2)) {
                      _context.n = 3;
                      break;
                    }
                    result = {
                      ok: false,
                      message: translate("Name your university or college.")
                    };
                    _context.n = 5;
                    break;
                  case 3:
                    _context.n = 4;
                    return onSubmit(input ? input.value : "", school ? school.value.trim() : "");
                  case 4:
                    result = _context.v;
                  case 5:
                    _context.n = 7;
                    break;
                  case 6:
                    _context.p = 6;
                    _t = _context.v;
                    result = {
                      ok: false,
                      message: String((_t === null || _t === void 0 ? void 0 : _t.message) || _t)
                    };
                  case 7:
                    save.disabled = false;
                    save.textContent = previous;
                    if (!(result !== null && result !== void 0 && result.ok)) {
                      _context.n = 8;
                      break;
                    }
                    closeRegistrationGate();
                    return _context.a(2);
                  case 8:
                    error.hidden = false;
                    error.textContent = (result === null || result === void 0 ? void 0 : result.message) || translate("That number does not look right.");
                    (_ref2 = askNumber && input && !input.value.trim() ? input : school || input) === null || _ref2 === void 0 || _ref2.focus();
                  case 9:
                    return _context.a(2);
                }
              }, _callee, null, [[1, 6]]);
            }));
            return _submit.apply(this, arguments);
          }
          save.addEventListener("click", () => void submit());
          var submitOnEnter = event => {
            if (event.key === "Enter") {
              event.preventDefault();
              void submit();
            }
          };
          input === null || input === void 0 || input.addEventListener("keydown", submitOnEnter);
          school === null || school === void 0 || school.addEventListener("keydown", submitOnEnter);
          actions.append(save, leave);
          if (label && input) card.append(title, intro, label, input);else card.append(title, intro);
          if (schoolLabel && school) card.append(schoolLabel, school);
          card.append(actions, error);
          sheet.appendChild(card);
          document.body.appendChild(sheet);
          mounted = sheet;
          window.setTimeout(() => {
            var _ref;
            return (_ref = askNumber && input ? input : school) === null || _ref === void 0 ? void 0 : _ref.focus();
          }, 120);
          return sheet;
        }
        var PUBLICATION_LIFETIME_MS = 24 * 60 * 60 * 1000;
        function publishedSince(now = Date.now()) {
          return new Date(now - PUBLICATION_LIFETIME_MS).toISOString();
        }
        function isFresh(createdAt, now = Date.now()) {
          var published = Date.parse(createdAt || "");
          return Number.isFinite(published) && now - published < PUBLICATION_LIFETIME_MS;
        }
        function keepFresh(items, now = Date.now()) {
          return (items || []).filter(item => isFresh(item === null || item === void 0 ? void 0 : item.created_at, now));
        }

        // Social posts and saved feed snapshots persist; only campus bulletins use the
        // 24-hour lifetime helpers above. Status stories have their own 24-hour expiry.
        function freshFeed(feed) {
          return feed || {};
        }

        /* The bulletin is the one screen an account outside the university gets: news
           about the world, the university and the people in it. It is written by hand
           inside this app because there is no server here to fetch a feed, and a
           made-up headline would be worse than an empty column - so while the
           bulletins table has not arrived, the shipped notes in /bulletin/news.json
           explain what each column is for. */

        var SEED_URL = "/bulletin/news.json";
        var SECTIONS = ["world", "university", "people", "company"];
        var SECTION_TITLES = {
          world: "World news",
          university: "University news",
          people: "People news",
          company: "Company news"
        };
        var MISSING_CODES = ["42P01", "42703", "42883", "42501", "PGRST202", "PGRST204", "PGRST205", "PGRST301"];
        function isMissingBoard(error) {
          return MISSING_CODES.includes(String((error === null || error === void 0 ? void 0 : error.code) || "")) || /bulletins.*(does not exist|not found|relation)|could not find the|schema cache/i.test(String((error === null || error === void 0 ? void 0 : error.message) || ""));
        }
        function seedItems(seed) {
          var items = [];
          for (var _i3 = 0, _SECTIONS = SECTIONS; _i3 < _SECTIONS.length; _i3++) {
            var section = _SECTIONS[_i3];
            var _iterator6 = _createForOfIteratorHelper((seed === null || seed === void 0 ? void 0 : seed[section]) || []),
              _step6;
            try {
              for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
                var entry = _step6.value;
                items.push({
                  id: `seed-${section}-${entry.title}`,
                  section,
                  title: entry.title,
                  body: entry.body,
                  link_url: "",
                  author_id: "",
                  created_at: "",
                  is_note: Boolean(entry.note)
                });
              }
            } catch (err) {
              _iterator6.e(err);
            } finally {
              _iterator6.f();
            }
          }
          return items;
        }
        function readSeed() {
          return _readSeed.apply(this, arguments);
        }
        function _readSeed() {
          _readSeed = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee128() {
            var response, _t115, _t116;
            return _regenerator().w(function (_context133) {
              while (1) switch (_context133.p = _context133.n) {
                case 0:
                  _context133.p = 0;
                  _context133.n = 1;
                  return fetch(`${window.location.origin}${SEED_URL}`, {
                    cache: "no-store"
                  });
                case 1:
                  response = _context133.v;
                  if (response.ok) {
                    _context133.n = 2;
                    break;
                  }
                  return _context133.a(2, []);
                case 2:
                  _t115 = seedItems;
                  _context133.n = 3;
                  return response.json();
                case 3:
                  return _context133.a(2, _t115(_context133.v));
                case 4:
                  _context133.p = 4;
                  _t116 = _context133.v;
                  console.warn("Campus Connect could not read the shipped bulletin notes:", _t116);
                  return _context133.a(2, []);
              }
            }, _callee128, null, [[0, 4]]);
          }));
          return _readSeed.apply(this, arguments);
        }
        var BOARD_COLUMNS = "id, author_id, section, title, body, link_url, created_at";
        function isMissingMediaColumn(error) {
          return /media_url/i.test(String((error === null || error === void 0 ? void 0 : error.message) || ""));
        }
        function readBoard(columns) {
          return supabase.from("bulletins").select(columns).gte("created_at", publishedSince()).order("created_at", {
            ascending: false
          }).limit(60);
        }
        function loadBulletins() {
          return _loadBulletins.apply(this, arguments);
        }
        function _loadBulletins() {
          _loadBulletins = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee129() {
            var _yield$readBoard, data, error, _yield$readBoard2, rows, _t117, _t118;
            return _regenerator().w(function (_context134) {
              while (1) switch (_context134.n) {
                case 0:
                  _context134.n = 1;
                  return readBoard(`${BOARD_COLUMNS}, media_url`);
                case 1:
                  _yield$readBoard = _context134.v;
                  data = _yield$readBoard.data;
                  error = _yield$readBoard.error;
                  if (!(error && isMissingMediaColumn(error))) {
                    _context134.n = 3;
                    break;
                  }
                  _context134.n = 2;
                  return readBoard(BOARD_COLUMNS);
                case 2:
                  _yield$readBoard2 = _context134.v;
                  data = _yield$readBoard2.data;
                  error = _yield$readBoard2.error;
                case 3:
                  if (!error) {
                    _context134.n = 6;
                    break;
                  }
                  if (isMissingBoard(error)) {
                    _context134.n = 4;
                    break;
                  }
                  throw error;
                case 4:
                  _context134.n = 5;
                  return readSeed();
                case 5:
                  _t117 = _context134.v;
                  return _context134.a(2, {
                    items: _t117,
                    boardReady: false
                  });
                case 6:
                  rows = keepFresh(data).map(item => _objectSpread(_objectSpread({}, item), {}, {
                    is_note: false
                  }));
                  if (!(rows.length === 0)) {
                    _context134.n = 8;
                    break;
                  }
                  _context134.n = 7;
                  return readSeed();
                case 7:
                  _t118 = _context134.v;
                  return _context134.a(2, {
                    items: _t118,
                    boardReady: true,
                    boardEmpty: true
                  });
                case 8:
                  return _context134.a(2, {
                    items: rows,
                    boardReady: true
                  });
              }
            }, _callee129);
          }));
          return _loadBulletins.apply(this, arguments);
        }
        function buildItem(item, authorName, buildMedia) {
          var article = document.createElement("article");
          article.className = item.is_note ? "bulletin-item note" : "bulletin-item";
          var meta = document.createElement("p");
          meta.className = "bulletin-meta";
          var parts = [];
          if (item.is_note) {
            parts.push(translate("About this board"));
          } else {
            parts.push(translate(SECTION_TITLES[item.section] || SECTION_TITLES.university));
            if (authorName) parts.push(authorName);
            if (item.created_at) parts.push(new Date(item.created_at).toLocaleDateString());
          }
          parts.forEach((part, index) => {
            var span = document.createElement("span");
            span.textContent = part;
            if (index === 0) span.className = "bulletin-section";
            meta.appendChild(span);
          });
          var heading = document.createElement("h3");
          heading.textContent = item.title;
          article.append(meta, heading);
          if (item.body) {
            var body = document.createElement("p");
            body.textContent = item.body;
            article.appendChild(body);
          }
          if (item.media_url && buildMedia) {
            var slot = document.createElement("div");
            slot.className = "bulletin-media";
            article.appendChild(slot);
            void Promise.resolve(buildMedia(item.media_url)).then(media => {
              if (media) slot.appendChild(media);else slot.remove();
            }).catch(error => {
              console.warn("This announcement's picture or video could not be shown:", error);
              slot.remove();
            });
          }
          if (item.link_url && /^https?:\/\//i.test(item.link_url)) {
            var link = document.createElement("a");
            link.className = "bulletin-link";
            link.href = item.link_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = translate("Open link");
            article.appendChild(link);
          }
          return article;
        }
        function renderBulletin(_x23) {
          return _renderBulletin.apply(this, arguments);
        }
        function _renderBulletin() {
          _renderBulletin = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee130({
            container,
            lookupAuthors,
            onStatus,
            cache,
            buildMedia
          }) {
            var loaded, cachedNames, saved, notes, fresh, authors, authorIds, _i12, _Object$entries, _Object$entries$_i, id, name, _iterator41, _step41, profile, _iterator42, _step42, item, empty, note, _t119, _t120, _t121, _t122, _t123;
            return _regenerator().w(function (_context135) {
              while (1) switch (_context135.p = _context135.n) {
                case 0:
                  if (container) {
                    _context135.n = 1;
                    break;
                  }
                  return _context135.a(2);
                case 1:
                  cachedNames = null;
                  _context135.p = 2;
                  _context135.n = 3;
                  return loadBulletins();
                case 3:
                  loaded = _context135.v;
                  _context135.n = 9;
                  break;
                case 4:
                  _context135.p = 4;
                  _t119 = _context135.v;
                  if (!cache) {
                    _context135.n = 6;
                    break;
                  }
                  _context135.n = 5;
                  return cache.read();
                case 5:
                  _t120 = _context135.v;
                  _context135.n = 7;
                  break;
                case 6:
                  _t120 = null;
                case 7:
                  saved = _t120;
                  if (saved) {
                    _context135.n = 8;
                    break;
                  }
                  console.error("Could not load the bulletin:", _t119);
                  onStatus === null || onStatus === void 0 || onStatus(translate("Could not load the bulletin: ") + ((_t119 === null || _t119 === void 0 ? void 0 : _t119.message) || ""), "error");
                  return _context135.a(2);
                case 8:
                  notes = (saved.items || []).filter(item => item.is_note);
                  fresh = keepFresh((saved.items || []).filter(item => !item.is_note));
                  loaded = fresh.length ? {
                    items: fresh,
                    boardReady: true
                  } : {
                    items: notes,
                    boardReady: true,
                    boardEmpty: true
                  };
                  cachedNames = saved.names;
                case 9:
                  authors = new Map();
                  authorIds = loaded.items.map(item => item.author_id).filter(Boolean);
                  if (!cachedNames) {
                    _context135.n = 10;
                    break;
                  }
                  for (_i12 = 0, _Object$entries = Object.entries(cachedNames); _i12 < _Object$entries.length; _i12++) {
                    _Object$entries$_i = _slicedToArray(_Object$entries[_i12], 2), id = _Object$entries$_i[0], name = _Object$entries$_i[1];
                    authors.set(id, name);
                  }
                  _context135.n = 15;
                  break;
                case 10:
                  if (!authorIds.length) {
                    _context135.n = 15;
                    break;
                  }
                  _context135.p = 11;
                  _t121 = _createForOfIteratorHelper;
                  _context135.n = 12;
                  return lookupAuthors === null || lookupAuthors === void 0 ? void 0 : lookupAuthors(authorIds);
                case 12:
                  _t122 = _context135.v;
                  if (_t122) {
                    _context135.n = 13;
                    break;
                  }
                  _t122 = [];
                case 13:
                  _iterator41 = _t121(_t122);
                  try {
                    for (_iterator41.s(); !(_step41 = _iterator41.n()).done;) {
                      profile = _step41.value;
                      authors.set(profile.id, profile.full_name || profile.username || "");
                    }
                  } catch (err) {
                    _iterator41.e(err);
                  } finally {
                    _iterator41.f();
                  }
                  _context135.n = 15;
                  break;
                case 14:
                  _context135.p = 14;
                  _t123 = _context135.v;
                  console.warn("Bulletin authors could not be named, so items show without an author:", _t123);
                case 15:
                  container.textContent = "";
                  _iterator42 = _createForOfIteratorHelper(loaded.items);
                  try {
                    for (_iterator42.s(); !(_step42 = _iterator42.n()).done;) {
                      item = _step42.value;
                      container.appendChild(buildItem(item, authors.get(item.author_id) || "", buildMedia));
                    }
                  } catch (err) {
                    _iterator42.e(err);
                  } finally {
                    _iterator42.f();
                  }
                  if (loaded.boardEmpty) {
                    empty = document.createElement("p");
                    empty.className = "bulletin-empty";
                    empty.textContent = translate("Nobody has written an announcement yet.");
                    container.prepend(empty);
                  }
                  if (!loaded.boardReady) {
                    note = document.createElement("p");
                    note.className = "bulletin-empty";
                    note.textContent = translate("Announcements cannot be saved yet: the database setup has not been finished. The notes below explain what each column is for.");
                    container.prepend(note);
                  }
                  if (cache && loaded.items.length) {
                    void cache.save({
                      items: loaded.items,
                      names: Object.fromEntries(authors)
                    });
                  }
                  onStatus === null || onStatus === void 0 || onStatus(cachedNames ? translate("Offline. Showing the announcements saved on this phone.") : "");
                case 16:
                  return _context135.a(2);
              }
            }, _callee130, null, [[11, 14], [2, 4]]);
          }));
          return _renderBulletin.apply(this, arguments);
        }
        function publishBulletin(_x24) {
          return _publishBulletin.apply(this, arguments);
        }
        function _publishBulletin() {
          _publishBulletin = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee131({
            authorId,
            section,
            title,
            body,
            linkUrl,
            mediaUrl
          }) {
            var cleanTitle, cleanBody, cleanMedia, cleanLink, _yield$supabase$from$1, error;
            return _regenerator().w(function (_context136) {
              while (1) switch (_context136.n) {
                case 0:
                  if (authorId) {
                    _context136.n = 1;
                    break;
                  }
                  return _context136.a(2, {
                    ok: false,
                    message: translate("Sign in to write an announcement.")
                  });
                case 1:
                  cleanTitle = String(title || "").trim();
                  cleanBody = String(body || "").trim();
                  cleanMedia = String(mediaUrl || "").trim();
                  if (!(cleanMedia && !cleanMedia.startsWith("private-media:"))) {
                    _context136.n = 2;
                    break;
                  }
                  return _context136.a(2, {
                    ok: false,
                    message: translate("Could not attach this picture or video.")
                  });
                case 2:
                  if (!(cleanTitle.length < 3)) {
                    _context136.n = 3;
                    break;
                  }
                  return _context136.a(2, {
                    ok: false,
                    message: translate("Write a headline of at least 3 letters.")
                  });
                case 3:
                  if (!(!cleanBody && !cleanMedia)) {
                    _context136.n = 4;
                    break;
                  }
                  return _context136.a(2, {
                    ok: false,
                    message: translate("Write what happened or add a photo or video.")
                  });
                case 4:
                  cleanLink = String(linkUrl || "").trim();
                  if (!(cleanLink && !/^https?:\/\//i.test(cleanLink))) {
                    _context136.n = 5;
                    break;
                  }
                  return _context136.a(2, {
                    ok: false,
                    message: translate("A link has to start with http:// or https://")
                  });
                case 5:
                  _context136.n = 6;
                  return supabase.from("bulletins").insert(_objectSpread({
                    author_id: authorId,
                    section: SECTIONS.includes(section) ? section : "university",
                    title: cleanTitle.slice(0, 120),
                    body: cleanBody.slice(0, 4000),
                    link_url: cleanLink.slice(0, 400) || null
                  }, cleanMedia ? {
                    media_url: cleanMedia
                  } : {}));
                case 6:
                  _yield$supabase$from$1 = _context136.v;
                  error = _yield$supabase$from$1.error;
                  if (!error) {
                    _context136.n = 7;
                    break;
                  }
                  console.error("Could not publish the announcement:", error);
                  return _context136.a(2, isMissingBoard(error) ? {
                    ok: false,
                    message: translate("Announcements cannot be saved yet: finish the database setup first.")
                  } : {
                    ok: false,
                    message: translate("Could not publish it: ") + (error.message || "")
                  });
                case 7:
                  return _context136.a(2, {
                    ok: true,
                    message: translate("Your announcement is on the board.")
                  });
              }
            }, _callee131);
          }));
          return _publishBulletin.apply(this, arguments);
        }
        /* When a friend shares a video the phone goes and gets it by itself, the
           moment its bubble appears - so the day the student finally taps play the
           clip is already in the pocket, and it opens even on a morning with no
           signal. The storing is already the service worker's job (its media cache
           keeps every Supabase clip it sees pass); this only fills the river, it
           digs no new well. */
        var MAX_CONCURRENT_WARM = 2;
        var MAX_FAILED_TRIES = 2;
        var started = new Set();
        var tries = new Map();
        var queue = [];
        var running = 0;
        function isSupabaseMedia(url) {
          try {
            var parsed = new URL(url, window.location.href);
            return /^https?:$/.test(parsed.protocol) && parsed.hostname.endsWith(".supabase.co") && parsed.pathname.includes("/storage/");
          } catch (_unused3) {
            // Not a readable URL at all; nothing to fetch.
            return false;
          }
        }

        /* The download promise only carries headers - the clip itself arrives after.
           Reading the body through to the end (and throwing the bytes away: the
           service worker has already kept its own copy) is what makes the count of
           two mean two actual downloads and keeps the WebView from holding several
           hundred megabytes of unread video in memory at once. */
        function drain(_x25) {
          return _drain.apply(this, arguments);
        }
        function _drain() {
          _drain = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee132(response) {
            var reader, next;
            return _regenerator().w(function (_context137) {
              while (1) switch (_context137.n) {
                case 0:
                  if (!(!response.ok && response.type !== "opaque")) {
                    _context137.n = 1;
                    break;
                  }
                  throw new Error(String(response.status));
                case 1:
                  if (!response.body) {
                    _context137.n = 5;
                    break;
                  }
                  reader = response.body.getReader();
                case 2:
                  _context137.n = 3;
                  return reader.read();
                case 3:
                  next = _context137.v;
                  if (!next.done) {
                    _context137.n = 4;
                    break;
                  }
                  return _context137.a(3, 5);
                case 4:
                  _context137.n = 2;
                  break;
                case 5:
                  return _context137.a(2);
              }
            }, _callee132);
          }));
          return _drain.apply(this, arguments);
        }
        function pump() {
          var _loop3 = function _loop3() {
            var url = queue.shift();
            running += 1;
            var settle = failed => {
              if (failed) {
                var attempts = (tries.get(url) || 0) + 1;
                if (attempts < MAX_FAILED_TRIES) {
                  /* A clip that failed once gets taken off the ledger, so the
                     next look at the chat may fetch it again... */
                  tries.set(url, attempts);
                  started.delete(url);
                }
                /* ...but twice is the end of it: it stays refused quietly, and
                   the page never re-sparks a doomed download forever. */
              }
              running -= 1;
              pump();
            };
            /* No-cors, because a video is allowed to load where a page's fetch is
               not, and a clip that refuses CORS should not decide this feature. */
            fetch(url, {
              credentials: "omit",
              mode: "no-cors"
            }).then(drain).then(() => settle(false), () => settle(true));
          };
          while (running < MAX_CONCURRENT_WARM && queue.length) {
            _loop3();
          }
        }
        function warmMedia(url) {
          if (!navigator.onLine) return;
          if (typeof url !== "string" || !url) return;
          if (!isSupabaseMedia(url) || started.has(url)) return;
          started.add(url);
          queue.push(url);
          pump();
        }
        var CampusShareFiles = registerPlugin("CampusShareFiles");
        var clearPreloadRetry = installVitePreloadRecovery();
        initializeLanguageSelector();
        installProfilePhotoViewer();
        initializeAppInstallation();
        initializeAppSharing();
        initializePasswordVisibility();
        initializeSettingsMenus();
        followTarget(document.getElementById("appSection"), "profile");
        _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee102() {
          var requirePaidMode, voicePlayerOptions, retireFeedVideoChrome, buildMediaFallbackNotice, mediaFallbackNotice, overlayUnplayableVideo, observeFeedVideo, refreshStorageLine, hydratePostMedia, warmFeedMediaWhenNear, stopFeedVideoPlayback, syncReelMuteControl, playVisibleVideo, observeFeedVideos, safeHttpURL, safeFileLabel, setStatus, formatPhoneNumber, markPasswordRecovery, readPasswordRecovery, clearPasswordRecovery, openRecoveryDialog, isPhoneSmsUnavailable, explainAuthError, setAuthFormBusy, showLogin, showRegister, foldAuth, showAuthEntry, revealAuth, guessUniversityFromNumber, updateLoginMethod, isOutsideCampusRole, isCommunityRole, hasNoCampusRole, updateRegistrationMethod, updateSignupRoleFields, switchPhoneLoginToEmail, syncReelsMode, renderThemeButton, renderThemeValue, setThemePreference, renderProfileDetails, filled, renderYouIdentity, renderYouSetup, renderYouTab, hideYouSheets, _openYouEditor, openYouPanel, renderChatUnread, renderUsernameAndInvite, checkUsernameAvailability, profileProgrammeById, classLevelCode, populateClassYearOptions, renderProgrammeOptions, updateClassLevelPreview, syncClassLevelFromProfile, isMissingRoleColumns, _note, actionButton, describeAdminError, renderMembership, accountKind, hasUniversity, askForRegistrationNumber, showSavedRegistrationNumber, askSchoolOnly, renderAdminRequests, renderAdminMember, startLiveHomeUpdates, reconnectAfterOffline, myCampus, myCompany, zoneLabel, zoneHeadingLabel, renderCampusZone, applyMemberView, promotionDaysLeft, promotionIsRunning, promotionWindowLabel, promotedCardHTML, reelPromotionHTML, renderReelPromotions, renderPromotionLedger, updateLoadOlderPostsButton, mergeFeedPage, likedByButtonMarkup, renderReels, renderFeed, watchNotifications, mediaFileExtension, mediaFileName, storyDwellMs, clearStoryAdvance, timeAgo, readSavedPosts, writeSavedPosts, isPostSaved, toggleSavedPost, renderSavedPosts, postShareUrl, copyPostLink, shareCaptionWithBrand, addPostMenuOption, openPostMenu, storyIndicesForUser, renderStoryProgress, advanceStory, bindStoryBarToMedia, applyStorySound, onStoryMediaDead, renderStory, buildStoryReactionRow, storySnippet, storyReplyContext, rememberStoryLink, takeStoryLink, openStoryFromLink, publicAppBase, readSeenStories, markStorySeen, formatStoryViewTime, storyDisplayName, buildStoryThumb, buildStoryAddBadge, buildStoryCard, buildMyStatusCard, openStoryForm, updateStatusAudienceNote, renderStories, readChannelSeen, rememberChannelSeen, formatChannelTime, channelPreview, buildChannelRow, feesStorageKey, readSavedFees, fillFeesFields, openFeesDialog, forgetSignedInDevice, renderPostMediaPreviews, mediaEditorFilter, refreshMediaEditorPreview, closePostMediaEditor, openPostMediaEditor, readVideoDuration, updatePostAudienceNote, _renderPostLikerRows, _yield$Promise$all, _yield$Promise$all2, _yield$Promise$all2$, _supabase, supabaseUrl, getAuthRedirectUrl, _yield$Promise$all2$2, uploadCampusMedia, resolveCampusMediaUrl, validateCampusMedia, prepareImageForUpload, _yield$Promise$all2$3, createVoicePlayer, isImageUrl, isVideoUrl, isVoiceUrl, onAudioOnlyVideo, onMediaStall, paintFirstFrame, replaceWithVoicePlayer, _yield$Promise$all2$4, saveMediaToPhone, saveResultMessage, _yield$Promise$all2$5, prepareVideoForUpload, isVideoFile, watermarkPostVideo, editPostMedia, $, STUDY_MODES, ROLE_REQUESTS, ID_NUMBER_PATTERN, normalizeIdNumber, currentUser, selectedPostMediaFiles, postMediaPreviewUrls, editingPostMediaIndex, mediaEditorRotation, mediaEditorPreviewUrl, mediaEditorBusy, openReelCommentsPostId, livePromotionRows, reelLastTapByVideo, currentProfile, appLock, pendingAvatarPreviewUrl, profileSyncInProgress, offlineMode, adsAccountEligible, stories, activeStoryIndex, storyViewsRecorded, storySwipeStartY, storyRefreshTimer, notificationChannel, notificationRefreshTimer, isLoadingFeed, feedReloadPending, FEED_PAGE_SIZE, FEED_RESUME_REFRESH_MS, lastFeedRefreshAt, feedPageOffset, feedHasMore, isLoadingOlderPosts, currentFeedData, feedVideoObserver, activeFeedVideo, feedMediaWarmObserver, reelsMuted, feedMediaWarmUrls, isLoadingStories, storiesReloadPending, isLoadingNotifications, notificationsReloadPending, authRequestInProgress, pendingPhoneSignup, pendingPhoneLogin, pendingSignInPhone, POST_ICONS, relinkedMedia, relinkMedia, _relinkMedia, watchedFeedVideos, feedVideoWatcher, MEDIA_CACHE, clearSavedButton, escapeHTML, SERVICE_QUOTA_MESSAGE, loadProfilesByIds, _loadProfilesByIds, RECOVERY_KEY, RECOVERY_WINDOW_MS, keepPhoneOnProfile, _keepPhoneOnProfile, universityOptionsLoaded, curatedUniversityEntries, fillUniversityOptions, _fillUniversityOptions, companyOptionsLoaded, fillCompanyOptions, _fillCompanyOptions, YOU_SETUP_KEY, YOU_ROWS, YOU_SETUP_ITEMS, youSetupFirstKey, showInviteSheet, _showInviteSheet, invitedInviteUrl, populateYouInvite, _populateYouInvite, chatUnreadCount, groupUnreadCount, loadChatUnreadCount, _loadChatUnreadCount, usernameCheckTimer, myRegistrationNumber, adminMember, adminRequestsLoaded, programmeCatalogue, loadProgrammeCatalogue, _loadProgrammeCatalogue, saveUniversity, _saveUniversity, loadRegistrationNumber, _loadRegistrationNumber, saveRegistrationNumber, _saveRegistrationNumber, loadAdminRequests, _loadAdminRequests, runAdminAction, _runAdminAction, showAdminMember, _showAdminMember, loadProfile, _loadProfile, syncOfflineProfile, _syncOfflineProfile, splitByZone, _splitByZone, bulletinCacheKey, buildBulletinMedia, _buildBulletinMedia, refreshBulletin, _refreshBulletin, refreshPromotions, _refreshPromotions, refreshPromotionLedger, _refreshPromotionLedger, loadFeed, _loadFeed, fetchFeedData, _fetchFeedData, loadOlderPosts, _loadOlderPosts, loadReactionRows, _loadReactionRows, loadNotifications, _loadNotifications, foundAlertIds, checkFoundItems, _checkFoundItems, validateMediaFile, _validateMediaFile, uploadMedia, _uploadMedia, downloadCampusMedia, _downloadCampusMedia, STORY_AUTO_ADVANCE_MS, storyAdvanceTimer, storySoundOn, savedPostsKey, createVideoSharePreview, _createVideoSharePreview, writeVideoPosterToCache, _writeVideoPosterToCache, shareFeedPost, _shareFeedPost, deleteFeedPost, _deleteFeedPost, storyMediaDwellMs, storyLikeBusy, myStoryEmoji, refreshStoryFooter, _refreshStoryFooter, toggleStoryLike, _toggleStoryLike, STORY_REACTIONS, storyReactionBusy, setStoryReaction, _setStoryReaction, sendStoryReply, _sendStoryReply, pendingStoryLink, pendingStoryLinkAt, storyLinkRetried, copyStatusLink, _copyStatusLink, shareStatus, _shareStatus, seenStoriesKey, recordStoryView, _recordStoryView, loadStoryViewCount, _loadStoryViewCount, openStoryViewers, _openStoryViewers, loadStories, _loadStories, fetchStoryData, _fetchStoryData, channelSeenKey, loadChannels, _loadChannels, storyMediaInput, storyMediaSelectionCount, MPESA_LOCAL_NUMBER, MPESA_INTERNATIONAL_NUMBER, copyMpesaNumber, _copyMpesaNumber, FEES_FIELDS, copyFeesField, _copyFeesField, _iterator27, _step27, _loop0, startApp, _startApp, openCallFromNativeLaunch, _openCallFromNativeLaunch, notifyAlreadyAllowed, _notifyAlreadyAllowed, _i0, _arr5, inputId, saveOfflinePostDraft, _saveOfflinePostDraft, restoreOfflinePostDraft, _restoreOfflinePostDraft, usernameNotChanged, postLikerState, openPostLikers, _openPostLikers, handlePostAction, _handlePostAction, handlePostComment, _handlePostComment, authParams, queryParams, authError, wantsRecovery, savedBoot, loadsOk, _yield$__vitePreload4, watchNotificationChatTap, boot, _yield$__vitePreload5, _watchNotificationChatTap, status, _t100, _t101;
          return _regenerator().w(function (_context105) {
            while (1) switch (_context105.p = _context105.n) {
              case 0:
                _context105.p = 0;
                _handlePostComment = function _handlePostComment3() {
                  _handlePostComment = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee101(event) {
                    var form, input, content, _yield$_supabase$from31, error;
                    return _regenerator().w(function (_context104) {
                      while (1) switch (_context104.n) {
                        case 0:
                          form = event.target.closest(".comment-form");
                          if (form) {
                            _context104.n = 1;
                            break;
                          }
                          return _context104.a(2);
                        case 1:
                          event.preventDefault();
                          input = form.querySelector('input[name="comment"]');
                          content = input.value.trim();
                          if (content) {
                            _context104.n = 2;
                            break;
                          }
                          return _context104.a(2);
                        case 2:
                          if (confirmContentWarning(content)) {
                            _context104.n = 3;
                            break;
                          }
                          return _context104.a(2);
                        case 3:
                          if (!requirePaidMode("feedStatus")) ;
                          _context104.n = 4;
                          return _supabase.from("comments").insert({
                            post_id: form.dataset.postId,
                            user_id: currentUser.id,
                            content
                          });
                        case 4:
                          _yield$_supabase$from31 = _context104.v;
                          error = _yield$_supabase$from31.error;
                          if (!error) {
                            _context104.n = 5;
                            break;
                          }
                          alert("Could not add comment: " + error.message);
                          return _context104.a(2);
                        case 5:
                          _context104.n = 6;
                          return loadFeed();
                        case 6:
                          return _context104.a(2);
                      }
                    }, _callee101);
                  }));
                  return _handlePostComment.apply(this, arguments);
                };
                handlePostComment = function _handlePostComment2(_x82) {
                  return _handlePostComment.apply(this, arguments);
                };
                _handlePostAction = function _handlePostAction3() {
                  _handlePostAction = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee100(event) {
                    var video, now, point, previousTap, isDoubleTap, card, burst, likeButton, button, postId, action, carousel, track, _button$closest, _button$closest2, video2, label, article, _button$closest3, saved, _button$closest4, _button$closest5, thread, open, _form$querySelector, _article, form, _button$closest6, _current$nextElementS, _current$nextElementS2, current, next, _card, _video, inReels, wasReposted, countElement, previousCount, nextReposted, _yield$_supabase$from26, existing, findError, result, missingRepostTable, wasLiked, _countElement, _previousCount, _yield$_supabase$from27, _existing, _findError, _yield$_supabase$from28, error, _yield$_supabase$from29, _error9, _yield$_supabase$from30, _error0, _t95, _t96, _t97, _t98, _t99;
                    return _regenerator().w(function (_context103) {
                      while (1) switch (_context103.p = _context103.n) {
                        case 0:
                          video = event.target.closest("video.reel-video");
                          if (!(video && !event.target.closest("button"))) {
                            _context103.n = 1;
                            break;
                          }
                          now = Date.now();
                          point = {
                            time: now,
                            x: event.clientX,
                            y: event.clientY
                          };
                          previousTap = reelLastTapByVideo.get(video);
                          isDoubleTap = previousTap && now - previousTap.time < 320 && Math.hypot(point.x - previousTap.x, point.y - previousTap.y) < 64;
                          if (isDoubleTap) {
                            reelLastTapByVideo.delete(video);
                            card = video.closest(".reel-card");
                            burst = card === null || card === void 0 ? void 0 : card.querySelector(".reel-like-burst");
                            if (burst) {
                              burst.classList.remove("play");
                              void burst.offsetWidth;
                              burst.classList.add("play");
                              window.setTimeout(() => burst.classList.remove("play"), 850);
                            }
                            likeButton = card === null || card === void 0 ? void 0 : card.querySelector('button[data-action="reaction"]');
                            if (likeButton && !likeButton.classList.contains("is-on")) likeButton.click();
                          } else {
                            reelLastTapByVideo.set(video, point);
                            if (video.paused) video.play().catch(error => console.warn("Reel playback was blocked:", error));else video.pause();
                          }
                          return _context103.a(2);
                        case 1:
                          button = event.target.closest("button[data-action]");
                          if (button) {
                            _context103.n = 2;
                            break;
                          }
                          return _context103.a(2);
                        case 2:
                          postId = button.dataset.id;
                          action = button.dataset.action;
                          if (!(action === "show-likers")) {
                            _context103.n = 3;
                            break;
                          }
                          void openPostLikers(postId);
                          return _context103.a(2);
                        case 3:
                          if (!(action === "media-prev" || action === "media-next")) {
                            _context103.n = 4;
                            break;
                          }
                          carousel = button.closest("[data-media-carousel]");
                          track = carousel === null || carousel === void 0 ? void 0 : carousel.querySelector(".post-media-track");
                          if (track) track.scrollBy({
                            left: (action === "media-next" ? 1 : -1) * track.clientWidth,
                            behavior: "smooth"
                          });
                          return _context103.a(2);
                        case 4:
                          if (!(action === "toggle-video-mute")) {
                            _context103.n = 7;
                            break;
                          }
                          video2 = ((_button$closest = button.closest(".post-video-wrap")) === null || _button$closest === void 0 ? void 0 : _button$closest.querySelector("video")) || ((_button$closest2 = button.closest(".reel-card")) === null || _button$closest2 === void 0 ? void 0 : _button$closest2.querySelector("video"));
                          if (video2) {
                            _context103.n = 5;
                            break;
                          }
                          return _context103.a(2);
                        case 5:
                          video2.muted = !video2.muted;
                          if (!video2.matches("#reelsList video.reel-video")) {
                            _context103.n = 6;
                            break;
                          }
                          reelsMuted = video2.muted;
                          document.querySelectorAll("#reelsList video.reel-video").forEach(reel => {
                            reel.muted = reelsMuted;
                            syncReelMuteControl(reel);
                          });
                          if (!video2.muted && video2.paused) {
                            video2.play().catch(error => console.warn("Reel playback with sound was blocked:", error));
                          }
                          return _context103.a(2);
                        case 6:
                          label = translate(video2.muted ? "Unmute video" : "Mute video");
                          button.textContent = video2.muted ? "🔇" : "🔊";
                          button.setAttribute("aria-label", label);
                          button.setAttribute("aria-pressed", String(!video2.muted));
                          button.title = label;
                          return _context103.a(2);
                        case 7:
                          if (!(action === "post-menu")) {
                            _context103.n = 8;
                            break;
                          }
                          article = button.closest("article.ig-post");
                          if (article) openPostMenu(article);
                          return _context103.a(2);
                        case 8:
                          if (!(action === "share-post")) {
                            _context103.n = 10;
                            break;
                          }
                          _context103.n = 9;
                          return shareFeedPost(postId, button.dataset.author, button.dataset.text, ((_button$closest3 = button.closest(".ig-post")) === null || _button$closest3 === void 0 ? void 0 : _button$closest3.dataset.audience) || "");
                        case 9:
                          return _context103.a(2);
                        case 10:
                          if (!(action === "save-post")) {
                            _context103.n = 11;
                            break;
                          }
                          saved = toggleSavedPost(postId, button.dataset.author, button.dataset.snippet, button.dataset.created);
                          button.classList.toggle("is-on", saved);
                          button.setAttribute("aria-pressed", String(saved));
                          setStatus("feedStatus", saved ? translate("Saved. Open it again in More, Saved posts.") : translate("Removed from your saved posts."), "success");
                          return _context103.a(2);
                        case 11:
                          if (!(action === "expand-caption")) {
                            _context103.n = 12;
                            break;
                          }
                          (_button$closest4 = button.closest(".ig-post-caption")) === null || _button$closest4 === void 0 || _button$closest4.classList.toggle("open");
                          return _context103.a(2);
                        case 12:
                          if (!(action === "toggle-comments")) {
                            _context103.n = 14;
                            break;
                          }
                          thread = (_button$closest5 = button.closest("article.ig-post")) === null || _button$closest5 === void 0 ? void 0 : _button$closest5.querySelector(".ig-comments");
                          if (thread) {
                            _context103.n = 13;
                            break;
                          }
                          return _context103.a(2);
                        case 13:
                          open = !thread.classList.toggle("hidden");
                          button.setAttribute("aria-expanded", String(open));
                          button.textContent = open ? translate("Hide comments") : button.dataset.label;
                          return _context103.a(2);
                        case 14:
                          if (!(action === "focus-comment")) {
                            _context103.n = 17;
                            break;
                          }
                          if (!requirePaidMode("feedStatus")) ;
                          _article = button.closest("article.ig-post");
                          if (!(_article !== null && _article !== void 0 && _article.classList.contains("reel-card"))) {
                            _context103.n = 16;
                            break;
                          }
                          if (!_article.classList.contains("reel-comments-open")) {
                            _context103.n = 15;
                            break;
                          }
                          _article.classList.remove("reel-comments-open");
                          openReelCommentsPostId = null;
                          return _context103.a(2);
                        case 15:
                          openReelCommentsPostId = postId;
                          _article.classList.add("reel-comments-open");
                        case 16:
                          form = _article === null || _article === void 0 ? void 0 : _article.querySelector(`.comment-form[data-post-id="${CSS.escape(postId)}"]`);
                          form === null || form === void 0 || (_form$querySelector = form.querySelector("input")) === null || _form$querySelector === void 0 || _form$querySelector.focus();
                          return _context103.a(2);
                        case 17:
                          if (!(action === "close-reel-comments")) {
                            _context103.n = 18;
                            break;
                          }
                          (_button$closest6 = button.closest(".reel-card")) === null || _button$closest6 === void 0 || _button$closest6.classList.remove("reel-comments-open");
                          openReelCommentsPostId = null;
                          return _context103.a(2);
                        case 18:
                          if (!(action === "reel-more")) {
                            _context103.n = 19;
                            break;
                          }
                          current = button.closest(".reel-card");
                          next = current === null || current === void 0 || (_current$nextElementS = current.nextElementSibling) === null || _current$nextElementS === void 0 || (_current$nextElementS2 = _current$nextElementS.closest) === null || _current$nextElementS2 === void 0 ? void 0 : _current$nextElementS2.call(_current$nextElementS, ".reel-card");
                          if (next) next.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                          });else setStatus("reelsStatus", translate("You’re all caught up. Check back for new Reels."));
                          return _context103.a(2);
                        case 19:
                          if (!(action === "reel-replay")) {
                            _context103.n = 20;
                            break;
                          }
                          _card = button.closest(".reel-card");
                          _video = _card === null || _card === void 0 ? void 0 : _card.querySelector("video");
                          if (_video) {
                            _video.currentTime = 0;
                            _card.classList.remove("ended");
                            _video.play().catch(error => console.warn("Reel replay was blocked:", error));
                          }
                          return _context103.a(2);
                        case 20:
                          if (!(action === "reel-repost" || action === "repost")) {
                            _context103.n = 37;
                            break;
                          }
                          if (!requirePaidMode("feedStatus")) ;
                          inReels = action === "reel-repost";
                          wasReposted = button.classList.contains("is-on");
                          countElement = button.querySelector(".reel-action-count, .ig-count");
                          previousCount = Number((countElement === null || countElement === void 0 ? void 0 : countElement.textContent) || 0);
                          nextReposted = !wasReposted;
                          button.classList.toggle("is-on", nextReposted);
                          button.setAttribute("aria-pressed", String(nextReposted));
                          if (countElement) countElement.textContent = String(Math.max(0, previousCount + (nextReposted ? 1 : -1)) || "");
                          button.disabled = true;
                          _context103.p = 21;
                          _context103.n = 22;
                          return _supabase.from("post_reposts").select("post_id").eq("post_id", postId).eq("user_id", currentUser.id).maybeSingle();
                        case 22:
                          _yield$_supabase$from26 = _context103.v;
                          existing = _yield$_supabase$from26.data;
                          findError = _yield$_supabase$from26.error;
                          if (!findError) {
                            _context103.n = 23;
                            break;
                          }
                          throw findError;
                        case 23:
                          if (!nextReposted) {
                            _context103.n = 27;
                            break;
                          }
                          if (!existing) {
                            _context103.n = 24;
                            break;
                          }
                          _t96 = {
                            error: null
                          };
                          _context103.n = 26;
                          break;
                        case 24:
                          _context103.n = 25;
                          return _supabase.from("post_reposts").insert({
                            post_id: postId,
                            user_id: currentUser.id
                          });
                        case 25:
                          _t96 = _context103.v;
                        case 26:
                          _t95 = _t96;
                          _context103.n = 31;
                          break;
                        case 27:
                          if (!existing) {
                            _context103.n = 29;
                            break;
                          }
                          _context103.n = 28;
                          return _supabase.from("post_reposts").delete().eq("post_id", postId).eq("user_id", currentUser.id);
                        case 28:
                          _t97 = _context103.v;
                          _context103.n = 30;
                          break;
                        case 29:
                          _t97 = {
                            error: null
                          };
                        case 30:
                          _t95 = _t97;
                        case 31:
                          result = _t95;
                          if (!result.error) {
                            _context103.n = 32;
                            break;
                          }
                          throw result.error;
                        case 32:
                          _context103.n = 33;
                          return loadFeed();
                        case 33:
                          _context103.n = 35;
                          break;
                        case 34:
                          _context103.p = 34;
                          _t98 = _context103.v;
                          button.classList.toggle("is-on", wasReposted);
                          button.setAttribute("aria-pressed", String(wasReposted));
                          if (countElement) countElement.textContent = String(previousCount || "");
                          missingRepostTable = isMissingSchemaObject(_t98) && /post_reposts/i.test(_t98.message || "");
                          if (missingRepostTable) {
                            setStatus(inReels ? "reelsStatus" : "feedStatus", "Reposts need the latest database migration. Apply supabase/migrations/20261124000001_reels_reposts.sql to the Campus Connect Supabase project.", "error");
                          } else {
                            alert("Could not update repost: " + _t98.message);
                          }
                        case 35:
                          _context103.p = 35;
                          button.disabled = false;
                          return _context103.f(35);
                        case 36:
                          return _context103.a(2);
                        case 37:
                          if (!(action === "reaction")) {
                            _context103.n = 52;
                            break;
                          }
                          if (!requirePaidMode("feedStatus")) ;
                          wasLiked = button.classList.contains("is-on");
                          _countElement = button.querySelector(".reel-action-count, .ig-count");
                          _previousCount = Number((_countElement === null || _countElement === void 0 ? void 0 : _countElement.textContent) || 0);
                          button.classList.toggle("is-on", !wasLiked);
                          button.setAttribute("aria-pressed", String(!wasLiked));
                          if (_countElement) _countElement.textContent = String(Math.max(0, _previousCount + (wasLiked ? -1 : 1)) || "");
                          button.disabled = true;
                          _context103.p = 38;
                          _context103.n = 39;
                          return _supabase.from("post_reactions").select("reaction").eq("post_id", postId).eq("user_id", currentUser.id).maybeSingle();
                        case 39:
                          _yield$_supabase$from27 = _context103.v;
                          _existing = _yield$_supabase$from27.data;
                          _findError = _yield$_supabase$from27.error;
                          if (!_findError) {
                            _context103.n = 40;
                            break;
                          }
                          throw _findError;
                        case 40:
                          if (!((_existing === null || _existing === void 0 ? void 0 : _existing.reaction) === button.dataset.reaction)) {
                            _context103.n = 43;
                            break;
                          }
                          _context103.n = 41;
                          return _supabase.from("post_reactions").delete().eq("post_id", postId).eq("user_id", currentUser.id);
                        case 41:
                          _yield$_supabase$from28 = _context103.v;
                          error = _yield$_supabase$from28.error;
                          if (!error) {
                            _context103.n = 42;
                            break;
                          }
                          throw error;
                        case 42:
                          _context103.n = 48;
                          break;
                        case 43:
                          if (!_existing) {
                            _context103.n = 46;
                            break;
                          }
                          _context103.n = 44;
                          return _supabase.from("post_reactions").update({
                            reaction: button.dataset.reaction
                          }).eq("post_id", postId).eq("user_id", currentUser.id);
                        case 44:
                          _yield$_supabase$from29 = _context103.v;
                          _error9 = _yield$_supabase$from29.error;
                          if (!_error9) {
                            _context103.n = 45;
                            break;
                          }
                          throw _error9;
                        case 45:
                          _context103.n = 48;
                          break;
                        case 46:
                          _context103.n = 47;
                          return _supabase.from("post_reactions").insert({
                            post_id: postId,
                            user_id: currentUser.id,
                            reaction: button.dataset.reaction
                          });
                        case 47:
                          _yield$_supabase$from30 = _context103.v;
                          _error0 = _yield$_supabase$from30.error;
                          if (!_error0) {
                            _context103.n = 48;
                            break;
                          }
                          throw _error0;
                        case 48:
                          _context103.n = 49;
                          return loadFeed();
                        case 49:
                          _context103.n = 51;
                          break;
                        case 50:
                          _context103.p = 50;
                          _t99 = _context103.v;
                          button.classList.toggle("is-on", wasLiked);
                          button.setAttribute("aria-pressed", String(wasLiked));
                          if (_countElement) _countElement.textContent = String(_previousCount || "");
                          alert("Could not update reaction: " + _t99.message);
                        case 51:
                          _context103.p = 51;
                          button.disabled = false;
                          return _context103.f(51);
                        case 52:
                          return _context103.a(2);
                      }
                    }, _callee100, null, [[38, 50, 51, 52], [21, 34, 35, 36]]);
                  }));
                  return _handlePostAction.apply(this, arguments);
                };
                handlePostAction = function _handlePostAction2(_x81) {
                  return _handlePostAction.apply(this, arguments);
                };
                _openPostLikers = function _openPostLikers3() {
                  _openPostLikers = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee99(postId) {
                    var dialog, status, list, likes, pageSize, offset, _yield$_supabase$from25, data, error, uniqueLikes, userIds, profiles, profileMap, others, _batches, i, followStatusNotice, loadEdges, following, followers, _yield$Promise$all1, _yield$Promise$all10, _t93, _t94;
                    return _regenerator().w(function (_context102) {
                      while (1) switch (_context102.p = _context102.n) {
                        case 0:
                          dialog = $("postLikersDialog");
                          status = $("postLikersStatus");
                          list = $("postLikersList");
                          status.textContent = translate("Loading...");
                          list.replaceChildren();
                          if (!dialog.open) dialog.showModal();
                          _context102.p = 1;
                          likes = [];
                          pageSize = 500;
                          offset = 0;
                        case 2:
                          _context102.n = 3;
                          return _supabase.from("post_reactions").select("user_id, created_at").eq("post_id", postId).eq("reaction", "❤️").order("created_at", {
                            ascending: false
                          }).range(offset, offset + pageSize - 1);
                        case 3:
                          _yield$_supabase$from25 = _context102.v;
                          data = _yield$_supabase$from25.data;
                          error = _yield$_supabase$from25.error;
                          if (!error) {
                            _context102.n = 4;
                            break;
                          }
                          throw error;
                        case 4:
                          likes.push(...(data || []));
                          if (!(!data || data.length < pageSize)) {
                            _context102.n = 5;
                            break;
                          }
                          return _context102.a(3, 6);
                        case 5:
                          offset += pageSize;
                          _context102.n = 2;
                          break;
                        case 6:
                          uniqueLikes = [...new Map(likes.filter(row => row.user_id).map(row => [row.user_id, row])).values()];
                          userIds = uniqueLikes.map(row => row.user_id);
                          _context102.n = 7;
                          return loadProfilesByIds(userIds);
                        case 7:
                          profiles = _context102.v;
                          profileMap = new Map((profiles || []).map(profile => [profile.id, profile]));
                          others = userIds.filter(id => id !== currentUser.id);
                          _batches = [];
                          for (i = 0; i < others.length; i += 100) _batches.push(others.slice(i, i + 100));
                          followStatusNotice = "";
                          loadEdges = /*#__PURE__*/function () {
                            var _ref47 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee98(selectedColumn, peerColumn) {
                              var results, failed;
                              return _regenerator().w(function (_context101) {
                                while (1) switch (_context101.n) {
                                  case 0:
                                    _context101.n = 1;
                                    return Promise.all(_batches.map(batch => _supabase.from("follows").select(selectedColumn).eq(peerColumn === "following_id" ? "follower_id" : "following_id", currentUser.id).in(peerColumn, batch)));
                                  case 1:
                                    results = _context101.v;
                                    failed = results.find(result => result.error);
                                    if (!failed) {
                                      _context101.n = 2;
                                      break;
                                    }
                                    throw failed.error;
                                  case 2:
                                    return _context101.a(2, new Set(results.flatMap(result => (result.data || []).map(edge => edge[selectedColumn]))));
                                }
                              }, _callee98);
                            }));
                            return function loadEdges(_x87, _x88) {
                              return _ref47.apply(this, arguments);
                            };
                          }();
                          following = /* @__PURE__ */new Set();
                          followers = /* @__PURE__ */new Set();
                          if (!_batches.length) {
                            _context102.n = 11;
                            break;
                          }
                          _context102.p = 8;
                          _context102.n = 9;
                          return Promise.all([loadEdges("following_id", "following_id"), loadEdges("follower_id", "follower_id")]);
                        case 9:
                          _yield$Promise$all1 = _context102.v;
                          _yield$Promise$all10 = _slicedToArray(_yield$Promise$all1, 2);
                          following = _yield$Promise$all10[0];
                          followers = _yield$Promise$all10[1];
                          _context102.n = 11;
                          break;
                        case 10:
                          _context102.p = 10;
                          _t93 = _context102.v;
                          console.warn("Could not read all follow states for the likes list:", _t93);
                          followStatusNotice = translate("Follow status could not be loaded. You can still try to follow someone.");
                        case 11:
                          postLikerState = {
                            postId,
                            rows: uniqueLikes,
                            profiles: profileMap,
                            following,
                            followers
                          };
                          _renderPostLikerRows();
                          status.textContent = followStatusNotice || translate("Chat is available when you follow each other.");
                          _context102.n = 13;
                          break;
                        case 12:
                          _context102.p = 12;
                          _t94 = _context102.v;
                          console.error("Could not load the people who liked this post:", _t94);
                          postLikerState = {
                            postId,
                            rows: [],
                            profiles: /* @__PURE__ */new Map(),
                            following: /* @__PURE__ */new Set(),
                            followers: /* @__PURE__ */new Set()
                          };
                          status.textContent = `${translate("Could not load people who liked this post:")} ${_t94.message}`;
                        case 13:
                          return _context102.a(2);
                      }
                    }, _callee99, null, [[8, 10], [1, 12]]);
                  }));
                  return _openPostLikers.apply(this, arguments);
                };
                openPostLikers = function _openPostLikers2(_x80) {
                  return _openPostLikers.apply(this, arguments);
                };
                _restoreOfflinePostDraft = function _restoreOfflinePostDr2() {
                  _restoreOfflinePostDraft = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee97() {
                    var draft;
                    return _regenerator().w(function (_context100) {
                      while (1) switch (_context100.n) {
                        case 0:
                          if (currentUser) {
                            _context100.n = 1;
                            break;
                          }
                          return _context100.a(2);
                        case 1:
                          _context100.n = 2;
                          return readSnapshot(snapshotKey(currentUser.id, "post-draft"));
                        case 2:
                          draft = _context100.v;
                          if (draft) {
                            _context100.n = 3;
                            break;
                          }
                          return _context100.a(2);
                        case 3:
                          $("postText").value = draft.caption || "";
                          $("postAudience").value = ["school", "people", "world"].includes(draft.audience) ? draft.audience : "school";
                          selectedPostMediaFiles = Array.isArray(draft.files) ? draft.files : [];
                          renderPostMediaPreviews();
                          updatePostAudienceNote();
                          $("discardPostDraft").hidden = false;
                          setStatus("postStatus", "Your saved draft is ready in Create a post.");
                        case 4:
                          return _context100.a(2);
                      }
                    }, _callee97);
                  }));
                  return _restoreOfflinePostDraft.apply(this, arguments);
                };
                restoreOfflinePostDraft = function _restoreOfflinePostDr() {
                  return _restoreOfflinePostDraft.apply(this, arguments);
                };
                _saveOfflinePostDraft = function _saveOfflinePostDraft3() {
                  _saveOfflinePostDraft = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee96(caption, files, audience) {
                    var saved;
                    return _regenerator().w(function (_context99) {
                      while (1) switch (_context99.n) {
                        case 0:
                          if (currentUser) {
                            _context99.n = 1;
                            break;
                          }
                          return _context99.a(2, false);
                        case 1:
                          _context99.n = 2;
                          return saveSnapshot(snapshotKey(currentUser.id, "post-draft"), {
                            caption,
                            files,
                            audience
                          });
                        case 2:
                          saved = _context99.v;
                          if (saved) {
                            $("discardPostDraft").hidden = false;
                            setStatus("postStatus", "Draft saved on this phone. Tap Publish when the connection is available.", "success");
                          } else {
                            setStatus("postStatus", "This phone could not save the draft. Keep this page open and try again.", "error");
                          }
                          return _context99.a(2, saved);
                      }
                    }, _callee96);
                  }));
                  return _saveOfflinePostDraft.apply(this, arguments);
                };
                saveOfflinePostDraft = function _saveOfflinePostDraft2(_x75, _x76, _x77) {
                  return _saveOfflinePostDraft.apply(this, arguments);
                };
                _notifyAlreadyAllowed = function _notifyAlreadyAllowed3() {
                  _notifyAlreadyAllowed = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee95() {
                    var _yield$__vitePreload8, LocalNotifications, checked, _t92;
                    return _regenerator().w(function (_context98) {
                      while (1) switch (_context98.p = _context98.n) {
                        case 0:
                          _context98.p = 0;
                          _context98.n = 1;
                          return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee94() {
                            var _yield$module$import2, LocalNotifications;
                            return _regenerator().w(function (_context97) {
                              while (1) switch (_context97.n) {
                                case 0:
                                  _context97.n = 1;
                                  return module.import('./esm-legacy-BmVS3Q1V.js');
                                case 1:
                                  _yield$module$import2 = _context97.v;
                                  LocalNotifications = _yield$module$import2.LocalNotifications;
                                  return _context97.a(2, {
                                    LocalNotifications
                                  });
                              }
                            }, _callee94);
                          })), false              ? __VITE_PRELOAD__ : void 0);
                        case 1:
                          _yield$__vitePreload8 = _context98.v;
                          LocalNotifications = _yield$__vitePreload8.LocalNotifications;
                          _context98.n = 2;
                          return LocalNotifications.checkPermissions();
                        case 2:
                          checked = _context98.v;
                          return _context98.a(2, checked.display === "granted");
                        case 3:
                          _context98.p = 3;
                          _t92 = _context98.v;
                          return _context98.a(2, true);
                      }
                    }, _callee95, null, [[0, 3]]);
                  }));
                  return _notifyAlreadyAllowed.apply(this, arguments);
                };
                notifyAlreadyAllowed = function _notifyAlreadyAllowed2() {
                  return _notifyAlreadyAllowed.apply(this, arguments);
                };
                _openCallFromNativeLaunch = function _openCallFromNativeLa2() {
                  _openCallFromNativeLaunch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee93() {
                    var target, params;
                    return _regenerator().w(function (_context96) {
                      while (1) switch (_context96.n) {
                        case 0:
                          _context96.n = 1;
                          return callWatchLaunchTarget();
                        case 1:
                          target = _context96.v;
                          if (!(!(target !== null && target !== void 0 && target.callId) && !(target !== null && target !== void 0 && target.chatPeerId))) {
                            _context96.n = 2;
                            break;
                          }
                          return _context96.a(2);
                        case 2:
                          params = new URLSearchParams();
                          if (target.callId) params.set("call", target.callId);
                          if (target.peerId) params.set("peer", target.peerId);
                          if (target.chatPeerId) params.set("chat", target.chatPeerId);
                          window.location.href = `/messages.html?${params.toString()}`;
                        case 3:
                          return _context96.a(2);
                      }
                    }, _callee93);
                  }));
                  return _openCallFromNativeLaunch.apply(this, arguments);
                };
                openCallFromNativeLaunch = function _openCallFromNativeLa() {
                  return _openCallFromNativeLaunch.apply(this, arguments);
                };
                _startApp = function _startApp3() {
                  _startApp = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee92(user, {
                    offline = false
                  } = {}) {
                    var readerOnly, initialLoads, profileLoad, error, _document$querySelect, noteDraft;
                    return _regenerator().w(function (_context95) {
                      while (1) switch (_context95.n) {
                        case 0:
                          currentUser = user;
                          offlineMode = offline || isServiceRestrictedMode();
                          rememberStoryLink(takeStoryLink());
                          void openCallFromNativeLaunch();
                          rememberOfflineUser(user);
                          setOfflineBanner(offlineMode);
                          appLock === null || appLock === void 0 || appLock.destroy();
                          appLock = initializeAppLock($("biometric-lock-toggle"), currentUser.id);
                          $("biometric-lock-toggle").hidden = false;
                          foldAuth();
                          $("appSection").classList.remove("hidden");
                          document.querySelector(".bottom-nav").hidden = false;
                          $("logoutButton").classList.remove("hidden");
                          readerOnly = accountKind() === "member";
                          adsAccountEligible = !offlineMode && !readerOnly;
                          applyMemberView();
                          syncReelsMode();
                          _context95.n = 1;
                          return Promise.allSettled([loadProfile(), readerOnly ? Promise.resolve(null) : loadStories(), readerOnly || offlineMode ? Promise.resolve(null) : loadChannels(), readerOnly ? Promise.resolve(null) : loadFeed(), readerOnly || offlineMode ? Promise.resolve(null) : loadNotifications(), readerOnly || offlineMode ? Promise.resolve(null) : loadChatUnreadCount(), readerOnly ? Promise.resolve(null) : loadProgrammeCatalogue()]);
                        case 1:
                          initialLoads = _context95.v;
                          profileLoad = initialLoads[0];
                          if (!(profileLoad.status === "fulfilled")) {
                            _context95.n = 2;
                            break;
                          }
                          _context95.n = 2;
                          return syncOfflineProfile();
                        case 2:
                          void ensureStaffAccess();
                          if (readerOnly) applyMemberView();
                          if (profileLoad.status === "rejected") {
                            error = profileLoad.reason;
                            console.error("Signed in, but profile setup did not finish:", error);
                            setStatus("profileStatus", "You are signed in, but your profile could not load: " + ((error === null || error === void 0 ? void 0 : error.message) || "Unknown error") + " If the message mentions a table, policy, or permission, ask the app owner to apply database/RUN_ALL.sql in Supabase.", "error");
                          }
                          void refreshBulletin();
                          if (!readerOnly && !offlineMode) startLiveHomeUpdates();
                          if (["#profile", "#stories", "#bulletin"].includes(window.location.hash)) {
                            (_document$querySelect = document.querySelector(window.location.hash)) === null || _document$querySelect === void 0 || _document$querySelect.scrollIntoView({
                              behavior: "smooth"
                            });
                          }
                          noteDraft = localStorage.getItem("campus-connect-note-draft");
                          if (noteDraft) {
                            localStorage.removeItem("campus-connect-note-draft");
                            openStoryForm("text");
                            $("storyText").value = noteDraft;
                          }
                          _context95.n = 3;
                          return restoreOfflinePostDraft();
                        case 3:
                          return _context95.a(2, profileLoad.status === "fulfilled");
                      }
                    }, _callee92);
                  }));
                  return _startApp.apply(this, arguments);
                };
                startApp = function _startApp2(_x74) {
                  return _startApp.apply(this, arguments);
                };
                _copyFeesField = function _copyFeesField3() {
                  _copyFeesField = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee91(field) {
                    var value, _t91;
                    return _regenerator().w(function (_context93) {
                      while (1) switch (_context93.p = _context93.n) {
                        case 0:
                          value = field.value.trim();
                          if (value) {
                            _context93.n = 1;
                            break;
                          }
                          setStatus("feesStatus", translate("Type the number first, then copy it."), "error");
                          return _context93.a(2);
                        case 1:
                          _context93.p = 1;
                          _context93.n = 2;
                          return navigator.clipboard.writeText(value);
                        case 2:
                          setStatus("feesStatus", translate("Copied. Paste it into the payment app."), "success");
                          _context93.n = 4;
                          break;
                        case 3:
                          _context93.p = 3;
                          _t91 = _context93.v;
                          console.warn("Campus Connect could not copy the payment detail:", _t91);
                          setStatus("feesStatus", `${translate("Copy it by hand:")} ${value}`, "error");
                        case 4:
                          return _context93.a(2);
                      }
                    }, _callee91, null, [[1, 3]]);
                  }));
                  return _copyFeesField.apply(this, arguments);
                };
                copyFeesField = function _copyFeesField2(_x73) {
                  return _copyFeesField.apply(this, arguments);
                };
                _copyMpesaNumber = function _copyMpesaNumber3() {
                  _copyMpesaNumber = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee90(number, copiedMessage, fallbackMessage) {
                    var _t90;
                    return _regenerator().w(function (_context92) {
                      while (1) switch (_context92.p = _context92.n) {
                        case 0:
                          _context92.p = 0;
                          _context92.n = 1;
                          return navigator.clipboard.writeText(number);
                        case 1:
                          setStatus("mpesaStatus", copiedMessage, "success");
                          _context92.n = 3;
                          break;
                        case 2:
                          _context92.p = 2;
                          _t90 = _context92.v;
                          console.warn("Campus Connect could not copy the M-Pesa number:", _t90);
                          setStatus("mpesaStatus", fallbackMessage, "error");
                        case 3:
                          return _context92.a(2);
                      }
                    }, _callee90, null, [[0, 2]]);
                  }));
                  return _copyMpesaNumber.apply(this, arguments);
                };
                copyMpesaNumber = function _copyMpesaNumber2(_x70, _x71, _x72) {
                  return _copyMpesaNumber.apply(this, arguments);
                };
                _loadChannels = function _loadChannels3() {
                  _loadChannels = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee89() {
                    var list, _yield$Promise$all9, _yield$Promise$all0, channelsResult, membersResult, channels, joined, visible, rows, _yield$_supabase$from24, data, latest, unread, seen, _iterator37, _step37, row, cards, empty, _t89;
                    return _regenerator().w(function (_context91) {
                      while (1) switch (_context91.p = _context91.n) {
                        case 0:
                          list = $("channelsList");
                          if (!(!list || !currentUser)) {
                            _context91.n = 1;
                            break;
                          }
                          return _context91.a(2);
                        case 1:
                          if (!(offlineMode || isServiceRestrictedMode())) {
                            _context91.n = 2;
                            break;
                          }
                          return _context91.a(2);
                        case 2:
                          _context91.p = 2;
                          _context91.n = 3;
                          return Promise.all([_supabase.from("communities").select("id, owner_id, name, description, kind, created_at").eq("kind", "channel").order("created_at", {
                            ascending: false
                          }).limit(60), _supabase.from("community_members").select("community_id").eq("user_id", currentUser.id)]);
                        case 3:
                          _yield$Promise$all9 = _context91.v;
                          _yield$Promise$all0 = _slicedToArray(_yield$Promise$all9, 2);
                          channelsResult = _yield$Promise$all0[0];
                          membersResult = _yield$Promise$all0[1];
                          if (!channelsResult.error) {
                            _context91.n = 5;
                            break;
                          }
                          if (!isMissingSchemaObject(channelsResult.error)) {
                            _context91.n = 4;
                            break;
                          }
                          list.replaceChildren();
                          return _context91.a(2);
                        case 4:
                          throw channelsResult.error;
                        case 5:
                          channels = channelsResult.data || [];
                          joined = new Set((membersResult.data || []).map(row => row.community_id));
                          visible = [...channels.filter(channel => joined.has(channel.id)), ...channels.filter(channel => !joined.has(channel.id))];
                          rows = [];
                          if (!visible.length) {
                            _context91.n = 7;
                            break;
                          }
                          _context91.n = 6;
                          return _supabase.from("community_messages").select("community_id, content, created_at").in("community_id", visible.map(channel => channel.id)).order("created_at", {
                            ascending: false
                          }).limit(400);
                        case 6:
                          _yield$_supabase$from24 = _context91.v;
                          data = _yield$_supabase$from24.data;
                          rows = data || [];
                        case 7:
                          latest = /* @__PURE__ */new Map();
                          unread = /* @__PURE__ */new Map();
                          seen = readChannelSeen();
                          _iterator37 = _createForOfIteratorHelper(rows);
                          try {
                            for (_iterator37.s(); !(_step37 = _iterator37.n()).done;) {
                              row = _step37.value;
                              if (!latest.has(row.community_id)) latest.set(row.community_id, row);
                              if (Date.parse(row.created_at) > Number(seen[row.community_id] || 0)) {
                                unread.set(row.community_id, (unread.get(row.community_id) || 0) + 1);
                              }
                            }
                          } catch (err) {
                            _iterator37.e(err);
                          } finally {
                            _iterator37.f();
                          }
                          cards = visible.map(channel => buildChannelRow(channel, latest.get(channel.id), unread.get(channel.id) || 0));
                          if (!cards.length) {
                            empty = document.createElement("p");
                            empty.className = "channels-empty";
                            empty.textContent = translate("No channels yet. Create one from the Groups tab.");
                            cards.push(empty);
                          }
                          list.replaceChildren(...cards);
                          _context91.n = 9;
                          break;
                        case 8:
                          _context91.p = 8;
                          _t89 = _context91.v;
                          console.error("Could not load channels:", _t89);
                        case 9:
                          return _context91.a(2);
                      }
                    }, _callee89, null, [[2, 8]]);
                  }));
                  return _loadChannels.apply(this, arguments);
                };
                loadChannels = function _loadChannels2() {
                  return _loadChannels.apply(this, arguments);
                };
                _fetchStoryData = function _fetchStoryData3() {
                  _fetchStoryData = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee88() {
                    var _yield$_supabase$from23, data, error, zoneSplit, unavailableMediaCount, decorateStory, rankedStories, storyList, profileLookupError, profiles, authorIds, _yield$_supabase$rpc2, storyAuthors, storyAuthorError, _t88;
                    return _regenerator().w(function (_context90) {
                      while (1) switch (_context90.p = _context90.n) {
                        case 0:
                          _context90.n = 1;
                          return _supabase.from("stories").select("id, user_id, media_url, content, created_at, expires_at").gt("expires_at", (/* @__PURE__ */new Date()).toISOString()).order("created_at", {
                            ascending: false
                          }).limit(200);
                        case 1:
                          _yield$_supabase$from23 = _context90.v;
                          data = _yield$_supabase$from23.data;
                          error = _yield$_supabase$from23.error;
                          if (!error) {
                            _context90.n = 2;
                            break;
                          }
                          throw error;
                        case 2:
                          _context90.n = 3;
                          return splitByZone(data || []);
                        case 3:
                          zoneSplit = _context90.v;
                          unavailableMediaCount = 0;
                          decorateStory = /*#__PURE__*/function () {
                            var _ref45 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee87(story) {
                              var mediaURL, mediaError, _t87;
                              return _regenerator().w(function (_context89) {
                                while (1) switch (_context89.p = _context89.n) {
                                  case 0:
                                    mediaURL = "";
                                    mediaError = false;
                                    _context89.p = 1;
                                    _context89.n = 2;
                                    return resolveCampusMediaUrl(_supabase, story.media_url);
                                  case 2:
                                    mediaURL = _context89.v;
                                    _context89.n = 4;
                                    break;
                                  case 3:
                                    _context89.p = 3;
                                    _t87 = _context89.v;
                                    unavailableMediaCount += 1;
                                    mediaError = true;
                                    console.warn("Status media is unavailable:", story.id, _t87);
                                  case 4:
                                    return _context89.a(2, _objectSpread(_objectSpread({}, story), {}, {
                                      media_source: story.media_url,
                                      media_url: mediaURL,
                                      media_error: mediaError
                                    }));
                                }
                              }, _callee87, null, [[1, 3]]);
                            }));
                            return function decorateStory(_x86) {
                              return _ref45.apply(this, arguments);
                            };
                          }();
                          rankedStories = [...zoneSplit.company.map(story => ({
                            story,
                            zone_rank: 0
                          })), ...zoneSplit.campus.map(story => ({
                            story,
                            zone_rank: 1
                          })), ...zoneSplit.other.map(story => ({
                            story,
                            zone_rank: 2
                          }))];
                          _context90.n = 4;
                          return Promise.all(rankedStories.map(entry => decorateStory(entry.story)));
                        case 4:
                          storyList = _context90.v.map((story, index) => _objectSpread(_objectSpread({}, story), {}, {
                            zone_rank: rankedStories[index].zone_rank
                          }));
                          profileLookupError = null;
                          profiles = [];
                          _context90.p = 5;
                          authorIds = [...new Set(storyList.map(story => story.user_id))];
                          if (!authorIds.length) {
                            _context90.n = 10;
                            break;
                          }
                          _context90.n = 6;
                          return _supabase.rpc("get_story_author_profiles", {
                            p_user_ids: authorIds
                          });
                        case 6:
                          _yield$_supabase$rpc2 = _context90.v;
                          storyAuthors = _yield$_supabase$rpc2.data;
                          storyAuthorError = _yield$_supabase$rpc2.error;
                          if (!(storyAuthorError && isMissingSchemaObject(storyAuthorError))) {
                            _context90.n = 8;
                            break;
                          }
                          _context90.n = 7;
                          return loadProfilesByIds(authorIds);
                        case 7:
                          profiles = _context90.v;
                          _context90.n = 10;
                          break;
                        case 8:
                          if (!storyAuthorError) {
                            _context90.n = 9;
                            break;
                          }
                          throw storyAuthorError;
                        case 9:
                          profiles = storyAuthors || [];
                        case 10:
                          _context90.n = 12;
                          break;
                        case 11:
                          _context90.p = 11;
                          _t88 = _context90.v;
                          profileLookupError = _t88;
                          console.error("Could not load status author profiles:", _t88);
                        case 12:
                          return _context90.a(2, {
                            storyList,
                            profiles: Object.fromEntries((profiles || []).map(profile => [profile.id, profile])),
                            unavailableMediaCount,
                            lookupMessage: profileLookupError ? "Statuses loaded, but some student names could not be loaded: " + profileLookupError.message : "",
                            lookupKind: profileLookupError ? "error" : ""
                          });
                      }
                    }, _callee88, null, [[5, 11]]);
                  }));
                  return _fetchStoryData.apply(this, arguments);
                };
                fetchStoryData = function _fetchStoryData2() {
                  return _fetchStoryData.apply(this, arguments);
                };
                _loadStories = function _loadStories3() {
                  _loadStories = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee86() {
                    var cacheKey, saved, payload, _t85, _t86;
                    return _regenerator().w(function (_context88) {
                      while (1) switch (_context88.p = _context88.n) {
                        case 0:
                          if (!isLoadingStories) {
                            _context88.n = 1;
                            break;
                          }
                          storiesReloadPending = true;
                          return _context88.a(2);
                        case 1:
                          isLoadingStories = true;
                          $("refreshStoriesButton").disabled = true;
                          cacheKey = snapshotKey(currentUser.id, "stories");
                          saved = null;
                          _context88.p = 2;
                          _context88.n = 3;
                          return readSnapshot(cacheKey);
                        case 3:
                          saved = _context88.v;
                          if (saved) {
                            renderStories(saved);
                            setStatus("storyStatus", navigator.onLine ? translate("Updating statuses…") : translate("Offline. Showing the statuses saved on this phone."));
                          }
                          _context88.n = 5;
                          break;
                        case 4:
                          _context88.p = 4;
                          _t85 = _context88.v;
                          console.warn("Could not read saved statuses:", _t85);
                        case 5:
                          if (!(offlineMode || isServiceRestrictedMode())) {
                            _context88.n = 6;
                            break;
                          }
                          setStatus("storyStatus", saved ? translate("Offline. Showing the statuses saved on this phone.") : translate("Statuses saved on this phone will appear here when available."));
                          isLoadingStories = false;
                          $("refreshStoriesButton").disabled = false;
                          return _context88.a(2);
                        case 6:
                          _context88.p = 6;
                          _context88.n = 7;
                          return fetchStoryData();
                        case 7:
                          payload = _context88.v;
                          void saveSnapshot(cacheKey, payload);
                          renderStories(payload);
                          _context88.n = 9;
                          break;
                        case 8:
                          _context88.p = 8;
                          _t86 = _context88.v;
                          if (saved) {
                            setStatus("storyStatus", translate("Offline. Showing the statuses saved on this phone."), "");
                          } else {
                            console.error("Could not load statuses:", _t86);
                            setStatus("storyStatus", "Could not load statuses: " + _t86.message, "error");
                          }
                        case 9:
                          _context88.p = 9;
                          isLoadingStories = false;
                          $("refreshStoriesButton").disabled = false;
                          if (storiesReloadPending && currentUser) {
                            storiesReloadPending = false;
                            void loadStories();
                          }
                          return _context88.f(9);
                        case 10:
                          return _context88.a(2);
                      }
                    }, _callee86, null, [[6, 8, 9, 10], [2, 4]]);
                  }));
                  return _loadStories.apply(this, arguments);
                };
                loadStories = function _loadStories2() {
                  return _loadStories.apply(this, arguments);
                };
                _openStoryViewers = function _openStoryViewers3() {
                  _openStoryViewers = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee85(story) {
                    var dialog, list, status, _yield$_supabase$from22, data, error, views, profiles, profileById, _iterator36, _step36, view, profile, row, avatar, image, details, name, time, _t84;
                    return _regenerator().w(function (_context87) {
                      while (1) switch (_context87.p = _context87.n) {
                        case 0:
                          if (!(!story || story.user_id !== (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id))) {
                            _context87.n = 1;
                            break;
                          }
                          return _context87.a(2);
                        case 1:
                          dialog = $("storyViewersDialog");
                          list = $("storyViewersList");
                          status = $("storyViewersStatus");
                          list.replaceChildren();
                          status.textContent = translate("Loading viewers…");
                          dialog.showModal();
                          _context87.p = 2;
                          _context87.n = 3;
                          return _supabase.from("story_views").select("viewer_id, viewed_at").eq("story_id", story.id).order("viewed_at", {
                            ascending: false
                          });
                        case 3:
                          _yield$_supabase$from22 = _context87.v;
                          data = _yield$_supabase$from22.data;
                          error = _yield$_supabase$from22.error;
                          if (!error) {
                            _context87.n = 4;
                            break;
                          }
                          throw error;
                        case 4:
                          views = data || [];
                          _context87.n = 5;
                          return loadProfilesByIds(views.map(view => view.viewer_id));
                        case 5:
                          profiles = _context87.v;
                          profileById = new Map(profiles.map(profile => [profile.id, profile]));
                          _iterator36 = _createForOfIteratorHelper(views);
                          try {
                            for (_iterator36.s(); !(_step36 = _iterator36.n()).done;) {
                              view = _step36.value;
                              profile = profileById.get(view.viewer_id);
                              row = document.createElement("div");
                              row.className = "story-viewer-row";
                              avatar = document.createElement("span");
                              avatar.className = "story-viewer-avatar";
                              if (profile !== null && profile !== void 0 && profile.avatar_url) {
                                image = document.createElement("img");
                                image.src = profile.avatar_url;
                                image.alt = "";
                                avatar.appendChild(image);
                              } else {
                                avatar.textContent = storyDisplayName(profile).charAt(0).toUpperCase();
                              }
                              details = document.createElement("span");
                              details.className = "story-viewer-details";
                              name = document.createElement("span");
                              name.className = "story-viewer-name";
                              name.textContent = storyDisplayName(profile);
                              time = document.createElement("time");
                              time.className = "story-viewer-time";
                              time.dateTime = view.viewed_at || "";
                              time.textContent = formatStoryViewTime(view.viewed_at);
                              details.append(name, time);
                              row.append(avatar, details);
                              list.appendChild(row);
                            }
                          } catch (err) {
                            _iterator36.e(err);
                          } finally {
                            _iterator36.f();
                          }
                          status.textContent = views.length ? `${views.length} ${translate("views")}` : translate("No one has viewed this status yet.");
                          _context87.n = 7;
                          break;
                        case 6:
                          _context87.p = 6;
                          _t84 = _context87.v;
                          console.warn("Could not load status viewers:", _t84.message);
                          status.textContent = translate("Status viewers are unavailable. Update the app database and try again.");
                        case 7:
                          return _context87.a(2);
                      }
                    }, _callee85, null, [[2, 6]]);
                  }));
                  return _openStoryViewers.apply(this, arguments);
                };
                openStoryViewers = function _openStoryViewers2(_x63) {
                  return _openStoryViewers.apply(this, arguments);
                };
                _loadStoryViewCount = function _loadStoryViewCount3() {
                  _loadStoryViewCount = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee84(story) {
                    var button, countNode, _stories$activeStoryI2, _yield$_supabase$from21, count, error, _stories$activeStoryI3, _t83;
                    return _regenerator().w(function (_context86) {
                      while (1) switch (_context86.p = _context86.n) {
                        case 0:
                          button = $("storyViewersButton");
                          countNode = $("storyViewersCount");
                          if (!(!button || !countNode || story.user_id !== (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id))) {
                            _context86.n = 1;
                            break;
                          }
                          return _context86.a(2);
                        case 1:
                          _context86.p = 1;
                          _context86.n = 2;
                          return _supabase.from("story_views").select("viewer_id", {
                            count: "exact",
                            head: true
                          }).eq("story_id", story.id);
                        case 2:
                          _yield$_supabase$from21 = _context86.v;
                          count = _yield$_supabase$from21.count;
                          error = _yield$_supabase$from21.error;
                          if (!error) {
                            _context86.n = 3;
                            break;
                          }
                          throw error;
                        case 3:
                          if (((_stories$activeStoryI2 = stories[activeStoryIndex]) === null || _stories$activeStoryI2 === void 0 ? void 0 : _stories$activeStoryI2.id) === story.id) {
                            countNode.textContent = String(count || 0);
                            button.setAttribute("aria-label", `${translate("Viewed by")} ${count || 0}`);
                          }
                          _context86.n = 5;
                          break;
                        case 4:
                          _context86.p = 4;
                          _t83 = _context86.v;
                          console.warn("Could not load status view count:", _t83.message);
                          if (((_stories$activeStoryI3 = stories[activeStoryIndex]) === null || _stories$activeStoryI3 === void 0 ? void 0 : _stories$activeStoryI3.id) === story.id) countNode.textContent = "0";
                        case 5:
                          return _context86.a(2);
                      }
                    }, _callee84, null, [[1, 4]]);
                  }));
                  return _loadStoryViewCount.apply(this, arguments);
                };
                loadStoryViewCount = function _loadStoryViewCount2(_x62) {
                  return _loadStoryViewCount.apply(this, arguments);
                };
                _recordStoryView = function _recordStoryView3() {
                  _recordStoryView = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee83(story) {
                    var _yield$_supabase$from20, error, _t82;
                    return _regenerator().w(function (_context85) {
                      while (1) switch (_context85.p = _context85.n) {
                        case 0:
                          if (!(!currentUser || !(story !== null && story !== void 0 && story.id) || story.user_id === currentUser.id || storyViewsRecorded.has(story.id) || !navigator.onLine)) {
                            _context85.n = 1;
                            break;
                          }
                          return _context85.a(2);
                        case 1:
                          _context85.p = 1;
                          _context85.n = 2;
                          return _supabase.from("story_views").upsert({
                            story_id: story.id,
                            viewer_id: currentUser.id
                          }, {
                            onConflict: "story_id,viewer_id",
                            ignoreDuplicates: true
                          });
                        case 2:
                          _yield$_supabase$from20 = _context85.v;
                          error = _yield$_supabase$from20.error;
                          if (!error) {
                            _context85.n = 3;
                            break;
                          }
                          throw error;
                        case 3:
                          storyViewsRecorded.add(story.id);
                          _context85.n = 5;
                          break;
                        case 4:
                          _context85.p = 4;
                          _t82 = _context85.v;
                          console.warn("Could not save status view:", _t82.message);
                        case 5:
                          return _context85.a(2);
                      }
                    }, _callee83, null, [[1, 4]]);
                  }));
                  return _recordStoryView.apply(this, arguments);
                };
                recordStoryView = function _recordStoryView2(_x61) {
                  return _recordStoryView.apply(this, arguments);
                };
                _shareStatus = function _shareStatus3() {
                  _shareStatus = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee82() {
                    var _story$profile2, _story$profile3;
                    var story, link, shareData, _t81;
                    return _regenerator().w(function (_context84) {
                      while (1) switch (_context84.p = _context84.n) {
                        case 0:
                          story = stories[activeStoryIndex];
                          if (story) {
                            _context84.n = 1;
                            break;
                          }
                          return _context84.a(2);
                        case 1:
                          link = `${publicAppBase()}/#story-${story.id}`;
                          shareData = {
                            title: ((_story$profile2 = story.profile) === null || _story$profile2 === void 0 ? void 0 : _story$profile2.full_name) || ((_story$profile3 = story.profile) === null || _story$profile3 === void 0 ? void 0 : _story$profile3.username) || translate("Campus Connect status"),
                            text: translate("View this status on Campus Connect"),
                            url: link
                          };
                          _context84.p = 2;
                          if (!Capacitor.isNativePlatform()) {
                            _context84.n = 4;
                            break;
                          }
                          _context84.n = 3;
                          return Share.share(_objectSpread(_objectSpread({}, shareData), {}, {
                            dialogTitle: translate("Share status")
                          }));
                        case 3:
                          _context84.n = 7;
                          break;
                        case 4:
                          if (!navigator.share) {
                            _context84.n = 6;
                            break;
                          }
                          _context84.n = 5;
                          return navigator.share(shareData);
                        case 5:
                          _context84.n = 7;
                          break;
                        case 6:
                          _context84.n = 7;
                          return copyStatusLink(link);
                        case 7:
                          _context84.n = 10;
                          break;
                        case 8:
                          _context84.p = 8;
                          _t81 = _context84.v;
                          if (!((_t81 === null || _t81 === void 0 ? void 0 : _t81.name) === "AbortError")) {
                            _context84.n = 9;
                            break;
                          }
                          return _context84.a(2);
                        case 9:
                          console.warn("Campus Connect could not share this status:", _t81);
                          _context84.n = 10;
                          return copyStatusLink(link);
                        case 10:
                          return _context84.a(2);
                      }
                    }, _callee82, null, [[2, 8]]);
                  }));
                  return _shareStatus.apply(this, arguments);
                };
                shareStatus = function _shareStatus2() {
                  return _shareStatus.apply(this, arguments);
                };
                _copyStatusLink = function _copyStatusLink3() {
                  _copyStatusLink = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee81(link = "") {
                    var story, word, copied, footer, line, _t80;
                    return _regenerator().w(function (_context83) {
                      while (1) switch (_context83.p = _context83.n) {
                        case 0:
                          story = stories[activeStoryIndex];
                          if (story) {
                            _context83.n = 1;
                            break;
                          }
                          return _context83.a(2);
                        case 1:
                          link || (link = `${publicAppBase()}/#story-${story.id}`);
                          word = translate("Link to this status copied.");
                          copied = false;
                          _context83.p = 2;
                          _context83.n = 3;
                          return navigator.clipboard.writeText(link);
                        case 3:
                          copied = true;
                          _context83.n = 5;
                          break;
                        case 4:
                          _context83.p = 4;
                          _t80 = _context83.v;
                          console.warn("Campus Connect could not copy the status link:", _t80);
                          window.prompt(translate("Copy this app link and share it:"), link);
                        case 5:
                          if (copied) {
                            _context83.n = 6;
                            break;
                          }
                          return _context83.a(2);
                        case 6:
                          setStatus("storyStatus", word, "success");
                          footer = $("storyFooter");
                          line = $("storyReplyStatus");
                          if (line && footer && !footer.hidden) {
                            line.textContent = word;
                            window.setTimeout(() => {
                              line.textContent = "";
                            }, 2500);
                          }
                        case 7:
                          return _context83.a(2);
                      }
                    }, _callee81, null, [[2, 4]]);
                  }));
                  return _copyStatusLink.apply(this, arguments);
                };
                copyStatusLink = function _copyStatusLink2() {
                  return _copyStatusLink.apply(this, arguments);
                };
                _sendStoryReply = function _sendStoryReply3() {
                  _sendStoryReply = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee80(event) {
                    var story, input, status, text, sendButton, statusContext, payload, _yield$_supabase$from19, error;
                    return _regenerator().w(function (_context82) {
                      while (1) switch (_context82.n) {
                        case 0:
                          event.preventDefault();
                          story = stories[activeStoryIndex];
                          input = $("storyReplyInput");
                          status = $("storyReplyStatus");
                          if (!(!story || story.user_id === currentUser.id || !input)) {
                            _context82.n = 1;
                            break;
                          }
                          return _context82.a(2);
                        case 1:
                          text = input.value.trim();
                          if (text) {
                            _context82.n = 2;
                            break;
                          }
                          return _context82.a(2);
                        case 2:
                          sendButton = $("storyReplySend");
                          if (sendButton) sendButton.disabled = true;
                          if (status) status.textContent = "";
                          statusContext = storyReplyContext(story);
                          payload = {
                            sender_id: currentUser.id,
                            receiver_id: story.user_id,
                            content: text
                          };
                          if (statusContext) payload.reply_preview = statusContext;
                          _context82.n = 3;
                          return _supabase.from("messages").insert(payload);
                        case 3:
                          _yield$_supabase$from19 = _context82.v;
                          error = _yield$_supabase$from19.error;
                          if (sendButton) sendButton.disabled = false;
                          if (!error) {
                            _context82.n = 4;
                            break;
                          }
                          console.error("Could not send status reply:", error.message);
                          status.textContent = statusContext && isMissingSchemaObject(error) ? translate("Status replies need a database update before they can link to the status.") : translate("Could not send your reply.");
                          return _context82.a(2);
                        case 4:
                          input.value = "";
                          if (status) status.textContent = translate("Reply sent.");
                          window.setTimeout(() => {
                            if (status) status.textContent = "";
                          }, 2500);
                          void announcePush(_supabase, {
                            toUser: story.user_id,
                            title: (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.full_name) || (currentUser === null || currentUser === void 0 ? void 0 : currentUser.username) || "Campus Connect",
                            text: statusContext ? `${translate("In reply to your status")}: ${statusContext.text}` : text,
                            thread: currentUser.id
                          });
                        case 5:
                          return _context82.a(2);
                      }
                    }, _callee80);
                  }));
                  return _sendStoryReply.apply(this, arguments);
                };
                sendStoryReply = function _sendStoryReply2(_x60) {
                  return _sendStoryReply.apply(this, arguments);
                };
                _setStoryReaction = function _setStoryReaction3() {
                  _setStoryReaction = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee79(emoji) {
                    var story, _yield$_supabase$from17, deleteError, _yield$_supabase$from18, insertError, row, _t79;
                    return _regenerator().w(function (_context81) {
                      while (1) switch (_context81.p = _context81.n) {
                        case 0:
                          story = stories[activeStoryIndex];
                          if (!(!story || story.user_id === currentUser.id || storyReactionBusy)) {
                            _context81.n = 1;
                            break;
                          }
                          return _context81.a(2);
                        case 1:
                          storyReactionBusy = true;
                          _context81.p = 2;
                          _context81.n = 3;
                          return _supabase.from("story_reactions").delete().eq("story_id", story.id).eq("user_id", currentUser.id);
                        case 3:
                          _yield$_supabase$from17 = _context81.v;
                          deleteError = _yield$_supabase$from17.error;
                          if (!deleteError) {
                            _context81.n = 4;
                            break;
                          }
                          throw deleteError;
                        case 4:
                          if (!(myStoryEmoji !== emoji)) {
                            _context81.n = 6;
                            break;
                          }
                          _context81.n = 5;
                          return _supabase.from("story_reactions").insert({
                            story_id: story.id,
                            user_id: currentUser.id,
                            emoji
                          });
                        case 5:
                          _yield$_supabase$from18 = _context81.v;
                          insertError = _yield$_supabase$from18.error;
                          if (!insertError) {
                            _context81.n = 6;
                            break;
                          }
                          throw insertError;
                        case 6:
                          _context81.n = 7;
                          return _supabase.from("story_likes").delete().eq("story_id", story.id).eq("user_id", currentUser.id);
                        case 7:
                          _context81.n = 9;
                          break;
                        case 8:
                          _context81.p = 8;
                          _t79 = _context81.v;
                          console.error("Could not save the story reaction:", _t79.message);
                        case 9:
                          row = $("storyReactionRow");
                          if (row) row.hidden = true;
                          storyReactionBusy = false;
                          void refreshStoryFooter(story);
                        case 10:
                          return _context81.a(2);
                      }
                    }, _callee79, null, [[2, 8]]);
                  }));
                  return _setStoryReaction.apply(this, arguments);
                };
                setStoryReaction = function _setStoryReaction2(_x59) {
                  return _setStoryReaction.apply(this, arguments);
                };
                _toggleStoryLike = function _toggleStoryLike3() {
                  _toggleStoryLike = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee78() {
                    var story, button, wasLiked, _ref44, error, _t78;
                    return _regenerator().w(function (_context80) {
                      while (1) switch (_context80.n) {
                        case 0:
                          story = stories[activeStoryIndex];
                          if (!(!story || story.user_id === currentUser.id || storyLikeBusy)) {
                            _context80.n = 1;
                            break;
                          }
                          return _context80.a(2);
                        case 1:
                          button = $("storyLikeButton");
                          storyLikeBusy = true;
                          if (button) button.disabled = true;
                          wasLiked = button === null || button === void 0 ? void 0 : button.classList.contains("liked");
                          if (!wasLiked) {
                            _context80.n = 3;
                            break;
                          }
                          _context80.n = 2;
                          return _supabase.from("story_likes").delete().eq("story_id", story.id).eq("user_id", currentUser.id);
                        case 2:
                          _t78 = _context80.v;
                          _context80.n = 5;
                          break;
                        case 3:
                          _context80.n = 4;
                          return _supabase.from("story_likes").insert({
                            story_id: story.id,
                            user_id: currentUser.id
                          });
                        case 4:
                          _t78 = _context80.v;
                        case 5:
                          _ref44 = _t78;
                          error = _ref44.error;
                          if (error) console.error("Could not update status like:", error.message);
                          if (button) button.disabled = false;
                          storyLikeBusy = false;
                          void refreshStoryFooter(story);
                        case 6:
                          return _context80.a(2);
                      }
                    }, _callee78);
                  }));
                  return _toggleStoryLike.apply(this, arguments);
                };
                toggleStoryLike = function _toggleStoryLike2() {
                  return _toggleStoryLike.apply(this, arguments);
                };
                _refreshStoryFooter = function _refreshStoryFooter3() {
                  _refreshStoryFooter = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee77(story) {
                    var _stories$activeStoryI;
                    var footer, isOwnStory, input, status, reactionRow, _yield$Promise$all7, _yield$Promise$all8, _yield$Promise$all8$, data, error, _yield$Promise$all8$2, reactionData, reactionError, likes, reactions, _iterator34, _step34, button, people, _iterator35, _step35, row, liked, likeButton, count;
                    return _regenerator().w(function (_context79) {
                      while (1) switch (_context79.n) {
                        case 0:
                          footer = $("storyFooter");
                          if (footer) {
                            _context79.n = 1;
                            break;
                          }
                          return _context79.a(2);
                        case 1:
                          isOwnStory = story.user_id === currentUser.id;
                          footer.hidden = false;
                          $("storyViewersButton").hidden = !isOwnStory;
                          $("storyLikeButton").hidden = isOwnStory;
                          $("storyReactButton").hidden = isOwnStory;
                          $("storyReplyForm").hidden = isOwnStory;
                          $("storyShareButton").hidden = isOwnStory;
                          document.querySelectorAll(".story-quick-reaction").forEach(button => {
                            button.hidden = isOwnStory;
                          });
                          if (!isOwnStory) {
                            _context79.n = 2;
                            break;
                          }
                          void loadStoryViewCount(story);
                          return _context79.a(2);
                        case 2:
                          input = $("storyReplyInput");
                          if (input) input.value = "";
                          status = $("storyReplyStatus");
                          if (status) status.textContent = "";
                          reactionRow = $("storyReactionRow");
                          if (reactionRow) reactionRow.hidden = true;
                          _context79.n = 3;
                          return Promise.all([_supabase.from("story_likes").select("user_id").eq("story_id", story.id), _supabase.from("story_reactions").select("user_id, emoji").eq("story_id", story.id)]);
                        case 3:
                          _yield$Promise$all7 = _context79.v;
                          _yield$Promise$all8 = _slicedToArray(_yield$Promise$all7, 2);
                          _yield$Promise$all8$ = _yield$Promise$all8[0];
                          data = _yield$Promise$all8$.data;
                          error = _yield$Promise$all8$.error;
                          _yield$Promise$all8$2 = _yield$Promise$all8[1];
                          reactionData = _yield$Promise$all8$2.data;
                          reactionError = _yield$Promise$all8$2.error;
                          if (!(((_stories$activeStoryI = stories[activeStoryIndex]) === null || _stories$activeStoryI === void 0 ? void 0 : _stories$activeStoryI.id) !== story.id)) {
                            _context79.n = 4;
                            break;
                          }
                          return _context79.a(2);
                        case 4:
                          if (!error) {
                            _context79.n = 5;
                            break;
                          }
                          console.error("Could not load status likes:", error.message);
                          return _context79.a(2);
                        case 5:
                          likes = data || [];
                          reactions = reactionError ? [] : reactionData || [];
                          myStoryEmoji = (reactions.find(row => row.user_id === currentUser.id) || {}).emoji || "";
                          _iterator34 = _createForOfIteratorHelper(reactionRow ? Array.from(reactionRow.children) : []);
                          try {
                            for (_iterator34.s(); !(_step34 = _iterator34.n()).done;) {
                              button = _step34.value;
                              button.classList.toggle("mine", button.dataset.emoji === myStoryEmoji);
                            }
                          } catch (err) {
                            _iterator34.e(err);
                          } finally {
                            _iterator34.f();
                          }
                          people = new Set(likes.map(row => row.user_id));
                          _iterator35 = _createForOfIteratorHelper(reactions);
                          try {
                            for (_iterator35.s(); !(_step35 = _iterator35.n()).done;) {
                              row = _step35.value;
                              people.add(row.user_id);
                            }
                          } catch (err) {
                            _iterator35.e(err);
                          } finally {
                            _iterator35.f();
                          }
                          liked = likes.some(row => row.user_id === currentUser.id) || Boolean(myStoryEmoji);
                          likeButton = $("storyLikeButton");
                          if (likeButton) {
                            likeButton.classList.toggle("liked", liked);
                            likeButton.setAttribute("aria-pressed", liked ? "true" : "false");
                          }
                          count = $("storyLikeCount");
                          if (count) count.textContent = people.size ? String(people.size) : "";
                        case 6:
                          return _context79.a(2);
                      }
                    }, _callee77);
                  }));
                  return _refreshStoryFooter.apply(this, arguments);
                };
                refreshStoryFooter = function _refreshStoryFooter2(_x58) {
                  return _refreshStoryFooter.apply(this, arguments);
                };
                _deleteFeedPost = function _deleteFeedPost3() {
                  _deleteFeedPost = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee76(postId) {
                    var _yield$_supabase$from16, error;
                    return _regenerator().w(function (_context78) {
                      while (1) switch (_context78.n) {
                        case 0:
                          if (window.confirm("Delete this post and its comments? This cannot be undone.")) {
                            _context78.n = 1;
                            break;
                          }
                          return _context78.a(2);
                        case 1:
                          _context78.n = 2;
                          return _supabase.from("posts").delete().eq("id", postId).eq("user_id", currentUser.id);
                        case 2:
                          _yield$_supabase$from16 = _context78.v;
                          error = _yield$_supabase$from16.error;
                          if (!error) {
                            _context78.n = 3;
                            break;
                          }
                          throw error;
                        case 3:
                          _context78.n = 4;
                          return loadFeed();
                        case 4:
                          return _context78.a(2);
                      }
                    }, _callee76);
                  }));
                  return _deleteFeedPost.apply(this, arguments);
                };
                deleteFeedPost = function _deleteFeedPost2(_x57) {
                  return _deleteFeedPost.apply(this, arguments);
                };
                _shareFeedPost = function _shareFeedPost3() {
                  _shareFeedPost = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee75(postId, author, text, audience = "") {
                    var title, shareText, url, _t76, _t77;
                    return _regenerator().w(function (_context77) {
                      while (1) switch (_context77.p = _context77.n) {
                        case 0:
                          title = `${author || translate("Student")} · Campus Connect`;
                          shareText = shareCaptionWithBrand(author, text);
                          url = postShareUrl(postId, audience);
                          if (!Capacitor.isNativePlatform()) {
                            _context77.n = 4;
                            break;
                          }
                          _context77.p = 1;
                          _context77.n = 2;
                          return Share.share({
                            title,
                            text: shareText,
                            url,
                            dialogTitle: translate("Share post")
                          });
                        case 2:
                          return _context77.a(2);
                        case 3:
                          _context77.p = 3;
                          _t76 = _context77.v;
                          console.warn("Android share sheet was not used:", _t76);
                        case 4:
                          if (!navigator.share) {
                            _context77.n = 9;
                            break;
                          }
                          _context77.p = 5;
                          _context77.n = 6;
                          return navigator.share({
                            title,
                            text: shareText,
                            url
                          });
                        case 6:
                          return _context77.a(2);
                        case 7:
                          _context77.p = 7;
                          _t77 = _context77.v;
                          if (!((_t77 === null || _t77 === void 0 ? void 0 : _t77.name) === "AbortError")) {
                            _context77.n = 8;
                            break;
                          }
                          return _context77.a(2);
                        case 8:
                          console.warn("Share sheet was not used:", _t77);
                        case 9:
                          copyPostLink(postId, audience);
                        case 10:
                          return _context77.a(2);
                      }
                    }, _callee75, null, [[5, 7], [1, 3]]);
                  }));
                  return _shareFeedPost.apply(this, arguments);
                };
                shareFeedPost = function _shareFeedPost2(_x54, _x55, _x56) {
                  return _shareFeedPost.apply(this, arguments);
                };
                _writeVideoPosterToCache = function _writeVideoPosterToCa2() {
                  _writeVideoPosterToCache = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee74(file, postId) {
                    var dataUrl, result;
                    return _regenerator().w(function (_context76) {
                      while (1) switch (_context76.n) {
                        case 0:
                          _context76.n = 1;
                          return new Promise((resolve, reject) => {
                            var reader = new FileReader();
                            reader.onload = () => resolve(String(reader.result || "").split(",")[1] || "");
                            reader.onerror = () => reject(reader.error || new Error("Could not prepare the video preview."));
                            reader.readAsDataURL(file);
                          });
                        case 1:
                          dataUrl = _context76.v;
                          if (dataUrl) {
                            _context76.n = 2;
                            break;
                          }
                          throw new Error("Could not prepare the video preview image.");
                        case 2:
                          _context76.n = 3;
                          return CampusShareFiles.writePoster({
                            fileName: `post-${postId}.jpg`,
                            data: dataUrl
                          });
                        case 3:
                          result = _context76.v;
                          if (result !== null && result !== void 0 && result.uri) {
                            _context76.n = 4;
                            break;
                          }
                          throw new Error("Could not prepare the video preview image.");
                        case 4:
                          return _context76.a(2, result.uri);
                      }
                    }, _callee74);
                  }));
                  return _writeVideoPosterToCache.apply(this, arguments);
                };
                writeVideoPosterToCache = function _writeVideoPosterToCa(_x52, _x53) {
                  return _writeVideoPosterToCache.apply(this, arguments);
                };
                _createVideoSharePreview = function _createVideoSharePrev2() {
                  _createVideoSharePreview = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee73(postId, audience) {
                    var card, sourceVideo, source, video, scale, canvas, frameWidth, frameHeight, footerHeight, context, blob, _t75;
                    return _regenerator().w(function (_context75) {
                      while (1) switch (_context75.p = _context75.n) {
                        case 0:
                          if (!(audience !== "world" || !currentUser)) {
                            _context75.n = 1;
                            break;
                          }
                          return _context75.a(2, "");
                        case 1:
                          card = document.getElementById(`post-${postId}`) || document.getElementById(`reel-${postId}`);
                          sourceVideo = card === null || card === void 0 ? void 0 : card.querySelector("video");
                          source = (sourceVideo === null || sourceVideo === void 0 ? void 0 : sourceVideo.currentSrc) || (sourceVideo === null || sourceVideo === void 0 ? void 0 : sourceVideo.dataset.mediaSource) || (sourceVideo === null || sourceVideo === void 0 ? void 0 : sourceVideo.src) || "";
                          if (!(!source || /^(?:private-media|view-once-media):/i.test(source))) {
                            _context75.n = 2;
                            break;
                          }
                          return _context75.a(2, "");
                        case 2:
                          video = document.createElement("video");
                          video.crossOrigin = "anonymous";
                          video.muted = true;
                          video.playsInline = true;
                          video.preload = "auto";
                          _context75.p = 3;
                          _context75.n = 4;
                          return new Promise((resolve, reject) => {
                            var timeout = window.setTimeout(() => reject(new Error("Video preview timed out")), 1e4);
                            var done = error => {
                              window.clearTimeout(timeout);
                              video.removeEventListener("loadeddata", onLoaded);
                              video.removeEventListener("error", onError);
                              error ? reject(error) : resolve();
                            };
                            var onLoaded = () => done();
                            var onError = () => done(new Error("Could not read this video for a preview"));
                            video.addEventListener("loadeddata", onLoaded, {
                              once: true
                            });
                            video.addEventListener("error", onError, {
                              once: true
                            });
                            video.src = source;
                          });
                        case 4:
                          if (!(video.videoWidth < 2 || video.videoHeight < 2)) {
                            _context75.n = 5;
                            break;
                          }
                          return _context75.a(2, "");
                        case 5:
                          scale = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight));
                          canvas = document.createElement("canvas");
                          frameWidth = Math.max(2, Math.round(video.videoWidth * scale));
                          frameHeight = Math.max(2, Math.round(video.videoHeight * scale));
                          footerHeight = Math.max(72, Math.round(frameWidth * 0.105));
                          canvas.width = frameWidth;
                          canvas.height = frameHeight + footerHeight;
                          context = canvas.getContext("2d", {
                            alpha: false
                          });
                          if (context) {
                            _context75.n = 6;
                            break;
                          }
                          return _context75.a(2, "");
                        case 6:
                          context.fillStyle = "#090b14";
                          context.fillRect(0, 0, canvas.width, canvas.height);
                          context.drawImage(video, 0, 0, frameWidth, frameHeight);
                          context.fillStyle = "#090b14";
                          context.fillRect(0, frameHeight, canvas.width, footerHeight);
                          context.fillStyle = "#ffffff";
                          context.textAlign = "center";
                          context.textBaseline = "middle";
                          context.font = `700 ${Math.max(22, Math.round(frameWidth * 0.045))}px system-ui, sans-serif`;
                          context.fillText("campus-connect.com", canvas.width / 2, frameHeight + footerHeight / 2, canvas.width - 32);
                          _context75.n = 7;
                          return new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.84));
                        case 7:
                          blob = _context75.v;
                          if (blob) {
                            _context75.n = 8;
                            break;
                          }
                          return _context75.a(2, "");
                        case 8:
                          return _context75.a(2, new File([blob], `post-${postId}-preview.jpg`, {
                            type: "image/jpeg"
                          }));
                        case 9:
                          _context75.p = 9;
                          _t75 = _context75.v;
                          console.warn("Could not create a video share preview:", _t75);
                          return _context75.a(2, "");
                        case 10:
                          _context75.p = 10;
                          video.pause();
                          video.removeAttribute("src");
                          video.load();
                          return _context75.f(10);
                        case 11:
                          return _context75.a(2);
                      }
                    }, _callee73, null, [[3, 9, 10, 11]]);
                  }));
                  return _createVideoSharePreview.apply(this, arguments);
                };
                createVideoSharePreview = function _createVideoSharePrev(_x50, _x51) {
                  return _createVideoSharePreview.apply(this, arguments);
                };
                _downloadCampusMedia = function _downloadCampusMedia3() {
                  _downloadCampusMedia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee72(url, author, isVideo, statusId) {
                    var notify, result, detail;
                    return _regenerator().w(function (_context74) {
                      while (1) switch (_context74.n) {
                        case 0:
                          notify = (message, tone) => {
                            if (statusId) setStatus(statusId, message, tone);
                          };
                          if (url) {
                            _context74.n = 1;
                            break;
                          }
                          notify(translate("There is nothing to download here."), "error");
                          return _context74.a(2);
                        case 1:
                          notify(translate("Saving to your device..."), "");
                          _context74.n = 2;
                          return saveMediaToPhone(url, {
                            filename: mediaFileName(url, author, isVideo)
                          });
                        case 2:
                          result = _context74.v;
                          detail = result.ok || !result.detail ? "" : ` ${result.detail}`;
                          notify(translate(result.ok ? saveResultMessage(result.mode) : result.message) + detail, result.ok ? "success" : "error");
                        case 3:
                          return _context74.a(2);
                      }
                    }, _callee72);
                  }));
                  return _downloadCampusMedia.apply(this, arguments);
                };
                downloadCampusMedia = function _downloadCampusMedia2(_x46, _x47, _x48, _x49) {
                  return _downloadCampusMedia.apply(this, arguments);
                };
                _uploadMedia = function _uploadMedia3() {
                  _uploadMedia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee71(file, onProgress, bucketName = "campus-media", statusId = "postStatus") {
                    var prepared, uploadSource, uploadFile;
                    return _regenerator().w(function (_context73) {
                      while (1) switch (_context73.n) {
                        case 0:
                          _context73.n = 1;
                          return prepareVideoForUpload(file, {
                            onStage: (stage, ratio) => {
                              if (stage === "loading") {
                                setStatus(statusId, translate("Getting the video converter ready..."));
                                return;
                              }
                              setStatus(statusId, `${translate("Converting your video so every phone can play it")} ${Math.round(ratio * 100)}%`);
                            }
                          });
                        case 1:
                          prepared = _context73.v;
                          if (prepared.warning) setStatus(statusId, translate(prepared.warning), "error");
                          uploadSource = prepared.file;
                          if (!(isVideoFile(uploadSource) && bucketName === "campus-media")) {
                            _context73.n = 3;
                            break;
                          }
                          setStatus(statusId, translate("Adding the Campus Connect mark to your video…"));
                          _context73.n = 2;
                          return watermarkPostVideo(uploadSource, {}, ratio => {
                            setStatus(statusId, `${translate("Adding the Campus Connect mark to your video…")} ${Math.round(ratio * 100)}%`);
                          });
                        case 2:
                          uploadSource = _context73.v;
                        case 3:
                          _context73.n = 4;
                          return prepareImageForUpload(uploadSource);
                        case 4:
                          uploadFile = _context73.v;
                          if (!(bucketName === "avatars" && uploadFile.size > 10 * 1024 * 1024)) {
                            _context73.n = 5;
                            break;
                          }
                          throw new Error("This picture is still larger than 10 MB after compression. Choose a smaller image.");
                        case 5:
                          return _context73.a(2, uploadCampusMedia(_supabase, currentUser.id, uploadFile, onProgress, bucketName));
                      }
                    }, _callee71);
                  }));
                  return _uploadMedia.apply(this, arguments);
                };
                uploadMedia = function _uploadMedia2(_x44, _x45) {
                  return _uploadMedia.apply(this, arguments);
                };
                _validateMediaFile = function _validateMediaFile3() {
                  _validateMediaFile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee70(file) {
                    return _regenerator().w(function (_context72) {
                      while (1) switch (_context72.n) {
                        case 0:
                          return _context72.a(2, validateCampusMedia(file));
                      }
                    }, _callee70);
                  }));
                  return _validateMediaFile.apply(this, arguments);
                };
                validateMediaFile = function _validateMediaFile2(_x43) {
                  return _validateMediaFile.apply(this, arguments);
                };
                _checkFoundItems = function _checkFoundItems3() {
                  _checkFoundItems = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee69({
                    announce = false
                  } = {}) {
                    var rows, foundKindLabel, module$1, unseen, banner, first, label, fresh, _yield$__vitePreload7, notifyIncomingMessage, _t74;
                    return _regenerator().w(function (_context71) {
                      while (1) switch (_context71.p = _context71.n) {
                        case 0:
                          if (!(!currentUser || accountKind() === "member")) {
                            _context71.n = 1;
                            break;
                          }
                          return _context71.a(2);
                        case 1:
                          rows = null;
                          foundKindLabel = null;
                          _context71.p = 2;
                          _context71.n = 3;
                          return __vitePreload(() => module.import('./found-items-legacy-bdrhU5fN.js').then(n => n.N), false              ? __VITE_PRELOAD__ : void 0);
                        case 3:
                          module$1 = _context71.v;
                          foundKindLabel = module$1.foundKindLabel;
                          _context71.n = 4;
                          return module$1.loadMyFoundItems(_supabase);
                        case 4:
                          rows = _context71.v;
                          _context71.n = 6;
                          break;
                        case 5:
                          _context71.p = 5;
                          _t74 = _context71.v;
                          console.warn("Found documents are unavailable:", _t74);
                          return _context71.a(2);
                        case 6:
                          unseen = (rows || []).filter(row => !row.owner_seen_at && row.status !== "returned");
                          banner = $("foundNotice");
                          banner.hidden = !unseen.length;
                          if (unseen.length) {
                            _context71.n = 7;
                            break;
                          }
                          return _context71.a(2);
                        case 7:
                          first = unseen[0];
                          label = translate(foundKindLabel(first.kind));
                          $("foundNoticeText").textContent = unseen.length > 1 ? translate("Some things of yours were found") : translate("Something of yours was found");
                          $("foundNoticeNote").textContent = `${label} · ${first.place}`;
                          if (announce) {
                            _context71.n = 8;
                            break;
                          }
                          return _context71.a(2);
                        case 8:
                          fresh = unseen.filter(row => !foundAlertIds.has(row.item_id));
                          fresh.forEach(row => foundAlertIds.add(row.item_id));
                          if (fresh.length) {
                            _context71.n = 9;
                            break;
                          }
                          return _context71.a(2);
                        case 9:
                          _context71.n = 10;
                          return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee68() {
                            var _yield$module$import$6, notifyIncomingMessage;
                            return _regenerator().w(function (_context70) {
                              while (1) switch (_context70.n) {
                                case 0:
                                  _context70.n = 1;
                                  return module.import('./chat-organize-legacy-BeIhyliL.js').then(n => n.aK);
                                case 1:
                                  _yield$module$import$6 = _context70.v;
                                  notifyIncomingMessage = _yield$module$import$6.notifyIncomingMessage;
                                  return _context70.a(2, {
                                    notifyIncomingMessage
                                  });
                              }
                            }, _callee68);
                          })), false              ? __VITE_PRELOAD__ : void 0);
                        case 10:
                          _yield$__vitePreload7 = _context71.v;
                          notifyIncomingMessage = _yield$__vitePreload7.notifyIncomingMessage;
                          void Promise.all(fresh.map(row => notifyIncomingMessage({
                            peerId: `found-${row.item_id}`,
                            title: translate("Something of yours was found"),
                            body: `${translate(foundKindLabel(row.kind))} · ${row.place}`,
                            unread: fresh.length
                          })));
                        case 11:
                          return _context71.a(2);
                      }
                    }, _callee69, null, [[2, 5]]);
                  }));
                  return _checkFoundItems.apply(this, arguments);
                };
                checkFoundItems = function _checkFoundItems2() {
                  return _checkFoundItems.apply(this, arguments);
                };
                _loadNotifications = function _loadNotifications3() {
                  _loadNotifications = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee67() {
                    var _yield$_supabase$from15, notifications, error, items, unreadCount, _t73;
                    return _regenerator().w(function (_context69) {
                      while (1) switch (_context69.p = _context69.n) {
                        case 0:
                          if (!(!currentUser || offlineMode || isServiceRestrictedMode())) {
                            _context69.n = 1;
                            break;
                          }
                          return _context69.a(2);
                        case 1:
                          if (!isLoadingNotifications) {
                            _context69.n = 2;
                            break;
                          }
                          notificationsReloadPending = true;
                          return _context69.a(2);
                        case 2:
                          isLoadingNotifications = true;
                          _context69.p = 3;
                        case 4:
                          notificationsReloadPending = false;
                          _context69.n = 5;
                          return _supabase.from("notifications").select("id, actor_id, kind, post_id, created_at, is_read").order("created_at", {
                            ascending: false
                          }).limit(30);
                        case 5:
                          _yield$_supabase$from15 = _context69.v;
                          notifications = _yield$_supabase$from15.data;
                          error = _yield$_supabase$from15.error;
                          if (!error) {
                            _context69.n = 6;
                            break;
                          }
                          throw error;
                        case 6:
                          items = notifications || [];
                          unreadCount = items.filter(item => !item.is_read).length;
                          if (unreadCount) {
                            void _supabase.rpc("mark_notifications_read");
                          }
                        case 7:
                          if (notificationsReloadPending) {
                            _context69.n = 4;
                            break;
                          }
                        case 8:
                          _context69.n = 10;
                          break;
                        case 9:
                          _context69.p = 9;
                          _t73 = _context69.v;
                          console.error("Could not load notifications:", _t73);
                          setStatus("notificationStatus", "Could not load notifications: " + _t73.message, "error");
                        case 10:
                          _context69.p = 10;
                          isLoadingNotifications = false;
                          if (notificationsReloadPending && currentUser) {
                            notificationsReloadPending = false;
                            void loadNotifications();
                          }
                          return _context69.f(10);
                        case 11:
                          return _context69.a(2);
                      }
                    }, _callee67, null, [[3, 9, 10, 11]]);
                  }));
                  return _loadNotifications.apply(this, arguments);
                };
                loadNotifications = function _loadNotifications2() {
                  return _loadNotifications.apply(this, arguments);
                };
                _loadReactionRows = function _loadReactionRows3() {
                  _loadReactionRows = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee66(postIds) {
                    var pageSize, reactionMap, offset, _yield$_supabase$from14, data, error, page, _iterator33, _step33, row, key, existing;
                    return _regenerator().w(function (_context68) {
                      while (1) switch (_context68.n) {
                        case 0:
                          pageSize = 1e3;
                          reactionMap = /* @__PURE__ */new Map();
                          offset = 0;
                        case 1:
                          _context68.n = 2;
                          return _supabase.from("post_reactions").select("post_id, user_id, reaction").in("post_id", postIds).order("post_id").order("user_id").range(offset, offset + pageSize - 1);
                        case 2:
                          _yield$_supabase$from14 = _context68.v;
                          data = _yield$_supabase$from14.data;
                          error = _yield$_supabase$from14.error;
                          if (!error) {
                            _context68.n = 3;
                            break;
                          }
                          throw error;
                        case 3:
                          page = data || [];
                          _iterator33 = _createForOfIteratorHelper(page);
                          try {
                            for (_iterator33.s(); !(_step33 = _iterator33.n()).done;) {
                              row = _step33.value;
                              key = `${row.post_id}:${row.reaction}`;
                              existing = reactionMap.get(key);
                              if (existing) {
                                existing.reaction_count += 1;
                                if (row.user_id === currentUser.id) existing.my_reaction = row.reaction;
                              } else {
                                reactionMap.set(key, {
                                  post_id: row.post_id,
                                  reaction: row.reaction,
                                  reaction_count: 1,
                                  my_reaction: row.user_id === currentUser.id ? row.reaction : null
                                });
                              }
                            }
                          } catch (err) {
                            _iterator33.e(err);
                          } finally {
                            _iterator33.f();
                          }
                          if (!(page.length < pageSize)) {
                            _context68.n = 4;
                            break;
                          }
                          return _context68.a(2, [...reactionMap.values()]);
                        case 4:
                          offset += pageSize;
                          _context68.n = 1;
                          break;
                        case 5:
                          return _context68.a(2);
                      }
                    }, _callee66);
                  }));
                  return _loadReactionRows.apply(this, arguments);
                };
                loadReactionRows = function _loadReactionRows2(_x42) {
                  return _loadReactionRows.apply(this, arguments);
                };
                _loadOlderPosts = function _loadOlderPosts3() {
                  _loadOlderPosts = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee65() {
                    var page, _t72;
                    return _regenerator().w(function (_context67) {
                      while (1) switch (_context67.p = _context67.n) {
                        case 0:
                          if (!(isLoadingOlderPosts || !feedHasMore || !currentUser)) {
                            _context67.n = 1;
                            break;
                          }
                          return _context67.a(2);
                        case 1:
                          isLoadingOlderPosts = true;
                          updateLoadOlderPostsButton();
                          _context67.p = 2;
                          _context67.n = 3;
                          return fetchFeedData(feedPageOffset);
                        case 3:
                          page = _context67.v;
                          currentFeedData = mergeFeedPage(currentFeedData || {}, page);
                          feedPageOffset += page.posts.length;
                          feedHasMore = page.hasMorePosts;
                          currentFeedData.hasMorePosts = feedHasMore;
                          renderFeed(currentFeedData);
                          void saveSnapshot(snapshotKey(currentUser.id, "feed"), currentFeedData);
                          _context67.n = 5;
                          break;
                        case 4:
                          _context67.p = 4;
                          _t72 = _context67.v;
                          setStatus("feedStatus", "Could not load older posts: " + _t72.message, "error");
                        case 5:
                          _context67.p = 5;
                          isLoadingOlderPosts = false;
                          updateLoadOlderPostsButton();
                          return _context67.f(5);
                        case 6:
                          return _context67.a(2);
                      }
                    }, _callee65, null, [[2, 4, 5, 6]]);
                  }));
                  return _loadOlderPosts.apply(this, arguments);
                };
                loadOlderPosts = function _loadOlderPosts2() {
                  return _loadOlderPosts.apply(this, arguments);
                };
                _fetchFeedData = function _fetchFeedData3() {
                  _fetchFeedData = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee64(offset = 0) {
                    var _yield$_supabase$from12, postRows, error, _yield$_supabase$from13, zoneSplit, decoratePost, _yield$Promise$all3, _yield$Promise$all4, companyPosts, ownPosts, otherPosts, posts, postIds, _yield$Promise$all5, _yield$Promise$all6, reactionsResult, commentsResult, repostsResult, likedPreviewResult, reactionRows, reactionFallbackError, missingSummaryFunction, hasReactionSummary, comments, likedPreviewRows, userIds, profiles, _t71;
                    return _regenerator().w(function (_context66) {
                      while (1) switch (_context66.p = _context66.n) {
                        case 0:
                          _context66.n = 1;
                          return _supabase.from("posts").select("id, user_id, caption, image_url, media_items, created_at, audience").order("created_at", {
                            ascending: false
                          }).range(offset, offset + FEED_PAGE_SIZE - 1);
                        case 1:
                          _yield$_supabase$from12 = _context66.v;
                          postRows = _yield$_supabase$from12.data;
                          error = _yield$_supabase$from12.error;
                          if (!(error && /media_items/i.test(error.message || ""))) {
                            _context66.n = 3;
                            break;
                          }
                          _context66.n = 2;
                          return _supabase.from("posts").select("id, user_id, caption, image_url, created_at, audience").order("created_at", {
                            ascending: false
                          }).range(offset, offset + FEED_PAGE_SIZE - 1);
                        case 2:
                          _yield$_supabase$from13 = _context66.v;
                          postRows = _yield$_supabase$from13.data;
                          error = _yield$_supabase$from13.error;
                        case 3:
                          if (!error) {
                            _context66.n = 4;
                            break;
                          }
                          throw error;
                        case 4:
                          _context66.n = 5;
                          return splitByZone(postRows || []);
                        case 5:
                          zoneSplit = _context66.v;
                          decoratePost = /*#__PURE__*/function () {
                            var _ref41 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee63(post) {
                              var _mediaItems$, _mediaItems$2;
                              var storedItems, sources, mediaItems, _t64, _t65, _t66, _t67, _t68, _t69, _t70;
                              return _regenerator().w(function (_context65) {
                                while (1) switch (_context65.n) {
                                  case 0:
                                    storedItems = Array.isArray(post.media_items) ? post.media_items : [];
                                    sources = storedItems.length ? storedItems.map(item => typeof item === "string" ? item : item.url).filter(Boolean) : post.image_url ? [post.image_url] : [];
                                    _context65.n = 1;
                                    return Promise.all(sources.map(/*#__PURE__*/function () {
                                      var _ref42 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee62(source, index) {
                                        var _t59, _t60, _t61, _t62, _t63;
                                        return _regenerator().w(function (_context64) {
                                          while (1) switch (_context64.n) {
                                            case 0:
                                              _t59 = _objectSpread;
                                              _t60 = _objectSpread({}, typeof storedItems[index] === "object" ? storedItems[index] : {});
                                              _t61 = {};
                                              _t62 = source;
                                              _context64.n = 1;
                                              return resolveCampusMediaUrl(_supabase, source);
                                            case 1:
                                              _t63 = _context64.v;
                                              return _context64.a(2, _t59(_t60, _t61, {
                                                source_url: _t62,
                                                url: _t63
                                              }));
                                          }
                                        }, _callee62);
                                      }));
                                      return function (_x84, _x85) {
                                        return _ref42.apply(this, arguments);
                                      };
                                    }()));
                                  case 1:
                                    mediaItems = _context65.v;
                                    _t64 = _objectSpread;
                                    _t65 = _objectSpread({}, post);
                                    _t66 = {};
                                    _t67 = ((_mediaItems$ = mediaItems[0]) === null || _mediaItems$ === void 0 ? void 0 : _mediaItems$.source_url) || post.image_url;
                                    _t68 = mediaItems;
                                    _t69 = (_mediaItems$2 = mediaItems[0]) === null || _mediaItems$2 === void 0 ? void 0 : _mediaItems$2.url;
                                    if (_t69) {
                                      _context65.n = 3;
                                      break;
                                    }
                                    _context65.n = 2;
                                    return resolveCampusMediaUrl(_supabase, post.image_url);
                                  case 2:
                                    _t69 = _context65.v;
                                  case 3:
                                    _t70 = _t69;
                                    return _context65.a(2, _t64(_t65, _t66, {
                                      media_source: _t67,
                                      media_items: _t68,
                                      image_url: _t70
                                    }));
                                }
                              }, _callee63);
                            }));
                            return function decoratePost(_x83) {
                              return _ref41.apply(this, arguments);
                            };
                          }();
                          _context66.n = 6;
                          return Promise.all([Promise.all(zoneSplit.company.map(decoratePost)), Promise.all(zoneSplit.campus.map(decoratePost)), Promise.all(zoneSplit.other.map(decoratePost))]);
                        case 6:
                          _yield$Promise$all3 = _context66.v;
                          _yield$Promise$all4 = _slicedToArray(_yield$Promise$all3, 3);
                          companyPosts = _yield$Promise$all4[0];
                          ownPosts = _yield$Promise$all4[1];
                          otherPosts = _yield$Promise$all4[2];
                          posts = [...companyPosts, ...ownPosts, ...otherPosts];
                          if (!(posts.length === 0)) {
                            _context66.n = 7;
                            break;
                          }
                          return _context66.a(2, {
                            companyPosts: [],
                            ownPosts: [],
                            otherPosts: [],
                            posts: [],
                            profiles: [],
                            comments: [],
                            reactionRows: [],
                            likedPreviewRows: [],
                            repostRows: [],
                            hasReactionSummary: true,
                            feedStatus: "",
                            feedStatusKind: "",
                            hasMorePosts: false
                          });
                        case 7:
                          postIds = posts.map(post => post.id);
                          _context66.n = 8;
                          return Promise.all([_supabase.rpc("get_post_reaction_summary", {
                            p_post_ids: postIds
                          }), _supabase.from("comments").select("id, post_id, user_id, content, created_at").in("post_id", postIds).order("created_at", {
                            ascending: false
                          }).limit(FEED_PAGE_SIZE * 3), _supabase.from("post_reposts").select("post_id, user_id").in("post_id", postIds), _supabase.from("post_reactions").select("post_id, user_id, created_at").in("post_id", postIds).eq("reaction", "❤️").order("created_at", {
                            ascending: false
                          }).limit(FEED_PAGE_SIZE * 3)]);
                        case 8:
                          _yield$Promise$all5 = _context66.v;
                          _yield$Promise$all6 = _slicedToArray(_yield$Promise$all5, 4);
                          reactionsResult = _yield$Promise$all6[0];
                          commentsResult = _yield$Promise$all6[1];
                          repostsResult = _yield$Promise$all6[2];
                          likedPreviewResult = _yield$Promise$all6[3];
                          if (!commentsResult.error) {
                            _context66.n = 9;
                            break;
                          }
                          throw commentsResult.error;
                        case 9:
                          if (!(repostsResult.error && !isMissingSchemaObject(repostsResult.error))) {
                            _context66.n = 10;
                            break;
                          }
                          throw repostsResult.error;
                        case 10:
                          if (likedPreviewResult.error) {
                            console.warn("Could not load like profile previews:", likedPreviewResult.error);
                          }
                          reactionRows = reactionsResult.data || [];
                          reactionFallbackError = null;
                          if (!reactionsResult.error) {
                            _context66.n = 16;
                            break;
                          }
                          missingSummaryFunction = reactionsResult.error.code === "PGRST202" || reactionsResult.error.code === "42883" || /get_post_reaction_summary.*(not found|schema cache|does not exist)|could not find the function/i.test(reactionsResult.error.message || "");
                          if (!missingSummaryFunction) {
                            _context66.n = 15;
                            break;
                          }
                          console.warn("Reaction summary RPC is not available; loading reaction rows as a compatibility fallback. Apply database/RUN_ALL.sql in Supabase.");
                          _context66.p = 11;
                          _context66.n = 12;
                          return loadReactionRows(postIds);
                        case 12:
                          reactionRows = _context66.v;
                          _context66.n = 14;
                          break;
                        case 13:
                          _context66.p = 13;
                          _t71 = _context66.v;
                          reactionFallbackError = _t71;
                          console.error("Could not load post reactions:", _t71);
                        case 14:
                          _context66.n = 16;
                          break;
                        case 15:
                          reactionFallbackError = reactionsResult.error;
                          console.error("Could not load grouped post reactions:", reactionsResult.error);
                        case 16:
                          hasReactionSummary = !reactionFallbackError;
                          comments = (commentsResult.data || []).reverse();
                          likedPreviewRows = likedPreviewResult.error ? [] : likedPreviewResult.data || [];
                          userIds = [...new Set([...posts.map(post => post.user_id), ...comments.map(comment => comment.user_id), ...likedPreviewRows.map(reaction => reaction.user_id)].filter(Boolean))];
                          _context66.n = 17;
                          return loadProfilesByIds(userIds);
                        case 17:
                          profiles = _context66.v;
                          return _context66.a(2, {
                            companyPosts,
                            ownPosts,
                            otherPosts,
                            posts,
                            profiles: profiles || [],
                            comments,
                            reactionRows,
                            likedPreviewRows,
                            repostRows: repostsResult.error ? [] : repostsResult.data || [],
                            hasReactionSummary,
                            feedStatus: hasReactionSummary ? reactionsResult.error ? "Reaction counts are available using a compatibility fallback. Apply database/RUN_ALL.sql in Supabase for faster grouped counts." : "" : "Posts loaded, but reaction counts are unavailable: " + reactionFallbackError.message + " Apply the latest database/RUN_ALL.sql in Supabase and reload its schema cache.",
                            feedStatusKind: hasReactionSummary ? "" : "error",
                            hasMorePosts: (postRows || []).length === FEED_PAGE_SIZE
                          });
                      }
                    }, _callee64, null, [[11, 13]]);
                  }));
                  return _fetchFeedData.apply(this, arguments);
                };
                fetchFeedData = function _fetchFeedData2() {
                  return _fetchFeedData.apply(this, arguments);
                };
                _loadFeed = function _loadFeed3() {
                  _loadFeed = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee61() {
                    var cacheKey, saved, payload, _t57, _t58;
                    return _regenerator().w(function (_context63) {
                      while (1) switch (_context63.p = _context63.n) {
                        case 0:
                          if (!isLoadingFeed) {
                            _context63.n = 1;
                            break;
                          }
                          feedReloadPending = true;
                          return _context63.a(2);
                        case 1:
                          isLoadingFeed = true;
                          stopFeedVideoPlayback();
                          $("refreshFeedButton").disabled = true;
                          cacheKey = snapshotKey(currentUser.id, "feed");
                          saved = null;
                          _context63.p = 2;
                          _context63.n = 3;
                          return readSnapshot(cacheKey);
                        case 3:
                          saved = _context63.v;
                          if (saved) {
                            currentFeedData = saved;
                            feedPageOffset = Array.isArray(saved.posts) ? saved.posts.length : 0;
                            feedHasMore = saved.hasMorePosts !== false;
                            renderFeed(saved);
                            setStatus("feedStatus", navigator.onLine ? translate("Updating posts…") : translate("Offline. Showing your last saved posts."));
                          } else {
                            currentFeedData = null;
                            feedPageOffset = 0;
                            feedHasMore = false;
                            setStatus("feedStatus", translate("Loading posts…"));
                          }
                          _context63.n = 5;
                          break;
                        case 4:
                          _context63.p = 4;
                          _t57 = _context63.v;
                          console.warn("Could not read the saved feed:", _t57);
                          setStatus("feedStatus", translate("Loading posts…"));
                        case 5:
                          if (!(offlineMode || isServiceRestrictedMode())) {
                            _context63.n = 6;
                            break;
                          }
                          setStatus("feedStatus", saved ? translate("Offline. Showing your last saved posts.") : translate("Posts saved on this phone will appear here when available."));
                          isLoadingFeed = false;
                          $("refreshFeedButton").disabled = false;
                          updateLoadOlderPostsButton();
                          return _context63.a(2);
                        case 6:
                          if (!offlineMode && !isServiceRestrictedMode()) void refreshPromotions();
                          _context63.p = 7;
                          _context63.n = 8;
                          return fetchFeedData(0);
                        case 8:
                          payload = _context63.v;
                          lastFeedRefreshAt = Date.now();
                          currentFeedData = payload;
                          feedPageOffset = payload.posts.length;
                          feedHasMore = payload.hasMorePosts;
                          void saveSnapshot(cacheKey, payload);
                          renderFeed(payload);
                          _context63.n = 10;
                          break;
                        case 9:
                          _context63.p = 9;
                          _t58 = _context63.v;
                          if (saved) {
                            setStatus("feedStatus", translate("Offline. Showing your last saved posts."), "");
                          } else {
                            console.error("Could not load the feed:", _t58);
                            setStatus("feedStatus", "Could not load the feed: " + _t58.message + (String(_t58.message).includes("get_post_reaction_summary") ? " Apply the latest database/RUN_ALL.sql in Supabase." : ""), "error");
                          }
                        case 10:
                          _context63.p = 10;
                          renderCampusZone();
                          isLoadingFeed = false;
                          $("refreshFeedButton").disabled = false;
                          updateLoadOlderPostsButton();
                          if (feedReloadPending && currentUser) {
                            feedReloadPending = false;
                            void loadFeed();
                          }
                          return _context63.f(10);
                        case 11:
                          return _context63.a(2);
                      }
                    }, _callee61, null, [[7, 9, 10, 11], [2, 4]]);
                  }));
                  return _loadFeed.apply(this, arguments);
                };
                loadFeed = function _loadFeed2() {
                  return _loadFeed.apply(this, arguments);
                };
                _refreshPromotionLedger = function _refreshPromotionLedg2() {
                  _refreshPromotionLedger = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee60() {
                    var _yield$loadPromotionL, rows, error;
                    return _regenerator().w(function (_context62) {
                      while (1) switch (_context62.n) {
                        case 0:
                          _context62.n = 1;
                          return loadPromotionLedger();
                        case 1:
                          _yield$loadPromotionL = _context62.v;
                          rows = _yield$loadPromotionL.rows;
                          error = _yield$loadPromotionL.error;
                          renderPromotionLedger(rows, Boolean(error) && isPromotionsMissing());
                        case 2:
                          return _context62.a(2);
                      }
                    }, _callee60);
                  }));
                  return _refreshPromotionLedger.apply(this, arguments);
                };
                refreshPromotionLedger = function _refreshPromotionLedg() {
                  return _refreshPromotionLedger.apply(this, arguments);
                };
                _refreshPromotions = function _refreshPromotions3() {
                  _refreshPromotions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee59() {
                    var box, rows, _iterator32, _step32, row, card, _t56;
                    return _regenerator().w(function (_context61) {
                      while (1) switch (_context61.p = _context61.n) {
                        case 0:
                          box = $("promotedList");
                          box.textContent = "";
                          box.hidden = true;
                          livePromotionRows = [];
                          if (!(!currentUser || accountKind() === "member")) {
                            _context61.n = 1;
                            break;
                          }
                          renderReelPromotions([]);
                          return _context61.a(2);
                        case 1:
                          rows = [];
                          _context61.p = 2;
                          _context61.n = 3;
                          return loadLivePromotions(myCampus());
                        case 3:
                          rows = _context61.v;
                          _context61.n = 5;
                          break;
                        case 4:
                          _context61.p = 4;
                          _t56 = _context61.v;
                          console.warn("Paid placements are unavailable:", _t56);
                          renderReelPromotions([]);
                          return _context61.a(2);
                        case 5:
                          livePromotionRows = rows;
                          _iterator32 = _createForOfIteratorHelper(rows);
                          try {
                            for (_iterator32.s(); !(_step32 = _iterator32.n()).done;) {
                              row = _step32.value;
                              card = document.createElement("article");
                              card.className = "promoted-card";
                              card.innerHTML = promotedCardHTML(row);
                              box.appendChild(card);
                            }
                          } catch (err) {
                            _iterator32.e(err);
                          } finally {
                            _iterator32.f();
                          }
                          box.hidden = rows.length === 0;
                          renderReelPromotions(rows);
                        case 6:
                          return _context61.a(2);
                      }
                    }, _callee59, null, [[2, 4]]);
                  }));
                  return _refreshPromotions.apply(this, arguments);
                };
                refreshPromotions = function _refreshPromotions2() {
                  return _refreshPromotions.apply(this, arguments);
                };
                _refreshBulletin = function _refreshBulletin3() {
                  _refreshBulletin = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee58() {
                    return _regenerator().w(function (_context60) {
                      while (1) switch (_context60.n) {
                        case 0:
                          if (!isServiceRestrictedMode()) {
                            _context60.n = 1;
                            break;
                          }
                          return _context60.a(2);
                        case 1:
                          _context60.n = 2;
                          return renderBulletin({
                            container: $("bulletinBody"),
                            lookupAuthors: loadProfilesByIds,
                            onStatus: (message, kind) => setStatus("bulletinStatus", message, kind),
                            buildMedia: buildBulletinMedia,
                            cache: {
                              read: () => readSnapshot(bulletinCacheKey),
                              save: value => saveSnapshot(bulletinCacheKey, value)
                            }
                          });
                        case 2:
                          return _context60.a(2);
                      }
                    }, _callee58);
                  }));
                  return _refreshBulletin.apply(this, arguments);
                };
                refreshBulletin = function _refreshBulletin2() {
                  return _refreshBulletin.apply(this, arguments);
                };
                _buildBulletinMedia = function _buildBulletinMedia3() {
                  _buildBulletinMedia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee57(source) {
                    var url, holder, isVideo, media;
                    return _regenerator().w(function (_context59) {
                      while (1) switch (_context59.n) {
                        case 0:
                          _context59.n = 1;
                          return resolveCampusMediaUrl(_supabase, source);
                        case 1:
                          url = _context59.v;
                          if (url) {
                            _context59.n = 2;
                            break;
                          }
                          return _context59.a(2, null);
                        case 2:
                          holder = document.createElement("div");
                          holder.className = "bulletin-media-frame";
                          isVideo = isVideoUrl(url) || isVideoUrl(source);
                          media = document.createElement(isVideo ? "video" : "img");
                          media.dataset.mediaSource = source;
                          media.src = url;
                          if (isVideo) {
                            media.controls = true;
                            media.playsInline = true;
                            media.preload = "metadata";
                            holder.className += " post-video-wrap";
                          } else {
                            media.alt = translate("Announcement photo");
                            media.loading = "lazy";
                            media.decoding = "async";
                          }
                          holder.appendChild(media);
                          hydratePostMedia(holder);
                          return _context59.a(2, holder);
                      }
                    }, _callee57);
                  }));
                  return _buildBulletinMedia.apply(this, arguments);
                };
                buildBulletinMedia = function _buildBulletinMedia2(_x40) {
                  return _buildBulletinMedia.apply(this, arguments);
                };
                _splitByZone = function _splitByZone3() {
                  _splitByZone = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee56(rows) {
                    var campus, company, rest, fromCompany, _roster, split, splitCampus, _t54, _t55;
                    return _regenerator().w(function (_context58) {
                      while (1) switch (_context58.n) {
                        case 0:
                          campus = myCampus();
                          company = myCompany();
                          if (!(campusScope() !== "campus" || !campus && !company)) {
                            _context58.n = 1;
                            break;
                          }
                          return _context58.a(2, {
                            company: [],
                            campus: rows,
                            other: []
                          });
                        case 1:
                          rest = rows;
                          fromCompany = [];
                          if (!company) {
                            _context58.n = 3;
                            break;
                          }
                          _context58.n = 2;
                          return loadCompanyRoster(_supabase);
                        case 2:
                          _roster = _context58.v;
                          if (_roster) {
                            split = partitionByCompany(rest, _roster, company);
                            fromCompany = split.own;
                            rest = split.other;
                          }
                        case 3:
                          if (campus) {
                            _context58.n = 4;
                            break;
                          }
                          return _context58.a(2, {
                            company: fromCompany,
                            campus: rest,
                            other: []
                          });
                        case 4:
                          _t54 = partitionByCampus;
                          _t55 = rest;
                          _context58.n = 5;
                          return loadCampusRoster(_supabase);
                        case 5:
                          splitCampus = _t54(_t55, _context58.v, campus);
                          return _context58.a(2, {
                            company: fromCompany,
                            campus: splitCampus.own,
                            other: splitCampus.other
                          });
                      }
                    }, _callee56);
                  }));
                  return _splitByZone.apply(this, arguments);
                };
                splitByZone = function _splitByZone2(_x39) {
                  return _splitByZone.apply(this, arguments);
                };
                _syncOfflineProfile = function _syncOfflineProfile3() {
                  _syncOfflineProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee55() {
                    var profile, _t53;
                    return _regenerator().w(function (_context57) {
                      while (1) switch (_context57.p = _context57.n) {
                        case 0:
                          if (!(!currentUser || !navigator.onLine || profileSyncInProgress)) {
                            _context57.n = 1;
                            break;
                          }
                          return _context57.a(2);
                        case 1:
                          profileSyncInProgress = true;
                          _context57.p = 2;
                          _context57.n = 3;
                          return syncPendingProfile(_supabase, currentUser.id, (file, onProgress) => uploadMedia(file, onProgress), (sent, total) => setStatus("profileStatus", `Syncing profile picture: ${Math.round(sent / total * 100)}%`));
                        case 3:
                          profile = _context57.v;
                          if (profile) {
                            _context57.n = 4;
                            break;
                          }
                          return _context57.a(2);
                        case 4:
                          currentProfile = profile;
                          _context57.n = 5;
                          return loadProfile();
                        case 5:
                          setStatus("profileStatus", "Your saved profile changes are synced.", "success");
                          _context57.n = 7;
                          break;
                        case 6:
                          _context57.p = 6;
                          _t53 = _context57.v;
                          console.error("Could not sync the saved offline profile:", _t53);
                          setStatus("profileStatus", "Your profile changes remain saved on this device. Sync failed: " + _t53.message, "error");
                        case 7:
                          _context57.p = 7;
                          profileSyncInProgress = false;
                          return _context57.f(7);
                        case 8:
                          return _context57.a(2);
                      }
                    }, _callee55, null, [[2, 6, 7, 8]]);
                  }));
                  return _syncOfflineProfile.apply(this, arguments);
                };
                syncOfflineProfile = function _syncOfflineProfile2() {
                  return _syncOfflineProfile.apply(this, arguments);
                };
                _loadProfile = function _loadProfile3() {
                  _loadProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee54() {
                    var _currentUser$user_met26, _currentUser$user_met27;
                    var profileCacheKey, cachedProfile, data, error, _currentUser$user_met9, _currentUser$email, _currentUser$user_met0, _currentUser$user_met1, _currentUser$user_met10, _currentUser$user_met11, _yield$_supabase$from10, _currentUser$user_met12, _currentUser$email2, _currentUser$user_met13, _currentUser$user_met14, _currentUser$user_met15, _currentUser$user_met16, _currentUser$user_met17, _currentUser$email3, _currentUser$user_met18, _currentUser$user_met19, _currentUser$user_met20, _currentUser$user_met21, _currentUser$user_met22, _currentUser$user_met23, _currentUser$user_met24, _currentUser$user_met25, requestedUsername, usernameBase, profileUsername, signupRole, signupGender, profileValues, attempt, _insertError$message, _yield$_supabase$from11, newProfile, insertError, usernameConflict, pending, verifiedEmail, verifiedPhone, avatarPreview, _t52;
                    return _regenerator().w(function (_context56) {
                      while (1) switch (_context56.p = _context56.n) {
                        case 0:
                          profileCacheKey = snapshotKey(currentUser.id, "profile");
                          cachedProfile = null;
                          _context56.p = 1;
                          _context56.n = 2;
                          return readSnapshot(profileCacheKey);
                        case 2:
                          cachedProfile = _context56.v;
                          _context56.n = 4;
                          break;
                        case 3:
                          _context56.p = 3;
                          _t52 = _context56.v;
                          console.warn("Could not read the saved profile:", _t52);
                        case 4:
                          data = null;
                          error = null;
                          if (!(offlineMode || isServiceRestrictedMode())) {
                            _context56.n = 5;
                            break;
                          }
                          currentProfile = cachedProfile || {
                            id: currentUser.id,
                            full_name: ((_currentUser$user_met9 = currentUser.user_metadata) === null || _currentUser$user_met9 === void 0 ? void 0 : _currentUser$user_met9.full_name) || ((_currentUser$email = currentUser.email) === null || _currentUser$email === void 0 ? void 0 : _currentUser$email.split("@")[0]) || "Member",
                            username: ((_currentUser$user_met0 = currentUser.user_metadata) === null || _currentUser$user_met0 === void 0 ? void 0 : _currentUser$user_met0.username) || "",
                            course: ((_currentUser$user_met1 = currentUser.user_metadata) === null || _currentUser$user_met1 === void 0 ? void 0 : _currentUser$user_met1.course) || "",
                            university: ((_currentUser$user_met10 = currentUser.user_metadata) === null || _currentUser$user_met10 === void 0 ? void 0 : _currentUser$user_met10.university) || "",
                            company: ((_currentUser$user_met11 = currentUser.user_metadata) === null || _currentUser$user_met11 === void 0 ? void 0 : _currentUser$user_met11.company) || ""
                          };
                          _context56.n = 7;
                          break;
                        case 5:
                          _context56.n = 6;
                          return _supabase.from("profiles").select("*").eq("id", currentUser.id).maybeSingle();
                        case 6:
                          _yield$_supabase$from10 = _context56.v;
                          data = _yield$_supabase$from10.data;
                          error = _yield$_supabase$from10.error;
                        case 7:
                          if (!(error && isServiceRestrictedError(error))) {
                            _context56.n = 8;
                            break;
                          }
                          currentProfile = cachedProfile || {
                            id: currentUser.id,
                            full_name: ((_currentUser$user_met12 = currentUser.user_metadata) === null || _currentUser$user_met12 === void 0 ? void 0 : _currentUser$user_met12.full_name) || ((_currentUser$email2 = currentUser.email) === null || _currentUser$email2 === void 0 ? void 0 : _currentUser$email2.split("@")[0]) || "Member",
                            username: ((_currentUser$user_met13 = currentUser.user_metadata) === null || _currentUser$user_met13 === void 0 ? void 0 : _currentUser$user_met13.username) || "",
                            course: ((_currentUser$user_met14 = currentUser.user_metadata) === null || _currentUser$user_met14 === void 0 ? void 0 : _currentUser$user_met14.course) || "",
                            university: ((_currentUser$user_met15 = currentUser.user_metadata) === null || _currentUser$user_met15 === void 0 ? void 0 : _currentUser$user_met15.university) || "",
                            company: ((_currentUser$user_met16 = currentUser.user_metadata) === null || _currentUser$user_met16 === void 0 ? void 0 : _currentUser$user_met16.company) || ""
                          };
                          _context56.n = 9;
                          break;
                        case 8:
                          if (!error) {
                            _context56.n = 9;
                            break;
                          }
                          throw error;
                        case 9:
                          if (!(!error && !data && !offlineMode && !isServiceRestrictedMode())) {
                            _context56.n = 23;
                            break;
                          }
                          requestedUsername = (_currentUser$user_met17 = currentUser.user_metadata) === null || _currentUser$user_met17 === void 0 ? void 0 : _currentUser$user_met17.username;
                          usernameBase = typeof requestedUsername === "string" && /^[a-z0-9_]{3,30}$/.test(requestedUsername) ? requestedUsername : (((_currentUser$email3 = currentUser.email) === null || _currentUser$email3 === void 0 ? void 0 : _currentUser$email3.split("@")[0]) || "student").replace(/[^A-Za-z0-9_]/g, "").slice(0, 20) || "student";
                          profileUsername = usernameBase === requestedUsername ? requestedUsername : `${usernameBase}_${currentUser.id.slice(0, 6)}`;
                          signupRole = (_currentUser$user_met18 = currentUser.user_metadata) === null || _currentUser$user_met18 === void 0 ? void 0 : _currentUser$user_met18.requested_role;
                          signupGender = ["male", "female", "other"].includes((_currentUser$user_met19 = currentUser.user_metadata) === null || _currentUser$user_met19 === void 0 ? void 0 : _currentUser$user_met19.gender) ? currentUser.user_metadata.gender : "";
                          profileValues = {
                            id: currentUser.id,
                            full_name: ((_currentUser$user_met20 = currentUser.user_metadata) === null || _currentUser$user_met20 === void 0 ? void 0 : _currentUser$user_met20.full_name) || "Member",
                            course: ((_currentUser$user_met21 = currentUser.user_metadata) === null || _currentUser$user_met21 === void 0 ? void 0 : _currentUser$user_met21.course) || "",
                            university: String(((_currentUser$user_met22 = currentUser.user_metadata) === null || _currentUser$user_met22 === void 0 ? void 0 : _currentUser$user_met22.university) || "").slice(0, 100),
                            company: String(((_currentUser$user_met23 = currentUser.user_metadata) === null || _currentUser$user_met23 === void 0 ? void 0 : _currentUser$user_met23.company) || "").slice(0, 120),
                            company_role: ["director", "staff"].includes((_currentUser$user_met24 = currentUser.user_metadata) === null || _currentUser$user_met24 === void 0 ? void 0 : _currentUser$user_met24.company_role) ? currentUser.user_metadata.company_role : "",
                            gender: signupGender,
                            study_mode: STUDY_MODES.includes((_currentUser$user_met25 = currentUser.user_metadata) === null || _currentUser$user_met25 === void 0 ? void 0 : _currentUser$user_met25.study_mode) ? currentUser.user_metadata.study_mode : "normal",
                            requested_role: signupRole === "lecturer" || signupRole === "security" ? signupRole : ""
                          };
                          attempt = 0;
                        case 10:
                          if (!(attempt < 7)) {
                            _context56.n = 22;
                            break;
                          }
                          _context56.n = 11;
                          return _supabase.from("profiles").insert(_objectSpread(_objectSpread({}, profileValues), {}, {
                            username: profileUsername
                          })).select().single();
                        case 11:
                          _yield$_supabase$from11 = _context56.v;
                          newProfile = _yield$_supabase$from11.data;
                          insertError = _yield$_supabase$from11.error;
                          if (insertError) {
                            _context56.n = 12;
                            break;
                          }
                          currentProfile = newProfile;
                          return _context56.a(3, 22);
                        case 12:
                          if (!isMissingSchemaObject(insertError)) {
                            _context56.n = 18;
                            break;
                          }
                          if (!(profileValues.requested_role !== void 0)) {
                            _context56.n = 13;
                            break;
                          }
                          delete profileValues.requested_role;
                          return _context56.a(3, 21);
                        case 13:
                          if (!(profileValues.gender !== void 0)) {
                            _context56.n = 14;
                            break;
                          }
                          delete profileValues.gender;
                          return _context56.a(3, 21);
                        case 14:
                          if (!(profileValues.study_mode !== void 0)) {
                            _context56.n = 15;
                            break;
                          }
                          delete profileValues.study_mode;
                          return _context56.a(3, 21);
                        case 15:
                          if (!(profileValues.university !== void 0)) {
                            _context56.n = 16;
                            break;
                          }
                          delete profileValues.university;
                          return _context56.a(3, 21);
                        case 16:
                          if (!(profileValues.company_role !== void 0)) {
                            _context56.n = 17;
                            break;
                          }
                          delete profileValues.company_role;
                          return _context56.a(3, 21);
                        case 17:
                          if (!(profileValues.company !== void 0)) {
                            _context56.n = 18;
                            break;
                          }
                          delete profileValues.company;
                          return _context56.a(3, 21);
                        case 18:
                          usernameConflict = insertError.code === "23505" || ((_insertError$message = insertError.message) === null || _insertError$message === void 0 ? void 0 : _insertError$message.toLowerCase().includes("profiles_username_key"));
                          if (!(!usernameConflict || attempt === 4)) {
                            _context56.n = 20;
                            break;
                          }
                          if (!usernameConflict) {
                            _context56.n = 19;
                            break;
                          }
                          throw new Error("Your account is signed in, but a unique username could not be created. Sign out and contact the app owner.");
                        case 19:
                          throw insertError;
                        case 20:
                          profileUsername = `${usernameBase.slice(0, 20)}_${currentUser.id.slice(0, 6)}${attempt ? `_${attempt}` : ""}`;
                        case 21:
                          attempt += 1;
                          _context56.n = 10;
                          break;
                        case 22:
                          _context56.n = 24;
                          break;
                        case 23:
                          if (!error && data) {
                            currentProfile = data;
                          }
                        case 24:
                          _context56.n = 25;
                          return loadPendingProfile(currentUser.id);
                        case 25:
                          pending = _context56.v;
                          if (pending) {
                            Object.assign(currentProfile, pending.profile);
                            if (pendingAvatarPreviewUrl) URL.revokeObjectURL(pendingAvatarPreviewUrl);
                            pendingAvatarPreviewUrl = pending.avatarFile ? URL.createObjectURL(pending.avatarFile) : null;
                            if (pendingAvatarPreviewUrl) currentProfile.avatar_url = pendingAvatarPreviewUrl;
                          } else if (pendingAvatarPreviewUrl) {
                            URL.revokeObjectURL(pendingAvatarPreviewUrl);
                            pendingAvatarPreviewUrl = null;
                          }
                          renderProfileDetails();
                          $("profileName").value = currentProfile.full_name || "";
                          $("profileBio").value = currentProfile.bio || "";
                          $("profileCourse").value = currentProfile.course || "";
                          $("profileStudyMode").value = STUDY_MODES.includes(currentProfile.study_mode) ? currentProfile.study_mode : "normal";
                          syncClassLevelFromProfile();
                          $("profileUniversity").value = currentProfile.university || "";
                          $("profileCompany").value = currentProfile.company || String(((_currentUser$user_met26 = currentUser.user_metadata) === null || _currentUser$user_met26 === void 0 ? void 0 : _currentUser$user_met26.company) || "").slice(0, 120);
                          $("profileCompanyRole").value = currentProfile.company_role || (["director", "staff"].includes((_currentUser$user_met27 = currentUser.user_metadata) === null || _currentUser$user_met27 === void 0 ? void 0 : _currentUser$user_met27.company_role) ? currentUser.user_metadata.company_role : "");
                          renderCampusZone();
                          void fillCompanyOptions();
                          $("profileContactEmail").value = currentProfile.contact_email || currentUser.email || "";
                          $("profileContactPhone").value = currentProfile.contact_phone || currentUser.phone || "";
                          verifiedEmail = String(currentUser.email || "").trim();
                          verifiedPhone = String(currentUser.phone || "").trim();
                          $("signInEmailState").textContent = verifiedEmail ? "Email sign-in: " + verifiedEmail : "No email sign-in is linked yet.";
                          $("signInPhoneState").textContent = verifiedPhone ? "Verified phone sign-in: " + verifiedPhone : "No phone sign-in is linked yet.";
                          $("addSignInEmailFields").hidden = Boolean(verifiedEmail);
                          $("addSignInPhoneFields").hidden = Boolean(verifiedPhone);
                          $("changeSignInPhoneButton").hidden = !verifiedPhone;
                          $("shareProfileEmail").checked = currentProfile.share_email === true;
                          $("shareProfilePhone").checked = currentProfile.share_phone === true;
                          $("discoverProfile").checked = currentProfile.is_discoverable === true;
                          $("allowFollowerStatuses").checked = currentProfile.allow_follower_statuses === true;
                          updateStatusAudienceNote();
                          renderUsernameAndInvite();
                          renderMembership();
                          void loadRegistrationNumber().then(renderYouSetup);
                          avatarPreview = $("profileAvatarPreview");
                          if (pendingAvatarPreviewUrl) {
                            avatarPreview.src = pendingAvatarPreviewUrl;
                            avatarPreview.hidden = false;
                          } else if (currentProfile.avatar_url) {
                            avatarPreview.src = currentProfile.avatar_url;
                            avatarPreview.hidden = false;
                          } else {
                            avatarPreview.removeAttribute("src");
                            avatarPreview.hidden = true;
                          }
                          if (currentProfile !== null && currentProfile !== void 0 && currentProfile.id) void saveSnapshot(profileCacheKey, currentProfile);
                        case 26:
                          return _context56.a(2);
                      }
                    }, _callee54, null, [[1, 3]]);
                  }));
                  return _loadProfile.apply(this, arguments);
                };
                loadProfile = function _loadProfile2() {
                  return _loadProfile.apply(this, arguments);
                };
                _showAdminMember = function _showAdminMember3() {
                  _showAdminMember = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee53(handle) {
                    var box, _i10, _arr6, columns, _yield$_supabase$from1, data, error;
                    return _regenerator().w(function (_context55) {
                      while (1) switch (_context55.n) {
                        case 0:
                          box = $("adminMemberResult");
                          box.hidden = true;
                          _i10 = 0, _arr6 = ["id, username, full_name, role, requested_role, verification_status, study_mode", "id, username, full_name, role, requested_role, verification_status"];
                        case 1:
                          if (!(_i10 < _arr6.length)) {
                            _context55.n = 7;
                            break;
                          }
                          columns = _arr6[_i10];
                          _context55.n = 2;
                          return _supabase.from("profiles").select(columns).eq("username", handle).maybeSingle();
                        case 2:
                          _yield$_supabase$from1 = _context55.v;
                          data = _yield$_supabase$from1.data;
                          error = _yield$_supabase$from1.error;
                          if (error) {
                            _context55.n = 4;
                            break;
                          }
                          if (data) {
                            _context55.n = 3;
                            break;
                          }
                          setStatus("adminStatus", translate("No member has that username."), "error");
                          return _context55.a(2);
                        case 3:
                          setStatus("adminStatus", "");
                          renderAdminMember(data);
                          return _context55.a(2);
                        case 4:
                          if (!columns.includes("study_mode")) {
                            _context55.n = 5;
                            break;
                          }
                          return _context55.a(3, 6);
                        case 5:
                          setStatus("adminStatus", describeAdminError(error), "error");
                          return _context55.a(2);
                        case 6:
                          _i10++;
                          _context55.n = 1;
                          break;
                        case 7:
                          return _context55.a(2);
                      }
                    }, _callee53);
                  }));
                  return _showAdminMember.apply(this, arguments);
                };
                showAdminMember = function _showAdminMember2(_x38) {
                  return _showAdminMember.apply(this, arguments);
                };
                _runAdminAction = function _runAdminAction3() {
                  _runAdminAction = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee52(row, operation, successMessage) {
                    var _iterator30, _step30, _button, _yield$operation, error, _iterator31, _step31, button, _t51;
                    return _regenerator().w(function (_context54) {
                      while (1) switch (_context54.p = _context54.n) {
                        case 0:
                          _iterator30 = _createForOfIteratorHelper(row.querySelectorAll("button"));
                          try {
                            for (_iterator30.s(); !(_step30 = _iterator30.n()).done;) {
                              _button = _step30.value;
                              _button.disabled = true;
                            }
                          } catch (err) {
                            _iterator30.e(err);
                          } finally {
                            _iterator30.f();
                          }
                          _context54.p = 1;
                          _context54.n = 2;
                          return operation();
                        case 2:
                          _yield$operation = _context54.v;
                          error = _yield$operation.error;
                          if (!error) {
                            _context54.n = 3;
                            break;
                          }
                          throw error;
                        case 3:
                          setStatus("adminStatus", successMessage, "success");
                          _context54.n = 4;
                          return loadAdminRequests();
                        case 4:
                          _context54.n = 6;
                          break;
                        case 5:
                          _context54.p = 5;
                          _t51 = _context54.v;
                          console.error("Admin action failed:", _t51);
                          setStatus("adminStatus", describeAdminError(_t51), "error");
                          _iterator31 = _createForOfIteratorHelper(row.querySelectorAll("button"));
                          try {
                            for (_iterator31.s(); !(_step31 = _iterator31.n()).done;) {
                              button = _step31.value;
                              button.disabled = false;
                            }
                          } catch (err) {
                            _iterator31.e(err);
                          } finally {
                            _iterator31.f();
                          }
                        case 6:
                          return _context54.a(2);
                      }
                    }, _callee52, null, [[1, 5]]);
                  }));
                  return _runAdminAction.apply(this, arguments);
                };
                runAdminAction = function _runAdminAction2(_x35, _x36, _x37) {
                  return _runAdminAction.apply(this, arguments);
                };
                _loadAdminRequests = function _loadAdminRequests3() {
                  _loadAdminRequests = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee51() {
                    var list, _yield$_supabase$from0, data, error, _t50;
                    return _regenerator().w(function (_context53) {
                      while (1) switch (_context53.p = _context53.n) {
                        case 0:
                          list = $("pendingMemberList");
                          _context53.p = 1;
                          _context53.n = 2;
                          return _supabase.from("profiles").select("id, username, full_name, course, university, role, requested_role, verification_status, created_at").eq("verification_status", "pending").order("created_at", {
                            ascending: true
                          }).limit(50);
                        case 2:
                          _yield$_supabase$from0 = _context53.v;
                          data = _yield$_supabase$from0.data;
                          error = _yield$_supabase$from0.error;
                          if (!error) {
                            _context53.n = 3;
                            break;
                          }
                          throw error;
                        case 3:
                          adminRequestsLoaded = true;
                          renderAdminRequests(data || []);
                          _context53.n = 5;
                          break;
                        case 4:
                          _context53.p = 4;
                          _t50 = _context53.v;
                          console.error("Could not load role requests:", _t50);
                          list.replaceChildren(_note(isMissingRoleColumns(_t50) ? translate("Run the roles migration in Supabase first.") : describeAdminError(_t50)));
                        case 5:
                          return _context53.a(2);
                      }
                    }, _callee51, null, [[1, 4]]);
                  }));
                  return _loadAdminRequests.apply(this, arguments);
                };
                loadAdminRequests = function _loadAdminRequests2() {
                  return _loadAdminRequests.apply(this, arguments);
                };
                _saveRegistrationNumber = function _saveRegistrationNumb2() {
                  _saveRegistrationNumber = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee50(number) {
                    var _yield$_supabase$from9, error, _t49;
                    return _regenerator().w(function (_context52) {
                      while (1) switch (_context52.p = _context52.n) {
                        case 0:
                          _context52.p = 0;
                          _context52.n = 1;
                          return _supabase.from("student_registrations").upsert({
                            user_id: currentUser.id,
                            registration_number: number
                          }, {
                            onConflict: "user_id"
                          });
                        case 1:
                          _yield$_supabase$from9 = _context52.v;
                          error = _yield$_supabase$from9.error;
                          if (!error) {
                            _context52.n = 2;
                            break;
                          }
                          throw error;
                        case 2:
                          return _context52.a(2, {
                            ok: true,
                            message: translate("Your registration number is saved. Only you and an app admin can see it.")
                          });
                        case 3:
                          _context52.p = 3;
                          _t49 = _context52.v;
                          console.error("Could not save your registration number:", _t49);
                          if (!(_t49.code === "23505")) {
                            _context52.n = 4;
                            break;
                          }
                          return _context52.a(2, {
                            ok: false,
                            message: translate("That registration number already belongs to another account. Check it, or ask an app admin.")
                          });
                        case 4:
                          if (!isMissingSchemaObject(_t49)) {
                            _context52.n = 5;
                            break;
                          }
                          return _context52.a(2, {
                            ok: false,
                            message: translate("Registration numbers are not available yet: run the roles migration in Supabase.")
                          });
                        case 5:
                          return _context52.a(2, {
                            ok: false,
                            message: translate("Could not save your registration number: ") + _t49.message
                          });
                      }
                    }, _callee50, null, [[0, 3]]);
                  }));
                  return _saveRegistrationNumber.apply(this, arguments);
                };
                saveRegistrationNumber = function _saveRegistrationNumb(_x34) {
                  return _saveRegistrationNumber.apply(this, arguments);
                };
                _loadRegistrationNumber = function _loadRegistrationNumb2() {
                  _loadRegistrationNumber = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee49() {
                    var _currentUser$user_met7, _currentUser$user_met8;
                    var input, hint, _currentUser$user_met5, _currentUser$user_met6, localNumber, onAccount, _yield$_supabase$from8, data, error, _t48;
                    return _regenerator().w(function (_context51) {
                      while (1) switch (_context51.p = _context51.n) {
                        case 0:
                          input = $("profileRegistration");
                          hint = $("registrationHint");
                          myRegistrationNumber = "";
                          input.disabled = false;
                          input.value = "";
                          if (!hasNoCampusRole(accountKind())) {
                            _context51.n = 1;
                            break;
                          }
                          input.disabled = true;
                          hint.textContent = translate("Units and timetables belong to students and staff, so an account outside the university has no registration number.");
                          return _context51.a(2);
                        case 1:
                          if (!(offlineMode || isServiceRestrictedMode())) {
                            _context51.n = 2;
                            break;
                          }
                          localNumber = normalizeIdNumber(currentUser === null || currentUser === void 0 || (_currentUser$user_met5 = currentUser.user_metadata) === null || _currentUser$user_met5 === void 0 ? void 0 : _currentUser$user_met5.registration_number) || normalizeIdNumber(currentUser === null || currentUser === void 0 || (_currentUser$user_met6 = currentUser.user_metadata) === null || _currentUser$user_met6 === void 0 ? void 0 : _currentUser$user_met6.staff_id_number) || normalizeIdNumber(currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.registration_number);
                          if (localNumber) showSavedRegistrationNumber(localNumber);else {
                            input.disabled = true;
                            hint.textContent = translate("Your registration details will be checked when the connection is available.");
                          }
                          return _context51.a(2);
                        case 2:
                          hint.textContent = translate("Only you and an app admin can read this. It lets a found ID be matched back to you, and nobody can browse a list of these numbers.");
                          onAccount = normalizeIdNumber(currentUser === null || currentUser === void 0 || (_currentUser$user_met7 = currentUser.user_metadata) === null || _currentUser$user_met7 === void 0 ? void 0 : _currentUser$user_met7.registration_number) || normalizeIdNumber(currentUser === null || currentUser === void 0 || (_currentUser$user_met8 = currentUser.user_metadata) === null || _currentUser$user_met8 === void 0 ? void 0 : _currentUser$user_met8.staff_id_number) || normalizeIdNumber(currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.registration_number);
                          _context51.p = 3;
                          _context51.n = 4;
                          return _supabase.from("student_registrations").select("registration_number").eq("user_id", currentUser.id).maybeSingle();
                        case 4:
                          _yield$_supabase$from8 = _context51.v;
                          data = _yield$_supabase$from8.data;
                          error = _yield$_supabase$from8.error;
                          if (!error) {
                            _context51.n = 5;
                            break;
                          }
                          throw error;
                        case 5:
                          if (data) {
                            _context51.n = 6;
                            break;
                          }
                          if (onAccount) {
                            showSavedRegistrationNumber(onAccount);
                            askSchoolOnly();
                          } else void askForRegistrationNumber();
                          return _context51.a(2);
                        case 6:
                          myRegistrationNumber = data.registration_number;
                          input.value = myRegistrationNumber;
                          input.disabled = true;
                          hint.textContent = translate("Your registration number is saved. Only you and an app admin can see it - ask an admin if it needs correcting.");
                          askSchoolOnly();
                          _context51.n = 9;
                          break;
                        case 7:
                          _context51.p = 7;
                          _t48 = _context51.v;
                          console.error("Could not read your registration number:", _t48);
                          if (!onAccount) {
                            _context51.n = 8;
                            break;
                          }
                          showSavedRegistrationNumber(onAccount);
                          askSchoolOnly();
                          return _context51.a(2);
                        case 8:
                          input.disabled = true;
                          hint.textContent = isMissingSchemaObject(_t48) ? translate("Registration numbers are not available yet: run the roles migration in Supabase.") : translate("Could not read your registration number.");
                          if (isMissingSchemaObject(_t48)) void askForRegistrationNumber();
                        case 9:
                          return _context51.a(2);
                      }
                    }, _callee49, null, [[3, 7]]);
                  }));
                  return _loadRegistrationNumber.apply(this, arguments);
                };
                loadRegistrationNumber = function _loadRegistrationNumb() {
                  return _loadRegistrationNumber.apply(this, arguments);
                };
                _saveUniversity = function _saveUniversity3() {
                  _saveUniversity = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee48(name) {
                    var _yield$_supabase$from7, error, _yield$_supabase$auth21, metaError, _t46, _t47;
                    return _regenerator().w(function (_context50) {
                      while (1) switch (_context50.p = _context50.n) {
                        case 0:
                          _context50.p = 0;
                          _context50.n = 1;
                          return _supabase.from("profiles").update({
                            university: name
                          }).eq("id", currentUser.id);
                        case 1:
                          _yield$_supabase$from7 = _context50.v;
                          error = _yield$_supabase$from7.error;
                          if (!error) {
                            _context50.n = 2;
                            break;
                          }
                          throw error;
                        case 2:
                          currentProfile = _objectSpread(_objectSpread({}, currentProfile), {}, {
                            university: name
                          });
                          return _context50.a(2, {
                            ok: true
                          });
                        case 3:
                          _context50.p = 3;
                          _t46 = _context50.v;
                          if (isMissingSchemaObject(_t46)) {
                            _context50.n = 4;
                            break;
                          }
                          return _context50.a(2, {
                            ok: false,
                            message: (_t46 === null || _t46 === void 0 ? void 0 : _t46.message) || "Unknown error"
                          });
                        case 4:
                          _context50.p = 4;
                          _context50.n = 5;
                          return _supabase.auth.updateUser({
                            data: {
                              university: name
                            }
                          });
                        case 5:
                          _yield$_supabase$auth21 = _context50.v;
                          metaError = _yield$_supabase$auth21.error;
                          if (!metaError) {
                            _context50.n = 6;
                            break;
                          }
                          throw metaError;
                        case 6:
                          currentUser = _objectSpread(_objectSpread({}, currentUser), {}, {
                            user_metadata: _objectSpread(_objectSpread({}, currentUser.user_metadata), {}, {
                              university: name
                            })
                          });
                          return _context50.a(2, {
                            ok: true
                          });
                        case 7:
                          _context50.p = 7;
                          _t47 = _context50.v;
                          return _context50.a(2, {
                            ok: false,
                            message: (_t47 === null || _t47 === void 0 ? void 0 : _t47.message) || "Unknown error"
                          });
                      }
                    }, _callee48, null, [[4, 7], [0, 3]]);
                  }));
                  return _saveUniversity.apply(this, arguments);
                };
                saveUniversity = function _saveUniversity2(_x33) {
                  return _saveUniversity.apply(this, arguments);
                };
                _loadProgrammeCatalogue = function _loadProgrammeCatalog2() {
                  _loadProgrammeCatalogue = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee47() {
                    var _yield$_supabase$from6, data, error;
                    return _regenerator().w(function (_context49) {
                      while (1) switch (_context49.n) {
                        case 0:
                          if (!programmeCatalogue.length) {
                            _context49.n = 1;
                            break;
                          }
                          syncClassLevelFromProfile();
                          return _context49.a(2);
                        case 1:
                          if (!(offlineMode || isServiceRestrictedMode())) {
                            _context49.n = 2;
                            break;
                          }
                          return _context49.a(2);
                        case 2:
                          _context49.n = 3;
                          return _supabase.from("programmes").select("id, school, name, level, max_year").order("school", {
                            ascending: true
                          }).order("name", {
                            ascending: true
                          }).limit(300);
                        case 3:
                          _yield$_supabase$from6 = _context49.v;
                          data = _yield$_supabase$from6.data;
                          error = _yield$_supabase$from6.error;
                          if (!(error || !(data !== null && data !== void 0 && data.length))) {
                            _context49.n = 4;
                            break;
                          }
                          return _context49.a(2);
                        case 4:
                          programmeCatalogue = data;
                          $("class-level-fields").hidden = false;
                          renderProgrammeOptions();
                          syncClassLevelFromProfile();
                        case 5:
                          return _context49.a(2);
                      }
                    }, _callee47);
                  }));
                  return _loadProgrammeCatalogue.apply(this, arguments);
                };
                loadProgrammeCatalogue = function _loadProgrammeCatalog() {
                  return _loadProgrammeCatalogue.apply(this, arguments);
                };
                _loadChatUnreadCount = function _loadChatUnreadCount3() {
                  _loadChatUnreadCount = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee46() {
                    var _yield$_supabase$from5, count, error, groups, _t45;
                    return _regenerator().w(function (_context48) {
                      while (1) switch (_context48.p = _context48.n) {
                        case 0:
                          if (currentUser) {
                            _context48.n = 1;
                            break;
                          }
                          return _context48.a(2);
                        case 1:
                          if (!(offlineMode || isServiceRestrictedMode())) {
                            _context48.n = 2;
                            break;
                          }
                          renderChatUnread();
                          return _context48.a(2);
                        case 2:
                          _context48.n = 3;
                          return _supabase.from("messages").select("id", {
                            count: "exact",
                            head: true
                          }).eq("receiver_id", currentUser.id).eq("is_read", false);
                        case 3:
                          _yield$_supabase$from5 = _context48.v;
                          count = _yield$_supabase$from5.count;
                          error = _yield$_supabase$from5.error;
                          chatUnreadCount = error ? 0 : count || 0;
                          _context48.p = 4;
                          _context48.n = 5;
                          return loadGroups(_supabase);
                        case 5:
                          groups = _context48.v;
                          groupUnreadCount = groups.reduce((sum, group) => sum + (group.unread_count || 0), 0);
                          _context48.n = 7;
                          break;
                        case 6:
                          _context48.p = 6;
                          _t45 = _context48.v;
                          groupUnreadCount = 0;
                        case 7:
                          renderChatUnread();
                        case 8:
                          return _context48.a(2);
                      }
                    }, _callee46, null, [[4, 6]]);
                  }));
                  return _loadChatUnreadCount.apply(this, arguments);
                };
                loadChatUnreadCount = function _loadChatUnreadCount2() {
                  return _loadChatUnreadCount.apply(this, arguments);
                };
                _populateYouInvite = function _populateYouInvite3() {
                  _populateYouInvite = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee45(url) {
                    var qr;
                    return _regenerator().w(function (_context47) {
                      while (1) switch (_context47.n) {
                        case 0:
                          qr = $("youInviteQr");
                          if (url) {
                            _context47.n = 1;
                            break;
                          }
                          qr.replaceChildren();
                          invitedInviteUrl = "";
                          return _context47.a(2);
                        case 1:
                          if (!(invitedInviteUrl === url)) {
                            _context47.n = 2;
                            break;
                          }
                          return _context47.a(2);
                        case 2:
                          invitedInviteUrl = url;
                          _context47.n = 3;
                          return renderInviteQr(qr, url);
                        case 3:
                          return _context47.a(2);
                      }
                    }, _callee45);
                  }));
                  return _populateYouInvite.apply(this, arguments);
                };
                populateYouInvite = function _populateYouInvite2(_x32) {
                  return _populateYouInvite.apply(this, arguments);
                };
                _showInviteSheet = function _showInviteSheet3() {
                  _showInviteSheet = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee44() {
                    var handle, url;
                    return _regenerator().w(function (_context46) {
                      while (1) switch (_context46.n) {
                        case 0:
                          handle = (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.username) || "";
                          url = handle ? buildInviteUrl(handle) : "";
                          $("myInviteLink").value = url;
                          _context46.n = 1;
                          return populateYouInvite(url);
                        case 1:
                          $("youInviteSheet").classList.remove("hidden");
                          $("youAppearanceSheet").classList.add("hidden");
                        case 2:
                          return _context46.a(2);
                      }
                    }, _callee44);
                  }));
                  return _showInviteSheet.apply(this, arguments);
                };
                showInviteSheet = function _showInviteSheet2() {
                  return _showInviteSheet.apply(this, arguments);
                };
                _fillCompanyOptions = function _fillCompanyOptions3() {
                  _fillCompanyOptions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee43() {
                    var list, rows, _iterator29, _step29, company, option;
                    return _regenerator().w(function (_context45) {
                      while (1) switch (_context45.n) {
                        case 0:
                          list = $("companyOptions");
                          if (!(!list || !currentUser || companyOptionsLoaded)) {
                            _context45.n = 1;
                            break;
                          }
                          return _context45.a(2);
                        case 1:
                          _context45.n = 2;
                          return loadCompanyDirectory(_supabase);
                        case 2:
                          rows = _context45.v;
                          if (rows) {
                            _context45.n = 3;
                            break;
                          }
                          return _context45.a(2);
                        case 3:
                          list.replaceChildren();
                          _iterator29 = _createForOfIteratorHelper(rows);
                          try {
                            for (_iterator29.s(); !(_step29 = _iterator29.n()).done;) {
                              company = _step29.value;
                              option = document.createElement("option");
                              option.value = company.name;
                              list.appendChild(option);
                            }
                          } catch (err) {
                            _iterator29.e(err);
                          } finally {
                            _iterator29.f();
                          }
                          companyOptionsLoaded = true;
                        case 4:
                          return _context45.a(2);
                      }
                    }, _callee43);
                  }));
                  return _fillCompanyOptions.apply(this, arguments);
                };
                fillCompanyOptions = function _fillCompanyOptions2() {
                  return _fillCompanyOptions.apply(this, arguments);
                };
                _fillUniversityOptions = function _fillUniversityOption2() {
                  _fillUniversityOptions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee42() {
                    var _yield$__vitePreload6, curatedUniversities, list, _iterator28, _step28, entry, option, _t44;
                    return _regenerator().w(function (_context44) {
                      while (1) switch (_context44.p = _context44.n) {
                        case 0:
                          if (!universityOptionsLoaded) {
                            _context44.n = 1;
                            break;
                          }
                          return _context44.a(2);
                        case 1:
                          _context44.p = 1;
                          _context44.n = 2;
                          return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee41() {
                            var _yield$module$import, curatedUniversities;
                            return _regenerator().w(function (_context43) {
                              while (1) switch (_context43.n) {
                                case 0:
                                  _context43.n = 1;
                                  return module.import('./university-portals-legacy-oOgpQedy.js');
                                case 1:
                                  _yield$module$import = _context43.v;
                                  curatedUniversities = _yield$module$import.curatedUniversities;
                                  return _context43.a(2, {
                                    curatedUniversities
                                  });
                              }
                            }, _callee41);
                          })), false              ? __VITE_PRELOAD__ : void 0);
                        case 2:
                          _yield$__vitePreload6 = _context44.v;
                          curatedUniversities = _yield$__vitePreload6.curatedUniversities;
                          list = $("universityOptions");
                          curatedUniversityEntries = curatedUniversities();
                          list.replaceChildren();
                          _iterator28 = _createForOfIteratorHelper(curatedUniversities());
                          try {
                            for (_iterator28.s(); !(_step28 = _iterator28.n()).done;) {
                              entry = _step28.value;
                              option = document.createElement("option");
                              option.value = entry.name;
                              list.appendChild(option);
                            }
                          } catch (err) {
                            _iterator28.e(err);
                          } finally {
                            _iterator28.f();
                          }
                          universityOptionsLoaded = true;
                          _context44.n = 4;
                          break;
                        case 3:
                          _context44.p = 3;
                          _t44 = _context44.v;
                          console.warn("University suggestions could not load:", _t44);
                        case 4:
                          return _context44.a(2);
                      }
                    }, _callee42, null, [[1, 3]]);
                  }));
                  return _fillUniversityOptions.apply(this, arguments);
                };
                fillUniversityOptions = function _fillUniversityOption() {
                  return _fillUniversityOptions.apply(this, arguments);
                };
                _keepPhoneOnProfile = function _keepPhoneOnProfile3() {
                  _keepPhoneOnProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40(userId, phone) {
                    var digits, _yield$_supabase$from4, error, _yield$_supabase$auth20, _error8, _t42, _t43;
                    return _regenerator().w(function (_context42) {
                      while (1) switch (_context42.p = _context42.n) {
                        case 0:
                          digits = canonicalPhone(phone);
                          _context42.p = 1;
                          _context42.n = 2;
                          return _supabase.from("profiles").update({
                            contact_phone: storedPhone(phone),
                            share_phone: false
                          }).eq("id", userId);
                        case 2:
                          _yield$_supabase$from4 = _context42.v;
                          error = _yield$_supabase$from4.error;
                          if (!error) {
                            _context42.n = 3;
                            break;
                          }
                          throw error;
                        case 3:
                          _context42.n = 5;
                          break;
                        case 4:
                          _context42.p = 4;
                          _t42 = _context42.v;
                          if (!isMissingSchemaObject(_t42)) {
                            console.error("Could not keep this phone number on the profile:", _t42);
                          }
                        case 5:
                          _context42.p = 5;
                          _context42.n = 6;
                          return _supabase.auth.updateUser({
                            data: {
                              phone: digits
                            }
                          });
                        case 6:
                          _yield$_supabase$auth20 = _context42.v;
                          _error8 = _yield$_supabase$auth20.error;
                          if (!_error8) {
                            _context42.n = 7;
                            break;
                          }
                          throw _error8;
                        case 7:
                          _context42.n = 9;
                          break;
                        case 8:
                          _context42.p = 8;
                          _t43 = _context42.v;
                          console.error("Could not keep this phone number on the account:", _t43);
                        case 9:
                          return _context42.a(2);
                      }
                    }, _callee40, null, [[5, 8], [1, 4]]);
                  }));
                  return _keepPhoneOnProfile.apply(this, arguments);
                };
                keepPhoneOnProfile = function _keepPhoneOnProfile2(_x30, _x31) {
                  return _keepPhoneOnProfile.apply(this, arguments);
                };
                _loadProfilesByIds = function _loadProfilesByIds3() {
                  _loadProfilesByIds = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39(ids) {
                    var uniqueIds, batches, index, runBatch, baseColumns, results, failedResult;
                    return _regenerator().w(function (_context41) {
                      while (1) switch (_context41.n) {
                        case 0:
                          uniqueIds = [...new Set(ids.filter(Boolean))];
                          batches = [];
                          for (index = 0; index < uniqueIds.length; index += 100) {
                            batches.push(uniqueIds.slice(index, index + 100));
                          }
                          runBatch = columns => Promise.all(batches.map(batch => _supabase.from("profiles").select(columns).in("id", batch)));
                          baseColumns = "id, username, full_name, avatar_url";
                          _context41.n = 1;
                          return runBatch(baseColumns + roleColumn());
                        case 1:
                          results = _context41.v;
                          failedResult = results.find(result => result.error);
                          if (!(failedResult && noteMissingRoleColumn(failedResult.error))) {
                            _context41.n = 3;
                            break;
                          }
                          _context41.n = 2;
                          return runBatch(baseColumns);
                        case 2:
                          results = _context41.v;
                          failedResult = results.find(result => result.error);
                        case 3:
                          if (!failedResult) {
                            _context41.n = 4;
                            break;
                          }
                          throw failedResult.error;
                        case 4:
                          return _context41.a(2, results.flatMap(result => result.data || []).map(profile => _objectSpread(_objectSpread({}, profile), {}, {
                            full_name: memberDisplayName(profile)
                          })));
                      }
                    }, _callee39);
                  }));
                  return _loadProfilesByIds.apply(this, arguments);
                };
                loadProfilesByIds = function _loadProfilesByIds2(_x29) {
                  return _loadProfilesByIds.apply(this, arguments);
                };
                _relinkMedia = function _relinkMedia3() {
                  _relinkMedia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38(element) {
                    var source, fresh, _t41;
                    return _regenerator().w(function (_context40) {
                      while (1) switch (_context40.p = _context40.n) {
                        case 0:
                          source = element.dataset.mediaSource;
                          if (!(!(source !== null && source !== void 0 && source.startsWith("private-media:")) || relinkedMedia.has(element))) {
                            _context40.n = 1;
                            break;
                          }
                          return _context40.a(2, false);
                        case 1:
                          relinkedMedia.add(element);
                          _context40.p = 2;
                          _context40.n = 3;
                          return resolveCampusMediaUrl(_supabase, source);
                        case 3:
                          fresh = _context40.v;
                          if (fresh) {
                            _context40.n = 4;
                            break;
                          }
                          return _context40.a(2, false);
                        case 4:
                          element.src = fresh;
                          element.load();
                          if (element.tagName === "VIDEO") void element.play().catch(() => {});
                          return _context40.a(2, true);
                        case 5:
                          _context40.p = 5;
                          _t41 = _context40.v;
                          console.warn("Could not refresh this media link:", _t41);
                          return _context40.a(2, false);
                      }
                    }, _callee38, null, [[2, 5]]);
                  }));
                  return _relinkMedia.apply(this, arguments);
                };
                relinkMedia = function _relinkMedia2(_x28) {
                  return _relinkMedia.apply(this, arguments);
                };
                requirePaidMode = function requirePaidMode(statusId) {
                  return true;
                }, voicePlayerOptions = function voicePlayerOptions() {
                  return {
                    translate,
                    onError: message => setStatus("feedStatus", message, "error")
                  };
                }, retireFeedVideoChrome = function retireFeedVideoChrome(replacement) {
                  var _wrap$querySelector;
                  var wrap = replacement.closest(".post-video-wrap");
                  if (!wrap) return;
                  (_wrap$querySelector = wrap.querySelector(".post-video-mute")) === null || _wrap$querySelector === void 0 || _wrap$querySelector.remove();
                  wrap.classList.add("media-retired");
                }, buildMediaFallbackNotice = function buildMediaFallbackNotice(url) {
                  var holder = document.createElement("div");
                  holder.className = "post-media-fallback";
                  var video = isVideoUrl(url) || /^video\//.test(guessMediaType(url));
                  var button = document.createElement("button");
                  button.type = "button";
                  button.className = "post-media-open";
                  button.textContent = translate(video ? "▶ Play video" : "Open");
                  button.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
                    var opened;
                    return _regenerator().w(function (_context2) {
                      while (1) switch (_context2.n) {
                        case 0:
                          _context2.n = 1;
                          return openInPhonePlayer(url, guessMediaType(url));
                        case 1:
                          opened = _context2.v;
                          if (!opened.ok) void downloadCampusMedia(url, "status", video, "feedStatus");
                        case 2:
                          return _context2.a(2);
                      }
                    }, _callee2);
                  })));
                  holder.append(button);
                  return holder;
                }, mediaFallbackNotice = function mediaFallbackNotice(element, url) {
                  var holder = buildMediaFallbackNotice(url);
                  element.replaceWith(holder);
                  retireFeedVideoChrome(holder);
                  holder.dispatchEvent(new CustomEvent("campus-media-dead", {
                    bubbles: true
                  }));
                }, overlayUnplayableVideo = function overlayUnplayableVideo(video, url) {
                  var _wrap$querySelector2;
                  var wrap = video.closest(".post-video-wrap");
                  if (!wrap) {
                    mediaFallbackNotice(video, url);
                    return;
                  }
                  if (wrap.querySelector(".post-media-overlay")) return;
                  (_wrap$querySelector2 = wrap.querySelector(".post-video-mute")) === null || _wrap$querySelector2 === void 0 || _wrap$querySelector2.remove();
                  wrap.classList.add("media-retired");
                  var holder = buildMediaFallbackNotice(url);
                  holder.classList.add("post-media-overlay");
                  wrap.append(holder);
                  holder.dispatchEvent(new CustomEvent("campus-media-dead", {
                    bubbles: true
                  }));
                }, observeFeedVideo = function observeFeedVideo(video) {
                  if (!("IntersectionObserver" in window) || watchedFeedVideos.has(video)) return;
                  watchedFeedVideos.add(video);
                  if (!feedVideoWatcher) {
                    feedVideoWatcher = new IntersectionObserver(entries => {
                      entries.forEach(entry => {
                        if (!entry.isIntersecting) {
                          entry.target.pause();
                          return;
                        }
                        void entry.target.play().catch(() => {});
                      });
                    }, {
                      threshold: 0.6
                    });
                  }
                  feedVideoWatcher.observe(video);
                }, refreshStorageLine = function refreshStorageLine() {
                  var line = $("storageLine");
                  if (!line) return;
                  if (!navigator.storage || !navigator.storage.estimate) {
                    line.hidden = true;
                    return;
                  }
                  navigator.storage.estimate().then(info => {
                    var mb = Math.round((info.usage || 0) / 1048576);
                    line.textContent = mb === 0 ? translate("Almost nothing kept on this phone yet") : `${mb} MB ${translate("of campus kept on this phone")}`;
                    var clear = $("clearSavedMedia");
                    if (clear) clear.hidden = mb < 5;
                  }).catch(() => {
                    line.hidden = true;
                  });
                }, hydratePostMedia = function hydratePostMedia(root) {
                  root.querySelectorAll("[data-voice-src]").forEach(holder => {
                    var url = holder.dataset.voiceSrc;
                    warmFeedMediaWhenNear(holder, url);
                    delete holder.dataset.voiceSrc;
                    holder.appendChild(createVoicePlayer(url, voicePlayerOptions()));
                  });
                  root.querySelectorAll("video").forEach(video => {
                    var repairs = 0;
                    var showAsAudio = () => {
                      var url = video.currentSrc || video.src;
                      var options = voicePlayerOptions();
                      var holder = replaceWithVoicePlayer(video, _objectSpread(_objectSpread({}, options), {}, {
                        note: translate("No picture in this file, so it plays as audio."),
                        onError: message => {
                          options.onError(message);
                          if (holder.isConnected) mediaFallbackNotice(holder, url);
                        }
                      }));
                      retireFeedVideoChrome(holder);
                    };
                    var giveUp = () => {
                      var url = video.currentSrc || video.src;
                      overlayUnplayableVideo(video, url);
                    };
                    var handleFailure = () => {
                      repairs += 1;
                      if (repairs === 1) {
                        void relinkMedia(video).then(relinked => {
                          if (!relinked) giveUp();
                        });
                        return;
                      }
                      giveUp();
                    };
                    paintFirstFrame(video);
                    onAudioOnlyVideo(video, showAsAudio);
                    video.addEventListener("error", handleFailure);
                    onMediaStall(video, handleFailure);
                    if (root.id === "feed") observeFeedVideo(video);
                  });
                  root.querySelectorAll("img[data-media-source]").forEach(image => {
                    image.addEventListener("error", () => {
                      void relinkMedia(image);
                    }, {
                      once: true
                    });
                  });
                  root.querySelectorAll("a.post-file").forEach(link => {
                    link.addEventListener("click", event => {
                      event.preventDefault();
                      void downloadCampusMedia(link.href, "post", isVideoUrl(link.href), "feedStatus");
                    });
                  });
                }, warmFeedMediaWhenNear = function warmFeedMediaWhenNear(element, url) {
                  if (!element || !url) return;
                  if (!("IntersectionObserver" in window)) {
                    var rect = element.getBoundingClientRect();
                    if (rect.top < window.innerHeight * 1.5 && rect.bottom > -window.innerHeight) warmMedia(url);
                    return;
                  }
                  if (!feedMediaWarmObserver) {
                    feedMediaWarmObserver = new IntersectionObserver(entries => {
                      var _iterator7 = _createForOfIteratorHelper(entries),
                        _step7;
                      try {
                        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
                          var entry = _step7.value;
                          if (!entry.isIntersecting) continue;
                          var source = feedMediaWarmUrls.get(entry.target);
                          feedMediaWarmObserver.unobserve(entry.target);
                          feedMediaWarmUrls.delete(entry.target);
                          if (source) warmMedia(source);
                        }
                      } catch (err) {
                        _iterator7.e(err);
                      } finally {
                        _iterator7.f();
                      }
                    }, {
                      rootMargin: "250px 0px"
                    });
                  }
                  feedMediaWarmUrls.set(element, url);
                  feedMediaWarmObserver.observe(element);
                }, stopFeedVideoPlayback = function stopFeedVideoPlayback() {
                  feedVideoObserver === null || feedVideoObserver === void 0 || feedVideoObserver.disconnect();
                  feedVideoObserver = void 0;
                  feedMediaWarmObserver === null || feedMediaWarmObserver === void 0 || feedMediaWarmObserver.disconnect();
                  feedMediaWarmObserver = void 0;
                  document.querySelectorAll("#feed video.post-video, #reelsList video.reel-video").forEach(video => video.pause());
                  activeFeedVideo = void 0;
                }, syncReelMuteControl = function syncReelMuteControl(video) {
                  var _video$closest;
                  var button = video === null || video === void 0 || (_video$closest = video.closest(".reel-card")) === null || _video$closest === void 0 ? void 0 : _video$closest.querySelector('[data-action="toggle-video-mute"]');
                  if (!button) return;
                  var label = translate(video.muted ? "Unmute video" : "Mute video");
                  button.textContent = video.muted ? "🔇" : "🔊";
                  button.setAttribute("aria-label", label);
                  button.setAttribute("aria-pressed", String(!video.muted));
                  button.title = label;
                }, playVisibleVideo = function playVisibleVideo(video) {
                  var isReel = video.matches("#reelsList video.reel-video");
                  video.muted = isReel ? reelsMuted : true;
                  if (isReel) syncReelMuteControl(video);
                  video.play().catch(error => {
                    if (isReel && !video.muted && (error === null || error === void 0 ? void 0 : error.name) === "NotAllowedError") {
                      video.muted = true;
                      syncReelMuteControl(video);
                      video.play().catch(playError => {
                        console.warn("Reel autoplay was blocked:", playError);
                      });
                      return;
                    }
                    console.warn(isReel ? "Reel autoplay was blocked:" : "Feed video autoplay was blocked:", error);
                  });
                }, observeFeedVideos = function observeFeedVideos() {
                  feedVideoObserver === null || feedVideoObserver === void 0 || feedVideoObserver.disconnect();
                  feedVideoObserver = void 0;
                  var videos = [...document.querySelectorAll("#feed video.post-video, #reelsList video.reel-video")];
                  if (!videos.length || !("IntersectionObserver" in window)) return;
                  feedVideoObserver = new IntersectionObserver(entries => {
                    var _entries$filter$sort$;
                    if (document.visibilityState !== "visible") {
                      stopFeedVideoPlayback();
                      return;
                    }
                    var nextVideo = (_entries$filter$sort$ = entries.filter(entry => entry.isIntersecting && entry.intersectionRatio >= 0.6).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]) === null || _entries$filter$sort$ === void 0 ? void 0 : _entries$filter$sort$.target;
                    if (nextVideo) {
                      if (activeFeedVideo !== nextVideo) {
                        activeFeedVideo === null || activeFeedVideo === void 0 || activeFeedVideo.pause();
                        activeFeedVideo = nextVideo;
                        playVisibleVideo(activeFeedVideo);
                      }
                    }
                    var _iterator8 = _createForOfIteratorHelper(entries),
                      _step8;
                    try {
                      for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
                        var entry = _step8.value;
                        if (entry.target === activeFeedVideo && (!entry.isIntersecting || entry.intersectionRatio < 0.35)) {
                          entry.target.pause();
                          activeFeedVideo = void 0;
                        }
                      }
                    } catch (err) {
                      _iterator8.e(err);
                    } finally {
                      _iterator8.f();
                    }
                  }, {
                    threshold: [0, 0.35, 0.6, 0.85]
                  });
                  videos.forEach(video => feedVideoObserver.observe(video));
                }, safeHttpURL = function safeHttpURL(value) {
                  var raw = String(value || "").trim();
                  if (!raw) return "";
                  try {
                    var candidate = /^[a-z][a-z\d+.-]*:/i.test(raw) || raw.startsWith("//") ? raw : raw.startsWith("/") ? raw : `https://${raw}`;
                    var url = new URL(candidate, window.location.origin);
                    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
                  } catch (_unused4) {
                    return "";
                  }
                }, safeFileLabel = function safeFileLabel(value) {
                  var file = String(value || "").split("?")[0].split("/").pop() || "";
                  try {
                    return decodeURIComponent(file);
                  } catch (_unused5) {
                    return file;
                  }
                }, setStatus = function setStatus(id, message, type = "") {
                  var element = $(id);
                  if (!element) return;
                  element.textContent = message;
                  var statusType = type === "error" && message === SERVICE_QUOTA_MESSAGE ? "service-paused" : type;
                  element.className = "status " + statusType;
                }, formatPhoneNumber = function formatPhoneNumber(countryCodeInput, nationalNumberInput) {
                  var countryCode = countryCodeInput.value.trim();
                  var nationalNumber = nationalNumberInput.value.replace(/\D/g, "");
                  var internationalDigits = `${countryCode.slice(1)}${nationalNumber}`;
                  if (!/^\+[1-9]\d{0,2}$/.test(countryCode) || nationalNumber.length < 4 || internationalDigits.length < 8 || internationalDigits.length > 15) {
                    return null;
                  }
                  return `${countryCode}${nationalNumber}`;
                }, markPasswordRecovery = function markPasswordRecovery() {
                  try {
                    localStorage.setItem(RECOVERY_KEY, String(Date.now()));
                  } catch (_unused6) {}
                }, readPasswordRecovery = function readPasswordRecovery() {
                  try {
                    var askedAt = Number(localStorage.getItem(RECOVERY_KEY));
                    return Number.isFinite(askedAt) && Date.now() - askedAt < RECOVERY_WINDOW_MS;
                  } catch (_unused7) {
                    return false;
                  }
                }, clearPasswordRecovery = function clearPasswordRecovery() {
                  try {
                    localStorage.removeItem(RECOVERY_KEY);
                  } catch (_unused8) {}
                }, openRecoveryDialog = function openRecoveryDialog() {
                  clearPasswordRecovery();
                  var dialog = $("newPasswordDialog");
                  if (!dialog.open) dialog.showModal();
                  $("newPassword").focus();
                }, isPhoneSmsUnavailable = function isPhoneSmsUnavailable(error) {
                  var message = String((error === null || error === void 0 ? void 0 : error.message) || "").toLowerCase();
                  return message.includes("sms provider") || message.includes("twilio") || message.includes("sms delivery") || message.includes("phone provider is not enabled") || message.includes("phone logins are disabled") || message.includes("phone login is disabled") || message.includes("phone sign-in is disabled") || message.includes("phone signups are disabled");
                }, explainAuthError = function explainAuthError(error, action) {
                  var message = String((error === null || error === void 0 ? void 0 : error.message) || "").toLowerCase();
                  var code = String((error === null || error === void 0 ? void 0 : error.code) || "").toLowerCase();
                  if (message.includes("exceed_cached_egress_quota") || message.includes("cached egress exceeded") || message.includes("service for this project is restricted") || message.includes("your organization has used up its quota")) {
                    return SERVICE_QUOTA_MESSAGE;
                  }
                  if (message.includes("invalid login credentials")) {
                    if (action.includes("saved phone")) {
                      return "That phone account is not saved on this device. Use phone and password, or return to the device where you registered it.";
                    }
                    if (action.includes("number")) {
                      return "Phone number or password is incorrect. Check both, or use the saved-phone option on the device where you registered this account.";
                    }
                    return "Email or password is incorrect. Check both, or use Forgot your password? to reset it.";
                  }
                  if (message.includes("not found") || message.includes("user not found")) {
                    return "No Campus Connect account is known for that email address. Register first, or check the address for a typing mistake.";
                  }
                  if (action.includes("verify phone") && (message.includes("invalid otp") || message.includes("invalid token") || message.includes("token has expired"))) {
                    return "That SMS code is incorrect or expired. Request a new code and try again.";
                  }
                  if (code === "phone_not_confirmed" || message.includes("phone not confirmed")) {
                    return "Verify this phone number with the SMS code before signing in.";
                  }
                  if (code === "email_not_confirmed" || message.includes("email not confirmed")) {
                    $("resendConfirmation").classList.add("hidden");
                    return "This older account is still marked as unconfirmed. Logging in does not send a confirmation email. If the email and password are correct, try again later or use Forgot your password? to recover access.";
                  }
                  if (message.includes("user already registered") || message.includes("already been registered")) {
                    return "An account may already use this email. Try logging in or resetting the password.";
                  }
                  if (message.includes("password") && (message.includes("weak") || message.includes("short") || message.includes("least"))) {
                    return "Choose a stronger password that meets the minimum length shown above.";
                  }
                  if (message.includes("invalid email") || message.includes("email address")) {
                    return "Enter a valid email address, such as name@example.com.";
                  }
                  if (isPhoneSmsUnavailable(error)) {
                    return "We couldn't send a verification code right now. Try again later or sign in with email.";
                  }
                  if (message.includes("provider is disabled") || message.includes("email provider is disabled")) {
                    return "This sign-in option isn't available right now. Try another sign-in method.";
                  }
                  if (code === "23505" || message.includes("profiles_username_key")) {
                    return "That username is already in use. Choose another username.";
                  }
                  if (message.includes("database error saving new user")) {
                    return "The system refused this account because one of its numbers is already known — a registration number or staff ID card can only ever belong to one account. If this is really yours, log in with the account you already have, or use Forgot your password? to recover it by email.";
                  }
                  if (message.includes("failed to fetch") || message.includes("network") || message.includes("load failed")) {
                    return "Could not reach the sign-in service. Check your internet connection and try again.";
                  }
                  if (code === "over_email_send_rate_limit" || message.includes("email rate limit exceeded") || message.includes("email sending limit")) {
                    return "Email sending is temporarily rate-limited by Supabase. Wait before trying again; for reliable delivery to all students, configure custom SMTP in Supabase Authentication → Emails.";
                  }
                  if (code === "over_request_rate_limit" || message.includes("too many requests") || message.includes("rate limit")) {
                    return "Too many attempts in a row. Wait about a minute, then try again.";
                  }
                  if (message.includes("redirect") || message.includes("callback")) {
                    return "The sign-in callback URL is not allowed in Supabase. Add this site URL under Authentication → URL Configuration → Redirect URLs.";
                  }
                  console.error(`Authentication ${action} failed:`, error);
                  return (error === null || error === void 0 ? void 0 : error.message) || `Could not ${action}. Please try again.`;
                }, setAuthFormBusy = function setAuthFormBusy(form, busy, buttonText) {
                  var button = form.querySelector('button[type="submit"]');
                  if (busy) {
                    button.dataset.originalText = button.textContent;
                    button.textContent = buttonText;
                  } else if (button.dataset.originalText) {
                    button.textContent = button.dataset.originalText;
                    delete button.dataset.originalText;
                  }
                  button.disabled = busy;
                }, showLogin = function showLogin() {
                  $("loginForm").classList.remove("hidden");
                  $("registerForm").classList.add("hidden");
                  $("phoneSmsHelp").classList.add("hidden");
                  $("showLoginButton").classList.remove("secondary");
                  $("showRegisterButton").classList.add("secondary");
                }, showRegister = function showRegister() {
                  $("registerForm").classList.remove("hidden");
                  $("loginForm").classList.add("hidden");
                  $("phoneSmsHelp").classList.add("hidden");
                  $("showRegisterButton").classList.remove("secondary");
                  $("showLoginButton").classList.add("secondary");
                  void fillUniversityOptions();
                }, foldAuth = function foldAuth() {
                  $("authSection").classList.add("hidden");
                  $("authEntry").classList.add("hidden");
                  document.body.classList.remove("auth-start-screen");
                }, showAuthEntry = function showAuthEntry() {
                  $("authSection").classList.add("hidden");
                  $("authEntry").classList.remove("hidden");
                  document.body.classList.add("auth-start-screen");
                  var accepted = false;
                  try {
                    accepted = localStorage.getItem("campus-connect-phone-welcome-accepted") === "yes";
                  } catch (_unused9) {}
                  $("authWelcomeStage").hidden = accepted;
                  $("phoneEntryStage").hidden = !accepted;
                }, revealAuth = function revealAuth(mode) {
                  $("authEntry").classList.add("hidden");
                  $("authSection").classList.remove("hidden");
                  document.body.classList.remove("auth-start-screen");
                  if (mode === "register") showRegister();else showLogin();
                  $("authSection").scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                  });
                }, guessUniversityFromNumber = function guessUniversityFromNumber() {
                  var field = $("registerUniversity");
                  if (!field || field.value.trim()) return;
                  var code = (normalizeIdNumber($("registerNumber").value).match(/^[A-Z]{2,4}/) || [""])[0].toLowerCase();
                  if (!code) return;
                  var hit = curatedUniversityEntries.find(entry => (entry.aliases || []).some(alias => String(alias).toLowerCase() === code));
                  if (hit) field.value = hit.name;
                }, updateLoginMethod = function updateLoginMethod() {
                  if (pendingPhoneLogin) {
                    pendingPhoneLogin = null;
                    $("phoneLoginCodeFields").classList.add("hidden");
                    $("loginPhoneCode").required = false;
                    $("loginPhoneCode").value = "";
                    $("loginPhoneCountryCode").disabled = false;
                    $("loginPhoneNumber").disabled = false;
                    $("loginSubmitButton").textContent = translate("Log in");
                  }
                  var method = $("loginMethod").value;
                  var phoneLogin = method === "phone" || method === "phone-device" || method === "phone-code";
                  var registrationLogin = method === "registration-number";
                  var passwordLogin = ["email-password", "phone", "registration-number"].includes(method);
                  $("emailLoginFields").classList.toggle("hidden", phoneLogin || registrationLogin);
                  $("registrationLoginFields").classList.toggle("hidden", !registrationLogin);
                  $("passwordLoginFields").classList.toggle("hidden", !passwordLogin);
                  $("phoneLoginFields").classList.toggle("hidden", !phoneLogin);
                  $("loginEmail").required = !phoneLogin && !registrationLogin && method !== "email-link";
                  $("loginRegistrationNumber").required = registrationLogin;
                  $("loginPassword").required = passwordLogin;
                  $("loginPhoneCountryCode").required = phoneLogin;
                  $("loginPhoneNumber").required = phoneLogin;
                  $("forgotPasswordButton").parentElement.classList.toggle("hidden", method !== "email-password");
                  $("resendEmailLogin").classList.add("hidden");
                  $("resendConfirmation").classList.add("hidden");
                  $("loginSubmitButton").textContent = translate(method === "email-link" ? "Send email sign-in link" : method === "phone-code" ? "Continue" : "Log in");
                }, isOutsideCampusRole = function isOutsideCampusRole(role) {
                  return role === "member" || role === "company";
                }, isCommunityRole = function isCommunityRole(role) {
                  return role === "community";
                }, hasNoCampusRole = function hasNoCampusRole(role) {
                  return isOutsideCampusRole(role) || isCommunityRole(role);
                }, updateRegistrationMethod = function updateRegistrationMethod() {
                  if (pendingPhoneSignup) {
                    pendingPhoneSignup = null;
                    $("phoneSignupCodeFields").classList.add("hidden");
                    $("registerPhoneCode").required = false;
                    $("registerPhoneCode").value = "";
                    $("registerPhoneCountryCode").disabled = false;
                    $("registerPhoneNumber").disabled = false;
                    $("registerSubmitButton").textContent = translate("Create account");
                  }
                  var role = $("registerRole").value;
                  var phoneRegistration = $("registerMethod").value === "phone";
                  var student = role === "student";
                  $("emailRegistrationFields").classList.toggle("hidden", phoneRegistration);
                  $("phoneRegistrationFields").classList.toggle("hidden", !phoneRegistration);
                  $("registerEmail").required = !phoneRegistration;
                  $("registrationPasswordField").classList.remove("hidden");
                  $("registerPassword").required = true;
                  $("registerPhoneCountryCode").required = phoneRegistration;
                  $("registerPhoneNumber").required = phoneRegistration;
                  $("registerNumber").required = !hasNoCampusRole(role) && !(phoneRegistration && student);
                  $("registerNumberLabel").textContent = translate(phoneRegistration && student ? "Registration number (optional)" : student ? "Your registration number" : "Your staff ID card number");
                }, updateSignupRoleFields = function updateSignupRoleFields() {
                  var role = $("registerRole").value;
                  var outside = isOutsideCampusRole(role);
                  var community = isCommunityRole(role);
                  var campusless = outside || community;
                  var company = role === "company";
                  var number = $("registerNumber");
                  $("registerCampusFields").hidden = campusless;
                  $("registerCompanyFields").hidden = !company;
                  $("registerCompany").required = company;
                  $("registerMemberNote").hidden = role !== "member";
                  $("registerCommunityNote").hidden = !community;
                  $("registerRoleHint").hidden = campusless;
                  $("registerStudyModeFields").hidden = role !== "student";
                  $("registerNumberFields").hidden = campusless;
                  number.required = !campusless;
                  $("registerUniversity").required = !campusless;
                  $("registerNumberLabel").textContent = translate(role === "student" ? "Your registration number" : "Your staff ID card number");
                  number.placeholder = role === "student" ? "KU01-1234-2024" : "KU/STF/2026/0041";
                  updateRegistrationMethod();
                }, switchPhoneLoginToEmail = function switchPhoneLoginToEmail() {
                  $("loginMethod").value = "email-password";
                  $("loginMethod").dispatchEvent(new Event("change", {
                    bubbles: true
                  }));
                  $("loginEmail").focus();
                }, syncReelsMode = function syncReelsMode() {
                  var _$3;
                  var showingReels = window.location.hash === "#reels";
                  var reelsScreen = $("reelsScreen");
                  var appSection = $("appSection");
                  if (showingReels && reelsScreen && reelsScreen.parentElement !== document.body) {
                    document.body.appendChild(reelsScreen);
                  } else if (!showingReels && (reelsScreen === null || reelsScreen === void 0 ? void 0 : reelsScreen.parentElement) === document.body && appSection) {
                    appSection.appendChild(reelsScreen);
                  }
                  if (reelsScreen) {
                    if (showingReels) {
                      Object.assign(reelsScreen.style, {
                        position: "fixed",
                        inset: "0",
                        width: "100vw",
                        minWidth: "100vw",
                        maxWidth: "none",
                        height: "100dvh",
                        margin: "0",
                        padding: "0",
                        overflow: "hidden",
                        transform: "none",
                        zIndex: "1000"
                      });
                      var reelsList = $("reelsList");
                      if (reelsList) Object.assign(reelsList.style, {
                        position: "absolute",
                        inset: "0",
                        width: "100vw",
                        minWidth: "100vw",
                        maxWidth: "none",
                        height: "100dvh",
                        margin: "0",
                        padding: "0",
                        overflowX: "hidden",
                        transform: "none"
                      });
                      reelsList === null || reelsList === void 0 || reelsList.querySelectorAll(":scope > .reel-card").forEach(card => {
                        Object.assign(card.style, {
                          width: "100vw",
                          minWidth: "100vw",
                          maxWidth: "none",
                          height: "100dvh",
                          minHeight: "100dvh",
                          margin: "0",
                          padding: "0",
                          border: "0",
                          borderRadius: "0",
                          transform: "none"
                        });
                        var wrap = card.querySelector(":scope > .reel-video-wrap");
                        if (wrap) Object.assign(wrap.style, {
                          position: "absolute",
                          inset: "0",
                          width: "100vw",
                          minWidth: "100vw",
                          maxWidth: "none",
                          height: "100dvh",
                          margin: "0",
                          padding: "0",
                          transform: "none"
                        });
                        var video = wrap === null || wrap === void 0 ? void 0 : wrap.querySelector(":scope > .reel-video");
                        if (video) Object.assign(video.style, {
                          position: "absolute",
                          inset: "0",
                          width: "100vw",
                          minWidth: "100vw",
                          maxWidth: "none",
                          height: "100dvh",
                          maxHeight: "none",
                          margin: "0",
                          padding: "0",
                          objectFit: "cover",
                          transform: "none"
                        });
                      });
                    } else {
                      var _$, _$2;
                      reelsScreen.removeAttribute("style");
                      (_$ = $("reelsList")) === null || _$ === void 0 || _$.removeAttribute("style");
                      (_$2 = $("reelsList")) === null || _$2 === void 0 || _$2.querySelectorAll(":scope > .reel-card").forEach(card => {
                        var _card$querySelector, _card$querySelector2;
                        card.removeAttribute("style");
                        (_card$querySelector = card.querySelector(":scope > .reel-video-wrap")) === null || _card$querySelector === void 0 || _card$querySelector.removeAttribute("style");
                        (_card$querySelector2 = card.querySelector(":scope > .reel-video-wrap > .reel-video")) === null || _card$querySelector2 === void 0 || _card$querySelector2.removeAttribute("style");
                      });
                    }
                  }
                  document.body.classList.toggle("reels-mode", showingReels);
                  document.querySelectorAll('.bottom-nav [data-destination="reels"]').forEach(link => {
                    link.classList.toggle("active", showingReels);
                    if (showingReels) link.setAttribute("aria-current", "page");else link.removeAttribute("aria-current");
                  });
                  document.querySelectorAll('.bottom-nav [data-destination="updates"]').forEach(link => {
                    var active = !showingReels && (!window.location.hash || window.location.hash === "#stories");
                    link.classList.toggle("active", active);
                    if (active) link.setAttribute("aria-current", "page");else link.removeAttribute("aria-current");
                  });
                  if (showingReels) observeFeedVideos();
                  var updatesVisible = !showingReels && (!window.location.hash || window.location.hash === "#stories");
                  void syncFeedAd(adsAccountEligible && updatesVisible && !((_$3 = $("storyViewer")) !== null && _$3 !== void 0 && _$3.open));
                }, renderThemeButton = function renderThemeButton() {
                  renderThemeValue();
                }, renderThemeValue = function renderThemeValue() {
                  var labels = {
                    light: "Light",
                    dark: "Dark",
                    system: "Follow system"
                  };
                  var current = themeMode();
                  $("youThemeValue").textContent = translate(labels[current]);
                  document.querySelectorAll("#youAppearanceSheet [data-theme-mode]").forEach(button => {
                    button.setAttribute("aria-pressed", String(button.dataset.themeMode === current));
                  });
                }, setThemePreference = function setThemePreference(mode) {
                  setThemeMode(mode);
                  renderThemeButton();
                }, renderProfileDetails = function renderProfileDetails() {
                  $("profileDetails").innerHTML = `
        ${currentProfile.avatar_url ? `<img class="profile-avatar" src="${escapeHTML(currentProfile.avatar_url)}" alt="Profile picture">` : ""}
        <strong>${escapeHTML(currentProfile.full_name || "Student")}</strong><br>
        Username: @${escapeHTML(currentProfile.username || "")}<br>
        ${escapeHTML(translate("Gender"))}: ${escapeHTML(currentProfile.gender ? translate(currentProfile.gender === "other" ? "Other genders" : currentProfile.gender === "male" ? "Male" : "Female") : translate("Prefer not to say"))}<br>
        Course: ${escapeHTML(currentProfile.course || "Not specified")}<br>
        About: ${escapeHTML(currentProfile.bio || "No bio yet.")}<br>
        Email: ${escapeHTML(currentUser.email || "")}<br>
        ${currentProfile.share_email && currentProfile.contact_email ? `Shared contact email: ${escapeHTML(currentProfile.contact_email)}<br>` : ""}
        ${currentProfile.share_phone && currentProfile.contact_phone ? `Shared contact phone: ${escapeHTML(currentProfile.contact_phone)}` : ""}
      `;
                  renderYouTab();
                }, filled = function filled(element, value) {
                  element.textContent = value || "";
                  element.classList.toggle("hidden", !value);
                }, renderYouIdentity = function renderYouIdentity() {
                  var profile = currentProfile || {};
                  setMemberAvatar($("youAvatar"), profile);
                  setMemberAvatar($("navProfilePhoto"), profile);
                  $("youName").textContent = profile.full_name || memberDisplayName(profile) || translate("Student");
                  $("youRoleSlot").replaceChildren();
                  appendRoleBadge($("youRoleSlot"), profile);
                  var bio = (profile.bio || "").trim();
                  $("youStatusText").textContent = bio ? bio.slice(0, 90) : translate("Share a thought!");
                  $("youStatusButton").classList.toggle("has-status", Boolean(bio));
                  filled($("youAccountValue"), profile.username ? `@${profile.username}` : "");
                  filled($("youPrivacyValue"), profile.is_discoverable ? translate("Discoverable") : translate("Hidden from search"));
                }, renderYouSetup = function renderYouSetup() {
                  var card = $("youSetupCard");
                  var missing = YOU_SETUP_ITEMS.filter(item => {
                    var _item$show;
                    return ((_item$show = item.show) === null || _item$show === void 0 ? void 0 : _item$show.call(item)) !== false && !item.done();
                  });
                  var dismissed = false;
                  try {
                    dismissed = localStorage.getItem(YOU_SETUP_KEY) === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
                  } catch (error) {
                    console.warn("Could not read the profile checklist preference:", error);
                  }
                  if (!currentProfile || dismissed || !missing.length) {
                    card.classList.add("hidden");
                    return;
                  }
                  card.classList.remove("hidden");
                  youSetupFirstKey = missing[0].key;
                  var list = $("youSetupList");
                  list.replaceChildren();
                  var _iterator9 = _createForOfIteratorHelper(missing),
                    _step9;
                  try {
                    var _loop4 = function _loop4() {
                      var item = _step9.value;
                      var li = document.createElement("li");
                      li.textContent = translate(item.label);
                      li.addEventListener("click", () => _openYouEditor(item.key));
                      list.appendChild(li);
                    };
                    for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
                      _loop4();
                    }
                  } catch (err) {
                    _iterator9.e(err);
                  } finally {
                    _iterator9.f();
                  }
                }, renderYouTab = function renderYouTab() {
                  renderYouIdentity();
                  renderYouSetup();
                  renderSavedPosts();
                }, hideYouSheets = function hideYouSheets(except) {
                  $("youAppearanceSheet").classList.toggle("hidden", except !== "appearance");
                  $("youInviteSheet").classList.toggle("hidden", except !== "invite");
                  $("youSavedSheet").classList.toggle("hidden", except !== "saved");
                }, _openYouEditor = function openYouEditor(key) {
                  var row = YOU_ROWS[key] || YOU_ROWS.edit;
                  if (row.pickAvatar) {
                    _openYouEditor("edit");
                    $("profileAvatarFile").click();
                    return;
                  }
                  hideYouSheets();
                  $("profileForm").classList.remove("hidden");
                  $("youAccountFields").hidden = row.fields === "privacy";
                  $("youPrivacyFields").hidden = row.fields === "account";
                  var field = $(row.focus);
                  if (field) {
                    field.focus({
                      preventScroll: true
                    });
                    field.scrollIntoView({
                      behavior: "smooth",
                      block: "center"
                    });
                  } else {
                    $("profileForm").scrollIntoView({
                      behavior: "smooth",
                      block: "start"
                    });
                  }
                }, openYouPanel = function openYouPanel(name) {
                  if (name === "chats") {
                    window.location.href = "/messages.html";
                    return;
                  }
                  if (name === "appearance") {
                    var show = $("youAppearanceSheet").classList.contains("hidden");
                    hideYouSheets(show ? "appearance" : "");
                    return;
                  }
                  if (name === "invite") {
                    if ($("youInviteSheet").classList.contains("hidden")) void showInviteSheet();else hideYouSheets("");
                    return;
                  }
                  if (name === "saved") {
                    var _show = $("youSavedSheet").classList.contains("hidden");
                    renderSavedPosts();
                    hideYouSheets(_show ? "saved" : "");
                    return;
                  }
                  if (name === "mpesa") {
                    setStatus("mpesaStatus", "");
                    $("mpesaDialog").showModal();
                    return;
                  }
                  if (name === "fees") {
                    openFeesDialog();
                    return;
                  }
                  _openYouEditor(name);
                }, renderChatUnread = function renderChatUnread() {
                  var badge = $("navChatsBadge");
                  badge.textContent = chatUnreadCount > 99 ? "99+" : String(chatUnreadCount);
                  badge.classList.toggle("hidden", chatUnreadCount <= 0);
                  filled($("youChatsValue"), chatUnreadCount > 0 ? String(chatUnreadCount) : "");
                  void setMessageBadge(chatUnreadCount + groupUnreadCount);
                }, renderUsernameAndInvite = function renderUsernameAndInvite() {
                  var handle = (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.username) || "";
                  if (document.activeElement !== $("profileUsername")) {
                    $("profileUsername").value = handle;
                  }
                  $("myInviteLink").value = handle ? buildInviteUrl(handle) : "";
                }, checkUsernameAvailability = function checkUsernameAvailability() {
                  window.clearTimeout(usernameCheckTimer);
                  var handle = normalizeUsername($("profileUsername").value);
                  if (!handle || handle === normalizeUsername(currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.username)) {
                    setStatus("usernameStatus", "");
                    return;
                  }
                  if (!isValidUsername(handle)) {
                    setStatus("usernameStatus", translate("Usernames are 3-30 characters: a-z, 0-9, underscore."), "error");
                    return;
                  }
                  usernameCheckTimer = window.setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
                    var _yield$supabase$rpc, data, error;
                    return _regenerator().w(function (_context3) {
                      while (1) switch (_context3.n) {
                        case 0:
                          _context3.n = 1;
                          return _supabase.rpc("username_available", {
                            p_username: handle
                          });
                        case 1:
                          _yield$supabase$rpc = _context3.v;
                          data = _yield$supabase$rpc.data;
                          error = _yield$supabase$rpc.error;
                          if (!(error && isMissingSchemaObject(error))) {
                            _context3.n = 2;
                            break;
                          }
                          setStatus("usernameStatus", translate("Usernames need the Supabase find-people migration first."), "error");
                          return _context3.a(2);
                        case 2:
                          if (!error) {
                            _context3.n = 3;
                            break;
                          }
                          console.error("Could not check that username:", error);
                          setStatus("usernameStatus", translate("That username could not be checked just now. Check your connection and try again."), "error");
                          return _context3.a(2);
                        case 3:
                          setStatus("usernameStatus", data ? translate("That username is free.") : translate("That username is already taken."));
                        case 4:
                          return _context3.a(2);
                      }
                    }, _callee3);
                  })), 400);
                }, profileProgrammeById = function profileProgrammeById(id) {
                  return programmeCatalogue.find(item => item.id === id) || null;
                }, classLevelCode = function classLevelCode(programme, year, semester) {
                  if (!programme || !year) return "";
                  var prefix = programme.level === "masters" ? "M" : programme.level === "phd" ? "P" : "";
                  return `${prefix}${year}.${semester || 1}`;
                }, populateClassYearOptions = function populateClassYearOptions() {
                  var programme = profileProgrammeById($("profileProgramme").value);
                  var yearSelect = $("profileStudyYear");
                  var current = yearSelect.value;
                  yearSelect.replaceChildren();
                  var blank = document.createElement("option");
                  blank.value = "";
                  blank.textContent = translate("Select year");
                  yearSelect.append(blank);
                  if (!programme) {
                    yearSelect.disabled = true;
                    $("profileSemester").disabled = true;
                    return;
                  }
                  yearSelect.disabled = false;
                  $("profileSemester").disabled = false;
                  var isPostgrad = programme.level === "masters" || programme.level === "phd";
                  for (var year = 1; year <= Math.min(programme.max_year || 4, 6); year += 1) {
                    var option = document.createElement("option");
                    option.value = String(year);
                    option.textContent = isPostgrad ? `M Year ${year}` : translate(`Year ${year}`);
                    yearSelect.append(option);
                  }
                  if ([...yearSelect.options].some(option => option.value === current)) {
                    yearSelect.value = current;
                  }
                }, renderProgrammeOptions = function renderProgrammeOptions() {
                  var select = $("profileProgramme");
                  var current = select.value;
                  select.replaceChildren();
                  var blank = document.createElement("option");
                  blank.value = "";
                  blank.textContent = translate("Not listed / other");
                  select.append(blank);
                  var schools = /* @__PURE__ */new Map();
                  var _iterator0 = _createForOfIteratorHelper(programmeCatalogue),
                    _step0;
                  try {
                    for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
                      var programme = _step0.value;
                      if (!schools.has(programme.school)) schools.set(programme.school, []);
                      schools.get(programme.school).push(programme);
                    }
                  } catch (err) {
                    _iterator0.e(err);
                  } finally {
                    _iterator0.f();
                  }
                  var _iterator1 = _createForOfIteratorHelper(schools),
                    _step1;
                  try {
                    for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
                      var _step1$value = _slicedToArray(_step1.value, 2),
                        school = _step1$value[0],
                        list = _step1$value[1];
                      var group = document.createElement("optgroup");
                      group.label = school;
                      var _iterator10 = _createForOfIteratorHelper(list),
                        _step10;
                      try {
                        for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
                          var _programme2 = _step10.value;
                          var option = document.createElement("option");
                          option.value = _programme2.id;
                          option.textContent = _programme2.name;
                          group.append(option);
                        }
                      } catch (err) {
                        _iterator10.e(err);
                      } finally {
                        _iterator10.f();
                      }
                      select.append(group);
                    }
                  } catch (err) {
                    _iterator1.e(err);
                  } finally {
                    _iterator1.f();
                  }
                  if (current && profileProgrammeById(current)) select.value = current;
                  populateClassYearOptions();
                }, updateClassLevelPreview = function updateClassLevelPreview() {
                  var preview = $("class-level-preview");
                  var programme = profileProgrammeById($("profileProgramme").value);
                  var level = classLevelCode(programme, Number($("profileStudyYear").value), Number($("profileSemester").value));
                  preview.textContent = programme && level ? `${translate("My class:")} ${level} · ${programme.name}` : "";
                }, syncClassLevelFromProfile = function syncClassLevelFromProfile() {
                  if (!currentProfile || !programmeCatalogue.length) return;
                  $("profileProgramme").value = currentProfile.programme_id || "";
                  populateClassYearOptions();
                  $("profileStudyYear").value = currentProfile.study_year ? String(currentProfile.study_year) : "";
                  $("profileSemester").value = currentProfile.semester ? String(currentProfile.semester) : "";
                  updateClassLevelPreview();
                }, isMissingRoleColumns = function isMissingRoleColumns(error) {
                  return isMissingSchemaObject(error);
                }, _note = function _note(text) {
                  var p = document.createElement("p");
                  p.className = "muted";
                  p.textContent = text;
                  return p;
                }, actionButton = function actionButton(label, handler) {
                  var button = document.createElement("button");
                  button.type = "button";
                  button.textContent = translate(label);
                  button.addEventListener("click", handler);
                  return button;
                }, describeAdminError = function describeAdminError(error) {
                  if ((error === null || error === void 0 ? void 0 : error.code) === "42501") return translate("Only an app admin can do that.");
                  if ((error === null || error === void 0 ? void 0 : error.code) === "P0001") return translate("That is the last admin. Appoint another admin first.");
                  if ((error === null || error === void 0 ? void 0 : error.code) === "P0002") return translate("That member no longer exists.");
                  return translate("Could not update that member: ") + ((error === null || error === void 0 ? void 0 : error.message) || "");
                }, renderMembership = function renderMembership() {
                  var role = (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.role) || "student";
                  var status = (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.verification_status) || "approved";
                  var requested = (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.requested_role) || "";
                  var roleLine = $("myRoleLine");
                  roleLine.replaceChildren();
                  var caption = document.createElement("span");
                  caption.textContent = translate("Your role") + ": ";
                  var value = document.createElement("strong");
                  value.textContent = roleName(role) || translate("Student");
                  roleLine.appendChild(caption);
                  roleLine.appendChild(value);
                  appendRoleBadge(roleLine, _objectSpread(_objectSpread({}, currentProfile), {}, {
                    role
                  }));
                  $("roleRequestFields").hidden = role === "admin";
                  $("profileRoleRequest").value = ROLE_REQUESTS.includes(requested) ? requested : "";
                  var banner = $("membershipStatus");
                  banner.classList.remove("warning");
                  if (status === "pending") {
                    banner.hidden = false;
                    banner.classList.add("warning");
                    banner.textContent = translate("Your role request is waiting for an app admin to review it. You have full student access while you wait.");
                  } else if (status === "rejected") {
                    banner.hidden = false;
                    banner.classList.add("warning");
                    banner.textContent = translate("An app admin could not confirm your last role request. You still have full student access, and you can ask again with proof.");
                  } else {
                    banner.hidden = true;
                    banner.textContent = "";
                  }
                  $("adminPanel").hidden = role !== "admin";
                  if (role === "admin") {
                    if (!adminRequestsLoaded) void loadAdminRequests();
                    void loadStaffReviews();
                    void refreshPromotionLedger();
                  }
                }, accountKind = function accountKind() {
                  var _currentUser$user_met;
                  var kind = String((currentUser === null || currentUser === void 0 || (_currentUser$user_met = currentUser.user_metadata) === null || _currentUser$user_met === void 0 ? void 0 : _currentUser$user_met.account_kind) || (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.role) || "student").toLowerCase();
                  return ["student", "lecturer", "security", "admin", "member", "company", "community"].includes(kind) ? kind : "student";
                }, hasUniversity = function hasUniversity() {
                  var _currentUser$user_met2;
                  return Boolean(String((currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.university) || (currentUser === null || currentUser === void 0 || (_currentUser$user_met2 = currentUser.user_metadata) === null || _currentUser$user_met2 === void 0 ? void 0 : _currentUser$user_met2.university) || "").trim());
                }, askForRegistrationNumber = function askForRegistrationNumber() {
                  if (hasNoCampusRole(accountKind())) return;
                  if (offlineMode) return;
                  var phoneAccount = isPhoneAccount(currentUser);
                  if (phoneAccount && hasUniversity()) return;
                  var staff = accountKind() === "lecturer" || accountKind() === "security";
                  showRegistrationGate({
                    staff,
                    askNumber: !phoneAccount && !myRegistrationNumber,
                    university: !hasUniversity(),
                    onSubmit: function () {
                      var _onSubmit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(raw, schoolName) {
                        var number, _yield$supabase$auth$, error, stored2, stored, _t2;
                        return _regenerator().w(function (_context4) {
                          while (1) switch (_context4.p = _context4.n) {
                            case 0:
                              number = normalizeIdNumber(raw);
                              if (!(number && !ID_NUMBER_PATTERN.test(number))) {
                                _context4.n = 1;
                                break;
                              }
                              return _context4.a(2, {
                                ok: false,
                                message: translate("That number does not look right. Enter it exactly as it appears on your card or student record: 3 to 32 letters, numbers, spaces, dashes, dots or slashes.")
                              });
                            case 1:
                              if (!number) {
                                _context4.n = 6;
                                break;
                              }
                              _context4.p = 2;
                              _context4.n = 3;
                              return _supabase.auth.updateUser({
                                data: staff ? {
                                  staff_id_number: number
                                } : {
                                  registration_number: number
                                }
                              });
                            case 3:
                              _yield$supabase$auth$ = _context4.v;
                              error = _yield$supabase$auth$.error;
                              if (!error) {
                                _context4.n = 4;
                                break;
                              }
                              throw error;
                            case 4:
                              _context4.n = 6;
                              break;
                            case 5:
                              _context4.p = 5;
                              _t2 = _context4.v;
                              console.error("Could not keep this number on the account:", _t2);
                              return _context4.a(2, {
                                ok: false,
                                message: "Could not save it: " + ((_t2 === null || _t2 === void 0 ? void 0 : _t2.message) || "Unknown error")
                              });
                            case 6:
                              if (!schoolName) {
                                _context4.n = 9;
                                break;
                              }
                              _context4.n = 7;
                              return saveUniversity(schoolName);
                            case 7:
                              stored2 = _context4.v;
                              if (stored2.ok) {
                                _context4.n = 8;
                                break;
                              }
                              return _context4.a(2, {
                                ok: false,
                                message: "Could not save your university: " + stored2.message
                              });
                            case 8:
                              $("profileUniversity").value = schoolName;
                              clearCampusRoster();
                            case 9:
                              if (!(!number || staff)) {
                                _context4.n = 10;
                                break;
                              }
                              return _context4.a(2, {
                                ok: true
                              });
                            case 10:
                              showSavedRegistrationNumber(number);
                              _context4.n = 11;
                              return saveRegistrationNumber(number);
                            case 11:
                              stored = _context4.v;
                              if (!stored.ok) {
                                console.warn("Number kept on the account; the shared table refused it:", stored.message);
                              }
                              return _context4.a(2, {
                                ok: true
                              });
                          }
                        }, _callee4, null, [[2, 5]]);
                      }));
                      function onSubmit(_x26, _x27) {
                        return _onSubmit.apply(this, arguments);
                      }
                      return onSubmit;
                    }(),
                    onLeave: () => $("logoutButton").click()
                  });
                }, showSavedRegistrationNumber = function showSavedRegistrationNumber(number) {
                  var input = $("profileRegistration");
                  myRegistrationNumber = number;
                  input.value = number;
                  input.disabled = true;
                  $("registrationHint").textContent = translate("Your registration number is saved. Only you and an app admin can see it - ask an admin if it needs correcting.");
                  renderYouSetup();
                }, askSchoolOnly = function askSchoolOnly() {
                  if (hasNoCampusRole(accountKind()) || hasUniversity()) return;
                  void askForRegistrationNumber();
                }, renderAdminRequests = function renderAdminRequests(members) {
                  var list = $("pendingMemberList");
                  list.replaceChildren();
                  if (!members.length) {
                    list.appendChild(_note(translate("No role requests are waiting.")));
                    return;
                  }
                  var _iterator11 = _createForOfIteratorHelper(members),
                    _step11;
                  try {
                    var _loop5 = function _loop5() {
                      var member = _step11.value;
                      var row = document.createElement("div");
                      row.className = "pending-member";
                      var meta = document.createElement("p");
                      meta.className = "pending-meta";
                      meta.textContent = [`@${member.username}`, member.full_name || translate("(no name)"), translate("Wants") + ": " + (roleName(member.requested_role) || translate("Unknown")), member.university || ""].filter(Boolean).join(" · ");
                      row.appendChild(meta);
                      row.appendChild(actionButton("Approve", () => runAdminAction(row, () => _supabase.rpc("approve_membership", {
                        p_user_id: member.id
                      }), translate("Approved") + `: @${member.username}`)));
                      row.appendChild(actionButton("Reject", () => runAdminAction(row, () => _supabase.rpc("reject_membership", {
                        p_user_id: member.id
                      }), translate("Rejected") + `: @${member.username}`)));
                      list.appendChild(row);
                    };
                    for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
                      _loop5();
                    }
                  } catch (err) {
                    _iterator11.e(err);
                  } finally {
                    _iterator11.f();
                  }
                }, renderAdminMember = function renderAdminMember(member) {
                  adminMember = member;
                  var box = $("adminMemberResult");
                  box.replaceChildren();
                  box.hidden = false;
                  var meta = document.createElement("p");
                  meta.className = "pending-meta";
                  meta.textContent = [`@${member.username}`, member.full_name || translate("(no name)"), translate("Current role") + ": " + (roleName(member.role) || translate("Student")), member.verification_status === "pending" ? translate("Waiting for review") : ""].filter(Boolean).join(" · ");
                  box.appendChild(meta);
                  var select = document.createElement("select");
                  select.setAttribute("aria-label", translate("Role"));
                  for (var _i4 = 0, _arr = ["student", "lecturer", "security", "chaplain", "admin"]; _i4 < _arr.length; _i4++) {
                    var role = _arr[_i4];
                    var option = document.createElement("option");
                    option.value = role;
                    option.textContent = roleName(role);
                    if (role === member.role) option.selected = true;
                    select.appendChild(option);
                  }
                  box.appendChild(select);
                  box.appendChild(actionButton("Save role", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
                    var role, _yield$supabase$rpc2, error, _t3;
                    return _regenerator().w(function (_context5) {
                      while (1) switch (_context5.p = _context5.n) {
                        case 0:
                          role = select.value;
                          if (!(role === member.role)) {
                            _context5.n = 1;
                            break;
                          }
                          setStatus("adminStatus", translate("That is already their role."), "error");
                          return _context5.a(2);
                        case 1:
                          setStatus("adminStatus", translate("Saving..."));
                          _context5.p = 2;
                          _context5.n = 3;
                          return _supabase.rpc("set_user_role", {
                            p_user_id: member.id,
                            p_role: role
                          });
                        case 3:
                          _yield$supabase$rpc2 = _context5.v;
                          error = _yield$supabase$rpc2.error;
                          if (!error) {
                            _context5.n = 4;
                            break;
                          }
                          throw error;
                        case 4:
                          setStatus("adminStatus", translate("Role updated") + `: @${member.username}`, "success");
                          _context5.n = 5;
                          return loadAdminRequests();
                        case 5:
                          $("adminMemberUsername").value = member.username;
                          _context5.n = 6;
                          return showAdminMember(member.username);
                        case 6:
                          _context5.n = 8;
                          break;
                        case 7:
                          _context5.p = 7;
                          _t3 = _context5.v;
                          console.error("Could not change the role:", _t3);
                          setStatus("adminStatus", describeAdminError(_t3), "error");
                        case 8:
                          return _context5.a(2);
                      }
                    }, _callee5, null, [[2, 7]]);
                  }))));
                  if (member.role === "student" && member.study_mode !== void 0) {
                    var modes = document.createElement("select");
                    modes.setAttribute("aria-label", translate("How you study"));
                    var labels = {
                      normal: "Normal studies",
                      retake: "Retake / supplementary",
                      online: "Online studies"
                    };
                    var _iterator12 = _createForOfIteratorHelper(STUDY_MODES),
                      _step12;
                    try {
                      for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
                        var mode = _step12.value;
                        var _option = document.createElement("option");
                        _option.value = mode;
                        _option.textContent = translate(labels[mode]);
                        if (mode === member.study_mode) _option.selected = true;
                        modes.appendChild(_option);
                      }
                    } catch (err) {
                      _iterator12.e(err);
                    } finally {
                      _iterator12.f();
                    }
                    box.appendChild(modes);
                    box.appendChild(actionButton("Save study mode", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
                      var _yield$supabase$rpc3, error, _t4;
                      return _regenerator().w(function (_context6) {
                        while (1) switch (_context6.p = _context6.n) {
                          case 0:
                            if (!(modes.value === member.study_mode)) {
                              _context6.n = 1;
                              break;
                            }
                            setStatus("adminStatus", translate("That is already how they study."), "error");
                            return _context6.a(2);
                          case 1:
                            setStatus("adminStatus", translate("Saving..."));
                            _context6.p = 2;
                            _context6.n = 3;
                            return _supabase.rpc("set_member_study_mode", {
                              p_user_id: member.id,
                              p_mode: modes.value
                            });
                          case 3:
                            _yield$supabase$rpc3 = _context6.v;
                            error = _yield$supabase$rpc3.error;
                            if (!error) {
                              _context6.n = 4;
                              break;
                            }
                            throw error;
                          case 4:
                            setStatus("adminStatus", translate("Study mode updated") + `: @${member.username}`, "success");
                            _context6.n = 5;
                            return loadStaffReviews();
                          case 5:
                            _context6.n = 6;
                            return showAdminMember(member.username);
                          case 6:
                            _context6.n = 8;
                            break;
                          case 7:
                            _context6.p = 7;
                            _t4 = _context6.v;
                            console.error("Could not change the study mode:", _t4);
                            setStatus("adminStatus", describeAdminError(_t4), "error");
                          case 8:
                            return _context6.a(2);
                        }
                      }, _callee6, null, [[2, 7]]);
                    }))));
                  }
                }, startLiveHomeUpdates = function startLiveHomeUpdates() {
                  if (!currentUser || offlineMode || accountKind() === "member") return;
                  {
                    watchNotifications();
                    void checkFoundItems();
                    window.clearInterval(storyRefreshTimer);
                    storyRefreshTimer = window.setInterval(() => {
                      if (document.visibilityState === "visible") void loadStories();
                    }, 6e4);
                    if (!offlineMode) {
                      void callWatchListening(false);
                      void startCallWatch();
                      void notifyAlreadyAllowed().then(allowed => {
                        if (!allowed) return;
                        void registerPush(_supabase, data => {
                          if ((data === null || data === void 0 ? void 0 : data.kind) === "call") {
                            window.location.href = `/messages.html?call=${encodeURIComponent(data.call || "")}&peer=${encodeURIComponent(data.from || data.thread || "")}`;
                            return;
                          }
                          void loadChatUnreadCount();
                        }).then(result => {
                          void markCallWatchPush(result);
                        });
                      });
                    }
                  }
                }, reconnectAfterOffline = function reconnectAfterOffline() {
                  if (!currentUser || isServiceRestrictedMode()) return;
                  var wasOffline = offlineMode;
                  void _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
                    var _data$session, _yield$supabase$auth$2, data, _t5;
                    return _regenerator().w(function (_context7) {
                      while (1) switch (_context7.p = _context7.n) {
                        case 0:
                          _context7.p = 0;
                          _context7.n = 1;
                          return _supabase.auth.getSession();
                        case 1:
                          _yield$supabase$auth$2 = _context7.v;
                          data = _yield$supabase$auth$2.data;
                          if ((_data$session = data.session) !== null && _data$session !== void 0 && _data$session.user) {
                            currentUser = data.session.user;
                            rememberOfflineUser(currentUser);
                          }
                          _context7.n = 3;
                          break;
                        case 2:
                          _context7.p = 2;
                          _t5 = _context7.v;
                          console.warn("Session could not be renewed yet:", _t5);
                        case 3:
                          offlineMode = false;
                          setOfflineBanner(false);
                          if (wasOffline) startLiveHomeUpdates();
                          void syncOfflineProfile();
                          void loadProfile();
                          void refreshBulletin();
                          if (accountKind() !== "member") {
                            void loadStories();
                            void loadChannels();
                            void loadFeed();
                            void loadNotifications();
                          }
                        case 4:
                          return _context7.a(2);
                      }
                    }, _callee7, null, [[0, 2]]);
                  }))();
                }, myCampus = function myCampus() {
                  return normalizeCampus(currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.university);
                }, myCompany = function myCompany() {
                  var _currentUser$user_met3;
                  return normalizeCompany((currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.company) || (currentUser === null || currentUser === void 0 || (_currentUser$user_met3 = currentUser.user_metadata) === null || _currentUser$user_met3 === void 0 ? void 0 : _currentUser$user_met3.company));
                }, zoneLabel = function zoneLabel(value) {
                  var name = String(value || "").trim();
                  return name.length > 28 ? name.slice(0, 27) + "…" : name;
                }, zoneHeadingLabel = function zoneHeadingLabel(rank) {
                  return rank === 1 ? translate("From your campus") : translate(myCampus() ? "From other schools" : "From everyone else");
                }, renderCampusZone = function renderCampusZone() {
                  var _currentUser$user_met4;
                  var chip = $("campusScopeButton");
                  if (!chip) return;
                  if (!myCampus() && !myCompany()) {
                    chip.classList.add("unknown");
                    chip.textContent = translate("Add your university or company to get your own feed");
                    return;
                  }
                  chip.classList.remove("unknown");
                  if (campusScope() !== "campus") {
                    chip.textContent = `🌍 ${translate("All schools")}`;
                    return;
                  }
                  var parts = [];
                  if (myCompany()) parts.push(`🏢 ${zoneLabel((currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.company) || (currentUser === null || currentUser === void 0 || (_currentUser$user_met4 = currentUser.user_metadata) === null || _currentUser$user_met4 === void 0 ? void 0 : _currentUser$user_met4.company))}`);
                  if (myCampus()) parts.push(`🏫 ${zoneLabel(currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.university)}`);
                  chip.textContent = `${parts.join(" · ")} · ${translate("Your zone first")}`;
                }, applyMemberView = function applyMemberView() {
                  var _$4;
                  var readerOnly = accountKind() === "member";
                  document.body.classList.toggle("bulletin-only", readerOnly);
                  (_$4 = $("bulletinWrite")) === null || _$4 === void 0 || _$4.classList.toggle("hidden", !currentUser);
                  if (accountKind() === "company") $("bulletinSection").value = "company";
                }, promotionDaysLeft = function promotionDaysLeft(row) {
                  var ms = new Date(row.ends_at).getTime() - Date.now();
                  return Number.isFinite(ms) && ms > 0 ? Math.ceil(ms / 864e5) : 0;
                }, promotionIsRunning = function promotionIsRunning(row) {
                  var starts = new Date(row.starts_at).getTime();
                  return Number.isFinite(starts) && starts <= Date.now() && promotionDaysLeft(row) > 0;
                }, promotionWindowLabel = function promotionWindowLabel(row) {
                  if (new Date(row.starts_at).getTime() > Date.now()) return translate("Not started yet");
                  var left = promotionDaysLeft(row);
                  if (!left) return translate("Closed");
                  return left === 1 ? translate("Closes today") : `${left} ${translate("days left")}`;
                }, promotedCardHTML = function promotedCardHTML(row) {
                  var actions = [];
                  var dial = String(row.contact || "").replace(/[^0-9+]/g, "");
                  if (dial) actions.push(`<a href="tel:${dial}">${escapeHTML(translate("Call"))}</a>`);
                  var safeLink = safeHttpURL(row.link);
                  if (safeLink) {
                    actions.push(`<a href="${escapeHTML(safeLink)}" target="_blank" rel="noopener noreferrer">${escapeHTML(translate("Open"))}</a>`);
                  }
                  return `<span class="promoted-flag">${escapeHTML(translate("Promoted"))}</span>
        <h3 class="promoted-business">${escapeHTML(row.business)}</h3>
        <p class="promoted-headline">${escapeHTML(row.headline)}</p>
        ${row.image_url ? `<img class="promoted-image" loading="lazy" decoding="async" src="${escapeHTML(row.image_url)}" alt="${escapeHTML(row.business)}">` : ""}
        ${row.body ? `<p class="promoted-body">${escapeHTML(row.body)}</p>` : ""}
        <div class="promoted-actions">${actions.join("")}<span class="promoted-closes">${escapeHTML(promotionWindowLabel(row))}</span></div>`;
                }, reelPromotionHTML = function reelPromotionHTML(row) {
                  var contact = String(row.contact || "").replace(/[^+\d]/g, "");
                  var safeLink = safeHttpURL(row.link);
                  var href = safeLink || (contact ? `tel:${contact}` : "");
                  var actions = href ? `<div class="promoted-actions"><a href="${escapeHTML(href)}" ${safeLink ? 'target="_blank" rel="noopener noreferrer"' : ""}>${escapeHTML(translate("Open"))}</a></div>` : "";
                  return `<article class="reel-card reel-sponsored-card" data-sponsored-placement="true" aria-label="${escapeHTML(translate("Sponsored"))}">
        <div class="reel-sponsored-content"><span class="promoted-flag">${escapeHTML(translate("Sponsored"))}</span>
        <h2 class="promoted-business">${escapeHTML(row.business)}</h2><p class="promoted-headline">${escapeHTML(row.headline)}</p>
        ${row.image_url ? `<img class="promoted-image" loading="lazy" decoding="async" src="${escapeHTML(row.image_url)}" alt="${escapeHTML(row.business)}">` : ""}
        ${row.body ? `<p class="promoted-body">${escapeHTML(row.body)}</p>` : ""}${actions}</div></article>`;
                }, renderReelPromotions = function renderReelPromotions(rows = livePromotionRows) {
                  var list = $("reelsList");
                  if (!list) return;
                  list.querySelectorAll("[data-sponsored-placement]").forEach(card => card.remove());
                  var organicReels = [...list.querySelectorAll(".reel-card:not([data-sponsored-placement])")];
                  if (!organicReels.length || !(rows !== null && rows !== void 0 && rows.length)) return;
                  [3, 8].forEach((afterCount, index) => {
                    var row = rows[index];
                    if (!row || organicReels.length < afterCount) return;
                    organicReels[afterCount - 1].insertAdjacentHTML("afterend", reelPromotionHTML(row));
                  });
                }, renderPromotionLedger = function renderPromotionLedger(rows, missing) {
                  var box = $("promotionList");
                  box.textContent = "";
                  if (missing) {
                    var note2 = document.createElement("p");
                    note2.className = "muted";
                    note2.textContent = translate("The placements table is not in the database yet. Apply the promotions section from database/RUN_ALL.sql in Supabase, then reload.");
                    box.appendChild(note2);
                    return;
                  }
                  if (rows.length === 0) {
                    var empty = document.createElement("p");
                    empty.className = "muted";
                    empty.textContent = translate("No placement has been sold yet.");
                    box.appendChild(empty);
                    return;
                  }
                  var _iterator13 = _createForOfIteratorHelper(rows),
                    _step13;
                  try {
                    for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
                      var row = _step13.value;
                      var line = document.createElement("div");
                      line.className = "promotion-row";
                      var meta = document.createElement("span");
                      meta.className = "promotion-meta";
                      meta.textContent = [row.business, row.headline, promotionWindowLabel(row), row.school_key || translate("every campus"), row.price_note].filter(Boolean).join(" · ");
                      line.appendChild(meta);
                      if (promotionIsRunning(row)) {
                        var retire = document.createElement("button");
                        retire.type = "button";
                        retire.className = "secondary";
                        retire.dataset.retirePromotion = row.id;
                        retire.textContent = translate("Take it off now");
                        line.appendChild(retire);
                      }
                      box.appendChild(line);
                    }
                  } catch (err) {
                    _iterator13.e(err);
                  } finally {
                    _iterator13.f();
                  }
                }, updateLoadOlderPostsButton = function updateLoadOlderPostsButton() {
                  var button = $("loadOlderPostsButton");
                  if (button) {
                    button.hidden = !feedHasMore;
                    button.disabled = isLoadingOlderPosts;
                    button.textContent = isLoadingOlderPosts ? translate("Loading…") : translate("Load older posts");
                  }
                }, mergeFeedPage = function mergeFeedPage(current, page) {
                  var mergeUnique = (left = [], right = [], keyOf = item => item.id) => {
                    var seen = /* @__PURE__ */new Set();
                    return [...left, ...right].filter(item => {
                      var key = keyOf(item);
                      if (key == null || seen.has(key)) return false;
                      seen.add(key);
                      return true;
                    });
                  };
                  return _objectSpread(_objectSpread({}, current), {}, {
                    posts: mergeUnique(current.posts, page.posts),
                    companyPosts: mergeUnique(current.companyPosts, page.companyPosts),
                    ownPosts: mergeUnique(current.ownPosts, page.ownPosts),
                    otherPosts: mergeUnique(current.otherPosts, page.otherPosts),
                    profiles: mergeUnique(current.profiles, page.profiles, item => item.id || item.user_id),
                    comments: mergeUnique(current.comments, page.comments),
                    reactionRows: mergeUnique(current.reactionRows, page.reactionRows, item => `${item.post_id}:${item.user_id || item.reaction || "count"}`),
                    likedPreviewRows: mergeUnique(current.likedPreviewRows, page.likedPreviewRows, item => `${item.post_id}:${item.user_id}`),
                    repostRows: mergeUnique(current.repostRows, page.repostRows, item => `${item.post_id}:${item.user_id}`),
                    hasReactionSummary: current.hasReactionSummary && page.hasReactionSummary,
                    feedStatus: page.feedStatus || current.feedStatus,
                    feedStatusKind: page.feedStatusKind || current.feedStatusKind,
                    hasMorePosts: page.hasMorePosts
                  });
                }, likedByButtonMarkup = function likedByButtonMarkup(postId, likeRows, profileMap, likeCount, extraClass = "") {
                  if (!likeCount) return "";
                  var people = [...new Map((likeRows || []).filter(row => row === null || row === void 0 ? void 0 : row.user_id).map(row => [row.user_id, row])).values()];
                  var preview = people.slice(0, 3);
                  var first = people[0];
                  var firstProfile = first ? profileMap.get(first.user_id) : null;
                  var firstName = (first === null || first === void 0 ? void 0 : first.user_id) === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id) ? translate("You") : (firstProfile === null || firstProfile === void 0 ? void 0 : firstProfile.full_name) || (firstProfile === null || firstProfile === void 0 ? void 0 : firstProfile.username) || translate("Campus Connect member");
                  var avatars = preview.map(row => {
                    var profile = profileMap.get(row.user_id);
                    var name = (profile === null || profile === void 0 ? void 0 : profile.full_name) || (profile === null || profile === void 0 ? void 0 : profile.username) || translate("Campus Connect member");
                    return `<span class="ig-liked-avatar">${profile !== null && profile !== void 0 && profile.avatar_url ? `<img src="${escapeHTML(profile.avatar_url)}" alt="" loading="lazy" decoding="async">` : escapeHTML(name.trim().charAt(0).toUpperCase() || "C")}</span>`;
                  }).join("");
                  var copy = people.length ? `${escapeHTML(translate("Liked by"))} <strong>${escapeHTML(firstName)}</strong>${likeCount > 1 ? ` ${escapeHTML(translate("and others"))}` : ""}` : `<strong>${escapeHTML(String(likeCount))}</strong> ${escapeHTML(translate(likeCount === 1 ? "like" : "likes"))}`;
                  return `<button type="button" class="ig-social-proof ${extraClass}" data-action="show-likers" data-id="${escapeHTML(postId)}" aria-label="${escapeHTML(translate("View people who liked this post"))}"><span class="ig-liked-avatars" aria-hidden="true">${avatars}</span><span>${copy}</span></button>`;
                }, renderReels = function renderReels(posts, profileMap, reactionsByPost, commentsByPost, repostRows, hasReactionSummary, likedPreviewRows = []) {
                  var reels = (posts || []).filter(post => isVideoUrl(post.image_url));
                  var repostCounts = /* @__PURE__ */new Map();
                  var myReposts = /* @__PURE__ */new Set();
                  var _iterator14 = _createForOfIteratorHelper(repostRows || []),
                    _step14;
                  try {
                    for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
                      var repost = _step14.value;
                      repostCounts.set(repost.post_id, (repostCounts.get(repost.post_id) || 0) + 1);
                      if (repost.user_id === currentUser.id) myReposts.add(repost.post_id);
                    }
                  } catch (err) {
                    _iterator14.e(err);
                  } finally {
                    _iterator14.f();
                  }
                  var likesByPost = /* @__PURE__ */new Map();
                  var _iterator15 = _createForOfIteratorHelper(likedPreviewRows || []),
                    _step15;
                  try {
                    for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
                      var like = _step15.value;
                      if (!likesByPost.has(like.post_id)) likesByPost.set(like.post_id, []);
                      likesByPost.get(like.post_id).push(like);
                    }
                  } catch (err) {
                    _iterator15.e(err);
                  } finally {
                    _iterator15.f();
                  }
                  var list = $("reelsList");
                  if (!list) return;
                  if (!reels.length) {
                    list.innerHTML = '<div class="reel-list-empty">' + escapeHTML(translate("No video Reels yet. Share a video post to start the feed.")) + "</div>";
                    return;
                  }
                  list.innerHTML = reels.map(post => {
                    var _find, _postReactions$get;
                    var author = profileMap.get(post.user_id);
                    var authorName = (author === null || author === void 0 ? void 0 : author.full_name) || (author === null || author === void 0 ? void 0 : author.username) || translate("Student");
                    var caption = post.caption || "";
                    var postReactions = reactionsByPost.get(post.id) || /* @__PURE__ */new Map();
                    var myReaction = ((_find = [...postReactions.values()].find(reaction => reaction.my_reaction)) === null || _find === void 0 ? void 0 : _find.my_reaction) || "";
                    var likeCount = ((_postReactions$get = postReactions.get("❤️")) === null || _postReactions$get === void 0 ? void 0 : _postReactions$get.reaction_count) || 0;
                    var postComments = commentsByPost.get(post.id) || [];
                    var postId = escapeHTML(post.id);
                    var captionLong = caption.length > 100;
                    var commentsMarkup = postComments.map(comment => {
                      var commenter = profileMap.get(comment.user_id);
                      return '<p class="ig-comment"><strong>' + escapeHTML((commenter === null || commenter === void 0 ? void 0 : commenter.full_name) || (commenter === null || commenter === void 0 ? void 0 : commenter.username) || translate("Student")) + "</strong> " + escapeHTML(comment.content || "") + "</p>";
                    }).join("");
                    var shortCaption = escapeHTML(caption.slice(0, 100)) + (captionLong ? '… <button type="button" class="ig-more" data-action="expand-caption">' + escapeHTML(translate("more")) + "</button>" : "");
                    var fullCaption = captionLong ? '<span class="ig-caption-full">' + escapeHTML(caption) + "</span>" : "";
                    return '<article class="ig-post reel-card' + (openReelCommentsPostId === post.id ? " reel-comments-open" : "") + '" id="reel-' + postId + '" data-post-id="' + postId + '" data-author="' + escapeHTML(authorName) + '" data-audience="' + escapeHTML(post.audience || "people") + '" data-media="' + escapeHTML(post.image_url) + '" data-kind="video" data-own="' + (post.user_id === currentUser.id) + '"><div class="post-video-wrap reel-video-wrap"><video class="reel-video" playsinline preload="metadata" data-media-source="' + escapeHTML(post.media_source || post.image_url) + '" src="' + escapeHTML(post.image_url) + '" aria-label="' + escapeHTML(authorName) + `'s video"></video><div class="reel-like-burst" aria-hidden="true">` + POST_ICONS.heart + '</div><div class="reel-ended"><button type="button" class="reel-watch-more" data-action="reel-more"><span aria-hidden="true">▶</span>' + escapeHTML(translate("Watch more Reels")) + '</button><button type="button" class="reel-watch-again" data-action="reel-replay">' + escapeHTML(translate("Watch again")) + '</button></div></div><div class="reel-shade"></div><header class="reel-head"><span class="reel-author-ring"><span class="reel-author-avatar">' + (author !== null && author !== void 0 && author.avatar_url ? '<img src="' + escapeHTML(author.avatar_url) + '" alt="" loading="lazy" decoding="async">' : escapeHTML(authorName.charAt(0).toUpperCase() || "S")) + '</span></span><span class="reel-headline"><span class="reel-username">' + escapeHTML((author === null || author === void 0 ? void 0 : author.username) || authorName) + '</span><span class="reel-audio">♫ ' + escapeHTML((author === null || author === void 0 ? void 0 : author.username) || authorName) + " · " + escapeHTML(translate("Original audio")) + '</span></span><button type="button" class="reel-head-action" data-action="post-menu" data-id="' + postId + '" aria-label="' + escapeHTML(translate("More options")) + '">' + POST_ICONS.dots + '</button><button type="button" class="reel-head-action" data-action="toggle-video-mute" aria-label="' + escapeHTML(translate("Unmute video")) + '" aria-pressed="false">🔇</button></header><div class="reel-actions" aria-label="' + escapeHTML(translate("Reel actions")) + '"><button type="button" class="reel-action ig-like' + (myReaction === "❤️" ? " is-on" : "") + '" data-action="reaction" data-id="' + postId + '" data-reaction="❤️" ' + (hasReactionSummary ? "" : "disabled") + ' aria-pressed="' + (myReaction === "❤️") + '" aria-label="' + escapeHTML(translate("Like")) + '">' + POST_ICONS.heart + '<span class="reel-action-count">' + (hasReactionSummary && likeCount ? likeCount : "") + '</span></button><button type="button" class="reel-action" data-action="focus-comment" data-id="' + postId + '" aria-label="' + escapeHTML(translate("Comment")) + '">' + POST_ICONS.comment + '<span class="reel-action-count">' + (postComments.length || "") + '</span></button><button type="button" class="reel-action' + (myReposts.has(post.id) ? " is-on" : "") + '" data-action="reel-repost" data-id="' + postId + '" aria-pressed="' + myReposts.has(post.id) + '" aria-label="' + escapeHTML(translate("Repost")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3l4 4-4 4"/><path d="M3 11V9a2 2 0 0 1 2-2h16M7 21l-4-4 4-4"/><path d="M21 13v2a2 2 0 0 1-2 2H3"/></svg><span class="reel-action-count">' + (repostCounts.get(post.id) || "") + '</span></button><button type="button" class="reel-action" data-action="share-post" data-id="' + postId + '" data-text="' + escapeHTML(caption.slice(0, 180)) + '" data-author="' + escapeHTML(authorName) + '" aria-label="' + escapeHTML(translate("Share")) + '">' + POST_ICONS.share + '</button><button type="button" class="reel-action ig-save' + (isPostSaved(post.id) ? " is-on" : "") + '" data-action="save-post" data-id="' + postId + '" data-author="' + escapeHTML(authorName) + '" data-snippet="' + escapeHTML(caption.slice(0, 90)) + '" data-created="' + escapeHTML(post.created_at || "") + '" aria-pressed="' + isPostSaved(post.id) + '" aria-label="' + escapeHTML(translate("Save")) + '">' + POST_ICONS.bookmark + "</button></div>" + likedByButtonMarkup(postId, likesByPost.get(post.id) || [], profileMap, likeCount, "reel-likers") + '<p class="reel-caption ig-post-caption"><strong class="ig-caption-author">' + escapeHTML(authorName) + '</strong> <span class="ig-caption-short">' + shortCaption + "</span>" + fullCaption + '<span class="reel-time">' + escapeHTML(timeAgo(post.created_at)) + '</span></p><section class="reel-comments" aria-label="' + escapeHTML(translate("Comments")) + '"><button type="button" class="reel-comment-close" data-action="close-reel-comments" aria-label="' + escapeHTML(translate("Close")) + '">×</button><div class="ig-comments">' + (commentsMarkup || '<p class="muted">' + escapeHTML(translate("No comments yet.")) + "</p>") + '</div><form class="comment-form ig-comment-form reel-comment-form" data-post-id="' + postId + '"><input name="comment" maxlength="1000" placeholder="' + escapeHTML(translate("Write a comment...")) + '" required><button type="submit" class="ig-send">' + escapeHTML(translate("Send")) + "</button></form></section></article>";
                  }).join("");
                  renderReelPromotions();
                  list.querySelectorAll("video.reel-video").forEach(video => {
                    video.addEventListener("ended", () => {
                      var _video$closest2;
                      return (_video$closest2 = video.closest(".reel-card")) === null || _video$closest2 === void 0 ? void 0 : _video$closest2.classList.add("ended");
                    });
                    video.addEventListener("play", () => {
                      var _video$closest3;
                      return (_video$closest3 = video.closest(".reel-card")) === null || _video$closest3 === void 0 ? void 0 : _video$closest3.classList.remove("ended");
                    });
                  });
                  hydratePostMedia(list);
                  $("reelsStatus").textContent = "";
                }, renderFeed = function renderFeed(savedFeed) {
                  var _window$location$hash;
                  stopFeedVideoPlayback();
                  var feed = freshFeed(savedFeed);
                  var companyPosts = feed.companyPosts,
                    ownPosts = feed.ownPosts,
                    otherPosts = feed.otherPosts,
                    posts = feed.posts,
                    profiles = feed.profiles,
                    comments = feed.comments,
                    reactionRows = feed.reactionRows,
                    _feed$likedPreviewRow = feed.likedPreviewRows,
                    likedPreviewRows = _feed$likedPreviewRow === void 0 ? [] : _feed$likedPreviewRow,
                    _feed$repostRows = feed.repostRows,
                    repostRows = _feed$repostRows === void 0 ? [] : _feed$repostRows,
                    hasReactionSummary = feed.hasReactionSummary,
                    feedStatus = feed.feedStatus,
                    feedStatusKind = feed.feedStatusKind;
                  if (posts.length === 0) {
                    $("feed").textContent = "";
                    var emptyFeed = document.createElement("p");
                    emptyFeed.textContent = translate("No posts yet. Be the first to share!");
                    $("feed").appendChild(emptyFeed);
                    renderReels([], /* @__PURE__ */new Map(), /* @__PURE__ */new Map(), /* @__PURE__ */new Map(), [], hasReactionSummary, []);
                    setStatus("feedStatus", "");
                    return;
                  }
                  var profileMap = new Map((profiles || []).map(profile => [profile.id, profile]));
                  var reactionsByPost = /* @__PURE__ */new Map();
                  var _iterator16 = _createForOfIteratorHelper(reactionRows),
                    _step16;
                  try {
                    for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
                      var reaction = _step16.value;
                      if (!reactionsByPost.has(reaction.post_id)) {
                        reactionsByPost.set(reaction.post_id, /* @__PURE__ */new Map());
                      }
                      reactionsByPost.get(reaction.post_id).set(reaction.reaction, reaction);
                    }
                  } catch (err) {
                    _iterator16.e(err);
                  } finally {
                    _iterator16.f();
                  }
                  var commentsByPost = /* @__PURE__ */new Map();
                  var _iterator17 = _createForOfIteratorHelper(comments),
                    _step17;
                  try {
                    for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
                      var comment = _step17.value;
                      if (!commentsByPost.has(comment.post_id)) commentsByPost.set(comment.post_id, []);
                      commentsByPost.get(comment.post_id).push(comment);
                    }
                  } catch (err) {
                    _iterator17.e(err);
                  } finally {
                    _iterator17.f();
                  }
                  var likesByPost = /* @__PURE__ */new Map();
                  var _iterator18 = _createForOfIteratorHelper(likedPreviewRows),
                    _step18;
                  try {
                    for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
                      var like = _step18.value;
                      if (!likesByPost.has(like.post_id)) likesByPost.set(like.post_id, []);
                      likesByPost.get(like.post_id).push(like);
                    }
                  } catch (err) {
                    _iterator18.e(err);
                  } finally {
                    _iterator18.f();
                  }
                  var repostCounts = /* @__PURE__ */new Map();
                  var myReposts = /* @__PURE__ */new Set();
                  var _iterator19 = _createForOfIteratorHelper(repostRows),
                    _step19;
                  try {
                    for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
                      var repost = _step19.value;
                      repostCounts.set(repost.post_id, (repostCounts.get(repost.post_id) || 0) + 1);
                      if (repost.user_id === currentUser.id) myReposts.add(repost.post_id);
                    }
                  } catch (err) {
                    _iterator19.e(err);
                  } finally {
                    _iterator19.f();
                  }
                  var postCard = post => {
                    var _find2, _postReactions$get2;
                    var author = profileMap.get(post.user_id);
                    var postReactions = reactionsByPost.get(post.id) || /* @__PURE__ */new Map();
                    var postComments = commentsByPost.get(post.id) || [];
                    var myReaction = ((_find2 = [...postReactions.values()].find(reaction => reaction.my_reaction)) === null || _find2 === void 0 ? void 0 : _find2.my_reaction) || "";
                    var authorName = (author === null || author === void 0 ? void 0 : author.full_name) || (author === null || author === void 0 ? void 0 : author.username) || "Student";
                    var audienceLabel = post.audience === "world" ? translate("World") : post.audience === "school" ? translate("My school") : translate("Campus Connect members");
                    var postId = escapeHTML(post.id);
                    var captionText = post.caption || "";
                    var likeCount = ((_postReactions$get2 = postReactions.get("❤️")) === null || _postReactions$get2 === void 0 ? void 0 : _postReactions$get2.reaction_count) || 0;
                    var canLike = hasReactionSummary;
                    var likeRows = likesByPost.get(post.id) || [];
                    var likedByHTML = likedByButtonMarkup(postId, likeRows, profileMap, likeCount);
                    var mediaURL = post.image_url || "";
                    var mediaSource = post.media_source || mediaURL;
                    var isVoice = isVoiceUrl(mediaURL);
                    var isVideo = isVideoUrl(mediaURL);
                    var hasKnownExtension = /\.(mp4|webm|mov|m4v|3gp|mkv|avi|mp3|m4a|wav|aac|flac|opus|oga|weba|wma|aiff|amr|avif|bmp|gif|jpe?g|png|svg|webp|heic|heif)(\?.*)?$/i.test(mediaURL);
                    var isImage = !isVoice && !isVideo && (!hasKnownExtension || isImageUrl(mediaURL));
                    var mediaKind = isVoice ? "voice" : isVideo ? "video" : isImage ? "photo" : "file";
                    var postMediaItems = (Array.isArray(post.media_items) && post.media_items.length ? post.media_items : mediaURL ? [{
                      url: mediaURL,
                      source_url: mediaSource
                    }] : []).filter(item => item === null || item === void 0 ? void 0 : item.url);
                    var renderPostMediaItem = (item, index) => {
                      var url = item.url;
                      var source = item.source_url || url;
                      var itemIsVideo = item.type === "video" || isVideoUrl(url);
                      var itemIsVoice = isVoiceUrl(url);
                      var itemIsImage = !itemIsVideo && !itemIsVoice && isImageUrl(url);
                      var content = itemIsVideo ? `<div class="post-video-wrap"><video class="post-video" controls muted loop preload="metadata" playsinline data-media-source="${escapeHTML(source)}" src="${escapeHTML(url)}"></video><button type="button" class="post-video-mute" data-action="toggle-video-mute" aria-label="${escapeHTML(translate("Unmute video"))}" aria-pressed="false" title="${escapeHTML(translate("Unmute video"))}">🔇</button></div>` : itemIsVoice ? `<div class="post-voice-wrap" data-voice-src="${escapeHTML(url)}" data-media-source="${escapeHTML(source)}"></div>` : itemIsImage ? `<img loading="lazy" decoding="async" data-media-source="${escapeHTML(source)}" src="${escapeHTML(url)}" alt="Post media ${index + 1}">` : safeHttpURL(url) ? `<a class="post-file" href="${escapeHTML(safeHttpURL(url))}" target="_blank" rel="noopener noreferrer">📎 ${escapeHTML(translate("Open file"))}</a>` : `<span class="post-file">📎 ${escapeHTML(translate("Open file"))}</span>`;
                      return `<div class="post-media-slide">${content}</div>`;
                    };
                    var mediaHTML = postMediaItems.length > 1 ? `<div class="post-media-carousel" data-media-carousel><span class="post-media-count">1 / ${postMediaItems.length}</span><div class="post-media-track">${postMediaItems.map(renderPostMediaItem).join("")}</div><button type="button" class="post-media-nav post-media-prev" data-action="media-prev" aria-label="Previous media">‹</button><button type="button" class="post-media-nav post-media-next" data-action="media-next" aria-label="Next media">›</button><div class="post-media-dots">${postMediaItems.map((_, index) => `<i${index === 0 ? ' class="is-active"' : ""}></i>`).join("")}</div></div>` : postMediaItems.length ? renderPostMediaItem(postMediaItems[0], 0) : !mediaURL ? "" : isVoice ? `<div class="post-voice-wrap" data-voice-src="${escapeHTML(mediaURL)}" data-media-source="${escapeHTML(mediaSource)}"></div>` : isVideo ? `<div class="post-video-wrap"><video class="post-video" controls muted loop preload="metadata" playsinline data-media-source="${escapeHTML(mediaSource)}" src="${escapeHTML(mediaURL)}"></video><button type="button" class="post-video-mute" data-action="toggle-video-mute" aria-label="${escapeHTML(translate("Unmute video"))}" aria-pressed="false" title="${escapeHTML(translate("Unmute video"))}">🔇</button></div>` : isImage ? `<img class="post-image" loading="lazy" decoding="async" data-media-source="${escapeHTML(mediaSource)}" src="${escapeHTML(mediaURL)}" alt="Post media">` : safeHttpURL(mediaURL) ? `<a class="post-file" href="${escapeHTML(safeHttpURL(mediaURL))}" target="_blank" rel="noopener noreferrer">📎 ${escapeHTML(safeFileLabel(mediaURL) || translate("Open file"))}</a>` : `<span class="post-file">📎 ${escapeHTML(translate("Open file"))}</span>`;
                    var longCaption = captionText.length > 140;
                    var captionHTML = captionText ? `<p class="ig-post-caption"><strong class="ig-caption-author">${escapeHTML(authorName)}</strong> <span class="ig-caption-short">${escapeHTML(captionText.slice(0, 140))}${longCaption ? `… <button type="button" class="ig-more" data-action="expand-caption">${escapeHTML(translate("more"))}</button>` : ""}</span>${longCaption ? `<span class="ig-caption-full">${escapeHTML(captionText)}</span>` : ""}</p>` : "";
                    var commentsLabel = `${translate("View all")} ${postComments.length} ${translate(postComments.length === 1 ? "comment" : "comments")}`;
                    var commentsHTML = `
            ${postComments.length ? `<button type="button" class="ig-comments-toggle" data-action="toggle-comments"
              data-label="${escapeHTML(commentsLabel)}" aria-expanded="false">${escapeHTML(commentsLabel)}</button>` : ""}
            <div class="ig-comments hidden">
              ${postComments.map(comment => {
                      var commenter = profileMap.get(comment.user_id);
                      return `<p class="ig-comment"><strong>${escapeHTML((commenter === null || commenter === void 0 ? void 0 : commenter.full_name) || (commenter === null || commenter === void 0 ? void 0 : commenter.username) || "Student")}</strong> ${escapeHTML(comment.content || "")}</p>`;
                    }).join("")}
            </div>
          `;
                    return `
            <article class="ig-post" id="post-${postId}" data-post-id="${postId}"
              data-author="${escapeHTML(authorName)}" data-audience="${escapeHTML(post.audience || "people")}" data-media="${escapeHTML(mediaURL)}"
              data-kind="${mediaKind}" data-own="${post.user_id === currentUser.id}">
              <header class="ig-post-head">
                <span class="ig-post-avatar">${author !== null && author !== void 0 && author.avatar_url ? `<img src="${escapeHTML(author.avatar_url)}" alt="" loading="lazy" decoding="async">` : escapeHTML(authorName.charAt(0).toUpperCase() || "S")}</span>
                <span class="ig-post-headline">
                  <span class="ig-post-author">${escapeHTML(authorName)}${memberRole(author) ? ` <span class="role-badge ${memberRole(author)}">${escapeHTML(roleName(author.role))}</span>` : ""}</span>
                  <span class="ig-post-time">${post.created_at ? escapeHTML(timeAgo(post.created_at)) : ""} · ${escapeHTML(audienceLabel)}</span>
                </span>
                <button type="button" class="ig-icon-button ig-post-menu" data-action="post-menu"
                        data-id="${postId}" aria-label="${escapeHTML(translate("More options"))}"
                        title="${escapeHTML(translate("More options"))}">${POST_ICONS.dots}</button>
              </header>

              ${mediaHTML}

              <div class="ig-post-bar">
                <button type="button" class="ig-icon-button ig-like${myReaction === "❤️" ? " is-on" : ""}"
                        data-action="reaction" data-id="${postId}" data-reaction="❤️"
                        ${canLike ? "" : "disabled"} aria-pressed="${myReaction === "❤️"}"
                        aria-label="${escapeHTML(translate("Like"))}" title="${escapeHTML(translate("Like"))}">
                  ${POST_ICONS.heart}<span class="ig-count">${canLike && likeCount ? likeCount : ""}</span>
                </button>
                <button type="button" class="ig-icon-button" data-action="focus-comment" data-id="${postId}"
                        aria-label="${escapeHTML(translate("Comment"))}" title="${escapeHTML(translate("Comment"))}">
                  ${POST_ICONS.comment}<span class="ig-count">${postComments.length || ""}</span>
                </button>
                <button type="button" class="ig-icon-button ig-repost${myReposts.has(post.id) ? " is-on" : ""}"
                        data-action="repost" data-id="${postId}" aria-pressed="${myReposts.has(post.id)}"
                        aria-label="${escapeHTML(translate("Repost"))}" title="${escapeHTML(translate("Repost"))}">
                  ${POST_ICONS.repost}<span class="ig-count">${repostCounts.get(post.id) || ""}</span>
                </button>
                <button type="button" class="ig-icon-button" data-action="share-post" data-id="${postId}"
                        data-text="${escapeHTML(captionText.slice(0, 180))}" data-author="${escapeHTML(authorName)}"
                        aria-label="${escapeHTML(translate("Share"))}" title="${escapeHTML(translate("Share"))}">${POST_ICONS.share}</button>
                <button type="button" class="ig-icon-button ig-save${isPostSaved(post.id) ? " is-on" : ""}"
                        data-action="save-post" data-id="${postId}" data-author="${escapeHTML(authorName)}"
                        data-snippet="${escapeHTML(captionText.slice(0, 90))}" data-created="${escapeHTML(post.created_at || "")}" aria-pressed="${isPostSaved(post.id)}"
                        aria-label="${escapeHTML(translate("Save"))}" title="${escapeHTML(translate("Save"))}">${POST_ICONS.bookmark}</button>
              </div>

              ${likedByHTML}
              ${captionHTML}
              ${post.created_at ? `<p class="ig-post-date">${escapeHTML(timeAgo(post.created_at))}</p>` : ""}
              ${commentsHTML}

              <form class="comment-form ig-comment-form" data-post-id="${postId}">
                <input name="comment" maxlength="1000"
                  placeholder="${escapeHTML(translate("Write a comment..."))}" required>
                <button type="submit" class="ig-send">${escapeHTML(translate("Send"))}</button>
              </form>
            </article>
          `;
                  };
                  var feedGroups = [{
                    rows: companyPosts,
                    rank: 0
                  }, {
                    rows: ownPosts,
                    rank: 1
                  }, {
                    rows: otherPosts,
                    rank: 2
                  }].filter(group => group.rows.length);
                  $("feed").innerHTML = feedGroups.map((group, index) => {
                    var heading = index > 0 ? zoneHeadingLabel(group.rank) : "";
                    if (!heading && group.rank === 2 && myCampus() && !myCompany()) {
                      heading = translate("Nothing from your campus yet. Other schools are below.");
                    }
                    return (heading ? `<p class="campus-other-heading">${escapeHTML(heading)}</p>` : "") + group.rows.map(postCard).join("");
                  }).join("");
                  hydratePostMedia($("feed"));
                  renderReels(posts, profileMap, reactionsByPost, commentsByPost, repostRows, hasReactionSummary, likedPreviewRows);
                  observeFeedVideos();
                  var sharedPostId = (_window$location$hash = window.location.hash.match(/^#post-([0-9a-f-]{36})$/i)) === null || _window$location$hash === void 0 ? void 0 : _window$location$hash[1];
                  if (sharedPostId) {
                    window.requestAnimationFrame(() => {
                      var _document$getElementB;
                      (_document$getElementB = document.getElementById(`post-${sharedPostId}`)) === null || _document$getElementB === void 0 || _document$getElementB.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                      });
                    });
                  }
                  setStatus("feedStatus", feedStatus, feedStatusKind);
                }, watchNotifications = function watchNotifications() {
                  if (offlineMode || isServiceRestrictedMode()) return;
                  if (notificationChannel) {
                    _supabase.removeChannel(notificationChannel);
                  }
                  window.clearTimeout(notificationRefreshTimer);
                  notificationChannel = _supabase.channel(`notifications-${currentUser.id}`).on("postgres_changes", {
                    event: "INSERT",
                    schema: "public",
                    table: "notifications",
                    filter: `recipient_id=eq.${currentUser.id}`
                  }, () => {
                    window.clearTimeout(notificationRefreshTimer);
                    notificationRefreshTimer = window.setTimeout(() => {
                      if (document.visibilityState === "visible") {
                        void loadNotifications();
                        void checkFoundItems({
                          announce: true
                        });
                      }
                    }, 500);
                  }).on("postgres_changes", {
                    event: "INSERT",
                    schema: "public",
                    table: "messages",
                    filter: `receiver_id=eq.${currentUser.id}`
                  }, ({
                    new: message
                  }) => {
                    if (isChatMutedHere(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id, message === null || message === void 0 ? void 0 : message.sender_id)) return;
                    void playMessageTone();
                    void loadChatUnreadCount();
                  }).subscribe(status => {
                    if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
                      setStatus("notificationStatus", "Live notifications are unavailable. They will appear when the page reloads.", "error");
                    }
                  });
                }, mediaFileExtension = function mediaFileExtension(name) {
                  var match = /\.(mp4|webm|ogg|mov|m4v|m4a|mp3|wav|jpg|jpeg|png|gif|webp|avif|heic|heif)$/i.exec(name || "");
                  return match ? match[0].toLowerCase() : "";
                }, mediaFileName = function mediaFileName(url, author, isVideo) {
                  var leaf;
                  try {
                    var path = decodeURIComponent(new URL(url, window.location.origin).pathname);
                    leaf = path.split("/").pop() || "";
                  } catch (_unused0) {
                    leaf = "";
                  }
                  var extension = mediaFileExtension(leaf) || (isVideo ? ".mp4" : ".jpg");
                  var slug = String(author || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 28);
                  return `${slug || "campus-connect"}-${(/* @__PURE__ */new Date()).toISOString().slice(0, 10)}${extension}`;
                }, storyDwellMs = function storyDwellMs(story) {
                  var characters = String((story === null || story === void 0 ? void 0 : story.content) || "").length;
                  return Math.min(24e3, STORY_AUTO_ADVANCE_MS + Math.max(0, characters - 45) * 95);
                }, clearStoryAdvance = function clearStoryAdvance() {
                  if (storyAdvanceTimer) window.clearTimeout(storyAdvanceTimer);
                  storyAdvanceTimer = 0;
                }, timeAgo = function timeAgo(value) {
                  var created = new Date(value).getTime();
                  if (!Number.isFinite(created)) return translate("Just now");
                  var seconds = Math.max(0, Math.floor((Date.now() - created) / 1e3));
                  if (seconds < 60) return translate("Just now");
                  var minutes = Math.floor(seconds / 60);
                  if (minutes < 60) return `${minutes}m`;
                  var hours = Math.floor(minutes / 60);
                  if (hours < 24) return `${hours}h`;
                  return `${Math.floor(hours / 24)}d`;
                }, readSavedPosts = function readSavedPosts() {
                  try {
                    var saved = JSON.parse(localStorage.getItem(savedPostsKey()) || "[]");
                    return Array.isArray(saved) ? saved : [];
                  } catch (error) {
                    console.warn("Could not read saved posts:", error);
                    return [];
                  }
                }, writeSavedPosts = function writeSavedPosts(saved) {
                  try {
                    localStorage.setItem(savedPostsKey(), JSON.stringify(saved.slice(-100)));
                  } catch (error) {
                    console.warn("Could not store saved posts on this device:", error);
                  }
                }, isPostSaved = function isPostSaved(postId) {
                  return readSavedPosts().some(item => item.id === postId);
                }, toggleSavedPost = function toggleSavedPost(postId, author, snippet, createdAt = "") {
                  var saved = readSavedPosts();
                  var index = saved.findIndex(item => item.id === postId);
                  if (index >= 0) saved.splice(index, 1);else saved.push({
                    id: postId,
                    author,
                    snippet,
                    createdAt,
                    savedAt: (/* @__PURE__ */new Date()).toISOString()
                  });
                  writeSavedPosts(saved);
                  renderSavedPosts();
                  return index < 0;
                }, renderSavedPosts = function renderSavedPosts() {
                  var saved = readSavedPosts();
                  var count = $("youSavedCount");
                  if (count) count.textContent = saved.length ? String(saved.length) : "";
                  var list = $("youSavedList");
                  if (!list) return;
                  list.replaceChildren(...saved.slice().reverse().map(item => {
                    var row = document.createElement("div");
                    row.className = "you-saved-row";
                    var open = document.createElement("button");
                    open.type = "button";
                    open.className = "you-saved-open";
                    open.textContent = `${item.author || translate("Student")}: ${item.snippet || translate("Photo or video")}`;
                    open.addEventListener("click", () => {
                      var _document$getElementB2;
                      hideYouSheets("");
                      window.location.hash = `#post-${item.id}`;
                      (_document$getElementB2 = document.getElementById(`post-${item.id}`)) === null || _document$getElementB2 === void 0 || _document$getElementB2.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                      });
                    });
                    var remove = document.createElement("button");
                    remove.type = "button";
                    remove.className = "you-saved-remove";
                    remove.textContent = "✕";
                    remove.setAttribute("aria-label", translate("Remove from saved posts"));
                    remove.addEventListener("click", () => toggleSavedPost(item.id, "", ""));
                    row.append(open, remove);
                    return row;
                  }));
                  var empty = $("youSavedEmpty");
                  if (empty) empty.hidden = saved.length > 0;
                }, postShareUrl = function postShareUrl(postId, audience = "", previewImage = "") {
                  var _httpsJoakim12Gi;
                  var configuredBase = (_httpsJoakim12Gi = "https://joakim-12.github.io") === null || _httpsJoakim12Gi === void 0 ? void 0 : _httpsJoakim12Gi.trim();
                  var base = configuredBase && /^https?:\/\//i.test(configuredBase) ? configuredBase : window.location.origin;
                  var shareUrl = new URL("/share.html", base);
                  shareUrl.searchParams.set("post", postId);
                  if (audience === "world") shareUrl.searchParams.set("audience", "world");
                  if (previewImage) shareUrl.searchParams.set("preview", previewImage);
                  return shareUrl.toString();
                }, copyPostLink = function copyPostLink(postId, audience = "") {
                  copyLink(postShareUrl(postId, audience));
                  setStatus("feedStatus", translate("Link to this post copied."), "success");
                }, shareCaptionWithBrand = function shareCaptionWithBrand(author, text) {
                  var caption = String(text || "").trim();
                  var authorLine = author ? `${author} · Campus Connect` : "Campus Connect";
                  return [authorLine, caption, "campus-connect.com"].filter(Boolean).join("\n\n");
                }, addPostMenuOption = function addPostMenuOption(rows, label, onClick, tone) {
                  var button = document.createElement("button");
                  button.type = "button";
                  button.className = "post-menu-option" + (tone ? ` ${tone}` : "");
                  button.textContent = translate(label);
                  button.addEventListener("click", () => {
                    $("postMenuDialog").close();
                    onClick();
                  });
                  rows.push(button);
                }, openPostMenu = function openPostMenu(article) {
                  var rows = [];
                  var postId = article.dataset.postId;
                  var author = article.dataset.author || "";
                  var media = article.dataset.media || "";
                  if (media) {
                    var kind = article.dataset.kind || "photo";
                    var isVideo = kind === "video";
                    var saveLabel = {
                      video: "Save video",
                      voice: "Save audio",
                      file: "Save file"
                    }[kind] || "Save photo";
                    addPostMenuOption(rows, saveLabel, () => {
                      void downloadCampusMedia(media, author, isVideo, "feedStatus");
                    });
                  }
                  addPostMenuOption(rows, "Copy link", () => copyPostLink(postId, article.dataset.audience));
                  if (article.dataset.own === "true") {
                    addPostMenuOption(rows, "Delete post", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
                      var _t6;
                      return _regenerator().w(function (_context8) {
                        while (1) switch (_context8.p = _context8.n) {
                          case 0:
                            _context8.p = 0;
                            _context8.n = 1;
                            return deleteFeedPost(postId);
                          case 1:
                            _context8.n = 3;
                            break;
                          case 2:
                            _context8.p = 2;
                            _t6 = _context8.v;
                            alert("Could not delete post: " + _t6.message);
                          case 3:
                            return _context8.a(2);
                        }
                      }, _callee8, null, [[0, 2]]);
                    })), "danger");
                  }
                  $("postMenuOptions").replaceChildren(...rows);
                  $("postMenuDialog").showModal();
                }, storyIndicesForUser = function storyIndicesForUser(userId) {
                  var indices = [];
                  stories.forEach((story, index) => {
                    if (story.user_id === userId) indices.push(index);
                  });
                  return indices;
                }, renderStoryProgress = function renderStoryProgress(position, total) {
                  var bars = [];
                  for (var index = 0; index < total; index += 1) {
                    var bar = document.createElement("span");
                    bar.className = "story-bar" + (index < position ? " done" : index === position ? " active" : "");
                    bar.appendChild(document.createElement("i"));
                    bars.push(bar);
                  }
                  $("storyProgress").replaceChildren(...bars);
                }, advanceStory = function advanceStory() {
                  if (activeStoryIndex >= stories.length - 1) {
                    $("storyViewer").close();
                    return;
                  }
                  activeStoryIndex += 1;
                  renderStory();
                }, bindStoryBarToMedia = function bindStoryBarToMedia(activeBar, element) {
                  var apply = () => {
                    if (activeBar && Number.isFinite(element.duration) && element.duration > 0) {
                      activeBar.style.animationDuration = `${element.duration}s`;
                    }
                  };
                  element.addEventListener("loadedmetadata", apply, {
                    once: true
                  });
                  apply();
                }, applyStorySound = function applyStorySound(video) {
                  if (!video) return;
                  video.muted = !storySoundOn;
                  if (storySoundOn && video.paused) {
                    video.play().catch(() => {
                      video.muted = true;
                    });
                  }
                }, onStoryMediaDead = function onStoryMediaDead() {
                  clearStoryAdvance();
                  storyAdvanceTimer = window.setTimeout(advanceStory, storyMediaDwellMs);
                }, renderStory = function renderStory() {
                  var _story$profile;
                  var story = stories[activeStoryIndex];
                  clearStoryAdvance();
                  if (!story) {
                    $("storyViewer").close();
                    return;
                  }
                  markStorySeen(story.id);
                  void recordStoryView(story);
                  var mediaURL = story.media_url || "";
                  var storyVoice = isVoiceUrl(mediaURL);
                  var storyVideo = isVideoUrl(mediaURL);
                  var author = storyDisplayName(story.profile);
                  var stage = $("storyViewerContent");
                  var mediaSource = story.media_source || mediaURL;
                  stage.innerHTML = mediaURL ? storyVoice ? `<div class="story-voice" data-voice-src="${escapeHTML(mediaURL)}" data-media-source="${escapeHTML(mediaSource)}"></div>` : storyVideo ? `<video class="story-media" controls autoplay muted playsinline data-media-source="${escapeHTML(mediaSource)}" src="${escapeHTML(mediaURL)}"></video>` : `<img class="story-media" data-media-source="${escapeHTML(mediaSource)}" src="${escapeHTML(mediaURL)}" alt="${escapeHTML(author)}'s status">` : story.content ? `<p class="story-stage-text">${escapeHTML(story.content)}</p>` : `<p class="story-empty">${escapeHTML(translate(story.media_error ? "This status media is unavailable." : "This status has no text or media."))}</p>`;
                  if (mediaURL) hydratePostMedia(stage);
                  if (mediaURL && story.content) {
                    var caption = document.createElement("p");
                    caption.className = "story-caption";
                    caption.textContent = story.content;
                    stage.appendChild(caption);
                  }
                  var downloadButton = $("downloadStoryButton");
                  if (downloadButton) {
                    var saveLabel = translate(storyVoice ? "Save audio" : storyVideo ? "Save video" : "Save photo");
                    downloadButton.hidden = !mediaURL;
                    downloadButton.title = saveLabel;
                    downloadButton.setAttribute("aria-label", saveLabel);
                  }
                  var linkButton = $("storyLinkButton");
                  if (linkButton) {
                    var linkLabel = translate("Copy status link");
                    linkButton.title = linkLabel;
                    linkButton.setAttribute("aria-label", linkLabel);
                  }
                  var soundButton = $("storySoundButton");
                  if (soundButton) {
                    var soundLabel = translate(storySoundOn ? "Sound on" : "Sound off");
                    soundButton.hidden = !storyVideo;
                    soundButton.classList.toggle("sound-muted", !storySoundOn);
                    soundButton.title = soundLabel;
                    soundButton.setAttribute("aria-label", soundLabel);
                  }
                  var thumb = $("storyViewerAvatar");
                  thumb.replaceChildren();
                  if ((_story$profile = story.profile) !== null && _story$profile !== void 0 && _story$profile.avatar_url) {
                    var image = document.createElement("img");
                    image.src = story.profile.avatar_url;
                    image.alt = "";
                    thumb.appendChild(image);
                  } else {
                    thumb.textContent = author.charAt(0).toUpperCase() || "S";
                  }
                  $("storyViewerAuthor").textContent = author;
                  $("storyViewerTime").textContent = timeAgo(story.created_at);
                  void refreshStoryFooter(story);
                  var block = storyIndicesForUser(story.user_id);
                  renderStoryProgress(block.indexOf(activeStoryIndex), block.length);
                  var activeBar = $("storyProgress").querySelector(".story-bar.active > i");
                  var dwell = storyDwellMs(story);
                  if (activeBar) activeBar.style.animationDuration = `${dwell}ms`;
                  $("previousStoryButton").disabled = activeStoryIndex <= 0;
                  $("nextStoryButton").disabled = activeStoryIndex >= stories.length - 1;
                  stage.removeEventListener("ended", advanceStory, true);
                  stage.removeEventListener("campus-media-dead", onStoryMediaDead, true);
                  var media = mediaURL ? stage.querySelector("video, audio") : null;
                  if (media) {
                    storyMediaDwellMs = dwell;
                    bindStoryBarToMedia(activeBar, media);
                    if (media.tagName === "VIDEO") applyStorySound(media);
                    stage.addEventListener("ended", advanceStory, true);
                    stage.addEventListener("campus-media-dead", onStoryMediaDead, true);
                    return;
                  }
                  storyAdvanceTimer = window.setTimeout(advanceStory, dwell);
                }, buildStoryReactionRow = function buildStoryReactionRow() {
                  var row = $("storyReactionRow");
                  if (!row || row.childElementCount) return;
                  var _iterator20 = _createForOfIteratorHelper(STORY_REACTIONS),
                    _step20;
                  try {
                    var _loop6 = function _loop6() {
                      var emoji = _step20.value;
                      var button = document.createElement("button");
                      button.type = "button";
                      button.textContent = emoji;
                      button.dataset.emoji = emoji;
                      button.classList.toggle("mine", emoji === myStoryEmoji);
                      button.addEventListener("click", () => {
                        void setStoryReaction(emoji);
                      });
                      row.appendChild(button);
                    };
                    for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
                      _loop6();
                    }
                  } catch (err) {
                    _iterator20.e(err);
                  } finally {
                    _iterator20.f();
                  }
                }, storySnippet = function storySnippet(story) {
                  var words = String(story.content || "").replace(/\s+/g, " ").trim();
                  if (words) return words.slice(0, 140);
                  var media = story.media_url || "";
                  if (isVoiceUrl(media)) return translate("Voice message");
                  if (isVideoUrl(media)) return translate("Video");
                  if (media) return translate("Photo");
                  return translate("This status has no text or media.");
                }, storyReplyContext = function storyReplyContext(story) {
                  if (!story || !story.id) return null;
                  return {
                    message_id: null,
                    story_id: story.id,
                    text: storySnippet(story),
                    forwarded: false
                  };
                }, rememberStoryLink = function rememberStoryLink(storyId) {
                  pendingStoryLink = storyId;
                  pendingStoryLinkAt = Date.now();
                }, takeStoryLink = function takeStoryLink() {
                  var match = /^#story-([0-9a-f-]{36})$/i.exec(window.location.hash || "");
                  if (!match) return "";
                  window.history.replaceState("", document.title, `${window.location.pathname}${window.location.search}`);
                  return match[1];
                }, openStoryFromLink = function openStoryFromLink(storyId) {
                  var target = storyId || pendingStoryLink;
                  if (!target) return;
                  if (!storyId && Date.now() - pendingStoryLinkAt > 2e4) {
                    pendingStoryLink = "";
                    storyLinkRetried = false;
                    return;
                  }
                  var index = stories.findIndex(story => story.id === target);
                  pendingStoryLink = "";
                  if (index < 0) {
                    if (!storyLinkRetried) {
                      storyLinkRetried = true;
                      rememberStoryLink(target);
                      void loadStories();
                      return;
                    }
                    storyLinkRetried = false;
                    setStatus("storyStatus", translate("This status is no longer available."), "error");
                    return;
                  }
                  storyLinkRetried = false;
                  activeStoryIndex = index;
                  renderStory();
                  if (!$("storyViewer").open) $("storyViewer").showModal();
                }, publicAppBase = function publicAppBase() {
                  var _httpsJoakim12Gi2;
                  var configured = (_httpsJoakim12Gi2 = "https://joakim-12.github.io") === null || _httpsJoakim12Gi2 === void 0 ? void 0 : _httpsJoakim12Gi2.trim();
                  if (configured && /^https:\/\//i.test(configured)) return configured.replace(/\/+$/, "");
                  return window.location.origin;
                }, readSeenStories = function readSeenStories() {
                  try {
                    return new Set(JSON.parse(localStorage.getItem(seenStoriesKey()) || "[]"));
                  } catch (_unused1) {
                    return /* @__PURE__ */new Set();
                  }
                }, markStorySeen = function markStorySeen(storyId) {
                  var seen = readSeenStories();
                  if (!seen.has(storyId)) {
                    seen.add(storyId);
                    try {
                      localStorage.setItem(seenStoriesKey(), JSON.stringify([...seen].slice(-200)));
                    } catch (_unused10) {}
                  }
                }, formatStoryViewTime = function formatStoryViewTime(value) {
                  var date = new Date(value);
                  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString([], {
                    dateStyle: "medium",
                    timeStyle: "short"
                  });
                }, storyDisplayName = function storyDisplayName(profile, fallback = "Student") {
                  return (profile === null || profile === void 0 ? void 0 : profile.full_name) || (profile === null || profile === void 0 ? void 0 : profile.username) || fallback;
                }, buildStoryThumb = function buildStoryThumb(profile) {
                  var thumb = document.createElement("span");
                  thumb.className = "story-thumb";
                  var url = profile === null || profile === void 0 ? void 0 : profile.avatar_url;
                  if (url) {
                    var image = document.createElement("img");
                    image.src = url;
                    image.alt = "";
                    image.loading = "lazy";
                    image.decoding = "async";
                    thumb.appendChild(image);
                  }
                  return thumb;
                }, buildStoryAddBadge = function buildStoryAddBadge() {
                  var add = document.createElement("span");
                  add.className = "story-add-badge";
                  add.textContent = "+";
                  return add;
                }, buildStoryCard = function buildStoryCard(userId, story, unseen) {
                  var isMine = userId === currentUser.id;
                  var name = isMine ? translate("My status") : storyDisplayName(story.profile);
                  var button = document.createElement("button");
                  button.type = "button";
                  button.className = "story-card";
                  button.setAttribute("aria-label", `View ${name}'s status`);
                  var ring = document.createElement("span");
                  ring.className = "story-ring " + (unseen ? "unseen" : "seen");
                  var thumb = buildStoryThumb(story.profile);
                  if (!thumb.firstChild) thumb.textContent = name.charAt(0).toUpperCase() || "S";
                  ring.append(thumb);
                  if (isMine) ring.append(buildStoryAddBadge());
                  var label = document.createElement("span");
                  label.className = "story-label";
                  label.textContent = name;
                  button.append(ring, label);
                  button.addEventListener("click", () => {
                    var index = stories.findIndex(item => item.id === story.id);
                    if (index < 0) {
                      void loadStories();
                      return;
                    }
                    activeStoryIndex = index;
                    renderStory();
                    $("storyViewer").showModal();
                  });
                  return button;
                }, buildMyStatusCard = function buildMyStatusCard() {
                  var button = document.createElement("button");
                  button.type = "button";
                  button.className = "story-card";
                  button.setAttribute("aria-label", translate("Add status"));
                  var ring = document.createElement("span");
                  ring.className = "story-ring seen";
                  var thumb = buildStoryThumb(currentProfile);
                  if (!thumb.firstChild) {
                    thumb.textContent = (storyDisplayName(currentProfile, "") || "S").charAt(0).toUpperCase();
                  }
                  ring.append(thumb, buildStoryAddBadge());
                  var label = document.createElement("span");
                  label.className = "story-label";
                  label.textContent = translate("My status");
                  button.append(ring, label);
                  button.addEventListener("click", () => openStoryForm("text"));
                  return button;
                }, openStoryForm = function openStoryForm(mode) {
                  var dialog = $("storyFormDialog");
                  if (!dialog) return;
                  if (mode === "media") $("storyMedia").click();
                  dialog.showModal();
                  if (mode !== "media") $("storyText").focus();
                }, updateStatusAudienceNote = function updateStatusAudienceNote() {
                  var audience = $("statusAudienceMessage");
                  if (!audience) return;
                  audience.textContent = translate(currentProfile !== null && currentProfile !== void 0 && currentProfile.allow_follower_statuses ? "Your followers, mutual connections and chat contacts can see your statuses." : "Mutual connections and people you've exchanged messages with can see your statuses.");
                }, renderStories = function renderStories(payload) {
                  var live = payload.storyList.filter(story => !story.expires_at || new Date(story.expires_at).getTime() > Date.now());
                  stories = live.map(story => _objectSpread(_objectSpread({}, story), {}, {
                    profile: payload.profiles[story.user_id]
                  }));
                  var latestByStudent = /* @__PURE__ */new Map();
                  var _iterator21 = _createForOfIteratorHelper(stories),
                    _step21;
                  try {
                    for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
                      var story = _step21.value;
                      if (!latestByStudent.has(story.user_id)) latestByStudent.set(story.user_id, story);
                    }
                  } catch (err) {
                    _iterator21.e(err);
                  } finally {
                    _iterator21.f();
                  }
                  var studentIds = [...latestByStudent.keys()];
                  if (latestByStudent.has(currentUser.id)) {
                    studentIds.splice(studentIds.indexOf(currentUser.id), 1);
                    studentIds.unshift(currentUser.id);
                  }
                  stories = studentIds.flatMap(userId => stories.filter(story => story.user_id === userId));
                  var list = $("storiesList");
                  var seenStories = readSeenStories();
                  var cards = [];
                  var ownStory = latestByStudent.get(currentUser.id);
                  cards.push(ownStory ? buildStoryCard(currentUser.id, ownStory, !seenStories.has(ownStory.id)) : buildMyStatusCard());
                  var headingRank = -1;
                  var _iterator22 = _createForOfIteratorHelper(latestByStudent),
                    _step22;
                  try {
                    for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
                      var _step22$value = _slicedToArray(_step22.value, 2),
                        userId = _step22$value[0],
                        _story = _step22$value[1];
                      if (userId === currentUser.id) continue;
                      if (headingRank < 0) headingRank = _story.zone_rank;
                      if (_story.zone_rank > headingRank) {
                        headingRank = _story.zone_rank;
                        var zoneHeading = document.createElement("p");
                        zoneHeading.className = "campus-other-heading";
                        zoneHeading.textContent = zoneHeadingLabel(_story.zone_rank);
                        cards.push(zoneHeading);
                      }
                      cards.push(buildStoryCard(userId, _story, !seenStories.has(_story.id)));
                    }
                  } catch (err) {
                    _iterator22.e(err);
                  } finally {
                    _iterator22.f();
                  }
                  list.replaceChildren(...cards);
                  setStatus("storyStatus", payload.lookupMessage || (payload.unavailableMediaCount ? "Some status media could not be loaded. Other statuses are still available." : live.length ? "" : "No statuses yet. Share the first one!"), payload.lookupKind || (payload.unavailableMediaCount ? "warning" : ""));
                  if (pendingStoryLink) openStoryFromLink();
                }, readChannelSeen = function readChannelSeen() {
                  try {
                    return JSON.parse(localStorage.getItem(channelSeenKey()) || "{}");
                  } catch (_unused11) {
                    return {};
                  }
                }, rememberChannelSeen = function rememberChannelSeen(channelId) {
                  var seen = readChannelSeen();
                  seen[channelId] = Date.now();
                  try {
                    localStorage.setItem(channelSeenKey(), JSON.stringify(seen));
                  } catch (_unused12) {}
                }, formatChannelTime = function formatChannelTime(value) {
                  var date = new Date(value);
                  if (Number.isNaN(date.getTime())) return "";
                  var now = /* @__PURE__ */new Date();
                  var sameDay = date.toDateString() === now.toDateString();
                  if (sameDay) return date.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                  });
                  var yesterday = new Date(now.getTime() - 864e5);
                  if (date.toDateString() === yesterday.toDateString()) return translate("Yesterday");
                  return date.toLocaleDateString([], {
                    day: "2-digit",
                    month: "2-digit",
                    year: "2-digit"
                  });
                }, channelPreview = function channelPreview(message) {
                  if (!message) return translate("No posts yet");
                  var content = (message.content || "").replace(/\s+/g, " ").trim();
                  if (content.startsWith("🎤")) return translate("Voice message");
                  if (content.startsWith("📷")) return translate("Photo");
                  if (content.startsWith("🎥")) return translate("Video");
                  if (content.startsWith("📎")) return translate("Document");
                  return content || translate("Channel update");
                }, buildChannelRow = function buildChannelRow(channel, latest, unreadCount) {
                  var row = document.createElement("a");
                  row.className = "channel-row";
                  row.href = "/messages.html?filter=groups";
                  row.addEventListener("click", () => rememberChannelSeen(channel.id));
                  var avatar = document.createElement("span");
                  avatar.className = "channel-avatar";
                  avatar.textContent = (channel.name || "C").charAt(0).toUpperCase();
                  var body = document.createElement("span");
                  body.className = "channel-body";
                  var name = document.createElement("span");
                  name.className = "channel-name";
                  name.textContent = channel.name || "Channel";
                  var preview = document.createElement("span");
                  preview.className = "channel-preview";
                  preview.textContent = channelPreview(latest);
                  body.append(name, preview);
                  var meta = document.createElement("span");
                  meta.className = "channel-meta";
                  var time = document.createElement("span");
                  time.className = "channel-time" + (unreadCount ? "" : " read");
                  time.textContent = latest ? formatChannelTime(latest.created_at) : "";
                  meta.appendChild(time);
                  if (unreadCount) {
                    var badge = document.createElement("span");
                    badge.className = "channel-unread";
                    badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
                    meta.appendChild(badge);
                  }
                  row.append(avatar, body, meta);
                  return row;
                }, feesStorageKey = function feesStorageKey() {
                  var university = String((currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.university) || "").trim().toLowerCase() || "school";
                  return `campus-connect:school-fees:${university}`;
                }, readSavedFees = function readSavedFees() {
                  try {
                    return JSON.parse(localStorage.getItem(feesStorageKey()) || "{}") || {};
                  } catch (_unused13) {
                    return {};
                  }
                }, fillFeesFields = function fillFeesFields(values) {
                  var _iterator23 = _createForOfIteratorHelper(FEES_FIELDS),
                    _step23;
                  try {
                    for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
                      var id = _step23.value;
                      $(id).value = String(values[id] || "");
                    }
                  } catch (err) {
                    _iterator23.e(err);
                  } finally {
                    _iterator23.f();
                  }
                }, openFeesDialog = function openFeesDialog() {
                  fillFeesFields(readSavedFees());
                  setStatus("feesStatus", "");
                  $("feesDialog").showModal();
                }, forgetSignedInDevice = function forgetSignedInDevice(userId) {
                  adsAccountEligible = false;
                  void syncFeedAd(false);
                  forgetOfflineUser();
                  clearUserChatCache(userId);
                  void clearUserSnapshots(userId);
                  offlineMode = false;
                  setOfflineBanner(false);
                }, renderPostMediaPreviews = function renderPostMediaPreviews() {
                  var _iterator24 = _createForOfIteratorHelper(postMediaPreviewUrls),
                    _step24;
                  try {
                    for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
                      var url = _step24.value;
                      URL.revokeObjectURL(url);
                    }
                  } catch (err) {
                    _iterator24.e(err);
                  } finally {
                    _iterator24.f();
                  }
                  postMediaPreviewUrls = [];
                  var previews = $("postMediaPreviews");
                  previews.innerHTML = selectedPostMediaFiles.map((file, index) => {
                    var url = URL.createObjectURL(file);
                    postMediaPreviewUrls.push(url);
                    var preview = file.type.startsWith("video/") ? `<video src="${escapeHTML(url)}" muted playsinline preload="metadata"></video>` : `<img src="${escapeHTML(url)}" alt="Selected photo ${index + 1}">`;
                    return `<div class="post-media-preview">${preview}<span class="post-media-preview-number">${index + 1}</span><button class="post-media-preview-edit" type="button" data-edit-post-media="${index}">Edit</button><button class="post-media-preview-remove" type="button" data-remove-post-media="${index}" aria-label="Remove item ${index + 1}">×</button></div>`;
                  }).join("");
                  $("postMediaPickerNote").textContent = selectedPostMediaFiles.length ? `${selectedPostMediaFiles.length} of 10 selected · choose more to add them to this post` : "Select several items at once. Photos and videos will appear together in a swipeable post.";
                  $("mediaUpload").disabled = selectedPostMediaFiles.length >= 10;
                }, mediaEditorFilter = function mediaEditorFilter() {
                  var brightness = Number($("mediaEditBrightness").value);
                  var contrast = Number($("mediaEditContrast").value);
                  var saturation = Number($("mediaEditSaturation").value);
                  return `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
                }, refreshMediaEditorPreview = function refreshMediaEditorPreview() {
                  var file = selectedPostMediaFiles[editingPostMediaIndex];
                  if (!file) return;
                  var preview = $("mediaEditorPreview");
                  var media = file.type.startsWith("video/") ? document.createElement("video") : document.createElement("img");
                  media.src = mediaEditorPreviewUrl;
                  media.className = "media-editor-preview-content";
                  if (media instanceof HTMLVideoElement) {
                    media.controls = true;
                    media.muted = true;
                    media.playsInline = true;
                    media.preload = "metadata";
                  } else {
                    media.alt = "Preview of edited photo";
                  }
                  media.style.filter = mediaEditorFilter();
                  media.style.transform = `rotate(${mediaEditorRotation}deg)`;
                  preview.replaceChildren(media);
                  for (var _i5 = 0, _arr2 = ["mediaEditBrightness", "mediaEditContrast", "mediaEditSaturation"]; _i5 < _arr2.length; _i5++) {
                    var inputId = _arr2[_i5];
                    var input = $(inputId);
                    input.nextElementSibling.value = `${input.value}%`;
                  }
                }, closePostMediaEditor = function closePostMediaEditor() {
                  if (mediaEditorBusy) return;
                  if (mediaEditorPreviewUrl) URL.revokeObjectURL(mediaEditorPreviewUrl);
                  mediaEditorPreviewUrl = "";
                  editingPostMediaIndex = -1;
                  $("mediaEditorPreview").replaceChildren();
                  $("mediaEditDialog").close();
                }, openPostMediaEditor = function openPostMediaEditor(index) {
                  var file = selectedPostMediaFiles[index];
                  if (!file || mediaEditorBusy) return;
                  editingPostMediaIndex = index;
                  mediaEditorRotation = 0;
                  if (mediaEditorPreviewUrl) URL.revokeObjectURL(mediaEditorPreviewUrl);
                  mediaEditorPreviewUrl = URL.createObjectURL(file);
                  for (var _i6 = 0, _arr3 = ["mediaEditBrightness", "mediaEditContrast", "mediaEditSaturation"]; _i6 < _arr3.length; _i6++) {
                    var inputId = _arr3[_i6];
                    $(inputId).value = "100";
                  }
                  $("mediaEditStatus").textContent = "";
                  $("mediaEditRotate").hidden = !file.type.startsWith("image/") && !/\.(mp4|m4v|mov|webm|mkv|avi|3gp)$/i.test(file.name || "");
                  refreshMediaEditorPreview();
                  $("mediaEditDialog").showModal();
                }, readVideoDuration = function readVideoDuration(file) {
                  var url = URL.createObjectURL(file);
                  var video = document.createElement("video");
                  video.preload = "metadata";
                  return new Promise((resolve, reject) => {
                    var timeout = window.setTimeout(() => finish(new Error("This video could not be checked. Choose a different clip.")), 1e4);
                    var finish = (error, duration = 0) => {
                      window.clearTimeout(timeout);
                      URL.revokeObjectURL(url);
                      video.removeAttribute("src");
                      if (error) reject(error);else resolve(duration);
                    };
                    video.onloadedmetadata = () => finish(null, video.duration);
                    video.onerror = () => finish(new Error("This video could not be read. Choose a playable video."));
                    video.src = url;
                  });
                }, updatePostAudienceNote = function updatePostAudienceNote() {
                  var key = $("postAudience").value === "world" ? "Anyone can see this post and its media, even without an account." : $("postAudience").value === "people" ? "All signed-in Campus Connect members can see this post." : "Only people at your school can see this post.";
                  $("postAudienceNote").textContent = translate(key);
                }, _renderPostLikerRows = function renderPostLikerRows() {
                  var list = $("postLikersList");
                  list.replaceChildren();
                  var state = postLikerState;
                  if (!(state !== null && state !== void 0 && state.rows.length)) {
                    var empty = document.createElement("p");
                    empty.className = "muted";
                    empty.textContent = translate("No likes yet.");
                    list.appendChild(empty);
                    return;
                  }
                  var _iterator25 = _createForOfIteratorHelper(state.rows),
                    _step25;
                  try {
                    var _loop7 = function _loop7() {
                      var reaction = _step25.value;
                      var userId = reaction.user_id;
                      var profile = state.profiles.get(userId);
                      var name = (profile === null || profile === void 0 ? void 0 : profile.full_name) || (profile === null || profile === void 0 ? void 0 : profile.username) || translate("Campus Connect member");
                      var row = document.createElement("div");
                      row.className = "post-liker-row";
                      var avatar = document.createElement("span");
                      avatar.className = "post-liker-avatar";
                      if (profile !== null && profile !== void 0 && profile.avatar_url) {
                        var image = document.createElement("img");
                        image.src = profile.avatar_url;
                        image.alt = "";
                        image.loading = "lazy";
                        image.decoding = "async";
                        avatar.appendChild(image);
                      } else {
                        avatar.textContent = name.trim().charAt(0).toUpperCase() || "C";
                      }
                      var label = document.createElement("span");
                      label.className = "post-liker-name";
                      label.textContent = userId === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id) ? `${name} (${translate("You")})` : name;
                      row.append(avatar, label);
                      if (userId !== (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id)) {
                        var actions = document.createElement("div");
                        actions.className = "post-liker-actions";
                        var following = state.following.has(userId);
                        var followsYou = state.followers.has(userId);
                        var followButton = document.createElement("button");
                        followButton.type = "button";
                        followButton.textContent = translate(following ? "Following" : followsYou ? "Follow back" : "Follow");
                        followButton.setAttribute("aria-pressed", String(following));
                        followButton.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
                          var result, _t7;
                          return _regenerator().w(function (_context9) {
                            while (1) switch (_context9.n) {
                              case 0:
                                followButton.disabled = true;
                                if (!following) {
                                  _context9.n = 2;
                                  break;
                                }
                                _context9.n = 1;
                                return _supabase.from("follows").delete().eq("follower_id", currentUser.id).eq("following_id", userId);
                              case 1:
                                _t7 = _context9.v;
                                _context9.n = 4;
                                break;
                              case 2:
                                _context9.n = 3;
                                return _supabase.from("follows").insert({
                                  follower_id: currentUser.id,
                                  following_id: userId
                                });
                              case 3:
                                _t7 = _context9.v;
                              case 4:
                                result = _t7;
                                if (!result.error) {
                                  _context9.n = 5;
                                  break;
                                }
                                console.error("Could not update follow from the likes list:", result.error);
                                $("postLikersStatus").textContent = `${translate("Could not update follow:")} ${result.error.message}`;
                                followButton.disabled = false;
                                return _context9.a(2);
                              case 5:
                                if (following) state.following.delete(userId);else state.following.add(userId);
                                $("postLikersStatus").textContent = translate(following ? "You unfollowed this member." : followsYou ? "You follow each other now. You can message them." : "You followed them. Chat opens when they follow you back.");
                                _renderPostLikerRows();
                              case 6:
                                return _context9.a(2);
                            }
                          }, _callee9);
                        })));
                        actions.appendChild(followButton);
                        if (following && followsYou) {
                          var messageButton = document.createElement("button");
                          messageButton.type = "button";
                          messageButton.className = "post-liker-message";
                          messageButton.textContent = translate("Message");
                          messageButton.addEventListener("click", () => {
                            window.location.href = `/messages.html?chat=${encodeURIComponent(userId)}`;
                          });
                          actions.appendChild(messageButton);
                        }
                        row.appendChild(actions);
                      }
                      list.appendChild(row);
                    };
                    for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
                      _loop7();
                    }
                  } catch (err) {
                    _iterator25.e(err);
                  } finally {
                    _iterator25.f();
                  }
                };
                _context105.n = 1;
                return Promise.all([__vitePreload(() => module.import('./supabase-legacy-BcOfJ_FC.js').then(n => n.h), false              ? __VITE_PRELOAD__ : void 0), __vitePreload(() => module.import('./media-legacy-CsLexFXB.js'), false              ? __VITE_PRELOAD__ : void 0), __vitePreload(() => module.import('./voice-player-legacy-DARoalP0.js'), false              ? __VITE_PRELOAD__ : void 0), __vitePreload(() => module.import('./media-save-legacy-C1KwEyIa.js'), false              ? __VITE_PRELOAD__ : void 0), __vitePreload(() => module.import('./video-convert-legacy-eykUqbHt.js'), false              ? __VITE_PRELOAD__ : void 0), __vitePreload(() => module.import('./post-media-editor-legacy-BScjx8m5.js'), false              ? __VITE_PRELOAD__ : void 0)]);
              case 1:
                _yield$Promise$all = _context105.v;
                _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 6);
                _yield$Promise$all2$ = _yield$Promise$all2[0];
                _supabase = _yield$Promise$all2$.supabase;
                supabaseUrl = _yield$Promise$all2$.supabaseUrl;
                getAuthRedirectUrl = _yield$Promise$all2$.getAuthRedirectUrl;
                _yield$Promise$all2$2 = _yield$Promise$all2[1];
                uploadCampusMedia = _yield$Promise$all2$2.uploadCampusMedia;
                resolveCampusMediaUrl = _yield$Promise$all2$2.resolveCampusMediaUrl;
                validateCampusMedia = _yield$Promise$all2$2.validateCampusMedia;
                prepareImageForUpload = _yield$Promise$all2$2.prepareImageForUpload;
                _yield$Promise$all2$3 = _yield$Promise$all2[2];
                createVoicePlayer = _yield$Promise$all2$3.createVoicePlayer;
                isImageUrl = _yield$Promise$all2$3.isImageUrl;
                isVideoUrl = _yield$Promise$all2$3.isVideoUrl;
                isVoiceUrl = _yield$Promise$all2$3.isVoiceUrl;
                onAudioOnlyVideo = _yield$Promise$all2$3.onAudioOnlyVideo;
                onMediaStall = _yield$Promise$all2$3.onMediaStall;
                paintFirstFrame = _yield$Promise$all2$3.paintFirstFrame;
                replaceWithVoicePlayer = _yield$Promise$all2$3.replaceWithVoicePlayer;
                _yield$Promise$all2$4 = _yield$Promise$all2[3];
                saveMediaToPhone = _yield$Promise$all2$4.saveMediaToPhone;
                saveResultMessage = _yield$Promise$all2$4.saveResultMessage;
                _yield$Promise$all2$5 = _yield$Promise$all2[4];
                prepareVideoForUpload = _yield$Promise$all2$5.prepareVideoForUpload;
                isVideoFile = _yield$Promise$all2$5.isVideoFile;
                watermarkPostVideo = _yield$Promise$all2$5.watermarkPostVideo;
                editPostMedia = _yield$Promise$all2[5].editPostMedia;
                clearPreloadRetry();
                $ = id => document.getElementById(id);
                STUDY_MODES = ["normal", "retake", "online"];
                ROLE_REQUESTS = ["lecturer", "security", "chaplain"];
                ID_NUMBER_PATTERN = /^[A-Za-z0-9][-./ A-Za-z0-9]{2,31}$/;
                normalizeIdNumber = value => String(value || "").trim().replace(/ +/g, " ").toUpperCase();
                currentUser = null;
                selectedPostMediaFiles = [];
                postMediaPreviewUrls = [];
                editingPostMediaIndex = -1;
                mediaEditorRotation = 0;
                mediaEditorPreviewUrl = "";
                mediaEditorBusy = false;
                openReelCommentsPostId = null;
                livePromotionRows = [];
                reelLastTapByVideo = /* @__PURE__ */new WeakMap();
                currentProfile = null;
                profileSyncInProgress = false;
                offlineMode = false;
                adsAccountEligible = false;
                stories = [];
                activeStoryIndex = 0;
                storyViewsRecorded = /* @__PURE__ */new Set();
                storySwipeStartY = null;
                window.addEventListener("campus-connect:service-restricted", () => {
                  offlineMode = true;
                  adsAccountEligible = false;
                  void syncFeedAd(false);
                  setOfflineBanner(true);
                  if (notificationChannel) {
                    void _supabase.removeChannel(notificationChannel).catch(() => {});
                    notificationChannel = null;
                  }
                  void callWatchListening(false);
                });
                isLoadingFeed = false;
                feedReloadPending = false;
                FEED_PAGE_SIZE = 15;
                FEED_RESUME_REFRESH_MS = 6e4;
                lastFeedRefreshAt = 0;
                feedPageOffset = 0;
                feedHasMore = false;
                isLoadingOlderPosts = false;
                currentFeedData = null;
                reelsMuted = false;
                feedMediaWarmUrls = /* @__PURE__ */new WeakMap();
                isLoadingStories = false;
                storiesReloadPending = false;
                isLoadingNotifications = false;
                notificationsReloadPending = false;
                authRequestInProgress = false;
                pendingPhoneSignup = null;
                pendingPhoneLogin = null;
                pendingSignInPhone = null;
                POST_ICONS = {
                  heart: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2 4.7 13a4.5 4.5 0 0 1 6.4-6.4l.9.9.9-.9A4.5 4.5 0 1 1 19.3 13Z"/></svg>`,
                  comment: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6a8.4 8.4 0 1 0 4.6 15.4L21 20l-.9-4.4A8.4 8.4 0 0 0 12 3.6Z"/></svg>`,
                  repost: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m17 3 4 4-4 4"/><path d="M3 11V9a2 2 0 0 1 2-2h16M7 21l-4-4 4-4"/><path d="M21 13v2a2 2 0 0 1-2 2H3"/></svg>`,
                  share: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3 3.5 10.4l7.3 2.8L13.6 21Z"/><path d="M21 3 10.8 13.2"/></svg>`,
                  bookmark: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.6h11v17.2l-5.5-4-5.5 4Z"/></svg>`,
                  dots: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18.5" cy="12" r="1.7"/></svg>`
                };
                relinkedMedia = /* @__PURE__ */new WeakSet();
                watchedFeedVideos = /* @__PURE__ */new WeakSet();
                feedVideoWatcher = null;
                MEDIA_CACHE = "campus-connect-media-v2";
                clearSavedButton = $("clearSavedMedia");
                if (clearSavedButton) {
                  clearSavedButton.addEventListener("click", () => {
                    var finish = () => {
                      var note2 = $("storageNote");
                      if (note2) note2.textContent = translate("Saved media cleared");
                      refreshStorageLine();
                      setTimeout(refreshStorageLine, 2e3);
                    };
                    if ("caches" in window) {
                      caches.delete(MEDIA_CACHE).then(finish, finish);
                    } else {
                      finish();
                    }
                  });
                }
                refreshStorageLine();
                escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
                  "&": "&amp;",
                  "<": "&lt;",
                  ">": "&gt;",
                  '"': "&quot;",
                  "'": "&#39;"
                })[char]);
                SERVICE_QUOTA_MESSAGE = "Campus Connect could not complete that request right now. Saved content on this phone is still available.";
                RECOVERY_KEY = "campus-connect:password-recovery";
                RECOVERY_WINDOW_MS = 30 * 60 * 1e3;
                $("agreeContinueButton").addEventListener("click", () => {
                  try {
                    localStorage.setItem("campus-connect-phone-welcome-accepted", "yes");
                  } catch (_unused14) {}
                  $("authWelcomeStage").hidden = true;
                  $("phoneEntryStage").hidden = false;
                  $("phoneStartNumber").focus();
                });
                $("phoneStartBack").addEventListener("click", () => {
                  $("phoneEntryStage").hidden = true;
                  $("authWelcomeStage").hidden = false;
                });
                $("authEntryLogin").addEventListener("click", () => {
                  $("loginMethod").value = "email-password";
                  updateLoginMethod();
                  revealAuth("login");
                });
                $("authEntryRegister").addEventListener("click", () => revealAuth("register"));
                $("authCloseButton").addEventListener("click", showAuthEntry);
                $("phoneStartForm").addEventListener("submit", event => {
                  event.preventDefault();
                  var phone = formatPhoneNumber($("phoneStartCountryCode"), $("phoneStartNumber"));
                  if (!phone) {
                    setStatus("phoneStartStatus", "Enter a valid country calling code and phone number.", "error");
                    $("phoneStartNumber").focus();
                    return;
                  }
                  $("loginMethod").value = "phone";
                  updateLoginMethod();
                  $("loginPhoneCountryCode").value = $("phoneStartCountryCode").value.trim();
                  $("loginPhoneNumber").value = $("phoneStartNumber").value.replace(/\D/g, "");
                  revealAuth("login");
                  $("loginForm").requestSubmit();
                });
                universityOptionsLoaded = false;
                curatedUniversityEntries = [];
                companyOptionsLoaded = false;
                $("showLoginButton").addEventListener("click", showLogin);
                $("showRegisterButton").addEventListener("click", showRegister);
                $("loginMethod").addEventListener("change", () => {
                  $("phoneLoginLinkHelp").classList.add("hidden");
                  $("phoneSmsHelp").classList.add("hidden");
                  updateLoginMethod();
                });
                $("phoneLoginUseEmail").addEventListener("click", switchPhoneLoginToEmail);
                $("phoneSmsUseEmail").addEventListener("click", switchPhoneLoginToEmail);
                $("registerMethod").addEventListener("change", updateRegistrationMethod);
                $("registerRole").addEventListener("change", updateSignupRoleFields);
                $("registerNumber").addEventListener("change", guessUniversityFromNumber);
                updateSignupRoleFields();
                $("loginPhoneCountryCode").addEventListener("change", event => {
                  $("registerPhoneCountryCode").value = event.currentTarget.value;
                });
                $("registerPhoneCountryCode").addEventListener("change", event => {
                  $("loginPhoneCountryCode").value = event.currentTarget.value;
                });
                document.addEventListener("campus-connect:language-change", updateLoginMethod);
                document.addEventListener("campus-connect:language-change", updateSignupRoleFields);
                updateLoginMethod();
                updateRegistrationMethod();
                document.querySelectorAll(".bottom-nav a").forEach(link => {
                  var destination = link.dataset.destination;
                  if (destination === "reels" && window.location.hash === "#reels" || destination === "updates" && window.location.hash === "#stories" || destination === "profile" && window.location.hash === "#profile" || destination === "updates" && !window.location.hash) {
                    link.classList.add("active");
                    link.setAttribute("aria-current", "page");
                  }
                });
                syncReelsMode();
                window.addEventListener("hashchange", syncReelsMode);
                $("storyViewer").addEventListener("toggle", syncReelsMode);
                $("adPrivacyOptionsButton").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
                  var status, opened;
                  return _regenerator().w(function (_context0) {
                    while (1) switch (_context0.n) {
                      case 0:
                        status = $("adPrivacyOptionsStatus");
                        status.textContent = "";
                        _context0.n = 1;
                        return showAdPrivacyOptions();
                      case 1:
                        opened = _context0.v;
                        if (!opened) status.textContent = "Advertising privacy choices are not available on this device right now.";
                      case 2:
                        return _context0.a(2);
                    }
                  }, _callee0);
                })));
                $("reelsBackButton").addEventListener("click", () => {
                  window.location.hash = "stories";
                });
                $("reelsCreateButton").addEventListener("click", () => {
                  window.location.hash = "stories";
                  window.setTimeout(() => {
                    var composer = document.querySelector(".post-composer");
                    composer.open = true;
                    composer.scrollIntoView({
                      behavior: "smooth",
                      block: "start"
                    });
                    $("postText").focus({
                      preventScroll: true
                    });
                  }, 80);
                });
                initializeTheme(renderThemeButton);
                document.addEventListener("campus-connect:language-change", renderThemeButton);
                document.querySelectorAll("#youAppearanceSheet [data-theme-mode]").forEach(button => {
                  button.addEventListener("click", () => setThemePreference(button.dataset.themeMode));
                });
                YOU_SETUP_KEY = "campus-connect-you-setup-dismissed";
                YOU_ROWS = {
                  account: {
                    fields: "account",
                    focus: "profileName"
                  },
                  privacy: {
                    fields: "privacy",
                    focus: "profileContactEmail"
                  },
                  edit: {
                    fields: "all",
                    focus: "profileName"
                  },
                  status: {
                    fields: "account",
                    focus: "profileBio"
                  },
                  username: {
                    fields: "account",
                    focus: "profileUsername"
                  },
                  university: {
                    fields: "account",
                    focus: "profileUniversity"
                  },
                  company: {
                    fields: "account",
                    focus: "profileCompany"
                  },
                  course: {
                    fields: "account",
                    focus: "profileCourse"
                  },
                  registration: {
                    fields: "account",
                    focus: "profileRegistration"
                  },
                  avatar: {
                    pickAvatar: true
                  }
                };
                YOU_SETUP_ITEMS = [{
                  key: "username",
                  label: "Choose a username",
                  done: () => Boolean(currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.username)
                }, {
                  key: "avatar",
                  label: "Add a profile picture",
                  done: () => Boolean(((currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.avatar_url) || "").trim())
                },
                // A company account names an employer, not a campus, so the checklist
                // asks for whichever of the two belongs to this kind of account.
                {
                  key: "university",
                  label: "Add your university",
                  show: () => accountKind() !== "company" && !isCommunityRole(accountKind()),
                  done: () => Boolean(((currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.university) || "").trim())
                }, {
                  key: "company",
                  label: "Add your company",
                  show: () => accountKind() === "company",
                  done: () => Boolean(myCompany())
                }, {
                  key: "course",
                  label: "Add your course",
                  done: () => Boolean(((currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.course) || "").trim())
                }, {
                  key: "status",
                  label: "Share a thought",
                  done: () => Boolean(((currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.bio) || "").trim())
                },
                // A disabled field means the registrations table is not there yet, or
                // the account is outside the university and has no number to add.
                {
                  key: "registration",
                  label: "Add your registration number",
                  show: () => !hasNoCampusRole(accountKind()),
                  done: () => Boolean(myRegistrationNumber) || $("profileRegistration").disabled
                }];
                youSetupFirstKey = "";
                invitedInviteUrl = "";
                document.querySelectorAll("[data-you-target]").forEach(button => {
                  button.addEventListener("click", () => openYouPanel(button.dataset.youTarget));
                });
                $("youQrButton").addEventListener("click", () => openYouPanel("invite"));
                $("youEditButton").addEventListener("click", () => _openYouEditor("edit"));
                $("youStatusButton").addEventListener("click", () => _openYouEditor("status"));
                $("youAvatarButton").addEventListener("click", () => _openYouEditor("avatar"));
                $("youSetupAction").addEventListener("click", () => _openYouEditor(youSetupFirstKey));
                $("youSetupClose").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
                  return _regenerator().w(function (_context1) {
                    while (1) switch (_context1.n) {
                      case 0:
                        try {
                          localStorage.setItem(YOU_SETUP_KEY, (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id) || "");
                        } catch (error) {
                          console.warn("Could not save the profile checklist preference:", error);
                        }
                        $("youSetupCard").classList.add("hidden");
                      case 1:
                        return _context1.a(2);
                    }
                  }, _callee1);
                })));
                $("youNameRow").addEventListener("click", () => {
                  var collapsed = $("youDetails").classList.toggle("hidden");
                  $("youNameRow").setAttribute("aria-expanded", String(!collapsed));
                });
                $("shareMyInviteButton").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
                  var handle, _t8;
                  return _regenerator().w(function (_context10) {
                    while (1) switch (_context10.p = _context10.n) {
                      case 0:
                        handle = (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.username) || "";
                        if (handle) {
                          _context10.n = 1;
                          break;
                        }
                        setStatus("profileStatus", translate("Choose a username first so people can find you."), "error");
                        return _context10.a(2);
                      case 1:
                        _context10.p = 1;
                        _context10.n = 2;
                        return shareMyInvite(handle);
                      case 2:
                        _context10.n = 4;
                        break;
                      case 3:
                        _context10.p = 3;
                        _t8 = _context10.v;
                        if ((_t8 === null || _t8 === void 0 ? void 0 : _t8.name) !== "AbortError") console.error("Could not share your invite link:", _t8);
                      case 4:
                        return _context10.a(2);
                    }
                  }, _callee10, null, [[1, 3]]);
                })));
                document.addEventListener("campus-connect:language-change", () => {
                  renderYouTab();
                  renderThemeValue();
                });
                chatUnreadCount = 0;
                groupUnreadCount = 0;
                $("profileUsername").addEventListener("input", checkUsernameAvailability);
                $("copyMyInviteLink").addEventListener("click", () => {
                  copyLink(buildInviteUrl(currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.username));
                });
                myRegistrationNumber = "";
                adminMember = null;
                adminRequestsLoaded = false;
                programmeCatalogue = [];
                $("profileProgramme").addEventListener("change", () => {
                  populateClassYearOptions();
                  var programme = profileProgrammeById($("profileProgramme").value);
                  if (programme) $("profileCourse").value = programme.name;
                  updateClassLevelPreview();
                });
                $("profileStudyYear").addEventListener("change", updateClassLevelPreview);
                $("profileSemester").addEventListener("change", updateClassLevelPreview);
                $("adminLookupButton").addEventListener("click", () => {
                  var handle = normalizeUsername($("adminMemberUsername").value);
                  if (!isValidUsername(handle)) {
                    setStatus("adminStatus", translate("Enter a username to look up."), "error");
                    return;
                  }
                  void showAdminMember(handle);
                });
                $("adminMemberUsername").addEventListener("keydown", event => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    $("adminLookupButton").click();
                  }
                });
                window.addEventListener("online", () => void syncOfflineProfile());
                window.addEventListener("online", reconnectAfterOffline);
                window.addEventListener("campus-connect:service-restored", reconnectAfterOffline);
                window.addEventListener("offline", () => {
                  if (!currentUser) return;
                  offlineMode = true;
                  setOfflineBanner(true);
                });
                $("campusScopeButton").addEventListener("click", () => {
                  if (!myCampus() && !myCompany()) {
                    window.location.hash = "profile";
                    window.setTimeout(() => {
                      var _$5;
                      return (_$5 = $("profileUniversity")) === null || _$5 === void 0 ? void 0 : _$5.focus();
                    }, 250);
                    return;
                  }
                  setCampusScope(campusScope() === "campus" ? "all" : "campus");
                  renderCampusZone();
                  void loadFeed();
                  void loadStories();
                });
                bulletinCacheKey = snapshotKey("shared", "bulletin");
                void refreshBulletin();
                $("bulletinPublish").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
                  var file, button, mediaUrl, result, _t9, _t0;
                  return _regenerator().w(function (_context11) {
                    while (1) switch (_context11.p = _context11.n) {
                      case 0:
                        if (currentUser) {
                          _context11.n = 1;
                          break;
                        }
                        setStatus("bulletinStatus", translate("Sign in to write an announcement."), "error");
                        return _context11.a(2);
                      case 1:
                        file = $("bulletinMedia").files[0];
                        button = $("bulletinPublish");
                        button.disabled = true;
                        _context11.p = 2;
                        mediaUrl = "";
                        if (!file) {
                          _context11.n = 9;
                          break;
                        }
                        _context11.p = 3;
                        _context11.n = 4;
                        return validateMediaFile(file);
                      case 4:
                        _context11.n = 6;
                        break;
                      case 5:
                        _context11.p = 5;
                        _t9 = _context11.v;
                        setStatus("bulletinStatus", translate(_t9.message), "error");
                        return _context11.a(2);
                      case 6:
                        if (confirmContentWarning($("bulletinBodyInput").value, file)) {
                          _context11.n = 7;
                          break;
                        }
                        return _context11.a(2);
                      case 7:
                        _context11.n = 8;
                        return uploadMedia(file, (sent, total) => {
                          setStatus("bulletinStatus", `${translate("Uploading media:")} ${Math.round(sent / total * 100)}%`);
                        }, "campus-private-media", "bulletinStatus");
                      case 8:
                        mediaUrl = _context11.v;
                      case 9:
                        _context11.n = 10;
                        return publishBulletin({
                          authorId: currentUser.id,
                          section: $("bulletinSection").value,
                          title: $("bulletinTitle").value,
                          body: $("bulletinBodyInput").value,
                          linkUrl: $("bulletinLink").value,
                          mediaUrl
                        });
                      case 10:
                        result = _context11.v;
                        setStatus("bulletinStatus", result.message, result.ok ? "success" : "error");
                        if (result.ok) {
                          _context11.n = 11;
                          break;
                        }
                        return _context11.a(2);
                      case 11:
                        $("bulletinTitle").value = "";
                        $("bulletinBodyInput").value = "";
                        $("bulletinLink").value = "";
                        $("bulletinMedia").value = "";
                        void refreshBulletin();
                        _context11.n = 13;
                        break;
                      case 12:
                        _context11.p = 12;
                        _t0 = _context11.v;
                        setStatus("bulletinStatus", translate("Could not publish it: ") + ((_t0 === null || _t0 === void 0 ? void 0 : _t0.message) || ""), "error");
                      case 13:
                        _context11.p = 13;
                        button.disabled = false;
                        return _context11.f(13);
                      case 14:
                        return _context11.a(2);
                    }
                  }, _callee11, null, [[3, 5], [2, 12, 13, 14]]);
                })));
                $("promotionSaveButton").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
                  var days, starts, button, imageUrl, picture, _i7, _arr4, field, _t1, _t10;
                  return _regenerator().w(function (_context12) {
                    while (1) switch (_context12.p = _context12.n) {
                      case 0:
                        if (currentUser) {
                          _context12.n = 1;
                          break;
                        }
                        return _context12.a(2);
                      case 1:
                        days = Math.min(365, Math.max(1, Math.round(Number($("promotionDays").value) || 7)));
                        starts = /* @__PURE__ */new Date();
                        button = $("promotionSaveButton");
                        button.disabled = true;
                        _context12.p = 2;
                        imageUrl = "";
                        picture = $("promotionPicture").files[0];
                        if (!picture) {
                          _context12.n = 7;
                          break;
                        }
                        _context12.p = 3;
                        _context12.n = 4;
                        return validateMediaFile(picture);
                      case 4:
                        _context12.n = 5;
                        return uploadMedia(picture, () => {}, "campus-media", "adminStatus");
                      case 5:
                        imageUrl = _context12.v;
                        _context12.n = 7;
                        break;
                      case 6:
                        _context12.p = 6;
                        _t1 = _context12.v;
                        setStatus("adminStatus", `${translate("The picture could not be uploaded, so the card is saved without it:")} ${_t1.message}`, "error");
                      case 7:
                        _context12.n = 8;
                        return savePromotion({
                          business: $("promotionBusiness").value,
                          headline: $("promotionHeadline").value,
                          body: $("promotionBody").value,
                          contact: $("promotionContact").value,
                          link: $("promotionLink").value,
                          schoolKey: $("promotionSchool").value,
                          priceNote: $("promotionPrice").value,
                          imageUrl,
                          startsAt: starts.toISOString(),
                          endsAt: new Date(starts.getTime() + days * 864e5).toISOString(),
                          createdBy: currentUser.id
                        });
                      case 8:
                        setStatus("adminStatus", translate("That placement is on the feed."), "success");
                        for (_i7 = 0, _arr4 = ["promotionBusiness", "promotionHeadline", "promotionBody", "promotionContact", "promotionLink", "promotionPrice", "promotionPicture"]; _i7 < _arr4.length; _i7++) {
                          field = _arr4[_i7];
                          $(field).value = "";
                        }
                        void refreshPromotionLedger();
                        void refreshPromotions();
                        _context12.n = 10;
                        break;
                      case 9:
                        _context12.p = 9;
                        _t10 = _context12.v;
                        setStatus("adminStatus", `${translate("Could not save that placement:")} ${_t10.message}`, "error");
                      case 10:
                        _context12.p = 10;
                        button.disabled = false;
                        return _context12.f(10);
                      case 11:
                        return _context12.a(2);
                    }
                  }, _callee12, null, [[3, 6], [2, 9, 10, 11]]);
                })));
                $("promotionList").addEventListener("click", /*#__PURE__*/function () {
                  var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(event) {
                    var _event$target;
                    var id, _t11;
                    return _regenerator().w(function (_context13) {
                      while (1) switch (_context13.p = _context13.n) {
                        case 0:
                          id = (_event$target = event.target) === null || _event$target === void 0 || (_event$target = _event$target.dataset) === null || _event$target === void 0 ? void 0 : _event$target.retirePromotion;
                          if (id) {
                            _context13.n = 1;
                            break;
                          }
                          return _context13.a(2);
                        case 1:
                          event.target.disabled = true;
                          _context13.p = 2;
                          _context13.n = 3;
                          return retirePromotion(id);
                        case 3:
                          setStatus("adminStatus", translate("That placement is off the feed."), "success");
                          _context13.n = 5;
                          break;
                        case 4:
                          _context13.p = 4;
                          _t11 = _context13.v;
                          setStatus("adminStatus", `${translate("Could not take it off:")} ${_t11.message}`, "error");
                        case 5:
                          void refreshPromotionLedger();
                          void refreshPromotions();
                        case 6:
                          return _context13.a(2);
                      }
                    }, _callee13, null, [[2, 4]]);
                  }));
                  return function (_x41) {
                    return _ref14.apply(this, arguments);
                  };
                }());
                foundAlertIds = /* @__PURE__ */new Set();
                STORY_AUTO_ADVANCE_MS = 6e3;
                storyAdvanceTimer = 0;
                storySoundOn = false;
                savedPostsKey = () => `campus-connect-saved-posts:${(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id) || "anon"}`;
                storyMediaDwellMs = STORY_AUTO_ADVANCE_MS;
                storyLikeBusy = false;
                myStoryEmoji = "";
                STORY_REACTIONS = ["❤️", "😂", "😮", "😢", "🙏", "🔥"];
                storyReactionBusy = false;
                pendingStoryLink = "";
                pendingStoryLinkAt = 0;
                storyLinkRetried = false;
                seenStoriesKey = () => `campus-connect-seen-stories:${(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id) || "anon"}`;
                channelSeenKey = () => `campus-connect-channel-seen:${(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id) || "anon"}`;
                storyMediaInput = $("storyMedia");
                storyMediaSelectionCount = $("storyMediaSelectionCount");
                storyMediaInput.addEventListener("change", () => {
                  var files = Array.from(storyMediaInput.files || []);
                  if (files.length > 30) {
                    storyMediaInput.value = "";
                    storyMediaSelectionCount.textContent = "Choose no more than 30 photos at a time.";
                    setStatus("storyStatus", "Choose no more than 30 photos at a time.", "error");
                    return;
                  }
                  if (files.length > 1 && files.some(file => !file.type.startsWith("image/"))) {
                    storyMediaInput.value = "";
                    storyMediaSelectionCount.textContent = "Choose up to 30 photos together, or choose one video by itself.";
                    setStatus("storyStatus", "Choose up to 30 photos together, or choose one video by itself.", "error");
                    return;
                  }
                  storyMediaSelectionCount.textContent = files.length > 1 ? `${files.length} photos selected (up to 30).` : files.length === 1 ? files[0].type.startsWith("video/") ? "1 video selected." : "1 photo selected." : "Choose up to 30 photos, or one video. Videos can be up to 10 minutes and 500 MiB; each photo can be up to 50 MiB.";
                });
                $("storyForm").addEventListener("submit", /*#__PURE__*/function () {
                  var _ref15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(event) {
                    var content, files, _i8, _files, file, mediaURLs, _iterator26, _step26, _loop8, rows, _yield$_supabase$from, error, _t12, _t13, _t14;
                    return _regenerator().w(function (_context15) {
                      while (1) switch (_context15.p = _context15.n) {
                        case 0:
                          event.preventDefault();
                          if (!requirePaidMode("storyStatus")) ;
                          content = $("storyText").value.trim();
                          files = Array.from(storyMediaInput.files || []);
                          if (!(!content && !files.length)) {
                            _context15.n = 1;
                            break;
                          }
                          setStatus("storyStatus", "Write a status or choose a photo/video.", "error");
                          return _context15.a(2);
                        case 1:
                          if (!(content.length > 500)) {
                            _context15.n = 2;
                            break;
                          }
                          setStatus("storyStatus", "Statuses must be 500 characters or fewer.", "error");
                          return _context15.a(2);
                        case 2:
                          if (!(files.length > 30)) {
                            _context15.n = 3;
                            break;
                          }
                          setStatus("storyStatus", "Choose no more than 30 photos at a time.", "error");
                          return _context15.a(2);
                        case 3:
                          if (!(files.length > 1 && files.some(file => !file.type.startsWith("image/")))) {
                            _context15.n = 4;
                            break;
                          }
                          setStatus("storyStatus", "Choose up to 30 photos together, or choose one video by itself.", "error");
                          return _context15.a(2);
                        case 4:
                          _i8 = 0, _files = files;
                        case 5:
                          if (!(_i8 < _files.length)) {
                            _context15.n = 10;
                            break;
                          }
                          file = _files[_i8];
                          _context15.p = 6;
                          _context15.n = 7;
                          return validateMediaFile(file);
                        case 7:
                          _context15.n = 9;
                          break;
                        case 8:
                          _context15.p = 8;
                          _t12 = _context15.v;
                          setStatus("storyStatus", _t12.message, "error");
                          return _context15.a(2);
                        case 9:
                          _i8++;
                          _context15.n = 5;
                          break;
                        case 10:
                          if (confirmContentWarning(content, files[0])) {
                            _context15.n = 11;
                            break;
                          }
                          return _context15.a(2);
                        case 11:
                          $("publishStoryButton").disabled = true;
                          setStatus("storyStatus", "Sharing your status...");
                          _context15.p = 12;
                          mediaURLs = [];
                          _iterator26 = _createForOfIteratorHelper(files.entries());
                          _context15.p = 13;
                          _loop8 = /*#__PURE__*/_regenerator().m(function _loop8() {
                            var _step26$value, index, file, itemLabel, mediaURL;
                            return _regenerator().w(function (_context14) {
                              while (1) switch (_context14.n) {
                                case 0:
                                  _step26$value = _slicedToArray(_step26.value, 2), index = _step26$value[0], file = _step26$value[1];
                                  itemLabel = files.length > 1 ? `Photo ${index + 1} of ${files.length}` : "Status media";
                                  _context14.n = 1;
                                  return uploadMedia(file, (sent, total) => {
                                    setStatus("storyStatus", `${itemLabel}: ${Math.round(sent / total * 100)}%`);
                                  }, "campus-private-media", "storyStatus");
                                case 1:
                                  mediaURL = _context14.v;
                                  mediaURLs.push(mediaURL);
                                case 2:
                                  return _context14.a(2);
                              }
                            }, _loop8);
                          });
                          _iterator26.s();
                        case 14:
                          if ((_step26 = _iterator26.n()).done) {
                            _context15.n = 16;
                            break;
                          }
                          return _context15.d(_regeneratorValues(_loop8()), 15);
                        case 15:
                          _context15.n = 14;
                          break;
                        case 16:
                          _context15.n = 18;
                          break;
                        case 17:
                          _context15.p = 17;
                          _t13 = _context15.v;
                          _iterator26.e(_t13);
                        case 18:
                          _context15.p = 18;
                          _iterator26.f();
                          return _context15.f(18);
                        case 19:
                          rows = mediaURLs.length ? mediaURLs.map(media_url => ({
                            user_id: currentUser.id,
                            content,
                            media_url
                          })) : [{
                            user_id: currentUser.id,
                            content,
                            media_url: null
                          }];
                          _context15.n = 20;
                          return _supabase.from("stories").insert(rows);
                        case 20:
                          _yield$_supabase$from = _context15.v;
                          error = _yield$_supabase$from.error;
                          if (!error) {
                            _context15.n = 21;
                            break;
                          }
                          throw error;
                        case 21:
                          $("storyText").value = "";
                          storyMediaInput.value = "";
                          storyMediaSelectionCount.textContent = "Choose up to 30 photos, or one video. Videos can be up to 10 minutes and 500 MiB; each photo can be up to 50 MiB.";
                          _context15.n = 22;
                          return loadStories();
                        case 22:
                          $("storyFormDialog").close();
                          setStatus("storyStatus", "Your status is live for 24 hours.", "success");
                          _context15.n = 24;
                          break;
                        case 23:
                          _context15.p = 23;
                          _t14 = _context15.v;
                          setStatus("storyStatus", "Could not share status: " + _t14.message, "error");
                        case 24:
                          _context15.p = 24;
                          $("publishStoryButton").disabled = false;
                          return _context15.f(24);
                        case 25:
                          return _context15.a(2);
                      }
                    }, _callee14, null, [[13, 17, 18, 19], [12, 23, 24, 25], [6, 8]]);
                  }));
                  return function (_x64) {
                    return _ref15.apply(this, arguments);
                  };
                }());
                $("refreshStoriesButton").addEventListener("click", loadStories);
                $("statusTextButton").addEventListener("click", () => openStoryForm("text"));
                $("statusCameraButton").addEventListener("click", () => openStoryForm("media"));
                $("storyFormCancel").addEventListener("click", () => $("storyFormDialog").close());
                $("exploreChannelsButton").addEventListener("click", () => {
                  window.location.href = "/messages.html?filter=groups";
                });
                $("downloadStoryButton").addEventListener("click", () => {
                  var story = stories[activeStoryIndex];
                  if (!story) return;
                  var mediaURL = story.media_url || "";
                  void downloadCampusMedia(mediaURL, storyDisplayName(story.profile), isVideoUrl(mediaURL), "storyStatus");
                });
                $("storySoundButton").addEventListener("click", () => {
                  storySoundOn = !storySoundOn;
                  var button = $("storySoundButton");
                  var soundLabel = translate(storySoundOn ? "Sound on" : "Sound off");
                  button.classList.toggle("sound-muted", !storySoundOn);
                  button.title = soundLabel;
                  button.setAttribute("aria-label", soundLabel);
                  applyStorySound($("storyViewerContent").querySelector("video"));
                });
                $("storyViewersButton").addEventListener("click", () => {
                  void openStoryViewers(stories[activeStoryIndex]);
                });
                $("storyViewersClose").addEventListener("click", () => $("storyViewersDialog").close());
                $("closeStoryButton").addEventListener("click", () => $("storyViewer").close());
                $("storyViewer").addEventListener("touchstart", event => {
                  if (event.touches.length !== 1 || event.target.closest("button, input, textarea, form")) return;
                  storySwipeStartY = event.touches[0].clientY;
                }, {
                  passive: true
                });
                $("storyViewer").addEventListener("touchend", event => {
                  if (storySwipeStartY === null || !event.changedTouches.length) return;
                  var deltaY = event.changedTouches[0].clientY - storySwipeStartY;
                  storySwipeStartY = null;
                  if (deltaY > 88) $("storyViewer").close();
                }, {
                  passive: true
                });
                $("storyViewer").addEventListener("touchcancel", () => {
                  storySwipeStartY = null;
                }, {
                  passive: true
                });
                $("storyViewer").addEventListener("close", () => {
                  clearStoryAdvance();
                  $("storyViewerContent").querySelectorAll("video, audio").forEach(element => element.pause());
                  void loadStories();
                });
                $("storyViewersDialog").addEventListener("click", event => {
                  if (event.target === $("storyViewersDialog")) $("storyViewersDialog").close();
                });
                window.addEventListener("online", () => {
                  if ($("storyViewer").open) void recordStoryView(stories[activeStoryIndex]);
                });
                $("storyViewer").addEventListener("keydown", event => {
                  if (event.key === "ArrowRight") {
                    event.preventDefault();
                    advanceStory();
                  } else if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    activeStoryIndex = Math.max(0, activeStoryIndex - 1);
                    renderStory();
                  }
                });
                $("previousStoryButton").addEventListener("click", () => {
                  activeStoryIndex = Math.max(0, activeStoryIndex - 1);
                  renderStory();
                });
                $("nextStoryButton").addEventListener("click", advanceStory);
                $("storyLikeButton").addEventListener("click", () => void toggleStoryLike());
                $("storyReactButton").addEventListener("click", () => {
                  buildStoryReactionRow();
                  var row = $("storyReactionRow");
                  if (row) row.hidden = !row.hidden;
                });
                $("storyReplyForm").addEventListener("submit", event => void sendStoryReply(event));
                document.querySelectorAll(".story-quick-reaction").forEach(button => {
                  button.addEventListener("click", () => void setStoryReaction(button.dataset.storyEmoji));
                });
                $("storyShareButton").addEventListener("click", () => void shareStatus());
                $("storyLinkButton").addEventListener("click", () => void copyStatusLink());
                window.addEventListener("hashchange", () => {
                  var target = takeStoryLink();
                  if (!target) return;
                  rememberStoryLink(target);
                  openStoryFromLink(target);
                });
                $("storyReplyInput").addEventListener("focus", () => clearStoryAdvance());
                $("registerForm").addEventListener("submit", /*#__PURE__*/function () {
                  var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(event) {
                    var token, pending, _yield$_supabase$auth, data, error, fullName, username, phoneRegistration, email, phone, course, gender, requestedRole, accountKind2, outside, company, companyRole, university, idNumber, signupData, studyMode, password, numberFree, userData, _ref17, _data, _error, _t15, _t16, _t17;
                    return _regenerator().w(function (_context16) {
                      while (1) switch (_context16.p = _context16.n) {
                        case 0:
                          event.preventDefault();
                          if (!authRequestInProgress) {
                            _context16.n = 1;
                            break;
                          }
                          return _context16.a(2);
                        case 1:
                          if (!pendingPhoneSignup) {
                            _context16.n = 12;
                            break;
                          }
                          token = $("registerPhoneCode").value.trim();
                          if (/^\d{6}$/.test(token)) {
                            _context16.n = 2;
                            break;
                          }
                          setStatus("registerStatus", "Enter the six-digit SMS verification code.", "error");
                          $("registerPhoneCode").focus();
                          return _context16.a(2);
                        case 2:
                          authRequestInProgress = true;
                          setAuthFormBusy($("registerForm"), true, "Verifying code...");
                          setStatus("registerStatus", "Verifying your phone number...");
                          _context16.p = 3;
                          pending = pendingPhoneSignup;
                          _context16.n = 4;
                          return _supabase.auth.verifyOtp({
                            phone: pending.phone,
                            token,
                            type: "sms"
                          });
                        case 4:
                          _yield$_supabase$auth = _context16.v;
                          data = _yield$_supabase$auth.data;
                          error = _yield$_supabase$auth.error;
                          if (!error) {
                            _context16.n = 5;
                            break;
                          }
                          throw error;
                        case 5:
                          if (!(!data.user || !data.session)) {
                            _context16.n = 6;
                            break;
                          }
                          throw new Error("Phone verification completed without a sign-in session. Please try again.");
                        case 6:
                          pendingPhoneSignup = null;
                          $("phoneSignupCodeFields").classList.add("hidden");
                          $("registerPhoneCode").required = false;
                          $("registerPhoneCountryCode").disabled = false;
                          $("registerPhoneNumber").disabled = false;
                          _context16.n = 7;
                          return keepPhoneOnProfile(data.user.id, pending.phone);
                        case 7:
                          setStatus("registerStatus", "Phone verified. Setting up your profile...", "success");
                          _context16.n = 8;
                          return startApp(data.user);
                        case 8:
                          _context16.n = 10;
                          break;
                        case 9:
                          _context16.p = 9;
                          _t15 = _context16.v;
                          setStatus("registerStatus", explainAuthError(_t15, "verify phone"), "error");
                        case 10:
                          _context16.p = 10;
                          authRequestInProgress = false;
                          if ($("registerForm").querySelector('button[type="submit"]').disabled) {
                            setAuthFormBusy($("registerForm"), false);
                          }
                          return _context16.f(10);
                        case 11:
                          return _context16.a(2);
                        case 12:
                          fullName = $("registerName").value.trim();
                          username = $("registerUsername").value.trim().toLowerCase();
                          phoneRegistration = $("registerMethod").value === "phone";
                          email = $("registerEmail").value.trim().toLowerCase();
                          phone = phoneRegistration ? formatPhoneNumber($("registerPhoneCountryCode"), $("registerPhoneNumber")) : "";
                          course = $("registerCourse").value.trim();
                          gender = ["male", "female", "other"].includes($("registerGender").value) ? $("registerGender").value : "";
                          requestedRole = $("registerRole").value === "lecturer" || $("registerRole").value === "security" ? $("registerRole").value : "";
                          accountKind2 = ["student", "lecturer", "security", "member", "company", "community"].includes($("registerRole").value) ? $("registerRole").value : "student";
                          outside = hasNoCampusRole(accountKind2);
                          company = accountKind2 === "company" ? $("registerCompany").value.trim().slice(0, 120) : "";
                          companyRole = accountKind2 === "company" ? $("registerCompanyRole").value === "staff" ? "staff" : "director" : "";
                          university = outside ? "" : $("registerUniversity").value.trim().slice(0, 100);
                          idNumber = outside ? "" : normalizeIdNumber($("registerNumber").value);
                          signupData = {
                            account_kind: accountKind2,
                            university,
                            company,
                            company_role: companyRole,
                            registration_number: accountKind2 === "student" ? idNumber : "",
                            staff_id_number: accountKind2 === "lecturer" || accountKind2 === "security" ? idNumber : ""
                          };
                          studyMode = STUDY_MODES.includes($("registerStudyMode").value) ? $("registerStudyMode").value : "normal";
                          password = $("registerPassword").value;
                          setStatus("registerStatus", "");
                          $("resendConfirmation").classList.add("hidden");
                          if (fullName) {
                            _context16.n = 13;
                            break;
                          }
                          setStatus("registerStatus", "Enter your name to create an account.", "error");
                          $("registerName").focus();
                          return _context16.a(2);
                        case 13:
                          if (/^[a-zA-Z0-9_]{3,30}$/.test(username)) {
                            _context16.n = 14;
                            break;
                          }
                          setStatus("registerStatus", "Use 3 to 30 letters, numbers and underscores in your username.", "error");
                          $("registerUsername").focus();
                          return _context16.a(2);
                        case 14:
                          if (!(accountKind2 === "company" && company.length < 2)) {
                            _context16.n = 15;
                            break;
                          }
                          setStatus("registerStatus", "Enter the company name exactly as it appears on its letterhead.", "error");
                          $("registerCompany").focus();
                          return _context16.a(2);
                        case 15:
                          if (outside) {
                            _context16.n = 18;
                            break;
                          }
                          numberFree = phoneRegistration && accountKind2 === "student";
                          if (!(!idNumber && !numberFree)) {
                            _context16.n = 16;
                            break;
                          }
                          setStatus("registerStatus", accountKind2 === "student" ? "Your registration number is required to create a student account." : "Your staff ID card number is required to create this account.", "error");
                          $("registerNumber").focus();
                          return _context16.a(2);
                        case 16:
                          if (!(idNumber && !ID_NUMBER_PATTERN.test(idNumber))) {
                            _context16.n = 17;
                            break;
                          }
                          setStatus("registerStatus", "That number does not look right. Enter it exactly as it appears on your card or student record: 3 to 32 letters, numbers, spaces, dashes, dots or slashes.", "error");
                          $("registerNumber").focus();
                          return _context16.a(2);
                        case 17:
                          if (university) {
                            _context16.n = 18;
                            break;
                          }
                          setStatus("registerStatus", "Name your university or college. It is what opens your own school's notices, classes and people to you.", "error");
                          $("registerUniversity").focus();
                          return _context16.a(2);
                        case 18:
                          if (!(phoneRegistration && !phone)) {
                            _context16.n = 19;
                            break;
                          }
                          setStatus("registerStatus", "Enter a valid country calling code and phone number. Together they must contain 8 to 15 digits.", "error");
                          $("registerPhoneCountryCode").focus();
                          return _context16.a(2);
                        case 19:
                          if (!(!phoneRegistration && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
                            _context16.n = 20;
                            break;
                          }
                          setStatus("registerStatus", "Enter a valid email address you can access to create your account.", "error");
                          $("registerEmail").focus();
                          return _context16.a(2);
                        case 20:
                          if (!(password.length < 6)) {
                            _context16.n = 21;
                            break;
                          }
                          setStatus("registerStatus", "Your password must contain at least 6 characters.", "error");
                          $("registerPassword").focus();
                          return _context16.a(2);
                        case 21:
                          authRequestInProgress = true;
                          setAuthFormBusy($("registerForm"), true, "Creating account...");
                          setStatus("registerStatus", "Creating your account...");
                          _context16.p = 22;
                          userData = _objectSpread({
                            full_name: fullName,
                            username,
                            phone: phoneRegistration ? phone : "",
                            course,
                            gender,
                            requested_role: requestedRole,
                            study_mode: studyMode
                          }, signupData);
                          if (!phoneRegistration) {
                            _context16.n = 24;
                            break;
                          }
                          _context16.n = 23;
                          return _supabase.auth.signUp({
                            phone,
                            password,
                            options: {
                              channel: "sms",
                              data: userData
                            }
                          });
                        case 23:
                          _t16 = _context16.v;
                          _context16.n = 26;
                          break;
                        case 24:
                          _context16.n = 25;
                          return _supabase.auth.signUp({
                            email,
                            password,
                            options: {
                              emailRedirectTo: getAuthRedirectUrl(),
                              data: userData
                            }
                          });
                        case 25:
                          _t16 = _context16.v;
                        case 26:
                          _ref17 = _t16;
                          _data = _ref17.data;
                          _error = _ref17.error;
                          if (!_error) {
                            _context16.n = 27;
                            break;
                          }
                          throw _error;
                        case 27:
                          if (!(_data.session && _data.user)) {
                            _context16.n = 30;
                            break;
                          }
                          if (!phoneRegistration) {
                            _context16.n = 28;
                            break;
                          }
                          _context16.n = 28;
                          return keepPhoneOnProfile(_data.user.id, phone);
                        case 28:
                          setStatus("registerStatus", "Account created. Setting up your profile...", "success");
                          _context16.n = 29;
                          return startApp(_data.user);
                        case 29:
                          _context16.n = 33;
                          break;
                        case 30:
                          if (!(phoneRegistration && _data.user)) {
                            _context16.n = 31;
                            break;
                          }
                          pendingPhoneSignup = {
                            phone
                          };
                          $("phoneSignupCodeFields").classList.remove("hidden");
                          $("registerPhoneCode").required = true;
                          $("registerPhoneCode").value = "";
                          $("registerPhoneCountryCode").disabled = true;
                          $("registerPhoneNumber").disabled = true;
                          $("registerSubmitButton").textContent = translate("Verify phone");
                          $("registerPhoneCode").focus();
                          setStatus("registerStatus", "A six-digit code was sent by SMS. Enter it below to verify your phone and finish creating your account.", "success");
                          _context16.n = 33;
                          break;
                        case 31:
                          if (!phoneRegistration) {
                            _context16.n = 32;
                            break;
                          }
                          throw new Error("Supabase did not return a phone account. Please try again.");
                        case 32:
                          if (_data.user) {
                            setStatus("registerStatus", "We couldn't sign you in automatically. This email may already have an account. Log in with it, or use Forgot your password? if needed.", "success");
                            $("loginMethod").value = "email-password";
                            $("loginEmail").value = email;
                            updateLoginMethod();
                            showLogin();
                            setStatus("loginStatus", "Enter your email and password to log in. No confirmation email is sent during login.", "success");
                          }
                        case 33:
                          _context16.n = 35;
                          break;
                        case 34:
                          _context16.p = 34;
                          _t17 = _context16.v;
                          setStatus("registerStatus", explainAuthError(_t17, "create your account"), "error");
                        case 35:
                          _context16.p = 35;
                          authRequestInProgress = false;
                          if ($("registerForm").querySelector('button[type="submit"]').disabled) {
                            setAuthFormBusy($("registerForm"), false);
                          }
                          return _context16.f(35);
                        case 36:
                          return _context16.a(2);
                      }
                    }, _callee15, null, [[22, 34, 35, 36], [3, 9, 10, 11]]);
                  }));
                  return function (_x65) {
                    return _ref16.apply(this, arguments);
                  };
                }());
                $("resendPhoneSignupCode").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
                  var button, _yield$_supabase$auth2, error, _t18;
                  return _regenerator().w(function (_context17) {
                    while (1) switch (_context17.p = _context17.n) {
                      case 0:
                        if (!(!pendingPhoneSignup || authRequestInProgress)) {
                          _context17.n = 1;
                          break;
                        }
                        return _context17.a(2);
                      case 1:
                        button = $("resendPhoneSignupCode");
                        button.disabled = true;
                        _context17.p = 2;
                        _context17.n = 3;
                        return _supabase.auth.resend({
                          type: "sms",
                          phone: pendingPhoneSignup.phone
                        });
                      case 3:
                        _yield$_supabase$auth2 = _context17.v;
                        error = _yield$_supabase$auth2.error;
                        if (!error) {
                          _context17.n = 4;
                          break;
                        }
                        throw error;
                      case 4:
                        setStatus("registerStatus", "A new SMS verification code is on its way.", "success");
                        _context17.n = 6;
                        break;
                      case 5:
                        _context17.p = 5;
                        _t18 = _context17.v;
                        setStatus("registerStatus", explainAuthError(_t18, "resend phone code"), "error");
                      case 6:
                        _context17.p = 6;
                        button.disabled = false;
                        return _context17.f(6);
                      case 7:
                        return _context17.a(2);
                    }
                  }, _callee16, null, [[2, 5, 6, 7]]);
                })));
                $("resendPhoneLoginCode").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
                  var button, _yield$_supabase$auth3, error, unavailable, _t19;
                  return _regenerator().w(function (_context18) {
                    while (1) switch (_context18.p = _context18.n) {
                      case 0:
                        if (!(!pendingPhoneLogin || authRequestInProgress)) {
                          _context18.n = 1;
                          break;
                        }
                        return _context18.a(2);
                      case 1:
                        authRequestInProgress = true;
                        button = $("resendPhoneLoginCode");
                        button.disabled = true;
                        _context18.p = 2;
                        _context18.n = 3;
                        return _supabase.auth.resend({
                          type: "sms",
                          phone: pendingPhoneLogin.phone
                        });
                      case 3:
                        _yield$_supabase$auth3 = _context18.v;
                        error = _yield$_supabase$auth3.error;
                        if (!error) {
                          _context18.n = 4;
                          break;
                        }
                        throw error;
                      case 4:
                        setStatus("loginStatus", "A new SMS verification code is on its way.", "success");
                        _context18.n = 6;
                        break;
                      case 5:
                        _context18.p = 5;
                        _t19 = _context18.v;
                        unavailable = isPhoneSmsUnavailable(_t19);
                        setStatus("loginStatus", explainAuthError(_t19, "resend phone code"), unavailable ? "service-paused" : "error");
                        $("phoneSmsHelp").classList.toggle("hidden", !unavailable);
                      case 6:
                        _context18.p = 6;
                        authRequestInProgress = false;
                        button.disabled = false;
                        return _context18.f(6);
                      case 7:
                        return _context18.a(2);
                    }
                  }, _callee17, null, [[2, 5, 6, 7]]);
                })));
                $("loginForm").addEventListener("submit", /*#__PURE__*/function () {
                  var _ref20 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(event) {
                    var method, phoneOtpLogin, phoneLogin, savedPhoneLogin, registrationLogin, emailLinkLogin, email, phone, registrationNumber, password, token, _yield$_supabase$auth4, data, error, _yield$_supabase$auth5, _error2, unavailable, account, _yield$_supabase$auth6, _data2, _error3, phonePasswordLogin, _data3$session, _data3$session2, _yield$_supabase$auth7, data2, error2, phoneError, legacyResult, phoneAuthCode, phoneAuthMessage, identifierType, identifier, _yield$_supabase$func, _data3, _error4, _error4$context, status, _yield$_supabase$auth8, authData, sessionError, authMessage, _yield$_supabase$auth9, _error5, _yield$_supabase$auth0, _data4, _error6, _t20, _t21, _t22, _t23, _t24, _t25;
                    return _regenerator().w(function (_context19) {
                      while (1) switch (_context19.p = _context19.n) {
                        case 0:
                          event.preventDefault();
                          if (!authRequestInProgress) {
                            _context19.n = 1;
                            break;
                          }
                          return _context19.a(2);
                        case 1:
                          $("phoneLoginLinkHelp").classList.add("hidden");
                          method = $("loginMethod").value;
                          phoneOtpLogin = method === "phone-code";
                          phoneLogin = method === "phone" || method === "phone-device" || phoneOtpLogin;
                          savedPhoneLogin = method === "phone-device";
                          registrationLogin = method === "registration-number";
                          emailLinkLogin = method === "email-link";
                          email = $("loginEmail").value.trim().toLowerCase();
                          phone = phoneLogin ? formatPhoneNumber($("loginPhoneCountryCode"), $("loginPhoneNumber")) : "";
                          registrationNumber = registrationLogin ? normalizeIdNumber($("loginRegistrationNumber").value) : "";
                          password = $("loginPassword").value;
                          if (!(phoneLogin && !phone)) {
                            _context19.n = 2;
                            break;
                          }
                          setStatus("loginStatus", "Enter a valid country calling code and phone number. Together they must contain 8 to 15 digits.", "error");
                          $("loginPhoneCountryCode").focus();
                          return _context19.a(2);
                        case 2:
                          if (!(phoneLogin && pendingPhoneLogin)) {
                            _context19.n = 13;
                            break;
                          }
                          token = $("loginPhoneCode").value.trim();
                          if (/^\d{6}$/.test(token)) {
                            _context19.n = 3;
                            break;
                          }
                          setStatus("loginStatus", "Enter the six-digit SMS verification code.", "error");
                          $("loginPhoneCode").focus();
                          return _context19.a(2);
                        case 3:
                          authRequestInProgress = true;
                          setAuthFormBusy($("loginForm"), true, "Verifying code...");
                          setStatus("loginStatus", "Verifying your phone number...");
                          _context19.p = 4;
                          _context19.n = 5;
                          return _supabase.auth.verifyOtp({
                            phone: pendingPhoneLogin.phone,
                            token,
                            type: "sms"
                          });
                        case 5:
                          _yield$_supabase$auth4 = _context19.v;
                          data = _yield$_supabase$auth4.data;
                          error = _yield$_supabase$auth4.error;
                          if (!error) {
                            _context19.n = 6;
                            break;
                          }
                          throw error;
                        case 6:
                          if (!(!data.user || !data.session)) {
                            _context19.n = 7;
                            break;
                          }
                          throw new Error("Phone verification completed without a sign-in session. Please try again.");
                        case 7:
                          pendingPhoneLogin = null;
                          $("phoneLoginCodeFields").classList.add("hidden");
                          $("loginPhoneCode").required = false;
                          $("loginPhoneCountryCode").disabled = false;
                          $("loginPhoneNumber").disabled = false;
                          _context19.n = 8;
                          return keepPhoneOnProfile(data.user.id, phone);
                        case 8:
                          _context19.n = 9;
                          return startApp(data.user);
                        case 9:
                          _context19.n = 11;
                          break;
                        case 10:
                          _context19.p = 10;
                          _t20 = _context19.v;
                          setStatus("loginStatus", explainAuthError(_t20, "verify phone"), "error");
                        case 11:
                          _context19.p = 11;
                          authRequestInProgress = false;
                          if ($("loginForm").querySelector('button[type="submit"]').disabled) {
                            setAuthFormBusy($("loginForm"), false);
                          }
                          return _context19.f(11);
                        case 12:
                          return _context19.a(2);
                        case 13:
                          if (!phoneOtpLogin) {
                            _context19.n = 20;
                            break;
                          }
                          authRequestInProgress = true;
                          setAuthFormBusy($("loginForm"), true, "Sending code...");
                          setStatus("loginStatus", "Sending a verification code by SMS...");
                          _context19.p = 14;
                          _context19.n = 15;
                          return _supabase.auth.signInWithOtp({
                            phone,
                            options: {
                              shouldCreateUser: true
                            }
                          });
                        case 15:
                          _yield$_supabase$auth5 = _context19.v;
                          _error2 = _yield$_supabase$auth5.error;
                          if (!_error2) {
                            _context19.n = 16;
                            break;
                          }
                          throw _error2;
                        case 16:
                          pendingPhoneLogin = {
                            phone
                          };
                          $("phoneLoginCodeFields").classList.remove("hidden");
                          $("loginPhoneCode").required = true;
                          $("loginPhoneCode").value = "";
                          $("loginPhoneCountryCode").disabled = true;
                          $("loginPhoneNumber").disabled = true;
                          $("loginSubmitButton").textContent = translate("Verify phone");
                          $("loginPhoneCode").focus();
                          setStatus("loginStatus", "Enter the six-digit SMS code to verify your number and continue.", "success");
                          _context19.n = 18;
                          break;
                        case 17:
                          _context19.p = 17;
                          _t21 = _context19.v;
                          unavailable = isPhoneSmsUnavailable(_t21);
                          setStatus("loginStatus", explainAuthError(_t21, "send phone verification code"), unavailable ? "service-paused" : "error");
                          $("phoneSmsHelp").classList.toggle("hidden", !unavailable);
                        case 18:
                          _context19.p = 18;
                          authRequestInProgress = false;
                          setAuthFormBusy($("loginForm"), false);
                          return _context19.f(18);
                        case 19:
                          return _context19.a(2);
                        case 20:
                          if (!(registrationLogin && !ID_NUMBER_PATTERN.test(registrationNumber))) {
                            _context19.n = 21;
                            break;
                          }
                          setStatus("loginStatus", "Enter your student registration number as it appears on your student record.", "error");
                          $("loginRegistrationNumber").focus();
                          return _context19.a(2);
                        case 21:
                          if (!savedPhoneLogin) {
                            _context19.n = 31;
                            break;
                          }
                          account = lookupPhoneAccount(phone);
                          if (account) {
                            _context19.n = 22;
                            break;
                          }
                          setStatus("loginStatus", "This device does not hold that number yet. A phone-number account opens on the device that registered it - or you can register this number here now.", "error");
                          return _context19.a(2);
                        case 22:
                          authRequestInProgress = true;
                          $("resendConfirmation").classList.add("hidden");
                          setAuthFormBusy($("loginForm"), true, "Logging in...");
                          setStatus("loginStatus", "Logging in...");
                          _context19.p = 23;
                          _context19.n = 24;
                          return _supabase.auth.signInWithPassword({
                            email: phoneAccountEmail(account.digits),
                            password: account.secret
                          });
                        case 24:
                          _yield$_supabase$auth6 = _context19.v;
                          _data2 = _yield$_supabase$auth6.data;
                          _error3 = _yield$_supabase$auth6.error;
                          if (!_error3) {
                            _context19.n = 25;
                            break;
                          }
                          throw _error3;
                        case 25:
                          if (_data2.user) {
                            _context19.n = 26;
                            break;
                          }
                          throw new Error("Sign-in completed without a user session. Please try again.");
                        case 26:
                          _context19.n = 27;
                          return startApp(_data2.user);
                        case 27:
                          _context19.n = 29;
                          break;
                        case 28:
                          _context19.p = 28;
                          _t22 = _context19.v;
                          setStatus("loginStatus", explainAuthError(_t22, "log in with saved phone"), "error");
                        case 29:
                          _context19.p = 29;
                          authRequestInProgress = false;
                          if ($("loginForm").querySelector('button[type="submit"]').disabled) {
                            setAuthFormBusy($("loginForm"), false);
                          }
                          return _context19.f(29);
                        case 30:
                          return _context19.a(2);
                        case 31:
                          phonePasswordLogin = method === "phone";
                          if (!(registrationLogin || phonePasswordLogin)) {
                            _context19.n = 54;
                            break;
                          }
                          if (password) {
                            _context19.n = 32;
                            break;
                          }
                          setStatus("loginStatus", phonePasswordLogin ? "Enter your phone number and password." : "Enter your registration number and password.", "error");
                          $("loginPassword").focus();
                          return _context19.a(2);
                        case 32:
                          authRequestInProgress = true;
                          $("resendConfirmation").classList.add("hidden");
                          setAuthFormBusy($("loginForm"), true, "Logging in...");
                          setStatus("loginStatus", "Logging in...");
                          _context19.p = 33;
                          if (!phonePasswordLogin) {
                            _context19.n = 41;
                            break;
                          }
                          _context19.n = 34;
                          return _supabase.auth.signInWithPassword({
                            phone,
                            password
                          });
                        case 34:
                          _yield$_supabase$auth7 = _context19.v;
                          data2 = _yield$_supabase$auth7.data;
                          error2 = _yield$_supabase$auth7.error;
                          phoneError = String((error2 === null || error2 === void 0 ? void 0 : error2.message) || "").toLowerCase();
                          if (!(error2 && (phoneError.includes("invalid login credentials") || phoneError.includes("phone provider is not enabled") || phoneError.includes("phone logins are disabled") || phoneError.includes("phone login is disabled") || phoneError.includes("phone sign-in is disabled") || phoneError.includes("provider is disabled") || phoneError.includes("phone signups are disabled")))) {
                            _context19.n = 36;
                            break;
                          }
                          _context19.n = 35;
                          return _supabase.auth.signInWithPassword({
                            email: phoneAccountEmail(phone),
                            password
                          });
                        case 35:
                          legacyResult = _context19.v;
                          if (!legacyResult.error) {
                            data2 = legacyResult.data;
                            error2 = legacyResult.error;
                          }
                        case 36:
                          phoneAuthCode = String((error2 === null || error2 === void 0 ? void 0 : error2.code) || "").toLowerCase();
                          phoneAuthMessage = String((error2 === null || error2 === void 0 ? void 0 : error2.message) || "").toLowerCase();
                          if (!(error2 && (phoneAuthCode === "phone_not_confirmed" || phoneAuthMessage.includes("phone not confirmed") || phoneAuthMessage.includes("phone number is not confirmed")))) {
                            _context19.n = 37;
                            break;
                          }
                          pendingPhoneLogin = {
                            phone
                          };
                          $("phoneLoginCodeFields").classList.remove("hidden");
                          $("loginPhoneCode").required = true;
                          $("loginPhoneCode").value = "";
                          $("loginPhoneCountryCode").disabled = true;
                          $("loginPhoneNumber").disabled = true;
                          $("loginSubmitButton").textContent = translate("Verify phone");
                          $("loginPhoneCode").focus();
                          setStatus("loginStatus", "Verify this number by SMS before signing in. Tap Resend SMS code, then enter the six-digit code.", "error");
                          return _context19.a(2);
                        case 37:
                          if (!error2) {
                            _context19.n = 38;
                            break;
                          }
                          throw error2;
                        case 38:
                          if (data2.user) {
                            _context19.n = 39;
                            break;
                          }
                          throw new Error("Sign-in completed without a user session. Please try again.");
                        case 39:
                          _context19.n = 40;
                          return startApp(data2.user);
                        case 40:
                          return _context19.a(2);
                        case 41:
                          identifierType = "registration-number";
                          identifier = registrationNumber;
                          _context19.n = 42;
                          return _supabase.functions.invoke("sign-in-by-identifier", {
                            body: {
                              identifierType,
                              identifier,
                              password
                            }
                          });
                        case 42:
                          _yield$_supabase$func = _context19.v;
                          _data3 = _yield$_supabase$func.data;
                          _error4 = _yield$_supabase$func.error;
                          if (!_error4) {
                            _context19.n = 45;
                            break;
                          }
                          status = (_error4$context = _error4.context) === null || _error4$context === void 0 ? void 0 : _error4$context.status;
                          if (!(status === 429)) {
                            _context19.n = 43;
                            break;
                          }
                          throw new Error("Too many sign-in attempts. Wait a little and try again.");
                        case 43:
                          if (!(status === 404 || status === 503)) {
                            _context19.n = 44;
                            break;
                          }
                          throw new Error("Registration-number sign-in is not set up yet. Ask the administrator to finish Supabase setup.");
                        case 44:
                          throw new Error("Registration number or password is incorrect.");
                        case 45:
                          if (!(!(_data3 !== null && _data3 !== void 0 && (_data3$session = _data3.session) !== null && _data3$session !== void 0 && _data3$session.access_token) || !(_data3 !== null && _data3 !== void 0 && (_data3$session2 = _data3.session) !== null && _data3$session2 !== void 0 && _data3$session2.refresh_token))) {
                            _context19.n = 46;
                            break;
                          }
                          throw new Error("Registration number or password is incorrect.");
                        case 46:
                          _context19.n = 47;
                          return _supabase.auth.setSession(_data3.session);
                        case 47:
                          _yield$_supabase$auth8 = _context19.v;
                          authData = _yield$_supabase$auth8.data;
                          sessionError = _yield$_supabase$auth8.error;
                          if (!sessionError) {
                            _context19.n = 48;
                            break;
                          }
                          throw sessionError;
                        case 48:
                          if (authData.user) {
                            _context19.n = 49;
                            break;
                          }
                          throw new Error("Sign-in completed without a user session. Please try again.");
                        case 49:
                          _context19.n = 50;
                          return startApp(authData.user);
                        case 50:
                          _context19.n = 52;
                          break;
                        case 51:
                          _context19.p = 51;
                          _t23 = _context19.v;
                          authMessage = String((_t23 === null || _t23 === void 0 ? void 0 : _t23.message) || "").toLowerCase();
                          if (phonePasswordLogin && authMessage.includes("invalid login credentials")) {
                            setStatus("loginStatus", "This phone and password were not accepted. If this is the password for your email account, the phone may not yet be verified and linked to that same account.", "error");
                            $("phoneLoginLinkHelp").classList.remove("hidden");
                          } else {
                            setStatus("loginStatus", explainAuthError(_t23, phonePasswordLogin ? "log in with number" : "log in with registration number"), "error");
                          }
                        case 52:
                          _context19.p = 52;
                          authRequestInProgress = false;
                          if ($("loginForm").querySelector('button[type="submit"]').disabled) {
                            setAuthFormBusy($("loginForm"), false);
                          }
                          return _context19.f(52);
                        case 53:
                          return _context19.a(2);
                        case 54:
                          if (!emailLinkLogin) {
                            _context19.n = 62;
                            break;
                          }
                          if (email) {
                            _context19.n = 55;
                            break;
                          }
                          setStatus("loginStatus", "Enter your email address first.", "error");
                          $("loginEmail").focus();
                          return _context19.a(2);
                        case 55:
                          authRequestInProgress = true;
                          setAuthFormBusy($("loginForm"), true, "Sending code...");
                          setStatus("loginStatus", "Sending a sign-in link to your email...");
                          _context19.p = 56;
                          _context19.n = 57;
                          return _supabase.auth.signInWithOtp({
                            email,
                            options: {
                              shouldCreateUser: false,
                              emailRedirectTo: getAuthRedirectUrl()
                            }
                          });
                        case 57:
                          _yield$_supabase$auth9 = _context19.v;
                          _error5 = _yield$_supabase$auth9.error;
                          if (!_error5) {
                            _context19.n = 58;
                            break;
                          }
                          throw _error5;
                        case 58:
                          $("resendEmailLogin").classList.remove("hidden");
                          setStatus("loginStatus", `A sign-in link has been sent to ${email}. Open it to finish logging in. Check your spam folder too.`, "success");
                          _context19.n = 60;
                          break;
                        case 59:
                          _context19.p = 59;
                          _t24 = _context19.v;
                          setStatus("loginStatus", explainAuthError(_t24, "send an email sign-in link"), "error");
                        case 60:
                          _context19.p = 60;
                          authRequestInProgress = false;
                          setAuthFormBusy($("loginForm"), false);
                          return _context19.f(60);
                        case 61:
                          return _context19.a(2);
                        case 62:
                          if (!(!email || !password)) {
                            _context19.n = 63;
                            break;
                          }
                          setStatus("loginStatus", "Enter both your email and password.", "error");
                          return _context19.a(2);
                        case 63:
                          authRequestInProgress = true;
                          $("resendConfirmation").classList.add("hidden");
                          setAuthFormBusy($("loginForm"), true, "Logging in...");
                          setStatus("loginStatus", "Logging in...");
                          _context19.p = 64;
                          _context19.n = 65;
                          return _supabase.auth.signInWithPassword({
                            email,
                            password
                          });
                        case 65:
                          _yield$_supabase$auth0 = _context19.v;
                          _data4 = _yield$_supabase$auth0.data;
                          _error6 = _yield$_supabase$auth0.error;
                          if (!_error6) {
                            _context19.n = 66;
                            break;
                          }
                          throw _error6;
                        case 66:
                          if (_data4.user) {
                            _context19.n = 67;
                            break;
                          }
                          throw new Error("Sign-in completed without a user session. Please try again.");
                        case 67:
                          _context19.n = 68;
                          return startApp(_data4.user);
                        case 68:
                          _context19.n = 70;
                          break;
                        case 69:
                          _context19.p = 69;
                          _t25 = _context19.v;
                          setStatus("loginStatus", explainAuthError(_t25, "log in"), "error");
                        case 70:
                          _context19.p = 70;
                          authRequestInProgress = false;
                          if ($("loginForm").querySelector('button[type="submit"]').disabled) {
                            setAuthFormBusy($("loginForm"), false);
                          }
                          return _context19.f(70);
                        case 71:
                          return _context19.a(2);
                      }
                    }, _callee18, null, [[64, 69, 70, 71], [56, 59, 60, 61], [33, 51, 52, 53], [23, 28, 29, 30], [14, 17, 18, 19], [4, 10, 11, 12]]);
                  }));
                  return function (_x66) {
                    return _ref20.apply(this, arguments);
                  };
                }());
                $("resendEmailLoginLink").addEventListener("click", /*#__PURE__*/function () {
                  var _ref21 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(event) {
                    var email, button, _yield$_supabase$auth1, error, _t26;
                    return _regenerator().w(function (_context20) {
                      while (1) switch (_context20.p = _context20.n) {
                        case 0:
                          email = $("loginEmail").value.trim().toLowerCase();
                          if (!(!email || authRequestInProgress)) {
                            _context20.n = 1;
                            break;
                          }
                          if (!email) setStatus("loginStatus", "Enter your email address first.", "error");
                          return _context20.a(2);
                        case 1:
                          button = event.currentTarget;
                          button.disabled = true;
                          _context20.p = 2;
                          _context20.n = 3;
                          return _supabase.auth.signInWithOtp({
                            email,
                            options: {
                              shouldCreateUser: false,
                              emailRedirectTo: getAuthRedirectUrl()
                            }
                          });
                        case 3:
                          _yield$_supabase$auth1 = _context20.v;
                          error = _yield$_supabase$auth1.error;
                          if (!error) {
                            _context20.n = 4;
                            break;
                          }
                          throw error;
                        case 4:
                          setStatus("loginStatus", `A new sign-in link has been sent to ${email}.`, "success");
                          _context20.n = 6;
                          break;
                        case 5:
                          _context20.p = 5;
                          _t26 = _context20.v;
                          setStatus("loginStatus", explainAuthError(_t26, "resend your email sign-in link"), "error");
                        case 6:
                          _context20.p = 6;
                          button.disabled = false;
                          return _context20.f(6);
                        case 7:
                          return _context20.a(2);
                      }
                    }, _callee19, null, [[2, 5, 6, 7]]);
                  }));
                  return function (_x67) {
                    return _ref21.apply(this, arguments);
                  };
                }());
                $("forgotPasswordButton").addEventListener("click", () => {
                  $("resetEmail").value = $("loginEmail").value.trim();
                  setStatus("resetStatus", "");
                  $("passwordResetDialog").showModal();
                  $("resetEmail").focus();
                });
                $("closeResetDialogButton").addEventListener("click", () => {
                  $("passwordResetDialog").close();
                });
                $("passwordResetForm").addEventListener("submit", /*#__PURE__*/function () {
                  var _ref22 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(event) {
                    var email, form, redirectTo, _yield$_supabase$auth10, error, _t27;
                    return _regenerator().w(function (_context21) {
                      while (1) switch (_context21.p = _context21.n) {
                        case 0:
                          event.preventDefault();
                          email = $("resetEmail").value.trim().toLowerCase();
                          form = $("passwordResetForm");
                          setAuthFormBusy(form, true, "Sending...");
                          setStatus("resetStatus", "Sending reset link...");
                          _context21.p = 1;
                          redirectTo = getAuthRedirectUrl();
                          _context21.n = 2;
                          return _supabase.auth.resetPasswordForEmail(email, {
                            redirectTo
                          });
                        case 2:
                          _yield$_supabase$auth10 = _context21.v;
                          error = _yield$_supabase$auth10.error;
                          if (!error) {
                            _context21.n = 3;
                            break;
                          }
                          throw error;
                        case 3:
                          markPasswordRecovery();
                          setStatus("resetStatus", "If an account exists for this email, a password reset link is on its way. Check your inbox and spam folder.", "success");
                          _context21.n = 5;
                          break;
                        case 4:
                          _context21.p = 4;
                          _t27 = _context21.v;
                          setStatus("resetStatus", explainAuthError(_t27, "send a password reset email"), "error");
                        case 5:
                          _context21.p = 5;
                          setAuthFormBusy(form, false);
                          return _context21.f(5);
                        case 6:
                          return _context21.a(2);
                      }
                    }, _callee20, null, [[1, 4, 5, 6]]);
                  }));
                  return function (_x68) {
                    return _ref22.apply(this, arguments);
                  };
                }());
                $("newPasswordForm").addEventListener("submit", /*#__PURE__*/function () {
                  var _ref23 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(event) {
                    var form, password, _yield$_supabase$auth11, error, _yield$_supabase$auth12, signOutError, _t28;
                    return _regenerator().w(function (_context22) {
                      while (1) switch (_context22.p = _context22.n) {
                        case 0:
                          event.preventDefault();
                          form = $("newPasswordForm");
                          password = $("newPassword").value;
                          if (!(password.length < 6)) {
                            _context22.n = 1;
                            break;
                          }
                          setStatus("newPasswordStatus", "Your password must contain at least 6 characters.", "error");
                          return _context22.a(2);
                        case 1:
                          setAuthFormBusy(form, true, "Saving...");
                          setStatus("newPasswordStatus", "Updating your password...");
                          _context22.p = 2;
                          _context22.n = 3;
                          return _supabase.auth.updateUser({
                            password
                          });
                        case 3:
                          _yield$_supabase$auth11 = _context22.v;
                          error = _yield$_supabase$auth11.error;
                          if (!error) {
                            _context22.n = 4;
                            break;
                          }
                          throw error;
                        case 4:
                          _context22.n = 5;
                          return _supabase.auth.signOut();
                        case 5:
                          _yield$_supabase$auth12 = _context22.v;
                          signOutError = _yield$_supabase$auth12.error;
                          if (!signOutError) {
                            _context22.n = 6;
                            break;
                          }
                          setStatus("newPasswordStatus", "Password changed, but you could not be signed out automatically. Log out, then log in with your new password.", "error");
                          return _context22.a(2);
                        case 6:
                          $("newPasswordDialog").close();
                          $("newPassword").value = "";
                          clearPasswordRecovery();
                          setStatus("loginStatus", "Password updated. You can now log in with your new password.", "success");
                          forgetSignedInDevice(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
                          currentUser = null;
                          appLock === null || appLock === void 0 || appLock.destroy();
                          appLock = null;
                          $("biometric-lock-toggle").hidden = true;
                          $("appSection").classList.add("hidden");
                          revealAuth("login");
                          document.querySelector(".bottom-nav").hidden = true;
                          $("logoutButton").classList.add("hidden");
                          _context22.n = 8;
                          break;
                        case 7:
                          _context22.p = 7;
                          _t28 = _context22.v;
                          setStatus("newPasswordStatus", explainAuthError(_t28, "update your password"), "error");
                        case 8:
                          _context22.p = 8;
                          setAuthFormBusy(form, false);
                          return _context22.f(8);
                        case 9:
                          return _context22.a(2);
                      }
                    }, _callee21, null, [[2, 7, 8, 9]]);
                  }));
                  return function (_x69) {
                    return _ref23.apply(this, arguments);
                  };
                }());
                $("cancelNewPasswordButton").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22() {
                  return _regenerator().w(function (_context23) {
                    while (1) switch (_context23.p = _context23.n) {
                      case 0:
                        clearPasswordRecovery();
                        $("newPasswordDialog").close();
                        $("newPassword").value = "";
                        _context23.p = 1;
                        _context23.n = 2;
                        return _supabase.auth.signOut();
                      case 2:
                        forgetSignedInDevice(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
                        currentUser = null;
                      case 3:
                        _context23.p = 3;
                        setStatus("loginStatus", "Nothing was changed. Open the reset link again when you are ready to choose a new password.");
                        return _context23.f(3);
                      case 4:
                        return _context23.a(2);
                    }
                  }, _callee22, null, [[1,, 3, 4]]);
                })));
                MPESA_LOCAL_NUMBER = "0793172970";
                MPESA_INTERNATIONAL_NUMBER = "+254793172970";
                $("copyMpesaButton").addEventListener("click", () => void copyMpesaNumber(MPESA_LOCAL_NUMBER, translate("Number copied. Paste it into Send Money."), translate("Copy it by hand: 0793 172 970")));
                $("copyMpesaInternationalButton").addEventListener("click", () => void copyMpesaNumber(MPESA_INTERNATIONAL_NUMBER, translate("Number copied. The sender pastes it into their money app."), translate("Copy it by hand: +254 793 172 970")));
                $("closeMpesaDialogButton").addEventListener("click", () => $("mpesaDialog").close());
                FEES_FIELDS = ["feesPaybill", "feesAccount", "feesAmount", "feesBankName", "feesBankAccount", "feesBankSwift"];
                $("closeFeesDialogButton").addEventListener("click", () => $("feesDialog").close());
                $("saveFeesButton").addEventListener("click", () => {
                  var values = {};
                  for (var _i9 = 0, _FEES_FIELDS = FEES_FIELDS; _i9 < _FEES_FIELDS.length; _i9++) {
                    var id = _FEES_FIELDS[_i9];
                    values[id] = $(id).value.trim();
                  }
                  try {
                    localStorage.setItem(feesStorageKey(), JSON.stringify(values));
                    setStatus("feesStatus", translate("Saved on this phone."), "success");
                  } catch (error) {
                    console.warn("Campus Connect could not save the school payment details:", error);
                    setStatus("feesStatus", translate("This phone refused to save the details."), "error");
                  }
                });
                $("clearFeesButton").addEventListener("click", () => {
                  try {
                    localStorage.removeItem(feesStorageKey());
                  } catch (error) {
                    console.warn("Campus Connect could not clear the school payment details:", error);
                  }
                  fillFeesFields({});
                  setStatus("feesStatus", translate("Details cleared from this phone."), "success");
                });
                _iterator27 = _createForOfIteratorHelper(document.querySelectorAll("[data-fees-copy]"));
                _context105.p = 2;
                _loop0 = /*#__PURE__*/_regenerator().m(function _loop0() {
                  var button;
                  return _regenerator().w(function (_context94) {
                    while (1) switch (_context94.n) {
                      case 0:
                        button = _step27.value;
                        button.addEventListener("click", () => void copyFeesField($(button.dataset.feesCopy)));
                      case 1:
                        return _context94.a(2);
                    }
                  }, _loop0);
                });
                _iterator27.s();
              case 3:
                if ((_step27 = _iterator27.n()).done) {
                  _context105.n = 5;
                  break;
                }
                return _context105.d(_regeneratorValues(_loop0()), 4);
              case 4:
                _context105.n = 3;
                break;
              case 5:
                _context105.n = 7;
                break;
              case 6:
                _context105.p = 6;
                _t100 = _context105.v;
                _iterator27.e(_t100);
              case 7:
                _context105.p = 7;
                _iterator27.f();
                return _context105.f(7);
              case 8:
                document.addEventListener("visibilitychange", () => {
                  if (document.visibilityState === "visible") void openCallFromNativeLaunch();
                });
                $("logoutButton").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24() {
                  var _yield$__vitePreload, stopCallWatch, _yield$_supabase$auth13, error, _t29;
                  return _regenerator().w(function (_context25) {
                    while (1) switch (_context25.p = _context25.n) {
                      case 0:
                        _context25.p = 0;
                        _context25.n = 1;
                        return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23() {
                          var _yield$module$import$, stopCallWatch;
                          return _regenerator().w(function (_context24) {
                            while (1) switch (_context24.n) {
                              case 0:
                                _context24.n = 1;
                                return module.import('./chat-organize-legacy-BeIhyliL.js').then(n => n.aL);
                              case 1:
                                _yield$module$import$ = _context24.v;
                                stopCallWatch = _yield$module$import$.stopCallWatch;
                                return _context24.a(2, {
                                  stopCallWatch
                                });
                            }
                          }, _callee23);
                        })), false              ? __VITE_PRELOAD__ : void 0);
                      case 1:
                        _yield$__vitePreload = _context25.v;
                        stopCallWatch = _yield$__vitePreload.stopCallWatch;
                        _context25.n = 2;
                        return stopCallWatch();
                      case 2:
                        _context25.n = 4;
                        break;
                      case 3:
                        _context25.p = 3;
                        _t29 = _context25.v;
                        console.warn("Could not stop the background call listener:", _t29);
                      case 4:
                        _context25.n = 5;
                        return _supabase.auth.signOut();
                      case 5:
                        _yield$_supabase$auth13 = _context25.v;
                        error = _yield$_supabase$auth13.error;
                        if (!error) {
                          _context25.n = 6;
                          break;
                        }
                        alert("Could not log out: " + error.message);
                        return _context25.a(2);
                      case 6:
                        forgetSignedInDevice(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
                        currentUser = null;
                        currentProfile = null;
                        appLock === null || appLock === void 0 || appLock.destroy();
                        appLock = null;
                        $("biometric-lock-toggle").hidden = true;
                        if (pendingAvatarPreviewUrl) {
                          URL.revokeObjectURL(pendingAvatarPreviewUrl);
                          pendingAvatarPreviewUrl = null;
                        }
                        window.clearInterval(storyRefreshTimer);
                        if (!notificationChannel) {
                          _context25.n = 8;
                          break;
                        }
                        _context25.n = 7;
                        return _supabase.removeChannel(notificationChannel);
                      case 7:
                        notificationChannel = null;
                      case 8:
                        $("appSection").classList.add("hidden");
                        showAuthEntry();
                        document.querySelector(".bottom-nav").hidden = true;
                        $("logoutButton").classList.add("hidden");
                        $("feed").innerHTML = "";
                        $("profileDetails").textContent = "";
                        showLogin();
                      case 9:
                        return _context25.a(2);
                    }
                  }, _callee24, null, [[0, 3]]);
                })));
                for (_i0 = 0, _arr5 = ["mediaEditBrightness", "mediaEditContrast", "mediaEditSaturation"]; _i0 < _arr5.length; _i0++) {
                  inputId = _arr5[_i0];
                  $(inputId).addEventListener("input", refreshMediaEditorPreview);
                }
                $("mediaEditRotate").addEventListener("click", () => {
                  mediaEditorRotation = (mediaEditorRotation + 90) % 360;
                  refreshMediaEditorPreview();
                });
                $("mediaEditClose").addEventListener("click", closePostMediaEditor);
                $("mediaEditCancel").addEventListener("click", closePostMediaEditor);
                $("mediaEditDialog").addEventListener("cancel", event => {
                  if (mediaEditorBusy) event.preventDefault();else closePostMediaEditor();
                });
                $("mediaEditApply").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25() {
                  var index, file, edited, _t30;
                  return _regenerator().w(function (_context26) {
                    while (1) switch (_context26.p = _context26.n) {
                      case 0:
                        index = editingPostMediaIndex;
                        file = selectedPostMediaFiles[index];
                        if (!(!file || mediaEditorBusy)) {
                          _context26.n = 1;
                          break;
                        }
                        return _context26.a(2);
                      case 1:
                        mediaEditorBusy = true;
                        $("mediaEditApply").disabled = true;
                        $("mediaEditCancel").disabled = true;
                        $("mediaEditClose").disabled = true;
                        $("mediaEditStatus").textContent = file.type.startsWith("video/") ? "Adding the mark and editing your video. Keep Campus Connect open…" : "Applying your edits…";
                        _context26.p = 2;
                        _context26.n = 3;
                        return editPostMedia(file, {
                          brightness: $("mediaEditBrightness").value,
                          contrast: $("mediaEditContrast").value,
                          saturation: $("mediaEditSaturation").value,
                          rotation: mediaEditorRotation
                        }, ratio => {
                          $("mediaEditStatus").textContent = `Adding the Campus Connect mark to your video… ${Math.round(ratio * 100)}%`;
                        });
                      case 3:
                        edited = _context26.v;
                        selectedPostMediaFiles[index] = edited;
                        renderPostMediaPreviews();
                        setStatus("postStatus", "Edits applied. The Campus Connect mark will stay on the post and downloads.", "success");
                        mediaEditorBusy = false;
                        closePostMediaEditor();
                        _context26.n = 5;
                        break;
                      case 4:
                        _context26.p = 4;
                        _t30 = _context26.v;
                        $("mediaEditStatus").textContent = _t30.message || "Could not edit this media.";
                        mediaEditorBusy = false;
                      case 5:
                        _context26.p = 5;
                        $("mediaEditApply").disabled = false;
                        $("mediaEditCancel").disabled = false;
                        $("mediaEditClose").disabled = false;
                        return _context26.f(5);
                      case 6:
                        return _context26.a(2);
                    }
                  }, _callee25, null, [[2, 4, 5, 6]]);
                })));
                $("mediaUpload").addEventListener("change", () => {
                  var newlySelected = [...$("mediaUpload").files];
                  $("mediaUpload").value = "";
                  var nextFiles = [...selectedPostMediaFiles, ...newlySelected];
                  if (nextFiles.length > 10) {
                    setStatus("postStatus", "Choose up to 10 photos and videos for one post.", "error");
                  }
                  selectedPostMediaFiles = nextFiles.slice(0, 10);
                  renderPostMediaPreviews();
                  if (selectedPostMediaFiles.length) setStatus("postStatus", "Media selected. Add a caption and publish your post.", "success");
                });
                $("postMediaPreviews").addEventListener("click", event => {
                  var edit = event.target.closest("[data-edit-post-media]");
                  if (edit) {
                    openPostMediaEditor(Number(edit.dataset.editPostMedia));
                    return;
                  }
                  var remove = event.target.closest("[data-remove-post-media]");
                  if (!remove) return;
                  selectedPostMediaFiles.splice(Number(remove.dataset.removePostMedia), 1);
                  renderPostMediaPreviews();
                });
                $("discardPostDraft").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26() {
                  return _regenerator().w(function (_context27) {
                    while (1) switch (_context27.n) {
                      case 0:
                        if (!(!currentUser || !window.confirm("Discard the saved draft on this phone?"))) {
                          _context27.n = 1;
                          break;
                        }
                        return _context27.a(2);
                      case 1:
                        _context27.n = 2;
                        return clearSnapshot(snapshotKey(currentUser.id, "post-draft"));
                      case 2:
                        $("postText").value = "";
                        selectedPostMediaFiles = [];
                        $("mediaUpload").value = "";
                        $("postAudience").value = "school";
                        renderPostMediaPreviews();
                        updatePostAudienceNote();
                        $("discardPostDraft").hidden = true;
                        setStatus("postStatus", "Saved draft discarded.");
                      case 3:
                        return _context27.a(2);
                    }
                  }, _callee26);
                })));
                $("postForm").addEventListener("submit", /*#__PURE__*/function () {
                  var _ref29 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(event) {
                    var caption, files, audience, _i1, _files2, file, duration, _yield$_supabase$from2, mediaSchemaError, mediaItems, _loop9, index, _yield$_supabase$from3, error, uploadError, _yield$__vitePreload2, _showSetupCard, _t31, _t32;
                    return _regenerator().w(function (_context30) {
                      while (1) switch (_context30.p = _context30.n) {
                        case 0:
                          event.preventDefault();
                          if (!requirePaidMode("postStatus")) ;
                          caption = $("postText").value.trim();
                          files = [...selectedPostMediaFiles];
                          audience = $("postAudience").value;
                          if (!(audience === "school" && !myCampus())) {
                            _context30.n = 1;
                            break;
                          }
                          setStatus("postStatus", "Add your school to your profile before sharing with your school.", "error");
                          return _context30.a(2);
                        case 1:
                          if (!(!caption && !files.length)) {
                            _context30.n = 2;
                            break;
                          }
                          setStatus("postStatus", "Write something or choose a picture/video.", "error");
                          return _context30.a(2);
                        case 2:
                          _i1 = 0, _files2 = files;
                        case 3:
                          if (!(_i1 < _files2.length)) {
                            _context30.n = 10;
                            break;
                          }
                          file = _files2[_i1];
                          _context30.p = 4;
                          _context30.n = 5;
                          return validateMediaFile(file);
                        case 5:
                          if (!file.type.startsWith("video/")) {
                            _context30.n = 7;
                            break;
                          }
                          _context30.n = 6;
                          return readVideoDuration(file);
                        case 6:
                          duration = _context30.v;
                          if (!(duration > 300)) {
                            _context30.n = 7;
                            break;
                          }
                          throw new Error("Short videos in a photo post must be 5 minutes or less.");
                        case 7:
                          _context30.n = 9;
                          break;
                        case 8:
                          _context30.p = 8;
                          _t31 = _context30.v;
                          setStatus("postStatus", _t31.message, "error");
                          return _context30.a(2);
                        case 9:
                          _i1++;
                          _context30.n = 3;
                          break;
                        case 10:
                          if (confirmContentWarning(caption, files[0])) {
                            _context30.n = 11;
                            break;
                          }
                          return _context30.a(2);
                        case 11:
                          if (!(!navigator.onLine || offlineMode || isServiceRestrictedMode())) {
                            _context30.n = 13;
                            break;
                          }
                          _context30.n = 12;
                          return saveOfflinePostDraft(caption, files, audience);
                        case 12:
                          return _context30.a(2);
                        case 13:
                          if (!(files.length > 1)) {
                            _context30.n = 17;
                            break;
                          }
                          _context30.n = 14;
                          return _supabase.from("posts").select("media_items").limit(1);
                        case 14:
                          _yield$_supabase$from2 = _context30.v;
                          mediaSchemaError = _yield$_supabase$from2.error;
                          if (!mediaSchemaError) {
                            _context30.n = 17;
                            break;
                          }
                          if (!(isNetworkError(mediaSchemaError) || isServiceRestrictedError(mediaSchemaError) || isServiceRestrictedMode())) {
                            _context30.n = 16;
                            break;
                          }
                          _context30.n = 15;
                          return saveOfflinePostDraft(caption, files, audience);
                        case 15:
                          return _context30.a(2);
                        case 16:
                          setStatus("postStatus", "Multi-photo posts need the POST_CAROUSEL_MEDIA.sql update on the server before they can be published.", "error");
                          return _context30.a(2);
                        case 17:
                          $("publishButton").disabled = true;
                          setStatus("postStatus", "Publishing your post...");
                          _context30.p = 18;
                          mediaItems = [];
                          _loop9 = /*#__PURE__*/_regenerator().m(function _loop9(index) {
                            var file, mediaURL;
                            return _regenerator().w(function (_context28) {
                              while (1) switch (_context28.n) {
                                case 0:
                                  file = files[index];
                                  _context28.n = 1;
                                  return uploadMedia(file, (sent, total) => {
                                    setStatus("postStatus", `Uploading item ${index + 1} of ${files.length}: ${Math.round(sent / total * 100)}%`);
                                  }, audience === "world" ? "campus-world-media" : "campus-private-media");
                                case 1:
                                  mediaURL = _context28.v;
                                  mediaItems.push({
                                    url: mediaURL,
                                    type: file.type.startsWith("video/") ? "video" : "image"
                                  });
                                case 2:
                                  return _context28.a(2);
                              }
                            }, _loop9);
                          });
                          index = 0;
                        case 19:
                          if (!(index < files.length)) {
                            _context30.n = 21;
                            break;
                          }
                          return _context30.d(_regeneratorValues(_loop9(index)), 20);
                        case 20:
                          index += 1;
                          _context30.n = 19;
                          break;
                        case 21:
                          _context30.n = 22;
                          return _supabase.from("posts").insert(_objectSpread({
                            user_id: currentUser.id,
                            caption,
                            audience
                          }, mediaItems.length ? _objectSpread({
                            image_url: mediaItems[0].url
                          }, mediaItems.length > 1 ? {
                            media_items: mediaItems
                          } : {}) : {}));
                        case 22:
                          _yield$_supabase$from3 = _context30.v;
                          error = _yield$_supabase$from3.error;
                          if (!error) {
                            _context30.n = 23;
                            break;
                          }
                          throw error;
                        case 23:
                          _context30.n = 24;
                          return clearSnapshot(snapshotKey(currentUser.id, "post-draft"));
                        case 24:
                          $("discardPostDraft").hidden = true;
                          $("postText").value = "";
                          selectedPostMediaFiles = [];
                          renderPostMediaPreviews();
                          $("mediaUpload").value = "";
                          $("postAudience").value = "school";
                          updatePostAudienceNote();
                          setStatus("postStatus", "Your post has been published!", "success");
                          _context30.n = 25;
                          return loadFeed();
                        case 25:
                          _context30.n = 31;
                          break;
                        case 26:
                          _context30.p = 26;
                          _t32 = _context30.v;
                          if (!(isNetworkError(_t32) || isServiceRestrictedError(_t32) || isServiceRestrictedMode())) {
                            _context30.n = 28;
                            break;
                          }
                          _context30.n = 27;
                          return saveOfflinePostDraft(caption, files, audience);
                        case 27:
                          return _context30.a(2);
                        case 28:
                          uploadError = String((_t32 === null || _t32 === void 0 ? void 0 : _t32.message) || "");
                          if (!/bucket not found|bucket.*does not exist|response code:\s*404/i.test(uploadError)) {
                            _context30.n = 30;
                            break;
                          }
                          setStatus("postStatus", "The selected post audience's media storage is missing on the connected server. Apply the storage repair below, then publish again.", "error");
                          _context30.n = 29;
                          return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27() {
                            var _yield$module$import$2, showSetupCard;
                            return _regenerator().w(function (_context29) {
                              while (1) switch (_context29.n) {
                                case 0:
                                  _context29.n = 1;
                                  return module.import('./offline-banner-legacy-BUvCFmJK.js').then(n => n.o);
                                case 1:
                                  _yield$module$import$2 = _context29.v;
                                  showSetupCard = _yield$module$import$2.showSetupCard;
                                  return _context29.a(2, {
                                    showSetupCard
                                  });
                              }
                            }, _callee27);
                          })), false              ? __VITE_PRELOAD__ : void 0);
                        case 29:
                          _yield$__vitePreload2 = _context30.v;
                          _showSetupCard = _yield$__vitePreload2.showSetupCard;
                          _showSetupCard({
                            target: $("postStatus"),
                            reason: "The connected Supabase project is missing a post media bucket or its upload policy. This small repair creates both audience buckets without changing posts, accounts, or other data.",
                            sqlPath: "/database/POST_MEDIA_STORAGE.sql",
                            steps: ["Copy the post media storage repair below.", "Open the Supabase SQL editor for this app's connected project.", "Paste the repair and press Run.", "Return here and try publishing again."]
                          });
                          _context30.n = 31;
                          break;
                        case 30:
                          setStatus("postStatus", "Could not publish: " + (uploadError || "Unknown error"), "error");
                        case 31:
                          _context30.p = 31;
                          $("publishButton").disabled = false;
                          return _context30.f(31);
                        case 32:
                          return _context30.a(2);
                      }
                    }, _callee28, null, [[18, 26, 31, 32], [4, 8]]);
                  }));
                  return function (_x78) {
                    return _ref29.apply(this, arguments);
                  };
                }());
                $("postAudience").addEventListener("change", updatePostAudienceNote);
                $("refreshFeedButton").addEventListener("click", loadFeed);
                $("loadOlderPostsButton").addEventListener("click", loadOlderPosts);
                document.addEventListener("visibilitychange", () => {
                  if (document.visibilityState !== "visible") {
                    stopFeedVideoPlayback();
                    return;
                  }
                  if (!currentUser) return;
                  if (Date.now() - lastFeedRefreshAt >= FEED_RESUME_REFRESH_MS) void loadFeed();
                  void loadStories();
                  void loadNotifications();
                });
                document.addEventListener("campus-connect:language-change", () => {
                  updatePostAudienceNote();
                  updateStatusAudienceNote();
                  if (!currentUser) return;
                  void loadFeed();
                  void loadStories();
                  void loadNotifications();
                });
                usernameNotChanged = false;
                $("profileForm").addEventListener("submit", /*#__PURE__*/function () {
                  var _ref31 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(event) {
                    var requestedUsername, _yield$_supabase$rpc, usernameError, fullName, avatarFile, registrationInput, registrationNumber, selectedProgramme, selectedLevel, composedCourse, profileUpdate, claimedCompany, claimedCompanyRole, avatarURL, payload, roleColumnsMissing, followerVisibilityColumnMissing, result, _result, data, _yield$__vitePreload3, _showSetupCard2, saved, message, _t33, _t34, _t35;
                    return _regenerator().w(function (_context32) {
                      while (1) switch (_context32.p = _context32.n) {
                        case 0:
                          event.preventDefault();
                          usernameNotChanged = false;
                          requestedUsername = normalizeUsername($("profileUsername").value);
                          if (!(requestedUsername !== normalizeUsername(currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.username))) {
                            _context32.n = 5;
                            break;
                          }
                          if (isValidUsername(requestedUsername)) {
                            _context32.n = 1;
                            break;
                          }
                          setStatus("profileStatus", translate("Usernames are 3-30 characters: a-z, 0-9, underscore."), "error");
                          return _context32.a(2);
                        case 1:
                          _context32.n = 2;
                          return _supabase.rpc("set_my_username", {
                            p_username: requestedUsername
                          });
                        case 2:
                          _yield$_supabase$rpc = _context32.v;
                          usernameError = _yield$_supabase$rpc.error;
                          if (!(usernameError && isMissingSchemaObject(usernameError))) {
                            _context32.n = 3;
                            break;
                          }
                          console.error("Could not change the username:", usernameError);
                          usernameNotChanged = true;
                          _context32.n = 5;
                          break;
                        case 3:
                          if (!usernameError) {
                            _context32.n = 4;
                            break;
                          }
                          setStatus("profileStatus", translate("That username is already taken."), "error");
                          return _context32.a(2);
                        case 4:
                          currentProfile = _objectSpread(_objectSpread({}, currentProfile), {}, {
                            username: requestedUsername
                          });
                          window.clearTimeout(usernameCheckTimer);
                          setStatus("usernameStatus", "");
                        case 5:
                          fullName = $("profileName").value.trim();
                          avatarFile = $("profileAvatarFile").files[0];
                          registrationInput = $("profileRegistration");
                          registrationNumber = registrationInput.disabled ? myRegistrationNumber : registrationInput.value.trim().toUpperCase();
                          if (!(registrationNumber && !/^[A-Z0-9][-./ A-Z0-9]{2,31}$/.test(registrationNumber))) {
                            _context32.n = 6;
                            break;
                          }
                          setStatus("profileStatus", translate("A registration number is 3 to 32 letters, numbers, spaces, dots, dashes or slashes."), "error");
                          registrationInput.focus();
                          return _context32.a(2);
                        case 6:
                          if (fullName) {
                            _context32.n = 7;
                            break;
                          }
                          setStatus("profileStatus", "Enter a display name before saving.", "error");
                          return _context32.a(2);
                        case 7:
                          $("saveProfileButton").disabled = true;
                          selectedProgramme = profileProgrammeById($("profileProgramme").value);
                          selectedLevel = classLevelCode(selectedProgramme, Number($("profileStudyYear").value), Number($("profileSemester").value));
                          composedCourse = selectedProgramme ? (selectedLevel ? `${selectedProgramme.name} · ${selectedLevel}` : selectedProgramme.name).slice(0, 120) : $("profileCourse").value.trim();
                          profileUpdate = {
                            full_name: fullName,
                            bio: $("profileBio").value.trim(),
                            course: composedCourse,
                            contact_email: $("shareProfileEmail").checked ? $("profileContactEmail").value.trim() : "",
                            /* The number is always kept: it is how a classmate finds you, how the
                               dial pad opens a call, and - for an account born from a phone - the
                               only address you have. The tick box decides whether the card shows
                               it, not whether the school can reach you. */
                            contact_phone: $("profileContactPhone").value.trim().slice(0, 32),
                            share_email: $("shareProfileEmail").checked,
                            share_phone: $("shareProfilePhone").checked,
                            is_discoverable: $("discoverProfile").checked,
                            allow_follower_statuses: $("allowFollowerStatuses").checked,
                            university: $("profileUniversity").value.trim(),
                            company: $("profileCompany").value.trim().slice(0, 120),
                            company_role: $("profileCompanyRole").value === "director" || $("profileCompanyRole").value === "staff" ? $("profileCompanyRole").value : null,
                            study_mode: STUDY_MODES.includes($("profileStudyMode").value) ? $("profileStudyMode").value : "normal",
                            requested_role: ROLE_REQUESTS.includes($("profileRoleRequest").value) ? $("profileRoleRequest").value : ""
                          };
                          claimedCompany = profileUpdate.company;
                          claimedCompanyRole = profileUpdate.company_role;
                          if (programmeCatalogue.length) {
                            profileUpdate.programme_id = (selectedProgramme === null || selectedProgramme === void 0 ? void 0 : selectedProgramme.id) || null;
                            profileUpdate.study_year = selectedLevel ? Number($("profileStudyYear").value) || null : null;
                            profileUpdate.semester = selectedLevel ? Number($("profileSemester").value) || null : null;
                          }
                          setStatus("profileStatus", navigator.onLine ? translate("Saving your profile...") : translate("Saving profile changes on this device..."));
                          _context32.p = 8;
                          if (!avatarFile) {
                            _context32.n = 9;
                            break;
                          }
                          _context32.n = 9;
                          return validateMediaFile(avatarFile);
                        case 9:
                          if (navigator.onLine) {
                            _context32.n = 11;
                            break;
                          }
                          _context32.n = 10;
                          return savePendingProfile(currentUser.id, profileUpdate, avatarFile);
                        case 10:
                          currentProfile = _objectSpread(_objectSpread({}, currentProfile), profileUpdate);
                          updateStatusAudienceNote();
                          if (avatarFile) {
                            if (pendingAvatarPreviewUrl) URL.revokeObjectURL(pendingAvatarPreviewUrl);
                            pendingAvatarPreviewUrl = URL.createObjectURL(avatarFile);
                            $("profileAvatarPreview").src = pendingAvatarPreviewUrl;
                            $("profileAvatarPreview").hidden = false;
                            currentProfile.avatar_url = pendingAvatarPreviewUrl;
                          }
                          renderProfileDetails();
                          $("profileStatus").textContent = registrationNumber && registrationNumber !== myRegistrationNumber ? translate("Profile changes saved on this device. Your registration number needs a connection, so save it again once you are online.") : translate("Profile changes saved on this device. They will sync automatically when you reconnect.");
                          $("profileStatus").className = "status success";
                          return _context32.a(2);
                        case 11:
                          if (!avatarFile) {
                            _context32.n = 13;
                            break;
                          }
                          _context32.n = 12;
                          return uploadMedia(avatarFile, (sent, total) => {
                            setStatus("profileStatus", `${translate("Uploading your profile picture")}: ${Math.round(sent / total * 100)}%`);
                          }, "avatars", "profileStatus");
                        case 12:
                          _t33 = _context32.v;
                          _context32.n = 14;
                          break;
                        case 13:
                          _t33 = currentProfile.avatar_url;
                        case 14:
                          avatarURL = _t33;
                          payload = _objectSpread(_objectSpread({}, profileUpdate), {}, {
                            avatar_url: avatarURL
                          });
                          roleColumnsMissing = false;
                          followerVisibilityColumnMissing = false;
                          _context32.n = 15;
                          return _supabase.from("profiles").update(payload).eq("id", currentUser.id).select().single();
                        case 15:
                          result = _context32.v;
                          if (!(result.error && isMissingSchemaObject(result.error) && String(result.error.message || "").toLowerCase().includes("allow_follower_statuses"))) {
                            _context32.n = 17;
                            break;
                          }
                          delete payload.allow_follower_statuses;
                          followerVisibilityColumnMissing = true;
                          _context32.n = 16;
                          return _supabase.from("profiles").update(payload).eq("id", currentUser.id).select().single();
                        case 16:
                          result = _context32.v;
                        case 17:
                          if (!(result.error && isMissingRoleColumns(result.error))) {
                            _context32.n = 20;
                            break;
                          }
                          roleColumnsMissing = true;
                          delete payload.university;
                          delete payload.requested_role;
                          delete payload.study_mode;
                          delete payload.company;
                          delete payload.company_role;
                          _context32.n = 18;
                          return _supabase.from("profiles").update(payload).eq("id", currentUser.id).select().single();
                        case 18:
                          result = _context32.v;
                          if (!(result.error && !followerVisibilityColumnMissing && isMissingSchemaObject(result.error) && String(result.error.message || "").toLowerCase().includes("allow_follower_statuses"))) {
                            _context32.n = 20;
                            break;
                          }
                          delete payload.allow_follower_statuses;
                          followerVisibilityColumnMissing = true;
                          _context32.n = 19;
                          return _supabase.from("profiles").update(payload).eq("id", currentUser.id).select().single();
                        case 19:
                          result = _context32.v;
                        case 20:
                          if (!result.error) {
                            _context32.n = 21;
                            break;
                          }
                          throw result.error;
                        case 21:
                          if (!(roleColumnsMissing && claimedCompany)) {
                            _context32.n = 22;
                            break;
                          }
                          _context32.n = 22;
                          return _supabase.auth.updateUser({
                            data: {
                              company: claimedCompany,
                              company_role: claimedCompanyRole
                            }
                          });
                        case 22:
                          _result = result, data = _result.data;
                          _context32.n = 23;
                          return clearPendingProfile(currentUser.id);
                        case 23:
                          $("profileAvatarFile").value = "";
                          currentProfile = data;
                          updateStatusAudienceNote();
                          clearCampusRoster();
                          clearCompanyRoster();
                          _context32.n = 24;
                          return loadProfile();
                        case 24:
                          void ensureStaffAccess();
                          if (!followerVisibilityColumnMissing) {
                            _context32.n = 25;
                            break;
                          }
                          setStatus("profileStatus", translate("Profile saved, but follower status visibility needs a database update before it can be changed."), "warning");
                          _context32.n = 30;
                          break;
                        case 25:
                          if (!roleColumnsMissing) {
                            _context32.n = 27;
                            break;
                          }
                          setStatus("profileStatus", translate("Saved: your picture, name and study details. NOT saved: university, lecturer request, study mode and company, because this database does not have those columns yet."), "warning");
                          _context32.n = 26;
                          return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29() {
                            var _yield$module$import$3, showSetupCard;
                            return _regenerator().w(function (_context31) {
                              while (1) switch (_context31.n) {
                                case 0:
                                  _context31.n = 1;
                                  return module.import('./offline-banner-legacy-BUvCFmJK.js').then(n => n.o);
                                case 1:
                                  _yield$module$import$3 = _context31.v;
                                  showSetupCard = _yield$module$import$3.showSetupCard;
                                  return _context31.a(2, {
                                    showSetupCard
                                  });
                              }
                            }, _callee29);
                          })), false              ? __VITE_PRELOAD__ : void 0);
                        case 26:
                          _yield$__vitePreload3 = _context32.v;
                          _showSetupCard2 = _yield$__vitePreload3.showSetupCard;
                          _showSetupCard2({
                            target: $("profileStatus"),
                            reason: "Some profile fields need the profile columns from the complete database/RUN_ALL.sql setup. Apply it once in Supabase, then save your profile again."
                          });
                          _context32.n = 30;
                          break;
                        case 27:
                          if (!(registrationNumber && registrationNumber !== myRegistrationNumber)) {
                            _context32.n = 29;
                            break;
                          }
                          _context32.n = 28;
                          return saveRegistrationNumber(registrationNumber);
                        case 28:
                          saved = _context32.v;
                          setStatus("profileStatus", saved.message, saved.ok ? "success" : "error");
                          _context32.n = 30;
                          break;
                        case 29:
                          setStatus("profileStatus", usernameNotChanged ? translate("Your profile is saved. Changing your username needs the find-people migration in Supabase first.") : translate("Your profile has been updated."), "success");
                        case 30:
                          _context32.n = 36;
                          break;
                        case 31:
                          _context32.p = 31;
                          _t34 = _context32.v;
                          if (!(_t34 instanceof TypeError || !navigator.onLine)) {
                            _context32.n = 35;
                            break;
                          }
                          _context32.p = 32;
                          _context32.n = 33;
                          return savePendingProfile(currentUser.id, profileUpdate, avatarFile);
                        case 33:
                          if (avatarFile) {
                            if (pendingAvatarPreviewUrl) URL.revokeObjectURL(pendingAvatarPreviewUrl);
                            pendingAvatarPreviewUrl = URL.createObjectURL(avatarFile);
                            $("profileAvatarPreview").src = pendingAvatarPreviewUrl;
                            $("profileAvatarPreview").hidden = false;
                            currentProfile.avatar_url = pendingAvatarPreviewUrl;
                          }
                          currentProfile = _objectSpread(_objectSpread({}, currentProfile), profileUpdate);
                          updateStatusAudienceNote();
                          renderProfileDetails();
                          $("profileStatus").textContent = "Connection lost. Your profile changes are saved on this device and will sync automatically when you reconnect.";
                          $("profileStatus").className = "status success";
                          return _context32.a(2);
                        case 34:
                          _context32.p = 34;
                          _t35 = _context32.v;
                          console.error("Could not save profile changes for offline sync:", _t35);
                          setStatus("profileStatus", "Could not save profile changes offline: " + _t35.message, "error");
                          return _context32.a(2);
                        case 35:
                          message = String((_t34 === null || _t34 === void 0 ? void 0 : _t34.message) || "Unknown error");
                          if (avatarFile && /bucket not found|bucket.*does not exist/i.test(message)) {
                            setStatus("profileStatus", "Photo storage is not set up. Apply the avatar bucket and policy section from database/RUN_ALL.sql in Supabase, then try again.", "error");
                          } else if (avatarFile && /row-level security|not allowed|permission denied|403/i.test(message)) {
                            setStatus("profileStatus", "Supabase blocked this photo upload. Check the authenticated avatar upload policy in database/RUN_ALL.sql and make sure you are signed in.", "error");
                          } else {
                            setStatus("profileStatus", "Could not update your profile: " + message, "error");
                          }
                        case 36:
                          _context32.p = 36;
                          $("saveProfileButton").disabled = false;
                          return _context32.f(36);
                        case 37:
                          return _context32.a(2);
                      }
                    }, _callee30, null, [[32, 34], [8, 31, 36, 37]]);
                  }));
                  return function (_x79) {
                    return _ref31.apply(this, arguments);
                  };
                }());
                $("sendSignInEmailChange").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31() {
                  var email, button, _yield$_supabase$auth14, error, _t36;
                  return _regenerator().w(function (_context33) {
                    while (1) switch (_context33.p = _context33.n) {
                      case 0:
                        if (!(!currentUser || !navigator.onLine)) {
                          _context33.n = 1;
                          break;
                        }
                        setStatus("signInMethodStatus", "Connect to the internet and sign in before linking an email.", "error");
                        return _context33.a(2);
                      case 1:
                        email = $("signInEmailInput").value.trim().toLowerCase();
                        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                          _context33.n = 2;
                          break;
                        }
                        setStatus("signInMethodStatus", "Enter a valid email address you can access.", "error");
                        $("signInEmailInput").focus();
                        return _context33.a(2);
                      case 2:
                        if (!(email === String(currentUser.email || "").toLowerCase())) {
                          _context33.n = 3;
                          break;
                        }
                        setStatus("signInMethodStatus", "That email is already linked to this account.", "error");
                        return _context33.a(2);
                      case 3:
                        button = $("sendSignInEmailChange");
                        button.disabled = true;
                        setStatus("signInMethodStatus", "Sending an email verification link...");
                        _context33.p = 4;
                        _context33.n = 5;
                        return _supabase.auth.updateUser({
                          email
                        }, {
                          emailRedirectTo: getAuthRedirectUrl()
                        });
                      case 5:
                        _yield$_supabase$auth14 = _context33.v;
                        error = _yield$_supabase$auth14.error;
                        if (!error) {
                          _context33.n = 6;
                          break;
                        }
                        throw error;
                      case 6:
                        $("signInEmailInput").value = "";
                        setStatus("signInMethodStatus", "Check that email and follow its verification link. It will then sign in to this same Campus Connect account.", "success");
                        _context33.n = 8;
                        break;
                      case 7:
                        _context33.p = 7;
                        _t36 = _context33.v;
                        console.error("Could not link a sign-in email:", _t36);
                        setStatus("signInMethodStatus", explainAuthError(_t36, "link email sign-in"), "error");
                      case 8:
                        _context33.p = 8;
                        button.disabled = false;
                        return _context33.f(8);
                      case 9:
                        return _context33.a(2);
                    }
                  }, _callee31, null, [[4, 7, 8, 9]]);
                })));
                $("changeSignInPhoneButton").addEventListener("click", () => {
                  pendingSignInPhone = null;
                  $("signInPhoneCountryCode").value = "+254";
                  $("signInPhoneNumber").value = "";
                  $("signInPhoneCode").value = "";
                  $("signInPhoneCodeFields").hidden = true;
                  $("signInPhoneCountryCode").disabled = false;
                  $("signInPhoneNumber").disabled = false;
                  $("sendSignInPhoneCode").textContent = "Send SMS verification code";
                  $("addSignInPhoneFields").hidden = false;
                  $("changeSignInPhoneButton").hidden = true;
                  setStatus("signInMethodStatus", "Enter the new number. Your current sign-in number will stay active until the new one is verified.");
                  $("signInPhoneNumber").focus();
                });
                $("cancelSignInPhoneChange").addEventListener("click", () => {
                  pendingSignInPhone = null;
                  $("signInPhoneCodeFields").hidden = true;
                  $("signInPhoneCountryCode").disabled = false;
                  $("signInPhoneNumber").disabled = false;
                  $("signInPhoneNumber").value = "";
                  $("signInPhoneCode").value = "";
                  $("sendSignInPhoneCode").textContent = "Send SMS verification code";
                  var hasPhone = Boolean(String((currentUser === null || currentUser === void 0 ? void 0 : currentUser.phone) || "").trim());
                  $("addSignInPhoneFields").hidden = hasPhone;
                  $("changeSignInPhoneButton").hidden = !hasPhone;
                  setStatus("signInMethodStatus", "Phone number change cancelled.");
                });
                $("sendSignInPhoneCode").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32() {
                  var phone, button, _yield$_supabase$auth15, error, _yield$_supabase$auth16, _error7, _t37;
                  return _regenerator().w(function (_context34) {
                    while (1) switch (_context34.p = _context34.n) {
                      case 0:
                        if (!(!currentUser || !navigator.onLine)) {
                          _context34.n = 1;
                          break;
                        }
                        setStatus("signInMethodStatus", "Connect to the internet and sign in before linking a phone.", "error");
                        return _context34.a(2);
                      case 1:
                        phone = pendingSignInPhone || formatPhoneNumber($("signInPhoneCountryCode"), $("signInPhoneNumber"));
                        if (phone) {
                          _context34.n = 2;
                          break;
                        }
                        setStatus("signInMethodStatus", "Enter a valid country code and phone number.", "error");
                        $("signInPhoneNumber").focus();
                        return _context34.a(2);
                      case 2:
                        if (!(phone === String(currentUser.phone || ""))) {
                          _context34.n = 3;
                          break;
                        }
                        setStatus("signInMethodStatus", "That phone is already linked to this account.", "error");
                        return _context34.a(2);
                      case 3:
                        button = $("sendSignInPhoneCode");
                        button.disabled = true;
                        setStatus("signInMethodStatus", pendingSignInPhone ? "Resending the SMS verification code..." : "Sending the SMS verification code...");
                        _context34.p = 4;
                        if (!pendingSignInPhone) {
                          _context34.n = 7;
                          break;
                        }
                        _context34.n = 5;
                        return _supabase.auth.resend({
                          type: "phone_change",
                          phone: pendingSignInPhone
                        });
                      case 5:
                        _yield$_supabase$auth15 = _context34.v;
                        error = _yield$_supabase$auth15.error;
                        if (!error) {
                          _context34.n = 6;
                          break;
                        }
                        throw error;
                      case 6:
                        _context34.n = 10;
                        break;
                      case 7:
                        _context34.n = 8;
                        return _supabase.auth.updateUser({
                          phone
                        });
                      case 8:
                        _yield$_supabase$auth16 = _context34.v;
                        _error7 = _yield$_supabase$auth16.error;
                        if (!_error7) {
                          _context34.n = 9;
                          break;
                        }
                        throw _error7;
                      case 9:
                        pendingSignInPhone = phone;
                        $("signInPhoneCodeFields").hidden = false;
                        $("signInPhoneCountryCode").disabled = true;
                        $("signInPhoneNumber").disabled = true;
                        button.textContent = "Resend SMS code";
                      case 10:
                        setStatus("signInMethodStatus", "Enter the six-digit code sent to your phone. After verification, this number and your email will open the same account.", "success");
                        $("signInPhoneCode").focus();
                        _context34.n = 12;
                        break;
                      case 11:
                        _context34.p = 11;
                        _t37 = _context34.v;
                        console.error("Could not start phone sign-in verification:", _t37);
                        setStatus("signInMethodStatus", explainAuthError(_t37, "verify phone"), "error");
                      case 12:
                        _context34.p = 12;
                        button.disabled = false;
                        return _context34.f(12);
                      case 13:
                        return _context34.a(2);
                    }
                  }, _callee32, null, [[4, 11, 12, 13]]);
                })));
                $("changeAccountPasswordButton").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33() {
                  var currentPassword, newPassword, confirmPassword, identifier, button, _authData$user, credentials, _yield$_supabase$auth17, authData, authError2, _yield$_supabase$auth18, error, _t38;
                  return _regenerator().w(function (_context35) {
                    while (1) switch (_context35.p = _context35.n) {
                      case 0:
                        if (!(!currentUser || !navigator.onLine)) {
                          _context35.n = 1;
                          break;
                        }
                        setStatus("changeAccountPasswordStatus", "Connect to the internet and sign in before changing your password.", "error");
                        return _context35.a(2);
                      case 1:
                        currentPassword = $("currentAccountPassword").value;
                        newPassword = $("newAccountPassword").value;
                        confirmPassword = $("confirmAccountPassword").value;
                        if (currentPassword) {
                          _context35.n = 2;
                          break;
                        }
                        setStatus("changeAccountPasswordStatus", "Enter your current password to confirm this change.", "error");
                        $("currentAccountPassword").focus();
                        return _context35.a(2);
                      case 2:
                        if (!(newPassword.length < 8)) {
                          _context35.n = 3;
                          break;
                        }
                        setStatus("changeAccountPasswordStatus", "Choose a new password with at least 8 characters.", "error");
                        $("newAccountPassword").focus();
                        return _context35.a(2);
                      case 3:
                        if (!(newPassword !== confirmPassword)) {
                          _context35.n = 4;
                          break;
                        }
                        setStatus("changeAccountPasswordStatus", "The new passwords do not match.", "error");
                        $("confirmAccountPassword").focus();
                        return _context35.a(2);
                      case 4:
                        if (!(newPassword === currentPassword)) {
                          _context35.n = 5;
                          break;
                        }
                        setStatus("changeAccountPasswordStatus", "Choose a password different from your current password.", "error");
                        $("newAccountPassword").focus();
                        return _context35.a(2);
                      case 5:
                        identifier = String(currentUser.email || currentUser.phone || "").trim();
                        if (identifier) {
                          _context35.n = 6;
                          break;
                        }
                        setStatus("changeAccountPasswordStatus", "Add and verify an email or phone sign-in before changing your password.", "error");
                        return _context35.a(2);
                      case 6:
                        button = $("changeAccountPasswordButton");
                        button.disabled = true;
                        setStatus("changeAccountPasswordStatus", "Confirming your current password...");
                        _context35.p = 7;
                        credentials = currentUser.email ? {
                          email: currentUser.email,
                          password: currentPassword
                        } : {
                          phone: currentUser.phone,
                          password: currentPassword
                        };
                        _context35.n = 8;
                        return _supabase.auth.signInWithPassword(credentials);
                      case 8:
                        _yield$_supabase$auth17 = _context35.v;
                        authData = _yield$_supabase$auth17.data;
                        authError2 = _yield$_supabase$auth17.error;
                        if (!authError2) {
                          _context35.n = 9;
                          break;
                        }
                        throw new Error("Your current password could not be confirmed. Nothing was changed.");
                      case 9:
                        if (!(((_authData$user = authData.user) === null || _authData$user === void 0 ? void 0 : _authData$user.id) !== currentUser.id)) {
                          _context35.n = 11;
                          break;
                        }
                        _context35.n = 10;
                        return _supabase.auth.signOut();
                      case 10:
                        throw new Error("The sign-in details did not match the account currently open. Sign in again, then retry.");
                      case 11:
                        _context35.n = 12;
                        return _supabase.auth.updateUser({
                          password: newPassword
                        });
                      case 12:
                        _yield$_supabase$auth18 = _context35.v;
                        error = _yield$_supabase$auth18.error;
                        if (!error) {
                          _context35.n = 13;
                          break;
                        }
                        throw error;
                      case 13:
                        $("currentAccountPassword").value = "";
                        $("newAccountPassword").value = "";
                        $("confirmAccountPassword").value = "";
                        setStatus("changeAccountPasswordStatus", "Password updated. Your email and linked phone now use the new password.", "success");
                        _context35.n = 15;
                        break;
                      case 14:
                        _context35.p = 14;
                        _t38 = _context35.v;
                        setStatus("changeAccountPasswordStatus", (_t38 === null || _t38 === void 0 ? void 0 : _t38.message) || explainAuthError(_t38, "update your password"), "error");
                      case 15:
                        _context35.p = 15;
                        button.disabled = false;
                        return _context35.f(15);
                      case 16:
                        return _context35.a(2);
                    }
                  }, _callee33, null, [[7, 14, 15, 16]]);
                })));
                $("deleteAccountButton").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34() {
                  var password, confirmation, button, _yield$_supabase$func2, error, _t39;
                  return _regenerator().w(function (_context36) {
                    while (1) switch (_context36.p = _context36.n) {
                      case 0:
                        if (!(!currentUser || !navigator.onLine)) {
                          _context36.n = 1;
                          break;
                        }
                        setStatus("deleteAccountStatus", "Connect to the internet and sign in before deleting your account.", "error");
                        return _context36.a(2);
                      case 1:
                        password = $("deleteAccountPassword").value;
                        confirmation = $("deleteAccountConfirmation").value.trim();
                        if (password) {
                          _context36.n = 2;
                          break;
                        }
                        setStatus("deleteAccountStatus", "Enter your current password to confirm deletion.", "error");
                        $("deleteAccountPassword").focus();
                        return _context36.a(2);
                      case 2:
                        if (!(confirmation !== "DELETE")) {
                          _context36.n = 3;
                          break;
                        }
                        setStatus("deleteAccountStatus", "Type DELETE exactly as shown to confirm.", "error");
                        $("deleteAccountConfirmation").focus();
                        return _context36.a(2);
                      case 3:
                        if (window.confirm("Permanently delete your Campus Connect account and account media? This cannot be undone.")) {
                          _context36.n = 4;
                          break;
                        }
                        return _context36.a(2);
                      case 4:
                        button = $("deleteAccountButton");
                        button.disabled = true;
                        setStatus("deleteAccountStatus", "Deleting your account and account media...");
                        _context36.p = 5;
                        _context36.n = 6;
                        return _supabase.functions.invoke("delete-account", {
                          body: {
                            confirm: confirmation,
                            password
                          }
                        });
                      case 6:
                        _yield$_supabase$func2 = _context36.v;
                        error = _yield$_supabase$func2.error;
                        if (!error) {
                          _context36.n = 7;
                          break;
                        }
                        throw error;
                      case 7:
                        _context36.n = 8;
                        return _supabase.auth.signOut({
                          scope: "local"
                        });
                      case 8:
                        window.location.replace("/");
                        _context36.n = 10;
                        break;
                      case 9:
                        _context36.p = 9;
                        _t39 = _context36.v;
                        console.error("Could not delete account:", _t39);
                        setStatus("deleteAccountStatus", (_t39 === null || _t39 === void 0 ? void 0 : _t39.message) || "Account deletion could not be completed. Contact support before trying again.", "error");
                      case 10:
                        _context36.p = 10;
                        button.disabled = false;
                        return _context36.f(10);
                      case 11:
                        return _context36.a(2);
                    }
                  }, _callee34, null, [[5, 9, 10, 11]]);
                })));
                $("confirmSignInPhoneCode").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35() {
                  var token, button, _data$user$user_metad, _yield$_supabase$auth19, data, error, _t40;
                  return _regenerator().w(function (_context37) {
                    while (1) switch (_context37.p = _context37.n) {
                      case 0:
                        if (pendingSignInPhone) {
                          _context37.n = 1;
                          break;
                        }
                        return _context37.a(2);
                      case 1:
                        token = $("signInPhoneCode").value.trim();
                        if (/^\d{6}$/.test(token)) {
                          _context37.n = 2;
                          break;
                        }
                        setStatus("signInMethodStatus", "Enter the six-digit SMS verification code.", "error");
                        $("signInPhoneCode").focus();
                        return _context37.a(2);
                      case 2:
                        button = $("confirmSignInPhoneCode");
                        button.disabled = true;
                        setStatus("signInMethodStatus", "Verifying your phone number...");
                        _context37.p = 3;
                        _context37.n = 4;
                        return _supabase.auth.verifyOtp({
                          phone: pendingSignInPhone,
                          token,
                          type: "phone_change"
                        });
                      case 4:
                        _yield$_supabase$auth19 = _context37.v;
                        data = _yield$_supabase$auth19.data;
                        error = _yield$_supabase$auth19.error;
                        if (!error) {
                          _context37.n = 5;
                          break;
                        }
                        throw error;
                      case 5:
                        if (data.user) {
                          _context37.n = 6;
                          break;
                        }
                        throw new Error("Phone verification finished without an account. Please sign in and try again.");
                      case 6:
                        currentUser = data.user;
                        pendingSignInPhone = null;
                        $("signInPhoneCodeFields").hidden = true;
                        $("signInPhoneCountryCode").disabled = false;
                        $("signInPhoneNumber").disabled = false;
                        $("signInPhoneNumber").value = "";
                        $("signInPhoneCode").value = "";
                        $("sendSignInPhoneCode").textContent = "Send SMS verification code";
                        _context37.n = 7;
                        return keepPhoneOnProfile(data.user.id, data.user.phone || ((_data$user$user_metad = data.user.user_metadata) === null || _data$user$user_metad === void 0 ? void 0 : _data$user$user_metad.phone) || "");
                      case 7:
                        _context37.n = 8;
                        return loadProfile();
                      case 8:
                        setStatus("signInMethodStatus", "Phone number updated and verified. Use the new number or your email with the same password to sign in to this account.", "success");
                        _context37.n = 10;
                        break;
                      case 9:
                        _context37.p = 9;
                        _t40 = _context37.v;
                        console.error("Could not verify the sign-in phone:", _t40);
                        setStatus("signInMethodStatus", explainAuthError(_t40, "verify phone"), "error");
                      case 10:
                        _context37.p = 10;
                        button.disabled = false;
                        return _context37.f(10);
                      case 11:
                        return _context37.a(2);
                    }
                  }, _callee35, null, [[3, 9, 10, 11]]);
                })));
                $("profileAvatarFile").addEventListener("change", () => {
                  var file = $("profileAvatarFile").files[0];
                  var preview = $("profileAvatarPreview");
                  if (!file) {
                    if (preview.src.startsWith("blob:")) URL.revokeObjectURL(preview.src);
                    if (currentProfile.avatar_url) {
                      preview.src = currentProfile.avatar_url;
                      preview.hidden = false;
                    } else {
                      preview.removeAttribute("src");
                      preview.hidden = true;
                    }
                    return;
                  }
                  if (!file.type.startsWith("image/")) {
                    setStatus("profileStatus", "Choose an image for your profile picture.", "error");
                    $("profileAvatarFile").value = "";
                    return;
                  }
                  if (file.size > 50 * 1024 * 1024) {
                    setStatus("profileStatus", translate("Choose a profile picture smaller than 50 MB."), "error");
                    $("profileAvatarFile").value = "";
                    return;
                  }
                  if (preview.src.startsWith("blob:")) URL.revokeObjectURL(preview.src);
                  preview.src = URL.createObjectURL(file);
                  preview.hidden = false;
                  setStatus("profileStatus", translate("Picture selected. Tap Save profile to upload it."), "success");
                });
                postLikerState = null;
                $("postLikersClose").addEventListener("click", () => $("postLikersDialog").close());
                $("feed").addEventListener("click", handlePostAction);
                $("reelsList").addEventListener("click", handlePostAction);
                $("feed").addEventListener("scroll", event => {
                  var _event$target$closest, _event$target2;
                  var track = (_event$target$closest = (_event$target2 = event.target).closest) === null || _event$target$closest === void 0 ? void 0 : _event$target$closest.call(_event$target2, ".post-media-track");
                  if (!track) return;
                  var carousel = track.closest("[data-media-carousel]");
                  var slides = [...track.querySelectorAll(".post-media-slide")];
                  if (!carousel || !slides.length) return;
                  var index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
                  var count = carousel.querySelector(".post-media-count");
                  if (count) count.textContent = `${index + 1} / ${slides.length}`;
                  carousel.querySelectorAll(".post-media-dots i").forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === index));
                  slides.forEach((slide, slideIndex) => {
                    var _slide$querySelector;
                    if (slideIndex !== index) (_slide$querySelector = slide.querySelector("video")) === null || _slide$querySelector === void 0 || _slide$querySelector.pause();
                  });
                }, true);
                $("postMenuCancel").addEventListener("click", () => $("postMenuDialog").close());
                $("youSavedClose").addEventListener("click", () => hideYouSheets(""));
                $("feed").addEventListener("submit", handlePostComment);
                $("reelsList").addEventListener("submit", handlePostComment);
                authParams = new URLSearchParams(window.location.hash.slice(1));
                queryParams = new URLSearchParams(window.location.search);
                authError = authParams.get("error_description") || authParams.get("error") || queryParams.get("error_description") || queryParams.get("error");
                if (authError) {
                  setStatus("loginStatus", authError, "error");
                  window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
                }
                _supabase.auth.onAuthStateChange((event, session) => {
                  if (event === "SIGNED_IN" && session !== null && session !== void 0 && session.user && readPasswordRecovery()) openRecoveryDialog();
                });
                wantsRecovery = authParams.get("type") === "recovery" || queryParams.get("type") === "recovery" || readPasswordRecovery();
                savedBoot = readOfflineUser();
                if (!(savedBoot && !wantsRecovery)) {
                  _context105.n = 11;
                  break;
                }
                _context105.n = 9;
                return startApp(savedBoot, {
                  offline: !navigator.onLine
                });
              case 9:
                loadsOk = _context105.v;
                _context105.n = 10;
                return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36() {
                  var _yield$module$import$4, watchNotificationChatTap;
                  return _regenerator().w(function (_context38) {
                    while (1) switch (_context38.n) {
                      case 0:
                        _context38.n = 1;
                        return module.import('./chat-organize-legacy-BeIhyliL.js').then(n => n.aK);
                      case 1:
                        _yield$module$import$4 = _context38.v;
                        watchNotificationChatTap = _yield$module$import$4.watchNotificationChatTap;
                        return _context38.a(2, {
                          watchNotificationChatTap
                        });
                    }
                  }, _callee36);
                })), false              ? __VITE_PRELOAD__ : void 0);
              case 10:
                _yield$__vitePreload4 = _context105.v;
                watchNotificationChatTap = _yield$__vitePreload4.watchNotificationChatTap;
                void watchNotificationChatTap(peerId => {
                  window.location.href = `/messages.html?chat=${peerId}`;
                });
                void resolveBootUser(_supabase).then(boot => {
                  if (boot.user && boot.user.id !== savedBoot.id) {
                    forgetSignedInDevice(savedBoot.id);
                    window.location.reload();
                    return;
                  }
                  if (boot.user) {
                    currentUser = boot.user;
                    if (!boot.offline && (!loadsOk || offlineMode)) {
                      reconnectAfterOffline();
                    } else {
                      offlineMode = boot.offline;
                      setOfflineBanner(boot.offline);
                    }
                    return;
                  }
                  if (boot.offline) {
                    offlineMode = true;
                    setOfflineBanner(true);
                    return;
                  }
                  forgetSignedInDevice(savedBoot.id);
                  window.location.reload();
                });
                _context105.n = 17;
                break;
              case 11:
                _context105.n = 12;
                return resolveBootUser(_supabase);
              case 12:
                boot = _context105.v;
                if (!(boot.error && !boot.user)) {
                  _context105.n = 13;
                  break;
                }
                setStatus("loginStatus", explainAuthError(boot.error, "restore your session"), "error");
                _context105.n = 17;
                break;
              case 13:
                if (!boot.user) {
                  _context105.n = 17;
                  break;
                }
                if (!(!boot.offline && wantsRecovery)) {
                  _context105.n = 14;
                  break;
                }
                openRecoveryDialog();
                _context105.n = 17;
                break;
              case 14:
                _context105.n = 15;
                return startApp(boot.user, {
                  offline: boot.offline
                });
              case 15:
                _context105.n = 16;
                return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37() {
                  var _yield$module$import$5, watchNotificationChatTap;
                  return _regenerator().w(function (_context39) {
                    while (1) switch (_context39.n) {
                      case 0:
                        _context39.n = 1;
                        return module.import('./chat-organize-legacy-BeIhyliL.js').then(n => n.aK);
                      case 1:
                        _yield$module$import$5 = _context39.v;
                        watchNotificationChatTap = _yield$module$import$5.watchNotificationChatTap;
                        return _context39.a(2, {
                          watchNotificationChatTap
                        });
                    }
                  }, _callee37);
                })), false              ? __VITE_PRELOAD__ : void 0);
              case 16:
                _yield$__vitePreload5 = _context105.v;
                _watchNotificationChatTap = _yield$__vitePreload5.watchNotificationChatTap;
                void _watchNotificationChatTap(peerId => {
                  window.location.href = `/messages.html?chat=${peerId}`;
                });
              case 17:
                _context105.n = 19;
                break;
              case 18:
                _context105.p = 18;
                _t101 = _context105.v;
                console.error("Campus Connect could not start:", _t101);
                status = document.getElementById("loginStatus");
                status.textContent = _t101.message || "Campus Connect could not start. Check the app configuration.";
                status.className = "status error";
              case 19:
                return _context105.a(2);
            }
          }, _callee102, null, [[2, 6, 7, 8], [0, 18]]);
        }))();
      }
    };
  });
})();

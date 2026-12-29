;
(function () {
  function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(typeof e + " is not iterable"); }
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
  function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
  function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
  function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
  System.register(['./preload-helper-legacy-BE8yj2ir.js', './offline-banner-legacy-BUvCFmJK.js', './chat-organize-legacy-BeIhyliL.js', './supabase-legacy-BcOfJ_FC.js', './media-legacy-CsLexFXB.js', './media-save-legacy-C1KwEyIa.js', './voice-player-legacy-DARoalP0.js', './profile-identity-legacy-MnIfW25i.js', './staff-verification-legacy-GyqJV2bT.js', './member-view-legacy-BFunu67W.js', './offline-store-legacy-D-XN_81M.js', './index-legacy-CypF8kLE.js', './_commonjsHelpers-legacy-CUUMA0SJ.js'], function (exports, module) {
    'use strict';

    var __vitePreload, translate, showSetupCard, installVitePreloadRecovery, initializeLanguageSelector, initializeAppInstallation, initializeAppSharing, copyLink, initializeTheme, toggleThemeMode, setOfflineBanner, query, limit, where, collection, getDocs, onSnapshot, isFirebaseConfigured, firebaseAuth, firestore, firebaseStorage, firebaseConfigError, getDoc, doc, Timestamp, runTransaction, addDoc, updateDoc, serverTimestamp, callWatchListening, refreshCallWatchListening, callWatchAnswerTarget, callWatchRing, callWatchRingStop, holdCallWatch, setCallWatchActive, announceFirebasePush, announcePush, createIdentityLock, installProfilePhotoViewer, initializeSettingsMenus, mirrorClass, createChatOrganize, setMessageBadge, applyCallWatchFix, buildInviteUrl, shareMyInvite, callWatchRow, readCallWatchState, addGroupMembers, createGroup, isMissingGroupObjects, dismissMessageAlert, getCachedConversationMessages, getCachedCommunityMessages, markGroupRead, confirmContentWarning, initializeAppLock, askNotificationPermission, startCallWatch, registerPush, notifyIncomingMessage, markCallWatchPush, watchNotificationChatTap, callWatchLaunchTarget, canonicalPhone, samePhone, readCallWatchCrash, loadGroupMembers, loadGroups, MAX_GROUP_MEMBERS, cacheConversationMessages, cacheCommunityMessages, clearMessageAlerts, getCachedChatDirectory, cacheChatDirectory, callWatchMissedCalls, readInviteParams, clearInviteParams, playMessageTone, openInPhonePlayer, callWatchClearMissed, renderInviteQr, forgetPush, stopCallWatch, clearUserChatCache, clearUserChatFlags, Capacitor, registerPlugin, App, resolveBootUser, isServiceRestrictedMode, isNetworkError, isServiceRestrictedError, forgetOfflineUser, resolveCampusMediaUrl, saveMediaToGallery, stopVoicePlayback, isImageUrl, isVideoUrl, isVoiceUrl, createVoicePlayer, onMediaFailure, onMediaStall, paintFirstFrame, onAudioOnlyVideo, replaceWithVoicePlayer, isMissingSchemaObject, appendRoleBadge, memberDisplayName, setMemberAvatar, noteMissingRoleColumn, roleColumn, ensureStaffAccess, sendMembersToBulletin, clearUserSnapshots;
    return {
      setters: [module => {
        __vitePreload = module._;
      }, module => {
        translate = module.t;
        showSetupCard = module.f;
        installVitePreloadRecovery = module.i;
        initializeLanguageSelector = module.a;
        initializeAppInstallation = module.b;
        initializeAppSharing = module.g;
        copyLink = module.k;
        initializeTheme = module.c;
        toggleThemeMode = module.d;
        setOfflineBanner = module.s;
      }, module => {
        query = module.E;
        limit = module.F;
        where = module.G;
        collection = module.H;
        getDocs = module.I;
        onSnapshot = module.J;
        isFirebaseConfigured = module.K;
        firebaseAuth = module.L;
        firestore = module.M;
        firebaseStorage = module.N;
        firebaseConfigError = module.O;
        getDoc = module.P;
        doc = module.Q;
        Timestamp = module.T;
        runTransaction = module.R;
        addDoc = module.S;
        updateDoc = module.U;
        serverTimestamp = module.V;
        callWatchListening = module.e;
        refreshCallWatchListening = module.W;
        callWatchAnswerTarget = module.X;
        callWatchRing = module.Y;
        callWatchRingStop = module.Z;
        holdCallWatch = module._;
        setCallWatchActive = module.$;
        announceFirebasePush = module.a0;
        announcePush = module.x;
        createIdentityLock = module.a1;
        installProfilePhotoViewer = module.i;
        initializeSettingsMenus = module.a;
        mirrorClass = module.a2;
        createChatOrganize = module.a3;
        setMessageBadge = module.s;
        applyCallWatchFix = module.a4;
        buildInviteUrl = module.b;
        shareMyInvite = module.u;
        callWatchRow = module.a5;
        readCallWatchState = module.a6;
        addGroupMembers = module.a7;
        createGroup = module.a8;
        isMissingGroupObjects = module.a9;
        dismissMessageAlert = module.aa;
        getCachedConversationMessages = module.ab;
        getCachedCommunityMessages = module.ac;
        markGroupRead = module.ad;
        confirmContentWarning = module.w;
        initializeAppLock = module.A;
        askNotificationPermission = module.ae;
        startCallWatch = module.h;
        registerPush = module.r;
        notifyIncomingMessage = module.af;
        markCallWatchPush = module.m;
        watchNotificationChatTap = module.ag;
        callWatchLaunchTarget = module.B;
        canonicalPhone = module.l;
        samePhone = module.ah;
        readCallWatchCrash = module.ai;
        loadGroupMembers = module.aj;
        loadGroups = module.v;
        MAX_GROUP_MEMBERS = module.ak;
        cacheConversationMessages = module.al;
        cacheCommunityMessages = module.am;
        clearMessageAlerts = module.an;
        getCachedChatDirectory = module.ao;
        cacheChatDirectory = module.ap;
        callWatchMissedCalls = module.aq;
        readInviteParams = module.ar;
        clearInviteParams = module.as;
        playMessageTone = module.p;
        openInPhonePlayer = module.o;
        callWatchClearMissed = module.at;
        renderInviteQr = module.t;
        forgetPush = module.au;
        stopCallWatch = module.av;
        clearUserChatCache = module.k;
        clearUserChatFlags = module.aw;
      }, module => {
        Capacitor = module.C;
        registerPlugin = module.a;
        App = module.A;
        resolveBootUser = module.r;
        isServiceRestrictedMode = module.i;
        isNetworkError = module.d;
        isServiceRestrictedError = module.c;
        forgetOfflineUser = module.f;
      }, module => {
        resolveCampusMediaUrl = module.resolveCampusMediaUrl;
      }, module => {
        saveMediaToGallery = module.saveMediaToGallery;
      }, module => {
        stopVoicePlayback = module.stopVoicePlayback;
        isImageUrl = module.isImageUrl;
        isVideoUrl = module.isVideoUrl;
        isVoiceUrl = module.isVoiceUrl;
        createVoicePlayer = module.createVoicePlayer;
        onMediaFailure = module.onMediaFailure;
        onMediaStall = module.onMediaStall;
        paintFirstFrame = module.paintFirstFrame;
        onAudioOnlyVideo = module.onAudioOnlyVideo;
        replaceWithVoicePlayer = module.replaceWithVoicePlayer;
      }, module => {
        isMissingSchemaObject = module.i;
        appendRoleBadge = module.a;
        memberDisplayName = module.m;
        setMemberAvatar = module.s;
        noteMissingRoleColumn = module.n;
        roleColumn = module.c;
      }, module => {
        ensureStaffAccess = module.e;
      }, module => {
        sendMembersToBulletin = module.s;
      }, module => {
        clearUserSnapshots = module.c;
      }, null, null],
      execute: function execute() {
        var _document$getElementB4;
        // The migration copies legacy objects to legacy-media/<bucket>/<object>.
        // Resolve the old reference locally so migrated screens can use the copy.
        var LEGACY_HOST = "pbljfmmliwhhxjqgmrns.supabase.co";
        var TYPES = {
          jpg: "image/jpeg",
          jpeg: "image/jpeg",
          png: "image/png",
          webp: "image/webp",
          gif: "image/gif",
          avif: "image/avif",
          mp4: "video/mp4",
          mov: "video/quicktime",
          m4v: "video/mp4",
          heic: "image/heic",
          webm: "video/webm",
          mp3: "audio/mpeg",
          m4a: "audio/mp4",
          ogg: "audio/ogg",
          wav: "audio/wav",
          pdf: "application/pdf"
        };
        function legacyMediaStoragePath(value) {
          if (typeof value !== "string") return "";
          // Older Campus Connect uploads stored a bucket-relative reference instead
          // of a URL. The migration copies these objects into this same prefix.
          if (value.startsWith("private-media:")) {
            var object = value.slice("private-media:".length);
            if (!object || object.split("/").some(part => !part || part === "." || part === ".." || part.includes("\\"))) return "";
            return `legacy-media/campus-private-media/${object}`;
          }
          try {
            var url = new URL(value);
            if (url.protocol !== "https:" || url.hostname !== LEGACY_HOST) return "";
            var match = url.pathname.match(/^\/storage\/v1\/object\/(?:public|sign|authenticated)\/([^/]+)\/(.+)$/);
            if (!match) return "";
            var bucket = decodeURIComponent(match[1]);
            var _object = match[2].split("/").map(decodeURIComponent).join("/");
            if (!bucket || !_object || bucket.includes("/") || _object.split("/").some(part => !part || part === "." || part === "..")) return "";
            return `legacy-media/${bucket}/${_object}`;
          } catch (_unused) {
            return "";
          }
        }
        function normalizeFirebaseMedia(item) {
          var _fileName$split$at;
          if (!item || typeof item !== "object" || Array.isArray(item) || item.storagePath) return item;
          var storagePath = legacyMediaStoragePath(item.url);
          if (!storagePath) return item;
          var fileName = storagePath.split("/").at(-1);
          var extension = fileName === null || fileName === void 0 || (_fileName$split$at = fileName.split(".").at(-1)) === null || _fileName$split$at === void 0 ? void 0 : _fileName$split$at.toLowerCase();
          var inferredType = extension === "webm" && /voice-message/i.test(fileName) ? "audio/webm" : TYPES[extension] || "";
          var contentType = item.contentType || inferredType;
          var type = item.type === "video" || contentType.startsWith("video/") ? "video" : item.type === "image" || contentType.startsWith("image/") ? "image" : contentType.startsWith("audio/") ? "audio" : item.type || "";
          return _objectSpread(_objectSpread({}, item), {}, {
            storagePath,
            fileName: item.fileName || fileName,
            contentType,
            type
          });
        }
        function normalizeFirebaseRecordMedia(record) {
          if (!record || !("media" in record)) return record;
          var media = Array.isArray(record.media) ? record.media.map(normalizeFirebaseMedia) : normalizeFirebaseMedia(record.media);
          return _objectSpread(_objectSpread({}, record), {}, {
            media
          });
        }
        function requireFirebase() {
          if (!isFirebaseConfigured || !(firebaseAuth !== null && firebaseAuth !== void 0 && firebaseAuth.currentUser) || !firestore || !firebaseStorage) {
            throw new Error(firebaseConfigError || "Sign in to Campus Connect before using Firebase.");
          }
          return {
            uid: firebaseAuth.currentUser.uid
          };
        }
        function asRecord(snapshot) {
          var record = normalizeFirebaseRecordMedia(_objectSpread({
            id: snapshot.id
          }, snapshot.data()));
          if (record.deletedForEveryone === undefined && record.deleted_for_everyone !== undefined) {
            record.deletedForEveryone = record.deleted_for_everyone === true;
          }
          if (record.deletedBy === undefined && Array.isArray(record.deleted_by)) record.deletedBy = record.deleted_by;
          if (record.editedAt === undefined && record.edited_at != null) record.editedAt = record.edited_at;
          if (record.replyTo === undefined && record.reply_to != null) record.replyTo = record.reply_to;
          if (record.replyPreview === undefined && record.reply_preview != null) record.replyPreview = record.reply_preview;
          return record;
        }
        function randomId() {
          var _globalThis$crypto, _globalThis$crypto$ra;
          return ((_globalThis$crypto = globalThis.crypto) === null || _globalThis$crypto === void 0 || (_globalThis$crypto$ra = _globalThis$crypto.randomUUID) === null || _globalThis$crypto$ra === void 0 ? void 0 : _globalThis$crypto$ra.call(_globalThis$crypto)) || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
        }
        function getFirebaseProfile(_x) {
          return _getFirebaseProfile.apply(this, arguments);
        }
        function _getFirebaseProfile() {
          _getFirebaseProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee42(uid) {
            var current, profileUid, snapshot;
            return _regenerator().w(function (_context42) {
              while (1) switch (_context42.n) {
                case 0:
                  current = requireFirebase();
                  profileUid = String(uid || current.uid);
                  _context42.n = 1;
                  return getDoc(doc(firestore, "users", profileUid));
                case 1:
                  snapshot = _context42.v;
                  return _context42.a(2, snapshot.exists() ? asRecord(snapshot) : null);
              }
            }, _callee42);
          }));
          return _getFirebaseProfile.apply(this, arguments);
        }
        function startFirebaseCall() {
          return _startFirebaseCall.apply(this, arguments);
        }
        function _startFirebaseCall() {
          _startFirebaseCall = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee44({
            callId = randomId(),
            recipientUid,
            callType = "audio"
          } = {}) {
            var _requireFirebase3, callerUid, targetUid, id, expiresAt, callRef;
            return _regenerator().w(function (_context44) {
              while (1) switch (_context44.n) {
                case 0:
                  _requireFirebase3 = requireFirebase(), callerUid = _requireFirebase3.uid;
                  targetUid = String(recipientUid || "");
                  id = String(callId || "");
                  if (!(!id || id.length > 128 || !/^[\w.-]+$/.test(id))) {
                    _context44.n = 1;
                    break;
                  }
                  throw new Error("This call has an invalid ID.");
                case 1:
                  if (!(!targetUid || targetUid === callerUid)) {
                    _context44.n = 2;
                    break;
                  }
                  throw new Error("Choose another member to call.");
                case 2:
                  if (["audio", "video"].includes(callType)) {
                    _context44.n = 3;
                    break;
                  }
                  throw new Error("Choose an audio or video call.");
                case 3:
                  expiresAt = Timestamp.fromMillis(Date.now() + 24 * 60 * 60 * 1000);
                  callRef = doc(firestore, "callSignals", id);
                  _context44.n = 4;
                  return runTransaction(firestore, /*#__PURE__*/function () {
                    var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee43(transaction) {
                      var existing, _data$participantUids, _data$participantUids2, _data$expiresAt, _data$expiresAt$toDat, data;
                      return _regenerator().w(function (_context43) {
                        while (1) switch (_context43.n) {
                          case 0:
                            _context43.n = 1;
                            return transaction.get(callRef);
                          case 1:
                            existing = _context43.v;
                            if (!existing.exists()) {
                              _context43.n = 3;
                              break;
                            }
                            data = existing.data();
                            if (!(!((_data$participantUids = data.participantUids) !== null && _data$participantUids !== void 0 && _data$participantUids.includes(callerUid)) || !((_data$participantUids2 = data.participantUids) !== null && _data$participantUids2 !== void 0 && _data$participantUids2.includes(targetUid)) || ((_data$expiresAt = data.expiresAt) === null || _data$expiresAt === void 0 || (_data$expiresAt$toDat = _data$expiresAt.toDate) === null || _data$expiresAt$toDat === void 0 ? void 0 : _data$expiresAt$toDat.call(_data$expiresAt)) <= new Date())) {
                              _context43.n = 2;
                              break;
                            }
                            throw new Error("This call ID is already in use or has expired.");
                          case 2:
                            return _context43.a(2);
                          case 3:
                            transaction.set(callRef, {
                              callerUid,
                              recipientUid: targetUid,
                              participantUids: [callerUid, targetUid],
                              callType,
                              status: "ringing",
                              createdAt: serverTimestamp(),
                              updatedAt: serverTimestamp(),
                              expiresAt
                            });
                          case 4:
                            return _context43.a(2);
                        }
                      }, _callee43);
                    }));
                    return function (_x87) {
                      return _ref16.apply(this, arguments);
                    };
                  }());
                case 4:
                  return _context44.a(2, id);
              }
            }, _callee44);
          }));
          return _startFirebaseCall.apply(this, arguments);
        }
        function updateFirebaseCallStatus(_x2, _x3) {
          return _updateFirebaseCallStatus.apply(this, arguments);
        }
        function _updateFirebaseCallStatus() {
          _updateFirebaseCallStatus = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee45(callId, status) {
            return _regenerator().w(function (_context45) {
              while (1) switch (_context45.n) {
                case 0:
                  requireFirebase();
                  if (["accepted", "rejected", "busy", "cancelled", "ended"].includes(status)) {
                    _context45.n = 1;
                    break;
                  }
                  throw new Error("This call status is not supported.");
                case 1:
                  _context45.n = 2;
                  return updateDoc(doc(firestore, "callSignals", String(callId)), {
                    status,
                    updatedAt: serverTimestamp()
                  });
                case 2:
                  return _context45.a(2);
              }
            }, _callee45);
          }));
          return _updateFirebaseCallStatus.apply(this, arguments);
        }
        function listFirebaseIncomingCalls() {
          return _listFirebaseIncomingCalls.apply(this, arguments);
        }
        function _listFirebaseIncomingCalls() {
          _listFirebaseIncomingCalls = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee46() {
            var _requireFirebase4, uid, calls, snapshot, now;
            return _regenerator().w(function (_context46) {
              while (1) switch (_context46.n) {
                case 0:
                  _requireFirebase4 = requireFirebase(), uid = _requireFirebase4.uid;
                  calls = query(collection(firestore, "callSignals"), where("participantUids", "array-contains", uid), limit(100));
                  _context46.n = 1;
                  return getDocs(calls);
                case 1:
                  snapshot = _context46.v;
                  now = Date.now();
                  return _context46.a(2, snapshot.docs.map(asRecord).filter(call => {
                    var _call$expiresAt2, _call$expiresAt2$toMi;
                    return call.recipientUid === uid && call.status === "ringing" && (((_call$expiresAt2 = call.expiresAt) === null || _call$expiresAt2 === void 0 || (_call$expiresAt2$toMi = _call$expiresAt2.toMillis) === null || _call$expiresAt2$toMi === void 0 ? void 0 : _call$expiresAt2$toMi.call(_call$expiresAt2)) || 0) > now;
                  }).sort((a, b) => {
                    var _a$expiresAt2, _a$expiresAt2$toMilli, _b$expiresAt2, _b$expiresAt2$toMilli;
                    return (((_a$expiresAt2 = a.expiresAt) === null || _a$expiresAt2 === void 0 || (_a$expiresAt2$toMilli = _a$expiresAt2.toMillis) === null || _a$expiresAt2$toMilli === void 0 ? void 0 : _a$expiresAt2$toMilli.call(_a$expiresAt2)) || 0) - (((_b$expiresAt2 = b.expiresAt) === null || _b$expiresAt2 === void 0 || (_b$expiresAt2$toMilli = _b$expiresAt2.toMillis) === null || _b$expiresAt2$toMilli === void 0 ? void 0 : _b$expiresAt2$toMilli.call(_b$expiresAt2)) || 0);
                  }).slice(0, 10));
              }
            }, _callee46);
          }));
          return _listFirebaseIncomingCalls.apply(this, arguments);
        }
        function sendFirebaseCallSignal() {
          return _sendFirebaseCallSignal.apply(this, arguments);
        }
        function _sendFirebaseCallSignal() {
          _sendFirebaseCallSignal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee47({
            callId,
            recipientUid,
            kind,
            payload = {}
          } = {}) {
            var _call$participantUids, _call$participantUids2;
            var _requireFirebase5, senderUid, allowedKinds, targetUid, callSnapshot, call;
            return _regenerator().w(function (_context47) {
              while (1) switch (_context47.n) {
                case 0:
                  _requireFirebase5 = requireFirebase(), senderUid = _requireFirebase5.uid;
                  allowedKinds = ["offer", "answer", "ice", "end", "reject", "busy"];
                  if (allowedKinds.includes(kind)) {
                    _context47.n = 1;
                    break;
                  }
                  throw new Error("This call signal is not supported.");
                case 1:
                  targetUid = String(recipientUid || "");
                  if (!(!targetUid || targetUid === senderUid || !payload || typeof payload !== "object" || Array.isArray(payload))) {
                    _context47.n = 2;
                    break;
                  }
                  throw new Error("This call signal is invalid.");
                case 2:
                  _context47.n = 3;
                  return getDoc(doc(firestore, "callSignals", String(callId)));
                case 3:
                  callSnapshot = _context47.v;
                  if (callSnapshot.exists()) {
                    _context47.n = 4;
                    break;
                  }
                  throw new Error("This call has ended or expired.");
                case 4:
                  call = callSnapshot.data();
                  if (!(!((_call$participantUids = call.participantUids) !== null && _call$participantUids !== void 0 && _call$participantUids.includes(senderUid)) || !((_call$participantUids2 = call.participantUids) !== null && _call$participantUids2 !== void 0 && _call$participantUids2.includes(targetUid)))) {
                    _context47.n = 5;
                    break;
                  }
                  throw new Error("This call does not include the selected member.");
                case 5:
                  return _context47.a(2, addDoc(collection(firestore, "callSignals", String(callId), "events"), {
                    senderUid,
                    recipientUid: targetUid,
                    kind,
                    payload,
                    createdAt: serverTimestamp(),
                    expiresAt: call.expiresAt
                  }));
              }
            }, _callee47);
          }));
          return _sendFirebaseCallSignal.apply(this, arguments);
        }
        function asLegacyCallSignal(snapshot) {
          var _snapshot$ref$parent$, _signal$createdAt, _signal$createdAt$toD;
          var signal = snapshot.data();
          return {
            id: snapshot.id,
            call_id: ((_snapshot$ref$parent$ = snapshot.ref.parent.parent) === null || _snapshot$ref$parent$ === void 0 ? void 0 : _snapshot$ref$parent$.id) || "",
            sender_id: signal.senderUid,
            recipient_id: signal.recipientUid,
            kind: signal.kind,
            payload: signal.payload || {},
            created_at: ((_signal$createdAt = signal.createdAt) === null || _signal$createdAt === void 0 || (_signal$createdAt$toD = _signal$createdAt.toDate) === null || _signal$createdAt$toD === void 0 ? void 0 : _signal$createdAt$toD.call(_signal$createdAt).toISOString()) || ""
          };
        }
        function subscribeFirebaseIncomingCalls(onChange, onError = console.error) {
          var _requireFirebase = requireFirebase(),
            uid = _requireFirebase.uid;
          var calls = query(collection(firestore, "callSignals"), where("participantUids", "array-contains", uid), limit(100));
          return onSnapshot(calls, snapshot => {
            var now = Date.now();
            var incoming = snapshot.docs.map(asRecord).filter(call => {
              var _call$expiresAt, _call$expiresAt$toMil;
              return call.recipientUid === uid && call.status === "ringing" && (((_call$expiresAt = call.expiresAt) === null || _call$expiresAt === void 0 || (_call$expiresAt$toMil = _call$expiresAt.toMillis) === null || _call$expiresAt$toMil === void 0 ? void 0 : _call$expiresAt$toMil.call(_call$expiresAt)) || 0) > now;
            }).sort((a, b) => {
              var _a$expiresAt, _a$expiresAt$toMillis, _b$expiresAt, _b$expiresAt$toMillis;
              return (((_a$expiresAt = a.expiresAt) === null || _a$expiresAt === void 0 || (_a$expiresAt$toMillis = _a$expiresAt.toMillis) === null || _a$expiresAt$toMillis === void 0 ? void 0 : _a$expiresAt$toMillis.call(_a$expiresAt)) || 0) - (((_b$expiresAt = b.expiresAt) === null || _b$expiresAt === void 0 || (_b$expiresAt$toMillis = _b$expiresAt.toMillis) === null || _b$expiresAt$toMillis === void 0 ? void 0 : _b$expiresAt$toMillis.call(_b$expiresAt)) || 0);
            }).slice(0, 10);
            onChange(incoming, {
              fromCache: snapshot.metadata.fromCache
            });
          }, onError);
        }
        function subscribeFirebaseCallSignals(callId, onChange, onError = console.error, pageSize = 100) {
          var _requireFirebase2 = requireFirebase(),
            uid = _requireFirebase2.uid;
          var events = collection(firestore, "callSignals", String(callId), "events");
          var safePageSize = Math.max(1, Math.min(Number(pageSize) || 100, 200));
          var sent = [];
          var received = [];
          var fromCache = true;
          var firstReady = false;
          var publish = () => {
            var byId = new Map([...sent, ...received].map(signal => [signal.id, signal]));
            onChange([...byId.values()].sort((a, b) => Date.parse(a.created_at || "") - Date.parse(b.created_at || "")), {
              fromCache
            });
          };
          var onSide = key => snapshot => {
            if (key === "senderUid") sent = snapshot.docs.map(asLegacyCallSignal);else received = snapshot.docs.map(asLegacyCallSignal);
            fromCache = snapshot.metadata.fromCache;
            if (key === "recipientUid") firstReady = true;
            if (firstReady) publish();
          };
          var sentListener = onSnapshot(query(events, where("senderUid", "==", uid), limit(safePageSize)), onSide("senderUid"), onError);
          var receivedListener = onSnapshot(query(events, where("recipientUid", "==", uid), limit(safePageSize)), onSide("recipientUid"), onError);
          return () => {
            sentListener();
            receivedListener();
          };
        }

        // A live "typing…" or "recording…" line needs no table: Supabase broadcasts a
        // frame to whoever is on the same channel and nothing is stored. That also
        // means the signal only exists while both phones are open, which is exactly how
        // WhatsApp behaves, so there is nothing to fall back to and no migration to run.
        var HEARTBEAT_MS = 2500;
        var CLEAR_MS = 4000;
        var TYPING_IDLE_MS = 3500;
        var STATES = new Set(["typing", "recording"]);
        function channelName(one, two) {
          return `chat-activity-${[one, two].sort().join("-")}`;
        }
        function createChatActivity({
          supabase,
          user,
          peerId,
          onActivity
        }) {
          // The two sides are separate on purpose: what I am doing is what I publish,
          // and what the other person is doing is what the header shows.
          var mine = "";
          var theirs = "";
          var channel = null;
          var heartbeat = null;
          var idleTimer = null;
          var expireTimer = null;
          var closed = false;
          function emit() {
            onActivity(theirs, mine);
          }
          function publish(state) {
            if (closed || !channel) return;
            void channel.send({
              type: "broadcast",
              event: "chat-activity",
              payload: {
                state
              }
            });
          }
          function setMine(state) {
            if (mine === state || closed) return;
            mine = state;
            window.clearInterval(heartbeat);
            heartbeat = null;
            if (state) {
              publish(state);
              heartbeat = window.setInterval(() => publish(state), HEARTBEAT_MS);
            } else {
              publish("");
            }
            emit();
          }
          function receive(state) {
            window.clearTimeout(expireTimer);
            theirs = STATES.has(state) ? state : "";
            if (theirs) {
              // A phone that goes quiet mid-sentence must not leave the other side
              // staring at a line that never clears.
              expireTimer = window.setTimeout(() => receive(""), CLEAR_MS);
            }
            emit();
          }
          channel = supabase.channel(channelName(user.id, peerId)).on("broadcast", {
            event: "chat-activity"
          }, ({
            payload
          }) => {
            receive(payload === null || payload === void 0 ? void 0 : payload.state);
          }).subscribe(status => {
            if (status !== "SUBSCRIBED") {
              window.clearInterval(heartbeat);
              heartbeat = null;
            }
          });
          return {
            setActivity: setMine,
            // Each keystroke pushes the quiet timer out; typing simply stops when he
            // pauses, sends, or leaves the thread.
            noteTyping() {
              setMine("typing");
              window.clearTimeout(idleTimer);
              idleTimer = window.setTimeout(() => setMine(""), TYPING_IDLE_MS);
            },
            // Leaving a thread: say so out loud, otherwise the other phone keeps the
            // line up until its own expiry. The frame has to go out before the
            // channel is marked closed, or publish() drops it.
            dispose: () => {
              var announceStop = Boolean(mine);
              var live = channel;
              window.clearInterval(heartbeat);
              window.clearTimeout(idleTimer);
              window.clearTimeout(expireTimer);
              closed = true;
              mine = "";
              if (announceStop && live) {
                void live.send({
                  type: "broadcast",
                  event: "chat-activity",
                  payload: {
                    state: ""
                  }
                });
              }
              if (live) void supabase.removeChannel(live);
              channel = null;
            }
          };
        }
        function activityText(state) {
          if (state === "recording") return `🎤 ${translate("recording a voice message")}…`;
          return `${translate("typing")}…`;
        }

        // One grant per device per app session: calls and voice messages share the warm
        // microphone/camera tracks so iOS stops re-prompting on every call.
        //
        // The microphone and the camera are asked for separately. Android's WebView
        // denies a combined { audio, video } request as a whole when either device is
        // blocked, which used to kill voice calls that had a perfectly good microphone.
        // Every request also runs through one queue, because the WebView answers only
        // one permission request at a time and overlaps one of them with a silent "no".
        var DEVICES = ["audio", "video"];
        var DEVICE_NAMES = {
          audio: "microphone",
          video: "camera"
        };
        var warm = {
          audio: null,
          video: null
        };
        var queueTail = Promise.resolve();

        /* The microphone has to be opened on the phone's call audio path, or the far
           end hears himself: whatever the speaker plays walks straight back into the
           mic. Android only moves a recording onto that path when echo cancellation is
           asked for by name, and the canceler works on one channel, so the uplink is
           mono. Every mic in the app - calls and voice messages - uses these. */
        var CALL_AUDIO = {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1
        };
        function audioConstraints() {
          return {
            audio: _objectSpread({}, CALL_AUDIO)
          };
        }
        function micSettings(track) {
          var settings = typeof (track === null || track === void 0 ? void 0 : track.getSettings) === "function" ? track.getSettings() || {} : {};
          return {
            echoCancellation: settings.echoCancellation === true,
            noiseSuppression: settings.noiseSuppression === true,
            autoGainControl: settings.autoGainControl === true,
            channelCount: Number(settings.channelCount) || 0
          };
        }

        /* A track that came back on the media path is asked again while it is live.
           Refusal is not fatal: the microphone still works, it just does not cancel. */
        function tuneAudioTrack(_x4) {
          return _tuneAudioTrack.apply(this, arguments);
        }
        function _tuneAudioTrack() {
          _tuneAudioTrack = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee48(track) {
            var _t31;
            return _regenerator().w(function (_context48) {
              while (1) switch (_context48.p = _context48.n) {
                case 0:
                  if (!(!track || typeof track.applyConstraints !== "function")) {
                    _context48.n = 1;
                    break;
                  }
                  return _context48.a(2, track);
                case 1:
                  if (!micSettings(track).echoCancellation) {
                    _context48.n = 2;
                    break;
                  }
                  return _context48.a(2, track);
                case 2:
                  _context48.p = 2;
                  _context48.n = 3;
                  return track.applyConstraints(CALL_AUDIO);
                case 3:
                  _context48.n = 5;
                  break;
                case 4:
                  _context48.p = 4;
                  _t31 = _context48.v;
                case 5:
                  return _context48.a(2, track);
              }
            }, _callee48, null, [[2, 4]]);
          }));
          return _tuneAudioTrack.apply(this, arguments);
        }
        function liveTracks(stream, kind) {
          return stream.getTracks().filter(track => track.kind === kind && track.readyState === "live");
        }
        function adoptTrack(track) {
          var previous = warm[track.kind];
          warm[track.kind] = track;
          if (previous && previous !== track) previous.stop();
          /* A mic picked up outside this module - a call stream handed back by the
             browser, a recording borrowed from a live call - still has to be on the
             call path, so adoption is where that gets asked. */
          if (track.kind === "audio") void tuneAudioTrack(track);
        }
        function stopWarmStream() {
          var _iterator = _createForOfIteratorHelper(DEVICES),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var _warm$kind;
              var kind = _step.value;
              (_warm$kind = warm[kind]) === null || _warm$kind === void 0 || _warm$kind.stop();
              warm[kind] = null;
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
        }
        function liveTrack(kind) {
          var track = warm[kind];
          if ((track === null || track === void 0 ? void 0 : track.readyState) === "live") return track;
          if (track) warm[kind] = null;
          return null;
        }

        // Returns { mode, stream } built from tracks already granted this session, or
        // null when a fresh permission request is needed.
        function borrowCallStream(mode) {
          var audio = liveTrack("audio");
          if (!audio) return null;
          if (mode !== "video") return {
            mode: "audio",
            stream: new MediaStream([audio])
          };
          var video = liveTrack("video");
          if (!video) return null;
          return {
            mode: "video",
            stream: new MediaStream([audio, video])
          };
        }

        // Audio-only stream for voice messages, borrowed from the warm grant when it
        // exists so recording never triggers a new permission popup.
        function borrowRecordingAudio() {
          var audio = liveTrack("audio");
          return audio ? new MediaStream([audio]) : null;
        }

        /* Recording asks for the microphone through the same queue as a call: two
           requests fired together are answered one at a time by Android's WebView, and
           the other one comes back denied before the student sees any popup. */
        function grantRecordingAudio() {
          return _grantRecordingAudio.apply(this, arguments);
        }
        function _grantRecordingAudio() {
          _grantRecordingAudio = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee49() {
            var borrowed, audio;
            return _regenerator().w(function (_context49) {
              while (1) switch (_context49.n) {
                case 0:
                  borrowed = borrowRecordingAudio();
                  if (!borrowed) {
                    _context49.n = 1;
                    break;
                  }
                  return _context49.a(2, borrowed);
                case 1:
                  _context49.n = 2;
                  return grantDevice("audio");
                case 2:
                  audio = _context49.v;
                  return _context49.a(2, new MediaStream([audio]));
              }
            }, _callee49);
          }));
          return _grantRecordingAudio.apply(this, arguments);
        }
        function requestMedia(constraints) {
          var next = queueTail.then(() => navigator.mediaDevices.getUserMedia(constraints));
          // A rejected request must not wedge the queue for everyone behind it.
          queueTail = next.then(() => {}, () => {});
          return next;
        }
        function tagDevice(error, device) {
          var tagged = error instanceof Error ? error : new Error(String(error));
          try {
            tagged.device = device;
          } catch (_unused2) {
            // Frozen errors from some engines: the name alone still identifies it.
          }
          return tagged;
        }
        function grantDevice(_x5) {
          return _grantDevice.apply(this, arguments);
        }
        function _grantDevice() {
          _grantDevice = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee50(kind) {
            var existing, constraints, stream, track, _iterator41, _step41, extra, _t32, _t33;
            return _regenerator().w(function (_context50) {
              while (1) switch (_context50.p = _context50.n) {
                case 0:
                  existing = liveTrack(kind);
                  if (!existing) {
                    _context50.n = 1;
                    break;
                  }
                  return _context50.a(2, existing);
                case 1:
                  constraints = kind === "audio" ? audioConstraints() : {
                    audio: false,
                    video: true
                  };
                  _context50.p = 2;
                  _context50.n = 3;
                  return requestMedia(constraints);
                case 3:
                  stream = _context50.v;
                  _context50.n = 8;
                  break;
                case 4:
                  _context50.p = 4;
                  _t32 = _context50.v;
                  if (!(kind !== "audio" || (_t32 === null || _t32 === void 0 ? void 0 : _t32.name) !== "OverconstrainedError")) {
                    _context50.n = 5;
                    break;
                  }
                  throw tagDevice(_t32, DEVICE_NAMES[kind]);
                case 5:
                  _context50.p = 5;
                  _context50.n = 6;
                  return requestMedia({
                    audio: true
                  });
                case 6:
                  stream = _context50.v;
                  _context50.n = 8;
                  break;
                case 7:
                  _context50.p = 7;
                  _t33 = _context50.v;
                  throw tagDevice(_t33, DEVICE_NAMES[kind]);
                case 8:
                  track = liveTracks(stream, kind)[0];
                  _iterator41 = _createForOfIteratorHelper(stream.getTracks());
                  try {
                    for (_iterator41.s(); !(_step41 = _iterator41.n()).done;) {
                      extra = _step41.value;
                      if (extra !== track) extra.stop();
                    }
                  } catch (err) {
                    _iterator41.e(err);
                  } finally {
                    _iterator41.f();
                  }
                  if (track) {
                    _context50.n = 9;
                    break;
                  }
                  throw tagDevice(new Error(`No usable ${kind} device.`), DEVICE_NAMES[kind]);
                case 9:
                  if (!(kind === "audio")) {
                    _context50.n = 10;
                    break;
                  }
                  _context50.n = 10;
                  return tuneAudioTrack(track);
                case 10:
                  adoptTrack(track);
                  return _context50.a(2, track);
              }
            }, _callee50, null, [[5, 7], [2, 4]]);
          }));
          return _grantDevice.apply(this, arguments);
        } // The one call path: microphone first, camera only for a video call, and a
        // blocked camera quietly downgrades to audio instead of dropping the call.
        function grantCallStream(_x6) {
          return _grantCallStream.apply(this, arguments);
        }
        function _grantCallStream() {
          _grantCallStream = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee51(mode) {
            var borrowed, audio, video, _t34;
            return _regenerator().w(function (_context51) {
              while (1) switch (_context51.p = _context51.n) {
                case 0:
                  borrowed = borrowCallStream(mode);
                  if (!borrowed) {
                    _context51.n = 1;
                    break;
                  }
                  return _context51.a(2, borrowed);
                case 1:
                  _context51.n = 2;
                  return grantDevice("audio");
                case 2:
                  audio = _context51.v;
                  if (!(mode !== "video")) {
                    _context51.n = 3;
                    break;
                  }
                  return _context51.a(2, {
                    mode: "audio",
                    stream: new MediaStream([audio])
                  });
                case 3:
                  _context51.p = 3;
                  _context51.n = 4;
                  return grantDevice("video");
                case 4:
                  video = _context51.v;
                  return _context51.a(2, {
                    mode: "video",
                    stream: new MediaStream([audio, video])
                  });
                case 5:
                  _context51.p = 5;
                  _t34 = _context51.v;
                  if (!(!isPermissionFailure(_t34) && (_t34 === null || _t34 === void 0 ? void 0 : _t34.name) !== "NotFoundError" && (_t34 === null || _t34 === void 0 ? void 0 : _t34.name) !== "OverconstrainedError")) {
                    _context51.n = 6;
                    break;
                  }
                  throw _t34;
                case 6:
                  return _context51.a(2, {
                    mode: "audio",
                    stream: new MediaStream([audio]),
                    cameraBlocked: _t34
                  });
              }
            }, _callee51, null, [[3, 5]]);
          }));
          return _grantCallStream.apply(this, arguments);
        }
        function isPermissionFailure(error) {
          return (error === null || error === void 0 ? void 0 : error.name) === "NotAllowedError";
        }

        /* Turning a live voice call into a video call needs the camera on its own: the
           microphone is already open, and asking for it a second time is how a call
           gets a permission popup in the middle of a sentence. */
        function grantCameraTrack() {
          return grantDevice("video");
        }
        function acquireWarmStream() {
          return _acquireWarmStream.apply(this, arguments);
        }
        function _acquireWarmStream() {
          _acquireWarmStream = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee52({
            video = true
          } = {}) {
            var _t35;
            return _regenerator().w(function (_context52) {
              while (1) switch (_context52.p = _context52.n) {
                case 0:
                  _context52.n = 1;
                  return grantDevice("audio");
                case 1:
                  if (video) {
                    _context52.n = 2;
                    break;
                  }
                  return _context52.a(2, "audio");
                case 2:
                  _context52.p = 2;
                  _context52.n = 3;
                  return grantDevice("video");
                case 3:
                  return _context52.a(2, "video");
                case 4:
                  _context52.p = 4;
                  _t35 = _context52.v;
                  if (!(isPermissionFailure(_t35) || (_t35 === null || _t35 === void 0 ? void 0 : _t35.name) === "NotFoundError" || (_t35 === null || _t35 === void 0 ? void 0 : _t35.name) === "OverconstrainedError")) {
                    _context52.n = 5;
                    break;
                  }
                  return _context52.a(2, "audio");
                case 5:
                  throw _t35;
                case 6:
                  return _context52.a(2);
              }
            }, _callee52, null, [[2, 4]]);
          }));
          return _acquireWarmStream.apply(this, arguments);
        }
        /* Ask each device for itself and report the answer. Used by the Calls tab
           diagnostics, so a student sees which permission is actually missing instead
           of one vague "blocked" message. A successful probe also warms the track, so
           the next call needs no popup at all. */
        function probeMedia() {
          return _probeMedia.apply(this, arguments);
        }
        function _probeMedia() {
          _probeMedia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee53() {
            var result, _iterator42, _step42, kind, device, track, _t36, _t37;
            return _regenerator().w(function (_context53) {
              while (1) switch (_context53.p = _context53.n) {
                case 0:
                  result = {};
                  _iterator42 = _createForOfIteratorHelper(DEVICES);
                  _context53.p = 1;
                  _iterator42.s();
                case 2:
                  if ((_step42 = _iterator42.n()).done) {
                    _context53.n = 7;
                    break;
                  }
                  kind = _step42.value;
                  device = DEVICE_NAMES[kind];
                  _context53.p = 3;
                  _context53.n = 4;
                  return grantDevice(kind);
                case 4:
                  track = _context53.v;
                  result[device] = {
                    ok: true
                  };
                  /* Echo cancellation is the one call setting a student cannot see, so
                     the diagnostic says whether the phone actually switched on. */
                  if (kind === "audio") {
                    result[device].echoCancellation = micSettings(track).echoCancellation;
                  }
                  _context53.n = 6;
                  break;
                case 5:
                  _context53.p = 5;
                  _t36 = _context53.v;
                  result[device] = {
                    ok: false,
                    name: (_t36 === null || _t36 === void 0 ? void 0 : _t36.name) || "Error"
                  };
                case 6:
                  _context53.n = 2;
                  break;
                case 7:
                  _context53.n = 9;
                  break;
                case 8:
                  _context53.p = 8;
                  _t37 = _context53.v;
                  _iterator42.e(_t37);
                case 9:
                  _context53.p = 9;
                  _iterator42.f();
                  return _context53.f(9);
                case 10:
                  return _context53.a(2, result);
              }
            }, _callee53, null, [[3, 5], [1, 8, 9, 10]]);
          }));
          return _probeMedia.apply(this, arguments);
        }
        function grantedAlready() {
          return _grantedAlready.apply(this, arguments);
        }
        function _grantedAlready() {
          _grantedAlready = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee54() {
            var _navigator$permission;
            var checks, _t38;
            return _regenerator().w(function (_context54) {
              while (1) switch (_context54.p = _context54.n) {
                case 0:
                  if ((_navigator$permission = navigator.permissions) !== null && _navigator$permission !== void 0 && _navigator$permission.query) {
                    _context54.n = 1;
                    break;
                  }
                  return _context54.a(2, false);
                case 1:
                  _context54.p = 1;
                  _context54.n = 2;
                  return Promise.all([navigator.permissions.query({
                    name: "microphone"
                  }), navigator.permissions.query({
                    name: "camera"
                  })]);
                case 2:
                  checks = _context54.v;
                  return _context54.a(2, checks.every(status => status.state === "granted"));
                case 3:
                  _context54.p = 3;
                  _t38 = _context54.v;
                  return _context54.a(2, false);
              }
            }, _callee54, null, [[1, 3]]);
          }));
          return _grantedAlready.apply(this, arguments);
        }
        window.addEventListener("pagehide", () => {
          stopWarmStream();
        });

        /* Browsers and WebView report permission failures with opaque English names,
           so the student gets the steps for the device that actually failed. Inside
           the installed app there is no address bar, so the sentence must point at the
           phone's own settings - and the button next to it opens them, because the
           app re-asks the phone on every call and no restart is needed. */
        function permissionHint(error) {
          var device = (error === null || error === void 0 ? void 0 : error.device) === "camera" ? "Camera" : (error === null || error === void 0 ? void 0 : error.device) === "microphone" ? "Microphone" : "Camera and microphone";
          if ((error === null || error === void 0 ? void 0 : error.name) === "NotAllowedError") {
            var _where = Capacitor.isNativePlatform() ? `Allow ${device} for Campus Connect in your phone's settings, then try again. The app checks it by itself as soon as you come back.` : `Tap the lock icon left of the address bar, set ${device} to Allow, then refresh the page.`;
            return `${device} was blocked by this device. ${_where}`;
          }
          if ((error === null || error === void 0 ? void 0 : error.name) === "NotFoundError" || (error === null || error === void 0 ? void 0 : error.name) === "OverconstrainedError") {
            return `This device has no usable ${device.toLowerCase()}.`;
          }
          if ((error === null || error === void 0 ? void 0 : error.name) === "NotReadableError") {
            return `${device} is busy in another app. Close calls in other apps, then try again.`;
          }
          return (error === null || error === void 0 ? void 0 : error.message) || "Unknown error.";
        }

        /* Only a refusal the phone itself can undo deserves the settings button; a
           missing microphone or a busy one would only send the student hunting. */
        function canOpenPhoneSettings(error) {
          return Capacitor.isNativePlatform() && (error === null || error === void 0 ? void 0 : error.name) === "NotAllowedError";
        }

        /* Android owns the microphone and the camera, and a web page inside the app
           cannot look at that decision, only bump into it. This module is the phone
           side: ask without opening a dialog, open the system dialog at a calm moment
           instead of in the middle of a ringing call, and jump to the exact settings
           screen when a permission has been refused for good. On the website every
           function here does nothing, because a browser has its own rules. */
        var MediaPermissions = registerPlugin("MediaPermissions");
        var isAndroid = Capacitor.getPlatform() === "android";
        function states() {
          return _states.apply(this, arguments);
        }
        function _states() {
          _states = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee55() {
            var _t39;
            return _regenerator().w(function (_context55) {
              while (1) switch (_context55.p = _context55.n) {
                case 0:
                  if (isAndroid) {
                    _context55.n = 1;
                    break;
                  }
                  return _context55.a(2, null);
                case 1:
                  _context55.p = 1;
                  _context55.n = 2;
                  return MediaPermissions.checkPermissions();
                case 2:
                  return _context55.a(2, _context55.v);
                case 3:
                  _context55.p = 3;
                  _t39 = _context55.v;
                  return _context55.a(2, null);
              }
            }, _callee55, null, [[1, 3]]);
          }));
          return _states.apply(this, arguments);
        }
        /* true / false only when the phone actually answered; null means "cannot tell",
           which is the web case and must never be read as a refusal. */
        function deviceAllowed(_x7) {
          return _deviceAllowed.apply(this, arguments);
        }
        function _deviceAllowed() {
          _deviceAllowed = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee56(kind) {
            var status;
            return _regenerator().w(function (_context56) {
              while (1) switch (_context56.n) {
                case 0:
                  _context56.n = 1;
                  return states();
                case 1:
                  status = _context56.v;
                  if (status) {
                    _context56.n = 2;
                    break;
                  }
                  return _context56.a(2, null);
                case 2:
                  return _context56.a(2, status[kind] === "granted");
              }
            }, _callee56);
          }));
          return _deviceAllowed.apply(this, arguments);
        }
        /* The one moment the phone is allowed to interrupt the student with a dialog:
           the setup card after signing in, never a ringing call. */
        function askNativeMedia() {
          return _askNativeMedia.apply(this, arguments);
        }
        function _askNativeMedia() {
          _askNativeMedia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee57({
            video = false
          } = {}) {
            var permissions, _t40;
            return _regenerator().w(function (_context57) {
              while (1) switch (_context57.p = _context57.n) {
                case 0:
                  if (isAndroid) {
                    _context57.n = 1;
                    break;
                  }
                  return _context57.a(2, null);
                case 1:
                  permissions = video ? ["microphone", "camera"] : ["microphone"];
                  _context57.p = 2;
                  _context57.n = 3;
                  return MediaPermissions.requestPermissions({
                    permissions
                  });
                case 3:
                  _context57.n = 5;
                  break;
                case 4:
                  _context57.p = 4;
                  _t40 = _context57.v;
                case 5:
                  return _context57.a(2, states());
              }
            }, _callee57, null, [[2, 4]]);
          }));
          return _askNativeMedia.apply(this, arguments);
        }
        function openMediaSettings() {
          return _openMediaSettings.apply(this, arguments);
        }
        function _openMediaSettings() {
          _openMediaSettings = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee58() {
            var _t41;
            return _regenerator().w(function (_context58) {
              while (1) switch (_context58.p = _context58.n) {
                case 0:
                  if (isAndroid) {
                    _context58.n = 1;
                    break;
                  }
                  return _context58.a(2, false);
                case 1:
                  _context58.p = 1;
                  _context58.n = 2;
                  return MediaPermissions.openSettings();
                case 2:
                  return _context58.a(2, true);
                case 3:
                  _context58.p = 3;
                  _t41 = _context58.v;
                  return _context58.a(2, false);
              }
            }, _callee58, null, [[1, 3]]);
          }));
          return _openMediaSettings.apply(this, arguments);
        }
        /* Coming back from the settings screen is the moment a blocked microphone
           becomes a working one. Watching it here means the app notices by itself
           instead of telling the student to force-stop and restart. */
        function watchDevicePermissions(onChange) {
          if (!isAndroid) return () => {};
          var last = null;
          var stopped = false;
          var look = /*#__PURE__*/function () {
            var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
              var status;
              return _regenerator().w(function (_context) {
                while (1) switch (_context.n) {
                  case 0:
                    _context.n = 1;
                    return states();
                  case 1:
                    status = _context.v;
                    if (!(!status || stopped)) {
                      _context.n = 2;
                      break;
                    }
                    return _context.a(2);
                  case 2:
                    if (last && (last.microphone !== status.microphone || last.camera !== status.camera)) {
                      onChange(status);
                    }
                    last = status;
                  case 3:
                    return _context.a(2);
                }
              }, _callee);
            }));
            return function look() {
              return _ref.apply(this, arguments);
            };
          }();
          void look();
          var handle = null;
          App.addListener("resume", () => void look()).then(listener => {
            if (stopped) listener.remove();else handle = listener;
          }).catch(() => {
            // No resume events: the next call still re-asks on its own.
          });
          return () => {
            stopped = true;
            handle === null || handle === void 0 || handle.remove();
          };
        }

        // Call history lives on the device (localStorage) so Calls works without any
        // new database table. WhatsApp keeps logs server side; ours only shows calls
        // made from this device.

        var MAX_ENTRIES = 100;
        var CALL_LOG_EVENT = "campus-connect:call-log-updated";
        var logKey = userId => `campus-connect-call-log:${userId}`;
        var scheduleKey = userId => `campus-connect-scheduled-calls:${userId}`;
        function readJson(key, validator) {
          try {
            var raw = localStorage.getItem(key);
            if (!raw) return [];
            var parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed.filter(validator) : [];
          } catch (_unused3) {
            return [];
          }
        }
        function writeJson(key, value) {
          try {
            localStorage.setItem(key, JSON.stringify(value));
          } catch (_unused4) {
            // Private mode or a full quota must not break the call flow.
          }
        }
        var isEntry = entry => Boolean(entry && typeof entry.peerId === "string" && Number.isFinite(Number(entry.at)));
        var isScheduled = item => Boolean(item && typeof item.id === "string" && typeof item.peerId === "string" && Number.isFinite(Number(item.at)));
        function loadCallEntries(userId) {
          if (!userId) return [];
          return readJson(logKey(userId), isEntry).sort((a, b) => Number(b.at) - Number(a.at));
        }
        function addCallEntry(userId, entry) {
          if (!userId || !(entry !== null && entry !== void 0 && entry.peerId)) return;
          var clean = {
            peerId: entry.peerId,
            peerName: entry.peerName || "",
            mode: entry.mode === "video" ? "video" : "voice",
            outcome: entry.outcome || "ended",
            direction: entry.direction === "in" ? "in" : "out",
            at: Number(entry.at) || Date.now(),
            durationMs: Math.max(0, Number(entry.durationMs) || 0)
          };
          var entries = loadCallEntries(userId);
          // Never log a zero-length, zero-event noise row twice in a row.
          var last = entries[0];
          if (last && last.peerId === clean.peerId && last.outcome === clean.outcome && Math.abs(last.at - clean.at) < 2000) return;
          entries.unshift(clean);
          writeJson(logKey(userId), entries.slice(0, MAX_ENTRIES));
          window.dispatchEvent(new CustomEvent(CALL_LOG_EVENT, {
            detail: clean
          }));
        }

        /* A phone that was locked when a call came had no running page here to write the
           miss, so the native watch kept it. Folded into this same log rather than shown
           as a second list, because two call histories is two that disagree. A miss the
           page already logged itself - he was awake for it - is not written twice, and
           the five seconds is the slack a clock the size of a phone can be trusted to. */
        function mergeNativeMisses(userId, misses) {
          if (!userId || !Array.isArray(misses)) return 0;
          var entries = loadCallEntries(userId);
          var added = 0;
          var _iterator2 = _createForOfIteratorHelper(misses),
            _step2;
          try {
            var _loop = function _loop() {
                var miss = _step2.value;
                var at = Date.parse(String((miss === null || miss === void 0 ? void 0 : miss.at) || ""));
                var peerId = typeof (miss === null || miss === void 0 ? void 0 : miss.peer_id) === "string" ? miss.peer_id : "";
                if (!Number.isFinite(at) || !peerId) return 0; // continue
                if (entries.some(entry => entry.peerId === peerId && Math.abs(Number(entry.at) - at) < 5000)) {
                  return 0; // continue
                }
                addCallEntry(userId, {
                  peerId,
                  peerName: "",
                  mode: miss.mode === "video" ? "video" : "voice",
                  outcome: "missed",
                  direction: "in",
                  at,
                  durationMs: 0
                });
                added += 1;
              },
              _ret;
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              _ret = _loop();
              if (_ret === 0) continue;
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          return added;
        }
        function clearCallLog(userId) {
          if (!userId) return;
          try {
            localStorage.removeItem(logKey(userId));
          } catch (_unused5) {
            // Private mode can block storage; the list still refreshes.
          }
          window.dispatchEvent(new CustomEvent(CALL_LOG_EVENT, {
            detail: {
              cleared: true
            }
          }));
        }
        function loadScheduledCalls(userId) {
          if (!userId) return [];
          return readJson(scheduleKey(userId), isScheduled).sort((a, b) => Number(a.at) - Number(b.at));
        }
        function addScheduledCall(userId, item) {
          if (!userId || !(item !== null && item !== void 0 && item.peerId) || !Number.isFinite(Number(item.at))) return null;
          var scheduled = {
            id: crypto.randomUUID(),
            peerId: item.peerId,
            peerName: item.peerName || "",
            mode: item.mode === "video" ? "video" : "voice",
            at: Number(item.at)
          };
          writeJson(scheduleKey(userId), [...loadScheduledCalls(userId), scheduled].sort((a, b) => a.at - b.at));
          window.dispatchEvent(new CustomEvent(CALL_LOG_EVENT, {
            detail: {
              scheduled: true
            }
          }));
          return scheduled;
        }
        function removeScheduledCall(userId, id) {
          if (!userId) return;
          writeJson(scheduleKey(userId), loadScheduledCalls(userId).filter(item => item.id !== id));
          window.dispatchEvent(new CustomEvent(CALL_LOG_EVENT, {
            detail: {
              scheduled: true
            }
          }));
        }
        function dueScheduledCalls(userId, now = Date.now()) {
          return loadScheduledCalls(userId).filter(item => item.at <= now);
        }

        // One row per contact per day, with the number of calls collapsed into "(3)"
        // the way the WhatsApp Calls list does.
        function groupCallEntries(entries) {
          var groups = new Map();
          var _iterator3 = _createForOfIteratorHelper(entries),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var entry = _step3.value;
              var key = `${entry.peerId}|${new Date(Number(entry.at)).toDateString()}`;
              var existing = groups.get(key);
              if (existing) {
                existing.count += 1;
                // The most interesting outcome wins: missed outranks everything.
                if (entry.outcome === "missed" && existing.outcome !== "missed") {
                  existing.outcome = "missed";
                  existing.mode = entry.mode;
                }
              } else {
                groups.set(key, _objectSpread(_objectSpread({}, entry), {}, {
                  count: 1
                }));
              }
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          return [...groups.values()].sort((a, b) => Number(b.at) - Number(a.at));
        }
        function callEntriesForPeer(userId, peerId) {
          return loadCallEntries(userId).filter(entry => entry.peerId === peerId).sort((a, b) => Number(a.at) - Number(b.at));
        }

        // A call has sound or it has not, and until now a student could not tell which
        // side went silent. These meters read the two MediaStreams directly and never
        // the <audio> element: wiring an element into WebAudio routes its playback
        // through the graph, so a meter that fails halfway would itself silence the
        // far end. Reading a stream costs nothing the call depends on.
        var AudioGraph = window.AudioContext || window.webkitAudioContext;
        var METER_KEY = "campus-connect-call-meter";

        /* WebAudio is not free on a phone that is mid-call: opening a graph can move
           the audio route. A student who is hunting a silent call accepts that, one who
           is not must never have his call touched, so the meters are switched on by
           hand in the Calls menu and off by default. */
        function meterRequested() {
          try {
            return window.localStorage.getItem(METER_KEY) === "1";
          } catch (_unused6) {
            return false;
          }
        }
        function setMeterRequested(on) {
          try {
            if (on) window.localStorage.setItem(METER_KEY, "1");else window.localStorage.removeItem(METER_KEY);
          } catch (_unused7) {
            // A private window keeps it for this session only.
          }
        }
        function metersSupported() {
          return Boolean(AudioGraph) && typeof AudioGraph.prototype.createMediaStreamSource === "function";
        }
        function peakLevel(buffer, analyser) {
          analyser.getByteTimeDomainData(buffer);
          var peak = 0;
          var _iterator4 = _createForOfIteratorHelper(buffer),
            _step4;
          try {
            for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
              var sample = _step4.value;
              var distance = Math.abs(sample - 128);
              if (distance > peak) peak = distance;
            }
          } catch (err) {
            _iterator4.e(err);
          } finally {
            _iterator4.f();
          }
          return Math.min(1, peak / 64);
        }

        /* Returns a controller, or null when this engine cannot measure. WebKit stops
           pulling a graph whose output is unconnected, and the pull is what feeds the
           analyser, so only there is the silent gain node wired to the destination.
           Chrome keeps a graph with a live media source fed on its own, and a phone that
           is mid-call must not get a second path to its speakers - that path is on the
           media route, which is exactly the delay and the echo this build is trying to
           lose. A gain of 0 means the Safari path can never reach the speaker either. */
        function attachLevelMeter(readout, stream, {
          fps = 12
        } = {}) {
          if (!readout || !stream || !metersSupported()) return null;
          var context = null;
          var source = null;
          var analyser = null;
          var sink = null;
          var buffer = null;
          var frame = 0;
          var silentOutputNeeded = typeof window.webkitAudioContext === "function";
          try {
            context = new AudioGraph();
            source = context.createMediaStreamSource(stream);
            analyser = context.createAnalyser();
            analyser.fftSize = 512;
            analyser.smoothingTimeConstant = 0.55;
            buffer = new Uint8Array(analyser.fftSize);
            sink = context.createGain();
            sink.gain.value = 0;
            source.connect(analyser);
            analyser.connect(sink);
            if (silentOutputNeeded) sink.connect(context.destination);
          } catch (_unused8) {
            try {
              context === null || context === void 0 || context.close();
            } catch (_unused9) {/* nothing left to free */}
            return null;
          }
          var period = Math.max(40, Math.round(1000 / fps));
          var lastAt = 0;
          var tick = now => {
            frame = window.requestAnimationFrame(tick);
            if (now - lastAt < period) return;
            lastAt = now;
            if (context.state === "suspended") {
              context.resume().catch(() => {/* gesture still owed elsewhere */});
            }
            readout.style.width = `${Math.round(peakLevel(buffer, analyser) * 100)}%`;
          };
          frame = window.requestAnimationFrame(tick);
          return {
            stop() {
              window.cancelAnimationFrame(frame);
              try {
                source.disconnect();
              } catch (_unused0) {/* already gone */}
              try {
                analyser.disconnect();
              } catch (_unused1) {/* already gone */}
              try {
                sink.disconnect();
              } catch (_unused10) {/* already gone */}
              context.close().catch(() => {/* closing twice is fine */});
            }
          };
        }

        /* A call needs the phone's voice path, not its media path, and a web page has
           no way to ask for it. Android owns that decision, so the asking lives in the
           APK (CallAudioPlugin.java) and this file is the honest wrapper around it:
           every function returns null on the website, where the browser already runs
           its own audio engine and nothing here may touch it. */
        var CallAudio = registerPlugin("CallAudio");
        var routeLive = false;
        function available() {
          try {
            return Capacitor.isPluginAvailable("CallAudio");
          } catch (_unused11) {
            return false;
          }
        }

        /* True only when this shell can actually put a call on the voice path - the
           Calls menu says "this phone controls the speaker" only when it is true. */
        function callRouteSupported() {
          return Capacitor.getPlatform() === "android" && available();
        }
        function ask(_x8, _x9) {
          return _ask.apply(this, arguments);
        }
        function _ask() {
          _ask = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee59(method, options) {
            var _t42, _t43;
            return _regenerator().w(function (_context59) {
              while (1) switch (_context59.p = _context59.n) {
                case 0:
                  if (callRouteSupported()) {
                    _context59.n = 1;
                    break;
                  }
                  return _context59.a(2, null);
                case 1:
                  _context59.p = 1;
                  _context59.n = 2;
                  return CallAudio[method](options || {});
                case 2:
                  _t42 = _context59.v;
                  if (_t42) {
                    _context59.n = 3;
                    break;
                  }
                  _t42 = null;
                case 3:
                  return _context59.a(2, _t42);
                case 4:
                  _context59.p = 4;
                  _t43 = _context59.v;
                  // An older installed shell has no such plugin: the call still runs.
                  console.warn("The call audio path could not be changed:", _t43);
                  return _context59.a(2, null);
              }
            }, _callee59, null, [[1, 4]]);
          }));
          return _ask.apply(this, arguments);
        }
        function beginCallRoute() {
          return _beginCallRoute.apply(this, arguments);
        }
        function _beginCallRoute() {
          _beginCallRoute = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee60({
            speaker = false
          } = {}) {
            var result;
            return _regenerator().w(function (_context60) {
              while (1) switch (_context60.n) {
                case 0:
                  _context60.n = 1;
                  return ask("begin", {
                    speaker
                  });
                case 1:
                  result = _context60.v;
                  if (result) routeLive = true;
                  return _context60.a(2, result);
              }
            }, _callee60);
          }));
          return _beginCallRoute.apply(this, arguments);
        }
        function setCallSpeaker(_x0) {
          return _setCallSpeaker.apply(this, arguments);
        }
        function _setCallSpeaker() {
          _setCallSpeaker = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee61(on) {
            return _regenerator().w(function (_context61) {
              while (1) switch (_context61.n) {
                case 0:
                  return _context61.a(2, ask("setSpeaker", {
                    on
                  }));
              }
            }, _callee61);
          }));
          return _setCallSpeaker.apply(this, arguments);
        }
        function endCallRoute() {
          return _endCallRoute.apply(this, arguments);
        }
        function _endCallRoute() {
          _endCallRoute = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee62() {
            return _regenerator().w(function (_context62) {
              while (1) switch (_context62.n) {
                case 0:
                  if (routeLive) {
                    _context62.n = 1;
                    break;
                  }
                  return _context62.a(2, null);
                case 1:
                  routeLive = false;
                  return _context62.a(2, ask("end"));
              }
            }, _callee62);
          }));
          return _endCallRoute.apply(this, arguments);
        }
        var CallProximity = registerPlugin("CallProximity");

        /** Turn the display off when the phone is held to the ear during an earpiece
         * voice call. Android's native proximity wake lock handles the sensor and
         * restores the display automatically when the phone moves away. */
        function setCallProximity(_x1) {
          return _setCallProximity.apply(this, arguments);
        }
        function _setCallProximity() {
          _setCallProximity = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee63(enabled) {
            var _t44;
            return _regenerator().w(function (_context63) {
              while (1) switch (_context63.p = _context63.n) {
                case 0:
                  if (!(!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== "android")) {
                    _context63.n = 1;
                    break;
                  }
                  return _context63.a(2);
                case 1:
                  _context63.p = 1;
                  _context63.n = 2;
                  return CallProximity.setEnabled({
                    enabled: enabled === true
                  });
                case 2:
                  _context63.n = 4;
                  break;
                case 3:
                  _context63.p = 3;
                  _t44 = _context63.v;
                  // Phones without a supported proximity sensor continue the call normally.
                  console.info("Call proximity screen control is unavailable:", _t44);
                case 4:
                  return _context63.a(2);
              }
            }, _callee63, null, [[1, 3]]);
          }));
          return _setCallProximity.apply(this, arguments);
        }
        /* Keep speech intelligible while staying within a modest mobile-data budget.
           The previous 16 kHz / 32 kbps cap made voices sound narrow and distant. A
           mono 24 kHz Opus stream with a 48 kbps ceiling gives consonants and higher
           voice frequencies more room; this is a maximum, so WebRTC can adapt down on
           a weak connection. This rewrites the Opus line of an offer or answer:
         *
         *   usedtx=0        - never park the decoder, or the first syllable after a
         *                     pause arrives clipped and late (v1.7);
         *   stereo=0        - one speech channel, avoiding wasted bandwidth on a
         *                     duplicated voice signal;
         *   24 kHz, 48 kbps - wider speech bandwidth and clearer consonants, with room
         *                     for WebRTC to adapt down on a constrained uplink;
         *   20 ms           - a common packet duration that balances latency and loss.
         *
         * Everything else about the call is left exactly as the browser described it.
         * The peer is free to disagree with any of it - an SDP line is a request - so
         * the same negotiation happens in both directions.
         */
        /** The budget the sender is asked to hold, kept in one place for the guard test. */
        var AUDIO_MAX_BITRATE = 48000;
        var AUDIO_PARAMS = {
          "usedtx": "0",
          "stereo": "0",
          "sprop-stereo": "0",
          "maxplaybackrate": "24000",
          "maxaveragebitrate": String(AUDIO_MAX_BITRATE),
          "ptime": "20",
          "minptime": "10"
        };
        function lowLatencyAudio(description) {
          if (!description || typeof description.sdp !== "string") return description;
          var lines = description.sdp.split(/\r?\n/);
          if (lines[lines.length - 1] === "") lines.pop();
          /* Collected first: Safari and Firefox are free to list a codec's parameters
             above its name, and rewriting in one pass would silently miss them. */
          var opusTypes = new Set();
          var _iterator5 = _createForOfIteratorHelper(lines),
            _step5;
          try {
            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
              var line = _step5.value;
              var rtpmap = /^a=rtpmap:(\d+) opus\/\d+/i.exec(line);
              if (rtpmap) opusTypes.add(rtpmap[1]);
            }
          } catch (err) {
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
          var rewritten = lines.map(line => {
            var fmtp = /^a=fmtp:(\d+) (.*)$/.exec(line);
            if (!fmtp || !opusTypes.has(fmtp[1])) return line;
            // Whatever the browser already asked for those names is dropped here and
            // re-added below in one order, so both sides always see the same line.
            var kept = fmtp[2].split(";").map(part => part.trim()).filter(part => part && !Object.prototype.hasOwnProperty.call(AUDIO_PARAMS, part.split("=")[0].trim()));
            for (var _i = 0, _Object$entries = Object.entries(AUDIO_PARAMS); _i < _Object$entries.length; _i++) {
              var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
                name = _Object$entries$_i[0],
                value = _Object$entries$_i[1];
              kept.push(`${name}=${value}`);
            }
            return `a=fmtp:${fmtp[1]} ${kept.join(";")}`;
          });
          // Chrome reads "\r\n" as the only valid line ending in an SDP.
          return {
            type: description.type,
            sdp: `${rewritten.join("\r\n")}\r\n`
          };
        }

        /**
         * The same budget has to be asked of the sender directly: an SDP line only
         * states what this side can receive. Returns nothing to do when the browser has
         * no such control, which is the case on a call that never got an audio sender.
         */
        function applyAudioBudget(sender) {
          if (!sender || typeof sender.getParameters !== "function") return false;
          try {
            var parameters = sender.getParameters();
            var encodings = Array.isArray(parameters.encodings) && parameters.encodings.length ? parameters.encodings.map(encoding => _objectSpread(_objectSpread({}, encoding), {}, {
              maxBitrate: AUDIO_MAX_BITRATE
            })) : [{
              maxBitrate: AUDIO_MAX_BITRATE
            }];
            parameters.encodings = encodings;
            /* Rejected on a browser that will not take the budget mid-call; the call
               keeps running on whatever rate it chose, which is the old behaviour. */
            sender.setParameters(parameters).catch(() => {});
            return true;
          } catch (_unused12) {
            // A browser that refuses the budget keeps the call as it was.
            return false;
          }
        }

        /* Which network addresses a call is allowed to try.
         *
         * Three public STUN servers tell each phone the address the outside world sees
         * it by. That is enough for two phones on one network, and nowhere near enough
         * for a phone on campus Wi-Fi talking to a phone on a data bundle: each sits
         * behind a different kind of NAT, and the address one learns about itself is
         * private nonsense to the other. Only a relay (TURN) carries that call, and
         * without one the two phones can ring each other perfectly and still hear
         * nothing.
         *
         * A relay is fetched from the authenticated server when available. Only its
         * short-lived credentials reach this client; the long-lived provider keys stay
         * out of the web bundle and installed APK.
         */

        var STUN_SERVERS = ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302", "stun:stun2.l.google.com:19302"];

        /* TURN keys must stay on the server. This client only uses public STUN as a
           fallback; authenticated calls fetch temporary relay credentials below. */
        function buildIceServers() {
          return STUN_SERVERS.map(urls => ({
            urls
          }));
        }
        function hasRelay(servers) {
          return (servers || []).some(server => (Array.isArray(server.urls) ? server.urls : [server.urls]).some(url => /^turns?:/i.test(String(url))));
        }
        var cachedRelayServers = null;
        var cachedRelayExpiresAt = 0;
        var relayFetchInFlight = null;
        function copyIceServers(servers) {
          return servers.map(server => _objectSpread(_objectSpread({}, server), {}, {
            urls: Array.isArray(server.urls) ? [...server.urls] : server.urls
          }));
        }

        /* Ask the authenticated backend for short-lived relay credentials. TURN keys
           stay on the server; only per-call credentials reach this WebRTC client. The
           temporary credentials are reused in memory until shortly before expiry so a
           normal call does not wait on a network round trip just to fetch ICE servers. */
        function fetchCallIceServers(_x10) {
          return _fetchCallIceServers.apply(this, arguments);
        }
        function _fetchCallIceServers() {
          _fetchCallIceServers = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee65(supabase, fallbackServers = []) {
            var _t45, _t46;
            return _regenerator().w(function (_context65) {
              while (1) switch (_context65.p = _context65.n) {
                case 0:
                  if (!(cachedRelayServers && Date.now() + 30000 < cachedRelayExpiresAt)) {
                    _context65.n = 1;
                    break;
                  }
                  return _context65.a(2, copyIceServers(cachedRelayServers));
                case 1:
                  if (!relayFetchInFlight) {
                    _context65.n = 3;
                    break;
                  }
                  _t45 = copyIceServers;
                  _context65.n = 2;
                  return relayFetchInFlight;
                case 2:
                  return _context65.a(2, _t45(_context65.v));
                case 3:
                  relayFetchInFlight = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee64() {
                    var _yield$supabase$funct2, data, error, ttlSeconds;
                    return _regenerator().w(function (_context64) {
                      while (1) switch (_context64.n) {
                        case 0:
                          _context64.n = 1;
                          return supabase.functions.invoke("turn-credentials", {
                            body: {}
                          });
                        case 1:
                          _yield$supabase$funct2 = _context64.v;
                          data = _yield$supabase$funct2.data;
                          error = _yield$supabase$funct2.error;
                          if (!error) {
                            _context64.n = 2;
                            break;
                          }
                          throw error;
                        case 2:
                          if (!(!Array.isArray(data === null || data === void 0 ? void 0 : data.iceServers) || !hasRelay(data.iceServers))) {
                            _context64.n = 3;
                            break;
                          }
                          throw new Error("The call relay service did not return TURN servers.");
                        case 3:
                          ttlSeconds = Math.max(60, Number(data.expiresIn) || 300);
                          cachedRelayServers = copyIceServers(data.iceServers);
                          cachedRelayExpiresAt = Date.now() + ttlSeconds * 1000;
                          return _context64.a(2, cachedRelayServers);
                      }
                    }, _callee64);
                  }))();
                  _context65.p = 4;
                  _t46 = copyIceServers;
                  _context65.n = 5;
                  return relayFetchInFlight;
                case 5:
                  return _context65.a(2, _t46(_context65.v));
                case 6:
                  _context65.p = 6;
                  relayFetchInFlight = null;
                  return _context65.f(6);
                case 7:
                  return _context65.a(2);
              }
            }, _callee65, null, [[4,, 6, 7]]);
          }));
          return _fetchCallIceServers.apply(this, arguments);
        }
        /* Screen capture is a browser feature, not a phone one: neither Android's
           WebView nor iOS Safari implements getDisplayMedia, so a share button that is
           shown there would only ever fail. Everything here is therefore behind a probe
           and the caller hides what the engine cannot do.
            What a phone can do is share a picture the page itself draws: a canvas stream
           feeds the same video slot as a camera, and a lecturer writing notes or holding
           up a page is the reason he wanted screen sharing in the first place. */
        function screenShareSupported() {
          var _navigator$mediaDevic;
          return typeof ((_navigator$mediaDevic = navigator.mediaDevices) === null || _navigator$mediaDevic === void 0 ? void 0 : _navigator$mediaDevic.getDisplayMedia) === "function";
        }
        function canvasShareSupported() {
          var probe = document.createElement("canvas");
          return typeof probe.captureStream === "function";
        }

        /* The student picks what to share in the browser's own dialog. The audio track
           some engines hand back is stopped: the call already owns the microphone, and
           a second one is how a call starts echoing. */
        function grantScreenTrack() {
          return _grantScreenTrack.apply(this, arguments);
        }
        function _grantScreenTrack() {
          _grantScreenTrack = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee66() {
            var stream, track, _iterator43, _step43, extra;
            return _regenerator().w(function (_context66) {
              while (1) switch (_context66.n) {
                case 0:
                  _context66.n = 1;
                  return navigator.mediaDevices.getDisplayMedia({
                    video: true,
                    audio: false
                  });
                case 1:
                  stream = _context66.v;
                  track = stream.getVideoTracks()[0];
                  _iterator43 = _createForOfIteratorHelper(stream.getTracks());
                  try {
                    for (_iterator43.s(); !(_step43 = _iterator43.n()).done;) {
                      extra = _step43.value;
                      if (extra !== track) extra.stop();
                    }
                  } catch (err) {
                    _iterator43.e(err);
                  } finally {
                    _iterator43.f();
                  }
                  if (track) {
                    _context66.n = 2;
                    break;
                  }
                  throw new Error("The browser gave back no picture to share.");
                case 2:
                  return _context66.a(2, track);
              }
            }, _callee66);
          }));
          return _grantScreenTrack.apply(this, arguments);
        }
        var INK$1 = "#111b21";
        var BOARD = "#ffffff";
        var ERASER = "#f7f9fa";

        /* A whiteboard kept as strokes rather than pixels: undo and a resize both redraw
           from the list, and nothing has to be snapshotted into memory on a phone that
           is already busy encoding a call. */
        function createWhiteboard(canvas) {
          var context = canvas.getContext("2d");
          var strokes = [];
          var _mode = "pen";
          var drawing = null;
          var sizeOf = () => {
            var rect = canvas.getBoundingClientRect();
            var ratio = Math.min(window.devicePixelRatio || 1, 2);
            var width = Math.max(1, Math.round(rect.width * ratio));
            var height = Math.max(1, Math.round(rect.height * ratio));
            if (canvas.width !== width || canvas.height !== height) {
              canvas.width = width;
              canvas.height = height;
              redraw();
            }
            return ratio;
          };
          function redraw() {
            context.fillStyle = BOARD;
            context.fillRect(0, 0, canvas.width, canvas.height);
            var _iterator6 = _createForOfIteratorHelper(strokes),
              _step6;
            try {
              for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
                var stroke = _step6.value;
                paint(stroke);
              }
            } catch (err) {
              _iterator6.e(err);
            } finally {
              _iterator6.f();
            }
          }
          function paint(stroke) {
            if (stroke.points.length < 2) return;
            context.strokeStyle = stroke.mode === "eraser" ? ERASER : INK$1;
            context.lineWidth = stroke.size;
            context.lineCap = "round";
            context.lineJoin = "round";
            context.beginPath();
            context.moveTo(stroke.points[0].x, stroke.points[0].y);
            var _iterator7 = _createForOfIteratorHelper(stroke.points.slice(1)),
              _step7;
            try {
              for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
                var spot = _step7.value;
                context.lineTo(spot.x, spot.y);
              }
            } catch (err) {
              _iterator7.e(err);
            } finally {
              _iterator7.f();
            }
            context.stroke();
          }
          var at = event => {
            var rect = canvas.getBoundingClientRect();
            var ratio = sizeOf();
            return {
              x: (event.clientX - rect.left) * ratio,
              y: (event.clientY - rect.top) * ratio
            };
          };
          var start = event => {
            if (event.button !== undefined && event.button !== 0) return;
            try {
              var _canvas$setPointerCap;
              // Capture only keeps the line alive when the thumb slides off the
              // board; a engine that refuses it loses nothing else.
              (_canvas$setPointerCap = canvas.setPointerCapture) === null || _canvas$setPointerCap === void 0 || _canvas$setPointerCap.call(canvas, event.pointerId);
            } catch (_unused13) {
              // ignore
            }
            drawing = {
              mode: _mode,
              size: _mode === "eraser" ? 34 : 6,
              points: [at(event)]
            };
            strokes.push(drawing);
            event.preventDefault();
          };
          // Each new point paints only its own segment, so the line follows the thumb
          // instead of appearing when he lifts it.
          var move = event => {
            if (!drawing) return;
            drawing.points.push(at(event));
            paint(_objectSpread(_objectSpread({}, drawing), {}, {
              points: drawing.points.slice(-2)
            }));
          };
          var end = () => {
            drawing = null;
          };
          canvas.addEventListener("pointerdown", start);
          canvas.addEventListener("pointermove", move);
          canvas.addEventListener("pointerup", end);
          canvas.addEventListener("pointercancel", end);
          canvas.addEventListener("pointerleave", end);
          return {
            resize: sizeOf,
            redraw,
            setMode(next) {
              _mode = next;
            },
            mode: () => _mode,
            undo() {
              strokes.pop();
              redraw();
            },
            clear() {
              strokes.length = 0;
              redraw();
            },
            /* captureStream hands back a MediaStream; the call owns one track, so the
               video track is unwrapped here and stopping it is enough to end the
               share. A slow frame rate is enough for handwriting and keeps the
               call's bandwidth where it belongs: on the voice. */
            videoTrack(fps = 3) {
              return canvas.captureStream(fps).getVideoTracks()[0] || null;
            },
            destroy() {
              canvas.removeEventListener("pointerdown", start);
              canvas.removeEventListener("pointermove", move);
              canvas.removeEventListener("pointerup", end);
              canvas.removeEventListener("pointercancel", end);
              canvas.removeEventListener("pointerleave", end);
              strokes.length = 0;
            }
          };
        }
        var voiceButton = document.getElementById("voice-call-button");
        var videoButton = document.getElementById("video-call-button");
        var incomingDialog = document.getElementById("incoming-call-dialog");
        var incomingDescription = document.getElementById("incoming-call-description");
        var incomingTitle = document.getElementById("incoming-call-title");
        var incomingKind = document.getElementById("incoming-call-kind");
        var incomingAvatar = document.getElementById("incoming-call-avatar");
        var incomingSelfView = document.getElementById("incoming-self-view");
        var endAndAcceptButton = document.getElementById("end-and-accept-button");
        var acceptCallButton = document.getElementById("accept-call-button");
        var callDialog = document.getElementById("call-dialog");
        var minimizeCallButton = document.getElementById("minimize-call-button");
        var miniCallBar = document.getElementById("call-mini-bar");
        var miniCallTitle = document.getElementById("call-mini-title");
        var miniCallStatus = document.getElementById("call-mini-status");
        var callTitle = document.getElementById("call-title");
        var callStatus = document.getElementById("call-state");
        var voiceStage = document.getElementById("call-voice-stage");
        var voiceAvatar = document.getElementById("call-voice-avatar");
        var voicePeerName = document.getElementById("call-voice-peer-name");
        var voicePeerStatus = document.getElementById("call-voice-peer-status");
        var localVideo = document.getElementById("local-video");
        var remoteVideo = document.getElementById("remote-video");
        var remoteAudio = document.getElementById("remote-audio");
        var microphoneButton = document.getElementById("toggle-mic-button");
        var speakerButton = document.getElementById("toggle-speaker-button");
        var cameraButton = document.getElementById("toggle-camera-button");
        var startVideoButton = document.getElementById("start-video-button");
        var shareScreenButton = document.getElementById("share-screen-button");
        var shareNotesButton = document.getElementById("share-notes-button");
        var callMeters = document.getElementById("call-meters");
        var meterLocal = document.getElementById("meter-local");
        var meterRemote = document.getElementById("meter-remote");
        var remoteSoundChip = document.getElementById("remote-sound-chip");
        var notesDialog = document.getElementById("notes-dialog");
        var notesCanvas = document.getElementById("notes-canvas");
        var notesPenButton = document.getElementById("notes-pen-button");
        var notesEraserButton = document.getElementById("notes-eraser-button");
        var notesUndoButton = document.getElementById("notes-undo-button");
        var notesClearButton = document.getElementById("notes-clear-button");
        var notesStopButton = document.getElementById("notes-stop-button");
        var notesCloseButton = document.getElementById("notes-close-button");
        var meterToggleButton = document.getElementById("call-meter-button");
        var callsMenuDialog$1 = document.getElementById("calls-menu-dialog");
        var testMediaButton = document.getElementById("test-media-button");
        var mediaTestDialog = document.getElementById("media-test-dialog");
        var mediaTestMicrophone = document.getElementById("media-test-microphone");
        var mediaTestCamera = document.getElementById("media-test-camera");
        var mediaTestHelp = document.getElementById("media-test-help");
        var mediaTestClose = document.getElementById("media-test-close");
        var mediaTestSettings = document.getElementById("media-test-settings");
        var callNetworkLine = document.getElementById("call-network-line");

        // The person being called owns the decision. Their ring window has to fit
        // inside the caller's patience, otherwise the caller hangs up first and a late
        // tap lands on a call that no longer exists. Grace keeps the Accept button live
        // for a few seconds after the ring ends so a slow tap still connects.
        var INCOMING_CALL_RING_TIMEOUT_MS = 60000;
        var LATE_ACCEPT_GRACE_MS = 10000;
        var CALL_ANSWER_TIMEOUT_MS = 75000;
        var CONNECT_DEADLINE_MS = 20000;
        var SIGNAL_POLL_MS = 1500;
        /* 55 s sits INSIDE both clocks a dead call runs by - the page's own 60 s ring
           window and the caller's 75 s patience - so a phone opening late can never
           ring for a call both sides have already given up on. The old 80 s sat above
           both, which is what made dead calls ring late. */
        var STALE_OFFER_MS = 55000;
        /* A student walking out of the library hands the call from Wi-Fi to his data
           bundle in one second, and the address pair the call was speaking through dies
           with the old route. The phone reports that as "disconnected" and then waits
           forever, so it is given a short grace period - networks often heal themselves
           inside it - before the call is asked for a completely new set of addresses. */
        var ICE_RECOVERY_MS = 2500;
        var ICE_RESTART_LIMIT = 2;
        /* A screen that is merely off is not a phone that stopped listening. Android
           slows a hidden page right down instead of killing it, so the check for a
           ringing call keeps running there, just less often than in the foreground. */
        var BACKGROUND_SWEEP_EVERY = 3;

        /* A student who pressed End is owed his screen back, not a database reply.
           Four seconds is long enough for a slow campus signal and short enough that
           nobody keeps staring at a call that is already over. The notice still goes
           out in the background, so the other phone can still learn the call ended. */
        var END_SIGNAL_WAIT_MS = 4000;

        /* The watch that rings a phone whose app is shut learns a call was cancelled by
           reading the very row this page just finished with. Deleting it the instant the
           page is done leaves that watch ringing at an empty screen until its own minute
           runs out - which is the "it kept ringing after he hung up" complaint. So a row
           that ENDS a call is left where it is for a few seconds, long enough for the
           watch's next look. Nothing reads it twice: the page has already marked the
           signal seen, and a fresh session finds no live call to match it and returns. */
        var TERMINAL_SIGNAL_KINDS = new Set(["answer", "reject", "busy", "end"]);
        var TERMINAL_SIGNAL_HOLD_MS = 30000;

        /* Keep calls on the private earpiece by default. Loudspeaker is an explicit
           choice because it can feed the remote voice back into the microphone. */
        var SPEAKER_KEY = "campus-connect-call-speaker";
        var SPEAKER_MIGRATION_KEY = "campus-connect-call-speaker-default-v1";
        function speakerPreferred() {
          try {
            if (window.localStorage.getItem(SPEAKER_MIGRATION_KEY) !== "done") {
              window.localStorage.removeItem(SPEAKER_KEY);
              window.localStorage.setItem(SPEAKER_MIGRATION_KEY, "done");
            }
            return window.localStorage.getItem(SPEAKER_KEY) === "1";
          } catch (_unused14) {
            return false;
          }
        }
        function rememberSpeakerPreference(on) {
          try {
            window.localStorage.setItem(SPEAKER_KEY, on ? "1" : "0");
          } catch (_unused15) {
            // A private window keeps the choice for this call only.
          }
        }

        /* Which addresses a call may try, and why a relay is the difference between a
           call that rings and a call that connects: see lib/call-ice.js. */
        function getIceServers() {
          return buildIceServers();
        }
        function relayConfigured(call = null) {
          return hasRelay((call === null || call === void 0 ? void 0 : call.iceServers) || getIceServers());
        }

        /* "Could not connect. Check TURN settings" was written for the developer, and a
           student cannot act on it. The two ways a media path really dies now have
           their own sentences, and the second one says plainly that this phone has no
           way of reaching the other network rather than blaming the student. */
        function describeMediaFailure(call = activeCall) {
          if (relayConfigured(call)) {
            return translate("The call could not find a path between the two phones.");
          }
          return translate("This phone and the other one are on networks that cannot reach each other directly, and no relay is set up.");
        }
        function isMissingTableError(error) {
          var code = String((error === null || error === void 0 ? void 0 : error.code) || "");
          if (["42P01", "PGRST202", "PGRST205"].includes(code)) return true;
          return /does not exist|could not find the|schema cache/i.test(String((error === null || error === void 0 ? void 0 : error.message) || ""));
        }
        var AUTH_ERROR_CODES = ["PGRST301", "401"];

        /* "Calls are not ready yet" told him nothing he could act on, so every way this
           phone can fail to reach the signaling table now gets its own sentence. His
           phone is the only witness, so the witness has to speak. */
        function describeSignalingError(error) {
          if (isMissingTableError(error)) {
            return translate("The calls database is not set up yet. Run the setup SQL in Supabase.");
          }
          var message = String((error === null || error === void 0 ? void 0 : error.message) || error || "").trim();
          var code = String((error === null || error === void 0 ? void 0 : error.code) || "");
          if (AUTH_ERROR_CODES.includes(code) || /jwt|token|expired|unauthorized|invalid api key/i.test(message)) {
            return translate("This login has expired on this phone. Sign out, sign in again, then call.");
          }
          if (!code && /failed to fetch|networkerror|load failed|client exception|timeout|network request failed/i.test(message)) {
            return translate("This phone cannot reach the Campus Connect server. Check the connection and try again.");
          }
          return message || translate("Call signaling did not answer.");
        }
        function formatReminderTime(at) {
          var date = new Date(at);
          var time = date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          });
          var sameDay = date.toDateString() === new Date().toDateString();
          return sameDay ? time : `${date.toLocaleDateString([], {
            day: "numeric",
            month: "short"
          })} ${time}`;
        }

        // The phone's own ringtone where one can be reached - Android hands it over
        // through the call-watch plugin, the same ringer that wakes the student when
        // the app is closed - and a calm two-tone WebAudio ring everywhere else, so
        // no audio file is needed. Browsers may ignore the beep without a prior user
        // gesture; the in-app dialog still shows either way.
        var ringContext = null;
        var ringTimer = null;
        var ringNative = false;
        var ringSeq = 0;
        function startRingtone() {
          return _startRingtone.apply(this, arguments);
        }
        function _startRingtone() {
          _startRingtone = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee67({
            quiet = false
          } = {}) {
            var seq, played, AudioContextClass, beep, _t47, _t48;
            return _regenerator().w(function (_context67) {
              while (1) switch (_context67.p = _context67.n) {
                case 0:
                  stopRingtone();
                  seq = ++ringSeq;
                  if (!quiet) {
                    _context67.n = 2;
                    break;
                  }
                  if (navigator.vibrate) {
                    _context67.n = 1;
                    break;
                  }
                  return _context67.a(2);
                case 1:
                  ringTimer = window.setInterval(() => {
                    try {
                      navigator.vibrate([220, 300, 220]);
                    } catch (_unused35) {/* ignore */}
                  }, 1800);
                  return _context67.a(2);
                case 2:
                  played = null;
                  _context67.p = 3;
                  _context67.n = 4;
                  return callWatchRing();
                case 4:
                  played = _context67.v;
                  _context67.n = 6;
                  break;
                case 5:
                  _context67.p = 5;
                  _t47 = _context67.v;
                case 6:
                  ringNative = played === true;
                  if (!(seq !== ringSeq)) {
                    _context67.n = 7;
                    break;
                  }
                  // The call ended while the phone was being asked; do not leave it ringing.
                  if (ringNative) {
                    ringNative = false;
                    callWatchRingStop();
                  }
                  return _context67.a(2);
                case 7:
                  if (!ringNative) {
                    _context67.n = 8;
                    break;
                  }
                  // The real ringtone owns the speaker; the buzz rides along with it.
                  if (navigator.vibrate) {
                    try {
                      navigator.vibrate([220, 300, 220]);
                    } catch (_unused37) {/* ignore */}
                    ringTimer = window.setInterval(() => {
                      try {
                        navigator.vibrate([220, 300, 220]);
                      } catch (_unused38) {/* ignore */}
                    }, 1800);
                  }
                  return _context67.a(2);
                case 8:
                  AudioContextClass = window.AudioContext || window.webkitAudioContext;
                  if (AudioContextClass) {
                    _context67.n = 9;
                    break;
                  }
                  return _context67.a(2);
                case 9:
                  _context67.p = 9;
                  ringContext = new AudioContextClass();
                  _context67.n = 11;
                  break;
                case 10:
                  _context67.p = 10;
                  _t48 = _context67.v;
                  ringContext = null;
                  return _context67.a(2);
                case 11:
                  beep = () => {
                    if (!ringContext) return;
                    if (ringContext.state === "suspended") ringContext.resume().catch(() => {});
                    var now = ringContext.currentTime;
                    for (var _i13 = 0, _arr8 = [[0, 880], [0.2, 660]]; _i13 < _arr8.length; _i13++) {
                      var _arr8$_i = _slicedToArray(_arr8[_i13], 2),
                        offset = _arr8$_i[0],
                        frequency = _arr8$_i[1];
                      var oscillator = ringContext.createOscillator();
                      var gain = ringContext.createGain();
                      oscillator.type = "sine";
                      oscillator.frequency.value = frequency;
                      gain.gain.setValueAtTime(0.0001, now + offset);
                      gain.gain.exponentialRampToValueAtTime(0.16, now + offset + 0.03);
                      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.17);
                      oscillator.connect(gain);
                      gain.connect(ringContext.destination);
                      oscillator.start(now + offset);
                      oscillator.stop(now + offset + 0.2);
                    }
                    if (navigator.vibrate) {
                      try {
                        navigator.vibrate([220, 300, 220]);
                      } catch (_unused40) {/* ignore */}
                    }
                  };
                  beep();
                  ringTimer = window.setInterval(beep, 1800);
                case 12:
                  return _context67.a(2);
              }
            }, _callee67, null, [[9, 10], [3, 5]]);
          }));
          return _startRingtone.apply(this, arguments);
        }
        function stopRingtone() {
          ringSeq++;
          window.clearInterval(ringTimer);
          ringTimer = null;
          if (navigator.vibrate) {
            try {
              navigator.vibrate(0);
            } catch (_unused16) {/* ignore */}
          }
          ringNative = false;
          /* Asked to stop whether or not this page lit the ringer. The watch that
             rings a shut app keeps his phone noisy after the student opens it and
             reads that the call is over - this page rang nobody, so the old flag said
             there was nothing to quiet. One no-op call is cheaper than a ringing
             phone, and the website and the iPhone answer it by doing nothing. */
          callWatchRingStop();
          if (ringContext) {
            ringContext.close().catch(() => {});
            ringContext = null;
          }
        }

        /* The student who tapped Answer on the ringing alert already made his
           decision; the app opening underneath him should finish it, the way
           WhatsApp connects straight from the lock screen. The native side hands
           over the call id once, so it is kept briefly here - long enough for the
           offer to arrive on the next poll, and no longer: an answer is for one
           call, never a standing order. */
        var ANSWER_TARGET_KEEP_MS = 90000;
        var answerTargets = new Map();
        function noteAnswerTargets() {
          return _noteAnswerTargets.apply(this, arguments);
        }
        function _noteAnswerTargets() {
          _noteAnswerTargets = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee68() {
            var target, now, _iterator44, _step44, _step44$value, stale, until, _t49;
            return _regenerator().w(function (_context68) {
              while (1) switch (_context68.p = _context68.n) {
                case 0:
                  target = "";
                  _context68.p = 1;
                  _context68.n = 2;
                  return callWatchAnswerTarget();
                case 2:
                  target = _context68.v;
                  _context68.n = 4;
                  break;
                case 3:
                  _context68.p = 3;
                  _t49 = _context68.v;
                case 4:
                  if (target) {
                    _context68.n = 5;
                    break;
                  }
                  return _context68.a(2);
                case 5:
                  now = Date.now();
                  _iterator44 = _createForOfIteratorHelper(answerTargets);
                  try {
                    for (_iterator44.s(); !(_step44 = _iterator44.n()).done;) {
                      _step44$value = _slicedToArray(_step44.value, 2), stale = _step44$value[0], until = _step44$value[1];
                      if (until < now) answerTargets.delete(stale);
                    }
                  } catch (err) {
                    _iterator44.e(err);
                  } finally {
                    _iterator44.f();
                  }
                  answerTargets.set(target, now + ANSWER_TARGET_KEEP_MS);
                case 6:
                  return _context68.a(2);
              }
            }, _callee68, null, [[1, 3]]);
          }));
          return _noteAnswerTargets.apply(this, arguments);
        }
        function shouldAutoAnswer(callId) {
          var until = answerTargets.get(callId);
          if (!until) return false;
          answerTargets.delete(callId);
          return Date.now() < until;
        }
        function createCallManager(supabase, user, showNotice, {
          firebase = false
        } = {}) {
          var _document$getElementB, _document$getElementB2;
          var selectedStudent = null;
          var activeCall = null;
          var callUiMinimized = false;
          var callChannel = null;
          var subscribed = false;
          var pollingReady = false;
          var signalingProblem = "";
          var resubscribeTimer = 0;
          var cleanupTimer;
          var signalPollTimer;
          var migrationNoticeShown = false;
          var pendingIncoming = null;
          var dialogIncoming = null;
          var speakerOn = speakerPreferred();
          var localMeter = null;
          var remoteMeter = null;
          var callDurationTimer = 0;
          var listeningHeartbeatTimer = 0;
          var whiteboard = null;
          var notesTrack = null;
          var seenSignalIds = new Set();
          var firebaseCallListeners = new Map();
          function reportCallSetup(error) {
            if (!isMissingTableError(error)) return error;
            if (!migrationNoticeShown) {
              migrationNoticeShown = true;
              showSetupCard({
                target: "#calls-recent-heading",
                position: "before",
                reason: translate("Calls need one database update before they can ring. Chats keep working meanwhile.")
              });
            }
            return new Error("Calls need the database setup SQL.");
          }
          function rememberSignal(signalId) {
            if (seenSignalIds.has(signalId)) return false;
            seenSignalIds.add(signalId);
            if (seenSignalIds.size > 300) seenSignalIds.delete(seenSignalIds.values().next().value);
            return true;
          }
          function setCallStatus(message) {
            callStatus.textContent = message;
            if (voicePeerStatus && callDialog.classList.contains("voice-mode")) {
              voicePeerStatus.textContent = message;
            }
            if (miniCallStatus) miniCallStatus.textContent = message;
          }
          function notifyCallUiState() {
            queueMicrotask(() => {
              var active = Boolean(activeCall || pendingIncoming || (incomingDialog === null || incomingDialog === void 0 ? void 0 : incomingDialog.open) || (callDialog === null || callDialog === void 0 ? void 0 : callDialog.open) || miniCallBar && !miniCallBar.hidden);
              window.dispatchEvent(new CustomEvent("campus-connect:call-ui-state", {
                detail: {
                  active
                }
              }));
            });
          }
          function describeIncomingCall(call) {
            if (incomingKind) {
              incomingKind.textContent = call.mode === "video" ? "Incoming video call" : "Incoming voice call";
            }
            if (incomingTitle) incomingTitle.textContent = call.peerName || "Incoming call";
            if (incomingDescription) {
              incomingDescription.textContent = call.peerUsername ? `@${call.peerUsername}` : "";
            }
            if (incomingAvatar) {
              incomingAvatar.replaceChildren();
              if (call.peerAvatar) {
                var image = document.createElement("img");
                image.src = call.peerAvatar;
                image.alt = "";
                incomingAvatar.appendChild(image);
              } else {
                incomingAvatar.textContent = (call.peerName || "?").trim().charAt(0).toUpperCase() || "?";
              }
            }
          }
          function closeIncomingDialog() {
            dialogIncoming = null;
            if (incomingDialog.open) incomingDialog.close();
            stopRingtone();
            hideSelfView();
            notifyCallUiState();
          }

          // The caller offered while we are already on a call: drop the parked offer
          // and tell the other side we are busy.
          function clearPendingIncoming() {
            if (!pendingIncoming) return;
            var stale = pendingIncoming;
            pendingIncoming = null;
            window.clearTimeout(stale.ringTimer);
            closeIncomingDialog();
            void sendSignal(stale.peerId, stale.id, "busy").catch(error => {
              console.warn("Could not report being busy on a call:", error);
            });
          }

          // The ring ran out. That is a missed call, not a refusal, so the dialog
          // stays up with Answer still live for a few seconds: a caller who has not
          // given up yet has nowhere to go, and a slow thumb should not be reported
          // as "declined" to the other side.
          function expireIncoming() {
            var call = activeCall;
            if (!call || call.isCaller || call.ringExpired) return;
            call.ringExpired = true;
            window.clearTimeout(call.ringTimer);
            stopRingtone();
            hideSelfView();
            if (incomingKind) {
              incomingKind.textContent = translate("Answer now: the call is still open");
            }
            call.graceTimer = window.setTimeout(() => {
              if (activeCall !== call) return;
              finishCall(`Missed call from ${call.peerName || "a student"}`, "missed");
            }, LATE_ACCEPT_GRACE_MS);
          }
          function updateButtons() {
            var enabled = Boolean((subscribed || pollingReady) && selectedStudent && !activeCall);
            voiceButton.disabled = !enabled;
            videoButton.disabled = !enabled;
          }
          function setSelectedStudent(student) {
            selectedStudent = student;
            updateButtons();
          }
          function sendSignal(_x11, _x12, _x13) {
            return _sendSignal.apply(this, arguments);
          }
          function _sendSignal() {
            _sendSignal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(recipientId, callId, kind, payload = {}) {
              var _payload$sdp, _yield$supabase$from$, error;
              return _regenerator().w(function (_context4) {
                while (1) switch (_context4.n) {
                  case 0:
                    if (!firebase) {
                      _context4.n = 8;
                      break;
                    }
                    if (!(kind === "offer")) {
                      _context4.n = 2;
                      break;
                    }
                    _context4.n = 1;
                    return startFirebaseCall({
                      callId,
                      recipientUid: recipientId,
                      callType: payload !== null && payload !== void 0 && (_payload$sdp = payload.sdp) !== null && _payload$sdp !== void 0 && _payload$sdp.includes("m=video") ? "video" : "audio"
                    });
                  case 1:
                    listenToFirebaseCall(callId);
                  case 2:
                    _context4.n = 3;
                    return sendFirebaseCallSignal({
                      callId,
                      recipientUid: recipientId,
                      kind,
                      payload
                    });
                  case 3:
                    if (!(kind === "answer")) {
                      _context4.n = 4;
                      break;
                    }
                    _context4.n = 4;
                    return updateFirebaseCallStatus(callId, "accepted");
                  case 4:
                    if (!(kind === "reject")) {
                      _context4.n = 5;
                      break;
                    }
                    _context4.n = 5;
                    return updateFirebaseCallStatus(callId, "rejected");
                  case 5:
                    if (!(kind === "busy")) {
                      _context4.n = 6;
                      break;
                    }
                    _context4.n = 6;
                    return updateFirebaseCallStatus(callId, "busy");
                  case 6:
                    if (!(kind === "end")) {
                      _context4.n = 7;
                      break;
                    }
                    _context4.n = 7;
                    return updateFirebaseCallStatus(callId, "ended");
                  case 7:
                    return _context4.a(2);
                  case 8:
                    _context4.n = 9;
                    return supabase.from("call_signals").insert({
                      call_id: callId,
                      sender_id: user.id,
                      recipient_id: recipientId,
                      kind,
                      payload
                    });
                  case 9:
                    _yield$supabase$from$ = _context4.v;
                    error = _yield$supabase$from$.error;
                    if (!error) {
                      _context4.n = 10;
                      break;
                    }
                    throw reportCallSetup(error);
                  case 10:
                    return _context4.a(2);
                }
              }, _callee4);
            }));
            return _sendSignal.apply(this, arguments);
          }
          function deleteSignal(_x14) {
            return _deleteSignal.apply(this, arguments);
          }
          function _deleteSignal() {
            _deleteSignal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(signalId) {
              var _yield$supabase$from$2, error;
              return _regenerator().w(function (_context5) {
                while (1) switch (_context5.n) {
                  case 0:
                    if (!firebase) {
                      _context5.n = 1;
                      break;
                    }
                    return _context5.a(2);
                  case 1:
                    _context5.n = 2;
                    return supabase.from("call_signals").delete().eq("id", signalId).eq("recipient_id", user.id);
                  case 2:
                    _yield$supabase$from$2 = _context5.v;
                    error = _yield$supabase$from$2.error;
                    if (!error) {
                      _context5.n = 3;
                      break;
                    }
                    throw reportCallSetup(error);
                  case 3:
                    return _context5.a(2);
                }
              }, _callee5);
            }));
            return _deleteSignal.apply(this, arguments);
          }
          /* An offer or a network address is this phone's to know alone, so it goes
             the moment it is read. A row that ENDS a call is a message to the native
             watch too, and gets the short hold above before the same delete. Nothing
             waits for it: the page has already done its part with the row. */
          function retireSignal(signal) {
            var discard = () => deleteSignal(signal.id).catch(error => {
              console.error("Could not remove processed call signal:", error);
            });
            if (!TERMINAL_SIGNAL_KINDS.has(signal.kind)) {
              void discard();
              return;
            }
            window.setTimeout(discard, TERMINAL_SIGNAL_HOLD_MS);
          }
          function cleanExpiredSignals() {
            return _cleanExpiredSignals.apply(this, arguments);
          }
          function _cleanExpiredSignals() {
            _cleanExpiredSignals = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
              var cutoff, _i2, _arr, participantField, _yield$supabase$from$3, error;
              return _regenerator().w(function (_context6) {
                while (1) switch (_context6.n) {
                  case 0:
                    if (!firebase) {
                      _context6.n = 1;
                      break;
                    }
                    return _context6.a(2);
                  case 1:
                    cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
                    _i2 = 0, _arr = ["sender_id", "recipient_id"];
                  case 2:
                    if (!(_i2 < _arr.length)) {
                      _context6.n = 6;
                      break;
                    }
                    participantField = _arr[_i2];
                    _context6.n = 3;
                    return supabase.from("call_signals").delete().eq(participantField, user.id).lt("created_at", cutoff);
                  case 3:
                    _yield$supabase$from$3 = _context6.v;
                    error = _yield$supabase$from$3.error;
                    if (!error) {
                      _context6.n = 5;
                      break;
                    }
                    if (!isMissingTableError(error)) {
                      _context6.n = 4;
                      break;
                    }
                    reportCallSetup(error);
                    return _context6.a(2);
                  case 4:
                    console.error("Could not remove expired call signaling data:", error);
                    showNotice(`Could not clean up expired call data: ${error.message}`, true);
                    return _context6.a(2);
                  case 5:
                    _i2++;
                    _context6.n = 2;
                    break;
                  case 6:
                    return _context6.a(2);
                }
              }, _callee6);
            }));
            return _cleanExpiredSignals.apply(this, arguments);
          }
          function callKindLabel(mode) {
            return mode === "video" ? translate("Video call") : translate("Voice call");
          }
          function refreshCallHeader(call = activeCall) {
            if (!call) return;
            var who = call.peerName || "";
            var kind = callKindLabel(call.mode);
            callTitle.textContent = who ? `${who} · ${kind}` : kind;
            refreshCallButtons(call);
          }

          /* Which picture this phone is sending decides which buttons mean anything.
             A phone gets no screen-share button at all, because Android cannot answer
             that request - a button that only ever fails is worse than no button. */
          function refreshCallButtons(call) {
            if (!call) return;
            var sharing = call.sharing || "off";
            cameraButton.hidden = sharing !== "camera";
            startVideoButton.hidden = sharing === "camera";
            startVideoButton.textContent = sharing === "off" ? translate("Turn on video") : translate("Switch to camera");
            shareScreenButton.hidden = !screenShareSupported();
            shareNotesButton.hidden = !canvasShareSupported();
            shareScreenButton.textContent = sharing === "screen" ? translate("Stop sharing") : translate("Share screen");
            shareNotesButton.textContent = sharing === "notes" ? translate("Stop sharing") : translate("Share notes");
            shareScreenButton.classList.toggle("is-on", sharing === "screen");
            shareNotesButton.classList.toggle("is-on", sharing === "notes");
            if (sharing !== "notes") notesStopButton === null || notesStopButton === void 0 || notesStopButton.setAttribute("hidden", "");
          }

          /* Android can move a call between the loudspeaker and the earpiece; a
             browser cannot, so the button appears only on the phones that really have
             that switch. */
          function refreshSpeakerButton() {
            if (!speakerButton) return;
            var supported = callRouteSupported();
            speakerButton.hidden = !supported;
            if (!supported) return;
            speakerButton.textContent = speakerOn ? translate("Speaker") : translate("Earpiece");
            speakerButton.classList.toggle("is-on", speakerOn);
          }
          function openCallDialog(mode, stateText) {
            callUiMinimized = false;
            activeCall.mode = mode;
            refreshCallHeader();
            var isVoiceCall = mode !== "video";
            callDialog.classList.toggle("voice-mode", isVoiceCall);
            if (voiceStage) voiceStage.hidden = !isVoiceCall;
            if (voicePeerName) voicePeerName.textContent = activeCall.peerName || "Campus Connect member";
            if (voicePeerStatus) voicePeerStatus.textContent = stateText || "Connecting...";
            if (voiceAvatar) {
              voiceAvatar.replaceChildren();
              if (activeCall.peerAvatar) {
                var image = document.createElement("img");
                image.src = activeCall.peerAvatar;
                image.alt = "";
                voiceAvatar.appendChild(image);
              } else {
                voiceAvatar.textContent = (activeCall.peerName || "CC").trim().split(/\\s+/).map(part => part.charAt(0)).join("").slice(0, 2).toUpperCase() || "CC";
              }
            }
            refreshSpeakerButton();
            if (activeCall.connectedAt) startCallDuration(activeCall);else setCallStatus(stateText);
            if (miniCallBar) miniCallBar.hidden = true;
            if (!callDialog.open) callDialog.showModal();
            notifyCallUiState();
          }
          function minimizeActiveCall() {
            if (!activeCall || !miniCallBar) return;
            callUiMinimized = true;
            miniCallTitle.textContent = callTitle.textContent;
            miniCallStatus.textContent = callStatus.textContent || translate("Connected");
            miniCallBar.hidden = false;
            if (callDialog.open) callDialog.close();
            notifyCallUiState();
          }
          function restoreActiveCall() {
            if (!activeCall) return;
            callUiMinimized = false;
            miniCallBar.hidden = true;
            openCallDialog(activeCall.mode, callStatus.textContent || translate("Connected"));
          }
          function resetCallUI() {
            dialogIncoming = null;
            callUiMinimized = false;
            stopCallDuration();
            localVideo.srcObject = null;
            localVideo.style.display = "none";
            remoteVideo.srcObject = null;
            remoteAudio.srcObject = null;
            remoteVideo.style.display = "none";
            callDialog.classList.remove("voice-mode");
            if (voiceStage) voiceStage.hidden = true;
            cameraButton.hidden = false;
            microphoneButton.textContent = translate("Mute");
            cameraButton.textContent = translate("Camera");
            stopMeters();
            callNetworkLine.hidden = true;
            callNetworkLine.textContent = "";
            hideSoundChip();
            if (notesDialog !== null && notesDialog !== void 0 && notesDialog.open) notesDialog.close();
            if (callDialog.open) callDialog.close();
            if (miniCallBar) miniCallBar.hidden = true;
            if (incomingDialog.open) incomingDialog.close();
            notifyCallUiState();
          }

          /* What he is sending - himself, his screen, or his notes - goes in the same
             small window, so he never has to wonder what the other side is looking at. */
          function showOutgoingPicture(track) {
            localVideo.srcObject = track ? new MediaStream([track]) : null;
            localVideo.style.display = track ? "block" : "none";
          }
          function stopMeters() {
            localMeter === null || localMeter === void 0 || localMeter.stop();
            remoteMeter === null || remoteMeter === void 0 || remoteMeter.stop();
            localMeter = null;
            remoteMeter = null;
            callMeters.hidden = true;
            meterLocal.style.width = "0%";
            meterRemote.style.width = "0%";
          }

          /* Only when the student asked for it in the Calls menu: opening a WebAudio
             graph mid-call can move the phone's audio route, and a call that already
             works must not be touched to satisfy a meter. */
          function startMeters(call) {
            var _call$localStream, _call$localStream$get;
            if (!meterRequested() || !metersSupported()) {
              callMeters.hidden = true;
              return;
            }
            localMeter === null || localMeter === void 0 || localMeter.stop();
            remoteMeter === null || remoteMeter === void 0 || remoteMeter.stop();
            localMeter = null;
            remoteMeter = null;
            var mine = (_call$localStream = call.localStream) === null || _call$localStream === void 0 || (_call$localStream$get = _call$localStream.getAudioTracks) === null || _call$localStream$get === void 0 ? void 0 : _call$localStream$get.call(_call$localStream)[0];
            if (mine) localMeter = attachLevelMeter(meterLocal, new MediaStream([mine]));
            if (remoteAudio.srcObject) remoteMeter = attachLevelMeter(meterRemote, remoteAudio.srcObject);
            callMeters.hidden = !(localMeter || remoteMeter);
          }
          function startCallDuration(call) {
            if (!call) return;
            if (!call.connectedAt) call.connectedAt = Date.now();
            if (callDurationTimer) window.clearInterval(callDurationTimer);
            var update = () => {
              if (activeCall !== call) return;
              var elapsedSeconds = Math.max(0, Math.floor((Date.now() - call.connectedAt) / 1000));
              var display = `${String(Math.floor(elapsedSeconds / 60)).padStart(2, "0")}:${String(elapsedSeconds % 60).padStart(2, "0")}`;
              callStatus.textContent = display;
              if (voicePeerStatus) voicePeerStatus.textContent = "";
              if (miniCallStatus) miniCallStatus.textContent = display;
            };
            update();
            callDurationTimer = window.setInterval(update, 1000);
          }
          function stopCallDuration() {
            if (callDurationTimer) window.clearInterval(callDurationTimer);
            callDurationTimer = 0;
            callNetworkLine.hidden = true;
            callNetworkLine.textContent = "";
          }
          function showSoundChip() {
            if (remoteSoundChip) remoteSoundChip.hidden = false;
          }
          function hideSoundChip() {
            if (remoteSoundChip) remoteSoundChip.hidden = true;
          }
          function showSelfView(stream) {
            var _stream$getVideoTrack;
            var track = stream === null || stream === void 0 || (_stream$getVideoTrack = stream.getVideoTracks) === null || _stream$getVideoTrack === void 0 ? void 0 : _stream$getVideoTrack.call(stream)[0];
            if (!track || !incomingSelfView) return;
            incomingSelfView.srcObject = new MediaStream([track]);
            incomingSelfView.classList.add("visible");
            incomingSelfView.play().catch(() => {
              // Autoplay can be blocked; the avatar and name still carry the UI.
            });
          }
          function hideSelfView() {
            if (!incomingSelfView) return;
            incomingSelfView.srcObject = null;
            incomingSelfView.classList.remove("visible");
          }
          function logCall(call, outcome, durationMs) {
            if (!(call !== null && call !== void 0 && call.peerId)) return;
            addCallEntry(user.id, {
              peerId: call.peerId,
              peerName: call.peerName,
              mode: call.mode,
              outcome,
              direction: call.isCaller ? "out" : "in",
              at: Date.now(),
              durationMs
            });
          }
          function finishCall(statusText = "Call ended", outcome = null) {
            stopRingtone();
            void setCallProximity(false);
            void endCallRoute();
            /* The call is over, so the CPU it was borrowing goes back to the phone. */
            void holdCallWatch(false);
            hideSelfView();
            var previousCall = activeCall;
            activeCall = null;
            if (firebase && previousCall) stopFirebaseCallListener(previousCall.id);
            void setCallWatchActive(false);
            window.clearTimeout(previousCall === null || previousCall === void 0 ? void 0 : previousCall.answerTimer);
            window.clearTimeout(previousCall === null || previousCall === void 0 ? void 0 : previousCall.ringTimer);
            window.clearTimeout(previousCall === null || previousCall === void 0 ? void 0 : previousCall.graceTimer);
            window.clearTimeout(previousCall === null || previousCall === void 0 ? void 0 : previousCall.connectTimer);
            window.clearTimeout(previousCall === null || previousCall === void 0 ? void 0 : previousCall.iceRecoveryTimer);
            updateButtons();
            if (previousCall) {
              var durationMs = previousCall.connectedAt ? Math.max(0, Date.now() - previousCall.connectedAt) : 0;
              logCall(previousCall, outcome || (durationMs > 0 ? "ended" : previousCall.isCaller ? "unanswered" : "missed"), durationMs);
            }
            if (previousCall !== null && previousCall !== void 0 && previousCall.peerConnection) {
              previousCall.peerConnection.onicecandidate = null;
              previousCall.peerConnection.ontrack = null;
              previousCall.peerConnection.close();
            }
            // A screen left capturing after the call is a phone that says it is
            // still being watched.
            releaseCallMedia(previousCall);
            // The local stream is the session's warm mic/camera stream: keep its
            // tracks alive so iOS does not re-ask for permission on the next call.
            resetCallUI();
            if (statusText) {
              setCallStatus(statusText);
              showNotice(statusText);
            }
          }

          /* A voice note or a story left playing behind the call keeps feeding the
             speaker, and the microphone feeds it straight back to the other student.
             The call owns the audio channel, so everything else stops. */
          function pauseOtherMedia() {
            stopVoicePlayback();
            document.querySelectorAll("video, audio").forEach(media => {
              if (media === remoteAudio || media === remoteVideo || media === localVideo) return;
              if (!media.paused) media.pause();
            });
          }
          function callIceServers() {
            return _callIceServers.apply(this, arguments);
          }
          function _callIceServers() {
            _callIceServers = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
              var fallback, _t;
              return _regenerator().w(function (_context7) {
                while (1) switch (_context7.p = _context7.n) {
                  case 0:
                    fallback = getIceServers();
                    if (!firebase) {
                      _context7.n = 1;
                      break;
                    }
                    return _context7.a(2, fallback);
                  case 1:
                    _context7.p = 1;
                    _context7.n = 2;
                    return fetchCallIceServers(supabase, fallback);
                  case 2:
                    return _context7.a(2, _context7.v);
                  case 3:
                    _context7.p = 3;
                    _t = _context7.v;
                    // Calls can still use direct STUN while the relay service is being
                    // configured or temporarily unavailable. The failure UI then says
                    // clearly that a relay could not be reached.
                    console.warn("Temporary call relay credentials are unavailable; trying direct connectivity.", _t);
                    return _context7.a(2, fallback);
                }
              }, _callee7, null, [[1, 3]]);
            }));
            return _callIceServers.apply(this, arguments);
          }
          function createPeerConnection(call = activeCall) {
            var connection = new RTCPeerConnection({
              iceServers: (call === null || call === void 0 ? void 0 : call.iceServers) || getIceServers(),
              /* One port for the whole call, because a campus network that blocks
                 the extra ports a non-bundled call opens is a network that blocks
                 the call. The small candidate pool is gathered before the offer is
                 even sent, so a phone on a slow bundle is not still hunting for an
                 address while the other student waits on "Connecting...". */
              bundlePolicy: "max-bundle",
              rtcpMuxPolicy: "require",
              iceCandidatePoolSize: 4
            });
            call.peerConnection = connection;
            connection.onicecandidate = event => {
              // A candidate for a call we already left must not be sent to the
              // student we were just talking to.
              if (!event.candidate || activeCall !== call) return;
              sendSignal(call.peerId, call.id, "ice", event.candidate.toJSON()).catch(error => {
                console.error("Could not send call network information:", error);
                setCallStatus(`Call connection error: ${error.message}`);
              });
            };
            connection.ontrack = event => {
              if (activeCall !== call) return;
              var stream = event.streams[0] || new MediaStream([event.track]);
              var audioTracks = stream.getAudioTracks();
              var videoTracks = stream.getVideoTracks();
              /* A renegotiated call delivers its video in a second event. Wiping
                 the audio slot because that event carries no audio track is how a
                 picture would kill the voice, so each side is only ever replaced
                 with something of its own kind. */
              if (audioTracks.length) {
                remoteAudio.srcObject = new MediaStream(audioTracks);
                remoteAudio.play().catch(error => {
                  console.warn("Remote call audio could not start automatically:", error);
                  showSoundChip();
                });
                startMeters(call);
              }
              if (videoTracks.length) {
                remoteVideo.srcObject = new MediaStream(videoTracks);
                call.mode = "video";
                void setCallProximity(false);
              }
              remoteVideo.style.display = call.mode === "video" && videoTracks.length ? "block" : "none";
              refreshCallHeader(call);
            };
            connection.onconnectionstatechange = () => {
              if (activeCall !== call) return;
              if (connection.connectionState === "connected") {
                window.clearTimeout(call.answerTimer);
                window.clearTimeout(call.connectTimer);
                window.clearTimeout(call.ringTimer);
                window.clearTimeout(call.graceTimer);
                window.clearTimeout(call.iceRecoveryTimer);
                call.iceRecoveryTimer = 0;
                if (!call.connectedAt) call.connectedAt = Date.now();
                pauseOtherMedia();
                startCallDuration(call);
                void setCallProximity(call.mode !== "video" && !speakerOn);
                startMeters(call);
                refreshCallHeader(call);
                // Keep the current conversation available after answering.
                // The compact bar returns to the full controls when tapped.
                if (Capacitor.isNativePlatform()) minimizeActiveCall();
              } else if (connection.connectionState === "failed") {
                /* Both phones can still read each other's rows in the database,
                   so a dead media path is a routing problem rather than a person
                   problem. A new set of addresses is tried before anybody is
                   told the call is over. */
                if (!restartCallPath(call, connection)) {
                  void endCall(describeMediaFailure(), "failed", "no-connection");
                }
              } else if (connection.connectionState === "disconnected") {
                callNetworkLine.hidden = true;
                callNetworkLine.textContent = "";
                armIceRecovery(call, connection);
              }
            };
            var _iterator8 = _createForOfIteratorHelper(call.localStream.getTracks()),
              _step8;
            try {
              for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
                var track = _step8.value;
                var sender = connection.addTrack(track, call.localStream);
                if (track.kind === "video") {
                  call.videoSender = sender;
                } else {
                  /* The SDP line only says what this side can receive. Chrome will
                     still encode the microphone at its own rate until the sender is
                     told the budget as well, which is the half that travels. */
                  applyAudioBudget(sender);
                }
              }
            } catch (err) {
              _iterator8.e(err);
            } finally {
              _iterator8.f();
            }
            return connection;
          }

          /* Candidates pile up while the phone is still ringing, and by the time the
             answer lands some of them are stale. One unusable address is worth
             nothing next to the whole call, so each is tried on its own. */
          function flushPendingCandidates() {
            return _flushPendingCandidates.apply(this, arguments);
          }
          function _flushPendingCandidates() {
            _flushPendingCandidates = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
              var call, connection, pending, _iterator10, _step10, candidate, _t2, _t3;
              return _regenerator().w(function (_context8) {
                while (1) switch (_context8.p = _context8.n) {
                  case 0:
                    call = activeCall;
                    connection = call === null || call === void 0 ? void 0 : call.peerConnection;
                    if (connection) {
                      _context8.n = 1;
                      break;
                    }
                    return _context8.a(2);
                  case 1:
                    pending = call.pendingCandidates.splice(0);
                    _iterator10 = _createForOfIteratorHelper(pending);
                    _context8.p = 2;
                    _iterator10.s();
                  case 3:
                    if ((_step10 = _iterator10.n()).done) {
                      _context8.n = 8;
                      break;
                    }
                    candidate = _step10.value;
                    _context8.p = 4;
                    _context8.n = 5;
                    return connection.addIceCandidate(candidate);
                  case 5:
                    _context8.n = 7;
                    break;
                  case 6:
                    _context8.p = 6;
                    _t2 = _context8.v;
                    console.warn("Ignoring one stale call network address:", _t2);
                  case 7:
                    _context8.n = 3;
                    break;
                  case 8:
                    _context8.n = 10;
                    break;
                  case 9:
                    _context8.p = 9;
                    _t3 = _context8.v;
                    _iterator10.e(_t3);
                  case 10:
                    _context8.p = 10;
                    _iterator10.f();
                    return _context8.f(10);
                  case 11:
                    return _context8.a(2);
                }
              }, _callee8, null, [[4, 6], [2, 9, 10, 11]]);
            }));
            return _flushPendingCandidates.apply(this, arguments);
          }
          /* A call never gets to choose the network the phone is on. Wi-Fi becomes the
             data bundle, the route the two phones picked stops existing, and the only
             way back is to throw that route away: ask for a fresh set of addresses and
             offer them to the other phone on the same call id. The far side already
             treats an offer for a live call as a mid-call change rather than a new
             ring, so nothing new has to be taught to either phone. */
          function restartAllowed(call) {
            return Boolean(call) && (call.iceRestarts || 0) < ICE_RESTART_LIMIT;
          }
          function restartCallPath(call, connection) {
            if (activeCall !== call || !connection || call.negotiating) return false;
            if (!restartAllowed(call)) return false;
            call.iceRestarts = (call.iceRestarts || 0) + 1;
            window.clearTimeout(call.iceRecoveryTimer);
            call.iceRecoveryTimer = 0;
            try {
              connection.restartIce();
            } catch (_unused17) {
              /* A WebView old enough to lack restartIce still gets the new offer
                 below, which is the half that actually carries the addresses. */
            }
            setCallStatus(translate("Your network changed. Finding a new path for the call..."));
            // The path is only worth chasing for as long as the first one was.
            window.clearTimeout(call.connectTimer);
            call.connectTimer = window.setTimeout(() => {
              if (activeCall !== call || connection.connectionState === "connected") return;
              void endCall(describeMediaFailure(), "failed", "no-connection");
            }, CONNECT_DEADLINE_MS);
            void renegotiate(call).catch(error => {
              console.warn("Could not put the call on a new network path:", error);
              /* The new addresses never left this phone, so the description they
                 were carried in is thrown away and a fresh set is gathered for the
                 next try. Left alone, the second attempt would offer a description
                 the other phone has already seen, and both tries would die for the
                 same reason the first one did. */
              if (activeCall !== call || connection.connectionState === "connected") return;
              try {
                connection.restartIce();
              } catch (_unused18) {
                /* A WebView old enough to lack restartIce still gets a new offer
                   on the next attempt, which is the half that matters. */
              }
            });
            return true;
          }
          function armIceRecovery(call, connection) {
            if (call.iceRecoveryTimer || !restartAllowed(call)) {
              if (!restartAllowed(call) && connection.connectionState !== "connected") {
                void endCall(translate("The call dropped. The two phones lost each other's network."), "failed", "no-connection");
              }
              return;
            }
            call.iceRecoveryTimer = window.setTimeout(() => {
              call.iceRecoveryTimer = 0;
              if (activeCall !== call) return;
              // A route that healed on its own needs nothing from us.
              if (["connected", "connecting", "new"].includes(connection.connectionState)) return;
              if (!restartCallPath(call, connection)) {
                void endCall(translate("The call dropped. The two phones lost each other's network."), "failed", "no-connection");
              }
            }, ICE_RECOVERY_MS);
          }

          // The microphone is granted on its own first, so a blocked camera can only
          // ever downgrade the call to audio instead of killing it.
          /* A refusal the phone itself can undo gets one tap that opens exactly the
             right settings screen, so nobody has to walk through menus from memory. */
          function armSettingsShortcut(message, error) {
            var notice = document.getElementById("calls-notice");
            if (!notice) {
              showNotice(message, true);
              return;
            }
            if (!canOpenPhoneSettings(error)) {
              notice.onclick = null;
              showNotice(message, true);
              return;
            }
            showNotice(`${message} ${translate("Tap this message to open your phone's settings.")}`, true);
            notice.onclick = () => {
              notice.onclick = null;
              void openMediaSettings();
            };
          }

          /* The phone and the WebView can disagree: Android says recording is allowed
             and the page still gets a refusal. When the phone agrees, asking once
             more is exactly what a restart would have fixed, so the app does it
             itself instead of blaming the student's device. */
          function getCallStream(_x15) {
            return _getCallStream.apply(this, arguments);
          }
          function _getCallStream() {
            _getCallStream = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(mode) {
              var _t4, _t5;
              return _regenerator().w(function (_context9) {
                while (1) switch (_context9.p = _context9.n) {
                  case 0:
                    _context9.p = 0;
                    _context9.n = 1;
                    return openCallStream(mode);
                  case 1:
                    return _context9.a(2, _context9.v);
                  case 2:
                    _context9.p = 2;
                    _t4 = _context9.v;
                    if (!((_t4 === null || _t4 === void 0 ? void 0 : _t4.name) !== "NotAllowedError" || (_t4 === null || _t4 === void 0 ? void 0 : _t4.device) !== "microphone")) {
                      _context9.n = 3;
                      break;
                    }
                    throw _t4;
                  case 3:
                    _context9.n = 4;
                    return deviceAllowed("microphone");
                  case 4:
                    _t5 = _context9.v;
                    if (!(_t5 !== true)) {
                      _context9.n = 5;
                      break;
                    }
                    throw _t4;
                  case 5:
                    stopWarmStream();
                    _context9.n = 6;
                    return openCallStream(mode);
                  case 6:
                    return _context9.a(2, _context9.v);
                }
              }, _callee9, null, [[0, 2]]);
            }));
            return _getCallStream.apply(this, arguments);
          }
          function openCallStream(_x16) {
            return _openCallStream.apply(this, arguments);
          }
          function _openCallStream() {
            _openCallStream = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(mode) {
              var call;
              return _regenerator().w(function (_context0) {
                while (1) switch (_context0.n) {
                  case 0:
                    _context0.n = 1;
                    return grantCallStream(mode);
                  case 1:
                    call = _context0.v;
                    if (call.cameraBlocked) {
                      armSettingsShortcut(`Camera was blocked, so this call started as audio only. ${permissionHint(call.cameraBlocked)}`, call.cameraBlocked);
                    }
                    return _context0.a(2, call);
                }
              }, _callee0);
            }));
            return _openCallStream.apply(this, arguments);
          }
          /* Remembered on the call rather than looked up each time: after a track is
             replaced with nothing the sender still exists, and that sender is what a
             later picture has to be handed back to. */
          function primeCallMedia(call, stream, mode) {
            call.localStream = stream;
            call.outgoingTrack = mode === "video" ? stream.getVideoTracks()[0] || null : null;
            call.sharing = call.outgoingTrack ? "camera" : "off";
            call.videoSender = null;
            call.negotiating = false;
            /* The native voice route was enabled before opening this microphone. */
            /* As soon as this phone owns a microphone the call is real, and a real call
               has to survive the screen going dark: Android suspends a sleeping phone,
               and the call's audio starves with it. Held until finishCall gives it back. */
            void holdCallWatch(true);
            void setCallWatchActive(true, mode);
            refreshSpeakerButton();
          }
          function renegotiate(_x17) {
            return _renegotiate.apply(this, arguments);
          }
          function _renegotiate() {
            _renegotiate = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(call) {
              var connection, offer, _t6;
              return _regenerator().w(function (_context1) {
                while (1) switch (_context1.p = _context1.n) {
                  case 0:
                    connection = call.peerConnection;
                    call.negotiating = true;
                    // A peer who never replies must not leave this phone deaf to his own
                    // next attempt.
                    window.setTimeout(() => {
                      if (activeCall === call) call.negotiating = false;
                    }, 15000);
                    _context1.p = 1;
                    _context1.n = 2;
                    return connection.createOffer();
                  case 2:
                    offer = _context1.v;
                    _context1.n = 3;
                    return connection.setLocalDescription(lowLatencyAudio(offer));
                  case 3:
                    _context1.n = 4;
                    return sendSignal(call.peerId, call.id, "offer", connection.localDescription.toJSON());
                  case 4:
                    _context1.n = 6;
                    break;
                  case 5:
                    _context1.p = 5;
                    _t6 = _context1.v;
                    call.negotiating = false;
                    throw _t6;
                  case 6:
                    return _context1.a(2);
                }
              }, _callee1, null, [[1, 5]]);
            }));
            return _renegotiate.apply(this, arguments);
          }
          /* One video slot per call. Filling it later - camera, screen or notes - is a
             track swap when the slot already exists, and one renegotiation when the
             call started as a voice call. Both ride the offer and answer rows the
             database already allows, so nobody has to run new SQL to be seen. */
          function swapOutgoingVideo(_x18, _x19, _x20) {
            return _swapOutgoingVideo.apply(this, arguments);
          }
          function _swapOutgoingVideo() {
            _swapOutgoingVideo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(call, track, source) {
              var connection, previous, previousSource, needsOffer, _iterator11, _step11, stale;
              return _regenerator().w(function (_context10) {
                while (1) switch (_context10.n) {
                  case 0:
                    connection = call.peerConnection;
                    if (connection) {
                      _context10.n = 1;
                      break;
                    }
                    return _context10.a(2, false);
                  case 1:
                    previous = call.outgoingTrack;
                    previousSource = call.sharing;
                    needsOffer = false;
                    if (!call.videoSender) {
                      _context10.n = 3;
                      break;
                    }
                    _context10.n = 2;
                    return call.videoSender.replaceTrack(track);
                  case 2:
                    _context10.n = 4;
                    break;
                  case 3:
                    if (track) {
                      call.videoSender = connection.addTrack(track, call.localStream);
                      needsOffer = true;
                    }
                  case 4:
                    if (track) {
                      _iterator11 = _createForOfIteratorHelper(call.localStream.getVideoTracks());
                      try {
                        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
                          stale = _step11.value;
                          if (stale !== track) call.localStream.removeTrack(stale);
                        }
                      } catch (err) {
                        _iterator11.e(err);
                      } finally {
                        _iterator11.f();
                      }
                      if (!call.localStream.getVideoTracks().includes(track)) {
                        call.localStream.addTrack(track);
                      }
                      call.mode = "video";
                      void setCallProximity(false);
                    }
                    call.outgoingTrack = track;
                    call.sharing = track ? source : "off";
                    // The camera belongs to the session's warm grant and must outlive the
                    // call; a screen or a canvas is ours and stops the moment he switches.
                    if (previous && previous !== track && previousSource !== "camera") previous.stop();
                    showOutgoingPicture(track);
                    refreshCallHeader(call);
                    if (!needsOffer) {
                      _context10.n = 5;
                      break;
                    }
                    _context10.n = 5;
                    return renegotiate(call);
                  case 5:
                    return _context10.a(2, true);
                }
              }, _callee10);
            }));
            return _swapOutgoingVideo.apply(this, arguments);
          }
          function notesVideoTrack() {
            if (!whiteboard) whiteboard = createWhiteboard(notesCanvas);
            if (!notesTrack || notesTrack.readyState !== "live") notesTrack = whiteboard.videoTrack();
            return notesTrack;
          }
          function shareSource(_x21) {
            return _shareSource.apply(this, arguments);
          }
          function _shareSource() {
            _shareSource = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(source) {
              var call, track, _t7, _t8, _t9;
              return _regenerator().w(function (_context11) {
                while (1) switch (_context11.p = _context11.n) {
                  case 0:
                    call = activeCall;
                    if (call !== null && call !== void 0 && call.peerConnection) {
                      _context11.n = 1;
                      break;
                    }
                    return _context11.a(2);
                  case 1:
                    _context11.p = 1;
                    if (!(source === "camera")) {
                      _context11.n = 4;
                      break;
                    }
                    _t7 = swapOutgoingVideo;
                    _t8 = call;
                    _context11.n = 2;
                    return grantCameraTrack();
                  case 2:
                    _context11.n = 3;
                    return _t7(_t8, _context11.v, "camera");
                  case 3:
                    return _context11.a(2);
                  case 4:
                    if (!(source === "screen")) {
                      _context11.n = 7;
                      break;
                    }
                    _context11.n = 5;
                    return grantScreenTrack();
                  case 5:
                    track = _context11.v;
                    _context11.n = 6;
                    return swapOutgoingVideo(call, track, "screen");
                  case 6:
                    // He can also stop from the browser's own picker.
                    track.addEventListener("ended", () => {
                      if (activeCall === call && call.sharing === "screen") {
                        void swapOutgoingVideo(call, null, "off").catch(() => {});
                      }
                    });
                    return _context11.a(2);
                  case 7:
                    if (!(source === "notes")) {
                      _context11.n = 9;
                      break;
                    }
                    // Shown first: a hidden canvas has no size, and a board captured
                    // at one pixel would reach the other side as a blank dot.
                    notesDialog === null || notesDialog === void 0 || notesDialog.showModal();
                    if (!whiteboard) whiteboard = createWhiteboard(notesCanvas);
                    whiteboard.resize();
                    _context11.n = 8;
                    return swapOutgoingVideo(call, notesVideoTrack(), "notes");
                  case 8:
                    notesStopButton === null || notesStopButton === void 0 || notesStopButton.removeAttribute("hidden");
                    return _context11.a(2);
                  case 9:
                    if (!(source === "off")) {
                      _context11.n = 11;
                      break;
                    }
                    _context11.n = 10;
                    return swapOutgoingVideo(call, null, "off");
                  case 10:
                    if (notesDialog !== null && notesDialog !== void 0 && notesDialog.open) notesDialog.close();
                  case 11:
                    _context11.n = 13;
                    break;
                  case 12:
                    _context11.p = 12;
                    _t9 = _context11.v;
                    console.error("Could not change what the call sends:", _t9);
                    showNotice(`${translate("That picture did not open on this phone.")} ${permissionHint(_t9)}`, true);
                  case 13:
                    return _context11.a(2);
                }
              }, _callee11, null, [[1, 12]]);
            }));
            return _shareSource.apply(this, arguments);
          }
          function releaseCallMedia(call) {
            if (!call) return;
            if (call.outgoingTrack && call.sharing !== "camera") call.outgoingTrack.stop();
            if (call.sharing === "notes") notesTrack = null;
            call.outgoingTrack = null;
            call.videoSender = null;
            call.sharing = "off";
          }

          /* Both phones can tap the same button at the same moment. The student who
             dialled is the impolite one: his own offer stands and the second one is
             dropped, which is the classic answer to negotiation glare. */
          function answerUpgradeOffer(_x22) {
            return _answerUpgradeOffer.apply(this, arguments);
          }
          function _answerUpgradeOffer() {
            _answerUpgradeOffer = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(signal) {
              var call, connection, answer;
              return _regenerator().w(function (_context12) {
                while (1) switch (_context12.n) {
                  case 0:
                    call = activeCall;
                    connection = call.peerConnection;
                    if (connection) {
                      _context12.n = 1;
                      break;
                    }
                    /* This side is still ringing and has no connection to answer with
                       yet. Dropping the offer on the floor is how a call that changed
                       network before the pickup would then be answered with the old
                       addresses: the newest offer is the one the caller is still on, so
                       it replaces the one this phone is holding for the tap. */
                    if (!call.isCaller && call.peerId === signal.sender_id) {
                      call.pendingOffer = signal.payload;
                    }
                    return _context12.a(2);
                  case 1:
                    if (!(call.negotiating && call.isCaller)) {
                      _context12.n = 2;
                      break;
                    }
                    return _context12.a(2);
                  case 2:
                    call.negotiating = false;
                    _context12.n = 3;
                    return connection.setRemoteDescription(lowLatencyAudio(signal.payload));
                  case 3:
                    _context12.n = 4;
                    return flushPendingCandidates();
                  case 4:
                    _context12.n = 5;
                    return connection.createAnswer();
                  case 5:
                    answer = _context12.v;
                    _context12.n = 6;
                    return connection.setLocalDescription(lowLatencyAudio(answer));
                  case 6:
                    _context12.n = 7;
                    return sendSignal(call.peerId, call.id, "answer", connection.localDescription.toJSON());
                  case 7:
                    return _context12.a(2);
                }
              }, _callee12);
            }));
            return _answerUpgradeOffer.apply(this, arguments);
          }
          function startCall(_x23) {
            return _startCall.apply(this, arguments);
          }
          function _startCall() {
            _startCall = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(mode) {
              var _navigator$mediaDevic2;
              var _yield$Promise$all, _yield$Promise$all2, call, iceServers, stream, connection, offer, _t0;
              return _regenerator().w(function (_context13) {
                while (1) switch (_context13.p = _context13.n) {
                  case 0:
                    if (!(!selectedStudent || activeCall)) {
                      _context13.n = 1;
                      break;
                    }
                    return _context13.a(2);
                  case 1:
                    if (!(!subscribed && !pollingReady)) {
                      _context13.n = 3;
                      break;
                    }
                    _context13.n = 2;
                    return sweepMissedSignals();
                  case 2:
                    if (!subscribed) subscribeToCalls();
                    if (!(!subscribed && !pollingReady)) {
                      _context13.n = 3;
                      break;
                    }
                    scheduleResubscribe();
                    showNotice([translate("Calls are not ready yet."), signalingProblem].filter(Boolean).join(" "), true);
                    return _context13.a(2);
                  case 3:
                    if ((_navigator$mediaDevic2 = navigator.mediaDevices) !== null && _navigator$mediaDevic2 !== void 0 && _navigator$mediaDevic2.getUserMedia) {
                      _context13.n = 4;
                      break;
                    }
                    showNotice(Capacitor.isNativePlatform() ? "This installed app has no camera or microphone access at all. Reinstall Campus Connect and allow both when it asks." : "Calls need camera/microphone access on HTTPS or localhost.", true);
                    return _context13.a(2);
                  case 4:
                    setCallStatus("Requesting microphone and camera access...");
                    _context13.p = 5;
                    _context13.n = 6;
                    return beginCallRoute({
                      speaker: speakerOn
                    });
                  case 6:
                    _context13.n = 7;
                    return Promise.all([getCallStream(mode), callIceServers()]);
                  case 7:
                    _yield$Promise$all = _context13.v;
                    _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 2);
                    call = _yield$Promise$all2[0];
                    iceServers = _yield$Promise$all2[1];
                    stream = call.stream;
                    mode = call.mode;
                    activeCall = {
                      id: crypto.randomUUID(),
                      peerId: selectedStudent.id,
                      peerName: selectedStudent.full_name || selectedStudent.username || "Student",
                      mode,
                      isCaller: true,
                      iceServers,
                      localStream: stream,
                      peerConnection: null,
                      pendingOffer: null,
                      pendingCandidates: []
                    };
                    primeCallMedia(activeCall, stream, mode);
                    updateButtons();
                    showOutgoingPicture(activeCall.outgoingTrack);
                    remoteVideo.style.display = mode === "video" ? "block" : "none";
                    openCallDialog(mode, `Calling ${activeCall.peerName}...`);
                    connection = createPeerConnection(activeCall);
                    _context13.n = 8;
                    return connection.createOffer();
                  case 8:
                    offer = _context13.v;
                    _context13.n = 9;
                    return connection.setLocalDescription(lowLatencyAudio(offer));
                  case 9:
                    _context13.n = 10;
                    return sendSignal(activeCall.peerId, activeCall.id, "offer", connection.localDescription.toJSON());
                  case 10:
                    /* The offer rides on realtime, which a shut phone never sees. This
                       is the only thing that can make the other phone ring at all. */
                    if (firebase) {
                      void announceFirebasePush({
                        toUser: activeCall.peerId,
                        kind: "call",
                        callId: activeCall.id
                      });
                    } else {
                      void announcePush(supabase, {
                        toUser: activeCall.peerId,
                        kind: "call",
                        title: `${activeCall.peerName} ${translate("is calling")}`,
                        text: mode === "video" ? translate("Video call") : translate("Voice call"),
                        thread: activeCall.peerId,
                        call: activeCall.id,
                        video: mode === "video"
                      });
                    }
                    activeCall.answerTimer = window.setTimeout(() => {
                      var _activeCall$peerConne;
                      if (!activeCall || ((_activeCall$peerConne = activeCall.peerConnection) === null || _activeCall$peerConne === void 0 ? void 0 : _activeCall$peerConne.connectionState) === "connected") return;
                      void endCall(translate("No answer. The student may be offline or away from the app."), "unanswered", "no-answer");
                    }, CALL_ANSWER_TIMEOUT_MS);
                    _context13.n = 12;
                    break;
                  case 11:
                    _context13.p = 11;
                    _t0 = _context13.v;
                    console.error("Could not start call:", _t0);
                    finishCall("");
                    // A refused device must not stay "warm": the next call has to ask
                    // again so a permission allowed in Settings takes effect.
                    stopWarmStream();
                    armSettingsShortcut(`Could not start call: ${permissionHint(_t0)}`, _t0);
                  case 12:
                    return _context13.a(2);
                }
              }, _callee13, null, [[5, 11]]);
            }));
            return _startCall.apply(this, arguments);
          }
          function acceptCall() {
            return _acceptCall.apply(this, arguments);
          }
          function _acceptCall() {
            _acceptCall = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
              var call, answerSent, stage, _yield$Promise$all3, _yield$Promise$all4, media, iceServers, offer, connection, answer, _t1;
              return _regenerator().w(function (_context14) {
                while (1) switch (_context14.p = _context14.n) {
                  case 0:
                    call = activeCall;
                    if (call !== null && call !== void 0 && call.pendingOffer) {
                      _context14.n = 1;
                      break;
                    }
                    return _context14.a(2);
                  case 1:
                    stopRingtone();
                    window.clearTimeout(call.ringTimer);
                    window.clearTimeout(call.graceTimer);
                    pendingIncoming = null;
                    dialogIncoming = null;
                    endAndAcceptButton.hidden = true;
                    hideSelfView();

                    // Once the answer has left this phone the caller knows he was picked up.
                    // From that point on a failure is "it did not connect", never "declined".
                    answerSent = false;
                    stage = "microphone";
                    _context14.p = 2;
                    // Cover the chat page immediately when Answer is tapped. Waiting
                    // for Android's microphone prompt first can leave the discussion
                    // visible on the lock screen while media permission is acquired.
                    openCallDialog(call.mode, translate("Connecting..."));
                    _context14.n = 3;
                    return beginCallRoute({
                      speaker: speakerOn
                    });
                  case 3:
                    _context14.n = 4;
                    return Promise.all([getCallStream(call.mode), callIceServers()]);
                  case 4:
                    _yield$Promise$all3 = _context14.v;
                    _yield$Promise$all4 = _slicedToArray(_yield$Promise$all3, 2);
                    media = _yield$Promise$all4[0];
                    iceServers = _yield$Promise$all4[1];
                    if (!(activeCall !== call)) {
                      _context14.n = 5;
                      break;
                    }
                    return _context14.a(2);
                  case 5:
                    call.mode = media.mode;
                    call.iceServers = iceServers;
                    if (!(activeCall !== call)) {
                      _context14.n = 6;
                      break;
                    }
                    return _context14.a(2);
                  case 6:
                    primeCallMedia(call, media.stream, media.mode);
                    showOutgoingPicture(call.outgoingTrack);
                    offer = call.pendingOffer;
                    call.pendingOffer = null;
                    incomingDialog.close();
                    openCallDialog(media.mode, translate("Connecting..."));
                    connection = createPeerConnection(call);
                    stage = "call details";
                    _context14.n = 7;
                    return connection.setRemoteDescription(lowLatencyAudio(offer));
                  case 7:
                    stage = "network addresses";
                    _context14.n = 8;
                    return flushPendingCandidates();
                  case 8:
                    stage = "your answer";
                    _context14.n = 9;
                    return connection.createAnswer();
                  case 9:
                    answer = _context14.v;
                    _context14.n = 10;
                    return connection.setLocalDescription(lowLatencyAudio(answer));
                  case 10:
                    stage = "sending your answer";
                    _context14.n = 11;
                    return sendSignal(call.peerId, call.id, "answer", connection.localDescription.toJSON());
                  case 11:
                    answerSent = true;
                    if (!(activeCall !== call)) {
                      _context14.n = 12;
                      break;
                    }
                    return _context14.a(2);
                  case 12:
                    // Whoever called may have hung up while we were answering. Without a
                    // deadline here the screen sits on "Connecting..." to nobody.
                    call.connectTimer = window.setTimeout(() => {
                      var _activeCall$peerConne2;
                      if ((activeCall === null || activeCall === void 0 || (_activeCall$peerConne2 = activeCall.peerConnection) === null || _activeCall$peerConne2 === void 0 ? void 0 : _activeCall$peerConne2.connectionState) === "connected") return;
                      finishCall(translate("The other student is no longer on the call"), "missed");
                    }, CONNECT_DEADLINE_MS);
                    _context14.n = 16;
                    break;
                  case 13:
                    _context14.p = 13;
                    _t1 = _context14.v;
                    console.error("Could not accept call:", _t1);
                    stopWarmStream();
                    if (!answerSent) {
                      _context14.n = 14;
                      break;
                    }
                    void endCall(translate("You answered, but the call could not connect."), "failed", "no-connection");
                    _context14.n = 15;
                    break;
                  case 14:
                    if (!(activeCall === call)) {
                      _context14.n = 15;
                      break;
                    }
                    _context14.n = 15;
                    return reportCannotAnswer(_t1);
                  case 15:
                    armSettingsShortcut(`Could not accept call at ${stage}: ${permissionHint(_t1)}`, _t1);
                  case 16:
                    return _context14.a(2);
                }
              }, _callee14, null, [[2, 13]]);
            }));
            return _acceptCall.apply(this, arguments);
          }
          /* He pressed Accept and the phone could not open a microphone or a camera
             for it. That is a failure on this side, not a refusal, so the caller is
             told why instead of being told "declined". */
          function reportCannotAnswer(_x24) {
            return _reportCannotAnswer.apply(this, arguments);
          }
          function _reportCannotAnswer() {
            _reportCannotAnswer = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(error) {
              var call, _t10;
              return _regenerator().w(function (_context15) {
                while (1) switch (_context15.p = _context15.n) {
                  case 0:
                    call = activeCall;
                    if (call) {
                      _context15.n = 1;
                      break;
                    }
                    return _context15.a(2);
                  case 1:
                    _context15.p = 1;
                    _context15.n = 2;
                    return sendSignal(call.peerId, call.id, "end", {
                      reason: "cannot-answer",
                      device: (error === null || error === void 0 ? void 0 : error.device) || ""
                    });
                  case 2:
                    _context15.n = 4;
                    break;
                  case 3:
                    _context15.p = 3;
                    _t10 = _context15.v;
                    console.error("Could not report the failed answer:", _t10);
                  case 4:
                    _context15.p = 4;
                    finishCall(translate("Could not answer the call."), "failed");
                    return _context15.f(4);
                  case 5:
                    return _context15.a(2);
                }
              }, _callee15, null, [[1, 3, 4, 5]]);
            }));
            return _reportCannotAnswer.apply(this, arguments);
          }
          function declineCall() {
            return _declineCall.apply(this, arguments);
          }
          function _declineCall() {
            _declineCall = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(kind = "reject") {
              var call, _t11;
              return _regenerator().w(function (_context16) {
                while (1) switch (_context16.p = _context16.n) {
                  case 0:
                    if (activeCall) {
                      _context16.n = 1;
                      break;
                    }
                    return _context16.a(2);
                  case 1:
                    call = activeCall;
                    _context16.p = 2;
                    _context16.n = 3;
                    return sendSignal(call.peerId, call.id, kind);
                  case 3:
                    _context16.n = 5;
                    break;
                  case 4:
                    _context16.p = 4;
                    _t11 = _context16.v;
                    console.error("Could not send call response:", _t11);
                    showNotice(`Could not send call response: ${_t11.message}`, true);
                  case 5:
                    _context16.p = 5;
                    finishCall(kind === "reject" ? "Call declined" : "Call ended", "declined");
                    return _context16.f(5);
                  case 6:
                    return _context16.a(2);
                }
              }, _callee16, null, [[2, 4, 5, 6]]);
            }));
            return _declineCall.apply(this, arguments);
          } // The `end` row already exists in the database, so why the call stopped
          // rides in its JSON payload instead of needing a new signal kind.
          function endCall() {
            return _endCall.apply(this, arguments);
          }
          function _endCall() {
            _endCall = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(statusText = "Call ended", outcome = null, reason = "") {
              var call, announced, tooLate;
              return _regenerator().w(function (_context17) {
                while (1) switch (_context17.p = _context17.n) {
                  case 0:
                    if (activeCall) {
                      _context17.n = 1;
                      break;
                    }
                    return _context17.a(2);
                  case 1:
                    call = activeCall;
                    announced = sendSignal(call.peerId, call.id, "end", reason ? {
                      reason
                    } : {}).catch(error => {
                      console.error("Could not notify the other student that the call ended:", error);
                      showNotice(`Call ended locally, but the other student may not be notified: ${error.message}`, true);
                    });
                    tooLate = new Promise(resolve => {
                      window.setTimeout(resolve, END_SIGNAL_WAIT_MS);
                    });
                    _context17.p = 2;
                    _context17.n = 3;
                    return Promise.race([announced, tooLate]);
                  case 3:
                    _context17.p = 3;
                    finishCall(statusText, outcome);
                    return _context17.f(3);
                  case 4:
                    return _context17.a(2);
                }
              }, _callee17, null, [[2,, 3, 4]]);
            }));
            return _endCall.apply(this, arguments);
          }
          function handleSignal(_x25) {
            return _handleSignal.apply(this, arguments);
          }
          function _handleSignal() {
            _handleSignal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(signal) {
              var offeredAt, _activeCall$peerConne3, _signal$payload, _signal$payload2, _signal$payload3, mode, incoming, _borrowCallStream, _borrowCallStream2, profileLookup, _activeCall$peerConne5, _signal$payload4, reason, name, _t12, _t13, _t14;
              return _regenerator().w(function (_context18) {
                while (1) switch (_context18.p = _context18.n) {
                  case 0:
                    if (rememberSignal(signal.id)) {
                      _context18.n = 1;
                      break;
                    }
                    return _context18.a(2);
                  case 1:
                    offeredAt = Date.parse(signal.created_at || "");
                    if (!(signal.kind === "offer" && Number.isFinite(offeredAt) && Date.now() - offeredAt > STALE_OFFER_MS)) {
                      _context18.n = 2;
                      break;
                    }
                    void deleteSignal(signal.id).catch(error => {
                      console.warn("Could not remove a stale call offer:", error);
                    });
                    return _context18.a(2);
                  case 2:
                    _context18.p = 2;
                    if (!(signal.kind === "offer")) {
                      _context18.n = 7;
                      break;
                    }
                    if (!((activeCall === null || activeCall === void 0 ? void 0 : activeCall.id) === signal.call_id && activeCall.peerId === signal.sender_id)) {
                      _context18.n = 4;
                      break;
                    }
                    _context18.n = 3;
                    return answerUpgradeOffer(signal);
                  case 3:
                    return _context18.a(2);
                  case 4:
                    mode = ((_signal$payload = signal.payload) === null || _signal$payload === void 0 ? void 0 : _signal$payload.type) === "offer" && (_signal$payload2 = signal.payload) !== null && _signal$payload2 !== void 0 && _signal$payload2.sdp ? (_signal$payload3 = signal.payload) !== null && _signal$payload3 !== void 0 && _signal$payload3.sdp.includes("m=video") ? "video" : "voice" : null;
                    if (mode) {
                      _context18.n = 5;
                      break;
                    }
                    console.warn("Ignoring malformed incoming call offer.");
                    return _context18.a(2);
                  case 5:
                    _context18.n = 6;
                    return noteAnswerTargets();
                  case 6:
                    incoming = {
                      id: signal.call_id,
                      peerId: signal.sender_id,
                      peerName: "Student",
                      mode,
                      isCaller: false,
                      localStream: null,
                      peerConnection: null,
                      pendingOffer: signal.payload,
                      pendingCandidates: []
                    };
                    if (activeCall) {
                      // Already on a call: offer WhatsApp's "End & accept" instead
                      // of silently replying busy.
                      clearPendingIncoming();
                      pendingIncoming = incoming;
                      dialogIncoming = incoming;
                      describeIncomingCall(incoming);
                      endAndAcceptButton.hidden = false;
                      incomingDialog.showModal();
                      notifyCallUiState();
                      startRingtone({
                        quiet: !!activeCall.connectedAt
                      });
                      showSelfView((_borrowCallStream = borrowCallStream(mode)) === null || _borrowCallStream === void 0 ? void 0 : _borrowCallStream.stream);
                      incoming.ringTimer = window.setTimeout(() => {
                        clearPendingIncoming();
                      }, INCOMING_CALL_RING_TIMEOUT_MS);
                    } else {
                      activeCall = incoming;
                      dialogIncoming = incoming;
                      updateButtons();
                      endAndAcceptButton.hidden = true;
                      describeIncomingCall(incoming);
                      incomingDialog.showModal();
                      notifyCallUiState();
                      startRingtone();
                      showSelfView((_borrowCallStream2 = borrowCallStream(mode)) === null || _borrowCallStream2 === void 0 ? void 0 : _borrowCallStream2.stream);
                      incoming.ringTimer = window.setTimeout(expireIncoming, INCOMING_CALL_RING_TIMEOUT_MS);
                      if (shouldAutoAnswer(incoming.id)) {
                        // Answered on the alert already: connect, do not ask twice.
                        void acceptCall();
                      }
                    }

                    // Show the caller's real name and photo instead of "Student".
                    profileLookup = firebase ? getFirebaseProfile(signal.sender_id).then(data => ({
                      data: data ? {
                        full_name: data.displayName || data.full_name,
                        username: data.username,
                        avatar_url: data.avatarUrl || data.avatar_url
                      } : null
                    })) : supabase.from("profiles").select("full_name, username, avatar_url").eq("id", signal.sender_id).maybeSingle();
                    void profileLookup.then(({
                      data
                    }) => {
                      if (!data) return;
                      var slot = (activeCall === null || activeCall === void 0 ? void 0 : activeCall.id) === signal.call_id && !activeCall.isCaller ? activeCall : (pendingIncoming === null || pendingIncoming === void 0 ? void 0 : pendingIncoming.id) === signal.call_id ? pendingIncoming : null;
                      if (!slot) return;
                      slot.peerName = data.full_name || data.username || "Student";
                      slot.peerUsername = data.username || "";
                      slot.peerAvatar = data.avatar_url || "";
                      describeIncomingCall(slot);
                      if (slot === activeCall && callDialog.open) {
                        refreshCallHeader(slot);
                        if (callDialog.classList.contains("voice-mode")) {
                          if (voicePeerName) voicePeerName.textContent = slot.peerName;
                          if (voiceAvatar) {
                            voiceAvatar.replaceChildren();
                            if (slot.peerAvatar) {
                              var image = document.createElement("img");
                              image.src = slot.peerAvatar;
                              image.alt = "";
                              voiceAvatar.appendChild(image);
                            } else {
                              voiceAvatar.textContent = slot.peerName.trim().split(/\\s+/).map(part => part.charAt(0)).join("").slice(0, 2).toUpperCase() || "CC";
                            }
                          }
                        }
                      }
                    }).catch(() => {});
                    return _context18.a(2);
                  case 7:
                    if (!(!activeCall || signal.call_id !== activeCall.id || signal.sender_id !== activeCall.peerId)) {
                      _context18.n = 8;
                      break;
                    }
                    return _context18.a(2);
                  case 8:
                    if (!(signal.kind === "answer" && ((_activeCall$peerConne3 = activeCall.peerConnection) === null || _activeCall$peerConne3 === void 0 ? void 0 : _activeCall$peerConne3.signalingState) === "have-local-offer")) {
                      _context18.n = 12;
                      break;
                    }
                    /* Whichever side spoke last is the one waiting: a mid-call
                       upgrade answers with the same row a first call is answered
                       with, so this cannot be pinned to "the caller". */
                    activeCall.negotiating = false;
                    _context18.n = 9;
                    return activeCall.peerConnection.setRemoteDescription(lowLatencyAudio(signal.payload));
                  case 9:
                    _context18.n = 10;
                    return flushPendingCandidates();
                  case 10:
                    if (!activeCall.connectedAt) {
                      _context18.n = 11;
                      break;
                    }
                    return _context18.a(2);
                  case 11:
                    // They picked up: stop counting that as "no answer" and give the
                    // media path its own short deadline instead.
                    window.clearTimeout(activeCall.answerTimer);
                    setCallStatus("Connecting...");
                    activeCall.connectTimer = window.setTimeout(() => {
                      var _activeCall$peerConne4;
                      if ((activeCall === null || activeCall === void 0 || (_activeCall$peerConne4 = activeCall.peerConnection) === null || _activeCall$peerConne4 === void 0 ? void 0 : _activeCall$peerConne4.connectionState) === "connected") return;
                      void endCall(translate("They answered but the call could not connect. Check the network."), "failed", "no-connection");
                    }, CONNECT_DEADLINE_MS);
                    _context18.n = 20;
                    break;
                  case 12:
                    if (!(signal.kind === "ice")) {
                      _context18.n = 19;
                      break;
                    }
                    if (!((_activeCall$peerConne5 = activeCall.peerConnection) !== null && _activeCall$peerConne5 !== void 0 && _activeCall$peerConne5.remoteDescription)) {
                      _context18.n = 17;
                      break;
                    }
                    _context18.p = 13;
                    _context18.n = 14;
                    return activeCall.peerConnection.addIceCandidate(signal.payload);
                  case 14:
                    _context18.n = 16;
                    break;
                  case 15:
                    _context18.p = 15;
                    _t12 = _context18.v;
                    console.warn("Ignoring one call network address:", _t12);
                  case 16:
                    _context18.n = 18;
                    break;
                  case 17:
                    activeCall.pendingCandidates.push(signal.payload);
                  case 18:
                    _context18.n = 20;
                    break;
                  case 19:
                    if (signal.kind === "reject") {
                      finishCall(`${activeCall.peerName} declined the call`, "declined");
                    } else if (signal.kind === "busy") {
                      finishCall(`${activeCall.peerName} is already on a call`, "busy");
                    } else if (signal.kind === "end") {
                      reason = (_signal$payload4 = signal.payload) === null || _signal$payload4 === void 0 ? void 0 : _signal$payload4.reason;
                      name = activeCall.peerName || "a student";
                      if (reason === "no-answer") {
                        finishCall(activeCall.isCaller ? translate("No answer. The student may be offline or away from the app.") : `Missed call from ${name}`, activeCall.isCaller ? "unanswered" : "missed");
                      } else if (reason === "no-connection") {
                        finishCall(translate("The call could not connect on their side."), "failed");
                      } else if (reason === "cannot-answer") {
                        // He pressed Accept; their phone just could not open a
                        // microphone for it. Reporting that as a refusal is a lie.
                        finishCall(translate("They could not answer: the call would not open on their phone."), "failed");
                      } else if (reason === "call-failed") {
                        finishCall(translate("Their app could not open the call."), "failed");
                      } else {
                        // Never connected means the caller cancelled, not hung up mid-talk.
                        finishCall(activeCall.connectedAt ? translate("The other student ended the call") : `Missed call from ${name}`, activeCall.connectedAt ? "ended" : "missed");
                      }
                    }
                  case 20:
                    _context18.n = 27;
                    break;
                  case 21:
                    _context18.p = 21;
                    _t13 = _context18.v;
                    console.error("Could not process call signal:", _t13);
                    if (!(signal.kind === "offer" && (activeCall === null || activeCall === void 0 ? void 0 : activeCall.id) === signal.call_id)) {
                      _context18.n = 26;
                      break;
                    }
                    _context18.p = 22;
                    _context18.n = 23;
                    return sendSignal(signal.sender_id, signal.call_id, "end", {
                      reason: "call-failed"
                    });
                  case 23:
                    _context18.n = 25;
                    break;
                  case 24:
                    _context18.p = 24;
                    _t14 = _context18.v;
                    console.error("Could not report the failed incoming call:", _t14);
                  case 25:
                    finishCall(translate("Could not open the call."), "failed");
                  case 26:
                    showNotice(`Call signaling error: ${_t13.message}`, true);
                  case 27:
                    _context18.p = 27;
                    retireSignal(signal);
                    return _context18.f(27);
                  case 28:
                    return _context18.a(2);
                }
              }, _callee18, null, [[22, 24], [13, 15], [2, 21, 27, 28]]);
            }));
            return _handleSignal.apply(this, arguments);
          } // Realtime can silently miss rows when the table is not in the publication,
          // so a slow sweep of the signaling table keeps calls reachable.
          function listenToFirebaseCall(callId) {
            var id = String(callId || "");
            if (!firebase || !id || firebaseCallListeners.has(id)) return;
            var unsubscribe = subscribeFirebaseCallSignals(id, signals => {
              var _iterator9 = _createForOfIteratorHelper(signals),
                _step9;
              try {
                for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
                  var signal = _step9.value;
                  if (signal.recipient_id === user.id) void handleSignal(signal);
                }
              } catch (err) {
                _iterator9.e(err);
              } finally {
                _iterator9.f();
              }
            }, error => {
              signalingProblem = (error === null || error === void 0 ? void 0 : error.message) || "Firebase call signaling is unavailable.";
              console.error("Could not listen to Firebase call signals:", error);
            });
            firebaseCallListeners.set(id, unsubscribe);
          }
          function stopFirebaseCallListener(callId) {
            var unsubscribe = firebaseCallListeners.get(String(callId || ""));
            if (!unsubscribe) return;
            unsubscribe();
            firebaseCallListeners.delete(String(callId));
          }
          function sweepMissedSignals() {
            return _sweepMissedSignals.apply(this, arguments);
          }
          function _sweepMissedSignals() {
            _sweepMissedSignals = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19() {
              var calls, result, _iterator12, _step12, signal, _t15, _t16;
              return _regenerator().w(function (_context19) {
                while (1) switch (_context19.p = _context19.n) {
                  case 0:
                    if (!firebase) {
                      _context19.n = 4;
                      break;
                    }
                    _context19.p = 1;
                    _context19.n = 2;
                    return listFirebaseIncomingCalls();
                  case 2:
                    calls = _context19.v;
                    calls.forEach(call => listenToFirebaseCall(call.id));
                    subscribed = true;
                    pollingReady = true;
                    signalingProblem = "";
                    updateButtons();
                    if (!activeCall && !pendingIncoming) setCallStatus("Ready for calls");
                    return _context19.a(2, true);
                  case 3:
                    _context19.p = 3;
                    _t15 = _context19.v;
                    signalingProblem = (_t15 === null || _t15 === void 0 ? void 0 : _t15.message) || "Firebase call signaling is unavailable.";
                    console.error("Could not check Firebase calls:", _t15);
                    return _context19.a(2, false);
                  case 4:
                    _context19.p = 4;
                    _context19.n = 5;
                    return supabase.from("call_signals").select("id, call_id, sender_id, recipient_id, kind, payload, created_at").eq("recipient_id", user.id)
                    /* Newest first: with the old ascending order, a busy table pushed
                       the live offer off the page before this sweep ever reached it,
                       and the phone sat silent while the call rang out upstream. */.order("created_at", {
                      ascending: false
                    }).limit(25);
                  case 5:
                    result = _context19.v;
                    _context19.n = 7;
                    break;
                  case 6:
                    _context19.p = 6;
                    _t16 = _context19.v;
                    // supabase-js throws instead of returning an error when the phone
                    // cannot reach the server at all. Uncaught, that silently kept this
                    // phone locked out of calls for the rest of the session.
                    signalingProblem = describeSignalingError(_t16);
                    console.error("Could not reach the call signaling table:", _t16);
                    return _context19.a(2, false);
                  case 7:
                    if (!result.error) {
                      _context19.n = 9;
                      break;
                    }
                    signalingProblem = describeSignalingError(result.error);
                    if (!isMissingTableError(result.error)) {
                      _context19.n = 8;
                      break;
                    }
                    reportCallSetup(result.error);
                    return _context19.a(2, false);
                  case 8:
                    console.error("Could not check for incoming call signals:", result.error);
                    return _context19.a(2, false);
                  case 9:
                    signalingProblem = "";
                    if (!activeCall && !pendingIncoming && !subscribed && !pollingReady) {
                      setCallStatus("Ready for calls");
                    }
                    pollingReady = true;
                    updateButtons();
                    /* Oldest to newest again, so an offer and the answer that followed it
                       are still processed in the order they happened. */
                    _iterator12 = _createForOfIteratorHelper((result.data || []).slice().reverse());
                    try {
                      for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
                        signal = _step12.value;
                        void handleSignal(signal);
                      }
                    } catch (err) {
                      _iterator12.e(err);
                    } finally {
                      _iterator12.f();
                    }
                    return _context19.a(2, true);
                }
              }, _callee19, null, [[4, 6], [1, 3]]);
            }));
            return _sweepMissedSignals.apply(this, arguments);
          }
          function onCallPageVisible() {
            if (document.visibilityState !== "visible") return;
            // The native ongoing-call notification launches Campus Connect. Restore
            // the live call controls on return; the app lock still covers them
            // until the owner's chosen PIN or biometric check succeeds.
            if (Capacitor.isNativePlatform() && activeCall && !callDialog.open && !callUiMinimized) {
              openCallDialog(activeCall.mode, callStatus.textContent || translate("Connected"));
            }
            void callWatchListening(true);
            void sweepMissedSignals();
            // Android drops the websocket while the phone sleeps, so coming back to
            // the foreground has to open it again instead of waiting for nothing.
            if (!subscribed) subscribeToCalls();
            /* An Answer tapped on the alert can reach this page AFTER the offer it
               was meant for - the phone wakes under a page that is still loading,
               and the call is already on screen asking him to decide. He decided
               once. Caught here, because this is the first moment the phone is
               willing to say what he tapped, and acceptCall() ignores a call it has
               already taken over. */
            void noteAnswerTargets().then(() => {
              if (!(activeCall !== null && activeCall !== void 0 && activeCall.pendingOffer) || activeCall.isCaller) return;
              if (shouldAutoAnswer(activeCall.id)) void acceptCall();
            });
          }

          /* Hidden is not the same as shut. A phone lying face down with the chats
             still open is the one case where a call can still be answered the second
             it lands, so the backup check keeps running there - every few ticks, so a
             screen that has been off for an hour costs a handful of small queries. */
          var hiddenTicks = 0;
          function pollCallSignals() {
            if (document.visibilityState === "visible") {
              hiddenTicks = 0;
              onCallPageVisible();
              return;
            }
            hiddenTicks += 1;
            if (hiddenTicks % BACKGROUND_SWEEP_EVERY !== 0) return;
            void sweepMissedSignals();
            if (!subscribed) subscribeToCalls();
          }

          /* The instant the phone changes network, everything the app was holding on
             the old route is already dead: the signalling socket, and, on a live call,
             the address pair the media was flowing through. Both are rebuilt here
             rather than waiting for the student to notice and reopen the app. */
          function onNetworkChanged() {
            void sweepMissedSignals();
            if (!subscribed) subscribeToCalls();
            var call = activeCall;
            if (call !== null && call !== void 0 && call.peerConnection) restartCallPath(call, call.peerConnection);
          }
          function networkStatus() {
            return navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
          }
          function watchNetworkChanges() {
            var _networkStatus, _networkStatus$addEve;
            window.addEventListener("online", onNetworkChanged);
            (_networkStatus = networkStatus()) === null || _networkStatus === void 0 || (_networkStatus$addEve = _networkStatus.addEventListener) === null || _networkStatus$addEve === void 0 || _networkStatus$addEve.call(_networkStatus, "change", onNetworkChanged);
          }
          function stopWatchingNetworkChanges() {
            var _networkStatus2, _networkStatus2$remov;
            window.removeEventListener("online", onNetworkChanged);
            (_networkStatus2 = networkStatus()) === null || _networkStatus2 === void 0 || (_networkStatus2$remov = _networkStatus2.removeEventListener) === null || _networkStatus2$remov === void 0 || _networkStatus2$remov.call(_networkStatus2, "change", onNetworkChanged);
          }
          function subscribeToCalls() {
            if (callChannel) return;
            if (firebase) {
              callChannel = subscribeFirebaseIncomingCalls(calls => {
                subscribed = true;
                pollingReady = true;
                signalingProblem = "";
                calls.forEach(call => listenToFirebaseCall(call.id));
                var liveIds = new Set(calls.map(call => call.id));
                var _iterator0 = _createForOfIteratorHelper(firebaseCallListeners.keys()),
                  _step0;
                try {
                  for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
                    var id = _step0.value;
                    if (!liveIds.has(id) && (activeCall === null || activeCall === void 0 ? void 0 : activeCall.id) !== id && (pendingIncoming === null || pendingIncoming === void 0 ? void 0 : pendingIncoming.id) !== id) stopFirebaseCallListener(id);
                  }
                } catch (err) {
                  _iterator0.e(err);
                } finally {
                  _iterator0.f();
                }
                if (!activeCall && !pendingIncoming) setCallStatus("Ready for calls");
                updateButtons();
              }, error => {
                subscribed = false;
                signalingProblem = (error === null || error === void 0 ? void 0 : error.message) || "Firebase call signaling is unavailable.";
                callChannel = null;
                scheduleResubscribe();
              });
              return;
            }
            var channel = supabase.channel(`call-signals-${user.id}`);
            callChannel = channel;
            channel.on("postgres_changes", {
              event: "INSERT",
              schema: "public",
              table: "call_signals",
              filter: `recipient_id=eq.${user.id}`
            }, ({
              new: signal
            }) => {
              void handleSignal(signal);
            }).subscribe(status => {
              if (status === "SUBSCRIBED") {
                subscribed = true;
                signalingProblem = "";
                if (!activeCall && !pendingIncoming) setCallStatus("Ready for calls");
              } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
                subscribed = false;
                if (callChannel === channel) callChannel = null;
                void supabase.removeChannel(channel).catch(() => {});
                scheduleResubscribe();
              }
              updateButtons();
            });
          }
          function scheduleResubscribe() {
            if (resubscribeTimer) return;
            // A socket that died while the phone slept must be opened again on its
            // own; waiting for the student to reopen the app loses the call.
            resubscribeTimer = window.setTimeout(() => {
              resubscribeTimer = 0;
              if (subscribed) return;
              void sweepMissedSignals();
              subscribeToCalls();
            }, SIGNAL_POLL_MS * 2);
          }
          function listenForCalls() {
            subscribeToCalls();
            signalPollTimer = window.setInterval(pollCallSignals, SIGNAL_POLL_MS);
            // Read a lock-screen Answer hand-off immediately on chat startup. This
            // makes it available even when the offer arrives a few seconds later.
            void noteAnswerTargets();
            // Coming back to the foreground is when a missed call is still
            // recoverable, so check straight away instead of waiting for the tick.
            document.addEventListener("visibilitychange", onCallPageVisible);
            watchNetworkChanges();
            /* This page can ring - tell the native watch so it may stand down while
               the app stays here, and only while it stays here. */
            void callWatchListening(true);
            listeningHeartbeatTimer = window.setInterval(() => {
              if (document.visibilityState === "visible") void refreshCallWatchListening();
            }, 7000);
            void sweepMissedSignals();
          }
          function lowerListeningOnPageHide() {
            void callWatchListening(false);
          }
          voiceButton.addEventListener("click", () => void startCall("voice"));
          videoButton.addEventListener("click", () => void startCall("video"));

          // iOS re-asks for microphone/camera on every getUserMedia. Granting once
          // at a calm moment right after opening chats keeps later calls prompt-free.
          function maybeShowCallSetup() {
            return _maybeShowCallSetup.apply(this, arguments);
          }
          function _maybeShowCallSetup() {
            _maybeShowCallSetup = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21() {
              var _navigator$mediaDevic3;
              var seenKey, dialog, statusLine, allowButton, audioButton, laterButton, close, grant, _t18;
              return _regenerator().w(function (_context21) {
                while (1) switch (_context21.p = _context21.n) {
                  case 0:
                    seenKey = `campus-connect-call-setup:${user.id}`;
                    _context21.p = 1;
                    if (!(localStorage.getItem(seenKey) === "done")) {
                      _context21.n = 2;
                      break;
                    }
                    return _context21.a(2);
                  case 2:
                    _context21.n = 4;
                    break;
                  case 3:
                    _context21.p = 3;
                    _t18 = _context21.v;
                  case 4:
                    if ((_navigator$mediaDevic3 = navigator.mediaDevices) !== null && _navigator$mediaDevic3 !== void 0 && _navigator$mediaDevic3.getUserMedia) {
                      _context21.n = 5;
                      break;
                    }
                    return _context21.a(2);
                  case 5:
                    _context21.n = 6;
                    return grantedAlready();
                  case 6:
                    if (!_context21.v) {
                      _context21.n = 7;
                      break;
                    }
                    return _context21.a(2);
                  case 7:
                    dialog = document.createElement("dialog");
                    dialog.innerHTML = `
            <div class="call-setup-body">
                <h3 style="margin:0 0 8px;font-size:1.05rem;">Prepare calls and voice messages</h3>
                <p style="margin:0 0 14px;">Allow the microphone and camera now, once, so calls and voice
                messages never interrupt you with permission popups again. Nothing is recorded until you
                tap call, video call, or the microphone button.</p>
                <p class="call-setup-status" style="margin:0 0 10px;min-height:1.2em;"></p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
                    <button type="button" class="secondary call-setup-later">Later</button>
                    <button type="button" class="secondary call-setup-audio">Microphone only</button>
                    <button type="button" class="primary call-setup-allow">Allow microphone &amp; camera</button>
                </div>
            </div>`;
                    statusLine = dialog.querySelector(".call-setup-status");
                    allowButton = dialog.querySelector(".call-setup-allow");
                    audioButton = dialog.querySelector(".call-setup-audio");
                    laterButton = dialog.querySelector(".call-setup-later");
                    close = () => {
                      try {
                        localStorage.setItem(seenKey, "done");
                      } catch (_unused20) {
                        // Private mode can block localStorage.
                      }
                      dialog.remove();
                    };
                    grant = /*#__PURE__*/function () {
                      var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(video) {
                        var mode, message, _t17;
                        return _regenerator().w(function (_context20) {
                          while (1) switch (_context20.p = _context20.n) {
                            case 0:
                              allowButton.disabled = audioButton.disabled = laterButton.disabled = true;
                              statusLine.textContent = "Waiting for your choice…";
                              _context20.p = 1;
                              _context20.n = 2;
                              return askNativeMedia({
                                video
                              });
                            case 2:
                              _context20.n = 3;
                              return acquireWarmStream({
                                video
                              });
                            case 3:
                              mode = _context20.v;
                              statusLine.textContent = mode === "video" ? "Microphone and camera are ready." : "Microphone is ready.";
                              showNotice("Calls and voice messages are ready. You will not be asked again.");
                              _context20.n = 5;
                              break;
                            case 4:
                              _context20.p = 4;
                              _t17 = _context20.v;
                              statusLine.textContent = "";
                              message = `Could not reach the microphone: ${permissionHint(_t17)}`;
                              if ((_t17 === null || _t17 === void 0 ? void 0 : _t17.name) === "NotAllowedError") {
                                armSettingsShortcut(message, _t17);
                              } else {
                                showNotice(message, true);
                              }
                            case 5:
                              close();
                            case 6:
                              return _context20.a(2);
                          }
                        }, _callee20, null, [[1, 4]]);
                      }));
                      return function grant(_x27) {
                        return _ref3.apply(this, arguments);
                      };
                    }();
                    allowButton.addEventListener("click", () => void grant(true));
                    audioButton.addEventListener("click", () => void grant(false));
                    laterButton.addEventListener("click", close);
                    dialog.addEventListener("cancel", event => {
                      event.preventDefault();
                      close();
                    });
                    document.body.appendChild(dialog);
                    dialog.showModal();
                  case 8:
                    return _context21.a(2);
                }
              }, _callee21, null, [[1, 3]]);
            }));
            return _maybeShowCallSetup.apply(this, arguments);
          }
          window.setTimeout(() => void maybeShowCallSetup(), 1500);

          /* The answer to "I allowed everything, why does the call still fail?":
             every device is asked for on its own, so the screen says which one the
             phone is actually refusing and shows the fix for that device. */
          var MEDIA_ERROR_CAUSES = new Map([["NotAllowedError", "permission is blocked"], ["NotFoundError", "this phone has no such device"], ["OverconstrainedError", "no matching device"], ["NotReadableError", "another app is using it"], ["SecurityError", "the app is not running over a secure connection"]]);
          function mediaResultLine(label, result) {
            if (result !== null && result !== void 0 && result.ok) {
              /* A working microphone with no echo cancellation still gives the
                 other student an echo, so the line says both. */
              var echo = typeof result.echoCancellation === "boolean" ? ` · ${translate(result.echoCancellation ? "Echo cancellation: on" : "Echo cancellation: off")}` : "";
              return `${label}: works ✓${echo}`;
            }
            var cause = MEDIA_ERROR_CAUSES.get(result === null || result === void 0 ? void 0 : result.name) || (result === null || result === void 0 ? void 0 : result.name) || "unknown error";
            return `${label}: blocked ✗ (${cause})`;
          }
          function runMediaTest() {
            return _runMediaTest.apply(this, arguments);
          }
          function _runMediaTest() {
            _runMediaTest = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22() {
              var _navigator$mediaDevic4;
              var result, blocked;
              return _regenerator().w(function (_context22) {
                while (1) switch (_context22.n) {
                  case 0:
                    if ((_navigator$mediaDevic4 = navigator.mediaDevices) !== null && _navigator$mediaDevic4 !== void 0 && _navigator$mediaDevic4.getUserMedia) {
                      _context22.n = 1;
                      break;
                    }
                    mediaTestMicrophone.textContent = "Microphone: not available here";
                    mediaTestCamera.textContent = "Camera: not available here";
                    mediaTestHelp.textContent = Capacitor.isNativePlatform() ? "This installed app build has no camera or microphone access at all. Reinstall Campus Connect and allow both when it asks." : "Calls need HTTPS. Open the app over https:// and try again.";
                    return _context22.a(2);
                  case 1:
                    mediaTestMicrophone.textContent = translate("Microphone: checking…");
                    mediaTestCamera.textContent = translate("Camera: checking…");
                    mediaTestHelp.textContent = "If a permission popup appears, tap Allow.";
                    mediaTestSettings.hidden = true;
                    _context22.n = 2;
                    return probeMedia();
                  case 2:
                    result = _context22.v;
                    mediaTestMicrophone.textContent = mediaResultLine("Microphone", result.microphone);
                    mediaTestCamera.textContent = mediaResultLine("Camera", result.camera);
                    blocked = ["microphone", "camera"].filter(device => !result[device].ok);
                    /* Only a refusal is worth a jump into the phone's settings; a missing
                       microphone or one held by another app cannot be fixed there. */
                    mediaTestSettings.hidden = !(blocked.length && Capacitor.isNativePlatform());
                    mediaTestHelp.textContent = blocked.length ? blocked.map(device => permissionHint({
                      name: result[device].name,
                      device
                    })).join(" ") : result.microphone.echoCancellation === false ? translate("Both devices work, but this phone did not switch echo cancellation on. Lower the volume or use earphones so the other student hears no echo.") : "Both devices work. If a call still fails, ask the other student to reopen the app.";
                  case 3:
                    return _context22.a(2);
                }
              }, _callee22);
            }));
            return _runMediaTest.apply(this, arguments);
          }
          testMediaButton === null || testMediaButton === void 0 || testMediaButton.addEventListener("click", () => {
            callsMenuDialog$1 === null || callsMenuDialog$1 === void 0 || callsMenuDialog$1.close();
            mediaTestDialog === null || mediaTestDialog === void 0 || mediaTestDialog.showModal();
            void runMediaTest();
          });
          mediaTestClose === null || mediaTestClose === void 0 || mediaTestClose.addEventListener("click", () => mediaTestDialog === null || mediaTestDialog === void 0 ? void 0 : mediaTestDialog.close());
          mediaTestSettings === null || mediaTestSettings === void 0 || mediaTestSettings.addEventListener("click", () => {
            mediaTestDialog === null || mediaTestDialog === void 0 || mediaTestDialog.close();
            void openMediaSettings();
          });

          /* He is allowed to fix the phone's own switch in his own time. When he walks
             back in, the app notices by itself instead of making him restart it. */
          watchDevicePermissions(status => {
            if (status.microphone !== "granted" && status.camera !== "granted") return;
            stopWarmStream();
            showNotice(translate("Permission is allowed now. Your next call will just work."));
          });

          // The dialog can be showing either the call we are on hold for (pending) or
          // the live incoming one, so dismissal has to pick the right target.
          function dismissIncoming() {
            if (pendingIncoming && dialogIncoming === pendingIncoming) {
              clearPendingIncoming();
              return;
            }
            void declineCall();
          }
          acceptCallButton.addEventListener("click", () => void acceptCall());
          endAndAcceptButton.addEventListener("click", () => {
            var incoming = pendingIncoming;
            if (!incoming) return;
            pendingIncoming = null;
            window.clearTimeout(incoming.ringTimer);
            closeIncomingDialog();
            void _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.n) {
                  case 0:
                    _context2.n = 1;
                    return endCall("Previous call ended", "ended");
                  case 1:
                    activeCall = incoming;
                    dialogIncoming = incoming;
                    updateButtons();
                    _context2.n = 2;
                    return acceptCall();
                  case 2:
                    return _context2.a(2);
                }
              }, _callee2);
            }))();
          });
          document.getElementById("decline-call-button").addEventListener("click", dismissIncoming);
          document.getElementById("incoming-message-button").addEventListener("click", () => {
            var peer = dialogIncoming;
            dismissIncoming();
            if (peer) {
              window.dispatchEvent(new CustomEvent("campus-connect:open-chat", {
                detail: {
                  peerId: peer.peerId,
                  peerName: peer.peerName
                }
              }));
            }
          });
          document.getElementById("incoming-remind-button").addEventListener("click", () => {
            var peer = dialogIncoming;
            dismissIncoming();
            if (!peer) return;
            var at = Date.now() + 15 * 60 * 1000;
            addScheduledCall(user.id, {
              peerId: peer.peerId,
              peerName: peer.peerName,
              mode: peer.mode,
              at
            });
            showNotice(`Call reminder set for ${formatReminderTime(at)}.`);
          });
          document.getElementById("end-call-button").addEventListener("click", () => void endCall());
          minimizeCallButton === null || minimizeCallButton === void 0 || minimizeCallButton.addEventListener("click", minimizeActiveCall);
          (_document$getElementB = document.getElementById("return-to-call-button")) === null || _document$getElementB === void 0 || _document$getElementB.addEventListener("click", restoreActiveCall);
          (_document$getElementB2 = document.getElementById("end-mini-call-button")) === null || _document$getElementB2 === void 0 || _document$getElementB2.addEventListener("click", () => void endCall());
          microphoneButton.addEventListener("click", () => {
            var _activeCall$localStre;
            var track = activeCall === null || activeCall === void 0 || (_activeCall$localStre = activeCall.localStream) === null || _activeCall$localStre === void 0 ? void 0 : _activeCall$localStre.getAudioTracks()[0];
            if (!track) return;
            track.enabled = !track.enabled;
            microphoneButton.textContent = track.enabled ? translate("Mute") : translate("Unmute");
          });
          speakerButton === null || speakerButton === void 0 || speakerButton.addEventListener("click", () => {
            speakerOn = !speakerOn;
            rememberSpeakerPreference(speakerOn);
            refreshSpeakerButton();
            void setCallSpeaker(speakerOn);
            void setCallProximity(Boolean((activeCall === null || activeCall === void 0 ? void 0 : activeCall.connectedAt) && activeCall.mode !== "video" && !speakerOn));
          });
          cameraButton.addEventListener("click", () => {
            var _activeCall$localStre2;
            var track = activeCall === null || activeCall === void 0 || (_activeCall$localStre2 = activeCall.localStream) === null || _activeCall$localStre2 === void 0 ? void 0 : _activeCall$localStre2.getVideoTracks()[0];
            if (!track) return;
            track.enabled = !track.enabled;
            cameraButton.textContent = track.enabled ? translate("Camera") : translate("Cam off");
          });

          // The three pictures share one slot: choosing a new one hands the slot over.
          startVideoButton.addEventListener("click", () => void shareSource("camera"));
          shareScreenButton.addEventListener("click", () => void shareSource((activeCall === null || activeCall === void 0 ? void 0 : activeCall.sharing) === "screen" ? "off" : "screen"));
          shareNotesButton.addEventListener("click", () => void shareSource((activeCall === null || activeCall === void 0 ? void 0 : activeCall.sharing) === "notes" ? "off" : "notes"));

          /* Browsers refuse to play a voice nobody has touched yet. Rather than leave
             the student believing the call is dead, the screen asks for the one tap
             that is allowed to unlock it - and gets out of the way as soon as sound
             is actually flowing. */
          remoteSoundChip === null || remoteSoundChip === void 0 || remoteSoundChip.addEventListener("click", () => {
            remoteAudio.play().then(hideSoundChip).catch(() => {
              showNotice(translate("Still no sound. Turn the volume up and check the other phone."), true);
            });
          });
          remoteAudio.addEventListener("playing", hideSoundChip);
          function setBoardMode(mode) {
            whiteboard === null || whiteboard === void 0 || whiteboard.setMode(mode);
            notesPenButton === null || notesPenButton === void 0 || notesPenButton.classList.toggle("is-on", mode === "pen");
            notesEraserButton === null || notesEraserButton === void 0 || notesEraserButton.classList.toggle("is-on", mode === "eraser");
          }
          notesPenButton === null || notesPenButton === void 0 || notesPenButton.addEventListener("click", () => setBoardMode("pen"));
          notesEraserButton === null || notesEraserButton === void 0 || notesEraserButton.addEventListener("click", () => setBoardMode("eraser"));
          notesUndoButton === null || notesUndoButton === void 0 || notesUndoButton.addEventListener("click", () => whiteboard === null || whiteboard === void 0 ? void 0 : whiteboard.undo());
          notesClearButton === null || notesClearButton === void 0 || notesClearButton.addEventListener("click", () => whiteboard === null || whiteboard === void 0 ? void 0 : whiteboard.clear());
          notesStopButton === null || notesStopButton === void 0 || notesStopButton.addEventListener("click", () => void shareSource("off"));
          notesCloseButton === null || notesCloseButton === void 0 || notesCloseButton.addEventListener("click", () => notesDialog === null || notesDialog === void 0 ? void 0 : notesDialog.close());
          notesDialog === null || notesDialog === void 0 || notesDialog.addEventListener("cancel", event => {
            event.preventDefault();
            notesDialog.close();
          });
          window.addEventListener("resize", () => {
            if (notesDialog !== null && notesDialog !== void 0 && notesDialog.open) whiteboard === null || whiteboard === void 0 || whiteboard.resize();
          });
          function paintCallSwitches() {
            meterToggleButton === null || meterToggleButton === void 0 || meterToggleButton.setAttribute("aria-pressed", meterRequested() ? "true" : "false");
            meterToggleButton === null || meterToggleButton === void 0 || meterToggleButton.classList.toggle("is-on", meterRequested());
          }
          meterToggleButton === null || meterToggleButton === void 0 || meterToggleButton.addEventListener("click", () => {
            setMeterRequested(!meterRequested());
            paintCallSwitches();
            showNotice(translate("The sound bars appear in your next call."));
          });
          incomingDialog.addEventListener("cancel", event => {
            event.preventDefault();
            dismissIncoming();
          });
          callDialog.addEventListener("cancel", event => {
            event.preventDefault();
            void endCall();
          });
          listenForCalls();
          window.addEventListener("pagehide", lowerListeningOnPageHide);
          void cleanExpiredSignals();
          cleanupTimer = window.setInterval(cleanExpiredSignals, 24 * 60 * 60 * 1000);
          paintCallSwitches();
          updateButtons();
          return {
            setSelectedStudent,
            startCallWith: (student, mode) => {
              setSelectedStudent(student);
              return startCall(mode);
            },
            /* The main Firebase screen can open this chat after the user taps
               Accept on its incoming-call banner. Wait for this call's offer, then
               use the same permission and WebRTC path as the in-call dialog. */
            acceptIncomingCall: function () {
              var _acceptIncomingCall = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(callId) {
                var wantedId, deadline;
                return _regenerator().w(function (_context3) {
                  while (1) switch (_context3.n) {
                    case 0:
                      wantedId = String(callId || "");
                      if (wantedId) {
                        _context3.n = 1;
                        break;
                      }
                      throw new Error("This incoming call link is incomplete.");
                    case 1:
                      deadline = Date.now() + 15000;
                    case 2:
                      if (!(Date.now() < deadline)) {
                        _context3.n = 7;
                        break;
                      }
                      if (!((activeCall === null || activeCall === void 0 ? void 0 : activeCall.id) === wantedId && activeCall.pendingOffer && !activeCall.isCaller)) {
                        _context3.n = 4;
                        break;
                      }
                      _context3.n = 3;
                      return acceptCall();
                    case 3:
                      return _context3.a(2);
                    case 4:
                      if (!((activeCall === null || activeCall === void 0 ? void 0 : activeCall.id) === wantedId && activeCall.connectedAt)) {
                        _context3.n = 5;
                        break;
                      }
                      return _context3.a(2);
                    case 5:
                      _context3.n = 6;
                      return new Promise(resolve => window.setTimeout(resolve, 200));
                    case 6:
                      _context3.n = 2;
                      break;
                    case 7:
                      throw new Error("This call expired before it could be answered. Ask the caller to try again.");
                    case 8:
                      return _context3.a(2);
                  }
                }, _callee3);
              }));
              function acceptIncomingCall(_x26) {
                return _acceptIncomingCall.apply(this, arguments);
              }
              return acceptIncomingCall;
            }(),
            /* Is a live call sitting on this phone right now? The chat asks before
               announcing a dead one, so "Missed call" never contradicts a screen
               that is ringing. */
            hasLiveOffer: () => Boolean(activeCall && !activeCall.isCaller) || Boolean(pendingIncoming),
            hasPendingAnswerTarget: callId => {
              var until = answerTargets.get(callId);
              if (!until) return false;
              if (until < Date.now()) {
                answerTargets.delete(callId);
                return false;
              }
              return true;
            },
            /* Has this page actually reached the signalling table yet? Without it a
               slow load could announce "they called" seconds before its own ringing
               dialog appears for that very call. */
            heardFromSignaling: () => subscribed || pollingReady,
            dispose: () => {
              if (activeCall) finishCall("");
              window.clearInterval(cleanupTimer);
              window.clearInterval(signalPollTimer);
              window.clearTimeout(resubscribeTimer);
              window.clearInterval(listeningHeartbeatTimer);
              resubscribeTimer = 0;
              document.removeEventListener("visibilitychange", onCallPageVisible);
              window.removeEventListener("pagehide", lowerListeningOnPageHide);
              /* This page stops hearing calls the moment it goes - the watch must
                 take them again rather than trust a phantom listener. */
              void callWatchListening(false);
              stopWatchingNetworkChanges();
              if (firebase) {
                if (typeof callChannel === "function") callChannel();
                var _iterator1 = _createForOfIteratorHelper(firebaseCallListeners.values()),
                  _step1;
                try {
                  for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
                    var unsubscribe = _step1.value;
                    unsubscribe();
                  }
                } catch (err) {
                  _iterator1.e(err);
                } finally {
                  _iterator1.f();
                }
                firebaseCallListeners.clear();
              } else if (callChannel) void supabase.removeChannel(callChannel);
              callChannel = null;
            }
          };
        }
        var EMOJI_GROUPS = [["Smileys & Emotion", "😀😃😄😁😆😅🤣😂🙂🙃🫠😉😊😇🥰😍🤩😘😗☺️😚😙🥲😋😛😜🤪😝🤑🤗🤭🫢🫣🤫🤔🫡🤐🤨😐😑😶🫥😶‍🌫️😏😒🙄😬😮‍💨🤥🫨🙂‍↔️🙂‍↕️😌😔😪🤤😴🫩😷🤒🤕🤢🤮🤧🥵🥶🥴😵😵‍💫🤯🤠🥳🥸😎🤓🧐😕🫤😟🙁☹️😮😯😲😳🥺🥹😦😧😨😰😥😢😭😱😖😣😞😓😩😫🥱😤😡😠🤬😈👿💀☠️💩🤡👹👺👻👽👾🤖😺😸😹😻😼😽🙀😿😾🙈🙉🙊💌💘💝💖💗💓💞💕💟❣️💔❤️‍🔥❤️‍🩹❤️🩷🧡💛💚💙🩵💜🤎🖤🩶🤍💋💯💢💥💫💦💨🕳️💬👁️‍🗨️🗨️🗯️💭💤"], ["People & Body", "👋🤚🖐️✋🖖🫱🫲🫳🫴🫷🫸👌🤌🤏✌️🤞🫰🤟🤘🤙👈👉👆🖕👇☝️🫵👍👎✊👊🤛🤜👏🙌🫶👐🤲🤝🙏✍️💅🤳💪🦾🦿🦵🦶👂🦻👃🧠🫀🫁🦷🦴👀👁️👅👄🫦👶🧒👦👧🧑👱👨🧔🧔‍♂️🧔‍♀️👨‍🦰👨‍🦱👨‍🦳👨‍🦲👩👩‍🦰🧑‍🦰👩‍🦱🧑‍🦱👩‍🦳🧑‍🦳👩‍🦲🧑‍🦲👱‍♀️👱‍♂️🧓👴👵🙍🙍‍♂️🙍‍♀️🙎🙎‍♂️🙎‍♀️🙅🙅‍♂️🙅‍♀️🙆🙆‍♂️🙆‍♀️💁💁‍♂️💁‍♀️🙋🙋‍♂️🙋‍♀️🧏🧏‍♂️🧏‍♀️🙇🙇‍♂️🙇‍♀️🤦🤦‍♂️🤦‍♀️🤷🤷‍♂️🤷‍♀️🧑‍⚕️👨‍⚕️👩‍⚕️🧑‍🎓👨‍🎓👩‍🎓🧑‍🏫👨‍🏫👩‍🏫🧑‍⚖️👨‍⚖️👩‍⚖️🧑‍🌾👨‍🌾👩‍🌾🧑‍🍳👨‍🍳👩‍🍳🧑‍🔧👨‍🔧👩‍🔧🧑‍🏭👨‍🏭👩‍🏭🧑‍💼👨‍💼👩‍💼🧑‍🔬👨‍🔬👩‍🔬🧑‍💻👨‍💻👩‍💻🧑‍🎤👨‍🎤👩‍🎤🧑‍🎨👨‍🎨👩‍🎨🧑‍✈️👨‍✈️👩‍✈️🧑‍🚀👨‍🚀👩‍🚀🧑‍🚒👨‍🚒👩‍🚒👮👮‍♂️👮‍♀️🕵️🕵️‍♂️🕵️‍♀️💂💂‍♂️💂‍♀️🥷👷👷‍♂️👷‍♀️🫅🤴👸👳👳‍♂️👳‍♀️👲🧕🤵🤵‍♂️🤵‍♀️👰👰‍♂️👰‍♀️🤰🫃🫄🤱👩‍🍼👨‍🍼🧑‍🍼👼🎅🤶🧑‍🎄🦸🦸‍♂️🦸‍♀️🦹🦹‍♂️🦹‍♀️🧙🧙‍♂️🧙‍♀️🧚🧚‍♂️🧚‍♀️🧛🧛‍♂️🧛‍♀️🧜🧜‍♂️🧜‍♀️🧝🧝‍♂️🧝‍♀️🧞🧞‍♂️🧞‍♀️🧟🧟‍♂️🧟‍♀️🧌💆💆‍♂️💆‍♀️💇💇‍♂️💇‍♀️🚶🚶‍♂️🚶‍♀️🚶‍➡️🚶‍♀️‍➡️🚶‍♂️‍➡️🧍🧍‍♂️🧍‍♀️🧎🧎‍♂️🧎‍♀️🧎‍➡️🧎‍♀️‍➡️🧎‍♂️‍➡️🧑‍🦯🧑‍🦯‍➡️👨‍🦯👨‍🦯‍➡️👩‍🦯👩‍🦯‍➡️🧑‍🦼🧑‍🦼‍➡️👨‍🦼👨‍🦼‍➡️👩‍🦼👩‍🦼‍➡️🧑‍🦽🧑‍🦽‍➡️👨‍🦽👨‍🦽‍➡️👩‍🦽👩‍🦽‍➡️🏃🏃‍♂️🏃‍♀️🏃‍➡️🏃‍♀️‍➡️🏃‍♂️‍➡️💃🕺🕴️👯👯‍♂️👯‍♀️🧖🧖‍♂️🧖‍♀️🧗🧗‍♂️🧗‍♀️🤺🏇⛷️🏂🏌️🏌️‍♂️🏌️‍♀️🏄🏄‍♂️🏄‍♀️🚣🚣‍♂️🚣‍♀️🏊🏊‍♂️🏊‍♀️⛹️⛹️‍♂️⛹️‍♀️🏋️🏋️‍♂️🏋️‍♀️🚴🚴‍♂️🚴‍♀️🚵🚵‍♂️🚵‍♀️🤸🤸‍♂️🤸‍♀️🤼🤼‍♂️🤼‍♀️🤽🤽‍♂️🤽‍♀️🤾🤾‍♂️🤾‍♀️🤹🤹‍♂️🤹‍♀️🧘🧘‍♂️🧘‍♀️🛀🛌🧑‍🤝‍🧑👭👫👬💏👩‍❤️‍💋‍👨👨‍❤️‍💋‍👨👩‍❤️‍💋‍👩💑👩‍❤️‍👨👨‍❤️‍👨👩‍❤️‍👩👨‍👩‍👦👨‍👩‍👧👨‍👩‍👧‍👦👨‍👩‍👦‍👦👨‍👩‍👧‍👧👨‍👨‍👦👨‍👨‍👧👨‍👨‍👧‍👦👨‍👨‍👦‍👦👨‍👨‍👧‍👧👩‍👩‍👦👩‍👩‍👧👩‍👩‍👧‍👦👩‍👩‍👦‍👦👩‍👩‍👧‍👧👨‍👦👨‍👦‍👦👨‍👧👨‍👧‍👦👨‍👧‍👧👩‍👦👩‍👦‍👦👩‍👧👩‍👧‍👦👩‍👧‍👧🗣️👤👥🫂👪🧑‍🧑‍🧒🧑‍🧑‍🧒‍🧒🧑‍🧒🧑‍🧒‍🧒👣🫆"], ["Animals & Nature", "🐵🐒🦍🦧🐶🐕🦮🐕‍🦺🐩🐺🦊🦝🐱🐈🐈‍⬛🦁🐯🐅🐆🐴🫎🫏🐎🦄🦓🦌🦬🐮🐂🐃🐄🐷🐖🐗🐽🐏🐑🐐🐪🐫🦙🦒🐘🦣🦏🦛🐭🐁🐀🐹🐰🐇🐿️🦫🦔🦇🐻🐻‍❄️🐨🐼🦥🦦🦨🦘🦡🐾🦃🐔🐓🐣🐤🐥🐦🐧🕊️🦅🦆🦢🦉🦤🪶🦩🦚🦜🪽🐦‍⬛🪿🐦‍🔥🐸🐊🐢🦎🐍🐲🐉🦕🦖🐳🐋🐬🦭🐟🐠🐡🦈🐙🐚🪸🪼🦀🦞🦐🦑🦪🐌🦋🐛🐜🐝🪲🐞🦗🪳🕷️🕸️🦂🦟🪰🪱🦠💐🌸💮🪷🏵️🌹🥀🌺🌻🌼🌷🪻🌱🪴🌲🌳🌴🌵🌾🌿☘️🍀🍁🍂🍃🪹🪺🍄🪾"], ["Food & Drink", "🍇🍈🍉🍊🍋🍋‍🟩🍌🍍🥭🍎🍏🍐🍑🍒🍓🫐🥝🍅🫒🥥🥑🍆🥔🥕🌽🌶️🫑🥒🥬🥦🧄🧅🥜🫘🌰🫚🫛🍄‍🟫🫜🍞🥐🥖🫓🥨🥯🥞🧇🧀🍖🍗🥩🥓🍔🍟🍕🌭🥪🌮🌯🫔🥙🧆🥚🍳🥘🍲🫕🥣🥗🍿🧈🧂🥫🍱🍘🍙🍚🍛🍜🍝🍠🍢🍣🍤🍥🥮🍡🥟🥠🥡🍦🍧🍨🍩🍪🎂🍰🧁🥧🍫🍬🍭🍮🍯🍼🥛☕🫖🍵🍶🍾🍷🍸🍹🍺🍻🥂🥃🫗🥤🧋🧃🧉🧊🥢🍽️🍴🥄🔪🫙🏺"], ["Travel & Places", "🌍🌎🌏🌐🗺️🗾🧭🏔️⛰️🌋🗻🏕️🏖️🏜️🏝️🏞️🏟️🏛️🏗️🧱🪨🪵🛖🏘️🏚️🏠🏡🏢🏣🏤🏥🏦🏨🏩🏪🏫🏬🏭🏯🏰💒🗼🗽⛪🕌🛕🕍⛩️🕋⛲⛺🌁🌃🏙️🌄🌅🌆🌇🌉♨️🎠🛝🎡🎢💈🎪🚂🚃🚄🚅🚆🚇🚈🚉🚊🚝🚞🚋🚌🚍🚎🚐🚑🚒🚓🚔🚕🚖🚗🚘🚙🛻🚚🚛🚜🏎️🏍️🛵🦽🦼🛺🚲🛴🛹🛼🚏🛣️🛤️🛢️⛽🛞🚨🚥🚦🛑🚧⚓🛟⛵🛶🚤🛳️⛴️🛥️🚢✈️🛩️🛫🛬🪂💺🚁🚟🚠🚡🛰️🚀🛸🛎️🧳⌛⏳⌚⏰⏱️⏲️🕰️🕛🕧🕐🕜🕑🕝🕒🕞🕓🕟🕔🕠🕕🕡🕖🕢🕗🕣🕘🕤🕙🕥🕚🕦🌑🌒🌓🌔🌕🌖🌗🌘🌙🌚🌛🌜🌡️☀️🌝🌞🪐⭐🌟🌠🌌☁️⛅⛈️🌤️🌥️🌦️🌧️🌨️🌩️🌪️🌫️🌬️🌀🌈🌂☂️☔⛱️⚡❄️☃️⛄☄️🔥💧🌊"], ["Activities", "🎃🎄🎆🎇🧨✨🎈🎉🎊🎋🎍🎎🎏🎐🎑🧧🎀🎁🎗️🎟️🎫🎖️🏆🏅🥇🥈🥉⚽⚾🥎🏀🏐🏈🏉🎾🥏🎳🏏🏑🏒🥍🏓🏸🥊🥋🥅⛳⛸️🎣🤿🎽🎿🛷🥌🎯🪀🪁🔫🎱🔮🪄🎮🕹️🎰🎲🧩🧸🪅🪩🪆♠️♥️♦️♣️♟️🃏🀄🎴🎭🖼️🎨🧵🪡🧶🪢"], ["Objects", "👓🕶️🥽🥼🦺👔👕👖🧣🧤🧥🧦👗👘🥻🩱🩲🩳👙👚🪭👛👜👝🛍️🎒🩴👞👟🥾🥿👠👡🩰👢🪮👑👒🎩🎓🧢🪖⛑️📿💄💍💎🔇🔈🔉🔊📢📣📯🔔🔕🎼🎵🎶🎙️🎚️🎛️🎤🎧📻🎷🪗🎸🎹🎺🎻🪕🥁🪘🪇🪈🪉📱📲☎️📞📟📠🔋🪫🔌💻🖥️🖨️⌨️🖱️🖲️💽💾💿📀🧮🎥🎞️📽️🎬📺📷📸📹📼🔍🔎🕯️💡🔦🏮🪔📔📕📖📗📘📙📚📓📒📃📜📄📰🗞️📑🔖🏷️💰🪙💴💵💶💷💸💳🧾💹✉️📧📨📩📤📥📦📫📪📬📭📮🗳️✏️✒️🖋️🖊️🖌️🖍️📝💼📁📂🗂️📅📆🗒️🗓️📇📈📉📊📋📌📍📎🖇️📏📐✂️🗃️🗄️🗑️🔒🔓🔏🔐🔑🗝️🔨🪓⛏️⚒️🛠️🗡️⚔️💣🪃🏹🛡️🪚🔧🪛🔩⚙️🗜️⚖️🦯🔗⛓️‍💥⛓️🪝🧰🧲🪜🪏⚗️🧪🧫🧬🔬🔭📡💉🩸💊🩹🩼🩺🩻🚪🛗🪞🪟🛏️🛋️🪑🚽🪠🚿🛁🪤🪒🧴🧷🧹🧺🧻🪣🧼🫧🪥🧽🧯🛒🚬⚰️🪦⚱️🧿🪬🗿🪧🪪"], ["Symbols", "🏧🚮🚰♿🚹🚺🚻🚼🚾🛂🛃🛄🛅⚠️🚸⛔🚫🚳🚭🚯🚱🚷📵🔞☢️☣️⬆️↗️➡️↘️⬇️↙️⬅️↖️↕️↔️↩️↪️⤴️⤵️🔃🔄🔙🔚🔛🔜🔝🛐⚛️🕉️✡️☸️☯️✝️☦️☪️☮️🕎🔯🪯♈♉♊♋♌♍♎♏♐♑♒♓⛎🔀🔁🔂▶️⏩⏭️⏯️◀️⏪⏮️🔼⏫🔽⏬⏸️⏹️⏺️⏏️🎦🔅🔆📶🛜📳📴♀️♂️⚧️✖️➕➖➗🟰♾️‼️⁉️❓❔❕❗〰️💱💲⚕️♻️⚜️🔱📛🔰⭕✅☑️✔️❌❎➰➿〽️✳️✴️❇️©️®️™️🫟#️⃣*️⃣0️⃣1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟🔠🔡🔢🔣🔤🅰️🆎🅱️🆑🆒🆓ℹ️🆔Ⓜ️🆕🆖🅾️🆗🅿️🆘🆙🆚🈁🈂️🈷️🈶🈯🉐🈹🈚🈲🉑🈸🈴🈳㊗️㊙️🈺🈵🔴🟠🟡🟢🔵🟣🟤⚫⚪🟥🟧🟨🟩🟦🟪🟫⬛⬜◼️◻️◾◽▪️▫️🔶🔷🔸🔹🔺🔻💠🔘🔳🔲"], ["Flags", "🏁🚩🎌🏴🏳️🏳️‍🌈🏳️‍⚧️🏴‍☠️🇦🇨🇦🇩🇦🇪🇦🇫🇦🇬🇦🇮🇦🇱🇦🇲🇦🇴🇦🇶🇦🇷🇦🇸🇦🇹🇦🇺🇦🇼🇦🇽🇦🇿🇧🇦🇧🇧🇧🇩🇧🇪🇧🇫🇧🇬🇧🇭🇧🇮🇧🇯🇧🇱🇧🇲🇧🇳🇧🇴🇧🇶🇧🇷🇧🇸🇧🇹🇧🇻🇧🇼🇧🇾🇧🇿🇨🇦🇨🇨🇨🇩🇨🇫🇨🇬🇨🇭🇨🇮🇨🇰🇨🇱🇨🇲🇨🇳🇨🇴🇨🇵🇨🇶🇨🇷🇨🇺🇨🇻🇨🇼🇨🇽🇨🇾🇨🇿🇩🇪🇩🇬🇩🇯🇩🇰🇩🇲🇩🇴🇩🇿🇪🇦🇪🇨🇪🇪🇪🇬🇪🇭🇪🇷🇪🇸🇪🇹🇪🇺🇫🇮🇫🇯🇫🇰🇫🇲🇫🇴🇫🇷🇬🇦🇬🇧🇬🇩🇬🇪🇬🇫🇬🇬🇬🇭🇬🇮🇬🇱🇬🇲🇬🇳🇬🇵🇬🇶🇬🇷🇬🇸🇬🇹🇬🇺🇬🇼🇬🇾🇭🇰🇭🇲🇭🇳🇭🇷🇭🇹🇭🇺🇮🇨🇮🇩🇮🇪🇮🇱🇮🇲🇮🇳🇮🇴🇮🇶🇮🇷🇮🇸🇮🇹🇯🇪🇯🇲🇯🇴🇯🇵🇰🇪🇰🇬🇰🇭🇰🇮🇰🇲🇰🇳🇰🇵🇰🇷🇰🇼🇰🇾🇰🇿🇱🇦🇱🇧🇱🇨🇱🇮🇱🇰🇱🇷🇱🇸🇱🇹🇱🇺🇱🇻🇱🇾🇲🇦🇲🇨🇲🇩🇲🇪🇲🇫🇲🇬🇲🇭🇲🇰🇲🇱🇲🇲🇲🇳🇲🇴🇲🇵🇲🇶🇲🇷🇲🇸🇲🇹🇲🇺🇲🇻🇲🇼🇲🇽🇲🇾🇲🇿🇳🇦🇳🇨🇳🇪🇳🇫🇳🇬🇳🇮🇳🇱🇳🇴🇳🇵🇳🇷🇳🇺🇳🇿🇴🇲🇵🇦🇵🇪🇵🇫🇵🇬🇵🇭🇵🇰🇵🇱🇵🇲🇵🇳🇵🇷🇵🇸🇵🇹🇵🇼🇵🇾🇶🇦🇷🇪🇷🇴🇷🇸🇷🇺🇷🇼🇸🇦🇸🇧🇸🇨🇸🇩🇸🇪🇸🇬🇸🇭🇸🇮🇸🇯🇸🇰🇸🇱🇸🇲🇸🇳🇸🇴🇸🇷🇸🇸🇸🇹🇸🇻🇸🇽🇸🇾🇸🇿🇹🇦🇹🇨🇹🇩🇹🇫🇹🇬🇹🇭🇹🇯🇹🇰🇹🇱🇹🇲🇹🇳🇹🇴🇹🇷🇹🇹🇹🇻🇹🇼🇹🇿🇺🇦🇺🇬🇺🇲🇺🇳🇺🇸🇺🇾🇺🇿🇻🇦🇻🇨🇻🇪🇻🇬🇻🇮🇻🇳🇻🇺🇼🇫🇼🇸🇽🇰🇾🇪🇾🇹🇿🇦🇿🇲🇿🇼🏴󠁧󠁢󠁥󠁮󠁧󠁿🏴󠁧󠁢󠁳󠁣󠁴󠁿🏴󠁧󠁢󠁷󠁬󠁳󠁿"]];

        // Reactions and starred messages. When database/RUN_ALL.sql has been
        // pasted these sync to the other person; before that they fall back to this
        // device only, so the long-press menu still works on an unmigrated database.

        var MARKS_EVENT = "campus-connect:marks-updated";
        var MAX_LOCAL_IDS = 2000;
        var localKey = userId => `campus-connect-message-marks:${userId}`;
        function readLocal(userId) {
          try {
            var parsed = JSON.parse(localStorage.getItem(localKey(userId)) || "{}");
            return {
              reactions: parsed !== null && parsed !== void 0 && parsed.reactions && typeof parsed.reactions === "object" ? parsed.reactions : {},
              stars: Array.isArray(parsed === null || parsed === void 0 ? void 0 : parsed.stars) ? parsed.stars.slice(0, MAX_LOCAL_IDS) : []
            };
          } catch (_unused21) {
            return {
              reactions: {},
              stars: []
            };
          }
        }
        function writeLocal(userId, data) {
          try {
            localStorage.setItem(localKey(userId), JSON.stringify(data));
          } catch (_unused22) {
            // A full or private-mode storage must not break chatting.
          }
        }
        function createMessageMarks({
          getSupabase,
          getUserId,
          onWarning
        }) {
          var serverAvailable = true;
          // messageId -> { userId: emoji }
          var reactions = new Map();
          var stars = new Set();
          var loaded = new Set();
          function announce(messageId) {
            window.dispatchEvent(new CustomEvent(MARKS_EVENT, {
              detail: {
                messageId
              }
            }));
          }
          function seedFromLocal() {
            var userId = getUserId();
            if (!userId) return;
            var stored = readLocal(userId);
            for (var _i3 = 0, _Object$entries2 = Object.entries(stored.reactions); _i3 < _Object$entries2.length; _i3++) {
              var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i3], 2),
                messageId = _Object$entries2$_i[0],
                byUser = _Object$entries2$_i[1];
              if (!byUser || typeof byUser !== "object") continue;
              reactions.set(messageId, _objectSpread(_objectSpread({}, reactions.get(messageId)), byUser));
            }
            var _iterator13 = _createForOfIteratorHelper(stored.stars),
              _step13;
            try {
              for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
                var _messageId = _step13.value;
                stars.add(_messageId);
              }
            } catch (err) {
              _iterator13.e(err);
            } finally {
              _iterator13.f();
            }
          }
          function persistLocal(messageId) {
            var userId = getUserId();
            if (!userId) return;
            var stored = readLocal(userId);
            var mine = reactions.get(messageId) || {};
            if (Object.keys(mine).length) stored.reactions[messageId] = mine;else delete stored.reactions[messageId];
            stored.stars = [...stars];
            writeLocal(userId, stored);
          }
          function load(_x28) {
            return _load.apply(this, arguments);
          }
          function _load() {
            _load = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(messageIds) {
              var userId, supabase, ids, _yield$Promise$all5, _yield$Promise$all6, _yield$Promise$all6$, reactionRows, reactionError, _yield$Promise$all6$2, starRows, starError, _iterator14, _step14, row, byUser, _iterator15, _step15, _row, _t19;
              return _regenerator().w(function (_context23) {
                while (1) switch (_context23.p = _context23.n) {
                  case 0:
                    userId = getUserId();
                    supabase = getSupabase();
                    ids = (messageIds || []).filter(id => id && !loaded.has(id));
                    if (!(!userId || !ids.length)) {
                      _context23.n = 1;
                      break;
                    }
                    return _context23.a(2);
                  case 1:
                    ids.forEach(id => loaded.add(id));
                    if (!(!supabase || !serverAvailable)) {
                      _context23.n = 2;
                      break;
                    }
                    return _context23.a(2);
                  case 2:
                    _context23.p = 2;
                    _context23.n = 3;
                    return Promise.all([supabase.from("message_reactions").select("message_id, user_id, emoji").in("message_id", ids), supabase.from("message_stars").select("message_id").eq("user_id", userId).in("message_id", ids)]);
                  case 3:
                    _yield$Promise$all5 = _context23.v;
                    _yield$Promise$all6 = _slicedToArray(_yield$Promise$all5, 2);
                    _yield$Promise$all6$ = _yield$Promise$all6[0];
                    reactionRows = _yield$Promise$all6$.data;
                    reactionError = _yield$Promise$all6$.error;
                    _yield$Promise$all6$2 = _yield$Promise$all6[1];
                    starRows = _yield$Promise$all6$2.data;
                    starError = _yield$Promise$all6$2.error;
                    if (!(reactionError || starError)) {
                      _context23.n = 5;
                      break;
                    }
                    if (!(isMissingSchemaObject(reactionError) || isMissingSchemaObject(starError))) {
                      _context23.n = 4;
                      break;
                    }
                    serverAvailable = false;
                    return _context23.a(2);
                  case 4:
                    throw reactionError || starError;
                  case 5:
                    _iterator14 = _createForOfIteratorHelper(reactionRows || []);
                    try {
                      for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
                        row = _step14.value;
                        byUser = reactions.get(row.message_id) || {};
                        byUser[row.user_id] = row.emoji;
                        reactions.set(row.message_id, byUser);
                      }
                    } catch (err) {
                      _iterator14.e(err);
                    } finally {
                      _iterator14.f();
                    }
                    _iterator15 = _createForOfIteratorHelper(starRows || []);
                    try {
                      for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
                        _row = _step15.value;
                        stars.add(_row.message_id);
                      }
                    } catch (err) {
                      _iterator15.e(err);
                    } finally {
                      _iterator15.f();
                    }
                    _context23.n = 7;
                    break;
                  case 6:
                    _context23.p = 6;
                    _t19 = _context23.v;
                    console.error("Could not load message reactions:", _t19);
                    onWarning === null || onWarning === void 0 || onWarning(_t19);
                  case 7:
                    return _context23.a(2);
                }
              }, _callee23, null, [[2, 6]]);
            }));
            return _load.apply(this, arguments);
          }
          function remember(messageId, nextByUser) {
            if (nextByUser && Object.keys(nextByUser).length) reactions.set(messageId, nextByUser);else reactions.delete(messageId);
            persistLocal(messageId);
            announce(messageId);
          }
          function toggleReaction(_x29, _x30) {
            return _toggleReaction.apply(this, arguments);
          }
          function _toggleReaction() {
            _toggleReaction = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(messageId, emoji) {
              var userId, supabase, current, removing, _yield$supabase$from$4, error, _yield$supabase$from$5, _error, _t20;
              return _regenerator().w(function (_context24) {
                while (1) switch (_context24.p = _context24.n) {
                  case 0:
                    userId = getUserId();
                    supabase = getSupabase();
                    if (!(!userId || !messageId)) {
                      _context24.n = 1;
                      break;
                    }
                    return _context24.a(2);
                  case 1:
                    current = _objectSpread({}, reactions.get(messageId) || {});
                    removing = current[userId] === emoji;
                    if (removing) delete current[userId];else current[userId] = emoji;
                    remember(messageId, current);
                    if (!(!supabase || !serverAvailable)) {
                      _context24.n = 2;
                      break;
                    }
                    return _context24.a(2);
                  case 2:
                    _context24.p = 2;
                    if (!removing) {
                      _context24.n = 5;
                      break;
                    }
                    _context24.n = 3;
                    return supabase.from("message_reactions").delete().eq("message_id", messageId).eq("user_id", userId);
                  case 3:
                    _yield$supabase$from$4 = _context24.v;
                    error = _yield$supabase$from$4.error;
                    if (!(error && !isMissingSchemaObject(error))) {
                      _context24.n = 4;
                      break;
                    }
                    throw error;
                  case 4:
                    _context24.n = 8;
                    break;
                  case 5:
                    _context24.n = 6;
                    return supabase.from("message_reactions").delete().eq("message_id", messageId).eq("user_id", userId);
                  case 6:
                    _context24.n = 7;
                    return supabase.from("message_reactions").insert({
                      message_id: messageId,
                      user_id: userId,
                      emoji
                    });
                  case 7:
                    _yield$supabase$from$5 = _context24.v;
                    _error = _yield$supabase$from$5.error;
                    if (!(_error && !isMissingSchemaObject(_error))) {
                      _context24.n = 8;
                      break;
                    }
                    throw _error;
                  case 8:
                    serverAvailable = true;
                    _context24.n = 10;
                    break;
                  case 9:
                    _context24.p = 9;
                    _t20 = _context24.v;
                    console.error("Could not save the reaction:", _t20);
                    onWarning === null || onWarning === void 0 || onWarning(_t20);
                  case 10:
                    return _context24.a(2);
                }
              }, _callee24, null, [[2, 9]]);
            }));
            return _toggleReaction.apply(this, arguments);
          }
          function toggleStar(_x31) {
            return _toggleStar.apply(this, arguments);
          }
          function _toggleStar() {
            _toggleStar = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(messageId) {
              var userId, supabase, adding, request, _yield$request, error, _t21;
              return _regenerator().w(function (_context25) {
                while (1) switch (_context25.p = _context25.n) {
                  case 0:
                    userId = getUserId();
                    supabase = getSupabase();
                    if (!(!userId || !messageId)) {
                      _context25.n = 1;
                      break;
                    }
                    return _context25.a(2);
                  case 1:
                    adding = !stars.has(messageId);
                    if (adding) stars.add(messageId);else stars.delete(messageId);
                    persistLocal(messageId);
                    announce(messageId);
                    if (!(!supabase || !serverAvailable)) {
                      _context25.n = 2;
                      break;
                    }
                    return _context25.a(2);
                  case 2:
                    _context25.p = 2;
                    request = adding ? supabase.from("message_stars").insert({
                      message_id: messageId,
                      user_id: userId
                    }) : supabase.from("message_stars").delete().eq("message_id", messageId).eq("user_id", userId);
                    _context25.n = 3;
                    return request;
                  case 3:
                    _yield$request = _context25.v;
                    error = _yield$request.error;
                    if (!(error && !isMissingSchemaObject(error))) {
                      _context25.n = 4;
                      break;
                    }
                    throw error;
                  case 4:
                    serverAvailable = true;
                    _context25.n = 6;
                    break;
                  case 5:
                    _context25.p = 5;
                    _t21 = _context25.v;
                    console.error("Could not save the starred message:", _t21);
                    onWarning === null || onWarning === void 0 || onWarning(_t21);
                  case 6:
                    return _context25.a(2);
                }
              }, _callee25, null, [[2, 5]]);
            }));
            return _toggleStar.apply(this, arguments);
          }
          seedFromLocal();
          return {
            load,
            reactionsFor: messageId => reactions.get(messageId) || {},
            myReaction: messageId => {
              var _reactions$get;
              var userId = getUserId();
              return userId ? ((_reactions$get = reactions.get(messageId)) === null || _reactions$get === void 0 ? void 0 : _reactions$get[userId]) || "" : "";
            },
            toggleReaction,
            isStarred: messageId => stars.has(messageId),
            toggleStar,
            starCount: () => stars.size,
            onUpdated: handler => {
              window.addEventListener(MARKS_EVENT, handler);
              return () => window.removeEventListener(MARKS_EVENT, handler);
            }
          };
        }

        // Chat appearance: a whole palette (wallpaper, bubbles, header) that a student
        // can pick for one conversation or for all of them. Nothing here changes the
        // colours on its own — an empty choice means the built-in green stays exactly
        // as it shipped.

        var GLOBAL_KEY = userId => `campus-connect-chat-theme:${userId}`;
        var PRESETS = [{
          id: "deep-sea",
          name: "Deep sea",
          light: {
            wall: "#dce8f2",
            received: "#ffffff",
            sent: "#c9e3da"
          },
          dark: {
            wall: "#0b1c2b",
            received: "#17293b",
            sent: "#123f4f"
          }
        }, {
          id: "warm-sand",
          name: "Warm sand",
          light: {
            wall: "#f5eadb",
            received: "#fffaf3",
            sent: "#e6d4b6"
          },
          dark: {
            wall: "#211c14",
            received: "#2f2718",
            sent: "#43351f"
          }
        }, {
          id: "plum",
          name: "Plum",
          light: {
            wall: "#ecdfef",
            received: "#ffffff",
            sent: "#e0cbe8"
          },
          dark: {
            wall: "#1a1122",
            received: "#271a33",
            sent: "#3b2450"
          }
        }, {
          id: "forest",
          name: "Forest",
          light: {
            wall: "#dfe9df",
            received: "#ffffff",
            sent: "#c6e0c6"
          },
          dark: {
            wall: "#0f1d15",
            received: "#17281d",
            sent: "#22422d"
          }
        }, {
          id: "ember",
          name: "Ember",
          light: {
            wall: "#f6e4dc",
            received: "#fff8f5",
            sent: "#f1cfba"
          },
          dark: {
            wall: "#221210",
            received: "#2f1a17",
            sent: "#4b241c"
          }
        }, {
          id: "quiet-grey",
          name: "Quiet grey",
          light: {
            wall: "#eaeaea",
            received: "#ffffff",
            sent: "#d8d8d8"
          },
          dark: {
            wall: "#101214",
            received: "#1b1e21",
            sent: "#282c30"
          }
        }, {
          id: "berry",
          name: "Berry",
          light: {
            wall: "#f3dbe4",
            received: "#fff5f9",
            sent: "#efc6d6"
          },
          dark: {
            wall: "#24101a",
            received: "#331624",
            sent: "#4f2237"
          }
        }, {
          id: "lagoon",
          name: "Lagoon",
          light: {
            wall: "#d7eeea",
            received: "#ffffff",
            sent: "#b9e6dc"
          },
          dark: {
            wall: "#07242a",
            received: "#0e3339",
            sent: "#134f58"
          }
        }];
        var INK = "#111b21";
        var CHALK = "#e9edef";
        function clamp(value) {
          return Math.max(0, Math.min(255, Math.round(value)));
        }
        function parseHexColor(value) {
          var hex = String(value || "").trim().replace(/^#/, "");
          var full = hex.length === 3 ? hex.split("").map(part => part + part).join("") : hex;
          if (!/^[0-9a-f]{6}$/i.test(full)) return null;
          return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
        }
        function toHex(rgb) {
          return `#${rgb.map(v => clamp(v).toString(16).padStart(2, "0")).join("")}`;
        }
        function mix(from, to, amount) {
          var a = parseHexColor(from);
          var b = parseHexColor(to);
          if (!a || !b) return from;
          return toHex(a.map((value, index) => value + (b[index] - value) * amount));
        }
        function luminance(color) {
          var rgb = parseHexColor(color);
          if (!rgb) return 1;
          var channels = rgb.map(value => {
            var s = value / 255;
            return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
          });
          return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
        }
        function contrastRatio(a, b) {
          var one = luminance(a);
          var other = luminance(b);
          var lighter = Math.max(one, other);
          var darker = Math.min(one, other);
          return (lighter + 0.05) / (darker + 0.05);
        }

        /* Words have to be legible on the bubble, so the ink is chosen by measured
           contrast rather than by which mode the phone happens to be in. */
        function inkOn(background) {
          return contrastRatio(INK, background) >= contrastRatio(CHALK, background) ? INK : CHALK;
        }
        function isColor(value) {
          return Boolean(parseHexColor(value));
        }
        function describeThemeId(value) {
          var raw = String(value || "").trim();
          if (!raw || raw === "default") return {
            kind: "default"
          };
          if (raw.startsWith("color:")) {
            var color = raw.slice("color:".length);
            return isColor(color) ? {
              kind: "color",
              color: toHex(parseHexColor(color))
            } : {
              kind: "default"
            };
          }
          if (raw.startsWith("preset:")) {
            var id = raw.slice("preset:".length);
            return PRESETS.some(preset => preset.id === id) ? {
              kind: "preset",
              id
            } : {
              kind: "default"
            };
          }
          return {
            kind: "default"
          };
        }
        function themeIdFor(value) {
          var described = describeThemeId(value);
          if (described.kind === "preset") return `preset:${described.id}`;
          if (described.kind === "color") return `color:${described.color}`;
          return "";
        }

        /* One colour is enough to build a whole look: the bubbles stay the same hue as
           the wallpaper but move away from it in lightness, so nothing clashes and the
           contrast between the two bubble colours always has some room. */
        function deriveBubbles(wall) {
          var dark = luminance(wall) < 0.45;
          var received = mix(wall, dark ? "#ffffff" : "#ffffff", dark ? 0.14 : 0.66);
          var sent = mix(wall, "#ffffff", dark ? 0.27 : 0.3);
          return {
            wall,
            received,
            sent
          };
        }
        function resolvePalette(theme) {
          if (theme.kind === "preset") {
            var preset = PRESETS.find(item => item.id === theme.id);
            return {
              light: preset.light,
              dark: preset.dark,
              name: preset.name
            };
          }
          return {
            light: deriveBubbles(theme.color),
            dark: deriveBubbles(theme.color),
            name: theme.color
          };
        }
        function themeForValue(value) {
          var described = describeThemeId(value);
          if (described.kind === "default") return null;
          return resolvePalette(described);
        }
        function buildThemeVars(palette, darkMode) {
          var source = darkMode ? palette.dark : palette.light;
          var text = inkOn(source.sent) === inkOn(source.received) ? inkOn(source.sent) : (luminance(source.sent) + luminance(source.received)) / 2 > 0.4 ? INK : CHALK;
          var header = mix(source.wall, text, darkMode ? 0.1 : 0.06);
          return {
            "--page": source.wall,
            "--received": source.received,
            "--sent": source.sent,
            "--text": text,
            "--muted": mix(text, source.wall, 0.42),
            "--border": mix(text, source.wall, 0.72),
            "--panel": header,
            "--input": mix(source.wall, text, darkMode ? 0.12 : 0.05),
            "--chat-theme-wall": source.wall,
            "--chat-theme-sent": source.sent,
            "--chat-theme-received": source.received
          };
        }
        var VAR_NAMES = ["--page", "--received", "--sent", "--text", "--muted", "--border", "--panel", "--input", "--chat-theme-wall", "--chat-theme-sent", "--chat-theme-received"];
        function applyChatTheme(element, value, darkMode) {
          if (!element) return false;
          var palette = themeForValue(value);
          if (!palette) {
            clearChatTheme(element);
            return false;
          }
          var vars = buildThemeVars(palette, darkMode);
          var _iterator16 = _createForOfIteratorHelper(VAR_NAMES),
            _step16;
          try {
            for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
              var name = _step16.value;
              element.style.setProperty(name, vars[name]);
            }
          } catch (err) {
            _iterator16.e(err);
          } finally {
            _iterator16.f();
          }
          element.setAttribute("data-chat-theme", palette.name || "custom");
          return true;
        }
        function clearChatTheme(element) {
          if (!element) return;
          var _iterator17 = _createForOfIteratorHelper(VAR_NAMES),
            _step17;
          try {
            for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
              var name = _step17.value;
              element.style.removeProperty(name);
            }
          } catch (err) {
            _iterator17.e(err);
          } finally {
            _iterator17.f();
          }
          element.removeAttribute("data-chat-theme");
        }
        function readGlobalTheme(userId) {
          if (!userId) return "";
          try {
            return themeIdFor(localStorage.getItem(GLOBAL_KEY(userId)) || "");
          } catch (_unused23) {
            return "";
          }
        }
        function writeGlobalTheme(userId, value) {
          if (!userId) return;
          try {
            var id = themeIdFor(value);
            if (id) localStorage.setItem(GLOBAL_KEY(userId), id);else localStorage.removeItem(GLOBAL_KEY(userId));
          } catch (_unused24) {
            // Private mode keeps the choice on this session only.
          }
        }
        function clearUserChatTheme(userId) {
          if (!userId) return;
          try {
            localStorage.removeItem(GLOBAL_KEY(userId));
          } catch (_unused25) {
            // Nothing to clean up.
          }
        }

        // Per-chat lock. The flag that says "this chat is locked" is stored with the
        // other chat settings; this file only decides when to ask for the identity
        // again, and remembers the answer for the rest of the visit so opening the
        // same chat twice is not two fingerprint scans.

        function createChatLock({
          getUserId
        }) {
          var unlocked = new Set();
          var identity = null;
          var identityFor = null;

          /* Built on first use, because this module is created before anybody has
             signed in and the keys are per account. */
          function currentIdentity() {
            var userId = getUserId();
            if (!identity || identityFor !== userId) {
              identityFor = userId;
              identity = createIdentityLock({
                userId,
                namespace: "chat"
              });
            }
            return identity;
          }
          document.addEventListener("visibilitychange", () => {
            if (document.visibilityState !== "visible") unlocked.clear();
          });
          return {
            configured: () => currentIdentity().configured(),
            biometricReady: () => currentIdentity().biometricReady(),
            webAuthnReady: () => currentIdentity().webAuthnReady(),
            /* Called before a chat is opened. Resolves true once the person has
               proven who they are, and throws if they back out — the chat then
               simply stays shut. */
            require(peerId, title) {
              return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26() {
                var gate;
                return _regenerator().w(function (_context26) {
                  while (1) switch (_context26.n) {
                    case 0:
                      gate = currentIdentity();
                      if (!(!peerId || !gate.configured())) {
                        _context26.n = 1;
                        break;
                      }
                      return _context26.a(2, true);
                    case 1:
                      if (!unlocked.has(peerId)) {
                        _context26.n = 2;
                        break;
                      }
                      return _context26.a(2, true);
                    case 2:
                      _context26.n = 3;
                      return gate.verify({
                        reason: title ? `Unlock ${title}` : "Unlock this chat",
                        title: "Locked chat",
                        description: "Verify your identity to read this conversation."
                      });
                    case 3:
                      unlocked.add(peerId);
                      return _context26.a(2, true);
                  }
                }, _callee26);
              }))();
            },
            /* Turning a lock on has to leave something to unlock with, so the
               first one sets up biometrics or a PIN. */
            ensureSetup(title) {
              return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27() {
                var gate;
                return _regenerator().w(function (_context27) {
                  while (1) switch (_context27.n) {
                    case 0:
                      gate = currentIdentity();
                      if (!gate.configured()) {
                        _context27.n = 1;
                        break;
                      }
                      return _context27.a(2, true);
                    case 1:
                      _context27.n = 2;
                      return gate.enable({
                        reason: `Lock ${title || "a chat"}`,
                        title: "Locked chat",
                        description: "Choose how to unlock your locked chats."
                      });
                    case 2:
                      return _context27.a(2, true);
                  }
                }, _callee27);
              }))();
            },
            release(peerId) {
              unlocked.delete(peerId);
            }
          };
        }

        /* Durable message outbox. A chat send that fails on dead campus signal used to
           live only in an in-memory Map and vanish on reload, app-close, or opening
           another chat. This writes every outgoing message to IndexedDB before the send
           is attempted, so it survives all three and is re-sent by itself when the
           connection returns. Idempotency is already guaranteed elsewhere: the row id is
           made on the device and used as the primary key, and a duplicate insert is
           caught and re-read instead of sending twice — so this store keys on that same
           rowId and a flush can never double-deliver. Mirrors the offline profile queue
           in profile-sync.js. Written in ES2017 for the oldest WebView we support. */

        var DATABASE_NAME = "campus-connect-outbox";
        var STORE_NAME = "pending-messages";
        function openDatabase() {
          return new Promise((resolve, reject) => {
            var request = indexedDB.open(DATABASE_NAME, 1);
            request.onupgradeneeded = () => {
              request.result.createObjectStore(STORE_NAME, {
                keyPath: "rowId"
              });
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
            request.onblocked = () => reject(new Error("The message outbox is blocked by another tab."));
          });
        }
        function withStore(_x32, _x33) {
          return _withStore.apply(this, arguments);
        }
        function _withStore() {
          _withStore = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee69(mode, operation) {
            var database;
            return _regenerator().w(function (_context69) {
              while (1) switch (_context69.p = _context69.n) {
                case 0:
                  _context69.n = 1;
                  return openDatabase();
                case 1:
                  database = _context69.v;
                  _context69.p = 2;
                  _context69.n = 3;
                  return new Promise((resolve, reject) => {
                    var transaction = database.transaction(STORE_NAME, mode);
                    var request = operation(transaction.objectStore(STORE_NAME));
                    transaction.oncomplete = () => resolve(request && request.result);
                    transaction.onerror = () => reject(transaction.error);
                    transaction.onabort = () => reject(transaction.error || new Error("The queued message could not be saved."));
                  });
                case 3:
                  return _context69.a(2, _context69.v);
                case 4:
                  _context69.p = 4;
                  database.close();
                  return _context69.f(4);
                case 5:
                  return _context69.a(2);
              }
            }, _callee69, null, [[2,, 4, 5]]);
          }));
          return _withStore.apply(this, arguments);
        }
        /* Put a send into the queue. Only serialisable fields are stored; the File is
           kept by structured-clone so an attachment survives a restart and uploads at
           most once. savedAt orders the flush; attempts counts automatic retries. */
        function savePending(entry) {
          return withStore("readwrite", store => store.put({
            rowId: entry.rowId,
            kind: entry.kind,
            recipientId: entry.recipientId || "",
            communityId: entry.communityId || "",
            content: entry.content || "",
            mediaUrl: entry.mediaUrl || "",
            file: entry.file || null,
            viewOnce: Boolean(entry.viewOnce),
            replySnapshot: entry.replySnapshot || null,
            createdAt: entry.createdAt || new Date().toISOString(),
            savedAt: entry.savedAt || Date.now(),
            attempts: entry.attempts || 0
          }));
        }
        function listPending() {
          return withStore("readonly", store => store.getAll()).then(rows => {
            var list = Array.isArray(rows) ? rows : [];
            list.sort((a, b) => a.savedAt - b.savedAt);
            return list;
          });
        }
        function clearPending(rowId) {
          return withStore("readwrite", store => store.delete(rowId));
        }

        /* Edit a text-only queued message in place. Its visible UI id is prefixed with
           `pending-`, but the durable row uses the UUID that will become the server id. */
        function updatePendingContent(rowId, content) {
          return withStore("readwrite", store => {
            var request = store.get(rowId);
            request.onsuccess = () => {
              if (!request.result) return;
              request.result.content = content;
              store.put(request.result);
            };
            return request;
          });
        }

        /* One more failed automatic attempt, so a persistently rejected send eventually
           stops being retried on its own instead of hammering the server. */
        function bumpAttempts(rowId) {
          return withStore("readwrite", store => {
            var get = store.get(rowId);
            get.onsuccess = () => {
              var row = get.result;
              if (!row) return;
              row.attempts = (row.attempts || 0) + 1;
              store.put(row);
            };
            return get;
          });
        }
        var SecureScreen = registerPlugin("SecureScreen");
        var clearPreloadRetry = installVitePreloadRecovery();
        installProfilePhotoViewer();
        initializeLanguageSelector();
        initializeAppInstallation();
        initializeAppSharing();
        initializeSettingsMenus();
        /* A browser that cannot read :has() would otherwise leave the bottom navigation
           lying across an open chat, so the class that opens one is copied onto <body>
           for the plain selector to find. Nothing happens on a browser that can read it. */
        mirrorClass(document.getElementById("messaging"), document.body, "chat-open");
        var elements = {
          messaging: document.getElementById("messaging"),
          search: document.getElementById("conversation-search"),
          conversationList: document.getElementById("conversation-list"),
          communityPanel: document.getElementById("communities-panel"),
          communitiesList: document.getElementById("communities-list"),
          communityForm: document.getElementById("community-form"),
          communityNotice: document.getElementById("community-notice"),
          chatFilters: document.getElementById("chat-filters"),
          chatMessages: document.getElementById("chat-messages"),
          chatName: document.getElementById("chat-name"),
          chatAvatar: document.getElementById("chat-avatar"),
          chatStatus: document.getElementById("chat-status"),
          messageForm: document.getElementById("message-form"),
          messageInput: document.getElementById("message-input"),
          sendButton: document.getElementById("send-button"),
          mediaInput: document.getElementById("message-media"),
          callActions: document.getElementById("call-actions"),
          notice: document.getElementById("message-notice"),
          themeToggle: document.getElementById("theme-toggle")
        };
        var callsSearch = document.getElementById("calls-search");
        var callsGenderSearch = document.getElementById("calls-gender-search");
        var genderSearch = document.getElementById("gender-search");
        var callDirectory = document.getElementById("call-directory");
        var callsNotice = document.getElementById("calls-notice");
        var callHistory = document.getElementById("call-history");
        var callsPicker = document.getElementById("calls-picker");
        var callsAddButton = document.getElementById("calls-add-button");
        var callsMenuButton = document.getElementById("calls-menu-button");
        var callsMenuDialog = document.getElementById("calls-menu-dialog");
        var callWatchButton = document.getElementById("call-watch-button");
        var appBadgeRow = document.getElementById("app-badge-row");
        var appBadgeButton = document.getElementById("app-badge-button");
        var appBadgeHint = document.getElementById("app-badge-hint");
        var callCrashLine = document.getElementById("call-crash-line");
        var clearCallHistoryButton = document.getElementById("clear-call-history-button");
        var keypadDialog = document.getElementById("keypad-dialog");
        var dialDisplay = document.getElementById("dial-display");
        var dialPad = document.getElementById("dial-pad");
        var dialCallLink = document.getElementById("dial-call-button");
        var dialFindButton = document.getElementById("dial-find-button");
        var dialResult = document.getElementById("dial-result");
        var scheduleCallDialog = document.getElementById("schedule-call-dialog");
        var scheduleCallContact = document.getElementById("schedule-call-contact");
        var scheduleCallTime = document.getElementById("schedule-call-time");
        var scheduleCallSaveButton = document.getElementById("schedule-call-save");
        var scheduleCallCancelButton = document.getElementById("schedule-call-cancel");
        var newChatDialog = document.getElementById("new-chat-dialog");
        var newChatSearch = document.getElementById("new-chat-search");
        var newChatBody = document.getElementById("new-chat-body");
        var newChatResult = document.getElementById("new-chat-result");
        var newChatCloseButton = document.getElementById("new-chat-close");
        var newChatGroupButton = document.getElementById("new-chat-group");
        var newChatContactButton = document.getElementById("new-chat-contact");
        var chatGroupButton = document.getElementById("chat-group-button");
        var groupCreateDialog = document.getElementById("group-create-dialog");
        var groupCreateDialogTitle = document.getElementById("group-create-title");
        var groupCreateCloseButton = document.getElementById("group-create-close");
        var groupCreateCancelButton = document.getElementById("group-create-cancel");
        var groupCreateSaveButton = document.getElementById("group-create-save");
        var groupNameField = document.getElementById("group-name-field");
        var groupMemberSearch = document.getElementById("group-member-search");
        var groupPickedLine = document.getElementById("group-picked");
        var groupMemberBody = document.getElementById("group-member-body");
        var groupInfoDialog = document.getElementById("group-info-dialog");
        var groupInfoCloseButton = document.getElementById("group-info-close");
        var groupInfoName = document.getElementById("group-info-name");
        var groupInfoCount = document.getElementById("group-info-count");
        var groupInfoAdmin = document.getElementById("group-info-admin");
        var groupInfoNameField = document.getElementById("group-info-name-field");
        var groupInfoRenameButton = document.getElementById("group-info-rename");
        var groupInfoAddButton = document.getElementById("group-info-add");
        var groupInfoMembers = document.getElementById("group-info-members");
        var groupInfoLeaveButton = document.getElementById("group-info-leave");
        var groupInfoDeleteButton = document.getElementById("group-info-delete");
        var groupInfoNotice = document.getElementById("group-info-notice");
        var memberProfileDialog = document.getElementById("member-profile-dialog");
        var memberProfileAvatar = document.getElementById("member-profile-avatar");
        var startRecordingButton = document.getElementById("start-voice-recording");
        var sendVoiceButton = document.getElementById("send-voice-message");
        var discardVoiceButton = document.getElementById("discard-voice-message");
        var voiceRecorder = document.getElementById("voice-recorder");
        var recTimer = document.getElementById("rec-timer");
        var recWave = document.getElementById("rec-wave");
        var recPlay = document.getElementById("rec-play");
        var attachButton = document.getElementById("attach-button");
        var attachMenu = document.getElementById("attach-menu");
        var emojiToggle = document.getElementById("emoji-toggle");
        var emojiPicker = document.getElementById("emoji-picker");
        var cameraShortcut = document.getElementById("camera-shortcut");
        var blockedMembersList = document.getElementById("blocked-members-list");
        var blockChatMemberButton = document.getElementById("block-chat-member");
        var messageMemberProfileButton = document.getElementById("message-member-profile");
        var invitePanel = document.getElementById("invite-panel");
        var inviteHandle = document.getElementById("invite-handle");
        var inviteLinkOutput = document.getElementById("invite-link");
        var inviteQrContainer = document.getElementById("invite-qr");
        var copyInviteLinkButton = document.getElementById("copy-invite-link");
        var shareInviteLinkButton = document.getElementById("share-invite-link");
        var chatFilterButtons = [...document.querySelectorAll("[data-chat-filter]")];
        var chatHeading = document.querySelector(".conversation-heading");
        var chatOptionsButton = document.getElementById("chat-options-button");
        var chatCameraButton = document.getElementById("chat-camera-button");
        var chatNewButton = document.getElementById("chat-new-button");
        var renameContactButton = document.getElementById("rename-contact-button");
        var contactNameDialog = document.getElementById("contact-name-dialog");
        var contactNameInput = document.getElementById("contact-name-input");
        var saveContactNameButton = document.getElementById("save-contact-name-button");
        var clearContactNameButton = document.getElementById("clear-contact-name-button");
        var cancelContactNameButton = document.getElementById("cancel-contact-name-button");
        var messageActionDialog = document.getElementById("message-action-dialog");
        var editMessageButton = document.getElementById("edit-message-button");
        var deleteMessageMeButton = document.getElementById("delete-message-me-button");
        var deleteMessageAllButton = document.getElementById("delete-message-all-button");
        var messageActionHint = document.getElementById("message-action-hint");
        var closeMessageActionButton = document.getElementById("close-message-action-button");
        var navChatsBadge = document.getElementById("nav-chats-badge");
        var unreadAlertsPending = false;
        var navProfilePhoto = document.getElementById("nav-profile-photo");
        var REFRESH_INTERVAL_MS = 60000;
        var MESSAGE_POLL_INTERVAL_MS = 30000;
        var MESSAGES_PER_PAGE = 100;
        var UNREAD_COUNT_LIMIT = 2000;
        var MESSAGE_BASE_SELECT = "id, sender_id, receiver_id, content, media_url, created_at, is_read";
        var MESSAGE_ACTION_SELECT = `${MESSAGE_BASE_SELECT}, edited_at, deleted_for_everyone, deleted_by`;
        var MESSAGE_RICH_SELECT = `${MESSAGE_ACTION_SELECT}, reply_to, reply_preview`;
        var MESSAGE_EDIT_WINDOW_MS = 20 * 60 * 1000;
        var MESSAGE_RECALL_WINDOW_MS = 15 * 60 * 1000;
        /* Supabase never gives up on a request stuck to a dead campus network, so the
           send button used to stay disabled for minutes. This is how long a send may go
           without reporting any progress at all before we call it undelivered. */
        var SEND_IDLE_TIMEOUT_MS = 20000;
        var PROFILE_REFRESH_INTERVAL_MS = 60000;
        var supabase;
        var currentUser;
        var chatPromotionRows = [];
        var chatPromotionLoadStarted = false;
        var appLock;
        var uploadCampusMedia;
        var signedChatMediaUrls = new Map();
        var pendingChatMediaUrls = new Map();
        var failedChatMediaUrls = new Set();
        var CHAT_MEDIA_LINK_SECONDS = 15 * 60;
        var validateCampusMedia;
        var prepareImageForUpload;
        var prepareVideoForUpload;
        var students = [];
        var allStudents = [];
        var phoneSearchMatchIds = new Set();
        var myStaffRole = false;
        var followingStudentIds = new Set();
        var followerStudentIds = new Set();
        var blockedStudentIds = new Set();
        var contactNames = new Map();
        var lastSeenByStudent = new Map();
        var socialAccessMigrationReady = false;
        var presenceWarningShown = false;
        var communities = [];
        var communityMemberships = new Set();
        var myGroups = [];
        var groupsAvailable = true;
        var groupMemberCache = [];
        var groupPickerMode = "create";
        var groupPickerTarget = null;
        var groupPickedIds = new Set();
        var latestByStudent = new Map();
        var activeStudent = null;
        var activeCommunity = null;
        var chatActivity = null;
        var peerActivity = "";
        var memberProfileStudent = null;
        var activeChatFilter = "all";
        var favoriteStudentIds = new Set();
        var favoriteStorageKey = "";
        var pendingChatInviteIds = new Set();
        var pendingChatInviteStorageKey = "";
        var displayedMessages = [];
        /* Messages this device tried and failed to hand to the server. They stay on
           screen as tappable "not delivered" bubbles instead of disappearing, and the
           entry keeps the draft plus any already-uploaded attachment alive. */
        var failedSends = new Map();
        var hasOlderMessages = false;
        var isLoadingOlderMessages = false;
        var olderMessagesRequestId = 0;
        var refreshTimer;
        var messagesPollTimer;
        var isRefreshing = false;
        var lastProfilesRefreshAt = 0;
        var messagesChannel;
        var messagesRealtimeConnected = false;
        var conversationLoadId = 0;
        var chatActionsAvailable = true;
        var replyColumnsAvailable = true;
        var actionMessage = null;
        var contextMessage = null;
        var pendingReply = null;
        var inlineEditMessage = null;
        var forwardTargets = new Set();
        var callManager;
        var searchRequestId = 0;
        var searchDebounceTimer;
        var mediaRecorder;
        var recordingStream;
        var recordingChunks = [];
        var recordedVoiceFile;
        var recordingTimer;
        var recordingStartedAt;
        var recorderAnalyser;
        var recorderContext;
        var recorderRaf;
        var voicePreviewAudio;
        var voicePreviewUrl;
        var voiceRecorderMode = "hidden";
        var RECORDER_BAR_COUNT = 40;
        var MAX_RECORDING_MS = 10 * 60 * 1000;
        function applyAccessMode() {
          elements.mediaInput.disabled = elements.messageInput.disabled;
          attachButton.disabled = elements.messageInput.disabled;
          emojiToggle.disabled = elements.messageInput.disabled;
          cameraShortcut.disabled = elements.mediaInput.disabled;
          chatCameraButton.disabled = elements.messageInput.disabled;
          chatNewButton.disabled = !currentUser;
          chatOptionsButton.disabled = elements.messageInput.disabled;
          startRecordingButton.disabled = !currentUser || !activeStudent && (!activeCommunity || activeCommunity.kind === "channel" && activeCommunity.owner_id !== currentUser.id);
          syncComposer();
          elements.callActions.classList.toggle("hidden", !activeStudent);
          elements.communityForm.querySelector('button[type="submit"]').disabled = !currentUser;
          blockChatMemberButton.hidden = !activeStudent;
          blockChatMemberButton.textContent = translate(activeStudent && blockedStudentIds.has(activeStudent.id) ? "Unblock" : "Block");
        }
        var PROFILE_BASE_COLUMNS = "id, username, full_name, gender, course, bio, avatar_url, contact_email, contact_phone, share_email, share_phone, is_discoverable";
        function profileColumns() {
          return PROFILE_BASE_COLUMNS + roleColumn();
        }

        // Lecturers are only findable through search by other lecturers and admins.
        // Students, followers and existing chats stay visible to everyone.
        function hiddenByRolePrivacy(profile) {
          if (myStaffRole || profile.role !== "lecturer") return false;
          return !latestByStudent.has(profile.id) && !followerStudentIds.has(profile.id) && !followingStudentIds.has(profile.id);
        }
        function loadMyStaffRole() {
          return _loadMyStaffRole.apply(this, arguments);
        }
        function _loadMyStaffRole() {
          _loadMyStaffRole = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee70() {
            var run, _yield$run, data, error, _yield$run2, role;
            return _regenerator().w(function (_context70) {
              while (1) switch (_context70.n) {
                case 0:
                  if (currentUser) {
                    _context70.n = 1;
                    break;
                  }
                  return _context70.a(2);
                case 1:
                  run = columns => supabase.from("profiles").select(columns).eq("id", currentUser.id).maybeSingle();
                  _context70.n = 2;
                  return run(profileColumns());
                case 2:
                  _yield$run = _context70.v;
                  data = _yield$run.data;
                  error = _yield$run.error;
                  if (!(error && noteMissingRoleColumn(error))) {
                    _context70.n = 4;
                    break;
                  }
                  _context70.n = 3;
                  return run(PROFILE_BASE_COLUMNS);
                case 3:
                  _yield$run2 = _context70.v;
                  data = _yield$run2.data;
                case 4:
                  role = (data === null || data === void 0 ? void 0 : data.role) || "student";
                  myStaffRole = role === "lecturer" || role === "admin";
                case 5:
                  return _context70.a(2);
              }
            }, _callee70);
          }));
          return _loadMyStaffRole.apply(this, arguments);
        }
        function isMissingMigrationObject(error) {
          return (error === null || error === void 0 ? void 0 : error.code) === "42P01" || (error === null || error === void 0 ? void 0 : error.code) === "42883" || (error === null || error === void 0 ? void 0 : error.code) === "42703" || (error === null || error === void 0 ? void 0 : error.code) === "PGRST202" || (error === null || error === void 0 ? void 0 : error.code) === "PGRST204" || (error === null || error === void 0 ? void 0 : error.code) === "PGRST205";
        }

        // Message reads go through here so a database that has not run the
        // edit/delete/reply migrations yet keeps working on fewer columns.
        function messageSelectColumns() {
          return replyColumnsAvailable ? MESSAGE_RICH_SELECT : chatActionsAvailable ? MESSAGE_ACTION_SELECT : MESSAGE_BASE_SELECT;
        }
        function selectMessages(_x34) {
          return _selectMessages.apply(this, arguments);
        }
        function _selectMessages() {
          _selectMessages = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee71(configure) {
            var columns, result;
            return _regenerator().w(function (_context71) {
              while (1) switch (_context71.n) {
                case 0:
                  columns = messageSelectColumns();
                  _context71.n = 1;
                  return configure(columns);
                case 1:
                  result = _context71.v;
                case 2:
                  if (!(result.error && isMissingMigrationObject(result.error) && columns !== MESSAGE_BASE_SELECT)) {
                    _context71.n = 4;
                    break;
                  }
                  if (columns === MESSAGE_RICH_SELECT) {
                    replyColumnsAvailable = false;
                    columns = MESSAGE_ACTION_SELECT;
                  } else {
                    chatActionsAvailable = false;
                    columns = MESSAGE_BASE_SELECT;
                  }
                  _context71.n = 3;
                  return configure(columns);
                case 3:
                  result = _context71.v;
                  _context71.n = 2;
                  break;
                case 4:
                  return _context71.a(2, result);
              }
            }, _callee71);
          }));
          return _selectMessages.apply(this, arguments);
        }
        function visibleForMe(messages, peerId) {
          if (!currentUser) return messages;
          /* "Clear chat" never destroys the other person's copy: the moment the chat
             was cleared is remembered and everything older simply stops showing. */
          var clearedAt = peerId ? Date.parse(chatOrganize.flagsFor(peerId).clearedAt) : NaN;
          return messages.filter(message => !(message.deleted_by || []).includes(currentUser.id) && (!Number.isFinite(clearedAt) || new Date(message.created_at).getTime() > clearedAt));
        }
        function reportPartialLoadFailure(label, error) {
          if (!error) return;
          console.error(`Could not load ${label}:`, error);
          if (isNetworkError(error)) {
            setOfflineBanner(true);
            return;
          }
          if (isMissingMigrationObject(error)) {
            showMigrationWarning();
            return;
          }
          showNotice(`Could not load ${label}: ${error.message}`, true);
        }

        // A broken panel must never take the whole Chats page down with it.
        function runUiStep(_x35, _x36) {
          return _runUiStep.apply(this, arguments);
        }
        function _runUiStep() {
          _runUiStep = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee72(label, step) {
            var _t50;
            return _regenerator().w(function (_context72) {
              while (1) switch (_context72.p = _context72.n) {
                case 0:
                  _context72.p = 0;
                  _context72.n = 1;
                  return step();
                case 1:
                  _context72.n = 4;
                  break;
                case 2:
                  _context72.p = 2;
                  _t50 = _context72.v;
                  console.error(`Could not render ${label}:`, _t50);
                  if (!isNetworkError(_t50)) {
                    _context72.n = 3;
                    break;
                  }
                  setOfflineBanner(true);
                  if (label === "conversation list") renderStudents();
                  return _context72.a(2);
                case 3:
                  showNotice(`Could not render ${label}: ${_t50.message || _t50}`, true);
                case 4:
                  return _context72.a(2);
              }
            }, _callee72, null, [[0, 2]]);
          }));
          return _runUiStep.apply(this, arguments);
        }
        function showMigrationWarning() {
          if (presenceWarningShown) return;
          presenceWarningShown = true;
          showSetupCard({
            target: "#conversation-list",
            position: "before",
            reason: translate("Chats work, but online status, blocking and saved contact names still need one database update.")
          });
        }
        function updateLastSeen() {
          return _updateLastSeen.apply(this, arguments);
        }
        function _updateLastSeen() {
          _updateLastSeen = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee73() {
            var error, _yield$supabase$rpc2, _t51;
            return _regenerator().w(function (_context73) {
              while (1) switch (_context73.p = _context73.n) {
                case 0:
                  if (!(!currentUser || !navigator.onLine || document.visibilityState !== "visible")) {
                    _context73.n = 1;
                    break;
                  }
                  return _context73.a(2);
                case 1:
                  _context73.p = 1;
                  _context73.n = 2;
                  return supabase.rpc("update_last_seen");
                case 2:
                  _yield$supabase$rpc2 = _context73.v;
                  error = _yield$supabase$rpc2.error;
                  _context73.n = 5;
                  break;
                case 3:
                  _context73.p = 3;
                  _t51 = _context73.v;
                  if (!isNetworkError(_t51)) {
                    _context73.n = 4;
                    break;
                  }
                  setOfflineBanner(true);
                  return _context73.a(2);
                case 4:
                  throw _t51;
                case 5:
                  if (error) {
                    _context73.n = 6;
                    break;
                  }
                  return _context73.a(2);
                case 6:
                  console.error("Could not update online status:", error);
                  if (!isNetworkError(error)) {
                    _context73.n = 7;
                    break;
                  }
                  setOfflineBanner(true);
                  return _context73.a(2);
                case 7:
                  if (!isMissingMigrationObject(error)) {
                    _context73.n = 8;
                    break;
                  }
                  showMigrationWarning();
                  return _context73.a(2);
                case 8:
                  showNotice(`Could not update online status: ${error.message}`, true);
                case 9:
                  return _context73.a(2);
              }
            }, _callee73, null, [[1, 3]]);
          }));
          return _updateLastSeen.apply(this, arguments);
        }
        function showNotice(message, isError = false) {
          if (message && /offline|connection|network.*(?:unavailable|failed|error)|(?:fetch|request).*(?:failed|unavailable)|failed to fetch|signaling is unavailable/i.test(message)) {
            message = "";
            isError = false;
          }
          elements.notice.textContent = message;
          elements.notice.classList.toggle("error", isError);
          callsNotice.textContent = message;
          callsNotice.classList.toggle("error", isError);
        }
        function persistPendingChatInvites() {
          if (!pendingChatInviteStorageKey) return;
          try {
            localStorage.setItem(pendingChatInviteStorageKey, JSON.stringify([...pendingChatInviteIds]));
          } catch (error) {
            console.error("Could not save pending chat invitations:", error);
            showNotice(`Could not save pending chat invitations: ${error.message}`, true);
          }
        }
        function setAvatarContent(container, profile) {
          setMemberAvatar(container, profile);
        }
        function studentName(student) {
          return contactNames.get(student === null || student === void 0 ? void 0 : student.id) || memberDisplayName(student);
        }
        function openMemberProfile(student) {
          memberProfileStudent = student;
          setAvatarContent(memberProfileAvatar, student);
          var profileName = document.getElementById("member-profile-name");
          profileName.textContent = studentName(student);
          appendRoleBadge(profileName, student);
          document.getElementById("member-profile-username").textContent = "";
          document.getElementById("member-profile-course").textContent = student.course || "";
          document.getElementById("member-profile-bio").textContent = student.bio || "";
          var sharedContacts = [student.share_email && student.contact_email ? student.contact_email : "", student.share_phone && student.contact_phone ? student.contact_phone : ""].filter(Boolean);
          document.getElementById("member-profile-contact").textContent = sharedContacts.join(" · ");
          var isBlocked = blockedStudentIds.has(student.id);
          messageMemberProfileButton.disabled = isBlocked;
          messageMemberProfileButton.textContent = translate(isBlocked ? "Unblock this member first" : "Message");
          memberProfileDialog.showModal();
        }
        function genderLabel(gender) {
          if (gender === "male") return translate("Male");
          if (gender === "female") return translate("Female");
          if (gender === "other") return translate("Other genders");
          return "";
        }
        function formatTime(value) {
          var date = new Date(value);
          if (Number.isNaN(date.getTime())) return "";
          return new Intl.DateTimeFormat(undefined, {
            hour: "numeric",
            minute: "2-digit"
          }).format(date);
        }
        function renderEmptyMessage(text, withLoginLink = false, welcome = false) {
          var empty = document.createElement("div");
          empty.className = "empty-state";
          if (welcome) {
            empty.classList.add("chat-welcome");
            var heading = document.createElement("strong");
            heading.textContent = translate("No messages here yet…");
            var prompt = document.createElement("p");
            prompt.textContent = translate("Send a message or tap the greeting below.");
            var greeting = document.createElement("button");
            greeting.type = "button";
            greeting.className = "chat-welcome-greeting";
            greeting.textContent = "👋";
            greeting.setAttribute("aria-label", translate("Send a greeting"));
            greeting.addEventListener("click", () => {
              elements.messageInput.value = "👋";
              syncComposer();
              elements.messageForm.requestSubmit();
            });
            empty.append(heading, prompt, greeting);
          } else {
            empty.textContent = text;
          }
          if (withLoginLink) {
            empty.append(" ");
            var link = document.createElement("a");
            link.href = "/";
            link.textContent = "Log in from the home page.";
            empty.appendChild(link);
          }
          elements.chatMessages.replaceChildren(empty);
        }

        /* v1.28: polls in chats, view-once media, and a double-tap heart on
           pictures. A poll is a normal message whose question is the content, with a
           companion row carrying the options; a view-once message carries a marker in
           its content so it still previews and notifies honestly. View-once media is
           fail-closed: the server must claim and return it before the app displays it. */
        var VIEW_ONCE_MARK = "👻 View once\n";
        var pollByMessage = new Map(); // message id -> { id, options, votes }
        var viewOnceOpens = new Map(); // message id -> Set(viewer ids)
        var openingViewOnce = new Set();
        var pollCheckedDone = new Set(); // ids whose poll row was found or ruled out
        var pollRetryAt = new Map(); // id -> when to look again (the companion row may still be flying)
        var opensLastFetchAt = 0;
        var votesLastFetchAt = 0;
        var pendingViewOnce = false;
        function isViewOnceMessage(message) {
          return Boolean(message && String(message.content || "").startsWith(VIEW_ONCE_MARK));
        }
        function viewOnceCaption(message) {
          return String(message.content || "").slice(VIEW_ONCE_MARK.length).trim();
        }
        function viewOnceOpenedFor(message) {
          var opens = viewOnceOpens.get(message.id);
          if (!opens || !opens.size || !currentUser) return false;
          var viewerId = message.sender_id === currentUser.id ? message.receiver_id : currentUser.id;
          return Boolean(viewerId && opens.has(viewerId));
        }
        function hydrateInteractive(_x37) {
          return _hydrateInteractive.apply(this, arguments);
        }
        function _hydrateInteractive() {
          _hydrateInteractive = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee74(messages) {
            var now, changed, wanted, ids, birth, _yield$supabase$from$0, data, error, found, _iterator45, _step45, row, _iterator46, _step46, id, _iterator47, _step47, _id, _iterator48, _step48, _id2, ghosts, _yield$supabase$from$1, _data, _error3, _iterator49, _step49, _row2, opens, threadIds, livePolls, _iterator50, _step50, _step50$value, messageId, _poll, _yield$supabase$from$10, _data2, _error4, byPoll, _iterator51, _step51, _row3, list, _iterator52, _step52, poll, votes, _t52, _t53, _t54, _t55;
            return _regenerator().w(function (_context74) {
              while (1) switch (_context74.p = _context74.n) {
                case 0:
                  if (!(!supabase || !currentUser)) {
                    _context74.n = 1;
                    break;
                  }
                  return _context74.a(2);
                case 1:
                  now = Date.now();
                  changed = false;
                  wanted = messages.filter(message => {
                    if (!message.id || String(message.id).startsWith("pending")) return false;
                    if (pollByMessage.has(message.id) || pollCheckedDone.has(message.id)) return false;
                    var retry = pollRetryAt.get(message.id);
                    return retry === undefined || now >= retry;
                  }).slice(-160);
                  if (!wanted.length) {
                    _context74.n = 14;
                    break;
                  }
                  ids = wanted.map(message => message.id);
                  birth = new Map(wanted.map(message => [message.id, new Date(message.created_at || 0).getTime()]));
                  _context74.p = 2;
                  _context74.n = 3;
                  return supabase.from("polls").select("id, message_id, options, poll_votes(user_id, option_index)").in("message_id", ids);
                case 3:
                  _yield$supabase$from$0 = _context74.v;
                  data = _yield$supabase$from$0.data;
                  error = _yield$supabase$from$0.error;
                  if (!error) {
                    _context74.n = 4;
                    break;
                  }
                  throw error;
                case 4:
                  found = new Set();
                  _iterator45 = _createForOfIteratorHelper(data || []);
                  try {
                    for (_iterator45.s(); !(_step45 = _iterator45.n()).done;) {
                      row = _step45.value;
                      found.add(row.message_id);
                      pollByMessage.set(row.message_id, {
                        id: row.id,
                        options: Array.isArray(row.options) ? row.options : [],
                        votes: (row.poll_votes || []).map(vote => ({
                          userId: vote.user_id,
                          index: Number(vote.option_index)
                        }))
                      });
                      pollCheckedDone.add(row.message_id);
                      changed = true;
                    }
                  } catch (err) {
                    _iterator45.e(err);
                  } finally {
                    _iterator45.f();
                  }
                  _iterator46 = _createForOfIteratorHelper(ids);
                  _context74.p = 5;
                  _iterator46.s();
                case 6:
                  if ((_step46 = _iterator46.n()).done) {
                    _context74.n = 9;
                    break;
                  }
                  id = _step46.value;
                  if (!(found.has(id) || pollCheckedDone.has(id))) {
                    _context74.n = 7;
                    break;
                  }
                  return _context74.a(3, 8);
                case 7:
                  /* A poll message lands a heartbeat before its options row does,
                     so a very recent message is looked at again shortly. An older
                     one is simply not a poll. */
                  if (now - (birth.get(id) || 0) < 5 * 60 * 1000) pollRetryAt.set(id, now + 10000);else pollCheckedDone.add(id);
                case 8:
                  _context74.n = 6;
                  break;
                case 9:
                  _context74.n = 11;
                  break;
                case 10:
                  _context74.p = 10;
                  _t52 = _context74.v;
                  _iterator46.e(_t52);
                case 11:
                  _context74.p = 11;
                  _iterator46.f();
                  return _context74.f(11);
                case 12:
                  _context74.n = 14;
                  break;
                case 13:
                  _context74.p = 13;
                  _t53 = _context74.v;
                  if (isMissingMigrationObject(_t53)) {
                    // No polls table yet: questions stay plain text, quietly.
                    _iterator47 = _createForOfIteratorHelper(ids);
                    try {
                      for (_iterator47.s(); !(_step47 = _iterator47.n()).done;) {
                        _id = _step47.value;
                        pollCheckedDone.add(_id);
                      }
                    } catch (err) {
                      _iterator47.e(err);
                    } finally {
                      _iterator47.f();
                    }
                  } else {
                    _iterator48 = _createForOfIteratorHelper(ids);
                    try {
                      for (_iterator48.s(); !(_step48 = _iterator48.n()).done;) {
                        _id2 = _step48.value;
                        pollRetryAt.set(_id2, now + 60000);
                      }
                    } catch (err) {
                      _iterator48.e(err);
                    } finally {
                      _iterator48.f();
                    }
                  }
                  console.warn("Polls are not available on this database yet:", _t53.message);
                case 14:
                  ghosts = messages.filter(message => message.id && !String(message.id).startsWith("pending") && isViewOnceMessage(message) && message.media_url && !viewOnceOpenedFor(message));
                  if (!(ghosts.length && now - opensLastFetchAt >= 20000)) {
                    _context74.n = 19;
                    break;
                  }
                  opensLastFetchAt = now;
                  _context74.p = 15;
                  _context74.n = 16;
                  return supabase.from("view_once_opens").select("message_id, viewer_id").in("message_id", ghosts.slice(0, 160).map(message => message.id));
                case 16:
                  _yield$supabase$from$1 = _context74.v;
                  _data = _yield$supabase$from$1.data;
                  _error3 = _yield$supabase$from$1.error;
                  if (!_error3) {
                    _context74.n = 17;
                    break;
                  }
                  throw _error3;
                case 17:
                  _iterator49 = _createForOfIteratorHelper(_data || []);
                  try {
                    for (_iterator49.s(); !(_step49 = _iterator49.n()).done;) {
                      _row2 = _step49.value;
                      opens = viewOnceOpens.get(_row2.message_id) || new Set();
                      if (!opens.has(_row2.viewer_id)) {
                        opens.add(_row2.viewer_id);
                        viewOnceOpens.set(_row2.message_id, opens);
                        changed = true;
                      }
                    }
                  } catch (err) {
                    _iterator49.e(err);
                  } finally {
                    _iterator49.f();
                  }
                  _context74.n = 19;
                  break;
                case 18:
                  _context74.p = 18;
                  _t54 = _context74.v;
                  console.warn("View-once records are not available yet:", _t54.message);
                case 19:
                  threadIds = new Set(messages.map(message => message.id));
                  livePolls = [];
                  _iterator50 = _createForOfIteratorHelper(pollByMessage.entries());
                  try {
                    for (_iterator50.s(); !(_step50 = _iterator50.n()).done;) {
                      _step50$value = _slicedToArray(_step50.value, 2), messageId = _step50$value[0], _poll = _step50$value[1];
                      if (_poll.id && threadIds.has(messageId) && !_poll.pendingCreate) livePolls.push(_poll);
                    }
                  } catch (err) {
                    _iterator50.e(err);
                  } finally {
                    _iterator50.f();
                  }
                  if (!(livePolls.length && now - votesLastFetchAt >= 20000)) {
                    _context74.n = 24;
                    break;
                  }
                  votesLastFetchAt = now;
                  _context74.p = 20;
                  _context74.n = 21;
                  return supabase.from("poll_votes").select("poll_id, user_id, option_index").in("poll_id", livePolls.slice(0, 40).map(poll => poll.id));
                case 21:
                  _yield$supabase$from$10 = _context74.v;
                  _data2 = _yield$supabase$from$10.data;
                  _error4 = _yield$supabase$from$10.error;
                  if (!_error4) {
                    _context74.n = 22;
                    break;
                  }
                  throw _error4;
                case 22:
                  byPoll = new Map(livePolls.map(poll => [poll.id, []]));
                  _iterator51 = _createForOfIteratorHelper(_data2 || []);
                  try {
                    for (_iterator51.s(); !(_step51 = _iterator51.n()).done;) {
                      _row3 = _step51.value;
                      list = byPoll.get(_row3.poll_id);
                      if (list) list.push({
                        userId: _row3.user_id,
                        index: Number(_row3.option_index)
                      });
                    }
                  } catch (err) {
                    _iterator51.e(err);
                  } finally {
                    _iterator51.f();
                  }
                  _iterator52 = _createForOfIteratorHelper(livePolls);
                  try {
                    for (_iterator52.s(); !(_step52 = _iterator52.n()).done;) {
                      poll = _step52.value;
                      votes = byPoll.get(poll.id) || [];
                      if (JSON.stringify(votes) !== JSON.stringify(poll.votes)) {
                        poll.votes = votes;
                        changed = true;
                      }
                    }
                  } catch (err) {
                    _iterator52.e(err);
                  } finally {
                    _iterator52.f();
                  }
                  _context74.n = 24;
                  break;
                case 23:
                  _context74.p = 23;
                  _t55 = _context74.v;
                  console.warn("Could not refresh the votes:", _t55.message);
                case 24:
                  if (changed) renderMessages(displayedMessages, false);
                case 25:
                  return _context74.a(2);
              }
            }, _callee74, null, [[20, 23], [15, 18], [5, 10, 11, 12], [2, 13]]);
          }));
          return _hydrateInteractive.apply(this, arguments);
        }
        function buildPollCard(message) {
          var poll = pollByMessage.get(message.id);
          if (!poll || !poll.id || !poll.options.length) return null;
          var card = document.createElement("div");
          card.className = "poll-card";
          var counts = poll.options.map(() => 0);
          var _iterator18 = _createForOfIteratorHelper(poll.votes),
            _step18;
          try {
            for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
              var vote = _step18.value;
              if (counts[vote.index] !== undefined) counts[vote.index] += 1;
            }
          } catch (err) {
            _iterator18.e(err);
          } finally {
            _iterator18.f();
          }
          var total = poll.votes.length;
          var myVote = currentUser ? poll.votes.find(vote => vote.userId === currentUser.id) : null;
          poll.options.forEach((option, index) => {
            var button = document.createElement("button");
            button.type = "button";
            button.className = "poll-option";
            if (myVote && myVote.index === index) button.classList.add("my-vote");
            var share = total ? Math.round(counts[index] / total * 100) : 0;
            var bar = document.createElement("span");
            bar.className = "poll-bar";
            bar.style.width = `${share}%`;
            var label = document.createElement("span");
            label.className = "poll-label";
            label.textContent = `${option}  ·  ${counts[index]}`;
            button.append(bar, label);
            button.addEventListener("click", () => {
              void castVote(poll, index);
            });
            card.appendChild(button);
          });
          var tally = document.createElement("div");
          tally.className = "poll-total";
          tally.textContent = total ? `${total} ${translate("votes")}` : translate("No votes yet");
          card.appendChild(tally);
          return card;
        }
        function castVote(_x38, _x39) {
          return _castVote.apply(this, arguments);
        }
        function _castVote() {
          _castVote = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee75(poll, index) {
            var previous, local, _yield$supabase$from$11, error, _yield$supabase$from$12, _error5, _t56, _t57;
            return _regenerator().w(function (_context75) {
              while (1) switch (_context75.p = _context75.n) {
                case 0:
                  if (!(!currentUser || !poll.id)) {
                    _context75.n = 1;
                    break;
                  }
                  return _context75.a(2);
                case 1:
                  previous = poll.votes.find(vote => vote.userId === currentUser.id);
                  local = poll.votes.filter(vote => vote.userId !== currentUser.id);
                  if (!(previous && previous.index === index)) {
                    _context75.n = 7;
                    break;
                  }
                  _context75.p = 2;
                  _context75.n = 3;
                  return supabase.from("poll_votes").delete().eq("poll_id", poll.id).eq("user_id", currentUser.id);
                case 3:
                  _yield$supabase$from$11 = _context75.v;
                  error = _yield$supabase$from$11.error;
                  if (!error) {
                    _context75.n = 4;
                    break;
                  }
                  throw error;
                case 4:
                  poll.votes = local;
                  _context75.n = 6;
                  break;
                case 5:
                  _context75.p = 5;
                  _t56 = _context75.v;
                  console.error("Could not retract the vote:", _t56.message);
                  showNotice(translate("Your vote could not be saved."), true);
                  return _context75.a(2);
                case 6:
                  _context75.n = 11;
                  break;
                case 7:
                  _context75.p = 7;
                  _context75.n = 8;
                  return supabase.from("poll_votes").upsert({
                    poll_id: poll.id,
                    user_id: currentUser.id,
                    option_index: index
                  }, {
                    onConflict: "poll_id,user_id"
                  });
                case 8:
                  _yield$supabase$from$12 = _context75.v;
                  _error5 = _yield$supabase$from$12.error;
                  if (!_error5) {
                    _context75.n = 9;
                    break;
                  }
                  throw _error5;
                case 9:
                  poll.votes = [...local, {
                    userId: currentUser.id,
                    index
                  }];
                  _context75.n = 11;
                  break;
                case 10:
                  _context75.p = 10;
                  _t57 = _context75.v;
                  console.error("Could not save the vote:", _t57.message);
                  showNotice(translate("Your vote could not be saved."), true);
                  return _context75.a(2);
                case 11:
                  renderMessages(displayedMessages, false);
                case 12:
                  return _context75.a(2);
              }
            }, _callee75, null, [[7, 10], [2, 5]]);
          }));
          return _castVote.apply(this, arguments);
        }
        function likeReaction(message) {
          if (!message || message.pending || !message.id) return;
          if (messageMarks.myReaction(message.id)) return; // always bless, never unbless
          void messageMarks.toggleReaction(message.id, "❤️");
        }
        function buildViewOnceBubble(message) {
          var opened = viewOnceOpenedFor(message);
          var sent = message.sender_id === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
          var veil = document.createElement("button");
          veil.type = "button";
          veil.className = "view-once-veil";
          veil.classList.toggle("is-sent", sent);
          veil.classList.toggle("is-opened", opened);
          var mediaRef = String(message.view_once_mime_type || message.media_url || "").replace(/^(?:view-once-media|private-media):/, "");
          var mediaLabel = mediaRef.startsWith("video/") || isVideoUrl(mediaRef) ? translate("Video") : translate("Photo");
          veil.classList.toggle("is-failed", Boolean(message.failed));
          veil.textContent = opened ? `✓ ${translate("Opened")}` : sent && message.failed ? `① ${mediaLabel} · ${translate("Not delivered")}` : sent ? `① ${mediaLabel}` : `① ${translate("Tap to view")}`;
          veil.setAttribute("aria-label", opened ? translate("Opened") : sent ? `${translate("View once")}: ${mediaLabel}` : translate("Tap to view"));
          if (message.failed && sent) {
            veil.addEventListener("click", event => {
              event.stopPropagation();
              void retryFailedSend(message.id);
            });
          } else if (opened || sent || message.pending) veil.disabled = true;else veil.addEventListener("click", () => void openViewOnceMessage(message));
          return veil;
        }
        function openViewOnceMessage(_x40) {
          return _openViewOnceMessage.apply(this, arguments);
        }
        function _openViewOnceMessage() {
          _openViewOnceMessage = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee76(message) {
            var viewer, stage, secureScreenEnabled, _sessionData$session, _yield$supabase$auth$2, sessionData, sessionError, accessToken, response, detail, _opens, blob, opens, objectUrl, media, _t58;
            return _regenerator().w(function (_context76) {
              while (1) switch (_context76.p = _context76.n) {
                case 0:
                  if (!(!supabase || !currentUser || message.pending || message.receiver_id !== currentUser.id || !message.media_url || viewOnceOpenedFor(message) || openingViewOnce.has(message.id))) {
                    _context76.n = 1;
                    break;
                  }
                  return _context76.a(2);
                case 1:
                  viewer = document.getElementById("viewOnceViewer");
                  stage = document.getElementById("viewOnceStage");
                  if (!(!viewer || !stage)) {
                    _context76.n = 2;
                    break;
                  }
                  return _context76.a(2);
                case 2:
                  openingViewOnce.add(message.id);
                  secureScreenEnabled = false;
                  _context76.p = 3;
                  _context76.n = 4;
                  return supabase.auth.getSession();
                case 4:
                  _yield$supabase$auth$2 = _context76.v;
                  sessionData = _yield$supabase$auth$2.data;
                  sessionError = _yield$supabase$auth$2.error;
                  if (!sessionError) {
                    _context76.n = 5;
                    break;
                  }
                  throw sessionError;
                case 5:
                  accessToken = (_sessionData$session = sessionData.session) === null || _sessionData$session === void 0 ? void 0 : _sessionData$session.access_token;
                  if (accessToken) {
                    _context76.n = 6;
                    break;
                  }
                  throw new Error("Sign in again to open this media.");
                case 6:
                  _context76.n = 7;
                  return fetch(`${supabase.supabaseUrl}/functions/v1/view-once-media`, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      apikey: supabase.supabaseKey,
                      Authorization: `Bearer ${accessToken}`
                    },
                    body: JSON.stringify({
                      messageId: message.id
                    }),
                    cache: "no-store"
                  });
                case 7:
                  response = _context76.v;
                  if (response.ok) {
                    _context76.n = 12;
                    break;
                  }
                  _context76.n = 8;
                  return response.json().catch(() => ({}));
                case 8:
                  detail = _context76.v;
                  if (!(response.status === 409 || detail.code === "ALREADY_OPENED")) {
                    _context76.n = 9;
                    break;
                  }
                  _opens = viewOnceOpens.get(message.id) || new Set();
                  _opens.add(currentUser.id);
                  viewOnceOpens.set(message.id, _opens);
                  renderMessages(displayedMessages, false);
                  showNotice(translate("This media has already been opened."), true);
                  return _context76.a(2);
                case 9:
                  if (!(response.status === 404 && detail.code === "NOT_FOUND")) {
                    _context76.n = 10;
                    break;
                  }
                  showNotice(translate("The secure view-once reader is not deployed on this server yet."), true);
                  return _context76.a(2);
                case 10:
                  if (!(detail.code === "VIEW_ONCE_NOT_READY")) {
                    _context76.n = 11;
                    break;
                  }
                  showNotice(translate("View-once is not ready on this server yet."), true);
                  return _context76.a(2);
                case 11:
                  throw new Error(detail.message || translate("This attachment could not be opened."));
                case 12:
                  _context76.n = 13;
                  return response.blob();
                case 13:
                  blob = _context76.v;
                  if (!(!blob.type.startsWith("image/") && !blob.type.startsWith("video/"))) {
                    _context76.n = 14;
                    break;
                  }
                  throw new Error(translate("This attachment could not be opened."));
                case 14:
                  opens = viewOnceOpens.get(message.id) || new Set();
                  opens.add(currentUser.id);
                  viewOnceOpens.set(message.id, opens);
                  objectUrl = URL.createObjectURL(blob);
                  media = blob.type.startsWith("video/") ? document.createElement("video") : document.createElement("img");
                  media.className = "view-once-media";
                  media.src = objectUrl;
                  media.setAttribute("controlsList", "nodownload noplaybackrate");
                  media.oncontextmenu = event => event.preventDefault();
                  media.addEventListener("dragstart", event => event.preventDefault());
                  if (media instanceof HTMLVideoElement) {
                    media.controls = true;
                    media.autoplay = true;
                    media.playsInline = true;
                    media.preload = "auto";
                  } else {
                    media.alt = viewOnceCaption(message) || translate("View once");
                    media.draggable = false;
                  }
                  stage.replaceChildren(media);
                  viewer.addEventListener("close", () => {
                    var _elements$chatMessage, _elements$chatMessage2;
                    if (secureScreenEnabled) {
                      void SecureScreen.setEnabled({
                        enabled: false
                      }).catch(error => {
                        console.warn("Could not restore normal screen capture after view-once closed:", error);
                      });
                    }
                    if (media instanceof HTMLVideoElement) {
                      media.pause();
                      media.removeAttribute("src");
                      media.load();
                    }
                    stage.replaceChildren();
                    URL.revokeObjectURL(objectUrl);
                    renderMessages(displayedMessages, false);
                    // This viewer is a modal over the current chat; closing it must
                    // leave the conversation visible instead of walking browser history.
                    (_elements$chatMessage = elements.chatMessages) === null || _elements$chatMessage === void 0 || (_elements$chatMessage2 = _elements$chatMessage.focus) === null || _elements$chatMessage2 === void 0 || _elements$chatMessage2.call(_elements$chatMessage, {
                      preventScroll: true
                    });
                  }, {
                    once: true
                  });
                  viewer.addEventListener("cancel", event => {
                    event.preventDefault();
                    if (viewer.open) viewer.close();
                  }, {
                    once: true
                  });
                  if (!Capacitor.isNativePlatform()) {
                    _context76.n = 16;
                    break;
                  }
                  _context76.n = 15;
                  return SecureScreen.setEnabled({
                    enabled: true
                  });
                case 15:
                  secureScreenEnabled = true;
                case 16:
                  viewer.showModal();
                  if (media instanceof HTMLVideoElement) void media.play().catch(() => {});
                  _context76.n = 18;
                  break;
                case 17:
                  _context76.p = 17;
                  _t58 = _context76.v;
                  if (secureScreenEnabled) {
                    void SecureScreen.setEnabled({
                      enabled: false
                    }).catch(() => {});
                  }
                  console.warn("Could not open view-once media:", _t58);
                  showNotice(_t58 instanceof Error ? _t58.message : translate("This attachment could not be opened."), true);
                case 18:
                  _context76.p = 18;
                  openingViewOnce.delete(message.id);
                  return _context76.f(18);
                case 19:
                  return _context76.a(2);
              }
            }, _callee76, null, [[3, 17, 18, 19]]);
          }));
          return _openViewOnceMessage.apply(this, arguments);
        }
        function openViewOncePicker() {
          closeAttachMenu();
          if (activeCommunity || !activeStudent) {
            showNotice(translate("View-once media works in one-to-one chats for now."), true);
            return;
          }
          openFilePicker("photo", {
            viewOnce: true
          });
        }
        function openPollDialog() {
          closeAttachMenu();
          if (activeCommunity || !activeStudent) {
            showNotice(translate("Polls work in one-to-one chats for now."), true);
            return;
          }
          var dialog = document.getElementById("pollDialog");
          if (!dialog) return;
          var question = document.getElementById("pollQuestion");
          if (question) question.value = "";
          var rows = document.getElementById("pollOptions");
          if (rows) {
            rows.replaceChildren();
            for (var index = 0; index < 2; index += 1) addPollOptionRow(rows, "");
          }
          dialog.showModal();
        }
        function addPollOptionRow(rows, value) {
          if (rows.childElementCount >= 8) return;
          var row = document.createElement("div");
          row.className = "poll-option-row";
          var input = document.createElement("input");
          input.type = "text";
          input.maxLength = 80;
          input.value = value;
          input.placeholder = `${rows.childElementCount + 1}. ${translate("Option")}`;
          var remove = document.createElement("button");
          remove.type = "button";
          remove.className = "poll-option-remove";
          remove.setAttribute("aria-label", translate("Remove option"));
          remove.textContent = "✕";
          remove.addEventListener("click", () => {
            if (rows.childElementCount > 2) row.remove();
          });
          row.append(input, remove);
          rows.appendChild(row);
          input.focus();
        }
        function createPollFromDialog() {
          return _createPollFromDialog.apply(this, arguments);
        }
        function _createPollFromDialog() {
          _createPollFromDialog = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee77() {
            var _document$getElementB5;
            var dialog, question, options, recipient, _yield$supabase$from$13, data, error, _yield$supabase$from$14, pollRow, pollError, previous, _t59;
            return _regenerator().w(function (_context77) {
              while (1) switch (_context77.p = _context77.n) {
                case 0:
                  dialog = document.getElementById("pollDialog");
                  question = String(((_document$getElementB5 = document.getElementById("pollQuestion")) === null || _document$getElementB5 === void 0 ? void 0 : _document$getElementB5.value) || "").trim();
                  options = Array.from(document.querySelectorAll("#pollOptions input"), input => String(input.value || "").trim()).filter(Boolean);
                  if (!(!question || options.length < 2)) {
                    _context77.n = 1;
                    break;
                  }
                  showNotice(translate("Ask a question and give at least two options."), true);
                  return _context77.a(2);
                case 1:
                  if (!(!currentUser || !activeStudent)) {
                    _context77.n = 2;
                    break;
                  }
                  return _context77.a(2);
                case 2:
                  recipient = activeStudent;
                  if (dialog) dialog.close();
                  _context77.p = 3;
                  _context77.n = 4;
                  return supabase.from("messages").insert({
                    sender_id: currentUser.id,
                    receiver_id: recipient.id,
                    content: question
                  }).select(messageSelectColumns()).single();
                case 4:
                  _yield$supabase$from$13 = _context77.v;
                  data = _yield$supabase$from$13.data;
                  error = _yield$supabase$from$13.error;
                  if (!error) {
                    _context77.n = 5;
                    break;
                  }
                  throw error;
                case 5:
                  _context77.n = 6;
                  return supabase.from("polls").insert({
                    message_id: data.id,
                    creator_id: currentUser.id,
                    options
                  }).select("id").single();
                case 6:
                  _yield$supabase$from$14 = _context77.v;
                  pollRow = _yield$supabase$from$14.data;
                  pollError = _yield$supabase$from$14.error;
                  if (pollError) {
                    console.warn("Could not attach the poll options:", pollError.message);
                    showNotice(translate("The poll table is not in this database yet — run the polls migration."), true);
                  } else {
                    pollByMessage.set(data.id, {
                      id: pollRow.id,
                      options,
                      votes: []
                    });
                  }
                  renderMessages([...displayedMessages, data], true);
                  previous = latestByStudent.get(recipient.id);
                  latestByStudent.set(recipient.id, {
                    latest: data,
                    unread: (previous === null || previous === void 0 ? void 0 : previous.unread) || 0
                  });
                  void loadStudentsAndConversations({
                    refreshProfiles: false
                  }).catch(() => {});
                  _context77.n = 8;
                  break;
                case 7:
                  _context77.p = 7;
                  _t59 = _context77.v;
                  console.error("Could not send the poll:", _t59.message || _t59);
                  showNotice(translate("Could not send the poll."), true);
                case 8:
                  return _context77.a(2);
              }
            }, _callee77, null, [[3, 7]]);
          }));
          return _createPollFromDialog.apply(this, arguments);
        }
        function createMediaElement(url) {
          if (!url) return null;
          if (url.startsWith("private-media:")) {
            var storageUrl = url;
            var cached = signedChatMediaUrls.get(storageUrl);
            if (failedChatMediaUrls.has(storageUrl)) return null;
            if (!cached || cached.expiresAt <= Date.now()) {
              if (!pendingChatMediaUrls.has(storageUrl)) {
                void signedChatMediaUrl(storageUrl).then(() => {
                  failedChatMediaUrls.delete(storageUrl);
                  if (displayedMessages.some(message => message.media_url === storageUrl)) {
                    renderMessages(displayedMessages, false);
                  }
                }).catch(error => {
                  console.warn("Could not load a private chat attachment:", error);
                  failedChatMediaUrls.add(storageUrl);
                  if (displayedMessages.some(message => message.media_url === storageUrl)) {
                    renderMessages(displayedMessages, false);
                  }
                });
              }
              var loading = document.createElement("span");
              loading.className = "message-file";
              loading.textContent = translate("Loading attachment...");
              return loading;
            }
            url = cached.url;
          }
          var isVideo = isVideoUrl(url);
          var isAudio = isVoiceUrl(url);
          if (isAudio) return createVoicePlayer(url, {
            translate
          });
          var isImage = isImageUrl(url);
          if (!isVideo && !isImage) {
            var attachment = document.createElement("a");
            attachment.className = "message-file";
            attachment.href = url;
            attachment.target = "_blank";
            attachment.rel = "noopener noreferrer";
            attachment.textContent = `📎 ${url.split("?")[0].split("/").pop() || "Download attachment"}`;
            return attachment;
          }
          var media = document.createElement(isVideo ? "video" : "img");
          media.className = "message-media";
          media.src = url;
          if (isVideo) {
            media.controls = true;
            media.playsInline = true;
            media.preload = "metadata";
            /* Do not download the complete clip just because its bubble is in the
               chat. Let the player stream only after the student taps play; the
               previous eager download could transfer a large file that was never
               watched and rapidly consume the organization's cached-egress quota. */
            var voiceOptions = {
              translate,
              onError: message => showNotice(message, true)
            };
            var fallback = element => {
              var play = document.createElement("button");
              play.type = "button";
              play.className = "message-file message-video-open";
              play.textContent = translate("▶ Play video");
              play.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28() {
                var opened;
                return _regenerator().w(function (_context28) {
                  while (1) switch (_context28.n) {
                    case 0:
                      _context28.n = 1;
                      return openInPhonePlayer(url);
                    case 1:
                      opened = _context28.v;
                      if (!opened.ok) window.open(url, "_blank");
                    case 2:
                      return _context28.a(2);
                  }
                }, _callee28);
              })));
              element.replaceWith(play);
            };
            onMediaFailure(media, fallback);
            onMediaStall(media, fallback);
            /* The audio-only verdict needs a decoded frame behind it, so the first
               frame is nudged into view before the probe is even attached. */
            paintFirstFrame(media);
            onAudioOnlyVideo(media, element => replaceWithVoicePlayer(element, _objectSpread(_objectSpread({}, voiceOptions), {}, {
              note: translate("No picture in this file, so it plays as audio.")
            })));
          } else {
            media.alt = "Shared image";
            media.loading = "lazy";
            media.decoding = "async";
          }
          return media;
        }
        function signedChatMediaUrl(mediaUrl) {
          var cached = signedChatMediaUrls.get(mediaUrl);
          if (cached && cached.expiresAt > Date.now()) return Promise.resolve(cached.url);
          if (pendingChatMediaUrls.has(mediaUrl)) return pendingChatMediaUrls.get(mediaUrl);
          var request = resolveCampusMediaUrl(supabase, mediaUrl, CHAT_MEDIA_LINK_SECONDS).then(url => {
            signedChatMediaUrls.set(mediaUrl, {
              url,
              expiresAt: Date.now() + (CHAT_MEDIA_LINK_SECONDS - 30) * 1000
            });
            return url;
          }).finally(() => pendingChatMediaUrls.delete(mediaUrl));
          pendingChatMediaUrls.set(mediaUrl, request);
          return request;
        }
        function loadCommunities() {
          return _loadCommunities.apply(this, arguments);
        }
        function _loadCommunities() {
          _loadCommunities = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee78() {
            var _yield$Promise$all7, _yield$Promise$all8, _yield$Promise$all8$, communityRows, communityError, _yield$Promise$all8$2, memberships, membershipError;
            return _regenerator().w(function (_context78) {
              while (1) switch (_context78.n) {
                case 0:
                  _context78.n = 1;
                  return Promise.all([supabase.from("communities").select("id, owner_id, name, description, kind, created_at").order("created_at", {
                    ascending: false
                  }).limit(500), supabase.from("community_members").select("community_id").eq("user_id", currentUser.id)]);
                case 1:
                  _yield$Promise$all7 = _context78.v;
                  _yield$Promise$all8 = _slicedToArray(_yield$Promise$all7, 2);
                  _yield$Promise$all8$ = _yield$Promise$all8[0];
                  communityRows = _yield$Promise$all8$.data;
                  communityError = _yield$Promise$all8$.error;
                  _yield$Promise$all8$2 = _yield$Promise$all8[1];
                  memberships = _yield$Promise$all8$2.data;
                  membershipError = _yield$Promise$all8$2.error;
                  if (!communityError) {
                    _context78.n = 2;
                    break;
                  }
                  throw communityError;
                case 2:
                  if (!membershipError) {
                    _context78.n = 3;
                    break;
                  }
                  throw membershipError;
                case 3:
                  communities = communityRows || [];
                  communityMemberships = new Set((memberships || []).map(item => item.community_id));
                  renderCommunities();
                case 4:
                  return _context78.a(2);
              }
            }, _callee78);
          }));
          return _loadCommunities.apply(this, arguments);
        }
        function loadCommunitiesSafely() {
          return _loadCommunitiesSafely.apply(this, arguments);
        }
        function _loadCommunitiesSafely() {
          _loadCommunitiesSafely = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee79() {
            var notice, _t60;
            return _regenerator().w(function (_context79) {
              while (1) switch (_context79.p = _context79.n) {
                case 0:
                  if (!isServiceRestrictedMode()) {
                    _context79.n = 1;
                    break;
                  }
                  return _context79.a(2);
                case 1:
                  _context79.p = 1;
                  _context79.n = 2;
                  return loadCommunities();
                case 2:
                  _context79.n = 4;
                  break;
                case 3:
                  _context79.p = 3;
                  _t60 = _context79.v;
                  console.warn("Groups and channels are unavailable:", _t60);
                  communities = [];
                  communityMemberships = new Set();
                  elements.communitiesList.replaceChildren();
                  notice = document.createElement("p");
                  notice.className = "empty-state";
                  notice.textContent = _t60.code && isMissingMigrationObject(_t60) ? "Groups are not available yet. Ask the app owner to run database/RUN_ALL.sql once." : `Groups could not load: ${_t60.message}`;
                  elements.communitiesList.appendChild(notice);
                case 4:
                  return _context79.a(2);
              }
            }, _callee79, null, [[1, 3]]);
          }));
          return _loadCommunitiesSafely.apply(this, arguments);
        }
        function renderCommunities() {
          var query = elements.search.value.trim().toLowerCase();
          var matches = communities.filter(community => `${community.name} ${community.description} ${community.kind}`.toLowerCase().includes(query));
          elements.communitiesList.replaceChildren();
          if (!matches.length) {
            var empty = document.createElement("p");
            empty.className = "empty-state";
            empty.textContent = translate(communities.length ? "No groups or channels match your search." : "No groups or channels yet. Create one or invite friends to start.");
            elements.communitiesList.appendChild(empty);
            return;
          }
          var _iterator19 = _createForOfIteratorHelper(matches),
            _step19;
          try {
            for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
              var community = _step19.value;
              var isMember = communityMemberships.has(community.id);
              var card = document.createElement("article");
              card.className = "community-card";
              var name = document.createElement("h3");
              name.textContent = community.name;
              var kind = document.createElement("span");
              kind.className = "community-meta";
              kind.textContent = translate(community.kind === "channel" ? "Channel" : "Group");
              var description = document.createElement("p");
              description.textContent = community.description || translate("No description yet.");
              var actions = document.createElement("div");
              actions.className = "community-actions";
              var primary = document.createElement("button");
              primary.type = "button";
              primary.dataset.action = isMember ? "open" : "join";
              primary.dataset.id = community.id;
              primary.textContent = translate(isMember ? "Open" : "Join");
              actions.appendChild(primary);
              if (isMember && community.owner_id !== currentUser.id) {
                var leave = document.createElement("button");
                leave.type = "button";
                leave.className = "community-leave";
                leave.dataset.action = "leave";
                leave.dataset.id = community.id;
                leave.textContent = translate("Leave");
                actions.appendChild(leave);
              } else if (community.owner_id === currentUser.id) {
                var owner = document.createElement("span");
                owner.className = "community-meta";
                owner.textContent = translate("You own this");
                actions.appendChild(owner);
              }
              card.append(name, kind, description, actions);
              elements.communitiesList.appendChild(card);
            }
          } catch (err) {
            _iterator19.e(err);
          } finally {
            _iterator19.f();
          }
        }

        // Without a connection the Chats page still has to open, so the last
        // snapshot of conversations and profiles is served from local storage.
        function restoreOfflineChats() {
          var _directory$conversati;
          var directory = getCachedChatDirectory(currentUser.id);
          if (!(directory !== null && directory !== void 0 && (_directory$conversati = directory.conversations) !== null && _directory$conversati !== void 0 && _directory$conversati.length)) return false;
          latestByStudent = new Map(directory.conversations.filter(item => item.latest && /^[0-9a-f-]{36}$/i.test(item.peerId)).map(item => [item.peerId, {
            latest: item.latest,
            unread: item.unread || 0
          }]));
          followingStudentIds = new Set(directory.followingIds || []);
          followerStudentIds = new Set(directory.followerIds || []);
          blockedStudentIds = new Set(directory.blockedIds || []);
          var _iterator20 = _createForOfIteratorHelper(directory.profiles || []),
            _step20;
          try {
            var _loop2 = function _loop2() {
              var profile = _step20.value;
              if (latestByStudent.has(profile.id) && !allStudents.some(item => item.id === profile.id)) {
                allStudents.push(profile);
              }
            };
            for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
              _loop2();
            }
          } catch (err) {
            _iterator20.e(err);
          } finally {
            _iterator20.f();
          }
          students = allStudents;
          void renderStudents();
          renderNavUnread();
          return true;
        }

        /* Unread badges cannot be counted out of the recent message window: a busy term
           pushes a quiet friend's unread message out of the window, and the badge goes
           missing exactly when the student most needs it. Ask the database instead. */
        function loadUnreadCounts() {
          return _loadUnreadCounts.apply(this, arguments);
        }
        function _loadUnreadCounts() {
          _loadUnreadCounts = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee80() {
            var columns, rows, attempt, _yield$supabase$from$15, data, error, counts, _iterator53, _step53, row, _t61;
            return _regenerator().w(function (_context80) {
              while (1) switch (_context80.p = _context80.n) {
                case 0:
                  columns = "sender_id, deleted_by";
                  rows = null;
                  attempt = 0;
                case 1:
                  if (!(attempt < 2)) {
                    _context80.n = 6;
                    break;
                  }
                  _context80.n = 2;
                  return supabase.from("messages").select(columns).eq("receiver_id", currentUser.id).eq("is_read", false).limit(UNREAD_COUNT_LIMIT);
                case 2:
                  _yield$supabase$from$15 = _context80.v;
                  data = _yield$supabase$from$15.data;
                  error = _yield$supabase$from$15.error;
                  if (error) {
                    _context80.n = 3;
                    break;
                  }
                  rows = data || [];
                  return _context80.a(3, 6);
                case 3:
                  if (!(columns === "sender_id" || !isMissingMigrationObject(error))) {
                    _context80.n = 4;
                    break;
                  }
                  reportPartialLoadFailure("your unread counts", error);
                  return _context80.a(3, 6);
                case 4:
                  columns = "sender_id";
                case 5:
                  attempt += 1;
                  _context80.n = 1;
                  break;
                case 6:
                  counts = new Map();
                  _iterator53 = _createForOfIteratorHelper(rows || []);
                  _context80.p = 7;
                  _iterator53.s();
                case 8:
                  if ((_step53 = _iterator53.n()).done) {
                    _context80.n = 11;
                    break;
                  }
                  row = _step53.value;
                  if (!(row.deleted_by || []).includes(currentUser.id)) {
                    _context80.n = 9;
                    break;
                  }
                  return _context80.a(3, 10);
                case 9:
                  counts.set(row.sender_id, (counts.get(row.sender_id) || 0) + 1);
                case 10:
                  _context80.n = 8;
                  break;
                case 11:
                  _context80.n = 13;
                  break;
                case 12:
                  _context80.p = 12;
                  _t61 = _context80.v;
                  _iterator53.e(_t61);
                case 13:
                  _context80.p = 13;
                  _iterator53.f();
                  return _context80.f(13);
                case 14:
                  return _context80.a(2, counts);
              }
            }, _callee80, null, [[7, 12, 13, 14]]);
          }));
          return _loadUnreadCounts.apply(this, arguments);
        }
        function loadStudentsAndConversations() {
          return _loadStudentsAndConversations.apply(this, arguments);
        }
        function _loadStudentsAndConversations() {
          _loadStudentsAndConversations = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee81({
            refreshProfiles = true,
            organizeReady = null,
            staffReady = null
          } = {}) {
            var _getCachedChatDirecto;
            var restoredChats, loading, shouldRefreshProfiles, buildProfilesRequest, profilesRequest, messagesRequest, relationshipsRequest, groupsRequest, unreadRequest, blocksRequest, contactNamesRequest, _yield$Promise$all9, _yield$Promise$all0, _yield$Promise$all0$, profiles, profilesError, _yield$Promise$all0$2, messages, messagesError, _yield$Promise$all0$3, relationships, relationshipsError, _yield$Promise$all0$4, groupRows, groupsError, unreadCounts, savedConversations, blocksResult, contactNamesResult, retry, _retry, blocks, blocksError, contactNameRows, contactNamesError, _iterator54, _step54, row, visibleProfiles, visibleIds, conversationIds, conversationProfiles, byIds, _yield$byIds, data, error, _yield$byIds2, mutualIds, _yield$supabase$from$16, presence, presenceError, acceptedInvite, _iterator55, _step55, message, otherId, _iterator56, _step56, saved, _iterator57, _step57, _step57$value, _peerId, count, _t62, _t63, _t64;
            return _regenerator().w(function (_context81) {
              while (1) switch (_context81.p = _context81.n) {
                case 0:
                  /* Paint the device's copy before waiting on network-backed settings. The
                     organisation module seeds local flags synchronously, so this honors
                     this phone's archived, muted, and locked chats. */
                  restoredChats = restoreOfflineChats();
                  if (!restoredChats) {
                    loading = document.createElement("p");
                    loading.className = "empty-state";
                    loading.setAttribute("role", "status");
                    loading.textContent = translate("Loading your chats…");
                    elements.conversationList.replaceChildren(loading);
                  }
                  if (!(!navigator.onLine || isServiceRestrictedMode())) {
                    _context81.n = 1;
                    break;
                  }
                  setOfflineBanner(true);
                  renderStudents();
                  return _context81.a(2);
                case 1:
                  if (!organizeReady) {
                    _context81.n = 5;
                    break;
                  }
                  _context81.p = 2;
                  _context81.n = 3;
                  return organizeReady;
                case 3:
                  _context81.n = 5;
                  break;
                case 4:
                  _context81.p = 4;
                  _t62 = _context81.v;
                case 5:
                  shouldRefreshProfiles = refreshProfiles || Date.now() - lastProfilesRefreshAt >= PROFILE_REFRESH_INTERVAL_MS;
                  buildProfilesRequest = () => supabase.from("profiles").select(profileColumns()).neq("id", currentUser.id).eq("is_discoverable", true).order("username", {
                    ascending: true
                  }).limit(500);
                  profilesRequest = shouldRefreshProfiles ? buildProfilesRequest() : Promise.resolve({
                    data: allStudents,
                    error: null
                  });
                  messagesRequest = supabase.from("messages").select(messageSelectColumns()).or(`sender_id.eq.${currentUser.id},receiver_id.eq.${currentUser.id}`).order("created_at", {
                    ascending: false
                  }).limit(1000);
                  relationshipsRequest = supabase.from("follows").select("follower_id, following_id").or(`follower_id.eq.${currentUser.id},following_id.eq.${currentUser.id}`)
                  /* The Sets built from this are the door keepers now, so the list is
                     asked for more than the default page and never left short. */.limit(2000);
                  groupsRequest = loadGroups(supabase).then(rows => ({
                    data: rows,
                    error: null
                  })).catch(error => ({
                    data: null,
                    error
                  }));
                  unreadRequest = loadUnreadCounts();
                  /* Blocked members and saved contact names used to be paid for one round
                     trip after the whole batch landed, though nothing about them depends on
                     the batch. They fly with it now and the list paints a trip sooner. */
                  blocksRequest = supabase.from("user_blocks").select("blocked_id");
                  contactNamesRequest = supabase.from("contact_names").select("peer_id,name");
                  _context81.n = 6;
                  return Promise.all([profilesRequest, messagesRequest, relationshipsRequest, groupsRequest, unreadRequest, Promise.resolve(((_getCachedChatDirecto = getCachedChatDirectory(currentUser.id)) === null || _getCachedChatDirecto === void 0 ? void 0 : _getCachedChatDirecto.conversations) || []), blocksRequest, contactNamesRequest]);
                case 6:
                  _yield$Promise$all9 = _context81.v;
                  _yield$Promise$all0 = _slicedToArray(_yield$Promise$all9, 8);
                  _yield$Promise$all0$ = _yield$Promise$all0[0];
                  profiles = _yield$Promise$all0$.data;
                  profilesError = _yield$Promise$all0$.error;
                  _yield$Promise$all0$2 = _yield$Promise$all0[1];
                  messages = _yield$Promise$all0$2.data;
                  messagesError = _yield$Promise$all0$2.error;
                  _yield$Promise$all0$3 = _yield$Promise$all0[2];
                  relationships = _yield$Promise$all0$3.data;
                  relationshipsError = _yield$Promise$all0$3.error;
                  _yield$Promise$all0$4 = _yield$Promise$all0[3];
                  groupRows = _yield$Promise$all0$4.data;
                  groupsError = _yield$Promise$all0$4.error;
                  unreadCounts = _yield$Promise$all0[4];
                  savedConversations = _yield$Promise$all0[5];
                  blocksResult = _yield$Promise$all0[6];
                  contactNamesResult = _yield$Promise$all0[7];
                  if (!(profilesError && noteMissingRoleColumn(profilesError))) {
                    _context81.n = 8;
                    break;
                  }
                  _context81.n = 7;
                  return buildProfilesRequest();
                case 7:
                  retry = _context81.v;
                  profiles = retry.data;
                  profilesError = retry.error;
                case 8:
                  if (!(messagesError && chatActionsAvailable && isMissingMigrationObject(messagesError))) {
                    _context81.n = 10;
                    break;
                  }
                  chatActionsAvailable = false;
                  _context81.n = 9;
                  return supabase.from("messages").select(MESSAGE_BASE_SELECT).or(`sender_id.eq.${currentUser.id},receiver_id.eq.${currentUser.id}`).order("created_at", {
                    ascending: false
                  }).limit(1000);
                case 9:
                  _retry = _context81.v;
                  messages = _retry.data;
                  messagesError = _retry.error;
                case 10:
                  if (profilesError) reportPartialLoadFailure("the student list", profilesError);
                  if (messagesError) reportPartialLoadFailure("your conversations", messagesError);
                  if (relationshipsError) reportPartialLoadFailure("your connections", relationshipsError);
                  if (groupsError) {
                    // A database that has not been given PART 17 simply has no groups, and
                    // asking for them on every refresh would keep printing the same warning.
                    if (isMissingGroupObjects(groupsError)) {
                      groupsAvailable = false;
                      myGroups = [];
                    } else {
                      reportPartialLoadFailure("your groups", groupsError);
                    }
                  } else {
                    groupsAvailable = true;
                    myGroups = groupRows || [];
                  }
                  blocks = blocksResult.data, blocksError = blocksResult.error;
                  if (blocksError && !isMissingMigrationObject(blocksError)) {
                    reportPartialLoadFailure("your blocked members", blocksError);
                  }
                  socialAccessMigrationReady = !blocksError;
                  contactNameRows = contactNamesResult.data, contactNamesError = contactNamesResult.error;
                  if (contactNamesError && !isMissingMigrationObject(contactNamesError)) {
                    reportPartialLoadFailure("your saved contact names", contactNamesError);
                  }
                  if (contactNameRows) {
                    contactNames.clear();
                    _iterator54 = _createForOfIteratorHelper(contactNameRows);
                    try {
                      for (_iterator54.s(); !(_step54 = _iterator54.n()).done;) {
                        row = _step54.value;
                        contactNames.set(row.peer_id, row.name);
                      }
                    } catch (err) {
                      _iterator54.e(err);
                    } finally {
                      _iterator54.f();
                    }
                  }
                  if (activeStudent && !activeCommunity) {
                    elements.chatName.textContent = studentName(activeStudent);
                  }
                  followingStudentIds = new Set((relationships || []).filter(row => row.follower_id === currentUser.id).map(row => row.following_id));
                  followerStudentIds = new Set((relationships || []).filter(row => row.following_id === currentUser.id).map(row => row.follower_id));
                  blockedStudentIds = new Set((blocks || []).map(row => row.blocked_id));
                  if (!staffReady) {
                    _context81.n = 14;
                    break;
                  }
                  _context81.p = 11;
                  _context81.n = 12;
                  return staffReady;
                case 12:
                  _context81.n = 14;
                  break;
                case 13:
                  _context81.p = 13;
                  _t63 = _context81.v;
                case 14:
                  if (!shouldRefreshProfiles) {
                    _context81.n = 19;
                    break;
                  }
                  visibleProfiles = (profiles || []).filter(profile => !hiddenByRolePrivacy(profile));
                  visibleIds = new Set(visibleProfiles.map(profile => profile.id));
                  conversationIds = [...new Set([...(messages || []).flatMap(message => [message.sender_id === currentUser.id ? message.receiver_id : message.sender_id]), ...savedConversations.map(item => item.peerId), ...pendingChatInviteIds, ...followerStudentIds])].filter(id => id !== currentUser.id && !visibleIds.has(id));
                  conversationProfiles = [];
                  if (!conversationIds.length) {
                    _context81.n = 18;
                    break;
                  }
                  byIds = columns => supabase.from("profiles").select(columns).in("id", conversationIds);
                  _context81.n = 15;
                  return byIds(profileColumns());
                case 15:
                  _yield$byIds = _context81.v;
                  data = _yield$byIds.data;
                  error = _yield$byIds.error;
                  if (!(error && noteMissingRoleColumn(error))) {
                    _context81.n = 17;
                    break;
                  }
                  _context81.n = 16;
                  return byIds(PROFILE_BASE_COLUMNS);
                case 16:
                  _yield$byIds2 = _context81.v;
                  data = _yield$byIds2.data;
                  error = _yield$byIds2.error;
                case 17:
                  if (error) {
                    reportPartialLoadFailure("the profiles in your chats", error);
                  } else {
                    conversationProfiles = data || [];
                  }
                case 18:
                  allStudents = [...visibleProfiles, ...conversationProfiles];
                  lastProfilesRefreshAt = Date.now();
                case 19:
                  students = allStudents;
                  latestByStudent = new Map();
                  _context81.n = 20;
                  return runUiStep("the blocked members panel", renderBlockedMembers);
                case 20:
                  mutualIds = allStudents.filter(profile => followingStudentIds.has(profile.id) && followerStudentIds.has(profile.id)).map(profile => profile.id);
                  if (!mutualIds.length) {
                    _context81.n = 22;
                    break;
                  }
                  _context81.n = 21;
                  return supabase.from("user_presence").select("user_id, last_seen_at").in("user_id", mutualIds);
                case 21:
                  _yield$supabase$from$16 = _context81.v;
                  presence = _yield$supabase$from$16.data;
                  presenceError = _yield$supabase$from$16.error;
                  if (presenceError) {
                    reportPartialLoadFailure("online status", presenceError);
                    socialAccessMigrationReady = false;
                  }
                  lastSeenByStudent = new Map((presence || []).map(item => [item.user_id, item.last_seen_at]));
                  _context81.n = 23;
                  break;
                case 22:
                  lastSeenByStudent.clear();
                case 23:
                  acceptedInvite = [...pendingChatInviteIds].map(id => allStudents.find(profile => profile.id === id)).find(profile => profile && followingStudentIds.has(profile.id) && followerStudentIds.has(profile.id));
                  if (acceptedInvite && document.visibilityState === "visible") {
                    pendingChatInviteIds.delete(acceptedInvite.id);
                    persistPendingChatInvites();
                  }
                  _iterator55 = _createForOfIteratorHelper(messages || []);
                  try {
                    for (_iterator55.s(); !(_step55 = _iterator55.n()).done;) {
                      message = _step55.value;
                      otherId = message.sender_id === currentUser.id ? message.receiver_id : message.sender_id;
                      /* The window arrives newest first, so the first row seen for a peer is
                         their latest message. */
                      if (!latestByStudent.has(otherId)) {
                        latestByStudent.set(otherId, {
                          latest: message,
                          unread: unreadCounts.get(otherId) || 0
                        });
                      }
                    }

                    /* A chat whose newest message is older than this window is still the
                       student's chat, so the last preview this phone saw keeps the row on the
                       list instead of letting it vanish. */
                  } catch (err) {
                    _iterator55.e(err);
                  } finally {
                    _iterator55.f();
                  }
                  _iterator56 = _createForOfIteratorHelper(savedConversations);
                  _context81.p = 24;
                  _iterator56.s();
                case 25:
                  if ((_step56 = _iterator56.n()).done) {
                    _context81.n = 29;
                    break;
                  }
                  saved = _step56.value;
                  if (!(!(saved !== null && saved !== void 0 && saved.latest) || latestByStudent.has(saved.peerId))) {
                    _context81.n = 26;
                    break;
                  }
                  return _context81.a(3, 28);
                case 26:
                  if (/^[0-9a-f-]{36}$/i.test(saved.peerId)) {
                    _context81.n = 27;
                    break;
                  }
                  return _context81.a(3, 28);
                case 27:
                  latestByStudent.set(saved.peerId, {
                    latest: saved.latest,
                    unread: unreadCounts.get(saved.peerId) || 0
                  });
                case 28:
                  _context81.n = 25;
                  break;
                case 29:
                  _context81.n = 31;
                  break;
                case 30:
                  _context81.p = 30;
                  _t64 = _context81.v;
                  _iterator56.e(_t64);
                case 31:
                  _context81.p = 31;
                  _iterator56.f();
                  return _context81.f(31);
                case 32:
                  // Unread from a peer this phone has never opened still has to be counted.
                  _iterator57 = _createForOfIteratorHelper(unreadCounts);
                  try {
                    for (_iterator57.s(); !(_step57 = _iterator57.n()).done;) {
                      _step57$value = _slicedToArray(_step57.value, 2), _peerId = _step57$value[0], count = _step57$value[1];
                      if (!latestByStudent.has(_peerId)) latestByStudent.set(_peerId, {
                        latest: null,
                        unread: count
                      });
                    }
                  } catch (err) {
                    _iterator57.e(err);
                  } finally {
                    _iterator57.f();
                  }
                  if (navigator.onLine) {
                    cacheChatDirectory(currentUser.id, {
                      profiles: allStudents.filter(profile => latestByStudent.has(profile.id)),
                      followingIds: [...followingStudentIds],
                      followerIds: [...followerStudentIds],
                      blockedIds: [...blockedStudentIds],
                      conversations: [...latestByStudent.entries()].map(([peerId, conversation]) => ({
                        peerId,
                        latest: conversation.latest,
                        unread: conversation.unread
                      }))
                    });
                  }
                  _context81.n = 33;
                  return runUiStep("the conversation list", renderStudents);
                case 33:
                  if (acceptedInvite && document.visibilityState === "visible") {
                    void openConversation(acceptedInvite);
                  }
                case 34:
                  return _context81.a(2);
              }
            }, _callee81, null, [[24, 30, 31, 32], [11, 13], [2, 4]]);
          }));
          return _loadStudentsAndConversations.apply(this, arguments);
        }
        function scheduleMemberSearch(query, destination) {
          searchRequestId += 1;
          var requestId = searchRequestId;
          window.clearTimeout(searchDebounceTimer);
          searchDebounceTimer = window.setTimeout(() => {
            void searchMembers(query, destination, requestId);
          }, 250);
        }
        function searchMembers(_x41, _x42, _x43) {
          return _searchMembers.apply(this, arguments);
        }
        function _searchMembers() {
          _searchMembers = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee82(query, destination, requestId) {
            var safeQuery, terms, selectedGender, buildSearch, _yield$buildSearch, data, error, _yield$buildSearch2, phoneDigits, phoneMatches, _yield$supabase$rpc3, byPhone, phoneError, merged, _iterator58, _step58, profile, visible;
            return _regenerator().w(function (_context82) {
              while (1) switch (_context82.n) {
                case 0:
                  if (currentUser) {
                    _context82.n = 1;
                    break;
                  }
                  return _context82.a(2);
                case 1:
                  safeQuery = normalizeMemberSearch(query).replace(/[,%()'"\\*]/g, " ").replace(/\s+/g, " ").trim();
                  terms = safeQuery.split(" ").filter(Boolean).slice(0, 8);
                  selectedGender = destination === "calls" ? callsGenderSearch.value : genderSearch.value;
                  if (!(!terms.length && !selectedGender)) {
                    _context82.n = 2;
                    break;
                  }
                  phoneSearchMatchIds = new Set();
                  students = allStudents;
                  renderStudents();
                  return _context82.a(2);
                case 2:
                  buildSearch = columns => {
                    var profilesRequest = supabase.from("profiles").select(columns).neq("id", currentUser.id).order("username", {
                      ascending: true
                    });
                    if (destination === "calls") {
                      profilesRequest = profilesRequest.eq("is_discoverable", true);
                    } else if (followerStudentIds.size) {
                      var followerIds = [...followerStudentIds].filter(id => /^[0-9a-f-]{36}$/i.test(id));
                      profilesRequest = profilesRequest.or(`is_discoverable.eq.true,id.in.(${followerIds.join(",")})`);
                    } else {
                      profilesRequest = profilesRequest.eq("is_discoverable", true);
                    }
                    if (terms.length) {
                      var termGroups = terms.map(term => `or(username.ilike.%${term}%,full_name.ilike.%${term}%,gender.eq.${term},course.ilike.%${term}%,and(share_email.eq.true,contact_email.ilike.%${term}%),and(share_phone.eq.true,contact_phone.ilike.%${term}%))`);
                      profilesRequest = profilesRequest.or(`and(${termGroups.join(",")})`);
                    }
                    if (selectedGender) profilesRequest = profilesRequest.eq("gender", selectedGender);
                    return profilesRequest.limit(100);
                  };
                  _context82.n = 3;
                  return buildSearch(profileColumns());
                case 3:
                  _yield$buildSearch = _context82.v;
                  data = _yield$buildSearch.data;
                  error = _yield$buildSearch.error;
                  if (!(error && noteMissingRoleColumn(error))) {
                    _context82.n = 5;
                    break;
                  }
                  _context82.n = 4;
                  return buildSearch(PROFILE_BASE_COLUMNS);
                case 4:
                  _yield$buildSearch2 = _context82.v;
                  data = _yield$buildSearch2.data;
                  error = _yield$buildSearch2.error;
                case 5:
                  if (!error) {
                    _context82.n = 6;
                    break;
                  }
                  console.error("Could not search members and universities:", error);
                  showNotice(`Could not search members: ${error.message}`, true);
                  return _context82.a(2);
                case 6:
                  if (!(requestId !== searchRequestId)) {
                    _context82.n = 7;
                    break;
                  }
                  return _context82.a(2);
                case 7:
                  // Private registered numbers are not included in normal profile search.
                  // The exact-match RPC applies discoverability and block rules server-side
                  // and returns only the member card, never the hidden number.
                  phoneDigits = safeQuery.replace(/\D/g, "");
                  phoneMatches = [];
                  if (!(phoneDigits.length >= 7)) {
                    _context82.n = 9;
                    break;
                  }
                  _context82.n = 8;
                  return supabase.rpc("find_member_by_phone", {
                    p_phone: safeQuery
                  });
                case 8:
                  _yield$supabase$rpc3 = _context82.v;
                  byPhone = _yield$supabase$rpc3.data;
                  phoneError = _yield$supabase$rpc3.error;
                  if (!phoneError) {
                    phoneMatches = byPhone || [];
                  } else if (!isMissingMigrationObject(phoneError)) {
                    console.warn("Could not look up a member by phone:", phoneError);
                  }
                case 9:
                  if (!(requestId !== searchRequestId)) {
                    _context82.n = 10;
                    break;
                  }
                  return _context82.a(2);
                case 10:
                  phoneSearchMatchIds = new Set(phoneMatches.map(profile => profile.id));
                  merged = new Map((data || []).map(profile => [profile.id, profile]));
                  _iterator58 = _createForOfIteratorHelper(phoneMatches);
                  try {
                    for (_iterator58.s(); !(_step58 = _iterator58.n()).done;) {
                      profile = _step58.value;
                      if (!merged.has(profile.id)) merged.set(profile.id, profile);
                    }
                  } catch (err) {
                    _iterator58.e(err);
                  } finally {
                    _iterator58.f();
                  }
                  visible = [...merged.values()].filter(profile => !hiddenByRolePrivacy(profile));
                  if (destination === "calls") {
                    renderCallDirectory(visible);
                  } else {
                    students = visible;
                    renderStudents();
                  }
                case 11:
                  return _context82.a(2);
              }
            }, _callee82);
          }));
          return _searchMembers.apply(this, arguments);
        }
        function studentSearchText(student) {
          return [studentName(student), student.username, genderLabel(student.gender), student.course, student.share_email ? student.contact_email : "", student.share_phone ? student.contact_phone : ""].filter(Boolean).join(" ").toLowerCase();
        }
        function normalizeMemberSearch(value) {
          return value.normalize("NFKC").replace(/\s+/g, " ").trim();
        }
        function memberMatchesSearch(student, query) {
          var terms = normalizeMemberSearch(query).toLowerCase().split(" ").filter(Boolean);
          if (!terms.length) return true;
          var searchableText = studentSearchText(student);
          return terms.every(term => searchableText.includes(term));
        }
        function totalUnread() {
          var total = 0;
          var _iterator21 = _createForOfIteratorHelper(latestByStudent.values()),
            _step21;
          try {
            for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
              var conversation = _step21.value;
              total += (conversation === null || conversation === void 0 ? void 0 : conversation.unread) || 0;
            }
          } catch (err) {
            _iterator21.e(err);
          } finally {
            _iterator21.f();
          }
          var _iterator22 = _createForOfIteratorHelper(myGroups),
            _step22;
          try {
            for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
              var group = _step22.value;
              total += group.unread_count || 0;
            }
          } catch (err) {
            _iterator22.e(err);
          } finally {
            _iterator22.f();
          }
          return total;
        }
        function renderNavUnread() {
          var total = totalUnread();
          /* The digit on the icon is the same number this row of the tab bar paints,
             and it is handed over here because this page has counted both chats and
             groups. Zero takes the digit off; nothing else can. */
          void setMessageBadge(total);
          if (navChatsBadge) {
            navChatsBadge.textContent = total > 99 ? "99+" : String(total);
            navChatsBadge.classList.toggle("hidden", total <= 0);
          }
          /* iOS keeps the number on the icon until the tray is emptied, so reading
             everything is what takes the badge away. */
          if (total > 0) {
            unreadAlertsPending = true;
          } else if (unreadAlertsPending) {
            unreadAlertsPending = false;
            void clearMessageAlerts();
          }
        }
        function loadNavProfilePhoto() {
          return _loadNavProfilePhoto.apply(this, arguments);
        }
        function _loadNavProfilePhoto() {
          _loadNavProfilePhoto = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee83() {
            var _yield$supabase$from$17, data, error;
            return _regenerator().w(function (_context83) {
              while (1) switch (_context83.n) {
                case 0:
                  _context83.n = 1;
                  return supabase.from("profiles").select("avatar_url").eq("id", currentUser.id).maybeSingle();
                case 1:
                  _yield$supabase$from$17 = _context83.v;
                  data = _yield$supabase$from$17.data;
                  error = _yield$supabase$from$17.error;
                  if (!(error || !data)) {
                    _context83.n = 2;
                    break;
                  }
                  return _context83.a(2);
                case 2:
                  setMemberAvatar(navProfilePhoto, data);
                case 3:
                  return _context83.a(2);
              }
            }, _callee83);
          }));
          return _loadNavProfilePhoto.apply(this, arguments);
        }
        /* A chat row is someone the user actually talks to: a mutual friend, a
           conversation that already exists, or a request waiting to be accepted.
           Everyone else who registered belongs in the People list. */
        function isIncomingChatRequest(student) {
          return followerStudentIds.has(student.id) && !followingStudentIds.has(student.id);
        }
        function isChatContact(student) {
          var conversation = latestByStudent.get(student.id);
          return !!(conversation !== null && conversation !== void 0 && conversation.latest) || !!(conversation !== null && conversation !== void 0 && conversation.unread) || isIncomingChatRequest(student) || followingStudentIds.has(student.id) && followerStudentIds.has(student.id);
        }

        /* The one place that decides friendship for the chat door: both sides must
           follow each other. The database now refuses a message to anyone short of
           this, so the app asks the same question before it opens a chat. */
        function isMutualFriend(id) {
          return followingStudentIds.has(id) && followerStudentIds.has(id);
        }

        /* A pending invitation from the other side is not a stranger, so the door
           names the one step that actually opens it. */
        function chatDoorNotice(student) {
          return isIncomingChatRequest(student) ? translate("They are waiting to chat. Accept their invitation first.") : translate("You can only chat with a friend. Invite them first, and the chat opens once they accept.");
        }

        /* ------------------------------------------------------------
         * Found documents, read where a student actually looks for news
         * about himself: the chat list. This row is drawn from
         * my_found_items(), which the database already strips of the
         * finder, and it writes nothing into `messages` - so a picked-up
         * ID card can never turn into a conversation, a post, or a name.
         * ------------------------------------------------------------ */
        var foundItems = [];
        function refreshFoundChats() {
          return _refreshFoundChats.apply(this, arguments);
        }
        function _refreshFoundChats() {
          _refreshFoundChats = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee84() {
            var module$1, rows, changed, _t65;
            return _regenerator().w(function (_context84) {
              while (1) switch (_context84.p = _context84.n) {
                case 0:
                  if (!(!supabase || !currentUser)) {
                    _context84.n = 1;
                    break;
                  }
                  return _context84.a(2);
                case 1:
                  _context84.p = 1;
                  _context84.n = 2;
                  return __vitePreload(() => module.import('./found-items-legacy-bdrhU5fN.js').then(n => n.N), false              ? __VITE_PRELOAD__ : void 0);
                case 2:
                  module$1 = _context84.v;
                  _context84.n = 4;
                  break;
                case 3:
                  _context84.p = 3;
                  _t65 = _context84.v;
                  console.warn("The found documents module could not be loaded:", _t65);
                  return _context84.a(2);
                case 4:
                  _context84.n = 5;
                  return module$1.loadMyFoundItems(supabase);
                case 5:
                  rows = _context84.v;
                  if (rows) {
                    _context84.n = 6;
                    break;
                  }
                  return _context84.a(2);
                case 6:
                  changed = JSON.stringify(rows) !== JSON.stringify(foundItems);
                  foundItems = rows;
                  if (changed) renderStudents();
                case 7:
                  return _context84.a(2);
              }
            }, _callee84, null, [[1, 3]]);
          }));
          return _refreshFoundChats.apply(this, arguments);
        }
        function foundWhenLabel(value) {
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
        function foundPreview(rows) {
          var open = rows.filter(row => row.status !== "returned");
          if (!open.length) return translate("Things of yours that were found");
          var first = open[0];
          return `${translate("Found at")}: ${first.place}`;
        }
        function foundChatItem() {
          var unseen = foundItems.filter(row => !row.owner_seen_at && row.status !== "returned");
          var item = document.createElement("div");
          item.className = "student-directory-item";
          var button = document.createElement("button");
          button.type = "button";
          button.className = "conversation";
          button.setAttribute("aria-label", translate("Something of yours was found"));
          var avatar = document.createElement("span");
          avatar.className = "avatar avatar-fallback";
          avatar.textContent = "🔎";
          var info = document.createElement("span");
          info.className = "conversation-info";
          var rowTop = document.createElement("span");
          rowTop.className = "conversation-top";
          var displayName = document.createElement("span");
          displayName.className = "conversation-name";
          displayName.textContent = unseen.length ? translate(unseen.length > 1 ? "Some things of yours were found" : "Something of yours was found") : translate("Things of yours that were found");
          var side = document.createElement("span");
          side.className = "conversation-side";
          var stamp = document.createElement("time");
          stamp.className = "conversation-time";
          var newest = foundItems.map(row => row.found_at || "").sort().pop();
          stamp.dateTime = newest;
          stamp.textContent = formatListTime(newest);
          if (unseen.length) stamp.classList.add("has-unread");
          side.appendChild(stamp);
          if (unseen.length) {
            var unread = document.createElement("span");
            unread.className = "unread";
            unread.textContent = String(unseen.length);
            unread.setAttribute("aria-label", `${unseen.length} unread messages`);
            side.appendChild(unread);
          }
          rowTop.append(displayName, side);
          info.appendChild(rowTop);
          var preview = document.createElement("span");
          preview.className = "conversation-preview";
          preview.textContent = foundPreview(foundItems);
          info.appendChild(preview);
          button.append(avatar, info);
          button.addEventListener("click", () => openFoundChatDialog());
          item.appendChild(button);
          return item;
        }
        function foundItemCard(module, row) {
          var card = document.createElement("div");
          card.className = "found-item";
          var title = document.createElement("h4");
          title.textContent = `${translate(module.foundKindLabel(row.kind))}${row.number_key ? ` · ${row.number_key}` : ""}`;
          var state = document.createElement("p");
          state.textContent = translate(row.status === "returned" ? "Was found and given back" : "Something of yours was found");
          var place = document.createElement("p");
          place.textContent = `${translate("Found at")}: ${row.place}`;
          var when = document.createElement("p");
          when.textContent = `${translate("When")}: ${foundWhenLabel(row.found_at)}`;
          var kept = document.createElement("p");
          kept.textContent = `${translate("It is with")}: ${translate(module.keptPlaceLabel(row.held_at))}`;
          card.append(title, state, place, when, kept);
          if (row.status !== "returned") {
            var row1 = document.createElement("div");
            row1.className = "dial-row";
            var collect = document.createElement("button");
            collect.type = "button";
            collect.className = "secondary-action";
            collect.textContent = translate("I have picked it up");
            collect.addEventListener("click", () => runFoundAction(module, collect, row.item_id, "returned"));
            row1.appendChild(collect);
            card.appendChild(row1);
          }
          if (!row.owner_seen_at) {
            var row2 = document.createElement("div");
            row2.className = "dial-row";
            var dismiss = document.createElement("button");
            dismiss.type = "button";
            dismiss.className = "secondary-action";
            dismiss.textContent = translate("This is not mine");
            dismiss.addEventListener("click", () => runFoundAction(module, dismiss, row.item_id, "seen"));
            row2.appendChild(dismiss);
            card.appendChild(row2);
          }
          return card;
        }
        function runFoundAction(_x44, _x45, _x46, _x47) {
          return _runFoundAction.apply(this, arguments);
        }
        function _runFoundAction() {
          _runFoundAction = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee85(module, button, itemId, action) {
            var status, done, _t66;
            return _regenerator().w(function (_context85) {
              while (1) switch (_context85.n) {
                case 0:
                  status = document.getElementById("found-chat-status");
                  button.disabled = true;
                  if (!(action === "returned")) {
                    _context85.n = 2;
                    break;
                  }
                  _context85.n = 1;
                  return module.setFoundItemResult(supabase, {
                    itemId,
                    status: "returned"
                  });
                case 1:
                  _t66 = _context85.v;
                  _context85.n = 4;
                  break;
                case 2:
                  _context85.n = 3;
                  return module.markFoundItemSeen(supabase, itemId);
                case 3:
                  _t66 = _context85.v;
                case 4:
                  done = _t66;
                  status.textContent = translate(done.message || "That could not be done.");
                  if (!done.ok) {
                    _context85.n = 6;
                    break;
                  }
                  _context85.n = 5;
                  return refreshFoundChats();
                case 5:
                  _context85.n = 7;
                  break;
                case 6:
                  button.disabled = false;
                case 7:
                  renderFoundChatDialog(module);
                case 8:
                  return _context85.a(2);
              }
            }, _callee85);
          }));
          return _runFoundAction.apply(this, arguments);
        }
        function renderFoundChatDialog(module) {
          var list = document.getElementById("found-chat-list");
          var status = document.getElementById("found-chat-status");
          document.getElementById("found-chat-title").textContent = translate(foundItems.some(row => !row.owner_seen_at && row.status !== "returned") ? "Something of yours was found" : "Things of yours that were found");
          list.replaceChildren(...foundItems.map(row => foundItemCard(module, row)));
          if (!foundItems.length) {
            var empty = document.createElement("p");
            empty.className = "dial-result";
            empty.textContent = translate("Nothing of yours has been handed in.");
            list.appendChild(empty);
          }
          status.textContent = translate("You are told a place and a time, never the hands it passed through.");
        }
        function openFoundChatDialog() {
          return _openFoundChatDialog.apply(this, arguments);
        }
        function _openFoundChatDialog() {
          _openFoundChatDialog = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee86() {
            var module$1, unseen, _iterator59, _step59, row, _t67, _t68;
            return _regenerator().w(function (_context86) {
              while (1) switch (_context86.p = _context86.n) {
                case 0:
                  _context86.p = 0;
                  _context86.n = 1;
                  return __vitePreload(() => module.import('./found-items-legacy-bdrhU5fN.js').then(n => n.N), false              ? __VITE_PRELOAD__ : void 0);
                case 1:
                  module$1 = _context86.v;
                  _context86.n = 3;
                  break;
                case 2:
                  _context86.p = 2;
                  _t67 = _context86.v;
                  console.warn("The found documents module could not be loaded:", _t67);
                  showNotice(translate("Found documents are unavailable."), true);
                  return _context86.a(2);
                case 3:
                  renderFoundChatDialog(module$1);
                  document.getElementById("found-chat-dialog").showModal();
                  /* Opening the row is the reading of it: the badge clears on the server,
                     so a second phone stops nagging about the same document too. */
                  unseen = foundItems.filter(row => !row.owner_seen_at);
                  _iterator59 = _createForOfIteratorHelper(unseen);
                  _context86.p = 4;
                  _iterator59.s();
                case 5:
                  if ((_step59 = _iterator59.n()).done) {
                    _context86.n = 7;
                    break;
                  }
                  row = _step59.value;
                  _context86.n = 6;
                  return module$1.markFoundItemSeen(supabase, row.item_id).catch(() => {});
                case 6:
                  _context86.n = 5;
                  break;
                case 7:
                  _context86.n = 9;
                  break;
                case 8:
                  _context86.p = 8;
                  _t68 = _context86.v;
                  _iterator59.e(_t68);
                case 9:
                  _context86.p = 9;
                  _iterator59.f();
                  return _context86.f(9);
                case 10:
                  if (!unseen.length) {
                    _context86.n = 12;
                    break;
                  }
                  _context86.n = 11;
                  return refreshFoundChats();
                case 11:
                  renderFoundChatDialog(module$1);
                case 12:
                  return _context86.a(2);
              }
            }, _callee86, null, [[4, 8, 9, 10], [0, 2]]);
          }));
          return _openFoundChatDialog.apply(this, arguments);
        }
        document.getElementById("found-chat-close").addEventListener("click", () => document.getElementById("found-chat-dialog").close());
        function renderStudents() {
          if (currentUser && supabase && !chatPromotionLoadStarted) {
            chatPromotionLoadStarted = true;
            void __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29() {
              var _yield$module$import, loadLivePromotions;
              return _regenerator().w(function (_context29) {
                while (1) switch (_context29.n) {
                  case 0:
                    _context29.n = 1;
                    return module.import('./promotions-legacy-DOVRqZ_M.js');
                  case 1:
                    _yield$module$import = _context29.v;
                    loadLivePromotions = _yield$module$import.loadLivePromotions;
                    return _context29.a(2, {
                      loadLivePromotions
                    });
                }
              }, _callee29);
            })), false              ? __VITE_PRELOAD__ : void 0).then(({
              loadLivePromotions
            }) => loadLivePromotions("", supabase)).then(rows => {
              chatPromotionRows = (rows || []).slice(0, 1);
              if (chatPromotionRows.length) renderStudents();
            }).catch(error => console.warn("Sponsored chat-directory placements are unavailable:", error));
          }
          renderNavUnread();
          renderArchivedCount();
          var query = normalizeMemberSearch(elements.search.value).toLowerCase();
          var listingChatsOnly = !query && !genderSearch.value;
          renderCallDirectory();
          var filteredStudents = students.filter(student => !blockedStudentIds.has(student.id)).filter(student => !hiddenByRolePrivacy(student)).filter(student => {
            var _latestByStudent$get;
            return !chatRowIsHidden(student.id, (_latestByStudent$get = latestByStudent.get(student.id)) === null || _latestByStudent$get === void 0 || (_latestByStudent$get = _latestByStudent$get.latest) === null || _latestByStudent$get === void 0 ? void 0 : _latestByStudent$get.created_at);
          }).filter(student => activeChatFilter === "archived" ? chatOrganize.isArchived(student.id) : !chatOrganize.isArchived(student.id)).filter(student => !query || student.is_discoverable || followerStudentIds.has(student.id) || phoneSearchMatchIds.has(student.id)).filter(student => memberMatchesSearch(student, query) || phoneSearchMatchIds.has(student.id)).filter(student => !genderSearch.value || student.gender === genderSearch.value).filter(student => {
            var conversation = latestByStudent.get(student.id);
            if (activeChatFilter === "unread") return ((conversation === null || conversation === void 0 ? void 0 : conversation.unread) || 0) > 0;
            if (activeChatFilter === "favorites") return favoriteStudentIds.has(student.id);
            if (activeChatFilter === "followers") return followerStudentIds.has(student.id);
            if (activeChatFilter === "people") return !isChatContact(student);
            return listingChatsOnly || isChatContact(student);
          }).sort((a, b) => {
            var _latestByStudent$get2, _latestByStudent$get3;
            var aInvitation = isIncomingChatRequest(a);
            var bInvitation = isIncomingChatRequest(b);
            if (aInvitation !== bInvitation) return aInvitation ? -1 : 1;
            var aLatest = ((_latestByStudent$get2 = latestByStudent.get(a.id)) === null || _latestByStudent$get2 === void 0 || (_latestByStudent$get2 = _latestByStudent$get2.latest) === null || _latestByStudent$get2 === void 0 ? void 0 : _latestByStudent$get2.created_at) || "";
            var bLatest = ((_latestByStudent$get3 = latestByStudent.get(b.id)) === null || _latestByStudent$get3 === void 0 || (_latestByStudent$get3 = _latestByStudent$get3.latest) === null || _latestByStudent$get3 === void 0 ? void 0 : _latestByStudent$get3.created_at) || "";
            return bLatest.localeCompare(aLatest) || studentName(a).localeCompare(studentName(b));
          });
          var groupEntries = visibleGroups(query).map(group => ({
            kind: "group",
            group,
            at: group.last_message_at || ""
          }));
          var chatEntries = filteredStudents.filter(student => !isIncomingChatRequest(student)).map(student => {
            var _latestByStudent$get4;
            return {
              kind: "student",
              student,
              at: ((_latestByStudent$get4 = latestByStudent.get(student.id)) === null || _latestByStudent$get4 === void 0 || (_latestByStudent$get4 = _latestByStudent$get4.latest) === null || _latestByStudent$get4 === void 0 ? void 0 : _latestByStudent$get4.created_at) || ""
            };
          });
          /* A group belongs in the same list as a private chat, in the same order:
             newest message on top. A request to connect stays pinned above the lot,
             because the thing a phone user checks twice is whether they were answered. */
          var ordered = [...(activeChatFilter === "all" && listingChatsOnly && foundItems.length ? [{
            kind: "found"
          }] : []), ...filteredStudents.filter(isIncomingChatRequest).map(student => ({
            kind: "student",
            student
          })), ...[...chatEntries, ...groupEntries].sort((a, b) => {
            var aId = a.kind === "group" ? a.group.id : a.student.id;
            var bId = b.kind === "group" ? b.group.id : b.student.id;
            var pinnedOrder = Number(chatOrganize.isPinned(bId)) - Number(chatOrganize.isPinned(aId));
            return pinnedOrder || (b.at || "").localeCompare(a.at || "") || entryName(a).localeCompare(entryName(b));
          })];
          elements.conversationList.replaceChildren();
          if (!ordered.length) {
            var empty = document.createElement("p");
            empty.className = "empty-state";
            var emptyMessage = activeChatFilter === "groups" ? "No groups yet. Tap the 👥 button above to make one with your friends." : activeChatFilter === "archived" ? "No archived chats. Long-press a chat and choose Archive." : activeChatFilter === "unread" ? "No unread chats." : activeChatFilter === "favorites" ? "No favorite chats yet." : activeChatFilter === "followers" ? "No followers to show yet." : activeChatFilter === "people" ? "No new students to show. Everyone registered is already in your chats." : listingChatsOnly ? students.length ? "No chats yet. Open People to find classmates and invite them." : "No other accounts yet. Invite someone to join Campus Connect." : "No members match that search.";
            empty.textContent = translate(emptyMessage);
            elements.conversationList.appendChild(empty);
            return;
          }
          var _iterator23 = _createForOfIteratorHelper(ordered.entries()),
            _step23;
          try {
            for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
              var _step23$value = _slicedToArray(_step23.value, 2),
                index = _step23$value[0],
                entry = _step23$value[1];
              elements.conversationList.appendChild(entry.kind === "group" ? groupChatItem(entry.group) : entry.kind === "found" ? foundChatItem() : studentChatItem(entry.student));
              if (index === 4 && ordered.length >= 6 && chatPromotionRows.length && activeChatFilter === "all" && listingChatsOnly) {
                elements.conversationList.appendChild(sponsoredChatCard(chatPromotionRows[0]));
              }
            }
          } catch (err) {
            _iterator23.e(err);
          } finally {
            _iterator23.f();
          }
        }
        function sponsoredChatCard(promotion) {
          var card = document.createElement("article");
          card.className = "sponsored-chat-card";
          var label = document.createElement("span");
          label.className = "sponsored-chat-label";
          label.textContent = translate("Sponsored");
          var business = document.createElement("strong");
          business.textContent = String(promotion.business || "").slice(0, 80);
          var headline = document.createElement("span");
          headline.textContent = String(promotion.headline || "").slice(0, 120);
          card.append(label, business, headline);
          if (promotion.image_url) {
            try {
              var imageUrl = new URL(promotion.image_url);
              if (imageUrl.protocol === "https:") {
                var image = document.createElement("img");
                image.src = imageUrl.href;
                image.alt = String(promotion.business || "Sponsored business").slice(0, 80);
                image.loading = "lazy";
                image.decoding = "async";
                card.appendChild(image);
              }
            } catch (_unused26) {/* Ignore malformed campaign image URLs. */}
          }
          var destination = promotion.link || (promotion.contact ? `tel:${String(promotion.contact).replace(/[^+\d]/g, "")}` : "");
          if (destination) {
            var action = document.createElement("a");
            action.href = destination;
            action.textContent = translate("Open");
            if (/^https:\/\//i.test(destination)) {
              action.target = "_blank";
              action.rel = "noopener noreferrer";
            }
            card.appendChild(action);
          }
          if (promotion.body) {
            var detail = document.createElement("span");
            detail.textContent = String(promotion.body).slice(0, 300);
            card.appendChild(detail);
          }
          return card;
        }
        function studentChatItem(student) {
          var _conversation$latest, _conversation$latest2;
          var conversation = latestByStudent.get(student.id);
          var isFollowing = followingStudentIds.has(student.id);
          var followsStudent = followerStudentIds.has(student.id);
          var isMutual = isFollowing && followsStudent;
          var item = document.createElement("div");
          item.className = "student-directory-item";
          var button = document.createElement("button");
          button.type = "button";
          button.className = "conversation";
          button.classList.toggle("selected", student.id === (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id));
          button.setAttribute("aria-pressed", String(student.id === (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id)));
          var avatar = document.createElement("span");
          avatar.className = "avatar";
          setAvatarContent(avatar, student);
          button.setAttribute("aria-label", translate("Open private chat"));
          button.append(avatar);
          var info = document.createElement("span");
          info.className = "conversation-info";
          var rowTop = document.createElement("span");
          rowTop.className = "conversation-top";
          var displayName = document.createElement("span");
          displayName.className = "conversation-name";
          displayName.textContent = studentName(student);
          appendRoleBadge(displayName, student);
          chatRowFlags(student.id, displayName);
          var side = document.createElement("span");
          side.className = "conversation-side";
          var stamp = document.createElement("time");
          stamp.className = "conversation-time";
          stamp.dateTime = (conversation === null || conversation === void 0 || (_conversation$latest = conversation.latest) === null || _conversation$latest === void 0 ? void 0 : _conversation$latest.created_at) || "";
          stamp.textContent = formatListTime(conversation === null || conversation === void 0 || (_conversation$latest2 = conversation.latest) === null || _conversation$latest2 === void 0 ? void 0 : _conversation$latest2.created_at);
          if (conversation !== null && conversation !== void 0 && conversation.unread) stamp.classList.add("has-unread");
          side.appendChild(stamp);
          if (conversation !== null && conversation !== void 0 && conversation.unread) {
            var unread = document.createElement("span");
            unread.className = "unread";
            unread.textContent = String(conversation.unread);
            unread.setAttribute("aria-label", `${conversation.unread} unread messages`);
            side.appendChild(unread);
          }
          rowTop.append(displayName, side);
          info.appendChild(rowTop);
          var preview = document.createElement("span");
          preview.className = "conversation-preview";
          var previewText = document.createElement("span");
          previewText.className = "conversation-preview-text";
          previewText.textContent = conversationPreview(conversation);
          preview.appendChild(previewText);
          var latestMessage = conversation === null || conversation === void 0 ? void 0 : conversation.latest;
          if ((latestMessage === null || latestMessage === void 0 ? void 0 : latestMessage.sender_id) === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id)) {
            var receipt = document.createElement("span");
            receipt.className = "conversation-receipt";
            receipt.classList.toggle("read", Boolean(latestMessage.is_read));
            receipt.textContent = latestMessage.is_read ? "✓✓" : "✓";
            receipt.setAttribute("aria-label", translate(latestMessage.is_read ? "Read" : "Sent"));
            preview.appendChild(receipt);
          }
          info.appendChild(preview);
          button.appendChild(info);
          var peer = chatPeerOf(student);
          button.addEventListener("click", () => {
            /* A row held open for its menu must not also open the chat when the
               finger comes up. */
            if (Date.now() - chatMenuOpenedAt < 600 || Date.now() - chatSwipeHandledAt < 500) return;
            void openConversation(student);
          });
          item.appendChild(createChatSwipeWrap(button, peer));
          var presence = document.createElement("span");
          presence.className = "member-presence";
          var connectionStatus = !isFollowing && followsStudent ? translate("Wants to connect") : isMutual ? presenceText(lastSeenByStudent.get(student.id)) : "";
          var visibleGender = genderLabel(student.gender);
          presence.textContent = [connectionStatus, visibleGender].filter(Boolean).join(" · ");
          var isFavorite = favoriteStudentIds.has(student.id);
          var favoriteButton = document.createElement("button");
          favoriteButton.type = "button";
          favoriteButton.className = "favorite-chat-button";
          favoriteButton.textContent = isFavorite ? "★" : "☆";
          favoriteButton.setAttribute("aria-pressed", String(isFavorite));
          favoriteButton.setAttribute("aria-label", translate(isFavorite ? "Remove from favorites" : "Add to favorites"));
          favoriteButton.title = favoriteButton.getAttribute("aria-label");
          favoriteButton.addEventListener("click", () => toggleFavorite(student.id));
          item.appendChild(favoriteButton);
          var controls = document.createElement("div");
          controls.className = "student-controls";
          var profileButton = document.createElement("button");
          profileButton.type = "button";
          profileButton.textContent = translate("View profile");
          profileButton.addEventListener("click", () => openMemberProfile(student));
          controls.appendChild(profileButton);
          if (isMutualFriend(student.id)) {
            var messageButton = document.createElement("button");
            messageButton.type = "button";
            messageButton.className = "message-member-button";
            messageButton.textContent = translate("Message");
            messageButton.disabled = blockedStudentIds.has(student.id);
            messageButton.addEventListener("click", () => void openConversation(student));
            controls.appendChild(messageButton);
          }
          var followButton = document.createElement("button");
          followButton.type = "button";
          followButton.textContent = translate(isMutual ? "Open chat" : isFollowing ? "Cancel invitation" : followsStudent ? "Accept & chat" : "Invite to chat");
          followButton.addEventListener("click", () => {
            if (isMutual) {
              void openConversation(student);
            } else if (!isFollowing && followsStudent) {
              followButton.disabled = true;
              void respondToInvitation(student, true);
            } else {
              followButton.disabled = true;
              void toggleFollow(student);
            }
          });
          controls.appendChild(followButton);
          if (!isFollowing && followsStudent) {
            var declineButton = document.createElement("button");
            declineButton.type = "button";
            declineButton.textContent = translate("Decline");
            declineButton.addEventListener("click", () => {
              declineButton.disabled = true;
              void respondToInvitation(student, false);
            });
            controls.appendChild(declineButton);
          }
          var blockButton = document.createElement("button");
          blockButton.type = "button";
          blockButton.textContent = translate("Block");
          blockButton.addEventListener("click", () => void toggleBlock(student));
          controls.appendChild(blockButton);
          if (!isMutual) {
            if (presence.textContent) item.appendChild(presence);
            item.appendChild(controls);
            var contactLinks = createStudentContactLinks(student, "student-contact-links");
            if (contactLinks) item.appendChild(contactLinks);
          }
          attachChatRowMenu(item, peer);
          return item;
        }

        // A group row is built by hand rather than reused from a contact row because
        // there is no person to show: the group itself is the thing, and how many
        // people are inside it is the only detail that matters before you open it.
        function groupChatItem(group) {
          var item = document.createElement("div");
          item.className = "student-directory-item";
          var button = document.createElement("button");
          button.type = "button";
          button.className = "conversation group-chat";
          button.classList.toggle("selected", group.id === (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id));
          button.setAttribute("aria-pressed", String(group.id === (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id)));
          button.setAttribute("aria-label", translate("Open group chat"));
          var avatar = document.createElement("span");
          avatar.className = "avatar";
          avatar.textContent = "\u{1F465}";
          button.appendChild(avatar);
          var info = document.createElement("span");
          info.className = "conversation-info";
          var rowTop = document.createElement("span");
          rowTop.className = "conversation-top";
          var displayName = document.createElement("span");
          displayName.className = "conversation-name";
          displayName.textContent = group.name;
          chatRowFlags(group.id, displayName);
          var side = document.createElement("span");
          side.className = "conversation-side";
          var stamp = document.createElement("time");
          stamp.className = "conversation-time";
          stamp.dateTime = group.last_message_at || "";
          stamp.textContent = formatListTime(group.last_message_at);
          if (group.unread_count) stamp.classList.add("has-unread");
          side.appendChild(stamp);
          if (group.unread_count) {
            var unread = document.createElement("span");
            unread.className = "unread";
            unread.textContent = String(group.unread_count);
            side.appendChild(unread);
          }
          rowTop.append(displayName, side);
          info.appendChild(rowTop);
          var preview = document.createElement("span");
          preview.className = "conversation-preview";
          preview.textContent = groupPreviewText(group);
          info.appendChild(preview);
          button.appendChild(info);
          var groupPeer = chatPeerOfGroup(group);
          button.addEventListener("click", () => {
            if (Date.now() - chatMenuOpenedAt < 600 || Date.now() - chatSwipeHandledAt < 500) return;
            void openGroupChat(group);
          });
          item.appendChild(createChatSwipeWrap(button, groupPeer));
          attachChatRowMenu(item, groupPeer);
          return item;
        }
        function groupPreviewText(group) {
          if (!group.last_message_at) return translate("Group created. Say hello.");
          var mine = group.last_sender_id === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
          var body = group.last_content || (isVoiceUrl(group.last_media_url) ? translate("Voice message") : translate("Attachment"));
          if (mine) return `${translate("You")}: ${body}`;
          var sender = allStudents.find(student => student.id === group.last_sender_id);
          if (sender) return `${studentName(sender)}: ${body}`;
          return body;
        }
        function visibleGroups(query) {
          if (!groupsAvailable) return [];
          if (activeChatFilter === "favorites" || activeChatFilter === "followers" || activeChatFilter === "people") return [];
          var term = String(query || "");
          return myGroups.filter(group => !term || group.name.toLowerCase().includes(term)).filter(group => !chatRowIsHidden(group.id, group.last_message_at)).filter(group => activeChatFilter === "archived" ? chatOrganize.isArchived(group.id) : !chatOrganize.isArchived(group.id)).filter(group => activeChatFilter !== "unread" || group.unread_count > 0);
        }
        function entryName(entry) {
          return entry.kind === "group" ? entry.group.name : studentName(entry.student);
        }

        /* ---- Group chats ---------------------------------------------------------
           A group is a community nobody outside can find: the row lives in the chat
           list next to the private ones, and everything about it — name, members,
           messages — only reaches people inside through the database policies. */

        function groupById(id) {
          return myGroups.find(group => group.id === id) || null;
        }
        function groupMemberLine(group) {
          var count = Number(group.member_count || 1);
          return count === 1 ? translate("1 member") : `${count} ${translate("members")}`;
        }
        function refreshGroups() {
          return _refreshGroups.apply(this, arguments);
        }
        function _refreshGroups() {
          _refreshGroups = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee87() {
            var _t69;
            return _regenerator().w(function (_context87) {
              while (1) switch (_context87.p = _context87.n) {
                case 0:
                  if (!(!currentUser || !groupsAvailable)) {
                    _context87.n = 1;
                    break;
                  }
                  return _context87.a(2);
                case 1:
                  _context87.p = 1;
                  _context87.n = 2;
                  return loadGroups(supabase);
                case 2:
                  myGroups = _context87.v;
                  _context87.n = 4;
                  break;
                case 3:
                  _context87.p = 3;
                  _t69 = _context87.v;
                  if (isMissingGroupObjects(_t69)) groupsAvailable = false;else console.error("Could not reload groups:", _t69);
                case 4:
                  return _context87.a(2);
              }
            }, _callee87, null, [[1, 3]]);
          }));
          return _refreshGroups.apply(this, arguments);
        }
        function applyGroupMessage(message) {
          dropLandedSend(message);
          var group = groupById(message.community_id);
          if (!group) return;
          group.last_message_at = message.created_at;
          group.last_sender_id = message.sender_id;
          group.last_content = message.content || "";
          group.last_media_url = message.media_url || null;
          var readingIt = (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) === group.id && document.visibilityState === "visible";
          group.unread_count = readingIt || message.sender_id === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id) ? 0 : group.unread_count + 1;
          renderStudents();
        }
        function openGroupChat(_x48) {
          return _openGroupChat.apply(this, arguments);
        }
        function _openGroupChat() {
          _openGroupChat = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee88(group) {
            var loadId, cachedMessages, _t70;
            return _regenerator().w(function (_context88) {
              while (1) switch (_context88.p = _context88.n) {
                case 0:
                  if (!chatOrganize.isLocked(group.id)) {
                    _context88.n = 4;
                    break;
                  }
                  _context88.p = 1;
                  _context88.n = 2;
                  return chatLock.require(group.id, group.name);
                case 2:
                  _context88.n = 4;
                  break;
                case 3:
                  _context88.p = 3;
                  _t70 = _context88.v;
                  showNotice((_t70 === null || _t70 === void 0 ? void 0 : _t70.message) || translate("This chat stays locked until you verify your identity."), true);
                  return _context88.a(2);
                case 4:
                  loadId = ++conversationLoadId;
                  clearPendingReply();
                  closeInlineEdit();
                  olderMessagesRequestId += 1;
                  isLoadingOlderMessages = false;
                  hasOlderMessages = false;
                  displayedMessages = [];
                  activeStudent = null;
                  activeCommunity = group;
                  resetVoiceMessage();
                  elements.messaging.classList.remove("show-calls");
                  elements.chatName.textContent = group.name;
                  elements.chatAvatar.replaceChildren();
                  elements.chatAvatar.textContent = "👥";
                  closeChatActivity();
                  elements.chatStatus.textContent = groupMemberLine(group);
                  markGroupHeaders();
                  elements.callActions.classList.add("hidden");
                  renameContactButton.classList.add("hidden");
                  cachedMessages = getCachedCommunityMessages(currentUser.id, group.id);
                  if (cachedMessages !== null && cachedMessages !== void 0 && cachedMessages.length) renderMessages(cachedMessages, true);else renderEmptyMessage(translate("Loading messages…"));
                  /* Every member of a group can talk; only a channel keeps its keyboard shut
                     for people who did not make it. */
                  elements.messageInput.disabled = false;
                  elements.mediaInput.disabled = false;
                  elements.sendButton.disabled = false;
                  startRecordingButton.disabled = false;
                  elements.messaging.classList.add("chat-open");
                  applyAccessMode();
                  refreshChatTheme();
                  setActiveDestination("chats");
                  void seedQueuedMessages();
                  if (!navigator.onLine) {
                    showNotice(translate("You appear to be offline. Showing saved messages."));
                  } else {
                    void loadCommunityMessages(group).then(({
                      messages,
                      hasMore
                    }) => {
                      if (loadId !== conversationLoadId || (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) !== group.id) return;
                      hasOlderMessages = hasMore || displayedMessages.length > messages.length;
                      renderMessages(mergeCurrentMessages(messages), !(cachedMessages !== null && cachedMessages !== void 0 && cachedMessages.length));
                      showNotice("");
                      group.unread_count = 0;
                      renderStudents();
                      void markGroupRead(supabase, group.id);
                    }).catch(error => {
                      if (loadId !== conversationLoadId || (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) !== group.id) return;
                      console.error("Could not open the group:", error);
                      showNotice(cachedMessages !== null && cachedMessages !== void 0 && cachedMessages.length ? translate("You appear to be offline. Showing saved messages.") : `${translate("Could not load this group:")} ${error.message}`, !(cachedMessages !== null && cachedMessages !== void 0 && cachedMessages.length));
                    });
                  }
                case 5:
                  return _context88.a(2);
              }
            }, _callee88, null, [[1, 3]]);
          }));
          return _openGroupChat.apply(this, arguments);
        }
        function markGroupHeaders() {
          var isGroup = Boolean(activeCommunity);
          elements.chatName.classList.toggle("is-group", isGroup);
          elements.chatStatus.classList.toggle("is-group", isGroup);
        }
        function openGroupPicker(mode, group) {
          if (!currentUser) {
            window.location.assign("/");
            return;
          }
          groupPickerMode = mode;
          groupPickerTarget = mode === "add" ? group : null;
          groupPickedIds.clear();
          groupMemberSearch.value = "";
          var adding = mode === "add";
          groupNameField.closest(".sheet-field").classList.toggle("hidden", adding);
          groupCreateDialogTitle.textContent = translate(adding ? "Add people" : "New group");
          groupCreateSaveButton.textContent = translate(adding ? "Add people" : "Create group");
          groupCreateSaveButton.disabled = true;
          renderGroupPicked();
          renderGroupMemberPicker("");
          groupCreateDialog.showModal();
          if (adding) groupMemberSearch.focus();else groupNameField.focus();
        }
        function renderGroupPicked() {
          var count = groupPickedIds.size;
          groupPickedLine.textContent = count ? `${count} ${translate("people selected")}` : translate("Pick the people to put in the group.");
          var named = groupNameField.value.trim().length >= 3;
          groupCreateSaveButton.disabled = groupPickerMode === "add" ? !count : !(named && count);
        }
        function groupPickerPool(query) {
          var term = normalizeMemberSearch(query).toLowerCase();
          var pool = allStudents.filter(student => !blockedStudentIds.has(student.id) && (student.is_discoverable || followerStudentIds.has(student.id)) && memberMatchesSearch(student, term));
          if (groupPickerMode === "add" && groupPickerTarget) {
            var inside = new Set(groupMemberCache.map(member => member.user_id));
            inside.add(currentUser.id);
            return pool.filter(student => !inside.has(student.id));
          }
          return pool;
        }
        function groupPickerRow(student) {
          var row = document.createElement("button");
          row.type = "button";
          row.className = "new-chat-row";
          row.setAttribute("aria-pressed", String(groupPickedIds.has(student.id)));
          var avatar = document.createElement("span");
          avatar.className = "avatar";
          setAvatarContent(avatar, student);
          var text = document.createElement("span");
          var name = document.createElement("strong");
          name.textContent = studentName(student);
          appendRoleBadge(name, student);
          var detail = document.createElement("small");
          detail.textContent = [student.course, student.username ? `@${student.username}` : ""].filter(Boolean).join(" · ") || translate("Tap to add");
          text.append(name, detail);
          var check = document.createElement("span");
          check.className = "member-check";
          check.textContent = groupPickedIds.has(student.id) ? "✓" : "";
          row.append(avatar, text, check);
          row.addEventListener("click", () => {
            if (groupPickedIds.has(student.id)) groupPickedIds.delete(student.id);else if (groupPickedIds.size < MAX_GROUP_MEMBERS) groupPickedIds.add(student.id);
            row.setAttribute("aria-pressed", String(groupPickedIds.has(student.id)));
            check.textContent = groupPickedIds.has(student.id) ? "✓" : "";
            renderGroupPicked();
          });
          return row;
        }
        function renderGroupMemberPicker(query) {
          groupMemberBody.replaceChildren();
          var pool = groupPickerPool(query).sort((a, b) => studentName(a).localeCompare(studentName(b)));
          if (!pool.length) {
            var empty = document.createElement("p");
            empty.className = "empty-state";
            empty.textContent = translate("Nobody matches that name. Group members are people you can already find.");
            groupMemberBody.appendChild(empty);
            return;
          }
          /* The people you actually chat with come first: a group is usually made of
             faces you text every day, not the whole register. */
          var frequent = pool.filter(student => isChatContact(student));
          var rest = pool.filter(student => !isChatContact(student));
          var sections = [];
          if (frequent.length) sections.push([translate("Frequently contacted"), frequent]);
          if (rest.length) sections.push([translate("All contacts"), rest]);
          for (var _i4 = 0, _sections = sections; _i4 < _sections.length; _i4++) {
            var _sections$_i = _slicedToArray(_sections[_i4], 2),
              title = _sections$_i[0],
              list = _sections$_i[1];
            var heading = document.createElement("p");
            heading.className = "calls-section-title";
            heading.textContent = title;
            groupMemberBody.appendChild(heading);
            var _iterator24 = _createForOfIteratorHelper(list),
              _step24;
            try {
              for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
                var student = _step24.value;
                groupMemberBody.appendChild(groupPickerRow(student));
              }
            } catch (err) {
              _iterator24.e(err);
            } finally {
              _iterator24.f();
            }
          }
        }
        function submitGroupPicker() {
          return _submitGroupPicker.apply(this, arguments);
        }
        function _submitGroupPicker() {
          _submitGroupPicker = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee89() {
            var total, name, id, group, _t71;
            return _regenerator().w(function (_context89) {
              while (1) switch (_context89.p = _context89.n) {
                case 0:
                  groupCreateSaveButton.disabled = true;
                  _context89.p = 1;
                  if (!(groupPickerMode === "add")) {
                    _context89.n = 3;
                    break;
                  }
                  _context89.n = 2;
                  return addGroupMembers(supabase, groupPickerTarget.id, [...groupPickedIds]);
                case 2:
                  total = _context89.v;
                  groupCreateDialog.close();
                  if (total) groupPickerTarget.member_count = Number(total);
                  groupInfoCount.textContent = groupMemberLine(groupPickerTarget);
                  void reloadGroupMembers(groupPickerTarget);
                  showNotice(translate("People added to the group."));
                  _context89.n = 7;
                  break;
                case 3:
                  name = groupNameField.value.trim();
                  if (!(name.length < 3 || name.length > 80)) {
                    _context89.n = 4;
                    break;
                  }
                  showNotice(translate("Group names must be between 3 and 80 characters."), true);
                  return _context89.a(2);
                case 4:
                  _context89.n = 5;
                  return createGroup(supabase, name, [...groupPickedIds]);
                case 5:
                  id = _context89.v;
                  groupCreateDialog.close();
                  groupNameField.value = "";
                  _context89.n = 6;
                  return refreshGroups();
                case 6:
                  group = groupById(id);
                  renderStudents();
                  if (group) void openGroupChat(group);
                case 7:
                  _context89.n = 9;
                  break;
                case 8:
                  _context89.p = 8;
                  _t71 = _context89.v;
                  console.error("Could not build the group:", _t71);
                  showNotice(isMissingGroupObjects(_t71) ? `${translate("Groups need the newest database update.")} ${translate("Paste database/RUN_ALL.sql in Supabase.")}` : `${translate("Could not create the group:")} ${_t71.message}`, true);
                case 9:
                  _context89.p = 9;
                  groupCreateSaveButton.disabled = false;
                  return _context89.f(9);
                case 10:
                  return _context89.a(2);
              }
            }, _callee89, null, [[1, 8, 9, 10]]);
          }));
          return _submitGroupPicker.apply(this, arguments);
        }
        function openGroupInfo() {
          return _openGroupInfo.apply(this, arguments);
        }
        function _openGroupInfo() {
          _openGroupInfo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee90() {
            var group, canManage, loading;
            return _regenerator().w(function (_context90) {
              while (1) switch (_context90.n) {
                case 0:
                  group = activeCommunity;
                  if (group) {
                    _context90.n = 1;
                    break;
                  }
                  return _context90.a(2);
                case 1:
                  groupInfoNotice.textContent = "";
                  groupInfoName.textContent = group.name;
                  groupInfoNameField.value = group.name;
                  groupInfoCount.textContent = groupMemberLine(group);
                  canManage = group.my_role === "owner" || group.my_role === "admin";
                  groupInfoAdmin.classList.toggle("hidden", !canManage);
                  groupInfoDeleteButton.classList.toggle("hidden", group.my_role !== "owner");
                  groupInfoLeaveButton.classList.toggle("hidden", group.my_role === "owner");
                  groupInfoMembers.replaceChildren();
                  loading = document.createElement("p");
                  loading.className = "empty-state";
                  loading.textContent = translate("Loading members…");
                  groupInfoMembers.appendChild(loading);
                  groupInfoDialog.showModal();
                  _context90.n = 2;
                  return reloadGroupMembers(group);
                case 2:
                  return _context90.a(2);
              }
            }, _callee90);
          }));
          return _openGroupInfo.apply(this, arguments);
        }
        function reloadGroupMembers(_x49) {
          return _reloadGroupMembers.apply(this, arguments);
        }
        function _reloadGroupMembers() {
          _reloadGroupMembers = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee91(group) {
            var _t72;
            return _regenerator().w(function (_context91) {
              while (1) switch (_context91.p = _context91.n) {
                case 0:
                  _context91.p = 0;
                  _context91.n = 1;
                  return loadGroupMembers(supabase, group.id);
                case 1:
                  groupMemberCache = _context91.v;
                  group.member_count = groupMemberCache.length || group.member_count;
                  groupInfoCount.textContent = groupMemberLine(group);
                  renderGroupInfoMembers(group);
                  _context91.n = 3;
                  break;
                case 2:
                  _context91.p = 2;
                  _t72 = _context91.v;
                  console.error("Could not load group members:", _t72);
                  groupInfoNotice.textContent = `${translate("Could not load the members:")}${_t72.message}`;
                case 3:
                  return _context91.a(2);
              }
            }, _callee91, null, [[0, 2]]);
          }));
          return _reloadGroupMembers.apply(this, arguments);
        }
        function renderGroupInfoMembers(group) {
          groupInfoMembers.replaceChildren();
          var canManage = group.my_role === "owner" || group.my_role === "admin";
          var _iterator25 = _createForOfIteratorHelper(groupMemberCache),
            _step25;
          try {
            var _loop3 = function _loop3() {
              var member = _step25.value;
              var row = document.createElement("div");
              row.className = "new-chat-row";
              var avatar = document.createElement("span");
              avatar.className = "avatar";
              setAvatarContent(avatar, member.profile || {});
              var text = document.createElement("span");
              var name = document.createElement("strong");
              name.textContent = member.user_id === currentUser.id ? translate("You") : member.profile ? member.profile.full_name || member.profile.username || translate("Member") : translate("Member");
              var tag = document.createElement("small");
              tag.className = "group-role-tag";
              tag.textContent = member.role === "owner" ? translate("Owner") : member.role === "admin" ? translate("Admin") : "";
              text.append(name, tag);
              row.append(avatar, text);
              if (canManage && member.role !== "owner" && member.user_id !== currentUser.id) {
                var remove = document.createElement("button");
                remove.type = "button";
                remove.className = "remove-member-button";
                remove.textContent = translate("Remove");
                remove.addEventListener("click", () => void removeGroupMember(group, member));
                row.appendChild(remove);
              }
              groupInfoMembers.appendChild(row);
            };
            for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
              _loop3();
            }
          } catch (err) {
            _iterator25.e(err);
          } finally {
            _iterator25.f();
          }
          if (!groupMemberCache.length) {
            var empty = document.createElement("p");
            empty.className = "empty-state";
            empty.textContent = translate("No members to show.");
            groupInfoMembers.appendChild(empty);
          }
        }
        function removeGroupMember(_x50, _x51) {
          return _removeGroupMember.apply(this, arguments);
        }
        function _removeGroupMember() {
          _removeGroupMember = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee92(group, member) {
            var _yield$supabase$from$18, error;
            return _regenerator().w(function (_context92) {
              while (1) switch (_context92.n) {
                case 0:
                  _context92.n = 1;
                  return supabase.from("community_members").delete().eq("community_id", group.id).eq("user_id", member.user_id);
                case 1:
                  _yield$supabase$from$18 = _context92.v;
                  error = _yield$supabase$from$18.error;
                  if (!error) {
                    _context92.n = 2;
                    break;
                  }
                  groupInfoNotice.textContent = `${translate("Could not remove that member:")}${error.message}`;
                  return _context92.a(2);
                case 2:
                  groupMemberCache = groupMemberCache.filter(item => item.user_id !== member.user_id);
                  group.member_count = groupMemberCache.length;
                  groupInfoCount.textContent = groupMemberLine(group);
                  renderGroupInfoMembers(group);
                  renderStudents();
                case 3:
                  return _context92.a(2);
              }
            }, _callee92);
          }));
          return _removeGroupMember.apply(this, arguments);
        }
        function renameGroup(_x52) {
          return _renameGroup.apply(this, arguments);
        }
        function _renameGroup() {
          _renameGroup = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee93(group) {
            var name, _yield$supabase$from$19, error;
            return _regenerator().w(function (_context93) {
              while (1) switch (_context93.n) {
                case 0:
                  name = groupInfoNameField.value.trim();
                  if (!(name.length < 3 || name.length > 80)) {
                    _context93.n = 1;
                    break;
                  }
                  groupInfoNotice.textContent = translate("Group names must be between 3 and 80 characters.");
                  return _context93.a(2);
                case 1:
                  _context93.n = 2;
                  return supabase.from("communities").update({
                    name
                  }).eq("id", group.id);
                case 2:
                  _yield$supabase$from$19 = _context93.v;
                  error = _yield$supabase$from$19.error;
                  if (!error) {
                    _context93.n = 3;
                    break;
                  }
                  groupInfoNotice.textContent = `${translate("Could not rename the group:")}${error.message}`;
                  return _context93.a(2);
                case 3:
                  group.name = name;
                  groupInfoName.textContent = name;
                  elements.chatName.textContent = name;
                  groupInfoNotice.textContent = translate("Group renamed.");
                  renderStudents();
                case 4:
                  return _context93.a(2);
              }
            }, _callee93);
          }));
          return _renameGroup.apply(this, arguments);
        }
        function leaveGroup(_x53) {
          return _leaveGroup.apply(this, arguments);
        }
        function _leaveGroup() {
          _leaveGroup = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee94(group) {
            var _yield$supabase$from$20, error;
            return _regenerator().w(function (_context94) {
              while (1) switch (_context94.n) {
                case 0:
                  _context94.n = 1;
                  return supabase.from("community_members").delete().eq("community_id", group.id).eq("user_id", currentUser.id);
                case 1:
                  _yield$supabase$from$20 = _context94.v;
                  error = _yield$supabase$from$20.error;
                  if (!error) {
                    _context94.n = 2;
                    break;
                  }
                  groupInfoNotice.textContent = `${translate("Could not leave the group:")}${error.message}`;
                  return _context94.a(2);
                case 2:
                  groupInfoDialog.close();
                  myGroups = myGroups.filter(item => item.id !== group.id);
                  if ((activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) === group.id) {
                    activeCommunity = null;
                    markGroupHeaders();
                    elements.messaging.classList.remove("chat-open");
                    renderEmptyMessage(translate("Choose a student"));
                  }
                  renderStudents();
                  showNotice(translate("You left the group."));
                case 3:
                  return _context94.a(2);
              }
            }, _callee94);
          }));
          return _leaveGroup.apply(this, arguments);
        }
        function deleteGroup(_x54) {
          return _deleteGroup.apply(this, arguments);
        }
        function _deleteGroup() {
          _deleteGroup = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee95(group) {
            var _yield$supabase$from$21, error;
            return _regenerator().w(function (_context95) {
              while (1) switch (_context95.n) {
                case 0:
                  _context95.n = 1;
                  return supabase.from("communities").delete().eq("id", group.id);
                case 1:
                  _yield$supabase$from$21 = _context95.v;
                  error = _yield$supabase$from$21.error;
                  if (!error) {
                    _context95.n = 2;
                    break;
                  }
                  groupInfoNotice.textContent = `${translate("Could not delete the group:")}${error.message}`;
                  return _context95.a(2);
                case 2:
                  groupInfoDialog.close();
                  myGroups = myGroups.filter(item => item.id !== group.id);
                  if ((activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) === group.id) {
                    activeCommunity = null;
                    markGroupHeaders();
                    elements.messaging.classList.remove("chat-open");
                    renderEmptyMessage(translate("Choose a student"));
                  }
                  renderStudents();
                  showNotice(translate("Group deleted."));
                case 3:
                  return _context95.a(2);
              }
            }, _callee95);
          }));
          return _deleteGroup.apply(this, arguments);
        }
        function conversationPreview(conversation) {
          var message = conversation === null || conversation === void 0 ? void 0 : conversation.latest;
          if (!message) return "";
          var prefix = message.sender_id === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id) ? "You: " : "";
          var media = message.media_url || "";
          if (/voice-message-/i.test(media)) return `${prefix}🎤 Voice message`;
          if (/\.(avif|bmp|gif|jpe?g|png|svg|webp)(\?.*)?$/i.test(media)) return `${prefix}📷 Photo`;
          if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(media)) return `${prefix}🎥 Video`;
          if (media) return `${prefix}📎 ${decodeURIComponent(media.split("?")[0].split("/").pop() || "Attachment")}`;
          return `${prefix}${(message.content || "").replace(/\s+/g, " ").trim()}`;
        }
        function formatListTime(value) {
          var timestamp = new Date(value);
          if (!Number.isFinite(timestamp.getTime())) return "";
          var startOfToday = new Date();
          startOfToday.setHours(0, 0, 0, 0);
          var startOfDay = new Date(timestamp);
          startOfDay.setHours(0, 0, 0, 0);
          var days = Math.round((startOfToday.getTime() - startOfDay.getTime()) / 86400000);
          if (days === 0) return formatTime(timestamp);
          if (days === 1) return translate("Yesterday");
          if (days < 7) return new Intl.DateTimeFormat(undefined, {
            weekday: "short"
          }).format(timestamp);
          return new Intl.DateTimeFormat(undefined, {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
          }).format(timestamp);
        }
        function presenceText(lastSeenAt) {
          if (!lastSeenAt) return "";
          var timestamp = new Date(lastSeenAt);
          if (!Number.isFinite(timestamp.getTime())) return "";
          return Date.now() - timestamp.getTime() < 2 * 60 * 1000 ? translate("Online") : `${translate("Last seen")}: ${timestamp.toLocaleString()}`;
        }
        function refreshChatStatus() {
          elements.chatStatus.classList.toggle("is-typing", peerActivity === "typing");
          if (!activeStudent) return;
          if (peerActivity) {
            elements.chatStatus.textContent = activityText(peerActivity);
            return;
          }
          elements.chatStatus.textContent = presenceText(lastSeenByStudent.get(activeStudent.id)) || translate("Only profile pictures are shown in chats.");
        }
        function closeChatActivity() {
          if (chatActivity) chatActivity.dispose();
          chatActivity = null;
          peerActivity = "";
        }
        function openChatActivity(peerId) {
          closeChatActivity();
          if (!supabase || !currentUser) return;
          chatActivity = createChatActivity({
            supabase,
            user: currentUser,
            peerId,
            onActivity: state => {
              peerActivity = state;
              refreshChatStatus();
            }
          });
        }
        function toggleFollow(_x55) {
          return _toggleFollow.apply(this, arguments);
        }
        function _toggleFollow() {
          _toggleFollow = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee96(student) {
            var isFollowing, followsCurrentUser, result, _t73, _t74;
            return _regenerator().w(function (_context96) {
              while (1) switch (_context96.p = _context96.n) {
                case 0:
                  isFollowing = followingStudentIds.has(student.id);
                  followsCurrentUser = followerStudentIds.has(student.id);
                  _context96.p = 1;
                  if (!isFollowing) {
                    _context96.n = 3;
                    break;
                  }
                  _context96.n = 2;
                  return supabase.from("follows").delete().eq("follower_id", currentUser.id).eq("following_id", student.id);
                case 2:
                  _t73 = _context96.v;
                  _context96.n = 5;
                  break;
                case 3:
                  _context96.n = 4;
                  return supabase.from("follows").insert({
                    follower_id: currentUser.id,
                    following_id: student.id
                  });
                case 4:
                  _t73 = _context96.v;
                case 5:
                  result = _t73;
                  if (!result.error) {
                    _context96.n = 6;
                    break;
                  }
                  throw result.error;
                case 6:
                  if (isFollowing) {
                    followingStudentIds.delete(student.id);
                    pendingChatInviteIds.delete(student.id);
                    persistPendingChatInvites();
                  } else {
                    followingStudentIds.add(student.id);
                    if (followsCurrentUser) {
                      pendingChatInviteIds.delete(student.id);
                      persistPendingChatInvites();
                    } else {
                      pendingChatInviteIds.add(student.id);
                      persistPendingChatInvites();
                    }
                  }
                  renderStudents();
                  if (!isFollowing && followsCurrentUser) {
                    void openConversation(student);
                  } else if (!isFollowing) {
                    showNotice(translate("Chat invitation sent. The conversation will open when they follow you back."));
                  }
                  _context96.n = 8;
                  break;
                case 7:
                  _context96.p = 7;
                  _t74 = _context96.v;
                  console.error("Could not update connection:", _t74);
                  showNotice(`Could not update connection: ${_t74.message}`, true);
                  renderStudents();
                case 8:
                  return _context96.a(2);
              }
            }, _callee96, null, [[1, 7]]);
          }));
          return _toggleFollow.apply(this, arguments);
        }
        function respondToInvitation(_x56, _x57) {
          return _respondToInvitation.apply(this, arguments);
        }
        function _respondToInvitation() {
          _respondToInvitation = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee97(student, accept) {
            var _yield$supabase$rpc4, error, fallback, _t75;
            return _regenerator().w(function (_context97) {
              while (1) switch (_context97.p = _context97.n) {
                case 0:
                  _context97.p = 0;
                  _context97.n = 1;
                  return supabase.rpc("respond_to_chat_invitation", {
                    p_inviter_id: student.id,
                    p_accept: accept
                  });
                case 1:
                  _yield$supabase$rpc4 = _context97.v;
                  error = _yield$supabase$rpc4.error;
                  if (!(error && accept && isMissingMigrationObject(error))) {
                    _context97.n = 4;
                    break;
                  }
                  _context97.n = 2;
                  return supabase.from("follows").insert({
                    follower_id: currentUser.id,
                    following_id: student.id
                  });
                case 2:
                  fallback = _context97.v;
                  if (!fallback.error) {
                    _context97.n = 3;
                    break;
                  }
                  throw fallback.error;
                case 3:
                  _context97.n = 6;
                  break;
                case 4:
                  if (!error) {
                    _context97.n = 6;
                    break;
                  }
                  if (!(!accept && isMissingMigrationObject(error))) {
                    _context97.n = 5;
                    break;
                  }
                  throw new Error("Declining invitations requires database/migrations/20261012_respond_to_chat_invitations.sql to be applied in Supabase.");
                case 5:
                  throw error;
                case 6:
                  if (!accept) {
                    _context97.n = 8;
                    break;
                  }
                  followingStudentIds.add(student.id);
                  pendingChatInviteIds.delete(student.id);
                  persistPendingChatInvites();
                  renderStudents();
                  _context97.n = 7;
                  return openConversation(student);
                case 7:
                  _context97.n = 9;
                  break;
                case 8:
                  followerStudentIds.delete(student.id);
                  renderStudents();
                  showNotice(translate("Invitation declined."));
                case 9:
                  _context97.n = 11;
                  break;
                case 10:
                  _context97.p = 10;
                  _t75 = _context97.v;
                  console.error("Could not respond to chat invitation:", _t75);
                  showNotice(`Could not respond to invitation: ${_t75.message}`, true);
                  renderStudents();
                case 11:
                  return _context97.a(2);
              }
            }, _callee97, null, [[0, 10]]);
          }));
          return _respondToInvitation.apply(this, arguments);
        }
        function toggleBlock(_x58) {
          return _toggleBlock.apply(this, arguments);
        }
        function _toggleBlock() {
          _toggleBlock = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee98(student) {
            var isBlocked, confirmed, result, _t76, _t77;
            return _regenerator().w(function (_context98) {
              while (1) switch (_context98.p = _context98.n) {
                case 0:
                  if (socialAccessMigrationReady) {
                    _context98.n = 1;
                    break;
                  }
                  showMigrationWarning();
                  return _context98.a(2);
                case 1:
                  isBlocked = blockedStudentIds.has(student.id);
                  /* A phone cannot show window.confirm, so the question is asked with the
                     same in-app sheet the chat menu uses. */
                  if (isBlocked) {
                    _context98.n = 3;
                    break;
                  }
                  _context98.n = 2;
                  return askChatConfirm({
                    title: "Block this member?",
                    body: `${studentName(student)} will not be able to message, call, or view your private posts and statuses.`,
                    confirmLabel: "Block",
                    danger: true
                  });
                case 2:
                  confirmed = _context98.v;
                  if (confirmed) {
                    _context98.n = 3;
                    break;
                  }
                  return _context98.a(2);
                case 3:
                  _context98.p = 3;
                  if (!isBlocked) {
                    _context98.n = 5;
                    break;
                  }
                  _context98.n = 4;
                  return supabase.from("user_blocks").delete().eq("blocker_id", currentUser.id).eq("blocked_id", student.id);
                case 4:
                  _t76 = _context98.v;
                  _context98.n = 7;
                  break;
                case 5:
                  _context98.n = 6;
                  return supabase.from("user_blocks").insert({
                    blocker_id: currentUser.id,
                    blocked_id: student.id
                  });
                case 6:
                  _t76 = _context98.v;
                case 7:
                  result = _t76;
                  if (!result.error) {
                    _context98.n = 8;
                    break;
                  }
                  throw result.error;
                case 8:
                  if (isBlocked) {
                    blockedStudentIds.delete(student.id);
                    if (!allStudents.some(profile => profile.id === student.id)) {
                      allStudents.push(student);
                    }
                  } else {
                    blockedStudentIds.add(student.id);
                    if ((activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) === student.id) {
                      activeStudent = null;
                      resetVoiceMessage();
                      elements.messaging.classList.remove("chat-open");
                      elements.callActions.classList.add("hidden");
                      renameContactButton.classList.add("hidden");
                      renderEmptyMessage("This member is blocked.");
                    }
                  }
                  _context98.n = 9;
                  return renderBlockedMembers();
                case 9:
                  renderStudents();
                  applyAccessMode();
                  showNotice("");
                  _context98.n = 11;
                  break;
                case 10:
                  _context98.p = 10;
                  _t77 = _context98.v;
                  console.error("Could not update blocked members:", _t77);
                  showNotice(`Could not update blocked members: ${_t77.message}`, true);
                case 11:
                  return _context98.a(2);
              }
            }, _callee98, null, [[3, 10]]);
          }));
          return _toggleBlock.apply(this, arguments);
        }
        function renderBlockedMembers() {
          return _renderBlockedMembers.apply(this, arguments);
        }
        function _renderBlockedMembers() {
          _renderBlockedMembers = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee99() {
            var _yield$supabase$rpc5, profiles, error, empty, _iterator60, _step60, _loop12, _t78;
            return _regenerator().w(function (_context100) {
              while (1) switch (_context100.p = _context100.n) {
                case 0:
                  _context100.n = 1;
                  return supabase.rpc("get_blocked_profiles");
                case 1:
                  _yield$supabase$rpc5 = _context100.v;
                  profiles = _yield$supabase$rpc5.data;
                  error = _yield$supabase$rpc5.error;
                  if (!(error && isMissingMigrationObject(error))) {
                    _context100.n = 2;
                    break;
                  }
                  blockedMembersList.textContent = translate("Apply the social access controls database update first.");
                  return _context100.a(2);
                case 2:
                  if (!error) {
                    _context100.n = 3;
                    break;
                  }
                  reportPartialLoadFailure("the blocked member list", error);
                  blockedMembersList.textContent = translate("Blocked members are unavailable.");
                  return _context100.a(2);
                case 3:
                  blockedStudentIds = new Set((profiles || []).map(profile => profile.id));
                  blockedMembersList.replaceChildren();
                  if (profiles !== null && profiles !== void 0 && profiles.length) {
                    _context100.n = 4;
                    break;
                  }
                  empty = document.createElement("p");
                  empty.className = "muted";
                  empty.textContent = translate("No blocked members.");
                  blockedMembersList.appendChild(empty);
                  return _context100.a(2);
                case 4:
                  _iterator60 = _createForOfIteratorHelper(profiles);
                  _context100.p = 5;
                  _loop12 = /*#__PURE__*/_regenerator().m(function _loop12() {
                    var profile, row, name, button;
                    return _regenerator().w(function (_context99) {
                      while (1) switch (_context99.n) {
                        case 0:
                          profile = _step60.value;
                          row = document.createElement("div");
                          row.className = "blocked-member";
                          name = document.createElement("span");
                          name.textContent = studentName(profile);
                          button = document.createElement("button");
                          button.type = "button";
                          button.textContent = translate("Unblock");
                          button.addEventListener("click", () => void toggleBlock(profile));
                          row.append(name, button);
                          blockedMembersList.appendChild(row);
                        case 1:
                          return _context99.a(2);
                      }
                    }, _loop12);
                  });
                  _iterator60.s();
                case 6:
                  if ((_step60 = _iterator60.n()).done) {
                    _context100.n = 8;
                    break;
                  }
                  return _context100.d(_regeneratorValues(_loop12()), 7);
                case 7:
                  _context100.n = 6;
                  break;
                case 8:
                  _context100.n = 10;
                  break;
                case 9:
                  _context100.p = 9;
                  _t78 = _context100.v;
                  _iterator60.e(_t78);
                case 10:
                  _context100.p = 10;
                  _iterator60.f();
                  return _context100.f(10);
                case 11:
                  return _context100.a(2);
              }
            }, _callee99, null, [[5, 9, 10, 11]]);
          }));
          return _renderBlockedMembers.apply(this, arguments);
        }
        function toggleFavorite(studentId) {
          if (favoriteStudentIds.has(studentId)) {
            favoriteStudentIds.delete(studentId);
          } else {
            favoriteStudentIds.add(studentId);
          }
          try {
            localStorage.setItem(favoriteStorageKey, JSON.stringify([...favoriteStudentIds]));
          } catch (error) {
            console.error("Could not save favorite chats:", error);
            showNotice(`Could not save favorite chats: ${error.message}`, true);
          }
          renderStudents();
        }
        function createStudentContactLinks(student, className) {
          var _student$contact_emai, _student$contact_phon;
          var links = document.createElement("div");
          links.className = className;
          var hasLinks = false;
          var email = student.share_email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(((_student$contact_emai = student.contact_email) === null || _student$contact_emai === void 0 ? void 0 : _student$contact_emai.trim()) || "") ? student.contact_email.trim() : "";
          var phone = student.share_phone ? (((_student$contact_phon = student.contact_phone) === null || _student$contact_phon === void 0 ? void 0 : _student$contact_phon.trim()) || "").replace(/[\s().-]/g, "") : "";
          if (email) {
            var link = document.createElement("a");
            link.href = `mailto:${encodeURIComponent(email).replace(/%40/gi, "@")}`;
            link.textContent = `✉ ${translate("Email")}`;
            link.setAttribute("aria-label", translate("Email"));
            links.appendChild(link);
            hasLinks = true;
          }
          if (phone) {
            if (/^\+?\d{7,15}$/.test(phone)) {
              var _link = document.createElement("a");
              _link.href = `tel:${phone}`;
              _link.textContent = `☎ ${translate("Phone")}`;
              _link.setAttribute("aria-label", translate("Phone"));
              links.appendChild(_link);
              hasLinks = true;
            }
          }
          return hasLinks ? links : null;
        }
        function renderCallDirectory(studentList = students) {
          if (!callDirectory || !elements.messaging.classList.contains("show-calls")) return;
          var query = normalizeMemberSearch(callsSearch.value).toLowerCase();
          var filteredStudents = studentList.filter(student => (student.is_discoverable || phoneSearchMatchIds.has(student.id)) && !blockedStudentIds.has(student.id) && (memberMatchesSearch(student, query) || findByPhone([student], query).length > 0 || phoneSearchMatchIds.has(student.id)) && (!callsGenderSearch.value || student.gender === callsGenderSearch.value));
          callDirectory.replaceChildren();
          if (!filteredStudents.length) {
            var empty = document.createElement("p");
            empty.className = "empty-state";
            empty.textContent = translate(callsPickerMode === "favorites" ? "No favorite contacts to call yet." : studentList.length ? "No members match that search." : "No other accounts yet. Invite someone to join Campus Connect.");
            callDirectory.appendChild(empty);
            return;
          }
          var _iterator26 = _createForOfIteratorHelper(filteredStudents),
            _step26;
          try {
            var _loop4 = function _loop4() {
              var student = _step26.value;
              var row = document.createElement("article");
              row.className = "call-contact";
              var avatar = document.createElement("span");
              avatar.className = "avatar";
              avatar.setAttribute("aria-hidden", "true");
              setAvatarContent(avatar, student);
              var info = document.createElement("div");
              info.className = "call-contact-info";
              var name = document.createElement("div");
              name.className = "call-contact-name";
              name.textContent = studentName(student);
              var username = document.createElement("div");
              username.className = "call-contact-username";
              username.textContent = genderLabel(student.gender);
              info.append(name, username);
              var actions = document.createElement("div");
              actions.className = "call-contact-actions";
              var _loop5 = function _loop5() {
                var _arr2$_i = _slicedToArray(_arr2[_i5], 3),
                  mode = _arr2$_i[0],
                  text = _arr2$_i[1],
                  label = _arr2$_i[2];
                var button = document.createElement("button");
                button.type = "button";
                button.textContent = translate(text);
                button.setAttribute("aria-label", translate(label));
                button.addEventListener("click", () => {
                  if (!callManager) {
                    showNotice("Calls are not ready yet.", true);
                    return;
                  }
                  void callManager.startCallWith(student, mode);
                });
                actions.appendChild(button);
              };
              for (var _i5 = 0, _arr2 = [["voice", "☎ Voice", "Start voice call"], ["video", "▣ Video", "Start video call"]]; _i5 < _arr2.length; _i5++) {
                _loop5();
              }
              var contactLinks = createStudentContactLinks(student, "call-contact-actions");
              if (contactLinks) actions.append(...contactLinks.childNodes);
              row.append(avatar, info, actions);
              callDirectory.appendChild(row);
            };
            for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
              _loop4();
            }
          } catch (err) {
            _iterator26.e(err);
          } finally {
            _iterator26.f();
          }
        }
        var CALL_ICONS = {
          out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M18 6h-7M18 6v7"/></svg>',
          in: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 18v-7M6 18h7"/></svg>'
        };
        var DIAL_KEYS = [["1", ""], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"], ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"], ["+", ""], ["0", ""], ["#", ""]];
        var callsPickerMode = "all";
        var dialMatch = null;
        function digitsOnly(value) {
          return String(value || "").replace(/\D/g, "");
        }
        function normalizePhoneNumber(value) {
          var trimmed = String(value || "").trim();
          return (trimmed.startsWith("+") ? "+" : "") + digitsOnly(trimmed);
        }

        /* Numbers are kept in many shapes (+2547…, 07…, 2547…), so both sides are
           folded to digits first. An exact match wins; otherwise the last nine digits
           decide, which is stable across those formats. A saved number is matched even
           when its owner hides it from the profile card, because having someone's
           number in your phone is what opens a chat with them. */
        function findByPhone(list, query) {
          if (canonicalPhone(query).length < 7) return [];
          var exact = list.filter(student => samePhone(student.contact_phone, query));
          if (exact.length) return exact;
          var tail = digitsOnly(query).slice(-9);
          return list.filter(student => {
            var candidate = canonicalPhone(student.contact_phone);
            return candidate.length >= 9 && candidate.slice(-9) === tail;
          });
        }

        /* The loaded roster is only a page of profiles, so a number that is not in it
           still has to be answerable. The database looks the exact number up and hands
           back the profile card of the account that owns it; a database that has not
           been given that lookup simply returns nothing and the phone keeps matching
           against the loaded list alone. */
        var phoneLookupAvailable = true;
        function findMemberByPhone(_x59) {
          return _findMemberByPhone.apply(this, arguments);
        }
        function _findMemberByPhone() {
          _findMemberByPhone = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee100(query) {
            var local, phone, _yield$supabase$rpc6, data, error, found, _iterator61, _step61, _loop13, _t79;
            return _regenerator().w(function (_context102) {
              while (1) switch (_context102.p = _context102.n) {
                case 0:
                  local = findByPhone(allStudents, query);
                  if (!(local.length || !phoneLookupAvailable || !currentUser)) {
                    _context102.n = 1;
                    break;
                  }
                  return _context102.a(2, local);
                case 1:
                  phone = canonicalPhone(query);
                  if (!(phone.length < 7)) {
                    _context102.n = 2;
                    break;
                  }
                  return _context102.a(2, local);
                case 2:
                  _context102.n = 3;
                  return supabase.rpc("find_member_by_phone", {
                    p_phone: phone
                  });
                case 3:
                  _yield$supabase$rpc6 = _context102.v;
                  data = _yield$supabase$rpc6.data;
                  error = _yield$supabase$rpc6.error;
                  if (!error) {
                    _context102.n = 4;
                    break;
                  }
                  if (isMissingMigrationObject(error)) phoneLookupAvailable = false;else reportPartialLoadFailure("the phone number search", error);
                  return _context102.a(2, local);
                case 4:
                  found = data || [];
                  _iterator61 = _createForOfIteratorHelper(found);
                  _context102.p = 5;
                  _loop13 = /*#__PURE__*/_regenerator().m(function _loop13() {
                    var profile;
                    return _regenerator().w(function (_context101) {
                      while (1) switch (_context101.n) {
                        case 0:
                          profile = _step61.value;
                          if (!allStudents.some(student => student.id === profile.id)) {
                            allStudents.push(profile);
                          }
                        case 1:
                          return _context101.a(2);
                      }
                    }, _loop13);
                  });
                  _iterator61.s();
                case 6:
                  if ((_step61 = _iterator61.n()).done) {
                    _context102.n = 8;
                    break;
                  }
                  return _context102.d(_regeneratorValues(_loop13()), 7);
                case 7:
                  _context102.n = 6;
                  break;
                case 8:
                  _context102.n = 10;
                  break;
                case 9:
                  _context102.p = 9;
                  _t79 = _context102.v;
                  _iterator61.e(_t79);
                case 10:
                  _context102.p = 10;
                  _iterator61.f();
                  return _context102.f(10);
                case 11:
                  return _context102.a(2, found);
              }
            }, _callee100, null, [[5, 9, 10, 11]]);
          }));
          return _findMemberByPhone.apply(this, arguments);
        }
        function formatCallDuration(ms) {
          var total = Math.max(0, Math.round(Number(ms) / 1000));
          var minutes = Math.floor(total / 60);
          var seconds = total % 60;
          return `${minutes}:${String(seconds).padStart(2, "0")}`;
        }
        function formatWhen(at) {
          var date = new Date(Number(at));
          var time = date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          });
          if (date.toDateString() === new Date().toDateString()) return time;
          return `${date.toLocaleDateString([], {
            weekday: "short",
            day: "numeric",
            month: "short"
          })} · ${time}`;
        }
        function callOutcomeLabel(entry) {
          var kind = entry.mode === "video" ? "video call" : "voice call";
          if (entry.outcome === "missed") return translate(`Missed ${kind}`);
          if (entry.direction === "out" && ["unanswered", "declined", "busy"].includes(entry.outcome)) {
            return translate(`Outgoing ${kind}`);
          }
          if (entry.outcome === "declined") return translate(`Declined ${kind}`);
          if (entry.outcome === "failed") return translate(`Failed ${kind}`);
          if (entry.durationMs) return `${translate(kind)} · ${formatCallDuration(entry.durationMs)}`;
          return translate(kind);
        }
        function callRowAvatar(container, peerId, peerName) {
          var student = allStudents.find(item => item.id === peerId);
          if (student) {
            setAvatarContent(container, student);
            return student;
          }
          container.classList.add("avatar-fallback");
          container.textContent = (peerName || "?").trim().charAt(0).toUpperCase() || "?";
          return null;
        }
        function callActionButtons(peerId, mode) {
          var actions = document.createElement("span");
          actions.className = "call-row-actions";
          var _loop6 = function _loop6() {
            var _arr3$_i = _slicedToArray(_arr3[_i6], 3),
              kind = _arr3$_i[0],
              label = _arr3$_i[1],
              path = _arr3$_i[2];
            var button = document.createElement("button");
            button.type = "button";
            button.setAttribute("aria-label", translate(label));
            button.setAttribute("title", translate(label));
            button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
            button.addEventListener("click", () => {
              var student = allStudents.find(item => item.id === peerId);
              if (!student) {
                showNotice("That contact is no longer available in Campus Connect.", true);
                return;
              }
              if (!callManager) {
                showNotice("Calls are not ready yet.", true);
                return;
              }
              void callManager.startCallWith(student, kind);
            });
            actions.appendChild(button);
          };
          for (var _i6 = 0, _arr3 = [["video", "Start video call", "M3 6.5h11v11H3zM14 10.5l7-3.5v10l-7-3.5z"], ["voice", "Start voice call", "M7.2 3.5 10 7.2 8.4 9.5a15 15 0 0 0 6.1 6.1l2.3-1.6 3.7 2.8-.8 3.3a2 2 0 0 1-2.1 1.5A17.5 17.5 0 0 1 2.4 6.1a2 2 0 0 1 1.5-2.1l3.3-.5Z"]]; _i6 < _arr3.length; _i6++) {
            _loop6();
          }
          return actions;
        }
        function callHistoryRow(entry) {
          var row = document.createElement("div");
          row.className = "call-row";
          var main = document.createElement("button");
          main.type = "button";
          main.className = "call-row-main";
          var avatar = document.createElement("span");
          avatar.className = "avatar";
          var student = callRowAvatar(avatar, entry.peerId, entry.peerName);
          var text = document.createElement("span");
          text.className = "call-row-text";
          var name = document.createElement("span");
          name.className = "call-row-name";
          name.textContent = student ? studentName(student) : entry.peerName || translate("Unknown caller");
          if (entry.count > 1) {
            var count = document.createElement("span");
            count.className = "call-count";
            count.textContent = ` (${entry.count})`;
            name.appendChild(count);
          }
          var meta = document.createElement("span");
          meta.className = "call-row-meta";
          if (entry.outcome === "missed") meta.classList.add("missed");
          var icon = document.createElement("span");
          icon.className = "call-dir";
          icon.innerHTML = CALL_ICONS[entry.direction] || CALL_ICONS.out;
          var label = document.createElement("span");
          label.textContent = callOutcomeLabel(entry);
          var stamp = document.createElement("span");
          stamp.textContent = `· ${formatListTime(entry.at)}`;
          meta.append(icon, label, stamp);
          text.append(name, meta);
          main.append(avatar, text);
          main.addEventListener("click", () => {
            if (!student) {
              showNotice("That contact is no longer available in Campus Connect.", true);
              return;
            }
            void openConversation(student);
          });
          row.append(main, callActionButtons(entry.peerId));
          return row;
        }
        function scheduledCallRow(item) {
          var row = document.createElement("div");
          row.className = "call-row";
          var main = document.createElement("div");
          main.className = "call-row-main";
          var avatar = document.createElement("span");
          avatar.className = "avatar";
          callRowAvatar(avatar, item.peerId, item.peerName);
          var text = document.createElement("span");
          text.className = "call-row-text";
          var name = document.createElement("span");
          name.className = "call-row-name";
          name.textContent = item.peerName || translate("Unknown caller");
          var meta = document.createElement("span");
          meta.className = "call-row-meta";
          meta.textContent = `${translate("Scheduled")} · ${formatWhen(item.at)}`;
          text.append(name, meta);
          main.append(avatar, text);
          var cancel = document.createElement("button");
          cancel.type = "button";
          cancel.setAttribute("aria-label", translate("Cancel scheduled call"));
          cancel.setAttribute("title", translate("Cancel scheduled call"));
          cancel.textContent = "×";
          cancel.addEventListener("click", () => {
            removeScheduledCall(currentUser.id, item.id);
            showNotice(translate("Call reminder removed."));
          });
          row.append(main, cancel);
          return row;
        }
        function renderCallHistory() {
          if (!callHistory) return;
          callHistory.replaceChildren();
          if (!currentUser) return;
          var upcoming = loadScheduledCalls(currentUser.id).filter(item => item.at > Date.now());
          var _iterator27 = _createForOfIteratorHelper(upcoming.slice(0, 5)),
            _step27;
          try {
            for (_iterator27.s(); !(_step27 = _iterator27.n()).done;) {
              var item = _step27.value;
              callHistory.appendChild(scheduledCallRow(item));
            }
          } catch (err) {
            _iterator27.e(err);
          } finally {
            _iterator27.f();
          }
          var groups = groupCallEntries(loadCallEntries(currentUser.id)).slice(0, 40);
          if (!groups.length && !upcoming.length) {
            var empty = document.createElement("p");
            empty.className = "empty-state";
            empty.textContent = translate("No calls yet. Tap Call to start one.");
            callHistory.appendChild(empty);
            return;
          }
          var _iterator28 = _createForOfIteratorHelper(groups),
            _step28;
          try {
            for (_iterator28.s(); !(_step28 = _iterator28.n()).done;) {
              var group = _step28.value;
              callHistory.appendChild(callHistoryRow(group));
            }
          } catch (err) {
            _iterator28.e(err);
          } finally {
            _iterator28.f();
          }
        }

        /* The misses the native watch kept while this page was asleep, folded into the
           log the Calls list already reads. Asked for once, after the page is up: on the
           website and the iPhone there is no watch and the answer is null, so nothing
           arrives and nothing changes. */
        function refreshNativeMisses() {
          return _refreshNativeMisses.apply(this, arguments);
        }
        function _refreshNativeMisses() {
          _refreshNativeMisses = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee101() {
            var misses;
            return _regenerator().w(function (_context103) {
              while (1) switch (_context103.n) {
                case 0:
                  if (currentUser) {
                    _context103.n = 1;
                    break;
                  }
                  return _context103.a(2);
                case 1:
                  _context103.n = 2;
                  return callWatchMissedCalls();
                case 2:
                  misses = _context103.v;
                  if (misses !== null && misses !== void 0 && misses.length) {
                    _context103.n = 3;
                    break;
                  }
                  return _context103.a(2);
                case 3:
                  mergeNativeMisses(currentUser.id, misses);
                case 4:
                  return _context103.a(2);
              }
            }, _callee101);
          }));
          return _refreshNativeMisses.apply(this, arguments);
        }
        function toggleCallsPicker(open, favoritesOnly = false) {
          callsPickerMode = favoritesOnly ? "favorites" : "all";
          callsPicker.classList.toggle("open", open);
          callsAddButton.setAttribute("aria-expanded", String(open));
          if (open) {
            renderCallDirectory(visibleCallContacts());
            callsSearch.focus();
          }
        }
        function visibleCallContacts() {
          var base = allStudents.filter(student => student.is_discoverable && !blockedStudentIds.has(student.id) && !hiddenByRolePrivacy(student));
          return callsPickerMode === "favorites" ? base.filter(student => favoriteStudentIds.has(student.id)) : base;
        }
        function startScheduledCallTimer() {
          window.setInterval(() => {
            if (!currentUser || document.visibilityState !== "visible") return;
            var due = dueScheduledCalls(currentUser.id);
            if (!due.length) return;
            var _iterator29 = _createForOfIteratorHelper(due),
              _step29;
            try {
              for (_iterator29.s(); !(_step29 = _iterator29.n()).done;) {
                var item = _step29.value;
                removeScheduledCall(currentUser.id, item.id);
                showNotice(`${translate("Call reminder")}: ${item.peerName || translate("Unknown caller")}.`);
              }
            } catch (err) {
              _iterator29.e(err);
            } finally {
              _iterator29.f();
            }
            if (elements.messaging.classList.contains("show-calls")) renderCallHistory();
          }, 30000);
        }
        function buildDialKeys() {
          dialPad.replaceChildren();
          for (var _i7 = 0, _DIAL_KEYS = DIAL_KEYS; _i7 < _DIAL_KEYS.length; _i7++) {
            var _DIAL_KEYS$_i = _slicedToArray(_DIAL_KEYS[_i7], 2),
              digit = _DIAL_KEYS$_i[0],
              letters = _DIAL_KEYS$_i[1];
            var button = document.createElement("button");
            button.type = "button";
            button.dataset.digit = digit;
            button.textContent = digit;
            if (letters) {
              var small = document.createElement("small");
              small.textContent = letters;
              button.appendChild(small);
            }
            dialPad.appendChild(button);
          }
        }

        /* Typing on the pad fires one lookup per key, so only the last answer is
           allowed to touch the screen. A number that belongs to a member turns the Call
           button into a Campus Connect call; a number that belongs to nobody still
           dials the phone, because that is the only honest answer left. */
        var dialSeq = 0;
        function showDialMatch(student) {
          dialMatch = student;
          dialCallLink.href = "#";
          dialCallLink.dataset.i18n = "Call in Campus Connect";
          dialCallLink.textContent = translate("Call in Campus Connect");
          dialResult.textContent = `${studentName(student)} · ${translate("is on Campus Connect")}`;
        }
        function showNoDialAccount(digits) {
          dialCallLink.href = `tel:${normalizePhoneNumber(digits)}`;
          dialCallLink.dataset.i18n = "Call by phone";
          dialCallLink.textContent = translate("Call by phone");
          dialResult.textContent = currentUser !== null && currentUser !== void 0 && currentUser.username ? translate("No account yet. Use Find to send an invite by WhatsApp or SMS.") : translate("No Campus Connect account found for that number.");
        }
        function syncDial() {
          return _syncDial.apply(this, arguments);
        }
        function _syncDial() {
          _syncDial = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee102() {
            var raw, digits, seq, local, matches;
            return _regenerator().w(function (_context104) {
              while (1) switch (_context104.n) {
                case 0:
                  raw = normalizePhoneNumber(dialDisplay.value);
                  digits = digitsOnly(raw);
                  seq = ++dialSeq;
                  dialMatch = null;
                  dialCallLink.href = digits ? `tel:${raw}` : "#";
                  dialCallLink.dataset.i18n = "Call by phone";
                  dialCallLink.textContent = translate("Call by phone");
                  if (digits) {
                    _context104.n = 1;
                    break;
                  }
                  dialResult.textContent = translate("Enter a phone number.");
                  return _context104.a(2);
                case 1:
                  if (!(digits.length < 7)) {
                    _context104.n = 2;
                    break;
                  }
                  dialResult.textContent = translate("Keep typing the number.");
                  return _context104.a(2);
                case 2:
                  local = findByPhone(allStudents, digits);
                  if (!local.length) {
                    _context104.n = 3;
                    break;
                  }
                  showDialMatch(local[0]);
                  return _context104.a(2);
                case 3:
                  _context104.n = 4;
                  return findMemberByPhone(digits);
                case 4:
                  matches = _context104.v;
                  if (!(seq !== dialSeq)) {
                    _context104.n = 5;
                    break;
                  }
                  return _context104.a(2);
                case 5:
                  if (matches.length) showDialMatch(matches[0]);else showNoDialAccount(digits);
                case 6:
                  return _context104.a(2);
              }
            }, _callee102);
          }));
          return _syncDial.apply(this, arguments);
        }
        function startDialCall() {
          if (!dialMatch) return;
          if (!callManager) {
            showNotice(translate("Calls are not ready yet."), true);
            return;
          }
          keypadDialog.close();
          void callManager.startCallWith(dialMatch, "voice");
        }
        function inviteByPhone() {
          return _inviteByPhone.apply(this, arguments);
        }
        function _inviteByPhone() {
          _inviteByPhone = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee103() {
            var raw, digits, matches, link, message, target, opened, _t80;
            return _regenerator().w(function (_context105) {
              while (1) switch (_context105.n) {
                case 0:
                  raw = normalizePhoneNumber(dialDisplay.value);
                  digits = digitsOnly(raw);
                  if (!(digits.length < 7)) {
                    _context105.n = 1;
                    break;
                  }
                  showNotice(translate("Enter a full phone number first."), true);
                  return _context105.a(2);
                case 1:
                  if (!dialMatch) {
                    _context105.n = 2;
                    break;
                  }
                  _t80 = [dialMatch];
                  _context105.n = 4;
                  break;
                case 2:
                  _context105.n = 3;
                  return findMemberByPhone(digits);
                case 3:
                  _t80 = _context105.v;
                case 4:
                  matches = _t80;
                  if (!matches.length) {
                    _context105.n = 5;
                    break;
                  }
                  keypadDialog.close();
                  void openConversation(matches[0]);
                  return _context105.a(2);
                case 5:
                  link = buildInviteUrl((currentUser === null || currentUser === void 0 ? void 0 : currentUser.username) || "");
                  message = `${translate("Chat with me on Campus Connect:")} ${link}`;
                  target = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
                  opened = window.open(target, "_blank", "noopener");
                  if (opened) {
                    _context105.n = 6;
                    break;
                  }
                  void copyLink(link);
                  showNotice(translate("Could not open WhatsApp. Your invite link was copied instead."));
                  return _context105.a(2);
                case 6:
                  showNotice(`${translate("Invite opened for")} ${raw}.`);
                case 7:
                  return _context105.a(2);
              }
            }, _callee103);
          }));
          return _inviteByPhone.apply(this, arguments);
        }
        function openScheduleDialog(preselectedId = "") {
          if (!currentUser) return;
          var contacts = allStudents.filter(student => student.is_discoverable && !blockedStudentIds.has(student.id)).sort((a, b) => studentName(a).localeCompare(studentName(b)));
          scheduleCallContact.replaceChildren();
          var _iterator30 = _createForOfIteratorHelper(contacts),
            _step30;
          try {
            for (_iterator30.s(); !(_step30 = _iterator30.n()).done;) {
              var student = _step30.value;
              var option = document.createElement("option");
              option.value = student.id;
              option.textContent = studentName(student);
              scheduleCallContact.appendChild(option);
            }
          } catch (err) {
            _iterator30.e(err);
          } finally {
            _iterator30.f();
          }
          if (preselectedId) scheduleCallContact.value = preselectedId;
          var soon = new Date(Date.now() + 30 * 60 * 1000);
          soon.setSeconds(0, 0);
          soon.setMinutes(Math.round(soon.getMinutes() / 5) * 5);
          var pad = value => String(value).padStart(2, "0");
          scheduleCallTime.value = `${soon.getFullYear()}-${pad(soon.getMonth() + 1)}-${pad(soon.getDate())}` + `T${pad(soon.getHours())}:${pad(soon.getMinutes())}`;
          scheduleCallDialog.showModal();
        }
        function openNewChatSheet() {
          return _openNewChatSheet.apply(this, arguments);
        }
        function _openNewChatSheet() {
          _openNewChatSheet = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee104() {
            return _regenerator().w(function (_context106) {
              while (1) switch (_context106.n) {
                case 0:
                  if (currentUser) {
                    _context106.n = 1;
                    break;
                  }
                  window.location.assign("/");
                  return _context106.a(2);
                case 1:
                  newChatSearch.value = "";
                  renderNewChatSheet("");
                  newChatDialog.showModal();
                  newChatSearch.focus();
                case 2:
                  return _context106.a(2);
              }
            }, _callee104);
          }));
          return _openNewChatSheet.apply(this, arguments);
        }
        function newChatRow(student) {
          var row = document.createElement("button");
          row.type = "button";
          row.className = "new-chat-row";
          var avatar = document.createElement("span");
          avatar.className = "avatar";
          setAvatarContent(avatar, student);
          var text = document.createElement("span");
          var name = document.createElement("strong");
          name.textContent = studentName(student);
          appendRoleBadge(name, student);
          var detail = document.createElement("small");
          detail.textContent = [student.course, student.username ? `@${student.username}` : ""].filter(Boolean).join(" · ") || translate("Tap to chat");
          text.append(name, detail);
          row.append(avatar, text);
          row.addEventListener("click", () => {
            newChatDialog.close();
            void openConversation(student);
          });
          return row;
        }

        /* A number typed into the New chat search may belong to someone outside the
           loaded page of profiles, so the sheet asks the database too and only the last
           question it asked is allowed to redraw the list. */
        var newChatSeq = 0;
        function renderPhoneSection(term, matches, searching) {
          newChatBody.replaceChildren();
          newChatResult.textContent = "";
          var heading = document.createElement("p");
          heading.className = "calls-section-title";
          heading.textContent = translate("Phone number");
          newChatBody.appendChild(heading);
          if (searching) {
            var wait = document.createElement("p");
            wait.className = "empty-state";
            wait.textContent = translate("Looking for that number…");
            newChatBody.appendChild(wait);
            return;
          }
          if (matches.length) {
            var _iterator31 = _createForOfIteratorHelper(matches),
              _step31;
            try {
              for (_iterator31.s(); !(_step31 = _iterator31.n()).done;) {
                var student = _step31.value;
                newChatBody.appendChild(newChatRow(student));
              }
            } catch (err) {
              _iterator31.e(err);
            } finally {
              _iterator31.f();
            }
            return;
          }
          var invite = document.createElement("button");
          invite.type = "button";
          invite.className = "new-chat-row";
          invite.textContent = `${translate("Invite")} ${normalizePhoneNumber(term)} ` + translate("to join Campus Connect");
          invite.addEventListener("click", () => {
            dialDisplay.value = term;
            newChatDialog.close();
            keypadDialog.showModal();
            syncDial();
          });
          newChatBody.appendChild(invite);
          newChatResult.textContent = translate("The person needs a Campus Connect account before you can chat. Send them the invite link.");
        }
        function renderNewChatSheet(query) {
          var seq = ++newChatSeq;
          newChatBody.replaceChildren();
          newChatResult.textContent = "";
          var term = String(query || "").trim();
          var digits = digitsOnly(term);
          if (digits.length >= 7) {
            var local = findByPhone(allStudents, digits);
            if (local.length) {
              renderPhoneSection(term, local, false);
              return;
            }
            renderPhoneSection(term, [], true);
            void findMemberByPhone(digits).then(matches => {
              if (seq === newChatSeq) renderPhoneSection(term, matches, false);
            });
            return;
          }
          var pool = allStudents.filter(student => student.is_discoverable && !blockedStudentIds.has(student.id) && memberMatchesSearch(student, term.toLowerCase()));
          if (!term) {
            var frequent = [...latestByStudent.entries()].sort((a, b) => {
              var _b$, _a$;
              return (((_b$ = b[1]) === null || _b$ === void 0 || (_b$ = _b$.latest) === null || _b$ === void 0 ? void 0 : _b$.created_at) || "").localeCompare(((_a$ = a[1]) === null || _a$ === void 0 || (_a$ = _a$.latest) === null || _a$ === void 0 ? void 0 : _a$.created_at) || "");
            }).map(([id]) => allStudents.find(student => student.id === id)).filter(Boolean).slice(0, 6);
            if (frequent.length) {
              var _heading = document.createElement("p");
              _heading.className = "calls-section-title";
              _heading.textContent = translate("Frequently contacted");
              newChatBody.appendChild(_heading);
              var _iterator32 = _createForOfIteratorHelper(frequent),
                _step32;
              try {
                for (_iterator32.s(); !(_step32 = _iterator32.n()).done;) {
                  var student = _step32.value;
                  newChatBody.appendChild(newChatRow(student));
                }
              } catch (err) {
                _iterator32.e(err);
              } finally {
                _iterator32.f();
              }
            }
          }
          var sorted = [...pool].sort((a, b) => studentName(a).localeCompare(studentName(b)));
          var heading = document.createElement("p");
          heading.className = "calls-section-title";
          heading.textContent = term ? translate("Matches") : translate("All contacts");
          newChatBody.appendChild(heading);
          if (!sorted.length) {
            var empty = document.createElement("p");
            empty.className = "empty-state";
            empty.textContent = translate("No contact matches that search.");
            newChatBody.appendChild(empty);
            return;
          }
          var letters = new Set();
          var currentLetter = "";
          var _iterator33 = _createForOfIteratorHelper(sorted),
            _step33;
          try {
            for (_iterator33.s(); !(_step33 = _iterator33.n()).done;) {
              var _student = _step33.value;
              var letter = studentName(_student).trim().charAt(0).toUpperCase() || "#";
              if (letter !== currentLetter) {
                currentLetter = letter;
                letters.add(letter);
                var groupHeading = document.createElement("p");
                groupHeading.className = "calls-section-title az-heading";
                groupHeading.id = `az-${letter}`;
                groupHeading.textContent = letter;
                newChatBody.appendChild(groupHeading);
              }
              newChatBody.appendChild(newChatRow(_student));
            }
          } catch (err) {
            _iterator33.e(err);
          } finally {
            _iterator33.f();
          }
          var index = document.createElement("div");
          index.className = "az-index";
          var _iterator34 = _createForOfIteratorHelper("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")),
            _step34;
          try {
            var _loop7 = function _loop7() {
              var letter = _step34.value;
              var button = document.createElement("button");
              button.type = "button";
              button.textContent = letter;
              button.disabled = !letters.has(letter);
              button.addEventListener("click", () => {
                var _document$getElementB3;
                (_document$getElementB3 = document.getElementById(`az-${letter}`)) === null || _document$getElementB3 === void 0 || _document$getElementB3.scrollIntoView({
                  block: "start"
                });
              });
              index.appendChild(button);
            };
            for (_iterator34.s(); !(_step34 = _iterator34.n()).done;) {
              _loop7();
            }
          } catch (err) {
            _iterator34.e(err);
          } finally {
            _iterator34.f();
          }
          newChatBody.appendChild(index);
        }
        function loadMessages(_x60) {
          return _loadMessages.apply(this, arguments);
        }
        function _loadMessages() {
          _loadMessages = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee105(student) {
            var _latestByStudent$get6;
            var _yield$selectMessages, data, error, recent, hasMore, messages;
            return _regenerator().w(function (_context107) {
              while (1) switch (_context107.n) {
                case 0:
                  _context107.n = 1;
                  return selectMessages(columns => supabase.from("messages").select(columns).or(`and(sender_id.eq.${currentUser.id},receiver_id.eq.${student.id}),and(sender_id.eq.${student.id},receiver_id.eq.${currentUser.id})`).order("created_at", {
                    ascending: false
                  }).order("id", {
                    ascending: false
                  }).limit(MESSAGES_PER_PAGE + 1));
                case 1:
                  _yield$selectMessages = _context107.v;
                  data = _yield$selectMessages.data;
                  error = _yield$selectMessages.error;
                  if (!error) {
                    _context107.n = 2;
                    break;
                  }
                  throw error;
                case 2:
                  recent = data || [];
                  hasMore = recent.length > MESSAGES_PER_PAGE;
                  messages = visibleForMe(recent.slice(0, MESSAGES_PER_PAGE).reverse(), student.id);
                  /* A read receipt is tidy, not urgent. Awaiting it here would put a second
                     round trip in front of the conversation the student is waiting to see. */
                  if ((_latestByStudent$get6 = latestByStudent.get(student.id)) !== null && _latestByStudent$get6 !== void 0 && _latestByStudent$get6.unread || messages.some(message => message.receiver_id === currentUser.id && !message.is_read)) {
                    void supabase.from("messages").update({
                      is_read: true
                    }).eq("receiver_id", currentUser.id).eq("sender_id", student.id).eq("is_read", false).then(({
                      error: updateError
                    }) => {
                      if (updateError) console.warn("Messages could not be marked as read:", updateError);
                    });
                  }
                  cacheConversationMessages(currentUser.id, student.id, messages);
                  return _context107.a(2, {
                    messages,
                    hasMore
                  });
              }
            }, _callee105);
          }));
          return _loadMessages.apply(this, arguments);
        }
        function loadOlderMessages() {
          return _loadOlderMessages.apply(this, arguments);
        }
        function _loadOlderMessages() {
          _loadOlderMessages = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee106() {
            var student, loadId, requestId, oldestMessage, cursor, _yield$selectMessages2, data, error, older, olderPage, currentIds, newOlderMessages, currentHeight, currentTop;
            return _regenerator().w(function (_context108) {
              while (1) switch (_context108.p = _context108.n) {
                case 0:
                  if (!(isLoadingOlderMessages || !hasOlderMessages || !displayedMessages.length)) {
                    _context108.n = 1;
                    break;
                  }
                  return _context108.a(2);
                case 1:
                  if (!activeCommunity) {
                    _context108.n = 2;
                    break;
                  }
                  return _context108.a(2, loadOlderCommunityMessages());
                case 2:
                  if (activeStudent) {
                    _context108.n = 3;
                    break;
                  }
                  return _context108.a(2);
                case 3:
                  student = activeStudent;
                  loadId = conversationLoadId;
                  requestId = ++olderMessagesRequestId;
                  oldestMessage = displayedMessages.find(message => !message.id.startsWith("pending-"));
                  if (oldestMessage) {
                    _context108.n = 4;
                    break;
                  }
                  return _context108.a(2);
                case 4:
                  isLoadingOlderMessages = true;
                  _context108.p = 5;
                  cursor = `created_at.lt.${oldestMessage.created_at},and(created_at.eq.${oldestMessage.created_at},id.lt.${oldestMessage.id})`;
                  _context108.n = 6;
                  return selectMessages(columns => supabase.from("messages").select(columns).or(`and(sender_id.eq.${currentUser.id},receiver_id.eq.${student.id},or(${cursor})),and(sender_id.eq.${student.id},receiver_id.eq.${currentUser.id},or(${cursor}))`).order("created_at", {
                    ascending: false
                  }).order("id", {
                    ascending: false
                  }).limit(MESSAGES_PER_PAGE + 1));
                case 6:
                  _yield$selectMessages2 = _context108.v;
                  data = _yield$selectMessages2.data;
                  error = _yield$selectMessages2.error;
                  if (!error) {
                    _context108.n = 7;
                    break;
                  }
                  throw error;
                case 7:
                  if (!(loadId !== conversationLoadId || (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) !== student.id)) {
                    _context108.n = 8;
                    break;
                  }
                  return _context108.a(2);
                case 8:
                  older = data || [];
                  hasOlderMessages = older.length > MESSAGES_PER_PAGE;
                  olderPage = older.slice(0, MESSAGES_PER_PAGE);
                  if (!(loadId !== conversationLoadId || (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) !== student.id)) {
                    _context108.n = 9;
                    break;
                  }
                  return _context108.a(2);
                case 9:
                  currentIds = new Set(displayedMessages.map(message => message.id));
                  newOlderMessages = visibleForMe(olderPage.reverse(), student.id).filter(message => !currentIds.has(message.id));
                  currentHeight = elements.chatMessages.scrollHeight;
                  currentTop = elements.chatMessages.scrollTop;
                  renderMessages([...newOlderMessages, ...displayedMessages]);
                  elements.chatMessages.scrollTop = currentTop + elements.chatMessages.scrollHeight - currentHeight;
                case 10:
                  _context108.p = 10;
                  if (requestId === olderMessagesRequestId) isLoadingOlderMessages = false;
                  return _context108.f(10);
                case 11:
                  return _context108.a(2);
              }
            }, _callee106, null, [[5,, 10, 11]]);
          }));
          return _loadOlderMessages.apply(this, arguments);
        }
        function loadCommunityMessages(_x61, _x62) {
          return _loadCommunityMessages.apply(this, arguments);
        }
        function _loadCommunityMessages() {
          _loadCommunityMessages = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee107(community, cursor) {
            var query, _yield$query, data, error, recent, hasMore, messages, senderIds, _ref18, profiles, profilesError, avatars, mappedMessages, _t81;
            return _regenerator().w(function (_context109) {
              while (1) switch (_context109.n) {
                case 0:
                  /* The newest page first, then "load earlier" walks backwards. Ordering by
                     created_at ascending used to hand back the OLDEST 500 messages of the
                     group, so an active class group opened on last term's chatter with
                     today's messages and the unread badge nowhere to be seen. */
                  query = supabase.from("community_messages").select("id, sender_id, content, media_url, created_at").eq("community_id", community.id).order("created_at", {
                    ascending: false
                  }).order("id", {
                    ascending: false
                  }).limit(MESSAGES_PER_PAGE + 1);
                  if (cursor) {
                    query = query.or(`created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`);
                  }
                  _context109.n = 1;
                  return query;
                case 1:
                  _yield$query = _context109.v;
                  data = _yield$query.data;
                  error = _yield$query.error;
                  if (!error) {
                    _context109.n = 2;
                    break;
                  }
                  throw error;
                case 2:
                  recent = data || [];
                  hasMore = recent.length > MESSAGES_PER_PAGE;
                  messages = recent.slice(0, MESSAGES_PER_PAGE);
                  senderIds = [...new Set(messages.map(message => message.sender_id))];
                  if (!senderIds.length) {
                    _context109.n = 4;
                    break;
                  }
                  _context109.n = 3;
                  return supabase.from("profiles").select("id, avatar_url").in("id", senderIds);
                case 3:
                  _t81 = _context109.v;
                  _context109.n = 5;
                  break;
                case 4:
                  _t81 = {
                    data: [],
                    error: null
                  };
                case 5:
                  _ref18 = _t81;
                  profiles = _ref18.data;
                  profilesError = _ref18.error;
                  if (!profilesError) {
                    _context109.n = 6;
                    break;
                  }
                  throw profilesError;
                case 6:
                  avatars = new Map((profiles || []).map(profile => [profile.id, profile.avatar_url]));
                  mappedMessages = messages.map(message => _objectSpread(_objectSpread({}, message), {}, {
                    senderAvatar: avatars.get(message.sender_id)
                  })).reverse();
                  if (!cursor) cacheCommunityMessages(currentUser.id, community.id, mappedMessages);
                  return _context109.a(2, {
                    hasMore,
                    messages: mappedMessages
                  });
              }
            }, _callee107);
          }));
          return _loadCommunityMessages.apply(this, arguments);
        }
        function loadOlderCommunityMessages() {
          return _loadOlderCommunityMessages.apply(this, arguments);
        }
        function _loadOlderCommunityMessages() {
          _loadOlderCommunityMessages = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee108() {
            var group, loadId, requestId, oldestMessage, older, currentIds, newOlderMessages, currentHeight, currentTop;
            return _regenerator().w(function (_context110) {
              while (1) switch (_context110.p = _context110.n) {
                case 0:
                  group = activeCommunity;
                  loadId = conversationLoadId;
                  requestId = ++olderMessagesRequestId;
                  oldestMessage = displayedMessages.find(message => !message.id.startsWith("pending-"));
                  if (oldestMessage) {
                    _context110.n = 1;
                    break;
                  }
                  return _context110.a(2);
                case 1:
                  isLoadingOlderMessages = true;
                  _context110.p = 2;
                  _context110.n = 3;
                  return loadCommunityMessages(group, oldestMessage);
                case 3:
                  older = _context110.v;
                  if (!(loadId !== conversationLoadId || (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) !== group.id)) {
                    _context110.n = 4;
                    break;
                  }
                  return _context110.a(2);
                case 4:
                  hasOlderMessages = older.hasMore;
                  currentIds = new Set(displayedMessages.map(message => message.id));
                  newOlderMessages = older.messages.filter(message => !currentIds.has(message.id));
                  currentHeight = elements.chatMessages.scrollHeight;
                  currentTop = elements.chatMessages.scrollTop;
                  renderMessages([...newOlderMessages, ...displayedMessages]);
                  elements.chatMessages.scrollTop = currentTop + elements.chatMessages.scrollHeight - currentHeight;
                case 5:
                  _context110.p = 5;
                  if (requestId === olderMessagesRequestId) isLoadingOlderMessages = false;
                  return _context110.f(5);
                case 6:
                  return _context110.a(2);
              }
            }, _callee108, null, [[2,, 5, 6]]);
          }));
          return _loadOlderCommunityMessages.apply(this, arguments);
        }
        function appendCallLogRow(entry) {
          var row = document.createElement("article");
          row.className = `message ${entry.direction === "out" ? "sent" : "received"} call-log-row`;
          var bubble = document.createElement("div");
          bubble.className = "bubble";
          var line = document.createElement("div");
          line.className = "call-log-line";
          if (entry.outcome === "missed") line.classList.add("missed");
          var icon = document.createElement("span");
          icon.className = "call-dir";
          icon.innerHTML = CALL_ICONS[entry.direction] || CALL_ICONS.out;
          var kindIcon = document.createElement("span");
          kindIcon.className = "call-log-kind";
          kindIcon.setAttribute("aria-hidden", "true");
          kindIcon.textContent = entry.mode === "video" ? "📹" : "📞";
          var label = document.createElement("span");
          label.textContent = callOutcomeLabel(entry);
          line.append(icon, kindIcon, label);
          var time = document.createElement("time");
          time.className = "message-time";
          time.dateTime = new Date(Number(entry.at)).toISOString();
          time.textContent = formatTime(entry.at);
          bubble.append(line, time);
          row.appendChild(bubble);
          elements.chatMessages.appendChild(row);
        }
        function isStickerOnlyMessage(value) {
          var symbols = Array.from(String(value || "").trim());
          return symbols.length > 0 && symbols.length <= 12 && symbols.every(symbol => /(?:\u200D|\uFE0E|\uFE0F|\u20E3)/.test(symbol) || /(?:[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26A7\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDC2C-\uDC2F\uDC94-\uDC9F\uDCAF\uDCB0\uDCC0\uDCCF\uDCD0\uDCF6-\uDCFF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDAF-\uDDE5\uDE01-\uDE0F\uDE1A\uDE2F\uDE32-\uDE3A\uDE3C-\uDE3F\uDE49-\uDE5F\uDE66-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFA]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5-\uDEE5\uDEE9\uDEEB-\uDEF0\uDEF3-\uDEFF\uDFDC-\uDFF0]|\uD83E[\uDC0C-\uDC0F\uDC48-\uDC4F\uDC5A-\uDC5F\uDC88-\uDC8F\uDCAE\uDCAF\uDCBC-\uDCBF\uDCC2-\uDCCF\uDCD9-\uDCFF\uDD0C-\uDD3A\uDD3C-\uDD45\uDD47-\uDDFF\uDE58-\uDE5F\uDE6E-\uDEFF]|\uD83F[\uDC00-\uDFFD])|(?:\uD83C[\uDFFB-\uDFFF])|(?:\uD83C[\uDDE6-\uDDFF])/.test(symbol));
        }
        function renderMessages(messages, forceScrollToBottom = false) {
          displayedMessages = visibleForMe(messages, (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) || (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id));
          if (currentUser && activeStudent) {
            cacheConversationMessages(currentUser.id, activeStudent.id, displayedMessages);
          } else if (currentUser && activeCommunity) {
            cacheCommunityMessages(currentUser.id, activeCommunity.id, displayedMessages);
          }
          void hydrateInteractive(displayedMessages);
          var wasAtBottom = elements.chatMessages.scrollHeight - elements.chatMessages.scrollTop - elements.chatMessages.clientHeight < 80;
          stopVoicePlayback();
          elements.chatMessages.replaceChildren();

          // Calls are logged on this device, so they are woven into the thread by
          // timestamp instead of living in the messages table.
          var callEntries = activeStudent && !activeCommunity && currentUser ? callEntriesForPeer(currentUser.id, activeStudent.id) : [];
          var callPointer = 0;
          if (hasOlderMessages && (activeStudent || activeCommunity)) {
            var olderButton = document.createElement("button");
            olderButton.type = "button";
            olderButton.className = "load-older-messages";
            olderButton.textContent = translate("Load earlier messages");
            olderButton.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30() {
              var _t22;
              return _regenerator().w(function (_context30) {
                while (1) switch (_context30.p = _context30.n) {
                  case 0:
                    olderButton.disabled = true;
                    _context30.p = 1;
                    _context30.n = 2;
                    return loadOlderMessages();
                  case 2:
                    _context30.n = 4;
                    break;
                  case 3:
                    _context30.p = 3;
                    _t22 = _context30.v;
                    console.error("Could not load earlier messages:", _t22);
                    showNotice(`Could not load earlier messages: ${_t22.message}`, true);
                    olderButton.disabled = false;
                  case 4:
                    return _context30.a(2);
                }
              }, _callee30, null, [[1, 3]]);
            })));
            elements.chatMessages.appendChild(olderButton);
          }
          if (!messages.length) {
            renderEmptyMessage(activeCommunity ? translate("Say hello to the group!") : translate("Say hello to your classmate!"), false, true);
            while (callPointer < callEntries.length) {
              appendCallLogRow(callEntries[callPointer]);
              callPointer += 1;
            }
            return;
          }
          var priorSenderId = null;
          var _iterator35 = _createForOfIteratorHelper(messages),
            _step35;
          try {
            var _loop8 = function _loop8() {
              var message = _step35.value;
              while (callPointer < callEntries.length && Number(callEntries[callPointer].at) < Date.parse(message.created_at)) {
                appendCallLogRow(callEntries[callPointer]);
                callPointer += 1;
              }
              var row = document.createElement("article");
              var sent = message.sender_id === currentUser.id;
              row.className = `message ${sent ? "sent" : "received"}`;
              row.dataset.messageId = message.id;
              /* In a group the name over the bubble is the only thing that tells you
                 who said it, and repeating it on every message of the same run would
                 bury the conversation. */
              var showSender = !!activeCommunity && !sent && !message.deleted_for_everyone && message.sender_id !== priorSenderId;
              var isVoice = !message.deleted_for_everyone && isVoiceUrl(message.media_url);
              var bubble = document.createElement("div");
              bubble.className = "bubble";
              if (messageMarks.isStarred(message.id)) bubble.classList.add("starred-message");
              if (message.deleted_for_everyone) {
                var gone = document.createElement("div");
                gone.className = "message-deleted";
                gone.textContent = translate("This message was deleted.");
                bubble.appendChild(gone);
              } else {
                if (message.reply_preview) bubble.appendChild(buildReplyQuote(message.reply_preview, sent));
                var shownContent = isViewOnceMessage(message) ? viewOnceCaption(message) : message.content;
                var media = isViewOnceMessage(message) && (message.media_url || message.pending || message.failed) ? buildViewOnceBubble(message) : createMediaElement(message.media_url);
                if (shownContent) {
                  var content = document.createElement("div");
                  content.textContent = shownContent;
                  if (!media && !message.reply_preview && isStickerOnlyMessage(shownContent)) {
                    bubble.classList.add("sticker-message");
                    content.classList.add("sticker-content");
                  }
                  bubble.appendChild(content);
                }
                if (media) {
                  if (media.classList.contains("message-media")) {
                    // Instagram's habit, borrowed: double-tap a picture to bless it.
                    media.addEventListener("dblclick", () => likeReaction(message));
                  }
                  bubble.appendChild(media);
                }
              }
              var time = document.createElement("time");
              time.className = "message-time";
              if (message.failed) {
                time.classList.add("failed");
                time.textContent = translate("Not delivered");
              } else if (message.pending) {
                time.textContent = translate("Sending…");
              } else {
                time.dateTime = message.created_at;
                time.textContent = formatTime(message.created_at);
                if (message.edited_at) {
                  var edited = document.createElement("span");
                  edited.className = "message-edited";
                  edited.textContent = `· ${translate("edited")}`;
                  time.appendChild(edited);
                }
                if (sent) {
                  var ticks = document.createElement("span");
                  ticks.className = message.is_read ? "message-ticks read" : "message-ticks";
                  ticks.textContent = message.is_read ? "✓✓" : "✓";
                  ticks.setAttribute("aria-label", message.is_read ? translate("Read") : translate("Sent"));
                  time.appendChild(ticks);
                }
              }
              bubble.appendChild(time);
              /* Only offer the tap when this device still holds the draft to resend;
                 a stale marked bubble from the cache would otherwise do nothing. */
              if (message.failed && failedSends.has(message.id)) {
                bubble.classList.add("failed-message");
                bubble.title = translate("Tap to send again");
                bubble.addEventListener("click", () => void retryFailedSend(message.id));
              }
              var stack = document.createElement("div");
              stack.className = "message-stack";
              if (showSender) {
                var senderLine = document.createElement("div");
                senderLine.className = "message-sender";
                senderLine.textContent = senderLabel(message);
                senderLine.addEventListener("click", () => {
                  var sender = allStudents.find(student => student.id === message.sender_id);
                  if (sender) openMemberProfile(sender);
                });
                stack.appendChild(senderLine);
              }
              stack.appendChild(bubble);
              var reactionRow = buildReactionRow(message.id);
              if (reactionRow) stack.appendChild(reactionRow);
              var pollCard = message.deleted_for_everyone ? null : buildPollCard(message);
              if (pollCard) stack.appendChild(pollCard);
              row.appendChild(stack);
              if (!sent) {
                var showAvatar = isVoice || activeCommunity;
                if (showAvatar) {
                  var messageAvatar = document.createElement("span");
                  messageAvatar.className = isVoice ? "avatar voice-avatar" : "avatar message-avatar";
                  setAvatarContent(messageAvatar, {
                    avatar_url: activeCommunity ? message.senderAvatar : activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.avatar_url
                  });
                  row.appendChild(messageAvatar);
                }
              }
              if (!message.pending && !message.deleted_for_everyone && activeStudent && chatActionsAvailable) {
                var actions = document.createElement("button");
                actions.type = "button";
                actions.className = "message-actions-button";
                actions.setAttribute("aria-label", translate("Message options"));
                actions.textContent = "⋯";
                actions.addEventListener("click", () => openMessageMenu(message, bubble));
                row.appendChild(actions);
              }
              elements.chatMessages.appendChild(row);
              priorSenderId = message.sender_id;
            };
            for (_iterator35.s(); !(_step35 = _iterator35.n()).done;) {
              _loop8();
            }
          } catch (err) {
            _iterator35.e(err);
          } finally {
            _iterator35.f();
          }
          while (callPointer < callEntries.length) {
            appendCallLogRow(callEntries[callPointer]);
            callPointer += 1;
          }
          void messageMarks.load(displayedMessages.map(message => message.id));
          if (forceScrollToBottom || wasAtBottom) {
            elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
          }
        }
        function mergeCurrentMessages(recentMessages) {
          var messagesById = new Map(displayedMessages.map(message => [message.id, message]));
          var _iterator36 = _createForOfIteratorHelper(recentMessages),
            _step36;
          try {
            for (_iterator36.s(); !(_step36 = _iterator36.n()).done;) {
              var message = _step36.value;
              messagesById.set(message.id, message);
            }
          } catch (err) {
            _iterator36.e(err);
          } finally {
            _iterator36.f();
          }
          return [...messagesById.values()].sort((left, right) => left.created_at.localeCompare(right.created_at) || left.id.localeCompare(right.id));
        }
        function patchDisplayedMessage(id, patch) {
          var next = displayedMessages.map(message => message.id === id ? _objectSpread(_objectSpread({}, message), patch) : message);
          if (activeStudent) {
            var _conversation$latest3;
            var conversation = latestByStudent.get(activeStudent.id);
            if ((conversation === null || conversation === void 0 || (_conversation$latest3 = conversation.latest) === null || _conversation$latest3 === void 0 ? void 0 : _conversation$latest3.id) === id) {
              latestByStudent.set(activeStudent.id, _objectSpread(_objectSpread({}, conversation), {}, {
                latest: _objectSpread(_objectSpread({}, conversation.latest), patch)
              }));
            }
            cacheConversationMessages(currentUser.id, activeStudent.id, visibleForMe(next, activeStudent.id));
          }
          renderMessages(next);
          renderStudents();
        }
        function openMessageActions(message, isSent) {
          actionMessage = message;
          var ageMs = Date.now() - new Date(message.created_at).getTime();
          var canEdit = isSent && !!message.content && !message.media_url && ageMs < MESSAGE_EDIT_WINDOW_MS;
          var canRecall = isSent && ageMs < MESSAGE_RECALL_WINDOW_MS;
          editMessageButton.hidden = !canEdit;
          deleteMessageAllButton.hidden = !canRecall;
          messageActionHint.textContent = isSent && !canEdit && !canRecall ? translate("The time to edit or recall this message has passed.") : "";
          messageActionDialog.showModal();
        }
        function applyMessageAction(_x63, _x64) {
          return _applyMessageAction.apply(this, arguments);
        }
        function _applyMessageAction() {
          _applyMessageAction = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee109(message, patch) {
            var rowId, queuedRow, queued, _yield$supabase$from$22, error, _t82;
            return _regenerator().w(function (_context111) {
              while (1) switch (_context111.p = _context111.n) {
                case 0:
                  if (!String(message.id || "").startsWith("pending-")) {
                    _context111.n = 5;
                    break;
                  }
                  rowId = message.id.slice("pending-".length);
                  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(rowId)) {
                    _context111.n = 1;
                    break;
                  }
                  showNotice("This queued message has an invalid local ID. Remove it and send it again.", true);
                  return _context111.a(2, false);
                case 1:
                  _context111.p = 1;
                  _context111.n = 2;
                  return updatePendingContent(rowId, patch.content);
                case 2:
                  queuedRow = _context111.v;
                  if (queuedRow) {
                    _context111.n = 3;
                    break;
                  }
                  throw new Error("The queued message is no longer on this device.");
                case 3:
                  queued = failedSends.get(message.id);
                  if (queued) queued.content = patch.content;
                  patchDisplayedMessage(message.id, {
                    content: patch.content
                  });
                  return _context111.a(2, true);
                case 4:
                  _context111.p = 4;
                  _t82 = _context111.v;
                  console.error("Could not update queued message:", _t82);
                  showNotice("Could not save the queued edit on this device. Try again.", true);
                  return _context111.a(2, false);
                case 5:
                  _context111.n = 6;
                  return supabase.from("messages").update(patch).eq("id", message.id);
                case 6:
                  _yield$supabase$from$22 = _context111.v;
                  error = _yield$supabase$from$22.error;
                  if (!error) {
                    _context111.n = 7;
                    break;
                  }
                  console.error("Could not update message:", error);
                  showNotice(`Could not update the message: ${error.message}`, true);
                  return _context111.a(2, false);
                case 7:
                  patchDisplayedMessage(message.id, patch);
                  return _context111.a(2, true);
              }
            }, _callee109, null, [[1, 4]]);
          }));
          return _applyMessageAction.apply(this, arguments);
        }
        editMessageButton.addEventListener("click", () => {
          var message = actionMessage;
          messageActionDialog.close();
          if (!message) return;
          openInlineEdit(message);
        });
        renameContactButton.addEventListener("click", () => {
          if (!activeStudent) return;
          contactNameInput.value = contactNames.get(activeStudent.id) || "";
          contactNameInput.placeholder = studentName(activeStudent);
          contactNameDialog.showModal();
          contactNameInput.focus();
          contactNameInput.select();
        });
        function refreshNameViews(peer) {
          renderStudents();
          if ((activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) === peer.id && !activeCommunity) {
            elements.chatName.textContent = studentName(activeStudent);
            appendRoleBadge(elements.chatName, activeStudent);
          }
        }
        saveContactNameButton.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31() {
          var peer, name, _yield$supabase$from$6, error;
          return _regenerator().w(function (_context31) {
            while (1) switch (_context31.n) {
              case 0:
                peer = activeStudent;
                if (peer) {
                  _context31.n = 1;
                  break;
                }
                return _context31.a(2);
              case 1:
                name = contactNameInput.value.trim();
                if (name) {
                  _context31.n = 2;
                  break;
                }
                return _context31.a(2);
              case 2:
                contactNameDialog.close();
                _context31.n = 3;
                return supabase.from("contact_names").upsert({
                  author_id: currentUser.id,
                  peer_id: peer.id,
                  name,
                  updated_at: new Date().toISOString()
                }, {
                  onConflict: "author_id,peer_id"
                });
              case 3:
                _yield$supabase$from$6 = _context31.v;
                error = _yield$supabase$from$6.error;
                if (!error) {
                  _context31.n = 4;
                  break;
                }
                showNotice(isMissingMigrationObject(error) ? translate("Saved contact names need one database update. Use Finish setup to do it in two taps.") : `Could not save the name: ${error.message}`, true);
                if (isMissingMigrationObject(error)) {
                  showSetupCard({
                    target: "#conversation-list",
                    position: "before",
                    reason: translate("Saved contact names need one database update.")
                  });
                }
                return _context31.a(2);
              case 4:
                contactNames.set(peer.id, name);
                refreshNameViews(peer);
                showNotice(`Saved “${name}”. Only you see this name.`);
              case 5:
                return _context31.a(2);
            }
          }, _callee31);
        })));
        clearContactNameButton.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32() {
          var peer, _yield$supabase$from$7, error;
          return _regenerator().w(function (_context32) {
            while (1) switch (_context32.n) {
              case 0:
                peer = activeStudent;
                if (peer) {
                  _context32.n = 1;
                  break;
                }
                return _context32.a(2);
              case 1:
                contactNameDialog.close();
                _context32.n = 2;
                return supabase.from("contact_names").delete().eq("author_id", currentUser.id).eq("peer_id", peer.id);
              case 2:
                _yield$supabase$from$7 = _context32.v;
                error = _yield$supabase$from$7.error;
                if (!(error && !isMissingMigrationObject(error))) {
                  _context32.n = 3;
                  break;
                }
                showNotice(`Could not remove the name: ${error.message}`, true);
                return _context32.a(2);
              case 3:
                contactNames.delete(peer.id);
                refreshNameViews(peer);
              case 4:
                return _context32.a(2);
            }
          }, _callee32);
        })));
        cancelContactNameButton.addEventListener("click", () => contactNameDialog.close());
        deleteMessageMeButton.addEventListener("click", () => {
          var message = actionMessage;
          messageActionDialog.close();
          if (!message || (message.deleted_by || []).includes(currentUser.id)) return;
          void applyMessageAction(message, {
            deleted_by: [...(message.deleted_by || []), currentUser.id]
          });
        });
        deleteMessageAllButton.addEventListener("click", () => {
          var message = actionMessage;
          messageActionDialog.close();
          if (!message || message.deleted_for_everyone) return;
          void _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33() {
            var confirmed;
            return _regenerator().w(function (_context33) {
              while (1) switch (_context33.n) {
                case 0:
                  _context33.n = 1;
                  return askChatConfirm({
                    title: "Delete this message for everyone?",
                    body: "It disappears from both phones.",
                    confirmLabel: "Delete for everyone",
                    danger: true
                  });
                case 1:
                  confirmed = _context33.v;
                  if (confirmed) {
                    _context33.n = 2;
                    break;
                  }
                  return _context33.a(2);
                case 2:
                  _context33.n = 3;
                  return applyMessageAction(message, {
                    deleted_for_everyone: true,
                    content: null,
                    media_url: null
                  });
                case 3:
                  return _context33.a(2);
              }
            }, _callee33);
          }))();
        });
        closeMessageActionButton === null || closeMessageActionButton === void 0 || closeMessageActionButton.addEventListener("click", () => messageActionDialog.close());

        /* ------------------------------------------------------------------
         * Long-press menu, quick reactions, reply, forward, star, info and the
         * inline edit bar. Reactions and stars sync to the other person once
         * database/RUN_ALL.sql has been pasted; before that they stay
         * on this device so the menu never depends on a migration.
         * ------------------------------------------------------------------ */

        var QUICK_REACTIONS = ["👍", "❤️", "😂", "😮", "🙏", "🥰"];
        var MORE_REACTIONS = ["👎", "🔥", "🎉", "😍", "😢", "😡", "🤔", "🤗", "👏", "💪", "✅", "❌", "💯", "🙌"];
        var menuLayer = document.getElementById("messageMenuLayer");
        var quickRow = document.getElementById("quickReactions");
        var quickExtra = document.getElementById("quickExtra");
        var menuList = document.getElementById("messageContextMenu");
        var chatCompose = document.querySelector(".chat-compose");
        var replyStrip = document.getElementById("reply-strip");
        var replyStripName = document.getElementById("reply-strip-name");
        var replyStripText = document.getElementById("reply-strip-text");
        var editBar = document.getElementById("edit-bar");
        var editBarInput = document.getElementById("edit-bar-input");
        var forwardDialog = document.getElementById("forward-dialog");
        var forwardSearch = document.getElementById("forward-search");
        var forwardBody = document.getElementById("forward-body");
        var forwardChips = document.getElementById("forward-chips");
        var forwardResult = document.getElementById("forward-result");
        var forwardSendButton = document.getElementById("forward-send");
        var infoDialog = document.getElementById("message-info-dialog");
        var infoList = document.getElementById("message-info-list");
        var contextButtons = {
          reply: document.getElementById("ctx-reply"),
          forward: document.getElementById("ctx-forward"),
          copy: document.getElementById("ctx-copy"),
          edit: document.getElementById("ctx-edit"),
          note: document.getElementById("ctx-note"),
          info: document.getElementById("ctx-info"),
          star: document.getElementById("ctx-star"),
          save: document.getElementById("ctx-save"),
          delete: document.getElementById("ctx-delete"),
          more: document.getElementById("ctx-more")
        };
        var forwardSource = null;
        var messageMarks = createMessageMarks({
          getSupabase: () => supabase,
          getUserId: () => currentUser === null || currentUser === void 0 ? void 0 : currentUser.id,
          onWarning: error => console.warn("Message marks stayed on this device:", (error === null || error === void 0 ? void 0 : error.message) || error)
        });
        messageMarks.onUpdated(() => {
          if (activeStudent || activeCommunity) renderMessages(displayedMessages);
        });
        function senderLabel(message) {
          if (message.sender_id === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id)) return translate("You");
          var student = allStudents.find(item => item.id === message.sender_id);
          if (student) return studentName(student);
          return message.sender_name || memberDisplayName(message) || translate("Student");
        }
        function messageSnippet(message) {
          if (isViewOnceMessage(message)) {
            var mediaRef = String(message.view_once_mime_type || message.media_url || "").replace(/^(?:view-once-media|private-media):/, "");
            return mediaRef.startsWith("video/") || isVideoUrl(mediaRef) ? translate("Video") : translate("Photo");
          }
          if (message.content) return message.content;
          if (isVoiceUrl(message.media_url)) return translate("Voice message");
          if (message.media_url) return translate("Attachment");
          return translate("Message");
        }
        function messageNotificationPreview(content, file, mediaUrl) {
          if (!String(content || "").startsWith(VIEW_ONCE_MARK)) {
            return content || translate("New message");
          }
          var mediaRef = String((file === null || file === void 0 ? void 0 : file.type) || mediaUrl || "").replace(/^(?:view-once-media|private-media):/, "");
          return mediaRef.startsWith("video/") || isVideoUrl(mediaRef) ? translate("Video") : translate("Photo");
        }
        function replyPreviewFrom(reply) {
          if (!reply) return null;
          return {
            message_id: reply.id || null,
            author: reply.name || "",
            text: String(reply.text || "").slice(0, 300),
            forwarded: Boolean(reply.forwarded)
          };
        }
        function buildReplyQuote(preview, sent) {
          var quote = document.createElement("div");
          quote.className = "reply-quote";
          var name = document.createElement("strong");
          if (preview.story_id) {
            /* A status is not a message, so the line above the reply names it as
               one - and whose status it was depends on who is reading it. */
            name.textContent = translate(sent ? "Status" : "Your status");
          } else {
            name.textContent = preview.forwarded ? translate("Forwarded") : preview.author || translate("Message");
          }
          var text = document.createElement("em");
          text.textContent = preview.text || "";
          quote.append(name, text);
          if (!preview.text) text.remove();
          if (preview.story_id) decorateStatusQuote(quote, preview);
          return quote;
        }

        /* A reply to a status names the status it answers, and the quote is the link:
           tap it and that status opens again full screen. On this page the viewer lives
           on the app root, so the link simply travels there. */
        function decorateStatusQuote(quote, preview) {
          quote.classList.add("reply-quote--status");
          quote.title = translate("Open status");
          var hint = document.createElement("span");
          hint.className = "reply-quote-link";
          hint.textContent = translate("Open status");
          quote.appendChild(hint);
          quote.addEventListener("click", () => {
            var hash = `#story-${preview.story_id}`;
            if (document.getElementById("storyViewer")) {
              window.location.hash = hash;
              return;
            }
            window.location.href = `/${hash}`;
          });
        }
        function setPendingReply(message) {
          pendingReply = {
            id: message.id,
            name: senderLabel(message),
            text: messageSnippet(message)
          };
          replyStripName.textContent = pendingReply.name;
          replyStripText.textContent = pendingReply.text;
          replyStrip.hidden = false;
        }
        function clearPendingReply() {
          pendingReply = null;
          replyStrip.hidden = true;
          replyStripName.textContent = "";
          replyStripText.textContent = "";
        }
        function clampLeft(preferred, width) {
          var margin = 10;
          var max = window.innerWidth - width - margin;
          return Math.max(margin, Math.min(preferred, max));
        }
        function closeMessageMenu() {
          menuLayer.hidden = true;
          quickExtra.hidden = true;
          contextMessage = null;
        }
        function buildQuickReactionBar(message) {
          var mine = messageMarks.myReaction(message.id);
          var buttons = QUICK_REACTIONS.map(emoji => {
            var button = document.createElement("button");
            button.type = "button";
            button.textContent = emoji;
            button.classList.toggle("picked", mine === emoji);
            button.setAttribute("aria-label", `${translate("React with")} ${emoji}`);
            button.addEventListener("click", () => {
              void messageMarks.toggleReaction(message.id, emoji);
              closeMessageMenu();
            });
            return button;
          });
          var more = document.createElement("button");
          more.type = "button";
          more.className = "quick-more";
          more.textContent = "+";
          more.setAttribute("aria-label", translate("More reactions"));
          more.addEventListener("click", event => {
            event.stopPropagation();
            quickExtra.hidden = !quickExtra.hidden;
            if (quickExtra.hidden) return;
            var layerBox = menuLayer.getBoundingClientRect();
            var rowBox = quickRow.getBoundingClientRect();
            quickExtra.style.left = `${clampLeft(rowBox.left - layerBox.left, quickExtra.offsetWidth || 280)}px`;
            quickExtra.style.top = `${rowBox.bottom - layerBox.top + 6}px`;
          });
          quickExtra.replaceChildren(...MORE_REACTIONS.map(emoji => {
            var button = document.createElement("button");
            button.type = "button";
            button.textContent = emoji;
            button.addEventListener("click", () => {
              void messageMarks.toggleReaction(message.id, emoji);
              closeMessageMenu();
            });
            return button;
          }));
          quickRow.replaceChildren(...buttons, more);
        }
        function openMessageMenu(message, bubble) {
          if (!currentUser || message.pending || message.deleted_for_everyone) return;
          contextMessage = message;
          var sent = message.sender_id === currentUser.id;
          buildQuickReactionBar(message);
          var text = (message.content || "").trim();
          var isViewOnce = isViewOnceMessage(message);
          var ageMs = Date.now() - new Date(message.created_at).getTime();
          contextButtons.copy.hidden = !text;
          contextButtons.note.hidden = !text || isViewOnce;
          contextButtons.forward.hidden = isViewOnce;
          var downloadableMedia = !!message.media_url && !isViewOnce && !isVoiceUrl(message.media_url) && (isImageUrl(message.media_url) || isVideoUrl(message.media_url));
          contextButtons.save.hidden = !downloadableMedia;
          contextButtons.edit.hidden = !(sent && text && !message.media_url && ageMs < MESSAGE_EDIT_WINDOW_MS);
          var starLabel = contextButtons.star.querySelector("span:last-child");
          starLabel.textContent = translate(messageMarks.isStarred(message.id) ? "Remove from starred" : "Star");
          menuLayer.hidden = false;
          quickExtra.hidden = true;
          var layerBox = menuLayer.getBoundingClientRect();
          var bubbleBox = bubble.getBoundingClientRect();
          var quickWidth = quickRow.offsetWidth || 300;
          var quickHeight = quickRow.offsetHeight || 50;
          var quickTop = bubbleBox.top - layerBox.top - quickHeight - 10;
          if (quickTop < 4) quickTop = bubbleBox.bottom - layerBox.top + 10;
          quickRow.style.top = `${quickTop}px`;
          quickRow.style.left = `${clampLeft((sent ? bubbleBox.right - quickWidth : bubbleBox.left) - layerBox.left, quickWidth)}px`;
          var menuWidth = menuList.offsetWidth || 236;
          var menuHeight = menuList.offsetHeight || 300;
          var menuTop = quickTop + quickHeight + 8;
          if (menuTop + menuHeight > layerBox.height - 8) {
            menuTop = Math.max(8, layerBox.height - menuHeight - 8);
          }
          menuList.style.top = `${menuTop}px`;
          menuList.style.left = `${clampLeft((sent ? bubbleBox.right - menuWidth : bubbleBox.left) - layerBox.left, menuWidth)}px`;
        }
        function messageFromTarget(target) {
          var _target$closest;
          var row = (_target$closest = target.closest) === null || _target$closest === void 0 ? void 0 : _target$closest.call(target, ".message[data-message-id]");
          if (!row) return null;
          var message = displayedMessages.find(item => item.id === row.dataset.messageId);
          if (!message || message.pending || message.deleted_for_everyone) return null;
          return {
            message,
            bubble: row.querySelector(".bubble") || row
          };
        }
        var pressTimer = null;
        var activeMessageSwipe = null;
        function cancelMessagePress() {
          if (pressTimer) window.clearTimeout(pressTimer);
          pressTimer = null;
        }
        elements.chatMessages.addEventListener("pointerdown", event => {
          var _event$target$closest, _event$target;
          if (event.pointerType === "mouse" && event.button !== 0) return;
          if (!((_event$target$closest = (_event$target = event.target).closest) !== null && _event$target$closest !== void 0 && _event$target$closest.call(_event$target, ".bubble"))) return;
          var found = messageFromTarget(event.target);
          if (!found) return;
          cancelMessagePress();
          activeMessageSwipe = _objectSpread(_objectSpread({}, found), {}, {
            row: found.bubble.closest(".message"),
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            direction: found.message.sender_id === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id) ? -1 : 1,
            offset: 0
          });
          pressTimer = window.setTimeout(() => {
            var _navigator$vibrate, _navigator;
            pressTimer = null;
            activeMessageSwipe = null;
            (_navigator$vibrate = (_navigator = navigator).vibrate) === null || _navigator$vibrate === void 0 || _navigator$vibrate.call(_navigator, 12);
            openMessageMenu(found.message, found.bubble);
          }, 360);
        });
        elements.chatMessages.addEventListener("pointermove", event => {
          var _swipe$row2;
          var swipe = activeMessageSwipe;
          if (!swipe || swipe.pointerId !== event.pointerId) return;
          var deltaX = event.clientX - swipe.startX;
          var deltaY = event.clientY - swipe.startY;
          var directedX = deltaX * swipe.direction;
          if (Math.abs(deltaX) > 12 || Math.abs(deltaY) > 12) {
            cancelMessagePress();
          }
          // Let the chat scroll vertically, but take over a clear horizontal pull.
          if (Math.abs(deltaY) > 20 && Math.abs(deltaY) > Math.abs(deltaX) * 1.2) {
            var _swipe$row;
            (_swipe$row = swipe.row) === null || _swipe$row === void 0 || _swipe$row.classList.remove("swiping-reply");
            if (swipe.row) {
              swipe.row.style.removeProperty("--message-swipe-x");
              swipe.row.style.removeProperty("--message-swipe-progress");
            }
            activeMessageSwipe = null;
            return;
          }
          if (directedX < 4) return;
          swipe.offset = Math.min(directedX, 76);
          (_swipe$row2 = swipe.row) === null || _swipe$row2 === void 0 || _swipe$row2.classList.add("swiping-reply");
          if (swipe.row) {
            swipe.row.style.setProperty("--message-swipe-x", `${swipe.offset * swipe.direction}px`);
            swipe.row.style.setProperty("--message-swipe-progress", String(Math.min(1, swipe.offset / 58)));
          }
          if (swipe.offset > 10) event.preventDefault();
        });
        function finishMessageSwipe(event, cancelled = false) {
          var swipe = activeMessageSwipe;
          if (swipe && swipe.pointerId === event.pointerId) {
            var _swipe$row3;
            var reply = !cancelled && swipe.offset >= 58;
            (_swipe$row3 = swipe.row) === null || _swipe$row3 === void 0 || _swipe$row3.classList.remove("swiping-reply");
            if (swipe.row) {
              swipe.row.style.removeProperty("--message-swipe-x");
              swipe.row.style.removeProperty("--message-swipe-progress");
            }
            activeMessageSwipe = null;
            if (reply) {
              var _navigator$vibrate2, _navigator2;
              cancelMessagePress();
              setPendingReply(swipe.message);
              (_navigator$vibrate2 = (_navigator2 = navigator).vibrate) === null || _navigator$vibrate2 === void 0 || _navigator$vibrate2.call(_navigator2, 10);
              elements.messageInput.focus();
            }
          }
          cancelMessagePress();
        }
        elements.chatMessages.addEventListener("pointerup", event => finishMessageSwipe(event));
        elements.chatMessages.addEventListener("pointercancel", event => finishMessageSwipe(event, true));
        elements.chatMessages.addEventListener("pointerleave", event => finishMessageSwipe(event, true));
        elements.chatMessages.addEventListener("contextmenu", event => {
          var found = messageFromTarget(event.target);
          if (!found) return;
          event.preventDefault();
          cancelMessagePress();
          openMessageMenu(found.message, found.bubble);
        });
        menuLayer.addEventListener("click", event => {
          if (event.target === menuLayer) closeMessageMenu();
        });
        document.addEventListener("keydown", event => {
          if (event.key === "Escape" && !menuLayer.hidden) closeMessageMenu();
        });

        /* ---- Long-press on a chat row ------------------------------------------
           The nine actions WhatsApp puts under a held finger. Archive, mute, lock,
           list, clear and delete go through chat-organize — on the account once the
           SQL is pasted, on this phone until then. Read, favourite and block reuse
           what the chat list already knew how to do. */

        var chatOrganize = createChatOrganize({
          getSupabase: () => supabase,
          getUserId: () => currentUser === null || currentUser === void 0 ? void 0 : currentUser.id,
          onWarning: error => console.warn("Chat settings stayed on this device:", (error === null || error === void 0 ? void 0 : error.message) || error)
        });
        var chatLock = createChatLock({
          getUserId: () => currentUser === null || currentUser === void 0 ? void 0 : currentUser.id
        });
        var chatMenuLayer = document.getElementById("chatMenuLayer");
        var chatMenuList = document.getElementById("chatContextMenu");
        var chatListPanel = document.getElementById("chatListPanel");
        var chatListNames = document.getElementById("chatListNames");
        var chatListForm = document.getElementById("chatListForm");
        var chatListInput = document.getElementById("chatListInput");
        var chatConfirmDialog = document.getElementById("chat-confirm-dialog");
        var chatConfirmTitle = document.getElementById("chat-confirm-title");
        var chatConfirmBody = document.getElementById("chat-confirm-body");
        var chatConfirmOk = document.getElementById("chat-confirm-ok");
        var chatConfirmCancel = document.getElementById("chat-confirm-cancel");
        var archivedCountBadge = document.getElementById("archived-count");
        var chatMenuButtons = {
          read: document.getElementById("chat-ctx-read"),
          archive: document.getElementById("chat-ctx-archive"),
          mute: document.getElementById("chat-ctx-mute"),
          lock: document.getElementById("chat-ctx-lock"),
          favorite: document.getElementById("chat-ctx-favorite"),
          list: document.getElementById("chat-ctx-list"),
          block: document.getElementById("chat-ctx-block"),
          clear: document.getElementById("chat-ctx-clear"),
          delete: document.getElementById("chat-ctx-delete")
        };
        var contextPeer = null;
        var chatMenuOpenedAt = 0;
        var chatSwipeHandledAt = 0;
        chatOrganize.onUpdated(() => renderStudents());
        function chatPeerOf(student) {
          return {
            kind: "student",
            id: student.id,
            name: studentName(student),
            student
          };
        }
        function chatPeerOfGroup(group) {
          return {
            kind: "group",
            id: group.id,
            name: group.name,
            group
          };
        }

        /* A chat someone deleted from the list comes back the moment a newer message
           lands, which is the only behaviour that makes a delete safe to offer. */
        function chatRowIsHidden(peerId, lastActivityAt) {
          var hiddenAt = chatOrganize.flagsFor(peerId).hiddenAt;
          if (!hiddenAt) return false;
          var latest = Date.parse(lastActivityAt || "");
          var until = Date.parse(hiddenAt);
          return !Number.isFinite(latest) || latest <= until;
        }
        function chatPeerUnread(peer) {
          var _groupById, _latestByStudent$get5;
          if (peer.kind === "group") return Number(((_groupById = groupById(peer.id)) === null || _groupById === void 0 ? void 0 : _groupById.unread_count) || 0);
          return ((_latestByStudent$get5 = latestByStudent.get(peer.id)) === null || _latestByStudent$get5 === void 0 ? void 0 : _latestByStudent$get5.unread) || 0;
        }
        function setChatMenuLabel(button, text) {
          button.querySelector("span:last-child").textContent = translate(text);
        }
        function closeChatMenu() {
          chatMenuLayer.hidden = true;
          chatListPanel.hidden = true;
          contextPeer = null;
        }
        function openChatMenu(peer, anchor) {
          if (!currentUser) return;
          contextPeer = peer;
          chatMenuOpenedAt = Date.now();
          var flags = chatOrganize.flagsFor(peer.id);
          var unread = chatPeerUnread(peer);
          setChatMenuLabel(chatMenuButtons.read, unread ? "Mark as read" : "Mark as unread");
          chatMenuButtons.read.hidden = peer.kind === "group" && !unread;
          setChatMenuLabel(chatMenuButtons.archive, flags.archived ? "Unarchive" : "Archive");
          setChatMenuLabel(chatMenuButtons.mute, flags.muted ? "Unmute notifications" : "Mute notifications");
          setChatMenuLabel(chatMenuButtons.lock, flags.locked ? "Unlock chat" : "Lock chat");
          chatMenuButtons.favorite.hidden = peer.kind !== "student";
          setChatMenuLabel(chatMenuButtons.favorite, favoriteStudentIds.has(peer.id) ? "Remove from favorites" : "Add to favorites");
          chatMenuButtons.list.querySelector("span:last-child").textContent = flags.list ? `${translate("List")}: ${flags.list}` : translate("Add to list");
          chatMenuButtons.block.hidden = peer.kind !== "student";
          setChatMenuLabel(chatMenuButtons.block, blockedStudentIds.has(peer.id) ? "Unblock" : `${translate("Block")} ${peer.name}`);
          chatMenuList.hidden = false;
          chatListPanel.hidden = true;
          chatMenuLayer.hidden = false;
          var layerBox = chatMenuLayer.getBoundingClientRect();
          var anchorBox = anchor.getBoundingClientRect();
          var menuWidth = chatMenuList.offsetWidth || 236;
          var menuHeight = chatMenuList.offsetHeight || 380;
          var top = anchorBox.top - layerBox.top + 6;
          if (top + menuHeight > layerBox.height - 8) top = Math.max(8, layerBox.height - menuHeight - 8);
          var left = clampLeft(anchorBox.left - layerBox.left, menuWidth);
          chatMenuList.style.top = `${top}px`;
          chatMenuList.style.left = `${left}px`;
          chatListPanel.style.top = `${top}px`;
          chatListPanel.style.left = `${left}px`;
        }
        function showChatListPanel(peer) {
          var current = chatOrganize.flagsFor(peer.id).list;
          var names = [...new Set([...chatOrganize.listNames(), current].filter(Boolean))];
          chatListNames.replaceChildren();
          if (!names.length) {
            var empty = document.createElement("p");
            empty.className = "chat-list-empty";
            empty.textContent = translate("No lists yet. Create one below.");
            chatListNames.appendChild(empty);
          }
          var _loop9 = function _loop9() {
            var name = _names[_i8];
            var button = document.createElement("button");
            button.type = "button";
            button.setAttribute("role", "menuitem");
            button.textContent = `${current === name ? "✓ " : "＋ "}${name}`;
            button.addEventListener("click", () => {
              void chatOrganize.setFlag(peer.id, "list", current === name ? "" : name);
              closeChatMenu();
            });
            chatListNames.appendChild(button);
          };
          for (var _i8 = 0, _names = names; _i8 < _names.length; _i8++) {
            _loop9();
          }
          chatListPanel.hidden = false;
          chatListInput.value = "";
        }
        function askChatConfirm({
          title,
          body,
          confirmLabel,
          danger = false
        }) {
          chatConfirmTitle.textContent = translate(title);
          chatConfirmBody.textContent = translate(body);
          chatConfirmOk.textContent = translate(confirmLabel);
          chatConfirmOk.classList.toggle("message-action-danger", danger);
          chatConfirmOk.onclick = () => {
            chatConfirmDialog.dataset.answer = "yes";
            chatConfirmDialog.close();
          };
          chatConfirmCancel.onclick = () => chatConfirmDialog.close();
          chatConfirmDialog.dataset.answer = "no";
          chatConfirmDialog.showModal();
          return new Promise(resolve => {
            chatConfirmDialog.addEventListener("close", () => resolve(chatConfirmDialog.dataset.answer === "yes"), {
              once: true
            });
          });
        }
        function markPeerRead(_x65) {
          return _markPeerRead.apply(this, arguments);
        }
        function _markPeerRead() {
          _markPeerRead = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee110(peer) {
            var group, _yield$supabase$from$23, error, current, _t83;
            return _regenerator().w(function (_context112) {
              while (1) switch (_context112.p = _context112.n) {
                case 0:
                  _context112.p = 0;
                  if (!(peer.kind === "group")) {
                    _context112.n = 2;
                    break;
                  }
                  _context112.n = 1;
                  return markGroupRead(supabase, peer.id);
                case 1:
                  group = groupById(peer.id);
                  if (group) group.unread_count = 0;
                  _context112.n = 5;
                  break;
                case 2:
                  _context112.n = 3;
                  return supabase.from("messages").update({
                    is_read: true
                  }).eq("receiver_id", currentUser.id).eq("sender_id", peer.id).eq("is_read", false);
                case 3:
                  _yield$supabase$from$23 = _context112.v;
                  error = _yield$supabase$from$23.error;
                  if (!error) {
                    _context112.n = 4;
                    break;
                  }
                  throw error;
                case 4:
                  current = latestByStudent.get(peer.id);
                  if (current) latestByStudent.set(peer.id, _objectSpread(_objectSpread({}, current), {}, {
                    unread: 0
                  }));
                case 5:
                  renderStudents();
                  _context112.n = 7;
                  break;
                case 6:
                  _context112.p = 6;
                  _t83 = _context112.v;
                  console.error("Could not mark the chat as read:", _t83);
                  showNotice(`Could not mark as read: ${_t83.message}`, true);
                case 7:
                  return _context112.a(2);
              }
            }, _callee110, null, [[0, 6]]);
          }));
          return _markPeerRead.apply(this, arguments);
        }
        function markPeerUnread(_x66) {
          return _markPeerUnread.apply(this, arguments);
        }
        function _markPeerUnread() {
          _markPeerUnread = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee111(peer) {
            var _yield$supabase$from$24, error, current, _t84;
            return _regenerator().w(function (_context113) {
              while (1) switch (_context113.p = _context113.n) {
                case 0:
                  _context113.p = 0;
                  _context113.n = 1;
                  return supabase.from("messages").update({
                    is_read: false
                  }).eq("receiver_id", currentUser.id).eq("sender_id", peer.id).eq("is_read", true);
                case 1:
                  _yield$supabase$from$24 = _context113.v;
                  error = _yield$supabase$from$24.error;
                  if (!error) {
                    _context113.n = 2;
                    break;
                  }
                  throw error;
                case 2:
                  current = latestByStudent.get(peer.id);
                  if (current) {
                    latestByStudent.set(peer.id, {
                      latest: current.latest,
                      unread: Math.max(1, current.unread || 0)
                    });
                  }
                  renderStudents();
                  _context113.n = 4;
                  break;
                case 3:
                  _context113.p = 3;
                  _t84 = _context113.v;
                  console.error("Could not mark the chat as unread:", _t84);
                  showNotice(`Could not mark as unread: ${_t84.message}`, true);
                case 4:
                  return _context113.a(2);
              }
            }, _callee111, null, [[0, 3]]);
          }));
          return _markPeerUnread.apply(this, arguments);
        }
        function togglePeerArchive(_x67) {
          return _togglePeerArchive.apply(this, arguments);
        }
        function _togglePeerArchive() {
          _togglePeerArchive = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee112(peer) {
            var archived;
            return _regenerator().w(function (_context114) {
              while (1) switch (_context114.n) {
                case 0:
                  archived = !chatOrganize.flagsFor(peer.id).archived;
                  _context114.n = 1;
                  return chatOrganize.setFlag(peer.id, "archived", archived);
                case 1:
                  if (archived && chatMenuIsOpen(peer)) {
                    elements.messaging.classList.remove("chat-open");
                  }
                  showNotice(translate(archived ? "Chat archived." : "Chat unarchived."));
                case 2:
                  return _context114.a(2);
              }
            }, _callee112);
          }));
          return _togglePeerArchive.apply(this, arguments);
        }
        function chatMenuIsOpen(peer) {
          return (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) === peer.id || (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) === peer.id;
        }
        function togglePeerMute(_x68) {
          return _togglePeerMute.apply(this, arguments);
        }
        function _togglePeerMute() {
          _togglePeerMute = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee113(peer) {
            var muted;
            return _regenerator().w(function (_context115) {
              while (1) switch (_context115.n) {
                case 0:
                  muted = !chatOrganize.flagsFor(peer.id).muted;
                  _context115.n = 1;
                  return chatOrganize.setFlag(peer.id, "muted", muted);
                case 1:
                  if (muted) void dismissMessageAlert(peer.id);
                  showNotice(translate(muted ? "Notifications are off for this chat." : "Notifications are back on for this chat."));
                case 2:
                  return _context115.a(2);
              }
            }, _callee113);
          }));
          return _togglePeerMute.apply(this, arguments);
        }
        function togglePeerLock(_x69) {
          return _togglePeerLock.apply(this, arguments);
        }
        function _togglePeerLock() {
          _togglePeerLock = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee114(peer) {
            var locked, _t85;
            return _regenerator().w(function (_context116) {
              while (1) switch (_context116.p = _context116.n) {
                case 0:
                  locked = !chatOrganize.flagsFor(peer.id).locked;
                  _context116.p = 1;
                  if (!locked) {
                    _context116.n = 3;
                    break;
                  }
                  _context116.n = 2;
                  return chatLock.ensureSetup(peer.name);
                case 2:
                  _context116.n = 4;
                  break;
                case 3:
                  _context116.n = 4;
                  return chatLock.require(peer.id, peer.name);
                case 4:
                  _context116.n = 6;
                  break;
                case 5:
                  _context116.p = 5;
                  _t85 = _context116.v;
                  showNotice((_t85 === null || _t85 === void 0 ? void 0 : _t85.message) || translate("Verification did not complete."), true);
                  return _context116.a(2);
                case 6:
                  _context116.n = 7;
                  return chatOrganize.setFlag(peer.id, "locked", locked);
                case 7:
                  if (!locked) chatLock.release(peer.id);
                  showNotice(translate(locked ? "Chat locked." : "Chat unlocked."));
                case 8:
                  return _context116.a(2);
              }
            }, _callee114, null, [[1, 5]]);
          }));
          return _togglePeerLock.apply(this, arguments);
        }
        function clearPeerChat(_x70) {
          return _clearPeerChat.apply(this, arguments);
        }
        function _clearPeerChat() {
          _clearPeerChat = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee115(peer) {
            var confirmed;
            return _regenerator().w(function (_context117) {
              while (1) switch (_context117.n) {
                case 0:
                  _context117.n = 1;
                  return askChatConfirm({
                    title: "Clear this chat?",
                    body: "The messages disappear from your phone. The other person keeps theirs.",
                    confirmLabel: "Clear chat"
                  });
                case 1:
                  confirmed = _context117.v;
                  if (confirmed) {
                    _context117.n = 2;
                    break;
                  }
                  return _context117.a(2);
                case 2:
                  _context117.n = 3;
                  return chatOrganize.clearChat(peer.id);
                case 3:
                  if (chatMenuIsOpen(peer)) {
                    displayedMessages = [];
                    renderMessages([], true);
                    if (peer.kind === "student") cacheConversationMessages(currentUser.id, peer.id, []);
                  }
                  renderStudents();
                  showNotice(translate("Chat cleared."));
                case 4:
                  return _context117.a(2);
              }
            }, _callee115);
          }));
          return _clearPeerChat.apply(this, arguments);
        }
        function deletePeerChat(_x71) {
          return _deletePeerChat.apply(this, arguments);
        }
        function _deletePeerChat() {
          _deletePeerChat = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee116(peer) {
            var confirmed;
            return _regenerator().w(function (_context118) {
              while (1) switch (_context118.n) {
                case 0:
                  _context118.n = 1;
                  return askChatConfirm({
                    title: "Delete this chat?",
                    body: "It leaves your chat list and its messages are cleared. A new message from them brings it back.",
                    confirmLabel: "Delete chat",
                    danger: true
                  });
                case 1:
                  confirmed = _context118.v;
                  if (confirmed) {
                    _context118.n = 2;
                    break;
                  }
                  return _context118.a(2);
                case 2:
                  _context118.n = 3;
                  return chatOrganize.deleteChat(peer.id);
                case 3:
                  if (chatMenuIsOpen(peer)) {
                    displayedMessages = [];
                    renderMessages([], true);
                    elements.messaging.classList.remove("chat-open");
                  }
                  if (peer.kind === "student") {
                    cacheConversationMessages(currentUser.id, peer.id, []);
                    latestByStudent.delete(peer.id);
                  }
                  void dismissMessageAlert(peer.id);
                  renderStudents();
                  showNotice(translate("Chat deleted."));
                case 4:
                  return _context118.a(2);
              }
            }, _callee116);
          }));
          return _deletePeerChat.apply(this, arguments);
        }
        chatMenuButtons.read.addEventListener("click", () => {
          var peer = contextPeer;
          closeChatMenu();
          if (!peer) return;
          void (chatPeerUnread(peer) ? markPeerRead(peer) : markPeerUnread(peer));
        });
        chatMenuButtons.archive.addEventListener("click", () => {
          var peer = contextPeer;
          closeChatMenu();
          if (peer) void togglePeerArchive(peer);
        });
        chatMenuButtons.mute.addEventListener("click", () => {
          var peer = contextPeer;
          closeChatMenu();
          if (peer) void togglePeerMute(peer);
        });
        chatMenuButtons.lock.addEventListener("click", () => {
          var peer = contextPeer;
          closeChatMenu();
          if (peer) void togglePeerLock(peer);
        });
        chatMenuButtons.favorite.addEventListener("click", () => {
          var peer = contextPeer;
          closeChatMenu();
          if ((peer === null || peer === void 0 ? void 0 : peer.kind) === "student") toggleFavorite(peer.id);
        });
        chatMenuButtons.list.addEventListener("click", event => {
          event.stopPropagation();
          if (contextPeer) showChatListPanel(contextPeer);
        });
        chatMenuButtons.block.addEventListener("click", () => {
          var peer = contextPeer;
          closeChatMenu();
          if ((peer === null || peer === void 0 ? void 0 : peer.kind) === "student") void toggleBlock(peer.student);
        });
        chatMenuButtons.clear.addEventListener("click", () => {
          var peer = contextPeer;
          closeChatMenu();
          if (peer) void clearPeerChat(peer);
        });
        chatMenuButtons.delete.addEventListener("click", () => {
          var peer = contextPeer;
          closeChatMenu();
          if (peer) void deletePeerChat(peer);
        });
        chatListForm.addEventListener("submit", event => {
          event.preventDefault();
          var name = chatListInput.value.trim().slice(0, 40);
          var peer = contextPeer;
          if (!name || !peer) {
            closeChatMenu();
            return;
          }
          void chatOrganize.setFlag(peer.id, "list", name);
          closeChatMenu();
          showNotice(`${translate("Chat added to list")}: ${name}`);
        });
        chatListPanel.querySelector("[data-cancel]").addEventListener("click", closeChatMenu);
        chatMenuLayer.addEventListener("click", event => {
          if (event.target === chatMenuLayer) closeChatMenu();
        });
        chatListPanel.addEventListener("click", event => event.stopPropagation());
        document.addEventListener("keydown", event => {
          if (event.key === "Escape" && !chatMenuLayer.hidden) closeChatMenu();
        });
        var CHAT_SWIPE_ACTION_WIDTH = 160;
        function createChatSwipeWrap(anchor, peer) {
          var wrap = document.createElement("div");
          wrap.className = `chat-swipe-wrap${peer.kind === "group" ? " group" : ""}`;
          var leading = document.createElement("div");
          leading.className = "chat-swipe-actions leading";
          leading.setAttribute("role", "group");
          leading.setAttribute("aria-label", translate("Chat actions"));
          var trailing = document.createElement("div");
          trailing.className = "chat-swipe-actions trailing";
          trailing.setAttribute("role", "group");
          trailing.setAttribute("aria-label", translate("Chat actions"));
          var addAction = (tray, action, icon, label) => {
            var button = document.createElement("button");
            button.type = "button";
            button.className = `chat-swipe-action ${action}`;
            button.innerHTML = `<span aria-hidden="true">${icon}</span><small></small>`;
            button.querySelector("small").textContent = translate(label);
            button.setAttribute("aria-label", translate(label));
            button.addEventListener("click", event => {
              event.preventDefault();
              event.stopPropagation();
              wrap.style.setProperty("--chat-swipe-x", "0px");
              delete wrap.dataset.swipeOffset;
              delete wrap.dataset.swipeSide;
              if (action === "read") {
                void (chatPeerUnread(peer) ? markPeerRead(peer) : markPeerUnread(peer));
              } else if (action === "pin") {
                var pinned = !chatOrganize.isPinned(peer.id);
                void chatOrganize.setFlag(peer.id, "pinned", pinned);
                showNotice(translate(pinned ? "Chat pinned." : "Chat unpinned."));
              } else if (action === "archive") {
                void togglePeerArchive(peer);
              } else if (action === "more") {
                openChatMenu(peer, anchor);
              }
            });
            tray.appendChild(button);
          };
          addAction(leading, "read", "●", chatPeerUnread(peer) ? "Mark as read" : "Mark as unread");
          addAction(leading, "pin", "📌", chatOrganize.isPinned(peer.id) ? "Unpin chat" : "Pin chat");
          addAction(trailing, "more", "•••", "More");
          addAction(trailing, "archive", "▣", chatOrganize.flagsFor(peer.id).archived ? "Unarchive" : "Archive");
          wrap.append(leading, trailing, anchor);
          return wrap;
        }
        function attachChatRowMenu(item, peer) {
          var wrap = item.querySelector(".chat-swipe-wrap");
          var anchor = (wrap === null || wrap === void 0 ? void 0 : wrap.querySelector(".conversation")) || item;
          var timer = null;
          var gesture = null;
          var cancelLongPress = () => {
            if (timer) window.clearTimeout(timer);
            timer = null;
          };
          var setOffset = (offset, dragging = false) => {
            wrap === null || wrap === void 0 || wrap.classList.toggle("dragging", dragging);
            wrap === null || wrap === void 0 || wrap.style.setProperty("--chat-swipe-x", `${offset}px`);
            if (wrap) {
              if (offset) {
                wrap.dataset.swipeOffset = String(offset);
                wrap.dataset.swipeSide = offset > 0 ? "leading" : "trailing";
              } else {
                delete wrap.dataset.swipeOffset;
                delete wrap.dataset.swipeSide;
              }
            }
          };
          anchor.addEventListener("pointerdown", event => {
            if (event.pointerType === "mouse" && event.button !== 0) return;
            if (event.target.closest(".chat-swipe-actions")) return;
            cancelLongPress();
            gesture = {
              pointerId: event.pointerId,
              x: event.clientX,
              y: event.clientY,
              offset: Number((wrap === null || wrap === void 0 ? void 0 : wrap.dataset.swipeOffset) || 0),
              dragging: false
            };
            timer = window.setTimeout(() => {
              var _navigator$vibrate3, _navigator3;
              timer = null;
              if (gesture !== null && gesture !== void 0 && gesture.dragging) return;
              (_navigator$vibrate3 = (_navigator3 = navigator).vibrate) === null || _navigator$vibrate3 === void 0 || _navigator$vibrate3.call(_navigator3, 12);
              openChatMenu(peer, anchor);
            }, 360);
          });
          anchor.addEventListener("pointermove", event => {
            if (!gesture || gesture.pointerId !== event.pointerId) return;
            var dx = event.clientX - gesture.x;
            var dy = event.clientY - gesture.y;
            if (!gesture.dragging && Math.abs(dx) > 9 && Math.abs(dx) > Math.abs(dy) * 1.15) {
              gesture.dragging = true;
              cancelLongPress();
              try {
                anchor.setPointerCapture(event.pointerId);
              } catch (_unused27) {/* optional on older WebViews */}
            } else if (!gesture.dragging && (Math.abs(dx) > 12 || Math.abs(dy) > 12)) {
              cancelLongPress();
            }
            if (!gesture.dragging) return;
            event.preventDefault();
            var offset = Math.max(-CHAT_SWIPE_ACTION_WIDTH, Math.min(CHAT_SWIPE_ACTION_WIDTH, gesture.offset + dx));
            setOffset(offset, true);
          });
          var finishGesture = event => {
            cancelLongPress();
            if (!gesture || gesture.pointerId !== event.pointerId) return;
            if (gesture.dragging) {
              var current = Number.parseFloat((wrap === null || wrap === void 0 ? void 0 : wrap.style.getPropertyValue("--chat-swipe-x")) || "0");
              var opened = Math.abs(current) >= CHAT_SWIPE_ACTION_WIDTH * 0.42 ? Math.sign(current) * CHAT_SWIPE_ACTION_WIDTH : 0;
              setOffset(opened);
              chatSwipeHandledAt = Date.now();
            }
            gesture = null;
          };
          anchor.addEventListener("pointerup", finishGesture);
          anchor.addEventListener("pointercancel", finishGesture);
          anchor.addEventListener("contextmenu", event => {
            event.preventDefault();
            cancelLongPress();
            openChatMenu(peer, anchor);
          });
        }

        /* ---- Chat colours ------------------------------------------------------
           One palette for the conversation on screen: eight ready-made sets or any
           colour the member picks. Nothing is ever chosen for them — with no choice
           saved, the shipped bubbles stay exactly as they are. A chat's own colour
           rides on the account (PART 20 theme column); the colour for all chats is
           this phone's setting, so it applies the moment it is picked. */

        var chatPanel = document.getElementById("chat-panel");
        var coloursPanel = document.getElementById("chat-colours-panel");
        var coloursScopeRow = document.getElementById("chat-colours-scope");
        var coloursSwatches = document.getElementById("chat-colours-swatches");
        var coloursPicker = document.getElementById("chat-colour-picker");
        var coloursApply = document.getElementById("chat-colours-apply");
        var coloursReset = document.getElementById("chat-colours-reset");
        var coloursNotice = document.getElementById("chat-colours-notice");
        var coloursScope = "chat";
        function isNightMode() {
          return document.body.classList.contains("dark-mode");
        }
        function activeColourPeer() {
          return (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) || (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) || "";
        }
        function effectiveThemeValue() {
          var peerId = activeColourPeer();
          return (peerId ? chatOrganize.themeFor(peerId) : "") || readGlobalTheme(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
        }
        function refreshChatTheme() {
          if (!chatPanel) return;
          applyChatTheme(chatPanel, effectiveThemeValue(), isNightMode());
          markSelectedSwatch(effectiveThemeValue());
        }
        function showColoursNotice(text, isError) {
          if (!coloursNotice) return;
          coloursNotice.textContent = text;
          coloursNotice.style.color = isError ? "#d13a2f" : "";
        }
        function markSelectedSwatch(value) {
          var id = themeIdFor(value);
          for (var _i9 = 0, _arr4 = [...coloursSwatches.children]; _i9 < _arr4.length; _i9++) {
            var button = _arr4[_i9];
            button.setAttribute("aria-pressed", String(id && button.dataset.theme === id));
          }
        }
        function buildSwatch(id, label, palette) {
          var button = document.createElement("button");
          button.type = "button";
          button.className = "chat-colours-swatch";
          button.dataset.theme = id;
          button.setAttribute("aria-pressed", "false");
          var vars = palette ? buildThemeVars(palette, isNightMode()) : {
            "--page": isNightMode() ? "#0b141a" : "#efeae2",
            "--received": isNightMode() ? "#202c33" : "#ffffff",
            "--sent": isNightMode() ? "#005c4b" : "#d9fdd3",
            "--panel": isNightMode() ? "#111b21" : "#ffffff",
            "--text": isNightMode() ? "#e9edef" : "#111b21"
          };
          for (var _i0 = 0, _arr5 = ["--page", "--received", "--sent"]; _i0 < _arr5.length; _i0++) {
            var name = _arr5[_i0];
            var band = document.createElement("i");
            band.style.background = vars[name];
            button.append(band);
          }
          var caption = document.createElement("span");
          caption.textContent = label;
          caption.style.background = vars["--panel"];
          caption.style.color = vars["--text"];
          button.append(caption);
          button.addEventListener("click", () => void chooseColour(id));
          return button;
        }
        function renderColourSwatches() {
          if (!coloursSwatches) return;
          coloursSwatches.replaceChildren(buildSwatch("", translate("Normal"), null), ...PRESETS.map(preset => buildSwatch(`preset:${preset.id}`, translate(preset.name), {
            light: preset.light,
            dark: preset.dark,
            name: preset.name
          })));
          markSelectedSwatch(effectiveThemeValue());
        }
        function renderColourScope() {
          if (!coloursScopeRow) return;
          coloursScopeRow.replaceChildren();
          var _loop0 = function _loop0() {
            var _arr6$_i = _slicedToArray(_arr6[_i1], 2),
              value = _arr6$_i[0],
              label = _arr6$_i[1];
            var option = document.createElement("label");
            var radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "chat-colours-scope";
            radio.value = value;
            radio.checked = coloursScope === value;
            radio.addEventListener("change", () => {
              coloursScope = value;
            });
            option.append(radio, document.createTextNode(translate(label)));
            coloursScopeRow.append(option);
          };
          for (var _i1 = 0, _arr6 = [["chat", "Just this chat"], ["all", "All my chats"]]; _i1 < _arr6.length; _i1++) {
            _loop0();
          }
        }
        function chooseColour(_x72) {
          return _chooseColour.apply(this, arguments);
        }
        function _chooseColour() {
          _chooseColour = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee117(id) {
            var value, peerId;
            return _regenerator().w(function (_context119) {
              while (1) switch (_context119.n) {
                case 0:
                  value = themeIdFor(id);
                  peerId = activeColourPeer();
                  if (!(coloursScope === "all")) {
                    _context119.n = 3;
                    break;
                  }
                  if (currentUser) {
                    _context119.n = 1;
                    break;
                  }
                  showColoursNotice(translate("Sign in first to keep this colour."), true);
                  return _context119.a(2);
                case 1:
                  writeGlobalTheme(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id, value);
                  /* A chat that already carries its own colour would hide the new
                     default, so choosing for all chats also clears this one's. */
                  if (!(peerId && chatOrganize.themeFor(peerId))) {
                    _context119.n = 2;
                    break;
                  }
                  _context119.n = 2;
                  return chatOrganize.setTheme(peerId, "");
                case 2:
                  showColoursNotice(translate("Saved for all your chats. A chat with its own colour keeps it."));
                  _context119.n = 6;
                  break;
                case 3:
                  if (peerId) {
                    _context119.n = 4;
                    break;
                  }
                  showColoursNotice(translate("Open a chat to colour just that one."), true);
                  return _context119.a(2);
                case 4:
                  _context119.n = 5;
                  return chatOrganize.setTheme(peerId, value);
                case 5:
                  showColoursNotice(translate("This chat now has its own colour."));
                case 6:
                  refreshChatTheme();
                case 7:
                  return _context119.a(2);
              }
            }, _callee117);
          }));
          return _chooseColour.apply(this, arguments);
        }
        if (coloursSwatches) {
          renderColourScope();
          renderColourSwatches();
          coloursApply.addEventListener("click", () => void chooseColour(`color:${coloursPicker.value}`));
          coloursReset.addEventListener("click", () => void chooseColour(""));
          coloursPanel === null || coloursPanel === void 0 || coloursPanel.addEventListener("toggle", () => {
            if (coloursPanel.open) {
              renderColourSwatches();
              showColoursNotice(translate("Colours change how the chat looks on your phone only."));
            }
          });
          chatOrganize.onUpdated(() => {
            markSelectedSwatch(effectiveThemeValue());
          });
        }
        function renderArchivedCount() {
          var count = chatOrganize.archivedCount();
          archivedCountBadge.textContent = String(count);
          archivedCountBadge.hidden = count === 0;
        }
        function chatRowFlags(peerId, displayName) {
          var flags = chatOrganize.flagsFor(peerId);
          if (flags.pinned || flags.locked || flags.muted) {
            var mark = document.createElement("span");
            mark.className = "chat-flag";
            mark.textContent = `${flags.pinned ? "📌" : ""}${flags.locked ? "🔒" : ""}${flags.muted ? "🔕" : ""}`;
            var labels = [flags.pinned ? translate("Pinned chat") : "", flags.locked ? translate("Locked chat") : "", flags.muted ? translate("Muted notifications") : ""].filter(Boolean);
            mark.setAttribute("aria-label", labels.join(", "));
            displayName.appendChild(mark);
          }
          if (flags.list) {
            var tag = document.createElement("span");
            tag.className = "chat-list-tag";
            tag.textContent = flags.list;
            displayName.appendChild(tag);
          }
          return flags;
        }
        function buildReactionRow(messageId) {
          var byUser = messageMarks.reactionsFor(messageId);
          var entries = Object.entries(byUser);
          if (!entries.length) return null;
          var counts = new Map();
          for (var _i10 = 0, _entries = entries; _i10 < _entries.length; _i10++) {
            var _entries$_i = _slicedToArray(_entries[_i10], 2),
              userId = _entries$_i[0],
              emoji = _entries$_i[1];
            var entry = counts.get(emoji) || {
              count: 0,
              mine: false
            };
            entry.count += 1;
            entry.mine = entry.mine || userId === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
            counts.set(emoji, entry);
          }
          var row = document.createElement("div");
          row.className = "message-reactions";
          var _iterator37 = _createForOfIteratorHelper(counts),
            _step37;
          try {
            var _loop1 = function _loop1() {
              var _step37$value = _slicedToArray(_step37.value, 2),
                emoji = _step37$value[0],
                entry = _step37$value[1];
              var chip = document.createElement("button");
              chip.type = "button";
              chip.className = entry.mine ? "reaction-chip mine" : "reaction-chip";
              chip.textContent = emoji;
              if (entry.count > 1) {
                var count = document.createElement("small");
                count.textContent = String(entry.count);
                chip.appendChild(count);
              }
              chip.addEventListener("click", () => void messageMarks.toggleReaction(messageId, emoji));
              row.appendChild(chip);
            };
            for (_iterator37.s(); !(_step37 = _iterator37.n()).done;) {
              _loop1();
            }
          } catch (err) {
            _iterator37.e(err);
          } finally {
            _iterator37.f();
          }
          return row;
        }
        function copyMessageText(_x73) {
          return _copyMessageText.apply(this, arguments);
        }
        function _copyMessageText() {
          _copyMessageText = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee118(text) {
            var helper, copied, _t86;
            return _regenerator().w(function (_context120) {
              while (1) switch (_context120.p = _context120.n) {
                case 0:
                  _context120.p = 0;
                  _context120.n = 1;
                  return navigator.clipboard.writeText(text);
                case 1:
                  showNotice(translate("Copied."));
                  _context120.n = 3;
                  break;
                case 2:
                  _context120.p = 2;
                  _t86 = _context120.v;
                  console.error("Could not copy the message:", _t86);
                  helper = document.createElement("textarea");
                  helper.value = text;
                  helper.setAttribute("aria-hidden", "true");
                  helper.style.position = "fixed";
                  helper.style.opacity = "0";
                  document.body.appendChild(helper);
                  helper.select();
                  copied = document.execCommand("copy");
                  helper.remove();
                  showNotice(copied ? translate("Copied.") : translate("Could not copy this message."), !copied);
                case 3:
                  return _context120.a(2);
              }
            }, _callee118, null, [[0, 2]]);
          }));
          return _copyMessageText.apply(this, arguments);
        }
        function openInlineEdit(message) {
          inlineEditMessage = message;
          editBarInput.value = message.content || "";
          editBar.hidden = false;
          chatCompose.classList.add("is-edit-mode");
          elements.messageInput.blur();
          editBarInput.focus();
          editBarInput.setSelectionRange(editBarInput.value.length, editBarInput.value.length);
        }
        function closeInlineEdit() {
          inlineEditMessage = null;
          editBar.hidden = true;
          chatCompose.classList.remove("is-edit-mode");
        }
        function commitInlineEdit() {
          var message = inlineEditMessage;
          if (!message) return;
          var content = editBarInput.value.trim();
          closeInlineEdit();
          if (!content || content === message.content) return;
          void applyMessageAction(message, {
            content,
            edited_at: new Date().toISOString()
          });
        }
        document.getElementById("edit-bar-cancel").addEventListener("click", closeInlineEdit);
        document.getElementById("edit-bar-confirm").addEventListener("click", commitInlineEdit);
        editBarInput.addEventListener("keydown", event => {
          if (event.key === "Enter") {
            event.preventDefault();
            commitInlineEdit();
          }
          if (event.key === "Escape") closeInlineEdit();
        });
        contextButtons.reply.addEventListener("click", () => {
          var message = contextMessage;
          closeMessageMenu();
          if (!message) return;
          if (!replyColumnsAvailable) {
            showNotice(translate("Replies need one database update. Use Finish setup to do it in two taps."), true);
            showSetupCard({
              target: "#conversation-list",
              position: "before",
              reason: translate("Replies and reactions need one database update.")
            });
          }
          setPendingReply(message);
          elements.messageInput.focus();
        });
        contextButtons.forward.addEventListener("click", () => {
          var message = contextMessage;
          closeMessageMenu();
          if (message) openForwardMenu(message);
        });
        contextButtons.copy.addEventListener("click", () => {
          var message = contextMessage;
          closeMessageMenu();
          if (message) void copyMessageText(message.content || "");
        });
        contextButtons.save.addEventListener("click", () => {
          var message = contextMessage;
          closeMessageMenu();
          if (!(message !== null && message !== void 0 && message.media_url) || isViewOnceMessage(message)) return;
          void _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34() {
            var _url$split$0$match, url, video, extension, result, _t23, _t24;
            return _regenerator().w(function (_context34) {
              while (1) switch (_context34.p = _context34.n) {
                case 0:
                  _context34.p = 0;
                  if (!message.media_url.startsWith("private-media:")) {
                    _context34.n = 2;
                    break;
                  }
                  _context34.n = 1;
                  return signedChatMediaUrl(message.media_url);
                case 1:
                  _t23 = _context34.v;
                  _context34.n = 3;
                  break;
                case 2:
                  _t23 = message.media_url;
                case 3:
                  url = _t23;
                  video = isVideoUrl(url);
                  extension = ((_url$split$0$match = url.split(/[?#]/)[0].match(/\.([a-z0-9]+)$/i)) === null || _url$split$0$match === void 0 ? void 0 : _url$split$0$match[1]) || (video ? "mp4" : "jpg");
                  _context34.n = 4;
                  return saveMediaToGallery(url, {
                    filename: `campus-connect-${Date.now()}.${extension}`,
                    mimeType: video ? `video/${extension === "mov" ? "quicktime" : extension}` : `image/${extension === "jpg" ? "jpeg" : extension}`
                  });
                case 4:
                  result = _context34.v;
                  showNotice(translate(result.ok ? "Saved to gallery." : "Could not save this media."), !result.ok);
                  _context34.n = 6;
                  break;
                case 5:
                  _context34.p = 5;
                  _t24 = _context34.v;
                  console.warn("Could not save chat media:", _t24);
                  showNotice(translate("Could not save this media."), true);
                case 6:
                  return _context34.a(2);
              }
            }, _callee34, null, [[0, 5]]);
          }))();
        });
        contextButtons.edit.addEventListener("click", () => {
          var message = contextMessage;
          closeMessageMenu();
          if (message) openInlineEdit(message);
        });
        contextButtons.note.addEventListener("click", () => {
          var message = contextMessage;
          closeMessageMenu();
          if (!(message !== null && message !== void 0 && message.content)) return;
          try {
            localStorage.setItem("campus-connect-note-draft", message.content);
          } catch (_unused28) {
            showNotice(translate("This phone is blocking saved notes."), true);
            return;
          }
          window.location.assign("/#stories");
        });
        contextButtons.info.addEventListener("click", () => {
          var message = contextMessage;
          closeMessageMenu();
          if (message) openMessageInfo(message);
        });
        contextButtons.star.addEventListener("click", () => {
          var message = contextMessage;
          closeMessageMenu();
          if (message) void messageMarks.toggleStar(message.id);
        });
        contextButtons.delete.addEventListener("click", () => {
          var message = contextMessage;
          closeMessageMenu();
          if (!message) return;
          actionMessage = message;
          editMessageButton.hidden = true;
          messageActionHint.textContent = "";
          messageActionDialog.showModal();
        });
        contextButtons.more.addEventListener("click", () => {
          var message = contextMessage;
          closeMessageMenu();
          if (message) openMessageActions(message, message.sender_id === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id));
        });
        function messageKindLabel(message) {
          if (isViewOnceMessage(message)) return messageSnippet(message);
          if (isVoiceUrl(message.media_url)) return translate("Voice message");
          if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(message.media_url || "")) return translate("Video");
          if (/\.(avif|bmp|gif|jpe?g|png|svg|webp)(\?.*)?$/i.test(message.media_url || "")) return translate("Photo");
          if (message.media_url) return translate("Document");
          return translate("Text message");
        }
        function openMessageInfo(message) {
          var _message$reply_previe;
          var sent = message.sender_id === currentUser.id;
          /* The database records only whether a message was read, never whether it
             reached the phone, so the info sheet must not claim "Delivered" while the
             ticks still say "Sent". */
          var read = sent ? message.is_read ? translate("Read") : translate("Sent") : translate("Received");
          var rows = [[translate(sent ? "From" : "To"), senderLabel(message)], [translate("Type"), messageKindLabel(message)], [translate("Sent"), new Date(message.created_at).toLocaleString()], [translate("Status"), isViewOnceMessage(message) && sent ? viewOnceOpenedFor(message) ? translate("Opened") : translate("Sent") : message.failed ? translate("Not delivered") : message.pending ? translate("Sending…") : read]];
          if (message.edited_at) {
            rows.push([translate("Edited"), new Date(message.edited_at).toLocaleString()]);
          }
          if ((_message$reply_previe = message.reply_preview) !== null && _message$reply_previe !== void 0 && _message$reply_previe.message_id) {
            rows.push([translate("Replying to"), message.reply_preview.author || translate("Message")]);
          }
          rows.push([translate("Starred"), messageMarks.isStarred(message.id) ? translate("Yes") : translate("No")]);
          var reactions = Object.values(messageMarks.reactionsFor(message.id));
          if (reactions.length) rows.push([translate("Reactions"), reactions.join(" ")]);
          infoList.replaceChildren();
          for (var _i11 = 0, _rows = rows; _i11 < _rows.length; _i11++) {
            var _rows$_i = _slicedToArray(_rows[_i11], 2),
              label = _rows$_i[0],
              value = _rows$_i[1];
            var dt = document.createElement("dt");
            dt.textContent = label;
            var dd = document.createElement("dd");
            dd.textContent = value;
            infoList.append(dt, dd);
          }
          infoDialog.showModal();
        }
        function renderForwardChips() {
          var chips = [...forwardTargets].map(id => {
            var student = allStudents.find(item => item.id === id);
            var chip = document.createElement("button");
            chip.type = "button";
            chip.className = "forward-chip";
            chip.textContent = `✕ ${student ? studentName(student) : translate("Student")}`;
            chip.addEventListener("click", () => {
              forwardTargets.delete(id);
              renderForwardSheet();
            });
            return chip;
          });
          forwardChips.replaceChildren(...chips);
          forwardChips.hidden = !chips.length;
          forwardSendButton.disabled = !chips.length;
          forwardSendButton.textContent = `${translate("Send")}${chips.length ? ` (${chips.length})` : ""}`;
        }
        function renderForwardSheet() {
          var term = forwardSearch.value.trim().toLowerCase();
          var pool = allStudents.filter(student => student.id !== currentUser.id && student.is_discoverable && isMutualFriend(student.id) && !blockedStudentIds.has(student.id) && memberMatchesSearch(student, term));
          var recent = [...latestByStudent.keys()];
          var ordered = [...pool].sort((left, right) => {
            var leftScore = recent.indexOf(left.id);
            var rightScore = recent.indexOf(right.id);
            return (leftScore < 0 ? 999 : leftScore) - (rightScore < 0 ? 999 : rightScore);
          });
          forwardBody.replaceChildren(...ordered.slice(0, 60).map(student => {
            var row = document.createElement("button");
            row.type = "button";
            row.className = "new-chat-row";
            var avatar = document.createElement("span");
            avatar.className = "avatar";
            setAvatarContent(avatar, student);
            var text = document.createElement("span");
            var name = document.createElement("strong");
            name.textContent = studentName(student);
            appendRoleBadge(name, student);
            var detail = document.createElement("small");
            detail.textContent = forwardTargets.has(student.id) ? translate("Tap to remove") : translate("Tap to forward");
            text.append(name, detail);
            row.append(avatar, text);
            row.addEventListener("click", () => {
              if (forwardTargets.has(student.id)) forwardTargets.delete(student.id);else forwardTargets.add(student.id);
              renderForwardSheet();
            });
            return row;
          }));
          if (!ordered.length) {
            var empty = document.createElement("p");
            empty.className = "channels-empty";
            empty.textContent = translate("No students match that name.");
            forwardBody.replaceChildren(empty);
          }
          renderForwardChips();
        }
        function openForwardMenu(message) {
          if (!message || message.pending || message.deleted_for_everyone) return;
          if (isViewOnceMessage(message)) {
            showNotice(translate("View-once media cannot be forwarded."), true);
            return;
          }
          if (!message.content && !message.media_url) return;
          forwardSource = message;
          forwardTargets.clear();
          forwardSearch.value = "";
          forwardResult.textContent = translate("Tap to forward");
          renderForwardSheet();
          forwardDialog.showModal();
        }
        function sendForward() {
          return _sendForward.apply(this, arguments);
        }
        function _sendForward() {
          _sendForward = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee119() {
            var message, preview, payload, forwardTotal, delivered, _iterator62, _step62, receiver_id, _yield$supabase$from$25, data, error, retry, previous, _t87, _t88;
            return _regenerator().w(function (_context121) {
              while (1) switch (_context121.p = _context121.n) {
                case 0:
                  message = forwardSource;
                  if (!(!message || !forwardTargets.size)) {
                    _context121.n = 1;
                    break;
                  }
                  return _context121.a(2);
                case 1:
                  forwardDialog.close();
                  preview = replyPreviewFrom({
                    name: senderLabel(message),
                    text: messageSnippet(message),
                    forwarded: true,
                    id: null
                  });
                  payload = {
                    sender_id: currentUser.id,
                    content: message.content || messageSnippet(message),
                    media_url: message.media_url
                  };
                  if (replyColumnsAvailable) payload.reply_preview = preview;
                  forwardTotal = forwardTargets.size;
                  delivered = 0;
                  _iterator62 = _createForOfIteratorHelper(forwardTargets);
                  _context121.p = 2;
                  _iterator62.s();
                case 3:
                  if ((_step62 = _iterator62.n()).done) {
                    _context121.n = 12;
                    break;
                  }
                  receiver_id = _step62.value;
                  _context121.p = 4;
                  _context121.n = 5;
                  return supabase.from("messages").insert(_objectSpread(_objectSpread({}, payload), {}, {
                    receiver_id
                  })).select(messageSelectColumns()).single();
                case 5:
                  _yield$supabase$from$25 = _context121.v;
                  data = _yield$supabase$from$25.data;
                  error = _yield$supabase$from$25.error;
                  if (!error) {
                    _context121.n = 9;
                    break;
                  }
                  if (!(replyColumnsAvailable && isMissingMigrationObject(error))) {
                    _context121.n = 8;
                    break;
                  }
                  replyColumnsAvailable = false;
                  delete payload.reply_preview;
                  _context121.n = 6;
                  return supabase.from("messages").insert(_objectSpread(_objectSpread({}, payload), {}, {
                    receiver_id
                  })).select(messageSelectColumns()).single();
                case 6:
                  retry = _context121.v;
                  if (!retry.error) {
                    _context121.n = 7;
                    break;
                  }
                  throw retry.error;
                case 7:
                  if (retry.data && activeStudent && receiver_id === activeStudent.id) {
                    renderMessages([...displayedMessages, retry.data], true);
                  }
                  return _context121.a(3, 11);
                case 8:
                  throw error;
                case 9:
                  if (activeStudent && receiver_id === activeStudent.id) {
                    renderMessages([...displayedMessages, data], true);
                  }
                  previous = latestByStudent.get(receiver_id);
                  latestByStudent.set(receiver_id, {
                    latest: data,
                    unread: (previous === null || previous === void 0 ? void 0 : previous.unread) || 0
                  });
                  delivered += 1;
                  _context121.n = 11;
                  break;
                case 10:
                  _context121.p = 10;
                  _t87 = _context121.v;
                  console.error("Could not forward the message:", _t87);
                  showNotice(translate("Could not send this to someone who is not your friend."), true);
                case 11:
                  _context121.n = 3;
                  break;
                case 12:
                  _context121.n = 14;
                  break;
                case 13:
                  _context121.p = 13;
                  _t88 = _context121.v;
                  _iterator62.e(_t88);
                case 14:
                  _context121.p = 14;
                  _iterator62.f();
                  return _context121.f(14);
                case 15:
                  forwardTargets.clear();
                  renderStudents();
                  if (delivered === forwardTotal) {
                    showNotice(translate("Forwarded."));
                  } else if (delivered > 0) {
                    showNotice(translate("Forwarded to your friends only."), true);
                  }
                case 16:
                  return _context121.a(2);
              }
            }, _callee119, null, [[4, 10], [2, 13, 14, 15]]);
          }));
          return _sendForward.apply(this, arguments);
        }
        document.getElementById("forward-close").addEventListener("click", () => forwardDialog.close());
        document.getElementById("message-info-close").addEventListener("click", () => infoDialog.close());
        document.getElementById("reply-strip-cancel").addEventListener("click", clearPendingReply);
        forwardSearch.addEventListener("input", renderForwardSheet);
        forwardSendButton.addEventListener("click", () => void sendForward());
        function handleRealtimeMessageEdit(message) {
          if (!(message !== null && message !== void 0 && message.id) || activeCommunity || !activeStudent) return;
          if (message.sender_id !== activeStudent.id && message.receiver_id !== activeStudent.id) return;
          if (!displayedMessages.some(existing => existing.id === message.id)) return;
          patchDisplayedMessage(message.id, {
            content: message.content,
            media_url: message.media_url,
            edited_at: message.edited_at,
            deleted_for_everyone: message.deleted_for_everyone,
            deleted_by: message.deleted_by
          });
        }
        function openCommunity(_x74) {
          return _openCommunity.apply(this, arguments);
        }
        function _openCommunity() {
          _openCommunity = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee120(community) {
            var loadId, cachedMessages;
            return _regenerator().w(function (_context122) {
              while (1) switch (_context122.n) {
                case 0:
                  loadId = ++conversationLoadId;
                  olderMessagesRequestId += 1;
                  isLoadingOlderMessages = false;
                  hasOlderMessages = false;
                  displayedMessages = [];
                  activeStudent = null;
                  activeCommunity = community;
                  resetVoiceMessage();
                  elements.messaging.classList.remove("show-calls");
                  elements.chatName.textContent = translate(community.kind === "channel" ? "Channel" : "Group chat");
                  elements.chatAvatar.replaceChildren();
                  elements.chatAvatar.textContent = community.kind === "channel" ? "◉" : "👥";
                  closeChatActivity();
                  elements.chatStatus.textContent = community.kind === "channel" ? "Channel · only its owner can publish." : "Group chat · members can join the conversation.";
                  elements.callActions.classList.add("hidden");
                  renameContactButton.classList.add("hidden");
                  cachedMessages = getCachedCommunityMessages(currentUser.id, community.id);
                  if (cachedMessages !== null && cachedMessages !== void 0 && cachedMessages.length) renderMessages(cachedMessages, true);else renderEmptyMessage("Loading messages…");
                  elements.messageInput.disabled = community.kind === "channel" && community.owner_id !== currentUser.id;
                  elements.mediaInput.disabled = elements.messageInput.disabled;
                  elements.sendButton.disabled = elements.messageInput.disabled;
                  startRecordingButton.disabled = elements.messageInput.disabled;
                  elements.messaging.classList.add("chat-open");
                  applyAccessMode();
                  refreshChatTheme();
                  setActiveDestination("chats");
                  void seedQueuedMessages();
                  if (!navigator.onLine) {
                    showNotice(translate("You appear to be offline. Showing saved messages."));
                  } else {
                    void loadCommunityMessages(community).then(({
                      messages,
                      hasMore
                    }) => {
                      if (loadId !== conversationLoadId || (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) !== community.id) return;
                      hasOlderMessages = hasMore || displayedMessages.length > messages.length;
                      renderMessages(mergeCurrentMessages(messages), !(cachedMessages !== null && cachedMessages !== void 0 && cachedMessages.length));
                      showNotice("");
                      void markGroupRead(supabase, community.id);
                    }).catch(error => {
                      if (loadId !== conversationLoadId || (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) !== community.id) return;
                      console.error("Could not open community:", error);
                      showNotice(cachedMessages !== null && cachedMessages !== void 0 && cachedMessages.length ? translate("You appear to be offline. Showing saved messages.") : `Could not load this community: ${error.message}`, !(cachedMessages !== null && cachedMessages !== void 0 && cachedMessages.length));
                    });
                  }
                  if (community.kind === "channel" && community.owner_id !== currentUser.id) {
                    showNotice("You joined this channel. Only its owner can publish messages.");
                  }
                case 1:
                  return _context122.a(2);
              }
            }, _callee120);
          }));
          return _openCommunity.apply(this, arguments);
        }
        function openConversation(_x75) {
          return _openConversation.apply(this, arguments);
        }
        function _openConversation() {
          _openConversation = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee121(student) {
            var cachedOfflineChat, loadId, savedMessages, _t89;
            return _regenerator().w(function (_context123) {
              while (1) switch (_context123.p = _context123.n) {
                case 0:
                  if (!blockedStudentIds.has(student.id)) {
                    _context123.n = 1;
                    break;
                  }
                  showNotice("Unblock this member before opening the conversation.", true);
                  return _context123.a(2);
                case 1:
                  /* Every door into a chat runs through here, so this closes them all
                     for a stranger. */
                  cachedOfflineChat = !navigator.onLine && latestByStudent.has(student.id) && !blockedStudentIds.has(student.id);
                  if (!(!isMutualFriend(student.id) && !cachedOfflineChat)) {
                    _context123.n = 2;
                    break;
                  }
                  showNotice(chatDoorNotice(student), true);
                  return _context123.a(2);
                case 2:
                  if (!chatOrganize.isLocked(student.id)) {
                    _context123.n = 6;
                    break;
                  }
                  _context123.p = 3;
                  _context123.n = 4;
                  return chatLock.require(student.id, studentName(student));
                case 4:
                  _context123.n = 6;
                  break;
                case 5:
                  _context123.p = 5;
                  _t89 = _context123.v;
                  showNotice((_t89 === null || _t89 === void 0 ? void 0 : _t89.message) || translate("This chat stays locked until you verify your identity."), true);
                  return _context123.a(2);
                case 6:
                  loadId = ++conversationLoadId;
                  clearPendingReply();
                  closeInlineEdit();
                  closeMessageMenu();
                  olderMessagesRequestId += 1;
                  isLoadingOlderMessages = false;
                  hasOlderMessages = false;
                  displayedMessages = [];
                  activeStudent = student;
                  if (!allStudents.some(profile => profile.id === student.id)) {
                    allStudents.push(student);
                  }
                  activeCommunity = null;
                  markGroupHeaders();
                  resetVoiceMessage();
                  elements.messaging.classList.remove("show-calls");
                  elements.chatName.textContent = studentName(student);
                  appendRoleBadge(elements.chatName, student);
                  renameContactButton.classList.remove("hidden");
                  setAvatarContent(elements.chatAvatar, student);
                  openChatActivity(student.id);
                  refreshChatStatus();
                  elements.messageInput.disabled = false;
                  elements.mediaInput.disabled = false;
                  elements.sendButton.disabled = false;
                  startRecordingButton.disabled = false;
                  elements.callActions.classList.remove("hidden");
                  elements.messaging.classList.add("chat-open");
                  applyAccessMode();
                  refreshChatTheme();
                  setActiveDestination("chats");
                  callManager === null || callManager === void 0 || callManager.setSelectedStudent(student);
                  /* Opening the chat is the promise that its alert was seen, so only that one
                     conversation's notification leaves the shade. */
                  void dismissMessageAlert(student.id);
                  renderStudents();
                  /* The saved copy of this chat goes up at once and the network only arrives to
                     correct it, so tapping a name opens it instantly the way WhatsApp does. */
                  savedMessages = getCachedConversationMessages(currentUser.id, student.id);
                  if (savedMessages !== null && savedMessages !== void 0 && savedMessages.length) {
                    renderMessages(savedMessages, true);
                  } else {
                    renderEmptyMessage("Loading messages…");
                  }
                  void seedQueuedMessages();
                  if (navigator.onLine) {
                    _context123.n = 7;
                    break;
                  }
                  showNotice(translate("You appear to be offline. Showing saved messages."));
                  return _context123.a(2);
                case 7:
                  /* The conversation is already visible and the composer stays usable while
                     Supabase refreshes it. A slow or missing connection never holds the chat
                     screen hostage. */
                  void loadMessages(student).then(({
                    messages,
                    hasMore
                  }) => {
                    if (loadId !== conversationLoadId || (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) !== student.id) return;
                    hasOlderMessages = hasMore || displayedMessages.length > messages.length;
                    var previous = latestByStudent.get(student.id);
                    latestByStudent.set(student.id, {
                      latest: (previous === null || previous === void 0 ? void 0 : previous.latest) || messages[messages.length - 1],
                      unread: 0
                    });
                    renderMessages(mergeCurrentMessages(messages), !(savedMessages !== null && savedMessages !== void 0 && savedMessages.length));
                    renderStudents();
                    showNotice("");
                  }).catch(error => {
                    if (loadId !== conversationLoadId || (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) !== student.id) return;
                    console.error("Could not open conversation:", error);
                    var cached = getCachedConversationMessages(currentUser.id, student.id);
                    if (cached !== null && cached !== void 0 && cached.length) {
                      hasOlderMessages = false;
                      renderMessages(mergeCurrentMessages(cached));
                      showNotice(translate("You appear to be offline. Showing saved messages."));
                    } else {
                      showNotice(`Could not load this conversation: ${error.message}`, true);
                    }
                  });
                case 8:
                  return _context123.a(2);
              }
            }, _callee121, null, [[3, 5]]);
          }));
          return _openConversation.apply(this, arguments);
        } // A shared invite arrives as /messages.html?to=<username> or ?chat=<id>.
        // Resolving it through the profiles policy is deliberate: Row Level
        // Security decides visibility, so a member who hid from search — or who
        // blocked the visitor — simply returns no row.
        function openInvitedChat() {
          return _openInvitedChat.apply(this, arguments);
        }
        function _openInvitedChat() {
          _openInvitedChat = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee122() {
            var _readInviteParams, to, chat, resolve, result, _result, data, error, target;
            return _regenerator().w(function (_context124) {
              while (1) switch (_context124.n) {
                case 0:
                  _readInviteParams = readInviteParams(), to = _readInviteParams.to, chat = _readInviteParams.chat;
                  if (!(!to && !chat)) {
                    _context124.n = 1;
                    break;
                  }
                  return _context124.a(2);
                case 1:
                  resolve = columns => {
                    var request = supabase.from("profiles").select(columns).neq("id", currentUser.id).limit(1);
                    return chat ? request.eq("id", chat) : request.eq("username", to);
                  };
                  _context124.n = 2;
                  return resolve(profileColumns());
                case 2:
                  result = _context124.v;
                  if (!(result.error && noteMissingRoleColumn(result.error))) {
                    _context124.n = 4;
                    break;
                  }
                  _context124.n = 3;
                  return resolve(PROFILE_BASE_COLUMNS);
                case 3:
                  result = _context124.v;
                case 4:
                  _result = result, data = _result.data, error = _result.error;
                  clearInviteParams();
                  if (!error) {
                    _context124.n = 5;
                    break;
                  }
                  console.error("Could not resolve the invite link:", error);
                  reportPartialLoadFailure("the invite link", error);
                  return _context124.a(2);
                case 5:
                  target = (data || [])[0];
                  if (target) {
                    _context124.n = 6;
                    break;
                  }
                  showNotice(translate("This invite link no longer works."), true);
                  return _context124.a(2);
                case 6:
                  _context124.n = 7;
                  return openConversation(target);
                case 7:
                  return _context124.a(2);
              }
            }, _callee122);
          }));
          return _openInvitedChat.apply(this, arguments);
        }
        function renderInvitePanel() {
          var handle = (currentUser === null || currentUser === void 0 ? void 0 : currentUser.username) || "";
          invitePanel.hidden = !currentUser;
          inviteHandle.textContent = handle ? `@${handle}` : translate("Choose a username first");
          inviteLinkOutput.textContent = handle ? buildInviteUrl(handle) : "";
          inviteQrContainer.replaceChildren();
        }

        /* A send is convert + upload + insert, and any of the three can stall forever
           on a half-dead campus connection. The deadline only fires while nothing at all
           is happening, so a slow-but-moving upload is never killed. */
        function withSendDeadline(run) {
          var timer = null;
          var abandon;
          var idle = new Promise((resolve, reject) => {
            abandon = reject;
          });
          var keepAlive = () => {
            if (timer !== null) window.clearTimeout(timer);
            timer = window.setTimeout(() => {
              var error = new Error(translate("The connection timed out."));
              error.name = "TimeoutError";
              abandon(error);
            }, SEND_IDLE_TIMEOUT_MS);
          };
          keepAlive();
          return Promise.race([run(keepAlive), idle]).finally(() => window.clearTimeout(timer));
        }
        function insertedMessageSelect(entry) {
          return entry.community ? "id, sender_id, content, media_url, created_at" : messageSelectColumns();
        }
        function deliverMessage(_x76, _x77) {
          return _deliverMessage.apply(this, arguments);
        }
        function _deliverMessage() {
          _deliverMessage = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee123(entry, keepAlive) {
            var _result$error;
            var table, source, prepared, uploadSource, progress, detail, missingViewOnceBucket, replyFields, row, runInsert, result, landed, _t90;
            return _regenerator().w(function (_context125) {
              while (1) switch (_context125.p = _context125.n) {
                case 0:
                  table = entry.community ? "community_messages" : "messages";
                  /* The attachment is uploaded once and kept on the entry: a retry after a
                      failed insert must not orphan the first file or upload it a second time. */
                  if (!(entry.file && !entry.mediaUrl)) {
                    _context125.n = 9;
                    break;
                  }
                  source = entry.file.type.startsWith("audio/") && !entry.file.name.startsWith("voice-message-") ? new File([entry.file], `voice-message-${entry.file.name}`, {
                    type: entry.file.type
                  }) : entry.file;
                  _context125.n = 1;
                  return prepareVideoForUpload(source, {
                    onStage: (stage, ratio) => {
                      if (stage === "loading") {
                        showNotice(translate("Getting the video converter ready..."));
                        return;
                      }
                      keepAlive();
                      showNotice(`${translate("Converting your video so every phone can play it")} ${Math.round(ratio * 100)}%`);
                    }
                  });
                case 1:
                  prepared = _context125.v;
                  _context125.n = 2;
                  return prepareImageForUpload(prepared.file);
                case 2:
                  uploadSource = _context125.v;
                  progress = (sent, total) => {
                    keepAlive();
                    showNotice(`${translate("Uploading attachment")}: ${Math.round(sent / total * 100)}%`);
                  };
                  _context125.p = 3;
                  _context125.n = 4;
                  return uploadCampusMedia(supabase, currentUser.id, uploadSource, progress, entry.viewOnce ? "campus-view-once-media" : "campus-private-media");
                case 4:
                  entry.mediaUrl = _context125.v;
                  _context125.n = 8;
                  break;
                case 5:
                  _context125.p = 5;
                  _t90 = _context125.v;
                  detail = String((_t90 === null || _t90 === void 0 ? void 0 : _t90.message) || _t90 || "").toLowerCase();
                  missingViewOnceBucket = entry.viewOnce && ((_t90 === null || _t90 === void 0 ? void 0 : _t90.statusCode) === "404" || (_t90 === null || _t90 === void 0 ? void 0 : _t90.status) === 404) && /bucket.*(not found|missing)|not found.*bucket/.test(detail);
                  if (missingViewOnceBucket) {
                    _context125.n = 6;
                    break;
                  }
                  throw _t90;
                case 6:
                  _context125.n = 7;
                  return uploadCampusMedia(supabase, currentUser.id, uploadSource, progress, "campus-private-media");
                case 7:
                  entry.mediaUrl = _context125.v;
                case 8:
                  if (prepared.warning) showNotice(translate(prepared.warning), true);
                case 9:
                  replyFields = entry.replySnapshot && replyColumnsAvailable ? {
                    reply_to: entry.replySnapshot.message_id,
                    reply_preview: entry.replySnapshot
                  } : {};
                  row = entry.community ? {
                    id: entry.rowId,
                    community_id: entry.community.id,
                    sender_id: currentUser.id,
                    content: entry.content,
                    media_url: entry.mediaUrl
                  } : _objectSpread({
                    id: entry.rowId,
                    sender_id: currentUser.id,
                    receiver_id: entry.recipient.id,
                    content: entry.content,
                    media_url: entry.mediaUrl
                  }, replyFields);
                  runInsert = payload => supabase.from(table).insert(payload).select(insertedMessageSelect(entry)).single();
                  _context125.n = 10;
                  return runInsert(row);
                case 10:
                  result = _context125.v;
                  if (!(result.error && Object.keys(replyFields).length && isMissingMigrationObject(result.error))) {
                    _context125.n = 12;
                    break;
                  }
                  replyColumnsAvailable = false;
                  _context125.n = 11;
                  return runInsert(_objectSpread(_objectSpread({}, row), {}, {
                    reply_to: undefined,
                    reply_preview: undefined
                  }));
                case 11:
                  result = _context125.v;
                case 12:
                  if (!(((_result$error = result.error) === null || _result$error === void 0 ? void 0 : _result$error.code) === "23505")) {
                    _context125.n = 14;
                    break;
                  }
                  _context125.n = 13;
                  return supabase.from(table).select(insertedMessageSelect(entry)).eq("id", entry.rowId).maybeSingle();
                case 13:
                  landed = _context125.v;
                  if (!(!landed.error && landed.data)) {
                    _context125.n = 14;
                    break;
                  }
                  return _context125.a(2, landed.data);
                case 14:
                  if (!result.error) {
                    _context125.n = 15;
                    break;
                  }
                  throw result.error;
                case 15:
                  return _context125.a(2, result.data);
              }
            }, _callee123, null, [[3, 5]]);
          }));
          return _deliverMessage.apply(this, arguments);
        }
        function pruneFailedSends() {
          var _iterator38 = _createForOfIteratorHelper(failedSends),
            _step38;
          try {
            for (_iterator38.s(); !(_step38 = _iterator38.n()).done;) {
              var _step38$value = _slicedToArray(_step38.value, 2),
                pendingId = _step38$value[0],
                entry = _step38$value[1];
              if (entry.loadId !== conversationLoadId) failedSends.delete(pendingId);
            }
          } catch (err) {
            _iterator38.e(err);
          } finally {
            _iterator38.f();
          }
        }

        /* A send we gave up on can still land after the timeout. When that row arrives
           from the server, the "not delivered" ghost goes with it. */
        function dropLandedSend(message) {
          if (!(message !== null && message !== void 0 && message.id)) return;
          var pendingId = `pending-${message.id}`;
          if (!failedSends.delete(pendingId)) return;
          displayedMessages = displayedMessages.filter(existing => existing.id !== pendingId);
        }
        var MAX_OUTBOX_ATTEMPTS = 3;
        var outboxFlushInFlight = false;
        var outboxFlushAgain = false;
        function noopKeepAlive() {}
        function outboxSnapshot(entry) {
          return {
            rowId: entry.rowId,
            kind: entry.community ? "community" : "direct",
            recipientId: entry.recipient ? entry.recipient.id : "",
            communityId: entry.community ? entry.community.id : "",
            content: entry.content || "",
            mediaUrl: entry.mediaUrl || "",
            file: entry.file || null,
            viewOnce: Boolean(entry.viewOnce),
            replySnapshot: entry.replySnapshot || null,
            createdAt: entry.createdAt || new Date().toISOString(),
            savedAt: Date.now(),
            attempts: entry.attempts || 0
          };
        }
        function queueOutbox(_x78) {
          return _queueOutbox.apply(this, arguments);
        }
        function _queueOutbox() {
          _queueOutbox = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee124(entry) {
            var _t91;
            return _regenerator().w(function (_context126) {
              while (1) switch (_context126.p = _context126.n) {
                case 0:
                  _context126.p = 0;
                  _context126.n = 1;
                  return savePending(outboxSnapshot(entry));
                case 1:
                  return _context126.a(2, true);
                case 2:
                  _context126.p = 2;
                  _t91 = _context126.v;
                  console.error("Could not queue the message for retry:", _t91);
                  return _context126.a(2, false);
              }
            }, _callee124, null, [[0, 2]]);
          }));
          return _queueOutbox.apply(this, arguments);
        }
        function entryFromPending(pending) {
          var recipient = pending.kind === "direct" && pending.recipientId ? allStudents.find(student => student.id === pending.recipientId) || {
            id: pending.recipientId
          } : null;
          var community = pending.kind === "community" && pending.communityId ? {
            id: pending.communityId
          } : null;
          return {
            rowId: pending.rowId,
            recipient,
            community,
            content: pending.content,
            mediaUrl: pending.mediaUrl || null,
            file: pending.file || null,
            viewOnce: Boolean(pending.viewOnce),
            replySnapshot: pending.replySnapshot || null
          };
        }

        /* Re-send everything the queue holds, oldest first, without touching the
           composer. One run is in flight at a time; a trigger that lands mid-run is
           absorbed by one trailing re-check. After MAX_OUTBOX_ATTEMPTS automatic
           failures an entry is left for the manual tap, so a persistently rejected send
           cannot cause a retry storm. The existing 23505 re-read keeps every attempt
           idempotent, so a queued send can never double-deliver. */
        function flushOutbox() {
          return _flushOutbox.apply(this, arguments);
        }
        function _flushOutbox() {
          _flushOutbox = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee125() {
            var resent, anotherPass, pendingList, _iterator63, _step63, _loop14, _ret2, _t93;
            return _regenerator().w(function (_context128) {
              while (1) switch (_context128.p = _context128.n) {
                case 0:
                  if (!outboxFlushInFlight) {
                    _context128.n = 1;
                    break;
                  }
                  outboxFlushAgain = true;
                  return _context128.a(2);
                case 1:
                  if (!(!currentUser || !supabase || !navigator.onLine || isServiceRestrictedMode())) {
                    _context128.n = 2;
                    break;
                  }
                  return _context128.a(2);
                case 2:
                  outboxFlushInFlight = true;
                  resent = 0;
                  _context128.p = 3;
                  anotherPass = true;
                case 4:
                  if (!anotherPass) {
                    _context128.n = 16;
                    break;
                  }
                  anotherPass = false;
                  _context128.n = 5;
                  return listPending();
                case 5:
                  pendingList = _context128.v;
                  _iterator63 = _createForOfIteratorHelper(pendingList);
                  _context128.p = 6;
                  _loop14 = /*#__PURE__*/_regenerator().m(function _loop14() {
                    var pending, delivered, previous, isOpenDirect, isOpenCommunity, _t92;
                    return _regenerator().w(function (_context127) {
                      while (1) switch (_context127.p = _context127.n) {
                        case 0:
                          pending = _step63.value;
                          if (!outboxFlushAgain) {
                            _context127.n = 1;
                            break;
                          }
                          outboxFlushAgain = false;
                          anotherPass = true;
                          return _context127.a(2, 0);
                        case 1:
                          if (!((pending.attempts || 0) >= MAX_OUTBOX_ATTEMPTS)) {
                            _context127.n = 2;
                            break;
                          }
                          return _context127.a(2, 1);
                        case 2:
                          _context127.p = 2;
                          _context127.n = 3;
                          return deliverMessage(entryFromPending(pending), noopKeepAlive);
                        case 3:
                          delivered = _context127.v;
                          _context127.n = 4;
                          return clearPending(pending.rowId).catch(() => {});
                        case 4:
                          failedSends.delete(`pending-${pending.rowId}`);
                          if (pending.kind === "community") {
                            applyGroupMessage(delivered);
                          } else if (pending.recipientId) {
                            previous = latestByStudent.get(pending.recipientId);
                            latestByStudent.set(pending.recipientId, {
                              latest: delivered,
                              unread: (previous === null || previous === void 0 ? void 0 : previous.unread) || 0
                            });
                          }
                          isOpenDirect = pending.kind === "direct" && (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) === pending.recipientId;
                          isOpenCommunity = pending.kind === "community" && (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) === pending.communityId;
                          if (isOpenDirect || isOpenCommunity) {
                            displayedMessages = displayedMessages.filter(message => message.id !== `pending-${pending.rowId}` && message.id !== delivered.id);
                            renderMessages(mergeCurrentMessages([delivered]), true);
                          }
                          renderStudents();
                          if (pending.kind === "direct" && pending.recipientId) {
                            void announcePush(supabase, {
                              toUser: pending.recipientId,
                              title: (currentUser === null || currentUser === void 0 ? void 0 : currentUser.username) || "Campus Connect",
                              text: messageNotificationPreview(pending.content, pending.file, pending.mediaUrl),
                              thread: pending.recipientId
                            });
                          }
                          resent += 1;
                          _context127.n = 7;
                          break;
                        case 5:
                          _context127.p = 5;
                          _t92 = _context127.v;
                          if (!(isNetworkError(_t92) || isServiceRestrictedError(_t92) || isServiceRestrictedMode() || !navigator.onLine)) {
                            _context127.n = 6;
                            break;
                          }
                          return _context127.a(2, {
                            v: void 0
                          });
                        case 6:
                          _context127.n = 7;
                          return bumpAttempts(pending.rowId).catch(() => {});
                        case 7:
                          return _context127.a(2);
                      }
                    }, _loop14, null, [[2, 5]]);
                  });
                  _iterator63.s();
                case 7:
                  if ((_step63 = _iterator63.n()).done) {
                    _context128.n = 12;
                    break;
                  }
                  return _context128.d(_regeneratorValues(_loop14()), 8);
                case 8:
                  _ret2 = _context128.v;
                  if (!(_ret2 === 0)) {
                    _context128.n = 9;
                    break;
                  }
                  return _context128.a(3, 12);
                case 9:
                  if (!(_ret2 === 1)) {
                    _context128.n = 10;
                    break;
                  }
                  return _context128.a(3, 11);
                case 10:
                  if (!_ret2) {
                    _context128.n = 11;
                    break;
                  }
                  return _context128.a(2, _ret2.v);
                case 11:
                  _context128.n = 7;
                  break;
                case 12:
                  _context128.n = 14;
                  break;
                case 13:
                  _context128.p = 13;
                  _t93 = _context128.v;
                  _iterator63.e(_t93);
                case 14:
                  _context128.p = 14;
                  _iterator63.f();
                  return _context128.f(14);
                case 15:
                  _context128.n = 4;
                  break;
                case 16:
                  _context128.p = 16;
                  outboxFlushInFlight = false;
                  return _context128.f(16);
                case 17:
                  if (resent === 1) showNotice(translate("Re-sent your message."));else if (resent > 1) showNotice(translate("Re-sent {n} messages.").split("{n}").join(String(resent)));
                case 18:
                  return _context128.a(2);
              }
            }, _callee125, null, [[6, 13, 14, 15], [3,, 16, 17]]);
          }));
          return _flushOutbox.apply(this, arguments);
        }
        /* Show a queued send that the automatic retry gave up on, so a message typed
           before the app was put away is still visible and tappable when the chat is
           next opened — not silently lost. Only an at-cap entry gets a ghost; while it
           is still under the retry cap the flush handles it quietly in the background. */
        function seedQueuedMessages() {
          return _seedQueuedMessages.apply(this, arguments);
        }
        function _seedQueuedMessages() {
          _seedQueuedMessages = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee126() {
            var pendingList, mine, loadId, recipient, community, ghosts, _iterator64, _step64, _loop15, _t94, _t95;
            return _regenerator().w(function (_context130) {
              while (1) switch (_context130.p = _context130.n) {
                case 0:
                  if (currentUser) {
                    _context130.n = 1;
                    break;
                  }
                  return _context130.a(2);
                case 1:
                  _context130.p = 1;
                  _context130.n = 2;
                  return listPending();
                case 2:
                  pendingList = _context130.v;
                  _context130.n = 4;
                  break;
                case 3:
                  _context130.p = 3;
                  _t94 = _context130.v;
                  return _context130.a(2);
                case 4:
                  mine = pendingList.filter(pending => activeStudent && pending.kind === "direct" && pending.recipientId === activeStudent.id || activeCommunity && pending.kind === "community" && pending.communityId === activeCommunity.id);
                  if (mine.length) {
                    _context130.n = 5;
                    break;
                  }
                  return _context130.a(2);
                case 5:
                  loadId = conversationLoadId;
                  recipient = activeStudent;
                  community = activeCommunity;
                  ghosts = 0;
                  _iterator64 = _createForOfIteratorHelper(mine);
                  _context130.p = 6;
                  _loop15 = /*#__PURE__*/_regenerator().m(function _loop15() {
                    var pending, pendingId, _pending$file;
                    return _regenerator().w(function (_context129) {
                      while (1) switch (_context129.n) {
                        case 0:
                          pending = _step64.value;
                          pendingId = `pending-${pending.rowId}`;
                          if (!failedSends.has(pendingId)) {
                            failedSends.set(pendingId, {
                              pendingId,
                              rowId: pending.rowId,
                              recipient,
                              community,
                              content: pending.content,
                              file: pending.file || null,
                              mediaUrl: pending.mediaUrl || null,
                              replySnapshot: pending.replySnapshot || null,
                              loadId,
                              attempts: pending.attempts || 0,
                              isCurrentConversation: () => loadId === conversationLoadId && (recipient ? activeStudent && activeStudent.id === recipient.id : activeCommunity && activeCommunity.id === community.id)
                            });
                          }
                          if (!displayedMessages.some(message => message.id === pendingId)) {
                            displayedMessages.push({
                              id: pendingId,
                              sender_id: currentUser.id,
                              receiver_id: recipient ? recipient.id : null,
                              content: pending.content || (pending.file ? "📎 Attachment queued" : ""),
                              media_url: pending.mediaUrl || null,
                              created_at: pending.createdAt,
                              reply_preview: pending.replySnapshot || null,
                              view_once_mime_type: pending.viewOnce ? ((_pending$file = pending.file) === null || _pending$file === void 0 ? void 0 : _pending$file.type) || "" : "",
                              pending: (pending.attempts || 0) < MAX_OUTBOX_ATTEMPTS,
                              failed: (pending.attempts || 0) >= MAX_OUTBOX_ATTEMPTS
                            });
                            ghosts += 1;
                          }
                        case 1:
                          return _context129.a(2);
                      }
                    }, _loop15);
                  });
                  _iterator64.s();
                case 7:
                  if ((_step64 = _iterator64.n()).done) {
                    _context130.n = 9;
                    break;
                  }
                  return _context130.d(_regeneratorValues(_loop15()), 8);
                case 8:
                  _context130.n = 7;
                  break;
                case 9:
                  _context130.n = 11;
                  break;
                case 10:
                  _context130.p = 10;
                  _t95 = _context130.v;
                  _iterator64.e(_t95);
                case 11:
                  _context130.p = 11;
                  _iterator64.f();
                  return _context130.f(11);
                case 12:
                  if (ghosts) renderMessages(displayedMessages, true);
                case 13:
                  return _context130.a(2);
              }
            }, _callee126, null, [[6, 10, 11, 12], [1, 3]]);
          }));
          return _seedQueuedMessages.apply(this, arguments);
        }
        function attemptSend(_x79) {
          return _attemptSend.apply(this, arguments);
        }
        function _attemptSend() {
          _attemptSend = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee127(entry) {
            var queued, data, previous, _t96, _t97;
            return _regenerator().w(function (_context131) {
              while (1) switch (_context131.p = _context131.n) {
                case 0:
                  failedSends.set(entry.pendingId, entry);
                  pruneFailedSends();
                  _t96 = entry.alreadyQueued;
                  if (_t96) {
                    _context131.n = 2;
                    break;
                  }
                  _context131.n = 1;
                  return queueOutbox(entry);
                case 1:
                  _t96 = _context131.v;
                case 2:
                  queued = _t96;
                  if (queued) {
                    elements.messageInput.value = "";
                    elements.mediaInput.value = "";
                    resetVoiceMessage();
                    elements.messageInput.style.height = "";
                    elements.sendButton.disabled = false;
                    syncComposer();
                  }
                  if (navigator.onLine) {
                    _context131.n = 3;
                    break;
                  }
                  if (queued) {
                    patchDisplayedMessage(entry.pendingId, {
                      pending: true,
                      failed: false
                    });
                    showNotice(translate("Queued — will send when you're back online."));
                  } else {
                    patchDisplayedMessage(entry.pendingId, {
                      pending: false,
                      failed: true
                    });
                    showNotice("Could not save this message offline. Keep it in the box and try again.", true);
                  }
                  elements.sendButton.disabled = false;
                  syncComposer();
                  return _context131.a(2);
                case 3:
                  showNotice(entry.file && !entry.mediaUrl ? translate("Uploading attachment...") : translate("Sending..."));
                  _context131.p = 4;
                  _context131.n = 5;
                  return withSendDeadline(keepAlive => deliverMessage(entry, keepAlive));
                case 5:
                  data = _context131.v;
                  failedSends.delete(entry.pendingId);
                  _context131.n = 6;
                  return clearPending(entry.rowId).catch(() => {});
                case 6:
                  if (entry.replySource && pendingReply === entry.replySource) clearPendingReply();
                  if (entry.community) applyGroupMessage(data);
                  /* The receiver's phone only rings if their app is shut, and it is the
                     server that does the ringing — see supabase/functions/send-push. */
                  if (entry.recipient) {
                    void announcePush(supabase, {
                      toUser: entry.recipient.id,
                      title: (currentUser === null || currentUser === void 0 ? void 0 : currentUser.username) || "Campus Connect",
                      text: messageNotificationPreview(entry.content, entry.file, entry.mediaUrl),
                      thread: entry.recipient.id
                    });
                  }
                  if (entry.isCurrentConversation()) {
                    elements.messageInput.value = "";
                    elements.mediaInput.value = "";
                    resetVoiceMessage();
                    elements.messageInput.style.height = "";
                    renderMessages([...displayedMessages.filter(message => message.id !== entry.pendingId && message.id !== data.id), data], true);
                  }
                  if (entry.recipient) {
                    previous = latestByStudent.get(entry.recipient.id);
                    latestByStudent.set(entry.recipient.id, {
                      latest: data,
                      unread: (previous === null || previous === void 0 ? void 0 : previous.unread) || 0
                    });
                    renderStudents();
                  }
                  showNotice("");
                  _context131.n = 8;
                  break;
                case 7:
                  _context131.p = 7;
                  _t97 = _context131.v;
                  console.error("Could not send message:", _t97);
                  if (entry.isCurrentConversation()) {
                    patchDisplayedMessage(entry.pendingId, {
                      pending: false,
                      failed: true
                    });
                  }
                  if (isNetworkError(_t97) || isServiceRestrictedError(_t97)) {
                    showNotice(translate("Message saved on this phone. Tap to retry when Campus Connect is available."));
                  } else {
                    showNotice(!navigator.onLine ? translate("Queued — will send when you're back online.") : (_t97 === null || _t97 === void 0 ? void 0 : _t97.name) === "TimeoutError" ? translate("Message not delivered. Tap it to send again.") : `${translate("Message not delivered")}: ${_t97.message}. ${translate("Tap it to send again.")}`, true);
                  }
                case 8:
                  _context131.p = 8;
                  elements.sendButton.disabled = false;
                  syncComposer();
                  if (entry.isCurrentConversation()) elements.messageInput.focus();
                  return _context131.f(8);
                case 9:
                  return _context131.a(2);
              }
            }, _callee127, null, [[4, 7, 8, 9]]);
          }));
          return _attemptSend.apply(this, arguments);
        }
        function retryFailedSend(_x80) {
          return _retryFailedSend.apply(this, arguments);
        }
        function _retryFailedSend() {
          _retryFailedSend = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee128(pendingId) {
            var entry;
            return _regenerator().w(function (_context132) {
              while (1) switch (_context132.n) {
                case 0:
                  entry = failedSends.get(pendingId);
                  if (entry) {
                    _context132.n = 1;
                    break;
                  }
                  return _context132.a(2);
                case 1:
                  if (entry.isCurrentConversation()) {
                    _context132.n = 2;
                    break;
                  }
                  showNotice(translate("Open this chat again to send the message."), true);
                  return _context132.a(2);
                case 2:
                  patchDisplayedMessage(pendingId, {
                    pending: true,
                    failed: false
                  });
                  _context132.n = 3;
                  return attemptSend(entry);
                case 3:
                  return _context132.a(2);
              }
            }, _callee128);
          }));
          return _retryFailedSend.apply(this, arguments);
        }
        function sendMessage(_x81) {
          return _sendMessage.apply(this, arguments);
        }
        function _sendMessage() {
          _sendMessage = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee130(event) {
            var recipient, community, content, files, file, viewOnceTake, sendContent, _iterator65, _step65, selected, replySource, replySnapshot, loadId, isCurrentConversation, batch, pendingRows, queuedEntries, _iterator66, _step66, entry, concurrency, nextEntry, _t98, _t99, _t100;
            return _regenerator().w(function (_context134) {
              while (1) switch (_context134.p = _context134.n) {
                case 0:
                  event.preventDefault();
                  recipient = activeStudent;
                  community = activeCommunity;
                  if (!((community === null || community === void 0 ? void 0 : community.kind) === "channel" && community.owner_id !== currentUser.id)) {
                    _context134.n = 1;
                    break;
                  }
                  showNotice("Only channel owners can publish messages.", true);
                  return _context134.a(2);
                case 1:
                  content = elements.messageInput.value.trim();
                  files = recordedVoiceFile ? [recordedVoiceFile] : Array.from(elements.mediaInput.files || []);
                  file = files[0] || null;
                  if (!(recordedVoiceFile && files.length > 0 && elements.mediaInput.files.length > 0)) {
                    _context134.n = 2;
                    break;
                  }
                  showNotice("Send the voice message or attached file separately.", true);
                  return _context134.a(2);
                case 2:
                  if (!(!content && !files.length)) {
                    _context134.n = 3;
                    break;
                  }
                  return _context134.a(2);
                case 3:
                  if (!(!recipient && !community)) {
                    _context134.n = 4;
                    break;
                  }
                  showNotice("Open a chat on the left before sending a message.", true);
                  return _context134.a(2);
                case 4:
                  viewOnceTake = pendingViewOnce && Boolean(file);
                  if (!(viewOnceTake && files.length > 1)) {
                    _context134.n = 5;
                    break;
                  }
                  showNotice(translate("Choose one photo or video for view-once."), true);
                  return _context134.a(2);
                case 5:
                  pendingViewOnce = false;
                  if (!(viewOnceTake && !(file.type.startsWith("image/") || file.type.startsWith("video/") || isImageUrl(file.name) || isVideoUrl(file.name)))) {
                    _context134.n = 6;
                    break;
                  }
                  showNotice(translate("View-once media must be a photo or video."), true);
                  syncComposer();
                  return _context134.a(2);
                case 6:
                  sendContent = viewOnceTake ? VIEW_ONCE_MARK + content : content;
                  if (!(sendContent.length > 5000)) {
                    _context134.n = 7;
                    break;
                  }
                  showNotice("Messages must be 5,000 characters or fewer.", true);
                  return _context134.a(2);
                case 7:
                  if (!files.length) {
                    _context134.n = 17;
                    break;
                  }
                  _context134.p = 8;
                  _iterator65 = _createForOfIteratorHelper(files);
                  _context134.p = 9;
                  _iterator65.s();
                case 10:
                  if ((_step65 = _iterator65.n()).done) {
                    _context134.n = 12;
                    break;
                  }
                  selected = _step65.value;
                  _context134.n = 11;
                  return validateCampusMedia(selected, {
                    knownDurationSeconds: selected.durationSeconds
                  });
                case 11:
                  _context134.n = 10;
                  break;
                case 12:
                  _context134.n = 14;
                  break;
                case 13:
                  _context134.p = 13;
                  _t98 = _context134.v;
                  _iterator65.e(_t98);
                case 14:
                  _context134.p = 14;
                  _iterator65.f();
                  return _context134.f(14);
                case 15:
                  _context134.n = 17;
                  break;
                case 16:
                  _context134.p = 16;
                  _t99 = _context134.v;
                  showNotice(_t99.message, true);
                  return _context134.a(2);
                case 17:
                  if (confirmContentWarning(content, file)) {
                    _context134.n = 18;
                    break;
                  }
                  return _context134.a(2);
                case 18:
                  // The message is on its way: stop the "typing…" line instead of letting it
                  // sit for another three seconds.
                  chatActivity === null || chatActivity === void 0 || chatActivity.setActivity("");
                  replySource = pendingReply;
                  replySnapshot = replyPreviewFrom(pendingReply);
                  loadId = conversationLoadId;
                  isCurrentConversation = () => loadId === conversationLoadId && (recipient ? (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) === recipient.id : (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) === community.id);
                  batch = (files.length ? files : [null]).map((selected, index) => {
                    var rowId = crypto.randomUUID();
                    return {
                      pendingId: `pending-${rowId}`,
                      rowId,
                      recipient,
                      community,
                      content: index === 0 ? sendContent : "",
                      file: selected,
                      viewOnce: viewOnceTake,
                      mediaUrl: null,
                      createdAt: new Date(Date.now() + index).toISOString(),
                      replySource: index === 0 ? replySource : null,
                      replySnapshot: index === 0 ? replySnapshot : null,
                      loadId,
                      isCurrentConversation
                    };
                  });
                  if (isCurrentConversation()) {
                    pendingRows = batch.map((entry, index) => {
                      var _entry$file;
                      return {
                        id: entry.pendingId,
                        sender_id: currentUser.id,
                        receiver_id: recipient === null || recipient === void 0 ? void 0 : recipient.id,
                        content: entry.content || (entry.file ? "📎 Uploading attachment…" : ""),
                        media_url: null,
                        view_once_mime_type: entry.viewOnce ? ((_entry$file = entry.file) === null || _entry$file === void 0 ? void 0 : _entry$file.type) || "" : "",
                        created_at: entry.createdAt,
                        reply_preview: index === 0 ? replySnapshot : null,
                        pending: true
                      };
                    });
                    renderMessages([...displayedMessages, ...pendingRows], true);
                  }
                  queuedEntries = [];
                  _iterator66 = _createForOfIteratorHelper(batch);
                  _context134.p = 19;
                  _iterator66.s();
                case 20:
                  if ((_step66 = _iterator66.n()).done) {
                    _context134.n = 25;
                    break;
                  }
                  entry = _step66.value;
                  _context134.n = 21;
                  return queueOutbox(entry);
                case 21:
                  if (_context134.v) {
                    _context134.n = 23;
                    break;
                  }
                  _context134.n = 22;
                  return Promise.all(queuedEntries.map(queued => clearPending(queued.rowId).catch(() => {})));
                case 22:
                  displayedMessages = displayedMessages.filter(message => !queuedEntries.some(queued => message.id === queued.pendingId) && !batch.some(candidate => message.id === candidate.pendingId));
                  renderMessages(displayedMessages, false);
                  showNotice("Could not save the selected media for sending. Keep this chat open and try again.", true);
                  return _context134.a(2);
                case 23:
                  queuedEntries.push(_objectSpread(_objectSpread({}, entry), {}, {
                    alreadyQueued: true
                  }));
                case 24:
                  _context134.n = 20;
                  break;
                case 25:
                  _context134.n = 27;
                  break;
                case 26:
                  _context134.p = 26;
                  _t100 = _context134.v;
                  _iterator66.e(_t100);
                case 27:
                  _context134.p = 27;
                  _iterator66.f();
                  return _context134.f(27);
                case 28:
                  concurrency = Math.min(3, queuedEntries.length);
                  nextEntry = 0;
                  _context134.n = 29;
                  return Promise.all(Array.from({
                    length: concurrency
                  }, /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee129() {
                    var entry;
                    return _regenerator().w(function (_context133) {
                      while (1) switch (_context133.n) {
                        case 0:
                          if (!(nextEntry < queuedEntries.length)) {
                            _context133.n = 2;
                            break;
                          }
                          entry = queuedEntries[nextEntry++];
                          _context133.n = 1;
                          return attemptSend(entry);
                        case 1:
                          _context133.n = 0;
                          break;
                        case 2:
                          return _context133.a(2);
                      }
                    }, _callee129);
                  }))));
                case 29:
                  return _context134.a(2);
              }
            }, _callee130, null, [[19, 26, 27, 28], [9, 13, 14, 15], [8, 16]]);
          }));
          return _sendMessage.apply(this, arguments);
        }
        function formatClock(ms) {
          var seconds = Math.max(0, Math.floor(ms / 1000));
          return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
        }
        function buildRecorderBars() {
          if (recWave.childElementCount) return;
          for (var index = 0; index < RECORDER_BAR_COUNT; index += 1) {
            recWave.appendChild(document.createElement("i"));
          }
        }
        function stopLiveWave() {
          if (recorderRaf) window.cancelAnimationFrame(recorderRaf);
          recorderRaf = undefined;
          recorderAnalyser = undefined;
          /* One context per recording, closed with the recording. A context left open
             keeps the phone's audio pipeline awake between takes, and the next clip
             then carries whatever the speaker was still doing. */
          if (recorderContext) {
            recorderContext.close().catch(() => {});
            recorderContext = undefined;
          }
        }
        function startLiveWave(stream) {
          buildRecorderBars();
          recWave.classList.add("live");
          var bars = [...recWave.children];
          bars.forEach(bar => {
            bar.style.height = "18%";
          });
          try {
            var AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            var ctx = new AudioCtx();
            recorderContext = ctx;
            var source = ctx.createMediaStreamSource(stream);
            var analyser = ctx.createAnalyser();
            analyser.fftSize = 128;
            source.connect(analyser);
            recorderAnalyser = analyser;
            var data = new Uint8Array(analyser.frequencyBinCount);
            var tick = () => {
              if (!recorderAnalyser) return;
              recorderAnalyser.getByteFrequencyData(data);
              var step = Math.max(1, Math.floor(data.length / bars.length));
              for (var i = 0; i < bars.length; i += 1) {
                var value = data[i * step] || 0;
                bars[i].style.height = `${Math.max(12, Math.min(100, value / 255 * 120))}%`;
              }
              recorderRaf = window.requestAnimationFrame(tick);
            };
            tick();
          } catch (error) {
            console.error("Live waveform unavailable:", error);
          }
        }
        function showRecorder(mode) {
          voiceRecorderMode = mode;
          chatActivity === null || chatActivity === void 0 || chatActivity.setActivity(mode === "recording" ? "recording" : "");
          buildRecorderBars();
          recWave.classList.toggle("live", mode === "recording");
          voiceRecorder.hidden = false;
          elements.messageForm.style.display = "none";
          emojiPicker.style.display = "none";
          recPlay.classList.toggle("mode-recording", mode === "recording");
          recPlay.classList.toggle("mode-review", mode === "review");
          recPlay.classList.remove("playing");
          recPlay.classList.toggle("review", mode === "review");
          recPlay.setAttribute("aria-label", mode === "review" ? "Play recording" : "Stop recording");
          sendVoiceButton.disabled = mode !== "review";
          if (mode === "recording") {
            recTimer.textContent = "0:00";
            [...recWave.children].forEach(bar => {
              bar.style.height = "18%";
            });
          }
        }
        function hideRecorder() {
          voiceRecorderMode = "hidden";
          chatActivity === null || chatActivity === void 0 || chatActivity.setActivity("");
          stopLiveWave();
          if (voicePreviewAudio) {
            voicePreviewAudio.pause();
            voicePreviewAudio = undefined;
          }
          if (voicePreviewUrl) {
            try {
              URL.revokeObjectURL(voicePreviewUrl);
            } catch (_unused29) {/* ignore */}
            voicePreviewUrl = undefined;
          }
          voiceRecorder.hidden = true;
          elements.messageForm.style.display = "";
          emojiPicker.style.display = "";
          recPlay.classList.remove("review", "mode-recording", "mode-review", "playing");
          sendVoiceButton.disabled = false;
        }
        function resetVoiceMessage() {
          window.clearInterval(recordingTimer);
          recordingTimer = undefined;
          // The microphone track belongs to the session's warm stream: keep it
          // alive so iOS does not re-prompt on the next recording or call.
          recordingStream = undefined;
          mediaRecorder = undefined;
          recordingChunks = [];
          recordedVoiceFile = undefined;
          recordingStartedAt = undefined;
          hideRecorder();
          syncComposer();
          startRecordingButton.disabled = !currentUser || !activeStudent && (!activeCommunity || activeCommunity.kind === "channel" && activeCommunity.owner_id !== currentUser.id);
        }
        function startVoiceRecording() {
          return _startVoiceRecording.apply(this, arguments);
        }
        function _startVoiceRecording() {
          _startVoiceRecording = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee131() {
            var _navigator$mediaDevic5;
            var mimeType, recorder, _t101;
            return _regenerator().w(function (_context135) {
              while (1) switch (_context135.p = _context135.n) {
                case 0:
                  if (!(!currentUser || !activeStudent && !activeCommunity || mediaRecorder)) {
                    _context135.n = 1;
                    break;
                  }
                  return _context135.a(2);
                case 1:
                  if (!(!((_navigator$mediaDevic5 = navigator.mediaDevices) !== null && _navigator$mediaDevic5 !== void 0 && _navigator$mediaDevic5.getUserMedia) || !window.MediaRecorder)) {
                    _context135.n = 2;
                    break;
                  }
                  showNotice("Voice recording is not supported in this browser. Try a current browser over HTTPS.", true);
                  return _context135.a(2);
                case 2:
                  _context135.p = 2;
                  _context135.n = 3;
                  return grantRecordingAudio();
                case 3:
                  recordingStream = _context135.v;
                  mimeType = ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/mp4"].find(type => typeof MediaRecorder.isTypeSupported === "function" && MediaRecorder.isTypeSupported(type));
                  recorder = new MediaRecorder(recordingStream, mimeType ? {
                    mimeType
                  } : undefined);
                  mediaRecorder = recorder;
                  recordingChunks = [];
                  recorder.addEventListener("dataavailable", event => {
                    if (event.data.size) recordingChunks.push(event.data);
                  });
                  recorder.addEventListener("error", event => {
                    var _event$error;
                    console.error("Voice recording failed:", event.error);
                    showNotice(`Voice recording failed: ${((_event$error = event.error) === null || _event$error === void 0 ? void 0 : _event$error.message) || "microphone error"}`, true);
                    resetVoiceMessage();
                  });
                  recorder.addEventListener("stop", () => {
                    if (mediaRecorder !== recorder) return;
                    // Warm stream keeps the mic track alive for the next recording or call.
                    recordingStream = undefined;
                    window.clearInterval(recordingTimer);
                    recordingTimer = undefined;
                    var durationMs = recordingStartedAt ? Date.now() - recordingStartedAt : 0;
                    var blob = new Blob(recordingChunks, {
                      type: recorder.mimeType || "audio/webm"
                    });
                    if (!blob.size) {
                      showNotice("The voice message was empty. Check your microphone and try again.", true);
                      resetVoiceMessage();
                      return;
                    }
                    var extension = recorder.mimeType.includes("ogg") ? "ogg" : recorder.mimeType.includes("mp4") ? "m4a" : "webm";
                    recordedVoiceFile = new File([blob], `voice-message-${Date.now()}.${extension}`, {
                      type: recorder.mimeType || "audio/webm"
                    });
                    // The clip's own header has no length, but the stopwatch does.
                    recordedVoiceFile.durationSeconds = durationMs / 1000;
                    enterReviewMode(blob, durationMs);
                    syncComposer();
                  });
                  recorder.start();
                  recordingStartedAt = Date.now();
                  showRecorder("recording");
                  startLiveWave(recordingStream);
                  recordingTimer = window.setInterval(() => {
                    var elapsed = Date.now() - recordingStartedAt;
                    recTimer.textContent = formatClock(elapsed);
                    if (elapsed >= MAX_RECORDING_MS && recorder.state === "recording") {
                      showNotice("Voice messages are limited to 10 minutes.");
                      recorder.stop();
                    }
                  }, 250);
                  _context135.n = 5;
                  break;
                case 4:
                  _context135.p = 4;
                  _t101 = _context135.v;
                  console.error("Could not start voice recording:", _t101);
                  resetVoiceMessage();
                  // A refused permission must not stay "warm": recording has to ask again
                  // so a change made in the phone settings takes effect.
                  if ((_t101 === null || _t101 === void 0 ? void 0 : _t101.name) === "NotAllowedError") stopWarmStream();
                  showNotice(`Could not record the voice message: ${permissionHint(_t101)}`, true);
                case 5:
                  return _context135.a(2);
              }
            }, _callee131, null, [[2, 4]]);
          }));
          return _startVoiceRecording.apply(this, arguments);
        }
        function enterReviewMode(blob, durationMs) {
          stopLiveWave();
          showRecorder("review");
          recTimer.textContent = formatClock(durationMs);
          // Freeze a plausible waveform for the recorded clip.
          var bars = [...recWave.children];
          bars.forEach((bar, index) => {
            var seed = Math.sin(index * 12.9898) * 43758.5453;
            var height = 22 + (seed - Math.floor(seed)) * 70;
            bar.style.height = `${height}%`;
          });
          var url = URL.createObjectURL(blob);
          voicePreviewUrl = url;
          voicePreviewAudio = new Audio(url);
          voicePreviewAudio.addEventListener("ended", () => {
            pauseIconState();
          });
        }
        function pauseIconState() {
          recPlay.classList.remove("playing");
        }
        function toggleVoicePreview() {
          if (!voicePreviewAudio) return;
          if (voicePreviewAudio.paused) {
            void voicePreviewAudio.play();
            recPlay.classList.add("playing");
          } else {
            voicePreviewAudio.pause();
            pauseIconState();
          }
        }
        function stopVoiceRecording() {
          if ((mediaRecorder === null || mediaRecorder === void 0 ? void 0 : mediaRecorder.state) === "recording") mediaRecorder.stop();
        }
        function discardVoiceRecording() {
          resetVoiceMessage();
        }

        // ---- WhatsApp Business style composer ------------------------------

        var ATTACH_ACCEPT = {
          document: ".pdf,.txt,.csv,.rtf,.doc,.docx,.xls,.xlsx,.ppt,.pptx",
          photo: "image/*",
          gif: "image/gif",
          camera: "image/*"
        };
        function insertEmoji(emoji) {
          var _field$selectionStart, _field$selectionEnd;
          var field = elements.messageInput;
          var start = (_field$selectionStart = field.selectionStart) !== null && _field$selectionStart !== void 0 ? _field$selectionStart : field.value.length;
          var end = (_field$selectionEnd = field.selectionEnd) !== null && _field$selectionEnd !== void 0 ? _field$selectionEnd : start;
          field.value = field.value.slice(0, start) + emoji + field.value.slice(end);
          field.focus();
          field.selectionStart = field.selectionEnd = start + emoji.length;
          syncComposer();
        }
        function composerHasContent() {
          return elements.messageInput.value.trim().length > 0 || elements.mediaInput.files.length > 0 || Boolean(recordedVoiceFile);
        }
        function syncComposer() {
          var hasContent = composerHasContent();
          elements.sendButton.hidden = !hasContent;
          if (!mediaRecorder && !recordedVoiceFile) {
            startRecordingButton.hidden = hasContent;
          }
          var pendingHint = document.getElementById("viewOncePendingHint");
          var pendingLabel = document.getElementById("viewOncePendingLabel");
          var selectedFile = elements.mediaInput.files[0];
          if (pendingHint && pendingLabel) {
            pendingHint.hidden = !(pendingViewOnce && selectedFile);
            if (pendingViewOnce && selectedFile) {
              pendingLabel.textContent = translate(selectedFile.type.startsWith("video/") ? "Video set to view once" : "Photo set to view once");
            }
          }
        }
        function closeAttachMenu() {
          attachMenu.hidden = true;
          attachButton.setAttribute("aria-expanded", "false");
        }
        function openFilePicker(kind, options = {}) {
          if (elements.mediaInput.disabled) return;
          closeAttachMenu();
          // Every picker open decides the ghost afresh: a cancelled view-once can
          // never arm a later ordinary photo send.
          pendingViewOnce = Boolean(options.viewOnce);
          elements.mediaInput.accept = options.viewOnce ? "image/*,video/*" : kind === "photo" ? "image/*,video/*" : ATTACH_ACCEPT[kind] || ATTACH_ACCEPT.document;
          elements.mediaInput.multiple = kind === "photo" && !options.viewOnce;
          if (kind === "camera") elements.mediaInput.setAttribute("capture", "environment");else elements.mediaInput.removeAttribute("capture");
          elements.mediaInput.value = "";
          elements.mediaInput.click();
        }
        function appendToMessageInput(text) {
          var current = elements.messageInput.value.trim();
          elements.messageInput.value = current ? `${current}\n${text}` : text;
          syncComposer();
          elements.messageInput.focus();
        }
        function attachCurrentLocation() {
          closeAttachMenu();
          if (!navigator.geolocation) {
            showNotice("This device cannot share a location. Type the place name in the message instead.", true);
            return;
          }
          showNotice("Getting your location…");
          navigator.geolocation.getCurrentPosition(position => {
            var _position$coords = position.coords,
              latitude = _position$coords.latitude,
              longitude = _position$coords.longitude;
            var link = `https://maps.google.com/?q=${latitude.toFixed(6)},${longitude.toFixed(6)}`;
            appendToMessageInput(`📍 ${link}`);
          }, error => {
            showNotice(`Could not get your location: ${error.message}. Allow location access and try again.`, true);
          }, {
            timeout: 12000
          });
        }
        function attachContact() {
          return _attachContact.apply(this, arguments);
        }
        function _attachContact() {
          _attachContact = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee132() {
            var _navigator$contacts;
            var picks, text, _t102;
            return _regenerator().w(function (_context136) {
              while (1) switch (_context136.p = _context136.n) {
                case 0:
                  closeAttachMenu();
                  if (!((_navigator$contacts = navigator.contacts) !== null && _navigator$contacts !== void 0 && _navigator$contacts.select)) {
                    _context136.n = 5;
                    break;
                  }
                  _context136.p = 1;
                  _context136.n = 2;
                  return navigator.contacts.select(["name", "tel"], {
                    multiple: true
                  });
                case 2:
                  picks = _context136.v;
                  if (picks !== null && picks !== void 0 && picks.length) {
                    _context136.n = 3;
                    break;
                  }
                  return _context136.a(2);
                case 3:
                  text = picks.map(contact => {
                    var _contact$name, _contact$tel;
                    var name = ((_contact$name = contact.name) === null || _contact$name === void 0 ? void 0 : _contact$name[0]) || "Contact";
                    var tel = ((_contact$tel = contact.tel) === null || _contact$tel === void 0 ? void 0 : _contact$tel[0]) || "";
                    return tel ? `${name}: ${tel}` : name;
                  }).join("\n");
                  appendToMessageInput(`👤 ${text}`);
                  return _context136.a(2);
                case 4:
                  _context136.p = 4;
                  _t102 = _context136.v;
                  console.warn("Contact picker failed:", _t102);
                case 5:
                  showNotice("This device does not let the app read contacts here. Type the name and number in the message.");
                case 6:
                  return _context136.a(2);
              }
            }, _callee132, null, [[1, 4]]);
          }));
          return _attachContact.apply(this, arguments);
        }
        var STICKER_EMOJI = ["👋", "❤️", "🥰", "😂", "🙌", "🎉", "🫂", "🐻", "🐱", "🐼", "🦊", "⭐", "🌈", "🔥", "💯", "🤗", "🫶", "🌻", "😎", "🥳", "🤩", "💖", "🙏", "👏", "🐸", "🐧", "🍓", "☀️", "🌙", "✨", "💐", "💌"];
        var emojiPickerReady = false;
        function emojiGraphemes(value) {
          var _window$Intl;
          if ((_window$Intl = window.Intl) !== null && _window$Intl !== void 0 && _window$Intl.Segmenter) {
            return [...new Intl.Segmenter(undefined, {
              granularity: "grapheme"
            }).segment(value)].map(part => part.segment);
          }
          return Array.from(value);
        }
        function buildEmojiPicker() {
          if (emojiPickerReady) return;
          emojiPickerReady = true;
          var activeTab = "GIFs";
          var activeCategory = 0;
          var categories = document.createElement("div");
          categories.className = "emoji-category-row";
          var search = document.createElement("input");
          search.type = "search";
          search.className = "emoji-picker-search";
          search.placeholder = translate("Search");
          search.setAttribute("aria-label", translate("Search emoji and stickers"));
          var grid = document.createElement("div");
          grid.className = "emoji-picker-grid";
          var gifPanel = document.createElement("div");
          gifPanel.className = "gif-picker-panel";
          var gifStatus = document.createElement("p");
          gifStatus.className = "gif-picker-status";
          var gifResults = document.createElement("div");
          gifResults.className = "gif-picker-results";
          gifResults.setAttribute("aria-live", "polite");
          var gifAttribution = document.createElement("small");
          gifAttribution.className = "gif-picker-attribution";
          gifAttribution.textContent = translate("Powered by GIPHY");
          gifPanel.append(gifStatus, gifResults, gifAttribution);
          var tabs = document.createElement("div");
          tabs.className = "emoji-picker-tabs";
          var gifCache = new Map();
          var gifSearchTimer;
          var gifSearchSequence = 0;
          var makeGridButton = (glyph, label, action, className = "") => {
            var button = document.createElement("button");
            button.type = "button";
            button.className = `emoji-grid-item ${className}`.trim();
            button.textContent = glyph;
            button.setAttribute("aria-label", label);
            button.title = label;
            button.addEventListener("click", action);
            return button;
          };
          var searchGifs = /*#__PURE__*/function () {
            var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35() {
              var sequence, query, cacheKey, _yield$supabase$funct, data, error, gifs, message, _t25;
              return _regenerator().w(function (_context35) {
                while (1) switch (_context35.p = _context35.n) {
                  case 0:
                    sequence = ++gifSearchSequence;
                    if (!(!supabase || !currentUser)) {
                      _context35.n = 1;
                      break;
                    }
                    gifStatus.textContent = translate("Sign in to search GIFs.");
                    gifResults.replaceChildren();
                    return _context35.a(2);
                  case 1:
                    query = search.value.trim();
                    cacheKey = query.toLocaleLowerCase();
                    if (!gifCache.has(cacheKey)) {
                      _context35.n = 2;
                      break;
                    }
                    renderGifResults(gifCache.get(cacheKey));
                    return _context35.a(2);
                  case 2:
                    gifStatus.textContent = translate("Searching GIFs…");
                    gifResults.replaceChildren();
                    _context35.p = 3;
                    _context35.n = 4;
                    return supabase.functions.invoke("giphy-search", {
                      body: {
                        query,
                        limit: 24
                      }
                    });
                  case 4:
                    _yield$supabase$funct = _context35.v;
                    data = _yield$supabase$funct.data;
                    error = _yield$supabase$funct.error;
                    if (!error) {
                      _context35.n = 5;
                      break;
                    }
                    throw new Error(error.message || translate("GIF search could not load right now."));
                  case 5:
                    gifs = Array.isArray(data === null || data === void 0 ? void 0 : data.gifs) ? data.gifs : [];
                    if (!(sequence !== gifSearchSequence)) {
                      _context35.n = 6;
                      break;
                    }
                    return _context35.a(2);
                  case 6:
                    gifCache.set(cacheKey, gifs);
                    renderGifResults(gifs);
                    _context35.n = 9;
                    break;
                  case 7:
                    _context35.p = 7;
                    _t25 = _context35.v;
                    if (!(sequence !== gifSearchSequence)) {
                      _context35.n = 8;
                      break;
                    }
                    return _context35.a(2);
                  case 8:
                    message = String((_t25 === null || _t25 === void 0 ? void 0 : _t25.message) || "");
                    gifStatus.textContent = /not configured/i.test(message) ? translate("GIF search is not configured yet. Please try again later.") : /429|rate limit|busy/i.test(message) ? translate("GIF search is busy. Try again in a moment.") : translate("GIF search could not load right now.");
                  case 9:
                    return _context35.a(2);
                }
              }, _callee35, null, [[3, 7]]);
            }));
            return function searchGifs() {
              return _ref1.apply(this, arguments);
            };
          }();
          var renderGifResults = gifs => {
            gifResults.replaceChildren();
            gifStatus.textContent = gifs.length ? "" : translate("No GIFs found. Try another search.");
            var _iterator39 = _createForOfIteratorHelper(gifs),
              _step39;
            try {
              var _loop10 = function _loop10() {
                var gif = _step39.value;
                var button = document.createElement("button");
                button.type = "button";
                button.className = "gif-result";
                button.title = gif.title;
                button.setAttribute("aria-label", `${translate("Send GIF")}: ${gif.title}`);
                var image = document.createElement("img");
                image.src = gif.preview;
                image.alt = gif.title;
                image.loading = "lazy";
                button.appendChild(image);
                button.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36() {
                  var response, blob, file, transfer, _t26;
                  return _regenerator().w(function (_context36) {
                    while (1) switch (_context36.p = _context36.n) {
                      case 0:
                        button.disabled = true;
                        gifStatus.textContent = translate("Preparing GIF…");
                        _context36.p = 1;
                        _context36.n = 2;
                        return fetch(gif.media);
                      case 2:
                        response = _context36.v;
                        if (response.ok) {
                          _context36.n = 3;
                          break;
                        }
                        throw new Error(translate("That GIF could not be downloaded. Try another one."));
                      case 3:
                        _context36.n = 4;
                        return response.blob();
                      case 4:
                        blob = _context36.v;
                        file = new File([blob], `campus-connect-${gif.id}.gif`, {
                          type: "image/gif"
                        });
                        transfer = new DataTransfer();
                        transfer.items.add(file);
                        elements.mediaInput.files = transfer.files;
                        pendingViewOnce = false;
                        elements.mediaInput.dispatchEvent(new Event("change", {
                          bubbles: true
                        }));
                        emojiPicker.hidden = true;
                        gifStatus.textContent = "";
                        _context36.n = 6;
                        break;
                      case 5:
                        _context36.p = 5;
                        _t26 = _context36.v;
                        button.disabled = false;
                        gifStatus.textContent = _t26.message || translate("Could not prepare that GIF.");
                      case 6:
                        return _context36.a(2);
                    }
                  }, _callee36, null, [[1, 5]]);
                })));
                gifResults.appendChild(button);
              };
              for (_iterator39.s(); !(_step39 = _iterator39.n()).done;) {
                _loop10();
              }
            } catch (err) {
              _iterator39.e(err);
            } finally {
              _iterator39.f();
            }
          };
          var drawGrid = () => {
            var query = search.value.trim().toLocaleLowerCase();
            categories.hidden = activeTab !== "Emoji" || Boolean(query);
            search.hidden = false;
            search.placeholder = translate(activeTab === "GIFs" ? "Search GIFs" : "Search emoji and stickers");
            grid.hidden = activeTab === "GIFs";
            gifPanel.hidden = activeTab !== "GIFs";
            if (activeTab === "GIFs") {
              window.clearTimeout(gifSearchTimer);
              gifSearchTimer = window.setTimeout(() => void searchGifs(), 250);
            }
            grid.replaceChildren();
            var entries = activeTab === "Stickers" ? STICKER_EMOJI.map(glyph => [glyph, translate("Stickers")]) : activeTab === "Emoji" ? EMOJI_GROUPS.flatMap(([name, glyphs], groupIndex) => (query ? emojiGraphemes(glyphs) : groupIndex === activeCategory ? emojiGraphemes(glyphs) : []).map(glyph => [glyph, name])) : [];
            entries.filter(([glyph, name]) => !query || `${glyph} ${name}`.toLocaleLowerCase().includes(query)).slice(0, 200).forEach(([glyph]) => {
              var isSticker = activeTab === "Stickers";
              grid.appendChild(makeGridButton(glyph, `${isSticker ? translate("Send sticker") : translate("Insert emoji")} ${glyph}`, () => {
                if (!isSticker) {
                  insertEmoji(glyph);
                  return;
                }
                if (elements.messageInput.value.trim()) {
                  insertEmoji(glyph);
                  return;
                }
                elements.messageInput.value = glyph;
                syncComposer();
                emojiPicker.hidden = true;
                elements.messageForm.requestSubmit();
              }, isSticker ? "sticker-choice" : ""));
            });
          };
          EMOJI_GROUPS.forEach(([name, glyphs], index) => {
            var groupIcon = emojiGraphemes(glyphs)[0] || "☺️";
            var button = document.createElement("button");
            button.type = "button";
            button.textContent = groupIcon;
            button.title = translate(name);
            button.setAttribute("aria-label", translate(name));
            button.setAttribute("aria-pressed", String(index === 0));
            button.addEventListener("click", () => {
              activeCategory = index;
              categories.querySelectorAll("button").forEach((item, itemIndex) => item.setAttribute("aria-pressed", String(itemIndex === index)));
              search.value = "";
              drawGrid();
            });
            categories.appendChild(button);
          });
          search.addEventListener("input", drawGrid);
          var _loop11 = function _loop11() {
            var tab = _arr7[_i12];
            var button = document.createElement("button");
            button.type = "button";
            button.textContent = translate(tab);
            button.setAttribute("role", "tab");
            button.setAttribute("aria-selected", String(tab === activeTab));
            button.addEventListener("click", () => {
              activeTab = tab;
              tabs.querySelectorAll("button").forEach(item => item.setAttribute("aria-selected", String(item === button)));
              drawGrid();
            });
            tabs.appendChild(button);
          };
          for (var _i12 = 0, _arr7 = ["Emoji", "GIFs", "Stickers"]; _i12 < _arr7.length; _i12++) {
            _loop11();
          }
          emojiPicker.replaceChildren(categories, search, grid, gifPanel, tabs);
          drawGrid();
        }
        attachButton.addEventListener("click", () => {
          attachMenu.hidden = !attachMenu.hidden;
          attachButton.setAttribute("aria-expanded", String(!attachMenu.hidden));
        });
        document.addEventListener("click", event => {
          if (!attachMenu.hidden && !attachMenu.contains(event.target) && event.target !== attachButton) {
            closeAttachMenu();
          }
        });
        document.getElementById("attach-document").addEventListener("click", () => openFilePicker("document"));
        document.getElementById("attach-photo").addEventListener("click", () => openFilePicker("photo"));
        document.getElementById("attach-gif").addEventListener("click", () => openFilePicker("gif"));
        document.getElementById("attach-camera").addEventListener("click", () => openFilePicker("photo"));
        document.getElementById("attach-location").addEventListener("click", attachCurrentLocation);
        document.getElementById("attach-contact").addEventListener("click", attachContact);
        document.getElementById("attach-poll").addEventListener("click", openPollDialog);
        document.getElementById("attach-view-once").addEventListener("click", openViewOncePicker);
        var pollDialogEl = document.getElementById("pollDialog");
        if (pollDialogEl) {
          document.getElementById("pollAddOption").addEventListener("click", () => {
            var rows = document.getElementById("pollOptions");
            if (rows) addPollOptionRow(rows, "");
          });
          document.getElementById("pollCreate").addEventListener("click", () => {
            void createPollFromDialog();
          });
          document.getElementById("pollCancel").addEventListener("click", () => pollDialogEl.close());
        }
        cameraShortcut.addEventListener("click", () => openFilePicker("camera"));
        emojiToggle.addEventListener("click", () => {
          buildEmojiPicker();
          emojiPicker.hidden = !emojiPicker.hidden;
        });
        chatOptionsButton.addEventListener("click", () => {
          var collapsed = chatHeading.classList.toggle("filters-collapsed");
          chatOptionsButton.setAttribute("aria-expanded", String(!collapsed));
        });
        chatCameraButton.addEventListener("click", () => {
          if (!activeStudent && !activeCommunity) {
            showNotice("Open a chat first, then tap the camera to snap and send.");
            return;
          }
          openFilePicker("camera");
        });
        chatNewButton.addEventListener("click", () => {
          void openNewChatSheet();
        });
        callsAddButton.addEventListener("click", () => {
          toggleCallsPicker(!callsPicker.classList.contains("open"));
        });
        var _iterator40 = _createForOfIteratorHelper(document.querySelectorAll("[data-calls-action]")),
          _step40;
        try {
          var _loop16 = function _loop16() {
            var button = _step40.value;
            button.addEventListener("click", () => {
              var action = button.dataset.callsAction;
              if (action === "call") {
                toggleCallsPicker(true);
              } else if (action === "favorites") {
                if (!favoriteStudentIds.size) {
                  showNotice(translate("No favorite chats yet. Tap a chat in Chats and use the star."));
                }
                toggleCallsPicker(true, true);
              } else if (action === "keypad") {
                syncDial();
                keypadDialog.showModal();
              } else if (action === "schedule") {
                openScheduleDialog();
              }
            });
          };
          for (_iterator40.s(); !(_step40 = _iterator40.n()).done;) {
            _loop16();
          }

          /* Whether this phone will still ring after the app is closed is the one part of
             Calls the student cannot see for himself, so the menu reports what the service
             actually says instead of making a promise. */
        } catch (err) {
          _iterator40.e(err);
        } finally {
          _iterator40.f();
        }
        var callWatchCodeShown = "";
        function refreshCallWatchRow() {
          return _refreshCallWatchRow.apply(this, arguments);
        }
        function _refreshCallWatchRow() {
          _refreshCallWatchRow = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee133() {
            var row, _t103;
            return _regenerator().w(function (_context137) {
              while (1) switch (_context137.n) {
                case 0:
                  if (callWatchButton) {
                    _context137.n = 1;
                    break;
                  }
                  return _context137.a(2);
                case 1:
                  _t103 = callWatchRow;
                  _context137.n = 2;
                  return readCallWatchState();
                case 2:
                  row = _t103(_context137.v, translate);
                  callWatchButton.textContent = row.text;
                  // Four states have a phone screen behind them; the rest can only be reported.
                  callWatchButton.disabled = !row.opens;
                  callWatchCodeShown = row.code;
                  void showCallWatchCrash();
                  return _context137.a(2, row);
              }
            }, _callee133);
          }));
          return _refreshCallWatchRow.apply(this, arguments);
        }
        /* A student cannot show us a logcat, so whatever this phone wrote down about the
           last time it stopped by itself is read here, once, and put in the menu he can
           screenshot. */
        function showCallWatchCrash() {
          return _showCallWatchCrash.apply(this, arguments);
        }
        function _showCallWatchCrash() {
          _showCallWatchCrash = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee134() {
            var line;
            return _regenerator().w(function (_context138) {
              while (1) switch (_context138.n) {
                case 0:
                  if (callCrashLine) {
                    _context138.n = 1;
                    break;
                  }
                  return _context138.a(2);
                case 1:
                  _context138.n = 2;
                  return readCallWatchCrash();
                case 2:
                  line = _context138.v;
                  if (line) {
                    _context138.n = 3;
                    break;
                  }
                  callCrashLine.hidden = true;
                  callCrashLine.textContent = "";
                  return _context138.a(2);
                case 3:
                  callCrashLine.textContent = `${translate("The app stopped on its own once:")} ${line}`;
                  callCrashLine.hidden = false;
                case 4:
                  return _context138.a(2);
              }
            }, _callee134);
          }));
          return _showCallWatchCrash.apply(this, arguments);
        }
        callsMenuButton.addEventListener("click", () => {
          callsMenuDialog.showModal();
          void refreshCallWatchRow();
        });
        if (appBadgeRow && appBadgeButton && appBadgeHint) {
          var hasAppBadge = typeof navigator.setAppBadge === "function";
          var hasBrowserNotifications = !Capacitor.isNativePlatform() && "Notification" in window;
          var canEnableAlerts = hasAppBadge || hasBrowserNotifications;
          appBadgeRow.hidden = !canEnableAlerts;
          appBadgeHint.hidden = !canEnableAlerts;
        }
        appBadgeButton === null || appBadgeButton === void 0 || appBadgeButton.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37() {
          var permission, _t27, _t28;
          return _regenerator().w(function (_context37) {
            while (1) switch (_context37.p = _context37.n) {
              case 0:
                if ("Notification" in window) {
                  _context37.n = 1;
                  break;
                }
                return _context37.a(2);
              case 1:
                _context37.p = 1;
                if (!(Notification.permission === "granted")) {
                  _context37.n = 2;
                  break;
                }
                _t27 = "granted";
                _context37.n = 4;
                break;
              case 2:
                _context37.n = 3;
                return Notification.requestPermission();
              case 3:
                _t27 = _context37.v;
              case 4:
                permission = _t27;
                if (!(permission !== "granted")) {
                  _context37.n = 5;
                  break;
                }
                showNotice(translate("Allow notifications to show the unread count on the app icon."), true);
                return _context37.a(2);
              case 5:
                if (!(typeof navigator.setAppBadge === "function")) {
                  _context37.n = 6;
                  break;
                }
                _context37.n = 6;
                return setMessageBadge(totalUnread());
              case 6:
                showNotice(translate("Message notifications are enabled."));
                _context37.n = 8;
                break;
              case 7:
                _context37.p = 7;
                _t28 = _context37.v;
                console.warn("The app icon unread count could not be enabled:", _t28);
                showNotice(translate("The app icon unread count could not be enabled."), true);
              case 8:
                return _context37.a(2);
            }
          }, _callee37, null, [[1, 7]]);
        })));
        callWatchButton === null || callWatchButton === void 0 || callWatchButton.addEventListener("click", () => {
          void applyCallWatchFix(callWatchCodeShown).then(() => refreshCallWatchRow());
        });
        /* The fix itself happens outside this app, on a screen of the phone's, so the row
           is read again the moment he comes back rather than waiting for him to think of
           opening the menu a second time. */
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible" && callsMenuDialog !== null && callsMenuDialog !== void 0 && callsMenuDialog.open) {
            void refreshCallWatchRow();
          }
        });
        clearCallHistoryButton.addEventListener("click", () => {
          if (!currentUser) return;
          clearCallLog(currentUser.id);
          // Cleared here means cleared everywhere, or the misses walk straight back.
          void callWatchClearMissed();
          callsMenuDialog.close();
          renderCallHistory();
          showNotice(translate("Call history cleared."));
        });
        dialPad.addEventListener("click", event => {
          var key = event.target.closest("button[data-digit]");
          if (!key) return;
          dialDisplay.value += key.dataset.digit;
          syncDial();
        });
        dialDisplay.addEventListener("input", syncDial);
        dialCallLink.addEventListener("click", event => {
          if (!digitsOnly(dialDisplay.value)) {
            event.preventDefault();
            return;
          }
          if (dialMatch) {
            event.preventDefault();
            startDialCall();
          }
        });
        dialFindButton.addEventListener("click", inviteByPhone);
        scheduleCallSaveButton.addEventListener("click", () => {
          var student = allStudents.find(item => item.id === scheduleCallContact.value);
          var at = Date.parse(scheduleCallTime.value);
          if (!student) {
            showNotice(translate("Choose a contact to call."), true);
            return;
          }
          if (!Number.isFinite(at) || at <= Date.now()) {
            showNotice(translate("Pick a time in the future."), true);
            return;
          }
          addScheduledCall(currentUser.id, {
            peerId: student.id,
            peerName: studentName(student),
            mode: "voice",
            at
          });
          scheduleCallDialog.close();
          renderCallHistory();
          showNotice(`${translate("Call reminder set for")} ${formatWhen(at)}.`);
        });
        scheduleCallCancelButton.addEventListener("click", () => scheduleCallDialog.close());
        newChatCloseButton.addEventListener("click", () => newChatDialog.close());
        newChatContactButton.addEventListener("click", () => {
          newChatResult.textContent = translate("Type a name, @username or phone number.");
          newChatSearch.focus();
        });
        newChatGroupButton.addEventListener("click", () => {
          newChatDialog.close();
          openGroupPicker("create");
        });
        chatGroupButton.addEventListener("click", () => openGroupPicker("create"));
        groupCreateCloseButton.addEventListener("click", () => groupCreateDialog.close());
        groupCreateCancelButton.addEventListener("click", () => groupCreateDialog.close());
        groupCreateSaveButton.addEventListener("click", () => void submitGroupPicker());
        groupNameField.addEventListener("input", renderGroupPicked);
        var groupPickerDebounce;
        groupMemberSearch.addEventListener("input", () => {
          window.clearTimeout(groupPickerDebounce);
          var value = groupMemberSearch.value;
          groupPickerDebounce = window.setTimeout(() => renderGroupMemberPicker(value), 160);
        });
        groupInfoCloseButton.addEventListener("click", () => groupInfoDialog.close());
        groupInfoRenameButton.addEventListener("click", () => {
          if (activeCommunity) void renameGroup(activeCommunity);
        });
        groupInfoAddButton.addEventListener("click", () => {
          if (activeCommunity) openGroupPicker("add", activeCommunity);
        });
        groupInfoLeaveButton.addEventListener("click", () => {
          if (activeCommunity) void leaveGroup(activeCommunity);
        });
        groupInfoDeleteButton.addEventListener("click", () => {
          if (activeCommunity) void deleteGroup(activeCommunity);
        });
        elements.chatName.addEventListener("click", () => {
          if (activeCommunity) void openGroupInfo();
        });
        elements.chatStatus.addEventListener("click", () => {
          if (activeCommunity) void openGroupInfo();
        });
        var newChatDebounce;
        newChatSearch.addEventListener("input", () => {
          window.clearTimeout(newChatDebounce);
          var value = newChatSearch.value;
          newChatDebounce = window.setTimeout(() => renderNewChatSheet(value), 160);
        });
        window.addEventListener("campus-connect:call-log-updated", () => {
          if (elements.messaging.classList.contains("show-calls")) renderCallHistory();
          if (activeStudent && !activeCommunity) renderMessages(displayedMessages);
        });
        window.addEventListener("campus-connect:open-chat", event => {
          var _event$detail;
          var peerId = (_event$detail = event.detail) === null || _event$detail === void 0 ? void 0 : _event$detail.peerId;
          if (!peerId) return;
          var student = allStudents.find(item => item.id === peerId);
          if (!student) {
            showNotice(translate("That contact is not on Campus Connect yet."), true);
            return;
          }
          elements.messaging.classList.remove("show-calls");
          setActiveDestination("chats");
          void openConversation(student);
        });
        buildDialKeys();
        function refresh() {
          return _refresh.apply(this, arguments);
        }
        function _refresh() {
          _refresh = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee135({
            refreshProfiles = false
          } = {}) {
            var _yield$loadMessages, messages, hasMore, _yield$loadCommunityM, _messages, _hasMore, _t104;
            return _regenerator().w(function (_context139) {
              while (1) switch (_context139.p = _context139.n) {
                case 0:
                  if (!(isRefreshing || !currentUser)) {
                    _context139.n = 1;
                    break;
                  }
                  return _context139.a(2);
                case 1:
                  isRefreshing = true;
                  _context139.p = 2;
                  _context139.n = 3;
                  return loadStudentsAndConversations({
                    refreshProfiles
                  });
                case 3:
                  if (activeStudent) refreshChatStatus();
                  if (!(activeChatFilter !== "groups" && elements.search.value.trim().length >= 2)) {
                    _context139.n = 5;
                    break;
                  }
                  _context139.n = 4;
                  return searchMembers(elements.search.value.trim(), "conversations", ++searchRequestId);
                case 4:
                  _context139.n = 6;
                  break;
                case 5:
                  if (!(callsSearch.value.trim().length >= 2)) {
                    _context139.n = 6;
                    break;
                  }
                  _context139.n = 6;
                  return searchMembers(callsSearch.value.trim(), "calls", ++searchRequestId);
                case 6:
                  if (!activeStudent) {
                    _context139.n = 8;
                    break;
                  }
                  _context139.n = 7;
                  return loadMessages(activeStudent);
                case 7:
                  _yield$loadMessages = _context139.v;
                  messages = _yield$loadMessages.messages;
                  hasMore = _yield$loadMessages.hasMore;
                  hasOlderMessages = hasMore || displayedMessages.length > messages.length;
                  renderMessages(mergeCurrentMessages(messages));
                  _context139.n = 10;
                  break;
                case 8:
                  if (!activeCommunity) {
                    _context139.n = 10;
                    break;
                  }
                  _context139.n = 9;
                  return loadCommunityMessages(activeCommunity);
                case 9:
                  _yield$loadCommunityM = _context139.v;
                  _messages = _yield$loadCommunityM.messages;
                  _hasMore = _yield$loadCommunityM.hasMore;
                  hasOlderMessages = _hasMore || displayedMessages.length > _messages.length;
                  renderMessages(mergeCurrentMessages(_messages));
                case 10:
                  _context139.n = 12;
                  break;
                case 11:
                  _context139.p = 11;
                  _t104 = _context139.v;
                  console.error("Could not refresh messages:", _t104);
                  showNotice(`Could not refresh messages: ${_t104.message}`, true);
                case 12:
                  _context139.p = 12;
                  isRefreshing = false;
                  return _context139.f(12);
                case 13:
                  return _context139.a(2);
              }
            }, _callee135, null, [[2, 11, 12, 13]]);
          }));
          return _refresh.apply(this, arguments);
        }
        function handleRealtimeMessage(_x82) {
          return _handleRealtimeMessage.apply(this, arguments);
        }
        function _handleRealtimeMessage() {
          _handleRealtimeMessage = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee136(message) {
            var otherId, student, _yield$supabase$from$26, data, error, previous, latest, isIncoming, isOpenConversation, _message$reply_previe2;
            return _regenerator().w(function (_context140) {
              while (1) switch (_context140.n) {
                case 0:
                  dropLandedSend(message);
                  otherId = message.sender_id === currentUser.id ? message.receiver_id : message.sender_id;
                  student = allStudents.find(profile => profile.id === otherId);
                  if (student) {
                    _context140.n = 4;
                    break;
                  }
                  _context140.n = 1;
                  return supabase.from("profiles").select("id, username, full_name, course, avatar_url, contact_email, contact_phone, share_email, share_phone").eq("id", otherId).maybeSingle();
                case 1:
                  _yield$supabase$from$26 = _context140.v;
                  data = _yield$supabase$from$26.data;
                  error = _yield$supabase$from$26.error;
                  if (!error) {
                    _context140.n = 2;
                    break;
                  }
                  throw error;
                case 2:
                  if (data) {
                    _context140.n = 3;
                    break;
                  }
                  return _context140.a(2);
                case 3:
                  student = data;
                  allStudents.push(student);
                case 4:
                  previous = latestByStudent.get(otherId);
                  latest = !previous || message.created_at > previous.latest.created_at ? message : previous.latest;
                  isIncoming = message.receiver_id === currentUser.id;
                  isOpenConversation = (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) === otherId;
                  latestByStudent.set(otherId, {
                    latest,
                    unread: Math.max(0, (previous === null || previous === void 0 ? void 0 : previous.unread) || 0) + (isIncoming && !isOpenConversation ? 1 : 0)
                  });
                  renderStudents();
                  if (isIncoming && !chatOrganize.isMuted(otherId)) {
                    if (typeof navigator.vibrate === "function") {
                      try {
                        navigator.vibrate(isOpenConversation ? [35, 45, 35] : [90, 60, 90]);
                      } catch (_unused45) {/* Haptics are optional on this device. */}
                    }
                    void playMessageTone({
                      gentle: isOpenConversation
                    });
                  }

                  /* A message nobody is looking at still has to reach them. The alert is only
                     raised while the app is hidden so the phone icon picks up the number, and
                     a muted chat keeps its messages to itself. */
                  if (isIncoming && !isOpenConversation && document.visibilityState !== "visible" && !chatOrganize.isMuted(otherId)) {
                    void notifyIncomingMessage({
                      peerId: otherId,
                      title: studentName(student),
                      body: (_message$reply_previe2 = message.reply_preview) !== null && _message$reply_previe2 !== void 0 && _message$reply_previe2.story_id ? `${translate("In reply to your status")}: ${messageSnippet(message)}` : messageSnippet(message),
                      unread: totalUnread()
                    });
                  }
                  if (isOpenConversation) {
                    if (!displayedMessages.some(existing => existing.id === message.id)) {
                      renderMessages(mergeCurrentMessages([message]));
                    }
                    latestByStudent.set(otherId, {
                      latest,
                      unread: 0
                    });
                    renderStudents();
                    if (isIncoming && navigator.onLine) {
                      void supabase.from("messages").update({
                        is_read: true
                      }).eq("id", message.id).then(({
                        error
                      }) => {
                        if (error) console.warn("The new message could not be marked as read:", error);
                      });
                    }
                  }
                case 5:
                  return _context140.a(2);
              }
            }, _callee136);
          }));
          return _handleRealtimeMessage.apply(this, arguments);
        }
        function handleRealtimeCommunityMessage(_x83) {
          return _handleRealtimeCommunityMessage.apply(this, arguments);
        }
        function _handleRealtimeCommunityMessage() {
          _handleRealtimeCommunityMessage = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee137(message) {
            var knownSender, withAvatar;
            return _regenerator().w(function (_context141) {
              while (1) switch (_context141.n) {
                case 0:
                  applyGroupMessage(message);
                  if (message.sender_id !== (currentUser === null || currentUser === void 0 ? void 0 : currentUser.id) && groupById(message.community_id) && !chatOrganize.isMuted(message.community_id)) {
                    if (typeof navigator.vibrate === "function") {
                      try {
                        navigator.vibrate((activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) === message.community_id ? [35, 45, 35] : [90, 60, 90]);
                      } catch (_unused46) {/* Haptics are optional on this device. */}
                    }
                    void playMessageTone({
                      gentle: (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) === message.community_id
                    });
                  }
                  if (!((activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) !== message.community_id)) {
                    _context141.n = 1;
                    break;
                  }
                  return _context141.a(2);
                case 1:
                  knownSender = allStudents.find(profile => profile.id === message.sender_id);
                  withAvatar = _objectSpread(_objectSpread({}, message), {}, {
                    senderAvatar: (knownSender === null || knownSender === void 0 ? void 0 : knownSender.avatar_url) || ""
                  });
                  if (!displayedMessages.some(existing => existing.id === message.id)) {
                    renderMessages(mergeCurrentMessages([withAvatar]));
                  }
                  if ((activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) === message.community_id && navigator.onLine) {
                    void markGroupRead(supabase, message.community_id);
                  }
                case 2:
                  return _context141.a(2);
              }
            }, _callee137);
          }));
          return _handleRealtimeCommunityMessage.apply(this, arguments);
        }
        function subscribeToMessageUpdates() {
          if (isServiceRestrictedMode()) return;
          messagesChannel = supabase.channel(`campus-messages-${currentUser.id}`).on("postgres_changes", {
            event: "INSERT",
            schema: "public",
            table: "messages",
            filter: `receiver_id=eq.${currentUser.id}`
          }, ({
            new: message
          }) => {
            void handleRealtimeMessage(message).catch(error => {
              console.error("Could not process a new message:", error);
            });
          }).on("postgres_changes", {
            event: "INSERT",
            schema: "public",
            table: "messages",
            filter: `sender_id=eq.${currentUser.id}`
          }, ({
            new: message
          }) => {
            void handleRealtimeMessage(message).catch(error => {
              console.error("Could not process a sent message update:", error);
            });
          }).on("postgres_changes", {
            event: "UPDATE",
            schema: "public",
            table: "messages",
            filter: `receiver_id=eq.${currentUser.id}`
          }, ({
            new: message
          }) => {
            handleRealtimeMessageEdit(message);
          }).on("postgres_changes", {
            event: "UPDATE",
            schema: "public",
            table: "messages",
            filter: `sender_id=eq.${currentUser.id}`
          }, ({
            new: message
          }) => {
            handleRealtimeMessageEdit(message);
          }).on("postgres_changes", {
            event: "INSERT",
            schema: "public",
            table: "community_messages"
          }, ({
            new: message
          }) => {
            void handleRealtimeCommunityMessage(message).catch(error => {
              console.error("Could not process a community message:", error);
            });
          }).subscribe(status => {
            var wasConnected = messagesRealtimeConnected;
            messagesRealtimeConnected = status === "SUBSCRIBED";
            if (messagesRealtimeConnected && !wasConnected) void refresh();
          });
        }
        function stopMessageUpdates() {
          messagesRealtimeConnected = false;
          if (!messagesChannel || !supabase) return;
          void supabase.removeChannel(messagesChannel).catch(error => {
            console.error("Could not stop message updates:", error);
          });
          messagesChannel = undefined;
        }
        window.addEventListener("campus-connect:service-restricted", () => {
          stopMessageUpdates();
          showNotice(translate("Showing the chats saved on this phone. Live updates are temporarily unavailable."));
        });
        window.addEventListener("campus-connect:service-restored", () => {
          if (!currentUser) return;
          showNotice(translate("Connection restored."));
          void loadStudentsAndConversations().then(loadCommunitiesSafely).catch(() => {});
          void flushOutbox();
          void refreshOpenConversation();
          if (!callManager) {
            callManager = createCallManager(supabase, currentUser, showNotice);
            renderCallHistory();
            startScheduledCallTimer();
            void refreshNativeMisses();
          }
          void subscribeToMessageUpdates();
          void startCallWatch();
        });
        function refreshOpenConversation() {
          return _refreshOpenConversation.apply(this, arguments);
        }
        function _refreshOpenConversation() {
          _refreshOpenConversation = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee138() {
            var student, community, loadId, _yield$loadMessages2, messages, hasMore, _yield$loadCommunityM2, _messages2, _hasMore2, _t105;
            return _regenerator().w(function (_context142) {
              while (1) switch (_context142.p = _context142.n) {
                case 0:
                  if (!(isServiceRestrictedMode() || isRefreshing || !currentUser || !navigator.onLine || !activeStudent && !activeCommunity)) {
                    _context142.n = 1;
                    break;
                  }
                  return _context142.a(2);
                case 1:
                  student = activeStudent;
                  community = activeCommunity;
                  loadId = conversationLoadId;
                  isRefreshing = true;
                  _context142.p = 2;
                  if (!student) {
                    _context142.n = 5;
                    break;
                  }
                  _context142.n = 3;
                  return loadMessages(student);
                case 3:
                  _yield$loadMessages2 = _context142.v;
                  messages = _yield$loadMessages2.messages;
                  hasMore = _yield$loadMessages2.hasMore;
                  if (!(loadId !== conversationLoadId || (activeStudent === null || activeStudent === void 0 ? void 0 : activeStudent.id) !== student.id)) {
                    _context142.n = 4;
                    break;
                  }
                  return _context142.a(2);
                case 4:
                  hasOlderMessages = hasMore || displayedMessages.length > messages.length;
                  renderMessages(mergeCurrentMessages(messages));
                  _context142.n = 8;
                  break;
                case 5:
                  _context142.n = 6;
                  return loadCommunityMessages(community);
                case 6:
                  _yield$loadCommunityM2 = _context142.v;
                  _messages2 = _yield$loadCommunityM2.messages;
                  _hasMore2 = _yield$loadCommunityM2.hasMore;
                  if (!(loadId !== conversationLoadId || (activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) !== community.id)) {
                    _context142.n = 7;
                    break;
                  }
                  return _context142.a(2);
                case 7:
                  hasOlderMessages = _hasMore2 || displayedMessages.length > _messages2.length;
                  renderMessages(mergeCurrentMessages(_messages2));
                case 8:
                  _context142.n = 10;
                  break;
                case 9:
                  _context142.p = 9;
                  _t105 = _context142.v;
                  /* A polling miss does not replace the readable messages already on
                     screen. Realtime and the next poll can fill the gap later. */
                  console.warn("Could not refresh the open conversation:", _t105);
                case 10:
                  _context142.p = 10;
                  isRefreshing = false;
                  return _context142.f(10);
                case 11:
                  return _context142.a(2);
              }
            }, _callee138, null, [[2, 9, 10, 11]]);
          }));
          return _refreshOpenConversation.apply(this, arguments);
        } // A "SUBSCRIBED" realtime channel only proves the socket opened, not that the
        // database is publishing changes. Keep polling so chats still update when
        // realtime is silently unavailable.
        function startMessageRefreshTimers() {
          if (!refreshTimer) {
            refreshTimer = window.setInterval(() => {
              if (isServiceRestrictedMode() || !navigator.onLine || document.visibilityState !== "visible") return;
              void updateLastSeen();
              void loadStudentsAndConversations({
                refreshProfiles: true
              }).catch(error => {
                console.error("Could not refresh student presence:", error);
                showNotice(`Could not refresh student presence: ${error.message}`, true);
              });
            }, REFRESH_INTERVAL_MS);
          }
          if (!messagesPollTimer) {
            messagesPollTimer = window.setInterval(() => {
              if (isServiceRestrictedMode() || !navigator.onLine || document.visibilityState !== "visible") return;
              void refreshOpenConversation();
            }, MESSAGE_POLL_INTERVAL_MS);
          }
        }
        function renderThemeLabel(dark) {
          elements.themeToggle.textContent = translate(dark ? "☀️ Day Mode" : "🌙 Night Mode");
          elements.themeToggle.setAttribute("aria-pressed", String(dark));
        }
        function applyTheme() {
          renderThemeLabel(initializeTheme(renderThemeLabel));
        }
        function toggleTheme() {
          renderThemeLabel(toggleThemeMode());
          /* Every palette has a day and a night side, so switching modes has to
             repaint the chat and the colour cards with it. */
          if (chatPanel !== null && chatPanel !== void 0 && chatPanel.hasAttribute("data-chat-theme")) refreshChatTheme();else renderColourSwatches();
        }
        function initialize() {
          return _initialize.apply(this, arguments);
        }
        function _initialize() {
          _initialize = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee145() {
            var _yield$__vitePreload, _yield$__vitePreload2, _yield$__vitePreload3, boot, staffRolePromise, bottomNav, _iterator67, _step67, control, organizePromise, savedFavorites, savedInvites, openChatForPeer, wokenCallSaid, announceWokenCall, wokenParams, handleNativeLaunchTarget, reason, _t106;
            return _regenerator().w(function (_context149) {
              while (1) switch (_context149.p = _context149.n) {
                case 0:
                  applyTheme();
                  applyAccessMode();
                  _context149.p = 1;
                  _context149.n = 2;
                  return __vitePreload(() => module.import('./supabase-legacy-BcOfJ_FC.js').then(n => n.h), false              ? __VITE_PRELOAD__ : void 0);
                case 2:
                  _yield$__vitePreload = _context149.v;
                  supabase = _yield$__vitePreload.supabase;
                  _context149.n = 3;
                  return __vitePreload(() => module.import('./media-legacy-CsLexFXB.js'), false              ? __VITE_PRELOAD__ : void 0);
                case 3:
                  _yield$__vitePreload2 = _context149.v;
                  uploadCampusMedia = _yield$__vitePreload2.uploadCampusMedia;
                  validateCampusMedia = _yield$__vitePreload2.validateCampusMedia;
                  prepareImageForUpload = _yield$__vitePreload2.prepareImageForUpload;
                  _context149.n = 4;
                  return __vitePreload(() => module.import('./video-convert-legacy-eykUqbHt.js'), false              ? __VITE_PRELOAD__ : void 0);
                case 4:
                  _yield$__vitePreload3 = _context149.v;
                  prepareVideoForUpload = _yield$__vitePreload3.prepareVideoForUpload;
                  clearPreloadRetry();
                  _context149.n = 5;
                  return resolveBootUser(supabase);
                case 5:
                  boot = _context149.v;
                  if (!(boot.error && !boot.user && navigator.onLine)) {
                    _context149.n = 6;
                    break;
                  }
                  throw boot.error;
                case 6:
                  currentUser = boot.user;
                  applyAccessMode();
                  setOfflineBanner(boot.offline);
                  if (!sendMembersToBulletin(currentUser)) {
                    _context149.n = 7;
                    break;
                  }
                  return _context149.a(2);
                case 7:
                  renderInvitePanel();
                  void updateLastSeen();
                  /* The staff role is one round trip and the screens behind it have no
                     reason to stand still while it lands: it flies on its own and hands
                     the staff tools over the moment it arrives. */
                  staffRolePromise = loadMyStaffRole().catch(() => {});
                  staffRolePromise.then(() => {
                    void ensureStaffAccess();
                  });
                  bottomNav = document.querySelector(".bottom-nav");
                  bottomNav.hidden = !currentUser;
                  if (currentUser) {
                    _context149.n = 8;
                    break;
                  }
                  if (window.location.hash === "#calls") {
                    window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
                  }
                  showNotice("You need an account to chat.");
                  renderEmptyMessage("Sign in to Campus Connect to message your friends.", true);
                  elements.conversationList.replaceChildren();
                  chatFilterButtons.find(button => button.dataset.chatFilter === "groups").disabled = true;
                  _iterator67 = _createForOfIteratorHelper(elements.communityForm.elements);
                  try {
                    for (_iterator67.s(); !(_step67 = _iterator67.n()).done;) {
                      control = _step67.value;
                      control.disabled = true;
                    }
                  } catch (err) {
                    _iterator67.e(err);
                  } finally {
                    _iterator67.f();
                  }
                  elements.communitiesList.textContent = "Sign in to discover or create groups and channels.";
                  return _context149.a(2);
                case 8:
                  appLock === null || appLock === void 0 || appLock.destroy();
                  _context149.n = 9;
                  return runUiStep("app lock", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee139() {
                    return _regenerator().w(function (_context143) {
                      while (1) switch (_context143.n) {
                        case 0:
                          appLock = initializeAppLock(document.getElementById("biometric-lock-toggle"), currentUser.id);
                        case 1:
                          return _context143.a(2);
                      }
                    }, _callee139);
                  })));
                case 9:
                  document.getElementById("biometric-lock-toggle").hidden = false;

                  /* Archived, muted and locked chats have to be known before the list
                     paints, otherwise a hidden chat flashes on screen for a moment. That
                     rule stands - but the reading of those settings starts here beside
                     the list's own round trips, and the list waits for it before it
                     paints, instead of the whole boot waiting for it before the list
                     even asked for anything. */
                  organizePromise = chatOrganize.load().catch(error => {
                    reportPartialLoadFailure("your chat settings", error);
                  });
                  favoriteStorageKey = `campus-favorite-chats:${currentUser.id}`;
                  try {
                    savedFavorites = JSON.parse(localStorage.getItem(favoriteStorageKey) || "[]");
                    if (Array.isArray(savedFavorites) && savedFavorites.every(id => typeof id === "string")) {
                      favoriteStudentIds = new Set(savedFavorites);
                    }
                  } catch (error) {
                    console.error("Could not load favorite chats:", error);
                    showNotice(`Could not load favorite chats: ${error.message}`, true);
                  }
                  pendingChatInviteStorageKey = `campus-pending-chat-invites:${currentUser.id}`;
                  pendingChatInviteIds = new Set();
                  try {
                    savedInvites = JSON.parse(localStorage.getItem(pendingChatInviteStorageKey) || "[]");
                    if (Array.isArray(savedInvites) && savedInvites.every(id => typeof id === "string")) {
                      pendingChatInviteIds = new Set(savedInvites);
                    }
                  } catch (error) {
                    console.error("Could not load pending chat invitations:", error);
                    showNotice(`Could not load pending chat invitations: ${error.message}`, true);
                  }
                  if (window.location.hash === "#calls") {
                    elements.messaging.classList.add("show-calls");
                    setActiveDestination("calls");
                    renderCallHistory();
                  }
                  startMessageRefreshTimers();
                  _context149.n = 10;
                  return runUiStep("conversation list", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee140() {
                    return _regenerator().w(function (_context144) {
                      while (1) switch (_context144.n) {
                        case 0:
                          _context144.n = 1;
                          return loadStudentsAndConversations({
                            organizeReady: organizePromise,
                            staffReady: staffRolePromise
                          });
                        case 1:
                          refreshChatTheme();
                        case 2:
                          return _context144.a(2);
                      }
                    }, _callee140);
                  })));
                case 10:
                  void loadCommunitiesSafely();
                  void flushOutbox();
                  /* The found-document row belongs in the same list, so it is read on the
                     same pass and never blocks the chats a student came here to open. */
                  void refreshFoundChats();
                  void loadNavProfilePhoto();
                  applyRequestedChatFilter();
                  _context149.n = 11;
                  return runUiStep("calls and live message updates", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee142() {
                    return _regenerator().w(function (_context146) {
                      while (1) switch (_context146.n) {
                        case 0:
                          if (!isServiceRestrictedMode()) {
                            _context146.n = 1;
                            break;
                          }
                          return _context146.a(2);
                        case 1:
                          _context146.n = 2;
                          return Promise.all([_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee141() {
                            return _regenerator().w(function (_context145) {
                              while (1) switch (_context145.n) {
                                case 0:
                                  callManager = createCallManager(supabase, currentUser, showNotice);
                                  renderCallHistory();
                                  startScheduledCallTimer();
                                  void refreshNativeMisses();
                                case 1:
                                  return _context145.a(2);
                              }
                            }, _callee141);
                          }))(), subscribeToMessageUpdates()]);
                        case 2:
                          return _context146.a(2);
                      }
                    }, _callee142);
                  })));
                case 11:
                  /* Asked here rather than on first launch so the prompt appears while the
                     student is actually looking at the chats. */
                  void askNotificationPermission();
                  /* Push is the half that keeps working once the app is shut. When a
                     notification is tapped the list is simply re-read, because the phone
                     may have missed several messages while it was asleep. */
                  /* Until a Firebase project exists, the APK carries its own listener with
                     no WebView in it. This is the hand-off that lets a call still ring
                     after the student swipes the app away - and the menu row that tells him
                     whether it actually worked on his phone. */
                  if (!isServiceRestrictedMode()) {
                    void startCallWatch();
                    void refreshCallWatchRow();
                  }
                  /* Both kinds of alert name the person it came from, so an alert that was
                     tapped opens that conversation instead of dropping the student back on
                     the list. */
                  openChatForPeer = peerId => {
                    if (!/^[0-9a-f-]{36}$/i.test(String(peerId || ""))) return;
                    var params = new URLSearchParams(window.location.search);
                    params.set("chat", peerId);
                    window.history.replaceState({}, document.title, `${window.location.pathname}?${params.toString()}`);
                    void openInvitedChat();
                  };
                  if (!isServiceRestrictedMode()) void registerPush(supabase, data => {
                    if ((data === null || data === void 0 ? void 0 : data.kind) === "message" && !data.notification_action && document.visibilityState === "visible" && Capacitor.getPlatform() === "ios" && data.from && !activeStudent && !activeCommunity) {
                      void notifyIncomingMessage({
                        peerId: data.from,
                        title: data.title || "Campus Connect",
                        body: data.text || translate("You have a new message."),
                        unread: totalUnread()
                      });
                    }
                    if (currentUser && !activeStudent && !activeCommunity) {
                      void loadStudentsAndConversations().catch(() => {});
                    }
                    if ((data === null || data === void 0 ? void 0 : data.kind) === "call") {
                      /* A live offer on this very phone needs no notice - the ringing
                         dialog is already up, and "call them back" would contradict it. */
                      // An accepted incoming call should open over the caller's
                      // conversation. The old ordering returned for a live offer
                      // before opening that chat, leaving the call detached from
                      // the place where the user can keep messaging.
                      if (peerId) openChatForPeer(peerId);
                      if (callManager !== null && callManager !== void 0 && callManager.hasLiveOffer()) return;
                      /* A phone that wakes from a push cannot answer a call that was
                         offered a minute ago, so the honest move is to put the two of
                         them in the chat and say what happened. */
                      showNotice(translate("They called while this phone was away from the app. Call them back."), true);
                      openChatForPeer(data.from || data.thread);
                      return;
                    }
                    if (!activeStudent && !activeCommunity) openChatForPeer((data === null || data === void 0 ? void 0 : data.from) || (data === null || data === void 0 ? void 0 : data.thread));
                  }).then(result => {
                    /* Push and the Android watch are two ways of saying the same thing, so
                       the moment Firebase proves it holds this phone the watch is told to
                       stop speaking. Nothing changes while push is missing. */
                    void markCallWatchPush(result);
                  });
                  renderInvitePanel();
                  /* Tapping a chat's own alert should open that conversation rather than
                     drop the student back on the list. */
                  void watchNotificationChatTap(openChatForPeer);
                  /* A ringing alert wakes the phone carrying the call it woke him for, and
                     until now nothing on this page ever asked for it: the watch handed the
                     name over, the page dropped it, and only a link shaped ?call=<id> -
                     which the APK never builds - said anything. So a phone woken to a call
                     that had already gone came back to a silent chat list. Both ways in
                     now land the same way, and only once. */
                  wokenCallSaid = false;
                  announceWokenCall = (callId, peerId) => {
                    if (!callId || wokenCallSaid) return;
                    var checkCallWake = () => {
                      /* Only speak once this page has actually reached the signalling
                         table - otherwise a slow load announces a call one second
                         before its own ringing dialog shows up for it. */
                      if (!(callManager !== null && callManager !== void 0 && callManager.heardFromSignaling())) {
                        window.setTimeout(checkCallWake, 1500);
                        return;
                      }
                      if (callManager !== null && callManager !== void 0 && callManager.hasLiveOffer()) return;
                      /* An Answer tap on the lock screen is a promise to connect this
                         exact call. Wait for its offer instead of dropping into the
                         chat after five seconds while the call page is still starting. */
                      if (callManager !== null && callManager !== void 0 && callManager.hasPendingAnswerTarget(callId)) {
                        window.setTimeout(checkCallWake, 1500);
                        return;
                      }
                      wokenCallSaid = true;
                      showNotice(translate("They called while this phone was away from the app. Call them back."), true);
                    };
                    window.setTimeout(checkCallWake, 5000);
                  };
                  wokenParams = new URLSearchParams(window.location.search);
                  announceWokenCall(wokenParams.get("call"), wokenParams.get("peer"));
                  handleNativeLaunchTarget = () => callWatchLaunchTarget().then(woken => {
                    announceWokenCall(woken.callId, woken.peerId);
                    if (woken.chatPeerId) openChatForPeer(woken.chatPeerId);
                  });
                  void handleNativeLaunchTarget();
                  void __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee143() {
                    var _yield$module$import$, App;
                    return _regenerator().w(function (_context147) {
                      while (1) switch (_context147.n) {
                        case 0:
                          _context147.n = 1;
                          return module.import('./supabase-legacy-BcOfJ_FC.js').then(n => n.g);
                        case 1:
                          _yield$module$import$ = _context147.v;
                          App = _yield$module$import$.App;
                          return _context147.a(2, {
                            App
                          });
                      }
                    }, _callee143);
                  })), false              ? __VITE_PRELOAD__ : void 0).then(({
                    App
                  }) => App.addListener("appStateChange", ({
                    isActive
                  }) => {
                    if (isActive) void handleNativeLaunchTarget();
                  })).catch(() => {});
                  _context149.n = 12;
                  return runUiStep("chat invitation", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee144() {
                    return _regenerator().w(function (_context148) {
                      while (1) switch (_context148.n) {
                        case 0:
                          _context148.n = 1;
                          return openInvitedChat();
                        case 1:
                          return _context148.a(2);
                      }
                    }, _callee144);
                  })));
                case 12:
                  void updateLastSeen();
                  _context149.n = 14;
                  break;
                case 13:
                  _context149.p = 13;
                  _t106 = _context149.v;
                  console.error("Could not initialize messaging:", _t106);
                  reason = _t106.message || "Could not connect to Campus Connect.";
                  showNotice(reason, true);
                  renderEmptyMessage(`Messaging could not connect: ${reason}`);
                  if (currentUser) {
                    void loadStudentsAndConversations().then(loadCommunitiesSafely).catch(() => {});
                  }
                case 14:
                  return _context149.a(2);
              }
            }, _callee145, null, [[1, 13]]);
          }));
          return _initialize.apply(this, arguments);
        }
        window.addEventListener("offline", () => {
          showNotice(translate("You appear to be offline. Showing saved chats and messages."));
          if (currentUser && !activeStudent && !activeCommunity) {
            restoreOfflineChats();
          }
        });
        window.addEventListener("online", () => {
          if (!currentUser || isServiceRestrictedMode()) return;
          showNotice("");
          void loadStudentsAndConversations().catch(() => {});
          if (activeStudent || activeCommunity) {
            void refreshOpenConversation();
          }
          void flushOutbox();
        });
        elements.search.addEventListener("input", () => {
          if (activeChatFilter === "groups") {
            renderCommunities();
          } else {
            students = allStudents;
            renderStudents();
            var query = normalizeMemberSearch(elements.search.value);
            if (query.length >= 2 || genderSearch.value) {
              scheduleMemberSearch(query, "conversations");
            } else {
              searchRequestId += 1;
            }
          }
        });
        document.getElementById("conversation-search-form").addEventListener("submit", event => {
          event.preventDefault();
          var query = normalizeMemberSearch(elements.search.value);
          elements.search.value = query;
          if (activeChatFilter === "groups") {
            renderCommunities();
          } else if (query || genderSearch.value) {
            window.clearTimeout(searchDebounceTimer);
            void searchMembers(query, "conversations", ++searchRequestId);
          } else {
            searchRequestId += 1;
            students = allStudents;
            renderStudents();
          }
        });
        genderSearch.addEventListener("change", () => {
          var query = normalizeMemberSearch(elements.search.value);
          if (query.length >= 2 || genderSearch.value) {
            window.clearTimeout(searchDebounceTimer);
            void searchMembers(query, "conversations", ++searchRequestId);
          } else {
            searchRequestId += 1;
            students = allStudents;
            renderStudents();
          }
        });
        callsGenderSearch.addEventListener("change", () => {
          var query = normalizeMemberSearch(callsSearch.value);
          if (query.length >= 2 || callsGenderSearch.value) {
            window.clearTimeout(searchDebounceTimer);
            void searchMembers(query, "calls", ++searchRequestId);
          } else {
            searchRequestId += 1;
            renderCallDirectory(visibleCallContacts());
          }
        });
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible" && currentUser) {
            void updateLastSeen();
            void refresh({
              refreshProfiles: true
            });
            void flushOutbox();
          }
        });
        callsSearch.addEventListener("input", () => {
          var query = normalizeMemberSearch(callsSearch.value);
          if (query.length >= 2 || callsGenderSearch.value) {
            scheduleMemberSearch(query, "calls");
          } else {
            searchRequestId += 1;
            renderCallDirectory(visibleCallContacts());
          }
        });
        function selectChatFilter(_x84) {
          return _selectChatFilter.apply(this, arguments);
        }
        function _selectChatFilter() {
          _selectChatFilter = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee146(button) {
            var showGroups, _t107;
            return _regenerator().w(function (_context150) {
              while (1) switch (_context150.p = _context150.n) {
                case 0:
                  activeChatFilter = button.dataset.chatFilter;
                  chatFilterButtons.forEach(filterButton => {
                    filterButton.setAttribute("aria-pressed", String(filterButton === button));
                  });
                  showGroups = activeChatFilter === "groups";
                  /* The Groups tab keeps the discover panel, but my own groups stay in the
                     list above it: a group you are already in belongs where you look for a
                     conversation, not behind a search. */
                  elements.communityPanel.classList.toggle("hidden", !showGroups);
                  elements.search.placeholder = translate(showGroups ? "Search groups and channels..." : "Search members and universities...");
                  elements.search.setAttribute("aria-label", translate(showGroups ? "Search groups and channels" : "Search members by name, username, or university."));
                  elements.search.value = "";
                  searchRequestId += 1;
                  students = allStudents;
                  renderStudents();
                  if (!showGroups) {
                    _context150.n = 4;
                    break;
                  }
                  _context150.p = 1;
                  _context150.n = 2;
                  return loadCommunities();
                case 2:
                  _context150.n = 4;
                  break;
                case 3:
                  _context150.p = 3;
                  _t107 = _context150.v;
                  console.error("Could not load groups and channels:", _t107);
                  elements.communityNotice.textContent = `Could not load communities: ${_t107.message}`;
                  elements.communityNotice.classList.add("error");
                case 4:
                  return _context150.a(2);
              }
            }, _callee146, null, [[1, 3]]);
          }));
          return _selectChatFilter.apply(this, arguments);
        }
        chatFilterButtons.forEach(button => {
          button.addEventListener("click", () => selectChatFilter(button));
        });

        // The Profile tab links straight to a filter, so honour it when the page loads.
        function applyRequestedChatFilter() {
          var params = new URLSearchParams(window.location.search);
          var wanted = params.get("filter");
          var button = chatFilterButtons.find(item => item.dataset.chatFilter === wanted);
          if (!button || wanted === "all") return;
          params.delete("filter");
          var query = params.toString();
          window.history.replaceState({}, document.title, `${window.location.pathname}${query ? `?${query}` : ""}`);
          void selectChatFilter(button);
        }
        document.addEventListener("campus-connect:language-change", () => {
          applyTheme();
          renderStudents();
          renderCommunities();
          renderCallDirectory(allStudents);
        });
        elements.communityForm.addEventListener("submit", /*#__PURE__*/function () {
          var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38(event) {
            var name, description, kind, button, _yield$supabase$rpc, communityId, error, created, _t29;
            return _regenerator().w(function (_context38) {
              while (1) switch (_context38.p = _context38.n) {
                case 0:
                  event.preventDefault();
                  name = document.getElementById("community-name").value.trim();
                  description = document.getElementById("community-description").value.trim();
                  kind = document.getElementById("community-kind").value;
                  button = document.getElementById("create-community-button");
                  if (!(name.length < 3 || name.length > 80 || description.length > 500)) {
                    _context38.n = 1;
                    break;
                  }
                  elements.communityNotice.textContent = "Names must be 3–80 characters and descriptions no longer than 500.";
                  elements.communityNotice.classList.add("error");
                  return _context38.a(2);
                case 1:
                  button.disabled = true;
                  elements.communityNotice.classList.remove("error");
                  elements.communityNotice.textContent = "Creating...";
                  _context38.p = 2;
                  _context38.n = 3;
                  return supabase.rpc("create_community", {
                    p_name: name,
                    p_description: description,
                    p_kind: kind
                  });
                case 3:
                  _yield$supabase$rpc = _context38.v;
                  communityId = _yield$supabase$rpc.data;
                  error = _yield$supabase$rpc.error;
                  if (!error) {
                    _context38.n = 4;
                    break;
                  }
                  throw error;
                case 4:
                  elements.communityForm.reset();
                  _context38.n = 5;
                  return loadCommunities();
                case 5:
                  created = communities.find(community => community.id === communityId);
                  if (created) {
                    _context38.n = 6;
                    break;
                  }
                  throw new Error("Community was created but is not visible. Refresh and try again.");
                case 6:
                  elements.communityNotice.textContent = "Community created.";
                  _context38.n = 7;
                  return openCommunity(created);
                case 7:
                  _context38.n = 9;
                  break;
                case 8:
                  _context38.p = 8;
                  _t29 = _context38.v;
                  console.error("Could not create community:", _t29);
                  elements.communityNotice.textContent = `Could not create community: ${_t29.message}`;
                  elements.communityNotice.classList.add("error");
                case 9:
                  _context38.p = 9;
                  button.disabled = false;
                  return _context38.f(9);
                case 10:
                  return _context38.a(2);
              }
            }, _callee38, null, [[2, 8, 9, 10]]);
          }));
          return function (_x85) {
            return _ref12.apply(this, arguments);
          };
        }());
        elements.communitiesList.addEventListener("click", /*#__PURE__*/function () {
          var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39(event) {
            var button, community, _yield$supabase$from$8, error, _yield$supabase$from$9, _error2, _t30;
            return _regenerator().w(function (_context39) {
              while (1) switch (_context39.p = _context39.n) {
                case 0:
                  button = event.target.closest("button[data-action]");
                  if (button) {
                    _context39.n = 1;
                    break;
                  }
                  return _context39.a(2);
                case 1:
                  community = communities.find(item => item.id === button.dataset.id);
                  if (community) {
                    _context39.n = 2;
                    break;
                  }
                  return _context39.a(2);
                case 2:
                  button.disabled = true;
                  elements.communityNotice.classList.remove("error");
                  _context39.p = 3;
                  if (!(button.dataset.action === "join")) {
                    _context39.n = 8;
                    break;
                  }
                  _context39.n = 4;
                  return supabase.from("community_members").insert({
                    community_id: community.id,
                    user_id: currentUser.id,
                    role: "member"
                  });
                case 4:
                  _yield$supabase$from$8 = _context39.v;
                  error = _yield$supabase$from$8.error;
                  if (!error) {
                    _context39.n = 5;
                    break;
                  }
                  throw error;
                case 5:
                  _context39.n = 6;
                  return loadCommunities();
                case 6:
                  _context39.n = 7;
                  return openCommunity(community);
                case 7:
                  _context39.n = 13;
                  break;
                case 8:
                  if (!(button.dataset.action === "leave")) {
                    _context39.n = 12;
                    break;
                  }
                  _context39.n = 9;
                  return supabase.from("community_members").delete().eq("community_id", community.id).eq("user_id", currentUser.id);
                case 9:
                  _yield$supabase$from$9 = _context39.v;
                  _error2 = _yield$supabase$from$9.error;
                  if (!_error2) {
                    _context39.n = 10;
                    break;
                  }
                  throw _error2;
                case 10:
                  if ((activeCommunity === null || activeCommunity === void 0 ? void 0 : activeCommunity.id) === community.id) {
                    activeCommunity = null;
                    elements.messaging.classList.remove("chat-open");
                    renderEmptyMessage("You left this community.");
                  }
                  _context39.n = 11;
                  return loadCommunities();
                case 11:
                  _context39.n = 13;
                  break;
                case 12:
                  _context39.n = 13;
                  return openCommunity(community);
                case 13:
                  _context39.n = 15;
                  break;
                case 14:
                  _context39.p = 14;
                  _t30 = _context39.v;
                  console.error("Could not update community membership:", _t30);
                  elements.communityNotice.textContent = `Could not update this community: ${_t30.message}`;
                  elements.communityNotice.classList.add("error");
                case 15:
                  _context39.p = 15;
                  button.disabled = false;
                  return _context39.f(15);
                case 16:
                  return _context39.a(2);
              }
            }, _callee39, null, [[3, 14, 15, 16]]);
          }));
          return function (_x86) {
            return _ref13.apply(this, arguments);
          };
        }());
        callsSearch === null || callsSearch === void 0 || callsSearch.addEventListener("input", () => {
          renderCallDirectory(allStudents);
        });
        document.getElementById("calls-search-form").addEventListener("submit", event => {
          event.preventDefault();
          var query = normalizeMemberSearch(callsSearch.value);
          callsSearch.value = query;
          if (query || genderSearch.value) {
            window.clearTimeout(searchDebounceTimer);
            void searchMembers(query, "calls", ++searchRequestId);
          } else {
            searchRequestId += 1;
            renderCallDirectory(visibleCallContacts());
          }
        });
        document.querySelector('[data-destination="calls"]').addEventListener("click", () => {
          if (!currentUser) {
            window.location.assign("/");
            return;
          }
          elements.messaging.classList.remove("chat-open");
          elements.messaging.classList.add("show-calls");
          setActiveDestination("calls");
          renderCallHistory();
          if (callsPicker.classList.contains("open")) renderCallDirectory(visibleCallContacts());
        });
        document.querySelectorAll(".bottom-nav [data-destination]").forEach(link => {
          link.addEventListener("click", () => {
            if (link.dataset.destination !== "calls") {
              setActiveDestination(link.dataset.destination);
            }
          });
        });
        function setActiveDestination(destination) {
          document.querySelectorAll(".bottom-nav [data-destination]").forEach(link => {
            var active = link.dataset.destination === destination;
            link.classList.toggle("active", active);
            if (link.tagName === "A") {
              if (active) link.setAttribute("aria-current", "page");else link.removeAttribute("aria-current");
            } else {
              link.setAttribute("aria-pressed", String(active));
            }
          });
        }
        elements.messageForm.addEventListener("submit", sendMessage);
        blockChatMemberButton.addEventListener("click", () => {
          if (activeStudent) void toggleBlock(activeStudent);
        });
        startRecordingButton.addEventListener("click", event => {
          event.preventDefault();
          if (startRecordingButton.disabled || mediaRecorder) return;
          void startVoiceRecording();
        });
        startRecordingButton.addEventListener("contextmenu", event => event.preventDefault());
        recPlay.addEventListener("click", () => {
          if (voiceRecorderMode === "recording") stopVoiceRecording();else if (voiceRecorderMode === "review") toggleVoicePreview();
        });
        sendVoiceButton.addEventListener("click", () => {
          if (voiceRecorderMode === "recording") stopVoiceRecording();else elements.messageForm.requestSubmit();
        });
        discardVoiceButton.addEventListener("click", discardVoiceRecording);
        document.getElementById("close-member-profile").addEventListener("click", () => {
          memberProfileDialog.close();
        });
        messageMemberProfileButton.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40() {
          var student;
          return _regenerator().w(function (_context40) {
            while (1) switch (_context40.n) {
              case 0:
                if (memberProfileStudent) {
                  _context40.n = 1;
                  break;
                }
                return _context40.a(2);
              case 1:
                student = memberProfileStudent;
                memberProfileDialog.close();
                _context40.n = 2;
                return openConversation(student);
              case 2:
                return _context40.a(2);
            }
          }, _callee40);
        })));
        copyInviteLinkButton.addEventListener("click", () => {
          void copyLink(buildInviteUrl(currentUser === null || currentUser === void 0 ? void 0 : currentUser.username));
        });
        shareInviteLinkButton.addEventListener("click", () => {
          void shareMyInvite(currentUser === null || currentUser === void 0 ? void 0 : currentUser.username).catch(error => {
            console.error("Could not share the invite link:", error);
            showNotice(`Could not share your invite link: ${error.message}`, true);
          });
        });
        invitePanel.addEventListener("toggle", () => {
          if (!invitePanel.open || !currentUser || inviteQrContainer.childElementCount) return;
          void renderInviteQr(inviteQrContainer, buildInviteUrl(currentUser.username));
        });
        elements.messageInput.addEventListener("keydown", event => {
          if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
            event.preventDefault();
            elements.messageForm.requestSubmit();
          }
        });
        elements.messageInput.addEventListener("input", () => {
          elements.messageInput.style.height = "auto";
          elements.messageInput.style.height = `${Math.min(elements.messageInput.scrollHeight, 130)}px`;
          if (elements.messageInput.value.trim()) chatActivity === null || chatActivity === void 0 || chatActivity.noteTyping();
          syncComposer();
        });
        elements.mediaInput.addEventListener("change", () => {
          var selectedFiles = Array.from(elements.mediaInput.files || []);
          var file = selectedFiles[0];
          if (!pendingViewOnce && selectedFiles.length > 1) {
            showNotice(`${selectedFiles.length} photos/videos selected. Tap send to share them.`);
          }
          if (pendingViewOnce && file) {
            var allowed = file.type.startsWith("image/") || file.type.startsWith("video/") || isImageUrl(file.name) || isVideoUrl(file.name);
            if (!allowed) {
              pendingViewOnce = false;
              elements.mediaInput.value = "";
              showNotice(translate("View-once media must be a photo or video."), true);
            } else {
              showNotice(translate(file.type.startsWith("video/") ? "Video set to view once" : "Photo set to view once"));
            }
          }
          syncComposer();
        });
        elements.mediaInput.addEventListener("cancel", () => {
          pendingViewOnce = false;
          syncComposer();
        });
        (_document$getElementB4 = document.getElementById("viewOncePendingCancel")) === null || _document$getElementB4 === void 0 || _document$getElementB4.addEventListener("click", () => {
          pendingViewOnce = false;
          elements.mediaInput.value = "";
          syncComposer();
        });
        document.getElementById("back-button").addEventListener("click", () => {
          elements.messaging.classList.remove("chat-open");
        });
        elements.themeToggle.addEventListener("click", toggleTheme);
        document.getElementById("logout-button").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee41() {
          var _yield$supabase$auth$, error;
          return _regenerator().w(function (_context41) {
            while (1) switch (_context41.n) {
              case 0:
                if (supabase) {
                  _context41.n = 1;
                  break;
                }
                window.location.assign("/");
                return _context41.a(2);
              case 1:
                _context41.n = 2;
                return forgetPush(supabase);
              case 2:
                _context41.n = 3;
                return stopCallWatch();
              case 3:
                _context41.n = 4;
                return supabase.auth.signOut();
              case 4:
                _yield$supabase$auth$ = _context41.v;
                error = _yield$supabase$auth$.error;
                if (!error) {
                  _context41.n = 5;
                  break;
                }
                console.error("Could not sign out:", error);
                showNotice(`Could not sign out: ${error.message}`, true);
                return _context41.a(2);
              case 5:
                forgetOfflineUser();
                clearUserChatCache(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
                clearUserChatFlags(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
                clearUserChatTheme(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
                clearChatTheme(chatPanel);
                void clearUserSnapshots(currentUser === null || currentUser === void 0 ? void 0 : currentUser.id);
                currentUser = null;
                callManager === null || callManager === void 0 || callManager.dispose();
                stopMessageUpdates();
                appLock === null || appLock === void 0 || appLock.destroy();
                appLock = null;
                window.location.assign("/");
              case 6:
                return _context41.a(2);
            }
          }, _callee41);
        })));
        window.addEventListener("beforeunload", () => {
          window.clearInterval(refreshTimer);
          window.clearInterval(messagesPollTimer);
          window.clearInterval(recordingTimer);
          // The warm stream releases itself on pagehide (media-grant.js).
          callManager === null || callManager === void 0 || callManager.dispose();
          stopMessageUpdates();
        });
        initialize();
      }
    };
  });
})();

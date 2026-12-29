;
(function () {
  function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
  function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
  function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./profile-identity-legacy-MnIfW25i.js', './offline-store-legacy-D-XN_81M.js'], function (exports, module) {
    'use strict';

    var isMissingSchemaObject, readSnapshot, saveSnapshot, snapshotKey;
    return {
      setters: [module => {
        isMissingSchemaObject = module.i;
      }, module => {
        readSnapshot = module.r;
        saveSnapshot = module.a;
        snapshotKey = module.s;
      }],
      execute: function execute() {
        exports({
          a: addCompany,
          b: loadPendingProfile,
          c: clearCompanyDirectory,
          d: syncPendingProfile,
          e: savePendingProfile,
          f: clearPendingProfile,
          i: isCompanyDirectoryMissing,
          l: loadCompanyDirectory,
          m: missingColumnName,
          n: normalizeCompanyName,
          s: searchDirectory
        });
        var DATABASE_NAME = "campus-connect-offline-profile";
        var STORE_NAME = "pending-profiles";
        function openDatabase() {
          return new Promise((resolve, reject) => {
            var request = indexedDB.open(DATABASE_NAME, 1);
            request.onupgradeneeded = () => {
              request.result.createObjectStore(STORE_NAME, {
                keyPath: "userId"
              });
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
            request.onblocked = () => reject(new Error("The offline profile store is blocked by another tab."));
          });
        }
        function withStore(_x, _x2) {
          return _withStore.apply(this, arguments);
        }
        function _withStore() {
          _withStore = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(mode, operation) {
            var database;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.p = _context.n) {
                case 0:
                  _context.n = 1;
                  return openDatabase();
                case 1:
                  database = _context.v;
                  _context.p = 2;
                  _context.n = 3;
                  return new Promise((resolve, reject) => {
                    var transaction = database.transaction(STORE_NAME, mode);
                    var request = operation(transaction.objectStore(STORE_NAME));
                    transaction.oncomplete = () => resolve(request === null || request === void 0 ? void 0 : request.result);
                    transaction.onerror = () => reject(transaction.error);
                    transaction.onabort = () => reject(transaction.error || new Error("The offline profile update could not be saved."));
                  });
                case 3:
                  return _context.a(2, _context.v);
                case 4:
                  _context.p = 4;
                  database.close();
                  return _context.f(4);
                case 5:
                  return _context.a(2);
              }
            }, _callee, null, [[2,, 4, 5]]);
          }));
          return _withStore.apply(this, arguments);
        }
        function savePendingProfile(_x3, _x4, _x5) {
          return _savePendingProfile.apply(this, arguments);
        }
        function _savePendingProfile() {
          _savePendingProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(userId, profile, avatarFile) {
            var existing, _t;
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  if (!avatarFile) {
                    _context2.n = 1;
                    break;
                  }
                  _t = null;
                  _context2.n = 3;
                  break;
                case 1:
                  _context2.n = 2;
                  return loadPendingProfile(userId);
                case 2:
                  _t = _context2.v;
                case 3:
                  existing = _t;
                  return _context2.a(2, withStore("readwrite", store => store.put({
                    userId,
                    profile,
                    avatarFile: avatarFile || (existing === null || existing === void 0 ? void 0 : existing.avatarFile) || null,
                    savedAt: Date.now()
                  })));
              }
            }, _callee2);
          }));
          return _savePendingProfile.apply(this, arguments);
        }
        function loadPendingProfile(userId) {
          return withStore("readonly", store => store.get(userId));
        }
        function clearPendingProfile(userId) {
          return withStore("readwrite", store => store.delete(userId));
        }

        // A queue entry can name columns an un-migrated database does not have yet,
        // so the rejected column is dropped from the payload and the rest is saved.
        // Without this the offline queue never clears and every reconnect fails.
        function missingColumnName(error) {
          var message = String((error === null || error === void 0 ? void 0 : error.message) || "");
          var postgres = /column\s+"?([\w.]+)"?\s+(?:of\s+relation.*)?does not exist/i.exec(message);
          if (postgres) return postgres[1].split(".").pop();
          var postgrest = /find the '?([\w.]+)'? property/i.exec(message);
          return postgrest ? postgrest[1].split(".").pop() : "";
        }
        function syncPendingProfile(_x6, _x7, _x8) {
          return _syncPendingProfile.apply(this, arguments);
        }
        function _syncPendingProfile() {
          _syncPendingProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(supabase, userId, uploadAvatar, onProgress = () => {}) {
            var queued, avatarUrl, payload, result, column, _t2;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  _context3.n = 1;
                  return withStore("readonly", store => store.get(userId));
                case 1:
                  queued = _context3.v;
                  if (queued) {
                    _context3.n = 2;
                    break;
                  }
                  return _context3.a(2, null);
                case 2:
                  if (!queued.avatarFile) {
                    _context3.n = 4;
                    break;
                  }
                  _context3.n = 3;
                  return uploadAvatar(queued.avatarFile, onProgress);
                case 3:
                  _t2 = _context3.v;
                  _context3.n = 5;
                  break;
                case 4:
                  _t2 = queued.profile.avatar_url;
                case 5:
                  avatarUrl = _t2;
                  payload = _objectSpread(_objectSpread({}, queued.profile), {}, {
                    avatar_url: avatarUrl
                  }); // Older builds queued an empty string for an unselected company role.
                  // The database check allows only known roles or NULL, so normalize that
                  // stale offline value before retrying the profile update.
                  if (payload.company_role === "") payload.company_role = null;
                  _context3.n = 6;
                  return supabase.from("profiles").update(payload).eq("id", userId).select().single();
                case 6:
                  result = _context3.v;
                case 7:
                  if (!(result.error && isMissingSchemaObject(result.error))) {
                    _context3.n = 10;
                    break;
                  }
                  column = missingColumnName(result.error);
                  if (!(!column || !(column in payload))) {
                    _context3.n = 8;
                    break;
                  }
                  return _context3.a(3, 10);
                case 8:
                  delete payload[column];
                  _context3.n = 9;
                  return supabase.from("profiles").update(payload).eq("id", userId).select().single();
                case 9:
                  result = _context3.v;
                  _context3.n = 7;
                  break;
                case 10:
                  if (!result.error) {
                    _context3.n = 11;
                    break;
                  }
                  throw result.error;
                case 11:
                  _context3.n = 12;
                  return clearPendingProfile(userId);
                case 12:
                  return _context3.a(2, result.data);
              }
            }, _callee3);
          }));
          return _syncPendingProfile.apply(this, arguments);
        }
        /* The company directory lives in the database (public.companies), so a member
           can name an employer anywhere in the world and search for the people who work
           there. Two rules hold here: an account that has never named a company is not
           filed under somebody else's, and a directory that has not been created yet
           never breaks the page that reads it - it reports the problem and stays quiet. */
        var MISSING_CODES = ["42P01", "42703", "42883", "42501", "PGRST202", "PGRST204", "PGRST205", "PGRST301"];
        var DIRECTORY_TTL_MS = 5 * 60 * 1000;
        var DIRECTORY_SNAPSHOT = snapshotKey("shared", "companies");
        var cache = null;
        var cacheLoadedAt = 0;
        var directoryMissing = false;
        function clearCompanyDirectory() {
          cache = null;
          cacheLoadedAt = 0;
          directoryMissing = false;
        }
        function isCompanyDirectoryMissing() {
          return directoryMissing;
        }
        function isMissingDirectory(error) {
          return MISSING_CODES.includes(String((error === null || error === void 0 ? void 0 : error.code) || "")) || /companies.*(does not exist|not found|relation)|could not find the|schema cache/i.test(String((error === null || error === void 0 ? void 0 : error.message) || ""));
        }
        function normalizeCompanyName(value) {
          return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
        }

        /* One cheap read for the whole directory: it is a list of names, not a table of
           records, and a campus app will never grow it past a few thousand rows. */
        function loadCompanyDirectory(_x9) {
          return _loadCompanyDirectory.apply(this, arguments);
        }
        function _loadCompanyDirectory() {
          _loadCompanyDirectory = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(supabase, {
            force = false
          } = {}) {
            var _yield$supabase$from$, data, error, saved;
            return _regenerator().w(function (_context4) {
              while (1) switch (_context4.n) {
                case 0:
                  if (!(!force && cache && Date.now() - cacheLoadedAt < DIRECTORY_TTL_MS)) {
                    _context4.n = 1;
                    break;
                  }
                  return _context4.a(2, cache);
                case 1:
                  _context4.n = 2;
                  return supabase.from("companies").select("id, name, country, city, industry, website, note").order("name", {
                    ascending: true
                  }).limit(2000);
                case 2:
                  _yield$supabase$from$ = _context4.v;
                  data = _yield$supabase$from$.data;
                  error = _yield$supabase$from$.error;
                  if (!error) {
                    _context4.n = 5;
                    break;
                  }
                  console.warn("Company directory is unavailable:", error);
                  _context4.n = 3;
                  return readSnapshot(DIRECTORY_SNAPSHOT);
                case 3:
                  saved = _context4.v;
                  if (!(saved !== null && saved !== void 0 && saved.length)) {
                    _context4.n = 4;
                    break;
                  }
                  cache = saved;
                  cacheLoadedAt = Date.now();
                  directoryMissing = false;
                  return _context4.a(2, cache);
                case 4:
                  cache = null;
                  directoryMissing = isMissingDirectory(error);
                  return _context4.a(2, null);
                case 5:
                  directoryMissing = false;
                  cache = (data || []).map(company => _objectSpread(_objectSpread({}, company), {}, {
                    key: normalizeCompanyName(company.name)
                  }));
                  cacheLoadedAt = Date.now();
                  if (cache.length) void saveSnapshot(DIRECTORY_SNAPSHOT, cache);
                  return _context4.a(2, cache);
              }
            }, _callee4);
          }));
          return _loadCompanyDirectory.apply(this, arguments);
        }
        function searchDirectory(rows, query, limit = 60) {
          var needle = normalizeCompanyName(query);
          if (!needle) return (rows || []).slice(0, limit);
          return (rows || []).filter(company => {
            var haystack = [company.name, company.country, company.city, company.industry].map(value => normalizeCompanyName(value));
            return haystack.some(item => item && (item.includes(needle) || needle.includes(item)));
          }).slice(0, limit);
        }

        /* A company missing from the list is a company nobody can claim, so any signed-in
           account may add one. The row remembers who added it, and only an admin can
           correct or remove it afterwards. */
        function addCompany(_x0, _x1) {
          return _addCompany.apply(this, arguments);
        }
        function _addCompany() {
          _addCompany = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(supabase, {
            name,
            country = "",
            city = "",
            industry = "",
            website = "",
            addedBy
          }) {
            var cleanName, cleanWebsite, _yield$supabase$from$2, error;
            return _regenerator().w(function (_context5) {
              while (1) switch (_context5.n) {
                case 0:
                  cleanName = String(name || "").trim().slice(0, 120);
                  if (!(cleanName.length < 2)) {
                    _context5.n = 1;
                    break;
                  }
                  return _context5.a(2, {
                    ok: false,
                    message: "Enter the company name as it appears on its letterhead."
                  });
                case 1:
                  cleanWebsite = String(website || "").trim();
                  if (!(cleanWebsite && !/^https:\/\//i.test(cleanWebsite))) {
                    _context5.n = 2;
                    break;
                  }
                  return _context5.a(2, {
                    ok: false,
                    message: "A website has to start with https:// so nobody is sent to a look-alike page."
                  });
                case 2:
                  _context5.n = 3;
                  return supabase.from("companies").insert({
                    name: cleanName,
                    country: String(country || "").trim().slice(0, 80) || null,
                    city: String(city || "").trim().slice(0, 80) || null,
                    industry: String(industry || "").trim().slice(0, 80) || null,
                    website: cleanWebsite || null,
                    added_by: addedBy || null
                  });
                case 3:
                  _yield$supabase$from$2 = _context5.v;
                  error = _yield$supabase$from$2.error;
                  if (!error) {
                    _context5.n = 6;
                    break;
                  }
                  if (!(error.code === "23505")) {
                    _context5.n = 4;
                    break;
                  }
                  clearCompanyDirectory();
                  return _context5.a(2, {
                    ok: true,
                    existed: true,
                    message: "That company is already in the list."
                  });
                case 4:
                  if (!isMissingDirectory(error)) {
                    _context5.n = 5;
                    break;
                  }
                  return _context5.a(2, {
                    ok: false,
                    missing: true,
                    message: "The company list has not been created in your database yet."
                  });
                case 5:
                  return _context5.a(2, {
                    ok: false,
                    message: `The company could not be added: ${error.message}`
                  });
                case 6:
                  clearCompanyDirectory();
                  return _context5.a(2, {
                    ok: true,
                    name: cleanName,
                    message: `${cleanName} is now in the list.`
                  });
              }
            }, _callee5);
          }));
          return _addCompany.apply(this, arguments);
        }
      }
    };
  });
})();

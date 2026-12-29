;
(function () {
  function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
  function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
  function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./preload-helper-legacy-BE8yj2ir.js', './offline-store-legacy-D-XN_81M.js'], function (exports, module) {
    'use strict';

    var __vitePreload, readSnapshot, saveSnapshot, snapshotKey;
    return {
      setters: [module => {
        __vitePreload = module._;
      }, module => {
        readSnapshot = module.r;
        saveSnapshot = module.a;
        snapshotKey = module.s;
      }],
      execute: function execute() {
        exports({
          A: loadMealSubscriptions,
          B: setFoundItemResult,
          C: markFoundItemSeen,
          D: loadMyFoundItems,
          E: loadMyFoundReports,
          G: loadSchoolFoundItems,
          H: isFoundItemsMissing,
          I: addChaplaincyEvent,
          J: sendPrayerRequest,
          L: reportFoundItem,
          M: clearCampusServices,
          a: saveHostelPaymentSettings,
          b: addHostel,
          c: addRoom,
          d: addMealPlan,
          e: isCampusServicesAccessDenied,
          f: loadMyBedRequests,
          g: loadBedRequestsForSchool,
          h: loadPrayerRequests,
          i: isCampusServicesMissing,
          j: loadHostelAvailability,
          k: cancelMealSubscription,
          l: loadCampusServices,
          m: reviewMealSubscription,
          n: normalizeSchool,
          o: reviewHostelPayment,
          p: decideBed,
          q: answerPrayerRequest,
          r: requestMealSubscription,
          s: saveSchoolSwitches,
          t: foundKindLabel,
          u: keptPlaceLabel,
          v: resolveFoundPhoto,
          w: updateHostelRoom,
          x: submitHostelPayment,
          y: cancelBedRequest,
          z: bookHostelRoom
        });

        /* A school runs departments, not screens: a hostel office, a catering
           office, a chaplaincy. Each one exists only where somebody who works
           there has switched it on, so a school that has no catering never sees a
           catering tab. Three rules hold here: nothing is invented for a school
           that has not described itself, every write is checked by the database
           rather than trusted from the page, and a school whose tables have not
           been created yet reports that once instead of breaking the page. */

        var MISSING_CODES$1 = ["42P01", "42703", "42883", "PGRST202", "PGRST204", "PGRST205"];
        var ACCESS_CODES = ["42501", "PGRST301"];
        var SERVICES_TTL_MS = 3 * 60 * 1000;
        var SWITCHES = ["accommodation", "catering", "chaplaincy"];
        var cache = null;
        var cacheSchoolKey = "";
        var cacheLoadedAt = 0;
        var servicesMissing = false;
        var servicesAccessDenied = false;
        function clearCampusServices() {
          cache = null;
          cacheSchoolKey = "";
          cacheLoadedAt = 0;
          servicesMissing = false;
          servicesAccessDenied = false;
        }
        function isCampusServicesMissing() {
          return servicesMissing;
        }
        function isCampusServicesAccessDenied() {
          return servicesAccessDenied;
        }
        function normalizeSchool(value) {
          return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
        }
        function isMissingObjects$1(error) {
          return MISSING_CODES$1.includes(String((error === null || error === void 0 ? void 0 : error.code) || "")) || /does not exist|not found|relation|schema cache|could not find/i.test(String((error === null || error === void 0 ? void 0 : error.message) || ""));
        }
        function isAccessDenied(error) {
          return ACCESS_CODES.includes(String((error === null || error === void 0 ? void 0 : error.code) || ""));
        }
        function textOf$1(value, max) {
          return String(value !== null && value !== void 0 ? value : "").trim().slice(0, max);
        }

        /* One read per department instead of one per row: a school has a handful of
           hostels and a handful of plans, and the page shows all of them together.
           A department that has no table answers with an error, not with an empty
           list, because those two mean very different things to the page. */
        function readSchoolTable(_x, _x2, _x3, _x4, _x5) {
          return _readSchoolTable.apply(this, arguments);
        }
        function _readSchoolTable() {
          _readSchoolTable = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(supabase, table, schoolKey, columns, limit) {
            var _yield$supabase$from$, data, error;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  _context.n = 1;
                  return supabase.from(table).select(columns).eq("school_key", schoolKey).limit(limit);
                case 1:
                  _yield$supabase$from$ = _context.v;
                  data = _yield$supabase$from$.data;
                  error = _yield$supabase$from$.error;
                  if (!error) {
                    _context.n = 2;
                    break;
                  }
                  console.warn(`${table} is unavailable:`, error);
                  return _context.a(2, {
                    rows: null,
                    error
                  });
                case 2:
                  return _context.a(2, {
                    rows: data || [],
                    error: null
                  });
              }
            }, _callee);
          }));
          return _readSchoolTable.apply(this, arguments);
        }
        function servicesSnapshotKey(school) {
          return snapshotKey("shared", `services:${normalizeSchool(school) || "any"}`);
        }
        function loadCampusServices(_x6, _x7) {
          return _loadCampusServices.apply(this, arguments);
        }
        function _loadCampusServices() {
          _loadCampusServices = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(supabase, school, {
            force = false
          } = {}) {
            var schoolKey, reads, _reads, servicesRead, hostelsRead, plansRead, eventsRead, failed, saved, hostelRows, planRows, eventRows, roomRows, from, _yield$supabase$from$2, data, error, page, pack;
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  schoolKey = normalizeSchool(school);
                  if (schoolKey) {
                    _context2.n = 1;
                    break;
                  }
                  return _context2.a(2, null);
                case 1:
                  if (!(!force && cache && cacheSchoolKey === schoolKey && Date.now() - cacheLoadedAt < SERVICES_TTL_MS)) {
                    _context2.n = 2;
                    break;
                  }
                  return _context2.a(2, cache);
                case 2:
                  servicesMissing = false;
                  servicesAccessDenied = false;
                  _context2.n = 3;
                  return Promise.all([readSchoolTable(supabase, "campus_services", schoolKey, "*", 1), readSchoolTable(supabase, "hostels", schoolKey, "id, name, gender, address, note, verified", 60), readSchoolTable(supabase, "meal_plans", schoolKey, "id, name, kind, price_weekly, price_semester, menu, note, starts_on, ends_on, hostel_id", 40), readSchoolTable(supabase, "chaplaincy_events", schoolKey, "id, title, kind, term, starts_at, ends_at, venue, description, repeat, weekday, start_time, contact", 120)]);
                case 3:
                  reads = _context2.v;
                  _reads = _slicedToArray(reads, 4), servicesRead = _reads[0], hostelsRead = _reads[1], plansRead = _reads[2], eventsRead = _reads[3];
                  failed = reads.filter(read => !read.rows);
                  if (!failed.length) {
                    _context2.n = 6;
                    break;
                  }
                  _context2.n = 4;
                  return readSnapshot(servicesSnapshotKey(school));
                case 4:
                  saved = _context2.v;
                  if (!((saved === null || saved === void 0 ? void 0 : saved.switches) !== undefined)) {
                    _context2.n = 5;
                    break;
                  }
                  cache = saved;
                  cacheSchoolKey = schoolKey;
                  cacheLoadedAt = Date.now();
                  servicesMissing = false;
                  servicesAccessDenied = false;
                  return _context2.a(2, cache);
                case 5:
                  servicesMissing = failed.some(read => isMissingObjects$1(read.error));
                  servicesAccessDenied = failed.some(read => isAccessDenied(read.error));
                  cache = null;
                  return _context2.a(2, null);
                case 6:
                  hostelRows = hostelsRead.rows;
                  planRows = plansRead.rows;
                  eventRows = eventsRead.rows;
                  roomRows = [];
                  if (!hostelRows.length) {
                    _context2.n = 11;
                    break;
                  }
                  from = 0;
                case 7:
                  _context2.n = 8;
                  return supabase.from("hostel_rooms").select("id, hostel_id, label, sharing, capacity, fee_semester, meal_included, note").in("hostel_id", hostelRows.map(hostel => hostel.id)).order("label").range(from, from + 999);
                case 8:
                  _yield$supabase$from$2 = _context2.v;
                  data = _yield$supabase$from$2.data;
                  error = _yield$supabase$from$2.error;
                  if (!error) {
                    _context2.n = 9;
                    break;
                  }
                  console.warn("hostel_rooms is unavailable:", error);
                  servicesMissing = isMissingObjects$1(error);
                  servicesAccessDenied = isAccessDenied(error);
                  cache = null;
                  return _context2.a(2, null);
                case 9:
                  page = data || [];
                  roomRows.push(...page);
                  if (!(page.length < 1000)) {
                    _context2.n = 10;
                    break;
                  }
                  return _context2.a(3, 11);
                case 10:
                  from += 1000;
                  _context2.n = 7;
                  break;
                case 11:
                  pack = {
                    school,
                    schoolKey,
                    switches: servicesRead.rows[0] || null,
                    hostels: hostelRows.map(hostel => _objectSpread(_objectSpread({}, hostel), {}, {
                      rooms: roomRows.filter(room => room.hostel_id === hostel.id).sort((a, b) => String(a.label).localeCompare(String(b.label)))
                    })),
                    mealPlans: planRows,
                    events: eventRows.sort((a, b) => String(a.starts_at || a.term).localeCompare(String(b.starts_at || b.term)))
                  };
                  cache = pack;
                  cacheSchoolKey = schoolKey;
                  cacheLoadedAt = Date.now();
                  servicesMissing = false;
                  servicesAccessDenied = false;
                  void saveSnapshot(servicesSnapshotKey(school), pack);
                  return _context2.a(2, pack);
              }
            }, _callee2);
          }));
          return _loadCampusServices.apply(this, arguments);
        }
        /* ------------------------------------------------------------
         * The switches
         * ------------------------------------------------------------ */
        function saveSchoolSwitches(_x8, _x9) {
          return _saveSchoolSwitches.apply(this, arguments);
        }
        function _saveSchoolSwitches() {
          _saveSchoolSwitches = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(supabase, {
            school,
            switches,
            updatedBy
          }) {
            var cleanSchool, payload, _yield$supabase$from$3, data, error;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  cleanSchool = textOf$1(school, 100);
                  if (!(cleanSchool.length < 3)) {
                    _context3.n = 1;
                    break;
                  }
                  return _context3.a(2, {
                    ok: false,
                    message: "Name the school exactly as its own students write it."
                  });
                case 1:
                  payload = {
                    school: cleanSchool,
                    school_key: normalizeSchool(cleanSchool),
                    updated_by: updatedBy || null
                  };
                  SWITCHES.forEach(name => {
                    payload[name] = Boolean(switches === null || switches === void 0 ? void 0 : switches[name]);
                  });
                  _context3.n = 2;
                  return supabase.from("campus_services").upsert(payload, {
                    onConflict: "school_key"
                  }).select("school_key").maybeSingle();
                case 2:
                  _yield$supabase$from$3 = _context3.v;
                  data = _yield$supabase$from$3.data;
                  error = _yield$supabase$from$3.error;
                  if (!error) {
                    _context3.n = 3;
                    break;
                  }
                  return _context3.a(2, writeFailure("the departments of that school", error));
                case 3:
                  clearCampusServices();
                  return _context3.a(2, {
                    ok: true,
                    name: (data === null || data === void 0 ? void 0 : data.school_key) || payload.school_key,
                    message: `${cleanSchool} now offers what you switched on.`
                  });
              }
            }, _callee3);
          }));
          return _saveSchoolSwitches.apply(this, arguments);
        }
        function writeFailure(what, error) {
          if (isMissingObjects$1(error)) {
            return {
              ok: false,
              missing: true,
              message: `The campus service tables have not been created in your database yet.`
            };
          }
          if (String((error === null || error === void 0 ? void 0 : error.code) || "") === "42501") {
            return {
              ok: false,
              message: `Only the office of that school can change ${what}.`
            };
          }
          return {
            ok: false,
            message: `That could not be saved: ${(error === null || error === void 0 ? void 0 : error.message) || "the database refused"}`
          };
        }

        /* ------------------------------------------------------------
         * Accommodation
         * ------------------------------------------------------------ */
        function addHostel(_x0, _x1) {
          return _addHostel.apply(this, arguments);
        }
        function _addHostel() {
          _addHostel = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(supabase, {
            school,
            name,
            gender,
            address,
            note,
            addedBy
          }) {
            var cleanName, cleanSchool, _yield$supabase$from$4, data, error;
            return _regenerator().w(function (_context4) {
              while (1) switch (_context4.n) {
                case 0:
                  cleanName = textOf$1(name, 80);
                  if (!(cleanName.length < 2)) {
                    _context4.n = 1;
                    break;
                  }
                  return _context4.a(2, {
                    ok: false,
                    message: "Enter the name of the hostel as the school writes it."
                  });
                case 1:
                  cleanSchool = textOf$1(school, 100);
                  _context4.n = 2;
                  return supabase.from("hostels").insert({
                    school: cleanSchool,
                    name: cleanName,
                    gender: ["men", "women", "mixed"].includes(gender) ? gender : "mixed",
                    address: textOf$1(address, 160),
                    note: textOf$1(note, 400),
                    verified: false,
                    added_by: addedBy || null
                  }).select("id, name, gender").maybeSingle();
                case 2:
                  _yield$supabase$from$4 = _context4.v;
                  data = _yield$supabase$from$4.data;
                  error = _yield$supabase$from$4.error;
                  if (!error) {
                    _context4.n = 4;
                    break;
                  }
                  if (!(String((error === null || error === void 0 ? void 0 : error.code) || "") === "23505")) {
                    _context4.n = 3;
                    break;
                  }
                  clearCampusServices();
                  return _context4.a(2, {
                    ok: true,
                    existed: true,
                    message: `${cleanName} is already in that school's list.`
                  });
                case 3:
                  return _context4.a(2, writeFailure("the hostel list", error));
                case 4:
                  clearCampusServices();
                  return _context4.a(2, {
                    ok: true,
                    id: data === null || data === void 0 ? void 0 : data.id,
                    message: `${cleanName} is in the list. Add its rooms, then students can ask for a bed.`
                  });
              }
            }, _callee4);
          }));
          return _addHostel.apply(this, arguments);
        }
        function addRoom(_x10, _x11) {
          return _addRoom.apply(this, arguments);
        }
        function _addRoom() {
          _addRoom = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(supabase, {
            hostelId,
            label,
            sharing,
            capacity,
            feeSemester,
            mealIncluded,
            note
          }) {
            var cleanLabel, beds, fee, _yield$supabase$from$5, error;
            return _regenerator().w(function (_context5) {
              while (1) switch (_context5.n) {
                case 0:
                  cleanLabel = textOf$1(label, 40);
                  if (cleanLabel) {
                    _context5.n = 1;
                    break;
                  }
                  return _context5.a(2, {
                    ok: false,
                    message: "Give the room a label the student will recognise."
                  });
                case 1:
                  beds = Math.min(12, Math.max(1, Number(capacity) || 1));
                  fee = textOf$1(feeSemester, 12).replace(/[^0-9.]/g, "");
                  _context5.n = 2;
                  return supabase.from("hostel_rooms").insert({
                    hostel_id: hostelId,
                    label: cleanLabel,
                    sharing: ["single", "twin", "double", "four", "other"].includes(sharing) ? sharing : "other",
                    capacity: beds,
                    fee_semester: fee ? Number(fee) : null,
                    meal_included: Boolean(mealIncluded),
                    note: textOf$1(note, 200)
                  });
                case 2:
                  _yield$supabase$from$5 = _context5.v;
                  error = _yield$supabase$from$5.error;
                  if (!error) {
                    _context5.n = 4;
                    break;
                  }
                  if (!(String((error === null || error === void 0 ? void 0 : error.code) || "") === "23505")) {
                    _context5.n = 3;
                    break;
                  }
                  return _context5.a(2, {
                    ok: true,
                    existed: true,
                    message: `Room ${cleanLabel} is already listed.`
                  });
                case 3:
                  return _context5.a(2, writeFailure("that room", error));
                case 4:
                  clearCampusServices();
                  return _context5.a(2, {
                    ok: true,
                    message: `Room ${cleanLabel} is open for requests.`
                  });
              }
            }, _callee5);
          }));
          return _addRoom.apply(this, arguments);
        }
        function updateHostelRoom(_x12, _x13) {
          return _updateHostelRoom.apply(this, arguments);
        }
        function _updateHostelRoom() {
          _updateHostelRoom = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(supabase, {
            roomId,
            label,
            capacity
          }) {
            var cleanLabel, places, _yield$supabase$from$6, data, error;
            return _regenerator().w(function (_context6) {
              while (1) switch (_context6.n) {
                case 0:
                  cleanLabel = textOf$1(label, 40);
                  places = Math.min(3, Math.max(1, Number(capacity) || 1));
                  if (cleanLabel) {
                    _context6.n = 1;
                    break;
                  }
                  return _context6.a(2, {
                    ok: false,
                    message: "Give the room a label students will recognise."
                  });
                case 1:
                  _context6.n = 2;
                  return supabase.from("hostel_rooms").update({
                    label: cleanLabel,
                    capacity: places,
                    sharing: places === 1 ? "single" : places === 2 ? "twin" : "other"
                  }).eq("id", roomId).select("id").maybeSingle();
                case 2:
                  _yield$supabase$from$6 = _context6.v;
                  data = _yield$supabase$from$6.data;
                  error = _yield$supabase$from$6.error;
                  if (!error) {
                    _context6.n = 4;
                    break;
                  }
                  if (!(String((error === null || error === void 0 ? void 0 : error.code) || "") === "23505")) {
                    _context6.n = 3;
                    break;
                  }
                  return _context6.a(2, {
                    ok: false,
                    message: `Room ${cleanLabel} is already listed in this hostel.`
                  });
                case 3:
                  return _context6.a(2, writeFailure("that room", error));
                case 4:
                  if (data) {
                    _context6.n = 5;
                    break;
                  }
                  return _context6.a(2, {
                    ok: false,
                    message: "Only the housing office of this school can edit its rooms."
                  });
                case 5:
                  clearCampusServices();
                  return _context6.a(2, {
                    ok: true,
                    message: `${cleanLabel} now has ${places} booking place${places === 1 ? "" : "s"}.`
                  });
              }
            }, _callee6);
          }));
          return _updateHostelRoom.apply(this, arguments);
        }
        function loadHostelAvailability(_x14, _x15) {
          return _loadHostelAvailability.apply(this, arguments);
        }
        function _loadHostelAvailability() {
          _loadHostelAvailability = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(supabase, {
            school,
            semester
          }) {
            var schoolKey, cleanSemester, _yield$supabase$rpc, data, error;
            return _regenerator().w(function (_context7) {
              while (1) switch (_context7.n) {
                case 0:
                  schoolKey = normalizeSchool(school);
                  cleanSemester = textOf$1(semester, 40);
                  if (!(!schoolKey || cleanSemester.length < 3)) {
                    _context7.n = 1;
                    break;
                  }
                  return _context7.a(2, null);
                case 1:
                  _context7.n = 2;
                  return supabase.rpc("hostel_room_availability", {
                    p_school_key: schoolKey,
                    p_semester: cleanSemester
                  });
                case 2:
                  _yield$supabase$rpc = _context7.v;
                  data = _yield$supabase$rpc.data;
                  error = _yield$supabase$rpc.error;
                  if (!error) {
                    _context7.n = 3;
                    break;
                  }
                  console.warn("Hostel room availability is unavailable:", error);
                  return _context7.a(2, null);
                case 3:
                  return _context7.a(2, new Map((data || []).map(row => [row.room_id, Number(row.beds_available) || 0])));
              }
            }, _callee7);
          }));
          return _loadHostelAvailability.apply(this, arguments);
        }
        function bookHostelRoom(_x16, _x17) {
          return _bookHostelRoom.apply(this, arguments);
        }
        function _bookHostelRoom() {
          _bookHostelRoom = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(supabase, {
            roomId,
            semester,
            note
          }) {
            var cleanSemester, _yield$supabase$rpc2, data, error;
            return _regenerator().w(function (_context8) {
              while (1) switch (_context8.n) {
                case 0:
                  cleanSemester = textOf$1(semester, 40);
                  if (!(cleanSemester.length < 3)) {
                    _context8.n = 1;
                    break;
                  }
                  return _context8.a(2, {
                    ok: false,
                    message: "Say which semester you need the room for, like 2026/2027-1."
                  });
                case 1:
                  _context8.n = 2;
                  return supabase.rpc("book_hostel_room", {
                    p_room_id: roomId,
                    p_semester: cleanSemester,
                    p_note: textOf$1(note, 400)
                  });
                case 2:
                  _yield$supabase$rpc2 = _context8.v;
                  data = _yield$supabase$rpc2.data;
                  error = _yield$supabase$rpc2.error;
                  if (!error) {
                    _context8.n = 4;
                    break;
                  }
                  if (!(String((error === null || error === void 0 ? void 0 : error.code) || "") === "23505")) {
                    _context8.n = 3;
                    break;
                  }
                  return _context8.a(2, {
                    ok: false,
                    message: "You already have a booking or request for this semester. Cancel it before booking another room."
                  });
                case 3:
                  return _context8.a(2, {
                    ok: false,
                    message: friendlyFailure(error, "the room could not be booked")
                  });
                case 4:
                  return _context8.a(2, {
                    ok: true,
                    id: (data === null || data === void 0 ? void 0 : data.booking_id) || data,
                    booking: data,
                    message: "Room request created. Pay using the university details below, submit the transaction reference, then wait for the housing office to verify it."
                  });
              }
            }, _callee8);
          }));
          return _bookHostelRoom.apply(this, arguments);
        }
        function submitHostelPayment(_x18, _x19) {
          return _submitHostelPayment.apply(this, arguments);
        }
        function _submitHostelPayment() {
          _submitHostelPayment = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(supabase, {
            bookingId,
            reference
          }) {
            var clean, _yield$supabase$rpc3, error;
            return _regenerator().w(function (_context9) {
              while (1) switch (_context9.n) {
                case 0:
                  clean = textOf$1(reference, 120);
                  if (!(clean.length < 4)) {
                    _context9.n = 1;
                    break;
                  }
                  return _context9.a(2, {
                    ok: false,
                    message: "Enter the M-Pesa transaction code or bank payment reference."
                  });
                case 1:
                  _context9.n = 2;
                  return supabase.rpc("submit_hostel_payment", {
                    p_booking_id: bookingId,
                    p_reference: clean
                  });
                case 2:
                  _yield$supabase$rpc3 = _context9.v;
                  error = _yield$supabase$rpc3.error;
                  if (!error) {
                    _context9.n = 3;
                    break;
                  }
                  return _context9.a(2, {
                    ok: false,
                    message: friendlyFailure(error, "the payment reference could not be submitted")
                  });
                case 3:
                  return _context9.a(2, {
                    ok: true,
                    message: "Payment reference sent to the housing office for checking."
                  });
              }
            }, _callee9);
          }));
          return _submitHostelPayment.apply(this, arguments);
        }
        function reviewHostelPayment(_x20, _x21) {
          return _reviewHostelPayment.apply(this, arguments);
        }
        function _reviewHostelPayment() {
          _reviewHostelPayment = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(supabase, {
            bookingId,
            verified,
            note
          }) {
            var _yield$supabase$rpc4, error;
            return _regenerator().w(function (_context0) {
              while (1) switch (_context0.n) {
                case 0:
                  _context0.n = 1;
                  return supabase.rpc("review_hostel_payment", {
                    p_booking_id: bookingId,
                    p_verified: Boolean(verified),
                    p_note: textOf$1(note, 400)
                  });
                case 1:
                  _yield$supabase$rpc4 = _context0.v;
                  error = _yield$supabase$rpc4.error;
                  if (!error) {
                    _context0.n = 2;
                    break;
                  }
                  return _context0.a(2, {
                    ok: false,
                    message: friendlyFailure(error, "the payment could not be reviewed")
                  });
                case 2:
                  return _context0.a(2, {
                    ok: true,
                    message: verified ? "Payment verified. The housing office can now approve this room." : "Payment reference declined; the student can submit a corrected reference."
                  });
              }
            }, _callee0);
          }));
          return _reviewHostelPayment.apply(this, arguments);
        }
        function saveHostelPaymentSettings(_x22, _x23) {
          return _saveHostelPaymentSettings.apply(this, arguments);
        }
        function _saveHostelPaymentSettings() {
          _saveHostelPaymentSettings = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(supabase, {
            school,
            emailDomains,
            paybillNumber,
            paybillAccountHint,
            bankName,
            bankBranch,
            bankAccountName,
            bankAccountNumber,
            paymentNote
          }) {
            var _yield$supabase$rpc5, error;
            return _regenerator().w(function (_context1) {
              while (1) switch (_context1.n) {
                case 0:
                  _context1.n = 1;
                  return supabase.rpc("save_hostel_payment_settings", {
                    p_school: textOf$1(school, 100),
                    p_email_domains: String(emailDomains || "").split(/[\s,;]+/).map(value => value.trim().replace(/^@/, "")).filter(Boolean).slice(0, 20),
                    p_paybill_number: textOf$1(paybillNumber, 40),
                    p_paybill_account_hint: textOf$1(paybillAccountHint, 120),
                    p_bank_name: textOf$1(bankName, 100),
                    p_bank_branch: textOf$1(bankBranch, 100),
                    p_bank_account_name: textOf$1(bankAccountName, 120),
                    p_bank_account_number: textOf$1(bankAccountNumber, 60),
                    p_payment_note: textOf$1(paymentNote, 400)
                  });
                case 1:
                  _yield$supabase$rpc5 = _context1.v;
                  error = _yield$supabase$rpc5.error;
                  if (!error) {
                    _context1.n = 2;
                    break;
                  }
                  return _context1.a(2, {
                    ok: false,
                    message: friendlyFailure(error, "the university payment details could not be saved")
                  });
                case 2:
                  clearCampusServices();
                  return _context1.a(2, {
                    ok: true,
                    message: "University hostel payment instructions saved."
                  });
              }
            }, _callee1);
          }));
          return _saveHostelPaymentSettings.apply(this, arguments);
        }
        function cancelBedRequest(_x24, _x25) {
          return _cancelBedRequest.apply(this, arguments);
        }
        function _cancelBedRequest() {
          _cancelBedRequest = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(supabase, bookingId) {
            var _yield$supabase$rpc6, error;
            return _regenerator().w(function (_context10) {
              while (1) switch (_context10.n) {
                case 0:
                  _context10.n = 1;
                  return supabase.rpc("cancel_hostel_booking", {
                    p_booking_id: bookingId
                  });
                case 1:
                  _yield$supabase$rpc6 = _context10.v;
                  error = _yield$supabase$rpc6.error;
                  if (!error) {
                    _context10.n = 2;
                    break;
                  }
                  return _context10.a(2, {
                    ok: false,
                    message: friendlyFailure(error, "that booking could not be cancelled")
                  });
                case 2:
                  return _context10.a(2, {
                    ok: true,
                    message: "Booking cancelled. The room place is available again."
                  });
              }
            }, _callee10);
          }));
          return _cancelBedRequest.apply(this, arguments);
        }
        function decideBed(_x26, _x27) {
          return _decideBed.apply(this, arguments);
        }
        function _decideBed() {
          _decideBed = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(supabase, {
            bookingId,
            decision,
            note
          }) {
            var _yield$supabase$rpc7, error;
            return _regenerator().w(function (_context11) {
              while (1) switch (_context11.n) {
                case 0:
                  if (["approved", "rejected", "cancelled"].includes(decision)) {
                    _context11.n = 1;
                    break;
                  }
                  return _context11.a(2, {
                    ok: false,
                    message: "That decision is not one the office can make."
                  });
                case 1:
                  _context11.n = 2;
                  return supabase.rpc("decide_hostel_booking", {
                    p_booking_id: bookingId,
                    p_decision: decision,
                    p_note: textOf$1(note, 400)
                  });
                case 2:
                  _yield$supabase$rpc7 = _context11.v;
                  error = _yield$supabase$rpc7.error;
                  if (!error) {
                    _context11.n = 3;
                    break;
                  }
                  return _context11.a(2, {
                    ok: false,
                    message: friendlyFailure(error, decision === "approved" ? "that room is already full" : "the decision was refused")
                  });
                case 3:
                  return _context11.a(2, {
                    ok: true,
                    message: decision === "approved" ? "Bed approved." : "Decision sent."
                  });
              }
            }, _callee11);
          }));
          return _decideBed.apply(this, arguments);
        }
        function friendlyFailure(error, fallback) {
          var message = String((error === null || error === void 0 ? void 0 : error.message) || "").replace(/^[^:]*:\s*/, "").trim();
          if (isMissingObjects$1(error)) return "The campus service tables have not been created in your database yet.";
          return message || fallback;
        }

        /* The booking only means something joined to its room, its hostel and - for
           the office - the student who asked. That join lives in the database, so no
           page has to read a table of other people's profiles to show a list. */
        function loadMyBedRequests(_x28) {
          return _loadMyBedRequests.apply(this, arguments);
        }
        function _loadMyBedRequests() {
          _loadMyBedRequests = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(supabase) {
            var _yield$supabase$rpc8, data, error;
            return _regenerator().w(function (_context12) {
              while (1) switch (_context12.n) {
                case 0:
                  _context12.n = 1;
                  return supabase.rpc("my_bed_requests");
                case 1:
                  _yield$supabase$rpc8 = _context12.v;
                  data = _yield$supabase$rpc8.data;
                  error = _yield$supabase$rpc8.error;
                  if (!error) {
                    _context12.n = 2;
                    break;
                  }
                  console.warn("My bed requests are unavailable:", error);
                  return _context12.a(2, null);
                case 2:
                  return _context12.a(2, data || []);
              }
            }, _callee12);
          }));
          return _loadMyBedRequests.apply(this, arguments);
        }
        function loadBedRequestsForSchool(_x29, _x30) {
          return _loadBedRequestsForSchool.apply(this, arguments);
        }
        function _loadBedRequestsForSchool() {
          _loadBedRequestsForSchool = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(supabase, school) {
            var schoolKey, _yield$supabase$rpc9, data, error;
            return _regenerator().w(function (_context13) {
              while (1) switch (_context13.n) {
                case 0:
                  schoolKey = normalizeSchool(school);
                  if (schoolKey) {
                    _context13.n = 1;
                    break;
                  }
                  return _context13.a(2, null);
                case 1:
                  _context13.n = 2;
                  return supabase.rpc("school_bed_requests", {
                    p_school_key: schoolKey
                  });
                case 2:
                  _yield$supabase$rpc9 = _context13.v;
                  data = _yield$supabase$rpc9.data;
                  error = _yield$supabase$rpc9.error;
                  if (!error) {
                    _context13.n = 3;
                    break;
                  }
                  console.warn("The housing office list is unavailable:", error);
                  return _context13.a(2, null);
                case 3:
                  return _context13.a(2, data || []);
              }
            }, _callee13);
          }));
          return _loadBedRequestsForSchool.apply(this, arguments);
        }
        /* ------------------------------------------------------------
         * Catering
         * ------------------------------------------------------------ */
        function addMealPlan(_x31, _x32) {
          return _addMealPlan.apply(this, arguments);
        }
        function _addMealPlan() {
          _addMealPlan = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(supabase, {
            school,
            name,
            kind,
            priceWeekly,
            priceSemester,
            menu,
            note,
            hostelId,
            createdBy
          }) {
            var cleanName, cleanSchool, _yield$supabase$from$7, error;
            return _regenerator().w(function (_context14) {
              while (1) switch (_context14.n) {
                case 0:
                  cleanName = textOf$1(name, 80);
                  if (!(cleanName.length < 2)) {
                    _context14.n = 1;
                    break;
                  }
                  return _context14.a(2, {
                    ok: false,
                    message: "Give the plan a name students will search for."
                  });
                case 1:
                  cleanSchool = textOf$1(school, 100);
                  _context14.n = 2;
                  return supabase.from("meal_plans").insert({
                    school: cleanSchool,
                    hostel_id: hostelId || null,
                    name: cleanName,
                    kind: ["full", "half", "light", "self_catering", "other"].includes(kind) ? kind : "full",
                    price_weekly: money(priceWeekly),
                    price_semester: money(priceSemester),
                    menu: textOf$1(menu, 2000),
                    note: textOf$1(note, 400),
                    created_by: createdBy || null
                  });
                case 2:
                  _yield$supabase$from$7 = _context14.v;
                  error = _yield$supabase$from$7.error;
                  if (!error) {
                    _context14.n = 3;
                    break;
                  }
                  return _context14.a(2, writeFailure("the catering list", error));
                case 3:
                  clearCampusServices();
                  return _context14.a(2, {
                    ok: true,
                    message: `${cleanName} is on the catering board.`
                  });
              }
            }, _callee14);
          }));
          return _addMealPlan.apply(this, arguments);
        }
        /* Meal subscriptions are reviewed by the school catering office. The RPCs
           keep the registration number private and apply the semester expiry rules
           on the database, so the client only handles the student's own request and
           the office queue for its school. */
        function loadMealSubscriptions(_x33, _x34) {
          return _loadMealSubscriptions.apply(this, arguments);
        }
        function _loadMealSubscriptions() {
          _loadMealSubscriptions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(supabase, school, {
            includeOffice = false
          } = {}) {
            var mineResult, mineError, officeRows, officeError, officeResult;
            return _regenerator().w(function (_context15) {
              while (1) switch (_context15.n) {
                case 0:
                  _context15.n = 1;
                  return supabase.rpc("my_meal_subscriptions_v1");
                case 1:
                  mineResult = _context15.v;
                  mineError = mineResult.error || null;
                  officeRows = [];
                  officeError = null;
                  if (!(school && includeOffice)) {
                    _context15.n = 3;
                    break;
                  }
                  _context15.n = 2;
                  return supabase.rpc("school_meal_subscriptions_v1", {
                    p_school_key: normalizeSchool(school)
                  });
                case 2:
                  officeResult = _context15.v;
                  officeRows = officeResult.data || [];
                  officeError = officeResult.error || null;
                case 3:
                  return _context15.a(2, {
                    mine: mineResult.data || [],
                    mineError,
                    office: officeRows,
                    officeError
                  });
              }
            }, _callee15);
          }));
          return _loadMealSubscriptions.apply(this, arguments);
        }
        function requestMealSubscription(_x35, _x36) {
          return _requestMealSubscription.apply(this, arguments);
        }
        function _requestMealSubscription() {
          _requestMealSubscription = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(supabase, {
            planId,
            semester
          }) {
            var cleanSemester, _yield$supabase$rpc0, data, error;
            return _regenerator().w(function (_context16) {
              while (1) switch (_context16.n) {
                case 0:
                  cleanSemester = textOf$1(semester, 40);
                  if (planId) {
                    _context16.n = 1;
                    break;
                  }
                  return _context16.a(2, {
                    ok: false,
                    message: "Choose a meal plan first."
                  });
                case 1:
                  if (!(cleanSemester.length < 3)) {
                    _context16.n = 2;
                    break;
                  }
                  return _context16.a(2, {
                    ok: false,
                    message: "Enter the semester, for example 2026/2027-1."
                  });
                case 2:
                  _context16.n = 3;
                  return supabase.rpc("request_meal_subscription_v1", {
                    p_meal_plan_id: planId,
                    p_semester: cleanSemester
                  });
                case 3:
                  _yield$supabase$rpc0 = _context16.v;
                  data = _yield$supabase$rpc0.data;
                  error = _yield$supabase$rpc0.error;
                  if (!error) {
                    _context16.n = 4;
                    break;
                  }
                  return _context16.a(2, {
                    ok: false,
                    message: mealSubscriptionFailure(error)
                  });
                case 4:
                  return _context16.a(2, {
                    ok: true,
                    id: data,
                    message: "Your request was sent to the catering office."
                  });
              }
            }, _callee16);
          }));
          return _requestMealSubscription.apply(this, arguments);
        }
        function reviewMealSubscription(_x37, _x38) {
          return _reviewMealSubscription.apply(this, arguments);
        }
        function _reviewMealSubscription() {
          _reviewMealSubscription = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(supabase, {
            subscriptionId,
            approve,
            note = ""
          }) {
            var _yield$supabase$rpc1, data, error;
            return _regenerator().w(function (_context17) {
              while (1) switch (_context17.n) {
                case 0:
                  _context17.n = 1;
                  return supabase.rpc("review_meal_subscription_v1", {
                    p_subscription_id: subscriptionId,
                    p_approve: Boolean(approve),
                    p_note: textOf$1(note, 400)
                  });
                case 1:
                  _yield$supabase$rpc1 = _context17.v;
                  data = _yield$supabase$rpc1.data;
                  error = _yield$supabase$rpc1.error;
                  if (!error) {
                    _context17.n = 2;
                    break;
                  }
                  return _context17.a(2, {
                    ok: false,
                    message: mealSubscriptionFailure(error)
                  });
                case 2:
                  return _context17.a(2, {
                    ok: true,
                    status: data,
                    message: approve ? "Meal plan approved for this semester." : "Meal plan request declined."
                  });
              }
            }, _callee17);
          }));
          return _reviewMealSubscription.apply(this, arguments);
        }
        function cancelMealSubscription(_x39, _x40) {
          return _cancelMealSubscription.apply(this, arguments);
        }
        function _cancelMealSubscription() {
          _cancelMealSubscription = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(supabase, subscriptionId) {
            var _yield$supabase$rpc10, data, error;
            return _regenerator().w(function (_context18) {
              while (1) switch (_context18.n) {
                case 0:
                  _context18.n = 1;
                  return supabase.rpc("cancel_my_meal_subscription_v1", {
                    p_subscription_id: subscriptionId
                  });
                case 1:
                  _yield$supabase$rpc10 = _context18.v;
                  data = _yield$supabase$rpc10.data;
                  error = _yield$supabase$rpc10.error;
                  if (!error) {
                    _context18.n = 2;
                    break;
                  }
                  return _context18.a(2, {
                    ok: false,
                    message: mealSubscriptionFailure(error)
                  });
                case 2:
                  return _context18.a(2, data ? {
                    ok: true,
                    message: "Meal-plan request cancelled."
                  } : {
                    ok: false,
                    message: "This request can no longer be cancelled."
                  });
              }
            }, _callee18);
          }));
          return _cancelMealSubscription.apply(this, arguments);
        }
        function mealSubscriptionFailure(error) {
          if (isMissingObjects$1(error)) return "The meal-plan service is not ready on the server yet. Refresh after the database setup is applied.";
          if (String((error === null || error === void 0 ? void 0 : error.code) || "") === "42501") return error.message || "Sign in again or check that you are using the correct school account.";
          return (error === null || error === void 0 ? void 0 : error.message) || "The meal-plan request could not be completed. Check your connection and try again.";
        }
        function money(value) {
          var digits = textOf$1(value, 12).replace(/[^0-9.]/g, "");
          return digits ? Number(digits) : null;
        }

        /* ------------------------------------------------------------
         * Chaplaincy
         * ------------------------------------------------------------ */
        function addChaplaincyEvent(_x41, _x42) {
          return _addChaplaincyEvent.apply(this, arguments);
        }
        function _addChaplaincyEvent() {
          _addChaplaincyEvent = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(supabase, {
            school,
            title,
            kind,
            term,
            startsAt,
            endsAt,
            venue,
            description,
            repeat,
            weekday,
            startTime,
            contact,
            createdBy
          }) {
            var cleanTitle, recurring, kinds, _yield$supabase$from$8, error;
            return _regenerator().w(function (_context19) {
              while (1) switch (_context19.n) {
                case 0:
                  cleanTitle = textOf$1(title, 120);
                  if (!(cleanTitle.length < 3)) {
                    _context19.n = 1;
                    break;
                  }
                  return _context19.a(2, {
                    ok: false,
                    message: "Write the name of the programme as it appears on the notice board."
                  });
                case 1:
                  recurring = ["weekly", "monthly"].includes(repeat);
                  if (!(!recurring && !startsAt)) {
                    _context19.n = 2;
                    break;
                  }
                  return _context19.a(2, {
                    ok: false,
                    message: "Give the date, or make it a programme that repeats."
                  });
                case 2:
                  if (!(recurring && !(weekday && startTime))) {
                    _context19.n = 3;
                    break;
                  }
                  return _context19.a(2, {
                    ok: false,
                    message: "A repeating programme needs a day and a time."
                  });
                case 3:
                  kinds = ["chapel", "crusade", "prayer", "fellowship", "service", "retreat", "other"];
                  _context19.n = 4;
                  return supabase.from("chaplaincy_events").insert({
                    school: textOf$1(school, 100),
                    title: cleanTitle,
                    kind: kinds.includes(kind) ? kind : "chapel",
                    term: textOf$1(term, 60),
                    starts_at: recurring ? null : new Date(startsAt).toISOString(),
                    ends_at: endsAt ? new Date(endsAt).toISOString() : null,
                    venue: textOf$1(venue, 160),
                    description: textOf$1(description, 2000),
                    repeat: recurring ? repeat : "none",
                    weekday: recurring ? Math.min(7, Math.max(1, Number(weekday) || 1)) : null,
                    start_time: recurring ? textOf$1(startTime, 8) : null,
                    contact: textOf$1(contact, 120),
                    created_by: createdBy || null
                  });
                case 4:
                  _yield$supabase$from$8 = _context19.v;
                  error = _yield$supabase$from$8.error;
                  if (!error) {
                    _context19.n = 5;
                    break;
                  }
                  return _context19.a(2, writeFailure("the chaplaincy calendar", error));
                case 5:
                  clearCampusServices();
                  return _context19.a(2, {
                    ok: true,
                    message: `${cleanTitle} is on the year's programme.`
                  });
              }
            }, _callee19);
          }));
          return _addChaplaincyEvent.apply(this, arguments);
        }
        function sendPrayerRequest(_x43, _x44) {
          return _sendPrayerRequest.apply(this, arguments);
        }
        function _sendPrayerRequest() {
          _sendPrayerRequest = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(supabase, {
            school,
            studentId,
            request,
            kind,
            answerable
          }) {
            var clean, _yield$supabase$from$9, error;
            return _regenerator().w(function (_context20) {
              while (1) switch (_context20.n) {
                case 0:
                  clean = textOf$1(request, 1000);
                  if (studentId) {
                    _context20.n = 1;
                    break;
                  }
                  return _context20.a(2, {
                    ok: false,
                    message: "Open the app and sign in before sending a request."
                  });
                case 1:
                  if (!(clean.length < 3)) {
                    _context20.n = 2;
                    break;
                  }
                  return _context20.a(2, {
                    ok: false,
                    message: "Write what you want prayed for."
                  });
                case 2:
                  _context20.n = 3;
                  return supabase.from("prayer_requests").insert({
                    school: textOf$1(school, 100),
                    student_id: studentId,
                    request: clean,
                    kind: ["prayer", "counsel", "thanksgiving", "other"].includes(kind) ? kind : "prayer",
                    answerable: answerable !== false
                  });
                case 3:
                  _yield$supabase$from$9 = _context20.v;
                  error = _yield$supabase$from$9.error;
                  if (!error) {
                    _context20.n = 4;
                    break;
                  }
                  return _context20.a(2, writeFailure("the chaplaincy", error));
                case 4:
                  return _context20.a(2, {
                    ok: true,
                    message: "Sent to the chaplaincy. Only the chaplain and you will see it."
                  });
              }
            }, _callee20);
          }));
          return _sendPrayerRequest.apply(this, arguments);
        }
        function loadPrayerRequests(_x45) {
          return _loadPrayerRequests.apply(this, arguments);
        }
        function _loadPrayerRequests() {
          _loadPrayerRequests = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(supabase, {
            mine = false,
            userId = ""
          } = {}) {
            var query, _yield$query, data, error;
            return _regenerator().w(function (_context21) {
              while (1) switch (_context21.n) {
                case 0:
                  query = supabase.from("prayer_requests").select("id, school, request, kind, status, reply, answered_at, created_at, answerable").order("created_at", {
                    ascending: false
                  }).limit(60);
                  if (mine) query = query.eq("student_id", userId);
                  _context21.n = 1;
                  return query;
                case 1:
                  _yield$query = _context21.v;
                  data = _yield$query.data;
                  error = _yield$query.error;
                  if (!error) {
                    _context21.n = 2;
                    break;
                  }
                  console.warn("prayer_requests is unavailable:", error);
                  return _context21.a(2, null);
                case 2:
                  return _context21.a(2, data || []);
              }
            }, _callee21);
          }));
          return _loadPrayerRequests.apply(this, arguments);
        }
        function answerPrayerRequest(_x46, _x47) {
          return _answerPrayerRequest.apply(this, arguments);
        }
        function _answerPrayerRequest() {
          _answerPrayerRequest = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(supabase, {
            requestId,
            chaplainId,
            reply
          }) {
            var clean, _yield$supabase$from$0, error;
            return _regenerator().w(function (_context22) {
              while (1) switch (_context22.n) {
                case 0:
                  clean = textOf$1(reply, 1000);
                  if (!(clean.length < 2)) {
                    _context22.n = 1;
                    break;
                  }
                  return _context22.a(2, {
                    ok: false,
                    message: "Write what you want to say back."
                  });
                case 1:
                  _context22.n = 2;
                  return supabase.from("prayer_requests").update({
                    status: "answered",
                    reply: clean,
                    answered_by: chaplainId || null,
                    answered_at: new Date().toISOString()
                  }).eq("id", requestId);
                case 2:
                  _yield$supabase$from$0 = _context22.v;
                  error = _yield$supabase$from$0.error;
                  if (!error) {
                    _context22.n = 3;
                    break;
                  }
                  return _context22.a(2, writeFailure("that reply", error));
                case 3:
                  return _context22.a(2, {
                    ok: true,
                    message: "Your reply is with the student."
                  });
              }
            }, _callee22);
          }));
          return _answerPrayerRequest.apply(this, arguments);
        }
        var MISSING_CODES = ["42P01", "42703", "42883", "PGRST202", "PGRST204", "PGRST205", "PGRST301"];
        var PHOTO_FOLDER = "found-items/";
        var PHOTO_BUCKET = "campus-private-media";
        var FOUND_KINDS = exports("F", [{
          value: "student_id",
          label: "Student ID"
        }, {
          value: "national_id",
          label: "National ID"
        }, {
          value: "passport",
          label: "Passport"
        }, {
          value: "drivers_license",
          label: "Driving licence"
        }, {
          value: "bank_card",
          label: "Bank card"
        }, {
          value: "phone",
          label: "Phone"
        }, {
          value: "laptop",
          label: "Laptop"
        }, {
          value: "book",
          label: "Book or notes"
        }, {
          value: "keys",
          label: "Keys"
        }, {
          value: "wallet",
          label: "Wallet"
        }, {
          value: "other",
          label: "Something else"
        }]);
        var KEPT_PLACES = exports("K", [{
          value: "with_finder",
          label: "I am keeping it myself"
        }, {
          value: "security_desk",
          label: "It is with the campus security desk"
        }, {
          value: "lost_office",
          label: "It is at the lost and found office"
        }]);
        var foundMissing = false;
        function isFoundItemsMissing() {
          return foundMissing;
        }
        function clearFoundItemsMissing() {
          foundMissing = false;
        }
        function isMissingObjects(error) {
          return MISSING_CODES.includes(String((error === null || error === void 0 ? void 0 : error.code) || "")) || /does not exist|not found|relation|schema cache|could not find/i.test(String((error === null || error === void 0 ? void 0 : error.message) || ""));
        }
        function textOf(value, max) {
          return String(value !== null && value !== void 0 ? value : "").trim().slice(0, max);
        }
        function foundKindLabel(value) {
          var kind = FOUND_KINDS.find(item => item.value === value);
          return kind ? kind.label : "Something else";
        }
        function keptPlaceLabel(value) {
          var place = KEPT_PLACES.find(item => item.value === value);
          return place ? place.label : "I am keeping it myself";
        }
        function readFailure(error, fallback) {
          if (isMissingObjects(error)) {
            foundMissing = true;
            return "Found documents are not set up in your database yet. Use Finish setup.";
          }
          var message = String((error === null || error === void 0 ? void 0 : error.message) || "").replace(/^[^:]*:\s*/, "").trim();
          return message || fallback;
        }

        /* A photograph of a document goes into the private bucket inside the finder's
           own folder. Two accounts can ever open it again: the finder, and the desk of
           that school. The owner is not one of them - they are told where to come. */
        function uploadFoundPhoto(_x48, _x49, _x50) {
          return _uploadFoundPhoto.apply(this, arguments);
        }
        function _uploadFoundPhoto() {
          _uploadFoundPhoto = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(supabase, userId, file) {
            var _yield$__vitePreload, uploadCampusMedia, validateCampusMedia, prepareImageForUpload, _t, _t2, _t3;
            return _regenerator().w(function (_context24) {
              while (1) switch (_context24.n) {
                case 0:
                  _context24.n = 1;
                  return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23() {
                    var _yield$module$import, uploadCampusMedia, validateCampusMedia, prepareImageForUpload;
                    return _regenerator().w(function (_context23) {
                      while (1) switch (_context23.n) {
                        case 0:
                          _context23.n = 1;
                          return module.import('./media-legacy-CsLexFXB.js');
                        case 1:
                          _yield$module$import = _context23.v;
                          uploadCampusMedia = _yield$module$import.uploadCampusMedia;
                          validateCampusMedia = _yield$module$import.validateCampusMedia;
                          prepareImageForUpload = _yield$module$import.prepareImageForUpload;
                          return _context23.a(2, {
                            uploadCampusMedia,
                            validateCampusMedia,
                            prepareImageForUpload
                          });
                      }
                    }, _callee23);
                  })), false              ? __VITE_PRELOAD__ : void 0);
                case 1:
                  _yield$__vitePreload = _context24.v;
                  uploadCampusMedia = _yield$__vitePreload.uploadCampusMedia;
                  validateCampusMedia = _yield$__vitePreload.validateCampusMedia;
                  prepareImageForUpload = _yield$__vitePreload.prepareImageForUpload;
                  _context24.n = 2;
                  return validateCampusMedia(file);
                case 2:
                  _t = uploadCampusMedia;
                  _t2 = supabase;
                  _t3 = userId;
                  _context24.n = 3;
                  return prepareImageForUpload(file);
                case 3:
                  return _context24.a(2, _t(_t2, _t3, _context24.v, () => {}, PHOTO_BUCKET, PHOTO_FOLDER));
              }
            }, _callee24);
          }));
          return _uploadFoundPhoto.apply(this, arguments);
        }
        function reportFoundItem(_x51, _x52) {
          return _reportFoundItem.apply(this, arguments);
        }
        function _reportFoundItem() {
          _reportFoundItem = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(supabase, {
            userId,
            kind,
            number,
            place,
            heldAt,
            photo,
            foundAt
          }) {
            var cleanNumber, cleanPlace, photoPath, _yield$supabase$rpc11, data, error, result, _t4;
            return _regenerator().w(function (_context25) {
              while (1) switch (_context25.p = _context25.n) {
                case 0:
                  cleanNumber = textOf(number, 32);
                  if (!(cleanNumber.replace(/\s+/g, "").length < 3)) {
                    _context25.n = 1;
                    break;
                  }
                  return _context25.a(2, {
                    ok: false,
                    message: "Type the number printed on the document, as it is printed."
                  });
                case 1:
                  cleanPlace = textOf(place, 200);
                  if (!(cleanPlace.length < 3)) {
                    _context25.n = 2;
                    break;
                  }
                  return _context25.a(2, {
                    ok: false,
                    message: "Say where you found it, so the owner knows where to come."
                  });
                case 2:
                  if (userId) {
                    _context25.n = 3;
                    break;
                  }
                  return _context25.a(2, {
                    ok: false,
                    message: "Open the app and sign in first."
                  });
                case 3:
                  photoPath = "";
                  if (!photo) {
                    _context25.n = 7;
                    break;
                  }
                  _context25.p = 4;
                  _context25.n = 5;
                  return uploadFoundPhoto(supabase, userId, photo);
                case 5:
                  photoPath = _context25.v;
                  _context25.n = 7;
                  break;
                case 6:
                  _context25.p = 6;
                  _t4 = _context25.v;
                  console.warn("The photograph of the document could not be uploaded:", _t4);
                  return _context25.a(2, {
                    ok: false,
                    message: _t4 !== null && _t4 !== void 0 && _t4.message && !/storage|bucket|400|403/i.test(String(_t4 === null || _t4 === void 0 ? void 0 : _t4.message)) ? String(_t4.message) : "That photograph could not be uploaded. Send the report without it, or try again."
                  });
                case 7:
                  _context25.n = 8;
                  return supabase.rpc("report_found_item", {
                    p_kind: FOUND_KINDS.some(item => item.value === kind) ? kind : "other",
                    p_number: cleanNumber,
                    p_place: cleanPlace,
                    p_held_at: KEPT_PLACES.some(item => item.value === heldAt) ? heldAt : "with_finder",
                    p_photo_path: photoPath || null,
                    p_found_at: foundAt ? new Date(foundAt).toISOString() : null
                  });
                case 8:
                  _yield$supabase$rpc11 = _context25.v;
                  data = _yield$supabase$rpc11.data;
                  error = _yield$supabase$rpc11.error;
                  if (!error) {
                    _context25.n = 9;
                    break;
                  }
                  return _context25.a(2, {
                    ok: false,
                    message: readFailure(error, "that report could not be filed")
                  });
                case 9:
                  result = String((data === null || data === void 0 ? void 0 : data.result) || "");
                  if (!(result === "matched")) {
                    _context25.n = 10;
                    break;
                  }
                  return _context25.a(2, {
                    ok: true,
                    matched: true,
                    id: (data === null || data === void 0 ? void 0 : data.id) || null,
                    message: "The owner has been told, privately. Only the desk of your school ever sees your name."
                  });
                case 10:
                  if (!(result === "own")) {
                    _context25.n = 11;
                    break;
                  }
                  return _context25.a(2, {
                    ok: true,
                    matched: true,
                    id: (data === null || data === void 0 ? void 0 : data.id) || null,
                    message: "That number is your own account. The report is on record for the desk."
                  });
                case 11:
                  if (!(result === "duplicate")) {
                    _context25.n = 12;
                    break;
                  }
                  return _context25.a(2, {
                    ok: true,
                    duplicate: true,
                    message: "You already sent that number in. Nothing was repeated."
                  });
                case 12:
                  if (!(result === "too_many")) {
                    _context25.n = 13;
                    break;
                  }
                  return _context25.a(2, {
                    ok: false,
                    limited: true,
                    message: "One account files six documents a day, so numbers cannot be walked through this page. The desk will take your next one tomorrow."
                  });
                case 13:
                  return _context25.a(2, {
                    ok: true,
                    matched: false,
                    id: (data === null || data === void 0 ? void 0 : data.id) || null,
                    message: "No account here carries that number yet. The report stays with the desk, so the owner can ask there."
                  });
              }
            }, _callee25, null, [[4, 6]]);
          }));
          return _reportFoundItem.apply(this, arguments);
        }
        /* What the owner is told. There is no finder column in this list - the
           database leaves it out, so a page cannot accidentally print it. */
        function loadMyFoundItems(_x53) {
          return _loadMyFoundItems.apply(this, arguments);
        }
        function _loadMyFoundItems() {
          _loadMyFoundItems = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(supabase) {
            var _yield$supabase$rpc12, data, error;
            return _regenerator().w(function (_context26) {
              while (1) switch (_context26.n) {
                case 0:
                  _context26.n = 1;
                  return supabase.rpc("my_found_items");
                case 1:
                  _yield$supabase$rpc12 = _context26.v;
                  data = _yield$supabase$rpc12.data;
                  error = _yield$supabase$rpc12.error;
                  if (!error) {
                    _context26.n = 2;
                    break;
                  }
                  console.warn("Your found documents are unavailable:", error);
                  if (isMissingObjects(error)) foundMissing = true;
                  return _context26.a(2, null);
                case 2:
                  return _context26.a(2, data || []);
              }
            }, _callee26);
          }));
          return _loadMyFoundItems.apply(this, arguments);
        }
        function markFoundItemSeen(_x54, _x55) {
          return _markFoundItemSeen.apply(this, arguments);
        }
        function _markFoundItemSeen() {
          _markFoundItemSeen = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(supabase, itemId) {
            var _yield$supabase$rpc13, error;
            return _regenerator().w(function (_context27) {
              while (1) switch (_context27.n) {
                case 0:
                  _context27.n = 1;
                  return supabase.rpc("seen_found_item", {
                    p_item_id: itemId
                  });
                case 1:
                  _yield$supabase$rpc13 = _context27.v;
                  error = _yield$supabase$rpc13.error;
                  if (!error) {
                    _context27.n = 2;
                    break;
                  }
                  console.warn("The alert could not be marked as read:", error);
                  return _context27.a(2, {
                    ok: false,
                    message: readFailure(error, "that alert could not be cleared")
                  });
                case 2:
                  return _context27.a(2, {
                    ok: true
                  });
              }
            }, _callee27);
          }));
          return _markFoundItemSeen.apply(this, arguments);
        }
        function loadMyFoundReports(_x56) {
          return _loadMyFoundReports.apply(this, arguments);
        }
        function _loadMyFoundReports() {
          _loadMyFoundReports = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(supabase) {
            var _yield$supabase$rpc14, data, error;
            return _regenerator().w(function (_context28) {
              while (1) switch (_context28.n) {
                case 0:
                  _context28.n = 1;
                  return supabase.rpc("my_found_reports");
                case 1:
                  _yield$supabase$rpc14 = _context28.v;
                  data = _yield$supabase$rpc14.data;
                  error = _yield$supabase$rpc14.error;
                  if (!error) {
                    _context28.n = 2;
                    break;
                  }
                  console.warn("Your own reports are unavailable:", error);
                  if (isMissingObjects(error)) foundMissing = true;
                  return _context28.a(2, null);
                case 2:
                  return _context28.a(2, (data || []).filter(row => !row.was_matched));
              }
            }, _callee28);
          }));
          return _loadMyFoundReports.apply(this, arguments);
        }
        /* The desk of a school: everything about its own school, including who picked
           the document up and the photograph of it. */
        function loadSchoolFoundItems(_x57, _x58) {
          return _loadSchoolFoundItems.apply(this, arguments);
        }
        function _loadSchoolFoundItems() {
          _loadSchoolFoundItems = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29(supabase, school) {
            var _yield$supabase$rpc15, data, error;
            return _regenerator().w(function (_context29) {
              while (1) switch (_context29.n) {
                case 0:
                  _context29.n = 1;
                  return supabase.rpc("school_found_items", {
                    p_school_key: normalizeSchool(school)
                  });
                case 1:
                  _yield$supabase$rpc15 = _context29.v;
                  data = _yield$supabase$rpc15.data;
                  error = _yield$supabase$rpc15.error;
                  if (!error) {
                    _context29.n = 2;
                    break;
                  }
                  console.warn("The found documents desk is unavailable:", error);
                  if (isMissingObjects(error)) foundMissing = true;
                  return _context29.a(2, null);
                case 2:
                  return _context29.a(2, data || []);
              }
            }, _callee29);
          }));
          return _loadSchoolFoundItems.apply(this, arguments);
        }
        function setFoundItemResult(_x59, _x60) {
          return _setFoundItemResult.apply(this, arguments);
        }
        function _setFoundItemResult() {
          _setFoundItemResult = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(supabase, {
            itemId,
            status,
            heldAt
          }) {
            var _yield$supabase$rpc16, error, message;
            return _regenerator().w(function (_context30) {
              while (1) switch (_context30.n) {
                case 0:
                  if (["open", "returned"].includes(status)) {
                    _context30.n = 1;
                    break;
                  }
                  return _context30.a(2, {
                    ok: false,
                    message: "That is not a state a found document can be in."
                  });
                case 1:
                  _context30.n = 2;
                  return supabase.rpc("set_found_item_result", {
                    p_item_id: itemId,
                    p_status: status,
                    p_held_at: KEPT_PLACES.some(item => item.value === heldAt) ? heldAt : null
                  });
                case 2:
                  _yield$supabase$rpc16 = _context30.v;
                  error = _yield$supabase$rpc16.error;
                  if (!error) {
                    _context30.n = 4;
                    break;
                  }
                  message = readFailure(error, "the desk refused that change");
                  if (!(String((error === null || error === void 0 ? void 0 : error.code) || "") === "42501")) {
                    _context30.n = 3;
                    break;
                  }
                  return _context30.a(2, {
                    ok: false,
                    message: "Only the finder, the owner or the desk of that school can change this."
                  });
                case 3:
                  return _context30.a(2, {
                    ok: false,
                    message
                  });
                case 4:
                  return _context30.a(2, {
                    ok: true,
                    message: status === "returned" ? "Marked as given back." : "The record of this document is open again."
                  });
              }
            }, _callee30);
          }));
          return _setFoundItemResult.apply(this, arguments);
        }
        /* The desk opens a photograph through the same signed link every private file
           uses, so a found document never becomes a public URL. */
        function resolveFoundPhoto(_x61, _x62) {
          return _resolveFoundPhoto.apply(this, arguments);
        }
        function _resolveFoundPhoto() {
          _resolveFoundPhoto = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(supabase, token) {
            var _yield$__vitePreload2, resolveCampusMediaUrl, _t5;
            return _regenerator().w(function (_context32) {
              while (1) switch (_context32.p = _context32.n) {
                case 0:
                  if (token) {
                    _context32.n = 1;
                    break;
                  }
                  return _context32.a(2, "");
                case 1:
                  _context32.n = 2;
                  return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31() {
                    var _yield$module$import2, resolveCampusMediaUrl;
                    return _regenerator().w(function (_context31) {
                      while (1) switch (_context31.n) {
                        case 0:
                          _context31.n = 1;
                          return module.import('./media-legacy-CsLexFXB.js');
                        case 1:
                          _yield$module$import2 = _context31.v;
                          resolveCampusMediaUrl = _yield$module$import2.resolveCampusMediaUrl;
                          return _context31.a(2, {
                            resolveCampusMediaUrl
                          });
                      }
                    }, _callee31);
                  })), false              ? __VITE_PRELOAD__ : void 0);
                case 2:
                  _yield$__vitePreload2 = _context32.v;
                  resolveCampusMediaUrl = _yield$__vitePreload2.resolveCampusMediaUrl;
                  _context32.p = 3;
                  _context32.n = 4;
                  return resolveCampusMediaUrl(supabase, token);
                case 4:
                  return _context32.a(2, _context32.v);
                case 5:
                  _context32.p = 5;
                  _t5 = _context32.v;
                  console.warn("That photograph could not be opened:", _t5);
                  return _context32.a(2, "");
              }
            }, _callee32, null, [[3, 5]]);
          }));
          return _resolveFoundPhoto.apply(this, arguments);
        }
        var foundItems = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
          __proto__: null,
          FOUND_KINDS,
          KEPT_PLACES,
          clearFoundItemsMissing,
          foundKindLabel,
          isFoundItemsMissing,
          keptPlaceLabel,
          loadMyFoundItems,
          loadMyFoundReports,
          loadSchoolFoundItems,
          markFoundItemSeen,
          reportFoundItem,
          resolveFoundPhoto,
          setFoundItemResult
        }, Symbol.toStringTag, {
          value: 'Module'
        }));
        exports("N", foundItems);
      }
    };
  });
})();

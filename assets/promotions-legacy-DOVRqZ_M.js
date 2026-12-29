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
  System.register(['./supabase-legacy-BcOfJ_FC.js', './index-legacy-CypF8kLE.js', './preload-helper-legacy-BE8yj2ir.js'], function (exports, module) {
    'use strict';

    var supabase;
    return {
      setters: [module => {
        supabase = module.s;
      }, null, null],
      execute: function execute() {
        exports({
          isPromotionsMissing: isPromotionsMissing,
          loadLivePromotions: loadLivePromotions,
          loadPromotionLedger: loadPromotionLedger,
          normalizeSchoolKey: normalizeSchoolKey,
          retirePromotion: retirePromotion,
          savePromotion: savePromotion
        });

        /* A placement is an advertisement somebody paid for outside this app - a
           hostel, a print shop, a food vendor - and the only thing the app does with
           the money is remember what it bought: a clearly labelled card in public
           feed surfaces for the number of days agreed. Three rules hold here:
             * no payment code. Nothing in this file moves money, holds a card number
               or touches a gateway, because there is no approved merchant account
               behind this app yet and a fake SDK wired in would only promise money
               that cannot arrive.
             * the window is decided by the database clock, never by the phone
               looking at it, so a week that was sold ends when the week is over.
             * a table that has not been created yet is reported once and shown as
               nothing at all. A missing advertisement must never take the student
               feed down with it. */

        var MISSING_CODES = ["42P01", "42703", "42883", "42501", "PGRST202", "PGRST204", "PGRST205", "PGRST301"];
        var COLUMNS = "id, business, headline, body, image_url, contact, link, school_key, starts_at, ends_at";
        var promotionsMissing = false;
        function isPromotionsMissing() {
          return promotionsMissing;
        }
        function isMissingObjects(error) {
          if (MISSING_CODES.includes(String((error === null || error === void 0 ? void 0 : error.code) || ""))) return true;
          var message = String((error === null || error === void 0 ? void 0 : error.message) || "");
          return /promotions|live_promotions|retire_promotion/i.test(message) && /does not exist|not found|relation|schema cache|could not find/i.test(message);
        }
        function text(value, max) {
          return String(value !== null && value !== void 0 ? value : "").trim().slice(0, max);
        }
        function normalizeSchoolKey(value) {
          return text(value, 120).toLowerCase().replace(/\s+/g, " ");
        }

        /* The database answers "what is live for this campus right now" when the
           function has arrived. Until it has, the same question is asked of the table
           with the browser's own clock, which is a few minutes loose at worst and
           needs no new SQL to be running. */
        function loadLivePromotions() {
          return _loadLivePromotions.apply(this, arguments);
        }
        function _loadLivePromotions() {
          _loadLivePromotions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(schoolKey = "", client = supabase) {
            var key, asked, nowIso, _yield$client$from$se, data, error;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  key = normalizeSchoolKey(schoolKey);
                  _context.n = 1;
                  return client.rpc("live_promotions", {
                    p_school_key: key
                  });
                case 1:
                  asked = _context.v;
                  if (asked.error) {
                    _context.n = 2;
                    break;
                  }
                  promotionsMissing = false;
                  return _context.a(2, (asked.data || []).slice(0, 4));
                case 2:
                  /* The function missing is not the table missing - a long paste can stop
                     halfway - so the same question is asked of the table with the browser's
                     own clock. Only when THAT is missing too does this give up, and the
                     reason it gave up is the reason the admin panel then prints. */
                  console.warn("live_promotions is not answering, asking the table directly:", asked.error);
                  nowIso = new Date().toISOString();
                  _context.n = 3;
                  return client.from("promotions").select(COLUMNS).lte("starts_at", nowIso).gt("ends_at", nowIso).order("starts_at", {
                    ascending: false
                  }).limit(4);
                case 3:
                  _yield$client$from$se = _context.v;
                  data = _yield$client$from$se.data;
                  error = _yield$client$from$se.error;
                  if (!error) {
                    _context.n = 4;
                    break;
                  }
                  promotionsMissing = isMissingObjects(error);
                  return _context.a(2, []);
                case 4:
                  promotionsMissing = false;
                  return _context.a(2, (data || []).filter(row => !key || !text(row.school_key, 120) || normalizeSchoolKey(row.school_key) === key));
              }
            }, _callee);
          }));
          return _loadLivePromotions.apply(this, arguments);
        }
        /* Everything an admin can still act on: running, not started yet, and the
           last few that closed, so the week that was sold is still readable. */
        function loadPromotionLedger() {
          return _loadPromotionLedger.apply(this, arguments);
        }
        function _loadPromotionLedger() {
          _loadPromotionLedger = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(client = supabase) {
            var _yield$client$from$se2, data, error;
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  _context2.n = 1;
                  return client.from("promotions").select(`${COLUMNS}, price_note, created_by, created_at, updated_at`).order("starts_at", {
                    ascending: false
                  }).limit(20);
                case 1:
                  _yield$client$from$se2 = _context2.v;
                  data = _yield$client$from$se2.data;
                  error = _yield$client$from$se2.error;
                  if (!error) {
                    _context2.n = 2;
                    break;
                  }
                  promotionsMissing = isMissingObjects(error);
                  return _context2.a(2, {
                    rows: [],
                    error
                  });
                case 2:
                  promotionsMissing = false;
                  return _context2.a(2, {
                    rows: data || [],
                    error: null
                  });
              }
            }, _callee2);
          }));
          return _loadPromotionLedger.apply(this, arguments);
        }
        function savePromotion(_x) {
          return _savePromotion.apply(this, arguments);
        }
        function _savePromotion() {
          _savePromotion = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(details, client = supabase) {
            var filled, linkOf, row, _yield$client$from$up, _error, _yield$client$from$in, data, error;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  /* An empty box is written as NULL, never as "": the database only checks a
                     link against ^https?:// when there is one, and an empty string would be
                     refused as a broken web address. */
                  filled = (value, max) => {
                    var clean = text(value, max);
                    return clean || null;
                  };
                  linkOf = value => {
                    var clean = text(value, 2048).replace(/\s+/g, "");
                    if (!clean) return null;
                    return /^https?:\/\//i.test(clean) ? clean : `https://${clean}`;
                  };
                  row = {
                    business: text(details.business, 80),
                    headline: text(details.headline, 120),
                    body: filled(details.body, 600),
                    image_url: filled(details.imageUrl, 2048),
                    contact: filled(details.contact, 40),
                    link: linkOf(details.link),
                    school_key: normalizeSchoolKey(details.schoolKey),
                    starts_at: details.startsAt,
                    ends_at: details.endsAt,
                    price_note: filled(details.priceNote, 200)
                  };
                  if (row.business) {
                    _context3.n = 1;
                    break;
                  }
                  throw new Error("Write the name of the business.");
                case 1:
                  if (!(row.headline.length < 4)) {
                    _context3.n = 2;
                    break;
                  }
                  throw new Error("The headline needs at least four letters.");
                case 2:
                  if (!(!row.contact && !row.link)) {
                    _context3.n = 3;
                    break;
                  }
                  throw new Error("A placement needs a phone number or a link a student can act on.");
                case 3:
                  if (!(!row.starts_at || !row.ends_at || row.ends_at <= row.starts_at)) {
                    _context3.n = 4;
                    break;
                  }
                  throw new Error("The last day has to come after the first day.");
                case 4:
                  if (!details.id) {
                    _context3.n = 7;
                    break;
                  }
                  _context3.n = 5;
                  return client.from("promotions").update(row).eq("id", details.id);
                case 5:
                  _yield$client$from$up = _context3.v;
                  _error = _yield$client$from$up.error;
                  if (!_error) {
                    _context3.n = 6;
                    break;
                  }
                  throw _error;
                case 6:
                  return _context3.a(2, {
                    id: details.id
                  });
                case 7:
                  _context3.n = 8;
                  return client.from("promotions").insert(_objectSpread(_objectSpread({}, row), {}, {
                    created_by: details.createdBy
                  })).select("id").single();
                case 8:
                  _yield$client$from$in = _context3.v;
                  data = _yield$client$from$in.data;
                  error = _yield$client$from$in.error;
                  if (!error) {
                    _context3.n = 9;
                    break;
                  }
                  throw error;
                case 9:
                  return _context3.a(2, data);
              }
            }, _callee3);
          }));
          return _savePromotion.apply(this, arguments);
        }
        /* Retiring early keeps the row and shortens its window, because the record of
           a week somebody paid for should not disappear from the table. */
        function retirePromotion(_x2) {
          return _retirePromotion.apply(this, arguments);
        }
        function _retirePromotion() {
          _retirePromotion = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(id, client = supabase) {
            var _yield$client$rpc, error, _yield$client$from$up2, updateError;
            return _regenerator().w(function (_context4) {
              while (1) switch (_context4.n) {
                case 0:
                  _context4.n = 1;
                  return client.rpc("retire_promotion", {
                    p_promotion_id: id
                  });
                case 1:
                  _yield$client$rpc = _context4.v;
                  error = _yield$client$rpc.error;
                  if (error) {
                    _context4.n = 2;
                    break;
                  }
                  return _context4.a(2);
                case 2:
                  _context4.n = 3;
                  return client.from("promotions").update({
                    ends_at: new Date().toISOString()
                  }).eq("id", id);
                case 3:
                  _yield$client$from$up2 = _context4.v;
                  updateError = _yield$client$from$up2.error;
                  if (!updateError) {
                    _context4.n = 4;
                    break;
                  }
                  throw updateError;
                case 4:
                  return _context4.a(2);
              }
            }, _callee4);
          }));
          return _retirePromotion.apply(this, arguments);
        }
      }
    };
  });
})();

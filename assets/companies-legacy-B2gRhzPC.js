;
(function () {
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./modulepreload-polyfill-legacy-DbynL9wD.js', './offline-banner-legacy-BUvCFmJK.js', './supabase-legacy-BcOfJ_FC.js', './profile-identity-legacy-MnIfW25i.js', './company-directory-legacy-Ctby6Ye2.js', './preload-helper-legacy-BE8yj2ir.js', './index-legacy-CypF8kLE.js', './offline-store-legacy-D-XN_81M.js'], function (exports, module) {
    'use strict';

    var installVitePreloadRecovery, initializeLanguageSelector, initializeAppInstallation, initializeTheme, toggleThemeMode, translate, isDark, setOfflineBanner, showSetupCard, resolveBootUser, supabase, isMissingSchemaObject, loadCompanyDirectory, isCompanyDirectoryMissing, searchDirectory, addCompany, clearCompanyDirectory, normalizeCompanyName, missingColumnName;
    return {
      setters: [null, module => {
        installVitePreloadRecovery = module.i;
        initializeLanguageSelector = module.a;
        initializeAppInstallation = module.b;
        initializeTheme = module.c;
        toggleThemeMode = module.d;
        translate = module.t;
        isDark = module.e;
        setOfflineBanner = module.s;
        showSetupCard = module.f;
      }, module => {
        resolveBootUser = module.r;
        supabase = module.s;
      }, module => {
        isMissingSchemaObject = module.i;
      }, module => {
        loadCompanyDirectory = module.l;
        isCompanyDirectoryMissing = module.i;
        searchDirectory = module.s;
        addCompany = module.a;
        clearCompanyDirectory = module.c;
        normalizeCompanyName = module.n;
        missingColumnName = module.m;
      }, null, null, null],
      execute: function execute() {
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
        var results = $("company-results");
        var listHeading = $("list-heading");
        var pageStatus = $("page-status");
        var searchInput = $("company-search");
        var minePanel = $("mine-panel");
        var mineName = $("mine-name");
        var mineRole = $("mine-role");
        var user = null;
        var directory = [];
        var directoryReady = false;
        var mine = {
          company: "",
          company_role: ""
        };
        function setStatus(element, message, kind = "") {
          element.textContent = translate(message);
          element.className = `status ${kind}`.trim();
        }
        function state(message) {
          pageStatus.textContent = translate(message);
          pageStatus.hidden = !message;
        }
        function countryName(value) {
          var name = String(value || "").trim();
          if (!name) return "";
          try {
            return new Intl.DisplayNames(["en"], {
              type: "region"
            }).of(name.toUpperCase()) || name;
          } catch (_unused) {
            return name;
          }
        }
        function writeCompanyClaim(_x, _x2) {
          return _writeCompanyClaim.apply(this, arguments);
        }
        function _writeCompanyClaim() {
          _writeCompanyClaim = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(company, role) {
            var payload, columnsMissing, result, column;
            return _regenerator().w(function (_context5) {
              while (1) switch (_context5.n) {
                case 0:
                  payload = {
                    company,
                    company_role: role
                  };
                  columnsMissing = false;
                  _context5.n = 1;
                  return supabase.from("profiles").update(payload).eq("id", user.id).select("id").maybeSingle();
                case 1:
                  result = _context5.v;
                case 2:
                  if (!(result.error && isMissingSchemaObject(result.error))) {
                    _context5.n = 5;
                    break;
                  }
                  column = missingColumnName(result.error);
                  if (!(!column || !(column in payload))) {
                    _context5.n = 3;
                    break;
                  }
                  return _context5.a(3, 5);
                case 3:
                  delete payload[column];
                  columnsMissing = true;
                  _context5.n = 4;
                  return supabase.from("profiles").update(payload).eq("id", user.id).select("id").maybeSingle();
                case 4:
                  result = _context5.v;
                  _context5.n = 2;
                  break;
                case 5:
                  if (!result.error) {
                    _context5.n = 7;
                    break;
                  }
                  if (!(result.error.code === "23505" && role === "director")) {
                    _context5.n = 6;
                    break;
                  }
                  return _context5.a(2, {
                    ok: false,
                    message: `Another account is already the Director of ${company}. Join it as Staff instead.`
                  });
                case 6:
                  return _context5.a(2, {
                    ok: false,
                    message: `Could not save it: ${result.error.message}`
                  });
                case 7:
                  return _context5.a(2, {
                    ok: true,
                    columnsMissing
                  });
              }
            }, _callee5);
          }));
          return _writeCompanyClaim.apply(this, arguments);
        }
        /* The name is what the zone is built from, so a claim is written to the profile
           column when this database has it, and onto the account itself when it does
           not. Either way the app reads the same answer back. */
        function claimCompany(_x3, _x4) {
          return _claimCompany.apply(this, arguments);
        }
        function _claimCompany() {
          _claimCompany = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(company, role) {
            var saved, _yield$supabase$auth$, error;
            return _regenerator().w(function (_context6) {
              while (1) switch (_context6.n) {
                case 0:
                  _context6.n = 1;
                  return writeCompanyClaim(company, role);
                case 1:
                  saved = _context6.v;
                  if (!(!saved.ok || !saved.columnsMissing)) {
                    _context6.n = 2;
                    break;
                  }
                  return _context6.a(2, saved);
                case 2:
                  _context6.n = 3;
                  return supabase.auth.updateUser({
                    data: {
                      company,
                      company_role: role
                    }
                  });
                case 3:
                  _yield$supabase$auth$ = _context6.v;
                  error = _yield$supabase$auth$.error;
                  if (!error) {
                    _context6.n = 4;
                    break;
                  }
                  console.warn("The company was written to the profile, but not to the account:", error);
                  return _context6.a(2, {
                    ok: true,
                    columnsMissing: false
                  });
                case 4:
                  return _context6.a(2, {
                    ok: true,
                    columnsMissing: true
                  });
              }
            }, _callee6);
          }));
          return _claimCompany.apply(this, arguments);
        }
        function buildCard(company) {
          var card = document.createElement("article");
          card.className = "uni-card";
          var head = document.createElement("div");
          head.className = "uni-head";
          var name = document.createElement("h3");
          name.className = "uni-name";
          name.textContent = company.name;
          head.appendChild(name);
          var place = [company.city, countryName(company.country), company.industry].filter(Boolean).join(" · ");
          if (place) {
            var meta = document.createElement("span");
            meta.className = "uni-meta";
            meta.textContent = place;
            head.appendChild(meta);
          }
          card.appendChild(head);
          if (company.website || company.note) {
            var links = document.createElement("div");
            links.className = "uni-links";
            if (company.website) {
              var link = document.createElement("a");
              link.className = "uni-link";
              link.href = company.website;
              link.target = "_blank";
              link.rel = "noopener noreferrer";
              var chip = document.createElement("span");
              chip.className = "kind-chip kind-site";
              chip.textContent = `🌐 ${translate("Official website")}`;
              var label = document.createElement("span");
              label.className = "label";
              label.textContent = company.website.replace(/^https?:\/\//i, "");
              link.append(chip, label);
              links.appendChild(link);
            }
            if (company.note) {
              var note = document.createElement("p");
              note.className = "uni-note";
              note.textContent = company.note;
              links.appendChild(note);
            }
            card.appendChild(links);
          }
          var mineMatch = normalizeCompanyName(mine.company) === company.key;
          var button = document.createElement("button");
          button.type = "button";
          button.textContent = translate(mineMatch ? "You work here" : "I work here");
          button.className = mineMatch ? "claimed" : "";
          button.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
            var saved;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  if (user) {
                    _context.n = 1;
                    break;
                  }
                  window.location.href = "/";
                  return _context.a(2);
                case 1:
                  button.disabled = true;
                  _context.n = 2;
                  return claimCompany(company.name, mineRole.value);
                case 2:
                  saved = _context.v;
                  button.disabled = false;
                  if (saved.ok) {
                    _context.n = 3;
                    break;
                  }
                  state(saved.message);
                  return _context.a(2);
                case 3:
                  mine = {
                    company: company.name,
                    company_role: mineRole.value
                  };
                  renderMine();
                  render();
                  state(saved.columnsMissing ? "Your company is kept on the account until the database setup adds its columns." : `${company.name} is now the company your feed leads with.`);
                case 4:
                  return _context.a(2);
              }
            }, _callee);
          })));
          card.appendChild(button);
          return card;
        }
        function renderMine() {
          if (!user) {
            minePanel.hidden = true;
            return;
          }
          minePanel.hidden = false;
          mineName.textContent = mine.company || translate("not named yet");
          mineRole.value = mine.company_role === "staff" ? "staff" : "director";
        }
        function render() {
          if (!directoryReady) {
            // The list could not be read at all, so the page says that once instead
            // of claiming the list is empty and pointing at a form that is hidden.
            listHeading.hidden = true;
            results.replaceChildren();
            return;
          }
          var matches = searchDirectory(directory, searchInput.value);
          listHeading.hidden = !matches.length;
          results.replaceChildren(...matches.map(buildCard));
          if (!matches.length) {
            var empty = document.createElement("p");
            empty.className = "state";
            empty.textContent = directory.length ? translate("No company in the list matches that search. Add it below if it is real.") : translate("The list is still empty. Add the first company below.");
            results.appendChild(empty);
          }
        }
        function readMine() {
          return _readMine.apply(this, arguments);
        }
        function _readMine() {
          _readMine = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
            var _user$user_metadata, _user$user_metadata2;
            var _yield$supabase$from$, data, error;
            return _regenerator().w(function (_context7) {
              while (1) switch (_context7.n) {
                case 0:
                  mine = {
                    company: "",
                    company_role: ""
                  };
                  if (user) {
                    _context7.n = 1;
                    break;
                  }
                  return _context7.a(2);
                case 1:
                  mine.company = String(((_user$user_metadata = user.user_metadata) === null || _user$user_metadata === void 0 ? void 0 : _user$user_metadata.company) || "").slice(0, 120);
                  mine.company_role = ((_user$user_metadata2 = user.user_metadata) === null || _user$user_metadata2 === void 0 ? void 0 : _user$user_metadata2.company_role) === "staff" ? "staff" : "director";
                  _context7.n = 2;
                  return supabase.from("profiles").select("company, company_role").eq("id", user.id).maybeSingle();
                case 2:
                  _yield$supabase$from$ = _context7.v;
                  data = _yield$supabase$from$.data;
                  error = _yield$supabase$from$.error;
                  if (!(error || !data)) {
                    _context7.n = 3;
                    break;
                  }
                  return _context7.a(2);
                case 3:
                  if (data.company) {
                    mine.company = data.company;
                    mine.company_role = data.company_role === "staff" ? "staff" : "director";
                  }
                case 4:
                  return _context7.a(2);
              }
            }, _callee7);
          }));
          return _readMine.apply(this, arguments);
        }
        $("mine-save").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
          var saved;
          return _regenerator().w(function (_context2) {
            while (1) switch (_context2.n) {
              case 0:
                if (!(!user || !mine.company)) {
                  _context2.n = 1;
                  break;
                }
                return _context2.a(2);
              case 1:
                _context2.n = 2;
                return claimCompany(mine.company, mineRole.value);
              case 2:
                saved = _context2.v;
                if (saved.ok) {
                  _context2.n = 3;
                  break;
                }
                state(saved.message);
                return _context2.a(2);
              case 3:
                mine.company_role = mineRole.value;
                renderMine();
                render();
                state("Kept as your company.");
              case 4:
                return _context2.a(2);
            }
          }, _callee2);
        })));
        $("mine-clear").addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
          var saved;
          return _regenerator().w(function (_context3) {
            while (1) switch (_context3.n) {
              case 0:
                if (user) {
                  _context3.n = 1;
                  break;
                }
                return _context3.a(2);
              case 1:
                _context3.n = 2;
                return claimCompany("", "");
              case 2:
                saved = _context3.v;
                if (saved.ok) {
                  _context3.n = 3;
                  break;
                }
                state(saved.message);
                return _context3.a(2);
              case 3:
                mine = {
                  company: "",
                  company_role: "director"
                };
                renderMine();
                render();
                state("No company leads your feed now.");
              case 4:
                return _context3.a(2);
            }
          }, _callee3);
        })));
        $("add-form").addEventListener("submit", /*#__PURE__*/function () {
          var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(event) {
            var typed, added, _t;
            return _regenerator().w(function (_context4) {
              while (1) switch (_context4.n) {
                case 0:
                  event.preventDefault();
                  if (user) {
                    _context4.n = 1;
                    break;
                  }
                  setStatus($("add-status"), "Open the app and sign in before adding a company.", "error");
                  return _context4.a(2);
                case 1:
                  typed = $("add-name").value.trim();
                  _context4.n = 2;
                  return addCompany(supabase, {
                    name: typed,
                    country: $("add-country").value,
                    city: $("add-city").value,
                    industry: $("add-industry").value,
                    website: $("add-website").value,
                    addedBy: user.id
                  });
                case 2:
                  added = _context4.v;
                  setStatus($("add-status"), added.message, added.ok ? "success" : "error");
                  if (added.ok) {
                    _context4.n = 3;
                    break;
                  }
                  if (added.missing) mountSetupCard();
                  return _context4.a(2);
                case 3:
                  $("add-form").reset();
                  _context4.n = 4;
                  return loadCompanyDirectory(supabase, {
                    force: true
                  });
                case 4:
                  _t = _context4.v;
                  if (_t) {
                    _context4.n = 5;
                    break;
                  }
                  _t = [];
                case 5:
                  directory = _t;
                  render();
                  state("");
                  // A brand new row is the one thing worth claiming straight away.
                  mine = {
                    company: added.name || typed,
                    company_role: mine.company_role
                  };
                case 6:
                  return _context4.a(2);
              }
            }, _callee4);
          }));
          return function (_x5) {
            return _ref4.apply(this, arguments);
          };
        }());
        function mountSetupCard() {
          showSetupCard({
            target: listHeading,
            reason: "The company list is one of the tables the setup file creates. Run it once and this page fills up."
          });
        }
        function start() {
          return _start.apply(this, arguments);
        }
        function _start() {
          _start = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
            var boot, rows;
            return _regenerator().w(function (_context8) {
              while (1) switch (_context8.n) {
                case 0:
                  state("Reading the company list…");
                  _context8.n = 1;
                  return resolveBootUser(supabase);
                case 1:
                  boot = _context8.v;
                  user = boot.user;
                  setOfflineBanner(boot.offline);
                  _context8.n = 2;
                  return loadCompanyDirectory(supabase);
                case 2:
                  rows = _context8.v;
                  directoryReady = Boolean(rows);
                  if (rows) {
                    _context8.n = 3;
                    break;
                  }
                  directory = [];
                  state(isCompanyDirectoryMissing() ? "The company list has not been created in your database yet." : "The company list could not be read. Check your connection.");
                  if (isCompanyDirectoryMissing()) mountSetupCard();
                  $("add-panel").hidden = true;
                  render();
                  return _context8.a(2);
                case 3:
                  directory = rows;
                  _context8.n = 4;
                  return readMine();
                case 4:
                  renderMine();
                  render();
                  state("");
                case 5:
                  return _context8.a(2);
              }
            }, _callee8);
          }));
          return _start.apply(this, arguments);
        }
        var debounce;
        searchInput.addEventListener("input", () => {
          window.clearTimeout(debounce);
          debounce = window.setTimeout(render, 150);
        });
        window.addEventListener("pagehide", () => {
          clearCompanyDirectory();
          clearPreloadRetry();
        }, {
          once: true
        });
        void start();
      }
    };
  });
})();

;
(function () {
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./preload-helper-legacy-BE8yj2ir.js', './supabase-legacy-BcOfJ_FC.js', './offline-banner-legacy-BUvCFmJK.js', './profile-identity-legacy-MnIfW25i.js'], function (exports, module) {
    'use strict';

    var __vitePreload, supabase, translate, showSetupCard, isMissingSchemaObject;
    return {
      setters: [module => {
        __vitePreload = module._;
      }, module => {
        supabase = module.s;
      }, module => {
        translate = module.t;
        showSetupCard = module.f;
      }, module => {
        isMissingSchemaObject = module.i;
      }],
      execute: function execute() {
        exports("e", ensureStaffAccess);
        var CREDENTIAL_FOLDER = "lecturer-credentials";
        var PROFILE_COLUMNS = "role, verification_status, requested_role, staff_id_number, employment_status";
        var SELECT_ORDER = "created_at";

        // The three proofs Kabarak asks a lecturer for, in the order the form shows
        // them. Each one is a number the admin can check against the photo.
        var DOCUMENTS = [{
          number: "national_id_number",
          path: "national_id_path",
          label: "National ID number",
          photo: "Photo of your National ID",
          pattern: /^[0-9]{5,12}$/,
          inputmode: "numeric",
          maxlength: 12
        }, {
          number: "staff_id_number",
          path: "staff_id_path",
          label: "Staff ID card number",
          photo: "Photo of your staff ID card",
          pattern: /^[A-Za-z0-9][-./ A-Za-z0-9]{2,31}$/,
          inputmode: "text",
          maxlength: 32
        }, {
          number: "introduction_letter_number",
          path: "introduction_letter_path",
          label: "Registration number on the letter of introduction",
          photo: "Photo of the letter of introduction",
          pattern: /^[A-Za-z0-9][-./ A-Za-z0-9]{2,47}$/,
          inputmode: "text",
          maxlength: 48
        }];
        var REASONS = {
          pending: {
            title: "Waiting for an admin",
            body: "Your documents are with an admin. As soon as they approve them, your lecturer account opens."
          },
          rejected: {
            title: "The documents were not accepted",
            body: "An admin looked at your documents and could not accept them. Send a new set, or ask the app owner why."
          },
          passive: {
            title: "You are no longer on the staff list",
            body: "Your record was set to passive, so the university system is closed to you. Back at Kabarak? Send a NEW staff ID card, because the old one stays retired."
          },
          documents: {
            title: "Prove you are a lecturer",
            body: "A lecturer must show a National ID, a staff ID card, and the registration number on the letter of introduction. Until an admin approves them, the university system stays closed."
          }
        };
        var gate = null;
        var form = null;
        var formOpen = false;
        function injectStyles() {
          if (document.getElementById("staff-gate-styles")) return;
          var style = document.createElement("style");
          style.id = "staff-gate-styles";
          style.textContent = `
.staff-gate{
  position:fixed;inset:0;z-index:3000;display:grid;place-items:center;padding:18px;
  background:var(--background, var(--page, #f0f2f5));overflow:auto;
}
.staff-gate-card{
  width:min(430px,100%);padding:22px 20px;border-radius:18px;
  background:var(--surface, var(--panel, #fff));
  border:1px solid var(--border, #e9edef);
  color:var(--text, #111b21);box-shadow:0 12px 30px rgb(0 0 0 / 12%);
}
.staff-gate-mark{font-size:34px;line-height:1;margin:0 0 10px}
.staff-gate-title{margin:0 0 8px;font-size:19px;font-weight:800}
.staff-gate-body{margin:0 0 16px;font-size:14px;line-height:1.55;color:var(--muted, #667781)}
.staff-gate-actions{display:flex;flex-wrap:wrap;gap:8px}
.staff-gate-actions button{flex:1 1 auto;min-width:140px}
.staff-gate-primary{background:var(--primary, #00a884);border:none;color:#04150f;font-weight:800}
.staff-gate-note{margin:14px 0 0;font-size:12.5px;line-height:1.5;color:var(--muted, #667781)}
.staff-credentials{padding:0;border:none;max-width:min(460px,94vw);width:100%}
.staff-credentials::backdrop{background:rgb(0 0 0 / 55%)}
.staff-credentials-inner{padding:18px 18px 16px;background:var(--surface, var(--panel, #fff));color:var(--text, #111b21)}
.staff-credentials h2{margin:0 0 4px;font-size:18px;font-weight:800}
.staff-credentials p{margin:0 0 14px;font-size:13px;line-height:1.5;color:var(--muted, #667781)}
.staff-doc{margin:0 0 14px;padding:12px;border-radius:12px;background:color-mix(in srgb, var(--primary, #00a884) 8%, transparent);border:1px solid var(--border, #e9edef)}
.staff-doc-label{display:block;margin:0 0 6px;font-size:13px;font-weight:700}
.staff-doc input[type=text]{width:100%;margin-bottom:8px}
.staff-doc-file{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted, #667781)}
.staff-doc-file input{flex:1 1 auto;min-width:0;font-size:12px}
.staff-credentials-actions{display:flex;gap:8px;margin-top:6px}
.staff-credentials-actions button{flex:1 1 auto}
.staff-credentials-status{margin:12px 0 0;font-size:12.5px;line-height:1.5;color:var(--muted, #667781);overflow-wrap:anywhere}
.staff-credentials-status.error{color:#e1306c}
body.dark .staff-gate,body.dark-mode .staff-gate{background:#0b141a}
body.dark .staff-gate-card,body.dark-mode .staff-gate-card,body.dark .staff-credentials-inner,body.dark-mode .staff-credentials-inner{
  background:#111b21;border-color:#2f3b40;color:#e9edef;
}
`;
          document.head.appendChild(style);
        }
        function lockReason(profile, submission) {
          if (!profile || profile.verification_status === undefined) return null;
          if (profile.role === "admin") return null;
          /* Retirement closes the staff door, never a student's. An admin who
             returns a retired lecturer to the student side leaves the card and
             the passive mark on his row as a matter of record - that must not
             keep him locked out of his own account. */
          if (profile.role !== "student" && profile.employment_status === "passive") return "passive";
          if (profile.verification_status === "rejected") return "rejected";
          if (profile.role === "lecturer" && (!profile.staff_id_number || profile.verification_status !== "approved")) {
            return (submission === null || submission === void 0 ? void 0 : submission.status) === "pending" ? "pending" : "documents";
          }
          if (profile.requested_role === "lecturer" && profile.verification_status === "pending") {
            return (submission === null || submission === void 0 ? void 0 : submission.status) === "pending" ? "pending" : "documents";
          }
          return null;
        }
        function loadMyStaffState() {
          return _loadMyStaffState.apply(this, arguments);
        }
        function _loadMyStaffState() {
          _loadMyStaffState = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
            var _data$session;
            var _yield$supabase$auth$, data, user, _yield$supabase$from$, profile, error, _yield$supabase$from$2, submissions, submission;
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  _context2.n = 1;
                  return supabase.auth.getSession();
                case 1:
                  _yield$supabase$auth$ = _context2.v;
                  data = _yield$supabase$auth$.data;
                  user = data === null || data === void 0 || (_data$session = data.session) === null || _data$session === void 0 ? void 0 : _data$session.user;
                  if (user) {
                    _context2.n = 2;
                    break;
                  }
                  return _context2.a(2, null);
                case 2:
                  _context2.n = 3;
                  return supabase.from("profiles").select(PROFILE_COLUMNS).eq("id", user.id).maybeSingle();
                case 3:
                  _yield$supabase$from$ = _context2.v;
                  profile = _yield$supabase$from$.data;
                  error = _yield$supabase$from$.error;
                  if (!error) {
                    _context2.n = 4;
                    break;
                  }
                  return _context2.a(2, isMissingSchemaObject(error) ? null : {
                    error
                  });
                case 4:
                  if (profile) {
                    _context2.n = 5;
                    break;
                  }
                  return _context2.a(2, null);
                case 5:
                  _context2.n = 6;
                  return supabase.from("lecturer_submissions").select("status, review_note, staff_id_number, created_at").eq("user_id", user.id).order(SELECT_ORDER, {
                    ascending: false
                  }).limit(1);
                case 6:
                  _yield$supabase$from$2 = _context2.v;
                  submissions = _yield$supabase$from$2.data;
                  submission = (submissions === null || submissions === void 0 ? void 0 : submissions[0]) || null;
                  return _context2.a(2, {
                    profile,
                    submission,
                    reason: lockReason(profile, submission)
                  });
              }
            }, _callee2);
          }));
          return _loadMyStaffState.apply(this, arguments);
        }
        function closeGate() {
          gate === null || gate === void 0 || gate.remove();
          gate = null;
        }

        /* Clears the outstanding role request on the member's own row. The deployed
           trigger sees requested_role go empty on a student and sets the account back
           to approved, so this is the whole switch - no admin, no new database rule. */
        function withdrawToStudent(_x, _x2) {
          return _withdrawToStudent.apply(this, arguments);
        }
        function _withdrawToStudent() {
          _withdrawToStudent = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(button, card) {
            var _data$session2;
            var _yield$supabase$auth$2, data, userId, status, _yield$supabase$from$3, error;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  _context3.n = 1;
                  return supabase.auth.getSession();
                case 1:
                  _yield$supabase$auth$2 = _context3.v;
                  data = _yield$supabase$auth$2.data;
                  userId = data === null || data === void 0 || (_data$session2 = data.session) === null || _data$session2 === void 0 || (_data$session2 = _data$session2.user) === null || _data$session2 === void 0 ? void 0 : _data$session2.id;
                  if (userId) {
                    _context3.n = 2;
                    break;
                  }
                  return _context3.a(2);
                case 2:
                  status = card.querySelector(".staff-withdraw-status");
                  if (!status) {
                    status = document.createElement("p");
                    status.className = "staff-withdraw-status staff-credentials-status";
                    card.appendChild(status);
                  }
                  button.disabled = true;
                  status.classList.remove("error");
                  status.textContent = translate("Switching you to a student account…");
                  _context3.n = 3;
                  return supabase.from("profiles").update({
                    requested_role: ""
                  }).eq("id", userId);
                case 3:
                  _yield$supabase$from$3 = _context3.v;
                  error = _yield$supabase$from$3.error;
                  if (!error) {
                    _context3.n = 4;
                    break;
                  }
                  button.disabled = false;
                  status.classList.add("error");
                  status.textContent = translate("Could not switch you. Try again.");
                  return _context3.a(2);
                case 4:
                  _context3.n = 5;
                  return ensureStaffAccess();
                case 5:
                  return _context3.a(2);
              }
            }, _callee3);
          }));
          return _withdrawToStudent.apply(this, arguments);
        }
        function signOutEverywhere() {
          return _signOutEverywhere.apply(this, arguments);
        }
        function _signOutEverywhere() {
          _signOutEverywhere = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
            return _regenerator().w(function (_context4) {
              while (1) switch (_context4.p = _context4.n) {
                case 0:
                  _context4.p = 0;
                  _context4.n = 1;
                  return supabase.auth.signOut();
                case 1:
                  _context4.p = 1;
                  window.location.assign("/");
                  return _context4.f(1);
                case 2:
                  return _context4.a(2);
              }
            }, _callee4, null, [[0,, 1, 2]]);
          }));
          return _signOutEverywhere.apply(this, arguments);
        }
        function buildGate(state) {
          var _state$profile, _state$submission, _state$submission2;
          var copy = REASONS[state.reason] || REASONS.documents;
          var wrap = document.createElement("div");
          wrap.className = "staff-gate";
          wrap.setAttribute("role", "dialog");
          wrap.setAttribute("aria-modal", "true");
          wrap.setAttribute("aria-label", translate(copy.title));
          var card = document.createElement("div");
          card.className = "staff-gate-card";
          var mark = document.createElement("p");
          mark.className = "staff-gate-mark";
          mark.textContent = state.reason === "pending" ? "⏳" : "🔒";
          var title = document.createElement("h2");
          title.className = "staff-gate-title";
          title.textContent = translate(copy.title);
          var body = document.createElement("p");
          body.className = "staff-gate-body";
          body.textContent = translate(copy.body);
          var actions = document.createElement("div");
          actions.className = "staff-gate-actions";
          if (state.reason !== "pending") {
            var send = document.createElement("button");
            send.type = "button";
            send.className = "staff-gate-primary";
            send.textContent = translate("Send my documents");
            send.addEventListener("click", () => openCredentialForm());
            actions.appendChild(send);
          }

          /* A member still holding the student role was never approved as staff, so
             on any gate - waiting for documents, pending review, or rejected - the
             way out is not to sit behind a lock or only Sign out. Withdrawing the
             request is a change the trigger already allows on their own row, and it
             drops them back to a plain approved student, free to choose again.
             Never shown to a granted lecturer, whose role is no longer student. */
          if (((_state$profile = state.profile) === null || _state$profile === void 0 ? void 0 : _state$profile.role) === "student") {
            var asStudent = document.createElement("button");
            asStudent.type = "button";
            asStudent.className = "staff-gate-primary";
            asStudent.textContent = translate("Continue as a Student");
            asStudent.addEventListener("click", () => void withdrawToStudent(asStudent, card));
            actions.appendChild(asStudent);
          }
          var refresh = document.createElement("button");
          refresh.type = "button";
          refresh.textContent = translate("Check again");
          refresh.addEventListener("click", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  refresh.textContent = translate("Checking…");
                  _context.n = 1;
                  return ensureStaffAccess();
                case 1:
                  return _context.a(2);
              }
            }, _callee);
          })));
          var out = document.createElement("button");
          out.type = "button";
          out.textContent = translate("Sign out");
          out.addEventListener("click", () => void signOutEverywhere());
          actions.append(refresh, out);
          card.append(mark, title, body, actions);
          if (state.reason === "pending" && (_state$submission = state.submission) !== null && _state$submission !== void 0 && _state$submission.staff_id_number) {
            var note = document.createElement("p");
            note.className = "staff-gate-note";
            note.textContent = `${translate("Staff ID card")}: ${state.submission.staff_id_number}`;
            card.appendChild(note);
          }
          if (((_state$submission2 = state.submission) === null || _state$submission2 === void 0 ? void 0 : _state$submission2.status) === "rejected" && state.submission.review_note) {
            var _note = document.createElement("p");
            _note.className = "staff-gate-note";
            _note.textContent = `${translate("The admin wrote:")} ${state.submission.review_note}`;
            card.appendChild(_note);
          }
          wrap.appendChild(card);
          return wrap;
        }
        function buildForm() {
          var dialog = document.createElement("dialog");
          dialog.className = "staff-credentials";
          dialog.setAttribute("aria-label", translate("Send my documents"));
          var inner = document.createElement("div");
          inner.className = "staff-credentials-inner";
          var title = document.createElement("h2");
          title.textContent = translate("Send my documents");
          var intro = document.createElement("p");
          intro.textContent = translate("Type the number exactly as it is printed, then add a clear photo of each one. An admin reads them.");
          var fields = [];
          var _iterator = _createForOfIteratorHelper(DOCUMENTS),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var doc = _step.value;
              var block = document.createElement("div");
              block.className = "staff-doc";
              var label = document.createElement("label");
              label.className = "staff-doc-label";
              label.textContent = translate(doc.label);
              var numberInput = document.createElement("input");
              numberInput.type = "text";
              numberInput.inputMode = doc.inputmode;
              numberInput.maxLength = doc.maxlength;
              numberInput.autocomplete = "off";
              numberInput.required = true;
              label.htmlFor = numberInput.id = `staff-${doc.number}`;
              var fileRow = document.createElement("div");
              fileRow.className = "staff-doc-file";
              var fileLabel = document.createElement("label");
              fileLabel.textContent = translate(doc.photo);
              var fileInput = document.createElement("input");
              fileInput.type = "file";
              fileInput.accept = "image/*,application/pdf";
              fileInput.capture = "environment";
              fileInput.required = true;
              fileLabel.htmlFor = fileInput.id = `staff-${doc.path}`;
              fileRow.append(fileLabel, fileInput);
              block.append(label, numberInput, fileRow);
              inner.appendChild(block);
              fields.push({
                doc,
                numberInput,
                fileInput
              });
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          var actions = document.createElement("div");
          actions.className = "staff-credentials-actions";
          var cancel = document.createElement("button");
          cancel.type = "button";
          cancel.textContent = translate("Cancel");
          cancel.addEventListener("click", () => dialog.close());
          var send = document.createElement("button");
          send.type = "submit";
          send.className = "staff-gate-primary";
          send.textContent = translate("Send to an admin");
          actions.append(cancel, send);
          var status = document.createElement("p");
          status.className = "staff-credentials-status";
          var formElement = document.createElement("form");
          formElement.append(inner, actions, status);
          formElement.addEventListener("submit", event => {
            event.preventDefault();
            void sendDocuments({
              formElement,
              send,
              status,
              fields
            });
          });
          dialog.appendChild(formElement);
          dialog.addEventListener("close", () => {
            formOpen = false;
            dialog.remove();
            if (form === dialog) form = null;
          });
          return dialog;
        }
        function sendDocuments(_x3) {
          return _sendDocuments.apply(this, arguments);
        }
        function _sendDocuments() {
          _sendDocuments = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6({
            formElement,
            send,
            status,
            fields
          }) {
            var _data$session3;
            var _iterator2, _step2, _fileInput$files, _step2$value, _doc, numberInput, _fileInput, _yield$supabase$auth$3, data, userId, _yield$__vitePreload, uploadCampusMedia, paths, _formElement$closest, index, _fields$index, doc, fileInput, payload, _yield$supabase$rpc, error, _t, _t2;
            return _regenerator().w(function (_context6) {
              while (1) switch (_context6.p = _context6.n) {
                case 0:
                  _iterator2 = _createForOfIteratorHelper(fields);
                  _context6.p = 1;
                  _iterator2.s();
                case 2:
                  if ((_step2 = _iterator2.n()).done) {
                    _context6.n = 5;
                    break;
                  }
                  _step2$value = _step2.value, _doc = _step2$value.doc, numberInput = _step2$value.numberInput, _fileInput = _step2$value.fileInput;
                  numberInput.value = numberInput.value.trim();
                  if (_doc.pattern.test(numberInput.value)) {
                    _context6.n = 3;
                    break;
                  }
                  status.classList.remove("error");
                  status.textContent = `${translate("Check this number:")} ${translate(_doc.label)}`;
                  status.classList.add("error");
                  numberInput.focus();
                  return _context6.a(2);
                case 3:
                  if ((_fileInput$files = _fileInput.files) !== null && _fileInput$files !== void 0 && _fileInput$files[0]) {
                    _context6.n = 4;
                    break;
                  }
                  status.textContent = translate("Choose a photo of every document.");
                  status.classList.add("error");
                  _fileInput.focus();
                  return _context6.a(2);
                case 4:
                  _context6.n = 2;
                  break;
                case 5:
                  _context6.n = 7;
                  break;
                case 6:
                  _context6.p = 6;
                  _t = _context6.v;
                  _iterator2.e(_t);
                case 7:
                  _context6.p = 7;
                  _iterator2.f();
                  return _context6.f(7);
                case 8:
                  _context6.n = 9;
                  return supabase.auth.getSession();
                case 9:
                  _yield$supabase$auth$3 = _context6.v;
                  data = _yield$supabase$auth$3.data;
                  userId = data === null || data === void 0 || (_data$session3 = data.session) === null || _data$session3 === void 0 || (_data$session3 = _data$session3.user) === null || _data$session3 === void 0 ? void 0 : _data$session3.id;
                  if (userId) {
                    _context6.n = 10;
                    break;
                  }
                  return _context6.a(2);
                case 10:
                  _context6.n = 11;
                  return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
                    var _yield$module$import, uploadCampusMedia;
                    return _regenerator().w(function (_context5) {
                      while (1) switch (_context5.n) {
                        case 0:
                          _context5.n = 1;
                          return module.import('./media-legacy-CsLexFXB.js');
                        case 1:
                          _yield$module$import = _context5.v;
                          uploadCampusMedia = _yield$module$import.uploadCampusMedia;
                          return _context5.a(2, {
                            uploadCampusMedia
                          });
                      }
                    }, _callee5);
                  })), false              ? __VITE_PRELOAD__ : void 0);
                case 11:
                  _yield$__vitePreload = _context6.v;
                  uploadCampusMedia = _yield$__vitePreload.uploadCampusMedia;
                  status.classList.remove("error");
                  send.disabled = true;
                  paths = [];
                  _context6.p = 12;
                  index = 0;
                case 13:
                  if (!(index < fields.length)) {
                    _context6.n = 16;
                    break;
                  }
                  _fields$index = fields[index], doc = _fields$index.doc, fileInput = _fields$index.fileInput;
                  status.textContent = `${translate("Uploading")} ${translate(doc.photo)}…`;
                  _context6.n = 14;
                  return uploadCampusMedia(supabase, userId, fileInput.files[0], () => {}, "campus-private-media", `${CREDENTIAL_FOLDER}/`);
                case 14:
                  paths[index] = _context6.v;
                case 15:
                  index += 1;
                  _context6.n = 13;
                  break;
                case 16:
                  status.textContent = translate("Sending to an admin…");
                  payload = {};
                  fields.forEach(({
                    doc,
                    numberInput
                  }, index) => {
                    payload[doc.number] = numberInput.value;
                    payload[doc.path] = paths[index];
                  });
                  _context6.n = 17;
                  return supabase.rpc("submit_lecturer_credentials", payload);
                case 17:
                  _yield$supabase$rpc = _context6.v;
                  error = _yield$supabase$rpc.error;
                  if (!error) {
                    _context6.n = 18;
                    break;
                  }
                  throw error;
                case 18:
                  (_formElement$closest = formElement.closest("dialog")) === null || _formElement$closest === void 0 || _formElement$closest.close();
                  _context6.n = 19;
                  return ensureStaffAccess();
                case 19:
                  _context6.n = 21;
                  break;
                case 20:
                  _context6.p = 20;
                  _t2 = _context6.v;
                  send.disabled = false;
                  status.classList.add("error");
                  if (isMissingSchemaObject(_t2)) {
                    status.textContent = translate("This account cannot send documents yet: the university records are not set up. Use Finish setup.");
                    showSetupCard({
                      target: status,
                      reason: translate("The staff records need one database update before a lecturer can be verified."),
                      position: "before"
                    });
                  } else {
                    status.textContent = (_t2 === null || _t2 === void 0 ? void 0 : _t2.message) || translate("Could not send your documents. Try again.");
                  }
                case 21:
                  return _context6.a(2);
              }
            }, _callee6, null, [[12, 20], [1, 6, 7, 8]]);
          }));
          return _sendDocuments.apply(this, arguments);
        }
        function openCredentialForm() {
          injectStyles();
          if (form !== null && form !== void 0 && form.isConnected && formOpen) {
            var _form$querySelector;
            // showModal() throws when the dialog is already open, so a second tap
            // just brings it to the front.
            (_form$querySelector = form.querySelector("input")) === null || _form$querySelector === void 0 || _form$querySelector.focus();
            return;
          }
          form = buildForm();
          document.body.appendChild(form);
          formOpen = true;
          form.showModal();
        }

        // One call per page: it reads the member's own record and either puts the
        // lock screen over the app or takes it away again.
        function ensureStaffAccess() {
          return _ensureStaffAccess.apply(this, arguments);
        }
        function _ensureStaffAccess() {
          _ensureStaffAccess = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
            var state;
            return _regenerator().w(function (_context7) {
              while (1) switch (_context7.n) {
                case 0:
                  _context7.n = 1;
                  return loadMyStaffState();
                case 1:
                  state = _context7.v;
                  if (!(!state || state.error)) {
                    _context7.n = 2;
                    break;
                  }
                  return _context7.a(2, state);
                case 2:
                  if (state.reason) {
                    _context7.n = 3;
                    break;
                  }
                  closeGate();
                  return _context7.a(2, state);
                case 3:
                  injectStyles();
                  closeGate();
                  gate = buildGate(state);
                  document.body.appendChild(gate);
                  return _context7.a(2, state);
              }
            }, _callee7);
          }));
          return _ensureStaffAccess.apply(this, arguments);
        }
      }
    };
  });
})();

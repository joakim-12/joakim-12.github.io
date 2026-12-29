;
(function () {
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  System.register(['./offline-banner-legacy-BUvCFmJK.js'], function (exports, module) {
    'use strict';

    var translate;
    return {
      setters: [module => {
        translate = module.t;
      }],
      execute: function execute() {
        exports({
          a: appendRoleBadge,
          b: memberRole,
          c: roleColumn,
          i: isMissingSchemaObject,
          m: memberDisplayName,
          n: noteMissingRoleColumn,
          r: roleName,
          s: setMemberAvatar
        });
        var ANONYMOUS_NAME = "Student";

        // Admin deliberately gets no badge: the role has to stay invisible.
        var ROLE_LABELS = {
          student: "Student",
          lecturer: "Lecturer",
          security: "Security staff",
          chaplain: "Chaplain",
          dean: "Dean",
          school_dean: "School / faculty dean",
          provost: "Provost",
          vice_chancellor: "Vice chancellor",
          finance_manager: "Finance manager",
          housing_officer: "Hostel / housing officer",
          member: "Outside the university",
          community: "Community member",
          admin: "Admin"
        };
        var PLACEHOLDER_SVG_PATHS = [["circle", {
          cx: "12",
          cy: "8",
          r: "3.5"
        }], ["path", {
          d: "M4.5 20a7.5 7.5 0 0 1 15 0"
        }]];

        // STEP 1 publishes only the handle, never full_name. STEP 3 replaces this
        // function with one that reads the member's per-field privacy settings,
        // which Supabase applies server-side.
        function memberDisplayName(member) {
          var _member$username;
          var handle = member === null || member === void 0 || (_member$username = member.username) === null || _member$username === void 0 ? void 0 : _member$username.trim();
          return handle ? `@${handle}` : ANONYMOUS_NAME;
        }
        function memberRole(member) {
          var role = member === null || member === void 0 ? void 0 : member.role;
          return role === "lecturer" || role === "security" || role === "chaplain" ? role : "";
        }
        var roleColumnAvailable = true;

        // The role column arrives with a migration, so an un-migrated database
        // has to keep working. Queries ask for their own columns plus this.
        function roleColumn() {
          return roleColumnAvailable ? ", role, staff_titles" : "";
        }

        // A missing schema object looks different depending on where it was caught:
        // Postgres says 42703/42P01 with a "does not exist" message, PostgREST says
        // PGRST204 with a "Could not find the ... column" message, and Supabase can
        // hand back only the text. So the message is the dependable part.
        function isMissingSchemaObject(error) {
          var code = String((error === null || error === void 0 ? void 0 : error.code) || "");
          if (["42703", "42P01", "PGRST202", "PGRST204", "PGRST205"].includes(code)) return true;
          var message = String((error === null || error === void 0 ? void 0 : error.message) || "");
          return /does not exist|could not find the|did not find an image|schema cache/i.test(message);
        }

        // True when the caller should repeat the query without the role column.
        // Only a clear missing-column error turns the column off for the whole
        // session; any other failure just gets one blind retry, so a names-and-
        // statuses page can never be broken by the roles migration not running yet.
        function noteMissingRoleColumn(error) {
          if (!roleColumnAvailable) return false;
          if (isMissingSchemaObject(error)) roleColumnAvailable = false;
          return true;
        }
        function roleName(role) {
          var label = ROLE_LABELS[role];
          return label ? translate(label) : "";
        }
        function roleLabel(member) {
          return roleName(memberRole(member));
        }
        function appendRoleBadge(container, member) {
          var label = roleLabel(member);
          if (label) {
            var badge = document.createElement("span");
            badge.className = `role-badge ${memberRole(member)}`;
            badge.textContent = label;
            container.appendChild(badge);
          }
          var _iterator = _createForOfIteratorHelper(Array.isArray(member === null || member === void 0 ? void 0 : member.staff_titles) ? member.staff_titles : []),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var title = _step.value;
              var titleText = roleName(title);
              if (!titleText) continue;
              var _badge = document.createElement("span");
              _badge.className = `role-badge staff-title-badge ${title}`;
              _badge.textContent = titleText;
              container.appendChild(_badge);
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
        }
        function buildPlaceholder() {
          var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          svg.setAttribute("viewBox", "0 0 24 24");
          svg.setAttribute("aria-hidden", "true");
          var _iterator2 = _createForOfIteratorHelper(PLACEHOLDER_SVG_PATHS),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var _step2$value = _slicedToArray(_step2.value, 2),
                tag = _step2$value[0],
                attributes = _step2$value[1];
              var shape = document.createElementNS("http://www.w3.org/2000/svg", tag);
              for (var _i = 0, _Object$entries = Object.entries(attributes); _i < _Object$entries.length; _i++) {
                var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
                  name = _Object$entries$_i[0],
                  value = _Object$entries$_i[1];
                shape.setAttribute(name, value);
              }
              svg.appendChild(shape);
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          return svg;
        }
        function setMemberAvatar(container, member) {
          container.replaceChildren();
          var url = typeof (member === null || member === void 0 ? void 0 : member.avatar_url) === "string" ? member.avatar_url.trim() : "";
          if (/^https:\/\//.test(url)) {
            var image = document.createElement("img");
            image.src = url;
            image.alt = "";
            image.loading = "lazy";
            image.decoding = "async";
            image.addEventListener("error", () => {
              // A removed, expired, or blocked avatar must not leave the browser's
              // broken-image glyph in the profile tab or the user's own profile.
              if (image.parentElement === container) container.replaceChildren(buildPlaceholder());
            }, {
              once: true
            });
            container.appendChild(image);
            return;
          }
          container.appendChild(buildPlaceholder());
        }
      }
    };
  });
})();

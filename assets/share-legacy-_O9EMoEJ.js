;
(function () {
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  System.register(['./modulepreload-polyfill-legacy-DbynL9wD.js', './index-legacy-CypF8kLE.js'], function (exports, module) {
    'use strict';

    var createClient;
    return {
      setters: [null, module => {
        createClient = module.c;
      }],
      execute: function execute() {
        var _httpsPbljfmmliwhh, _sb_publishable_2N4Li;
        var projectUrl = (_httpsPbljfmmliwhh = "https://pbljfmmliwhhxjqgmrns.supabase.co") === null || _httpsPbljfmmliwhh === void 0 ? void 0 : _httpsPbljfmmliwhh.trim();
        var publishableKey = (_sb_publishable_2N4Li = "sb_publishable_2N4LicVxJjJFPQlXsdVgSA_Plv2nisk") === null || _sb_publishable_2N4Li === void 0 ? void 0 : _sb_publishable_2N4Li.trim();
        var appUrl = "https://joakim-12.github.io".replace(/\/+$/, "");
        var params = new URLSearchParams(window.location.search);
        var postId = params.get("post") || "";
        var isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(postId);
        var status = document.getElementById("shareStatus");
        var title = document.getElementById("shareTitle");
        var caption = document.getElementById("shareCaption");
        var video = document.getElementById("media");
        var image = document.getElementById("image");
        var openPost = document.getElementById("openPost");
        openPost.href = isUuid && params.get("audience") === "world" ? `${appUrl}/world.html#post-${encodeURIComponent(postId)}` : `${appUrl}/`;
        function safePublicUrl(value, videoFile = false) {
          try {
            var url = new URL(String(value || ""));
            var allowedExtension = videoFile ? /\.(mp4|webm|m4v|mov|3gp)$/i : /\.(jpe?g|png|webp|avif)$/i;
            if (url.protocol !== "https:" || url.hostname !== new URL(projectUrl).hostname) return "";
            if (!url.pathname.startsWith("/storage/v1/object/public/campus-world-media/") || !allowedExtension.test(url.pathname)) return "";
            return url.href;
          } catch (_unused) {
            return "";
          }
        }
        function mediaDetails(post) {
          var items = Array.isArray(post.media_items) ? post.media_items : [];
          var videoUrl = "";
          var posterUrl = safePublicUrl(params.get("preview"));
          var _iterator = _createForOfIteratorHelper(items),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var item = _step.value;
              if (typeof item === "string") {
                videoUrl || (videoUrl = safePublicUrl(item, true));
                posterUrl || (posterUrl = safePublicUrl(item));
                continue;
              }
              var url = String((item === null || item === void 0 ? void 0 : item.url) || "");
              var type = String((item === null || item === void 0 ? void 0 : item.type) || "");
              if (/^video(?:\/|$)/i.test(type) || /\.(mp4|webm|m4v|mov|3gp)(?:\?|$)/i.test(url)) {
                videoUrl || (videoUrl = safePublicUrl(url, true));
              } else if (/^image(?:\/|$)/i.test(type)) {
                posterUrl || (posterUrl = safePublicUrl(url));
              }
              posterUrl || (posterUrl = safePublicUrl(item === null || item === void 0 ? void 0 : item.thumbnail_url) || safePublicUrl(item === null || item === void 0 ? void 0 : item.poster_url));
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          var postUrl = String(post.image_url || "");
          videoUrl || (videoUrl = safePublicUrl(postUrl, true));
          posterUrl || (posterUrl = safePublicUrl(postUrl));
          return {
            videoUrl,
            posterUrl
          };
        }
        function showSharedPost() {
          return _showSharedPost.apply(this, arguments);
        }
        function _showSharedPost() {
          _showSharedPost = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
            var client, _yield$client$from$se, post, error, _yield$client$from$se2, profile, author, media, _t;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.p = _context.n) {
                case 0:
                  if (!(!isUuid || params.get("audience") !== "world")) {
                    _context.n = 1;
                    break;
                  }
                  status.textContent = "This shared post is private or unavailable. Open Campus Connect to view it if you have access.";
                  title.textContent = "Campus Connect";
                  return _context.a(2);
                case 1:
                  if (!(!projectUrl || !publishableKey)) {
                    _context.n = 2;
                    break;
                  }
                  status.textContent = "Campus Connect could not load this post. Please try again later.";
                  return _context.a(2);
                case 2:
                  _context.p = 2;
                  client = createClient(projectUrl, publishableKey, {
                    auth: {
                      persistSession: false,
                      autoRefreshToken: false
                    }
                  });
                  _context.n = 3;
                  return client.from("posts").select("id,user_id,caption,image_url,media_items,audience").eq("id", postId).eq("audience", "world").maybeSingle();
                case 3:
                  _yield$client$from$se = _context.v;
                  post = _yield$client$from$se.data;
                  error = _yield$client$from$se.error;
                  if (!(error || !post)) {
                    _context.n = 4;
                    break;
                  }
                  throw error || new Error("This public post is no longer available.");
                case 4:
                  _context.n = 5;
                  return client.from("profiles").select("username,full_name").eq("id", post.user_id).maybeSingle();
                case 5:
                  _yield$client$from$se2 = _context.v;
                  profile = _yield$client$from$se2.data;
                  author = String((profile === null || profile === void 0 ? void 0 : profile.username) || (profile === null || profile === void 0 ? void 0 : profile.full_name) || "A student").replace(/\s+/g, " ").trim().slice(0, 80);
                  title.textContent = `${author} on Campus Connect`;
                  caption.textContent = String(post.caption || "View this post from the Campus Connect community.").slice(0, 800);
                  media = mediaDetails(post);
                  if (!media.videoUrl) {
                    _context.n = 6;
                    break;
                  }
                  video.poster = media.posterUrl;
                  video.src = media.videoUrl;
                  video.hidden = false;
                  video.addEventListener("error", () => {
                    status.hidden = false;
                    status.textContent = "This video could not play here. Try opening it directly or use Chrome or Safari.";
                  }, {
                    once: true
                  });
                  _context.n = 8;
                  break;
                case 6:
                  if (!media.posterUrl) {
                    _context.n = 7;
                    break;
                  }
                  image.src = media.posterUrl;
                  image.id = "media";
                  image.hidden = false;
                  _context.n = 8;
                  break;
                case 7:
                  status.textContent = "This post has no publicly available media.";
                  return _context.a(2);
                case 8:
                  status.hidden = true;
                  _context.n = 10;
                  break;
                case 9:
                  _context.p = 9;
                  _t = _context.v;
                  console.error("Campus Connect shared post could not load:", _t);
                  status.textContent = "This post could not load. Check your internet connection and open the link again.";
                case 10:
                  return _context.a(2);
              }
            }, _callee, null, [[2, 9]]);
          }));
          return _showSharedPost.apply(this, arguments);
        }
        showSharedPost();
      }
    };
  });
})();

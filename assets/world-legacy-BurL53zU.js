;
(function () {
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./modulepreload-polyfill-legacy-DbynL9wD.js', './supabase-legacy-BcOfJ_FC.js', './index-legacy-CypF8kLE.js', './preload-helper-legacy-BE8yj2ir.js'], function (exports, module) {
    'use strict';

    var supabase;
    return {
      setters: [null, module => {
        supabase = module.s;
      }, null, null],
      execute: function execute() {
        var status = document.querySelector("#status");
        var feed = document.querySelector("#feed");
        var escapeText = value => String(value || "");
        var isVideo = url => /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(url || "");
        function renderPost(post) {
          var card = document.createElement("article");
          card.id = `post-${post.id}`;
          var author = document.createElement("div");
          author.className = "author";
          var avatar = document.createElement("span");
          avatar.className = "avatar";
          if (post.avatar_url && !post.avatar_url.startsWith("private-media:")) {
            var image = document.createElement("img");
            image.src = post.avatar_url;
            image.alt = "";
            avatar.append(image);
          } else {
            avatar.textContent = escapeText(post.full_name || post.username || "M").slice(0, 1).toUpperCase();
          }
          var name = document.createElement("div");
          var strong = document.createElement("strong");
          strong.textContent = escapeText(post.full_name || post.username || "Campus Connect member");
          var time = document.createElement("small");
          time.textContent = new Date(post.created_at).toLocaleString();
          name.append(strong, time);
          author.append(avatar, name);
          card.append(author);
          if (post.image_url) {
            var media = document.createElement(isVideo(post.image_url) ? "video" : "img");
            media.src = post.image_url;
            if (media.tagName === "VIDEO") {
              media.controls = true;
              media.playsInline = true;
            } else {
              media.alt = "Photo shared publicly";
              media.loading = "lazy";
            }
            card.append(media);
          }
          if (post.caption) {
            var caption = document.createElement("p");
            caption.className = "caption";
            caption.textContent = post.caption;
            card.append(caption);
          }
          return card;
        }
        function loadPublicPosts() {
          return _loadPublicPosts.apply(this, arguments);
        }
        function _loadPublicPosts() {
          _loadPublicPosts = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
            var _yield$supabase$from$, data, error, requestedPost, _t;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.p = _context.n) {
                case 0:
                  _context.p = 0;
                  _context.n = 1;
                  return supabase.from("world_posts_public").select("id, caption, image_url, created_at, full_name, username, avatar_url").order("created_at", {
                    ascending: false
                  }).limit(50);
                case 1:
                  _yield$supabase$from$ = _context.v;
                  data = _yield$supabase$from$.data;
                  error = _yield$supabase$from$.error;
                  if (!error) {
                    _context.n = 2;
                    break;
                  }
                  throw error;
                case 2:
                  if (!(data !== null && data !== void 0 && data.length)) {
                    status.textContent = "No public posts yet.";
                  } else {
                    status.hidden = true;
                    feed.replaceChildren(...data.map(renderPost));
                    requestedPost = window.location.hash.slice(1).replace(/^post-/, "");
                    if (/^[0-9a-f-]{36}$/i.test(requestedPost)) {
                      window.setTimeout(() => {
                        var _document$getElementB;
                        return (_document$getElementB = document.getElementById(`post-${requestedPost}`)) === null || _document$getElementB === void 0 ? void 0 : _document$getElementB.scrollIntoView({
                          behavior: "smooth"
                        });
                      }, 80);
                    }
                  }
                  _context.n = 4;
                  break;
                case 3:
                  _context.p = 3;
                  _t = _context.v;
                  console.error("Could not load public posts:", _t);
                  status.textContent = "Public posts are temporarily unavailable. Please try again later.";
                case 4:
                  return _context.a(2);
              }
            }, _callee, null, [[0, 3]]);
          }));
          return _loadPublicPosts.apply(this, arguments);
        }
        void loadPublicPosts();
      }
    };
  });
})();

;
(function () {
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./preload-helper-legacy-BE8yj2ir.js', './supabase-legacy-BcOfJ_FC.js', './index-legacy-CypF8kLE.js'], function (exports, module) {
    'use strict';

    var __vitePreload, Capacitor, registerPlugin;
    return {
      setters: [module => {
        __vitePreload = module._;
      }, module => {
        Capacitor = module.C;
        registerPlugin = module.a;
      }, null],
      execute: function execute() {
        exports({
          saveMediaToGallery: saveMediaToGallery,
          saveMediaToPhone: saveMediaToPhone,
          saveResultMessage: saveResultMessage
        });
        var Gallery = registerPlugin("Gallery");

        /* Saving a file has three different answers depending on where the app runs.
           The installed APK is a WebView with no download manager: clicking a blob
           link there is silently dropped, so the old code reported "Saved" for a file
           that never reached the phone. Native builds hand the file to the system
           browser (which does download) or to the Android share sheet instead. */
        function fetchAsBlob(_x) {
          return _fetchAsBlob.apply(this, arguments);
        }
        function _fetchAsBlob() {
          _fetchAsBlob = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(url) {
            var response;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  _context.n = 1;
                  return fetch(url, {
                    mode: "cors"
                  });
                case 1:
                  response = _context.v;
                  if (response.ok) {
                    _context.n = 2;
                    break;
                  }
                  throw new Error(`The media server replied ${response.status}.`);
                case 2:
                  return _context.a(2, response.blob());
              }
            }, _callee);
          }));
          return _fetchAsBlob.apply(this, arguments);
        }
        function shareThroughSystem(_x2, _x3) {
          return _shareThroughSystem.apply(this, arguments);
        }
        function _shareThroughSystem() {
          _shareThroughSystem = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(filename, url) {
            var _yield$__vitePreload, Share, _t;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.p = _context3.n) {
                case 0:
                  _context3.p = 0;
                  _context3.n = 1;
                  return __vitePreload(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
                    var _yield$module$import$, Share;
                    return _regenerator().w(function (_context2) {
                      while (1) switch (_context2.n) {
                        case 0:
                          _context2.n = 1;
                          return module.import('./offline-banner-legacy-BUvCFmJK.js').then(n => n.n);
                        case 1:
                          _yield$module$import$ = _context2.v;
                          Share = _yield$module$import$.Share;
                          return _context2.a(2, {
                            Share
                          });
                      }
                    }, _callee2);
                  })), false              ? __VITE_PRELOAD__ : void 0);
                case 1:
                  _yield$__vitePreload = _context3.v;
                  Share = _yield$__vitePreload.Share;
                  _context3.n = 2;
                  return Share.share({
                    title: filename,
                    url,
                    dialogTitle: filename
                  });
                case 2:
                  return _context3.a(2, true);
                case 3:
                  _context3.p = 3;
                  _t = _context3.v;
                  console.error("Native share failed:", _t);
                  return _context3.a(2, false);
              }
            }, _callee3, null, [[0, 3]]);
          }));
          return _shareThroughSystem.apply(this, arguments);
        }
        function downloadInBrowser(_x4, _x5) {
          return _downloadInBrowser.apply(this, arguments);
        }
        function _downloadInBrowser() {
          _downloadInBrowser = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(url, filename) {
            var blob, link, objectURL;
            return _regenerator().w(function (_context4) {
              while (1) switch (_context4.n) {
                case 0:
                  _context4.n = 1;
                  return fetchAsBlob(url);
                case 1:
                  blob = _context4.v;
                  link = document.createElement("a");
                  if (!(typeof link.download !== "string")) {
                    _context4.n = 2;
                    break;
                  }
                  throw new Error("This browser blocks direct downloads.");
                case 2:
                  objectURL = URL.createObjectURL(blob);
                  link.href = objectURL;
                  link.download = filename;
                  document.body.appendChild(link);
                  link.click();
                  link.remove();
                  window.setTimeout(() => URL.revokeObjectURL(objectURL), 60000);
                case 3:
                  return _context4.a(2);
              }
            }, _callee4);
          }));
          return _downloadInBrowser.apply(this, arguments);
        }
        function saveMediaToPhone(_x6) {
          return _saveMediaToPhone.apply(this, arguments);
        }
        function _saveMediaToPhone() {
          _saveMediaToPhone = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(url, {
            filename = "campus-connect-media"
          } = {}) {
            var _String$split$pop, extension, mimeType, opened, _opened, _t2, _t3;
            return _regenerator().w(function (_context5) {
              while (1) switch (_context5.p = _context5.n) {
                case 0:
                  if (url) {
                    _context5.n = 1;
                    break;
                  }
                  return _context5.a(2, {
                    ok: false,
                    message: "There is nothing to download here."
                  });
                case 1:
                  if (!Capacitor.isNativePlatform()) {
                    _context5.n = 9;
                    break;
                  }
                  if (!(Capacitor.getPlatform() === "android")) {
                    _context5.n = 5;
                    break;
                  }
                  extension = (_String$split$pop = String(filename).split(".").pop()) === null || _String$split$pop === void 0 ? void 0 : _String$split$pop.toLowerCase();
                  mimeType = extension === "mp4" || extension === "m4v" || extension === "mov" || extension === "webm" ? extension === "webm" ? "video/webm" : "video/mp4" : extension === "png" ? "image/png" : extension === "gif" ? "image/gif" : extension === "webp" ? "image/webp" : "image/jpeg";
                  _context5.p = 2;
                  _context5.n = 3;
                  return Gallery.save({
                    url,
                    filename,
                    mimeType
                  });
                case 3:
                  return _context5.a(2, {
                    ok: true,
                    mode: "download"
                  });
                case 4:
                  _context5.p = 4;
                  _t2 = _context5.v;
                  console.error("Could not save media to Android gallery:", _t2);
                  return _context5.a(2, {
                    ok: false,
                    message: (_t2 === null || _t2 === void 0 ? void 0 : _t2.message) || "Could not save this media to your phone. Check your connection and try again."
                  });
                case 5:
                  opened = window.open(url, "_blank", "noopener");
                  if (!opened) {
                    _context5.n = 6;
                    break;
                  }
                  return _context5.a(2, {
                    ok: true,
                    mode: "browser"
                  });
                case 6:
                  _context5.n = 7;
                  return shareThroughSystem(filename, url);
                case 7:
                  if (!_context5.v) {
                    _context5.n = 8;
                    break;
                  }
                  return _context5.a(2, {
                    ok: true,
                    mode: "share"
                  });
                case 8:
                  return _context5.a(2, {
                    ok: false,
                    message: "Could not save this media. Check your connection and try again."
                  });
                case 9:
                  _context5.p = 9;
                  _context5.n = 10;
                  return downloadInBrowser(url, filename);
                case 10:
                  return _context5.a(2, {
                    ok: true,
                    mode: "download"
                  });
                case 11:
                  _context5.p = 11;
                  _t3 = _context5.v;
                  console.error("Could not download media:", _t3);
                  _opened = window.open(url, "_blank", "noopener");
                  return _context5.a(2, _opened ? {
                    ok: true,
                    mode: "browser"
                  } : {
                    ok: false,
                    message: "Could not save this file.",
                    detail: _t3.message
                  });
              }
            }, _callee5, null, [[9, 11], [2, 4]]);
          }));
          return _saveMediaToPhone.apply(this, arguments);
        }
        function saveMediaToGallery(_x7) {
          return _saveMediaToGallery.apply(this, arguments);
        }
        function _saveMediaToGallery() {
          _saveMediaToGallery = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(url, {
            filename = "campus-connect-media",
            mimeType = "application/octet-stream"
          } = {}) {
            var _t4;
            return _regenerator().w(function (_context6) {
              while (1) switch (_context6.p = _context6.n) {
                case 0:
                  if (url) {
                    _context6.n = 1;
                    break;
                  }
                  return _context6.a(2, {
                    ok: false,
                    message: "There is nothing to download here."
                  });
                case 1:
                  if (!(Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android")) {
                    _context6.n = 2;
                    break;
                  }
                  return _context6.a(2, Gallery.save({
                    url,
                    filename,
                    mimeType
                  }));
                case 2:
                  _context6.p = 2;
                  _context6.n = 3;
                  return downloadInBrowser(url, filename);
                case 3:
                  return _context6.a(2, {
                    ok: true,
                    mode: "download"
                  });
                case 4:
                  _context6.p = 4;
                  _t4 = _context6.v;
                  console.error("Could not save media:", _t4);
                  return _context6.a(2, {
                    ok: false,
                    message: _t4.message
                  });
              }
            }, _callee6, null, [[2, 4]]);
          }));
          return _saveMediaToGallery.apply(this, arguments);
        }
        function saveResultMessage(mode) {
          switch (mode) {
            case "download":
              return "Saved. Check your Downloads or Photos app.";
            case "browser":
              return "Opened in your browser. Hold the image to save it, or use its menu.";
            case "share":
              return "Choose where to keep it in the panel that just opened.";
            default:
              return "";
          }
        }
      }
    };
  });
})();

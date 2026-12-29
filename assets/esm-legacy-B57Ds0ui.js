;
(function () {
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register([], function (exports, module) {
    'use strict';

    return {
      execute: function execute() {
        var ERROR_RESPONSE_BODY_READER = new Error("failed to get response body reader");
        var ERROR_INCOMPLETED_DOWNLOAD = new Error("failed to complete download");
        var HeaderContentLength = "Content-Length";
        var readFromBlobOrFile = blob => new Promise((resolve, reject) => {
          var fileReader = new FileReader();
          fileReader.onload = () => {
            var result = fileReader.result;
            if (result instanceof ArrayBuffer) {
              resolve(new Uint8Array(result));
            } else {
              resolve(new Uint8Array());
            }
          };
          fileReader.onerror = event => {
            var _event$target;
            reject(Error(`File could not be read! Code=${(event === null || event === void 0 || (_event$target = event.target) === null || _event$target === void 0 || (_event$target = _event$target.error) === null || _event$target === void 0 ? void 0 : _event$target.code) || -1}`));
          };
          fileReader.readAsArrayBuffer(blob);
        });
        /**
         * An util function to fetch data from url string, base64, URL, File or Blob format.
         *
         * Examples:
         * ```ts
         * // URL
         * await fetchFile("http://localhost:3000/video.mp4");
         * // base64
         * await fetchFile("data:<type>;base64,wL2dvYWwgbW9yZ...");
         * // URL
         * await fetchFile(new URL("video.mp4", import.meta.url));
         * // File
         * fileInput.addEventListener('change', (e) => {
         *   await fetchFile(e.target.files[0]);
         * });
         * // Blob
         * const blob = new Blob(...);
         * await fetchFile(blob);
         * ```
         */
        var fetchFile = exports("fetchFile", /*#__PURE__*/function () {
          var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(file) {
            var data;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  if (!(typeof file === "string")) {
                    _context.n = 5;
                    break;
                  }
                  if (!/data:_data\/([a-zA-Z]*);base64,([^"]*)/.test(file)) {
                    _context.n = 1;
                    break;
                  }
                  data = atob(file.split(",")[1]).split("").map(c => c.charCodeAt(0));
                  /* From remote server/URL */
                  _context.n = 4;
                  break;
                case 1:
                  _context.n = 2;
                  return fetch(file);
                case 2:
                  _context.n = 3;
                  return _context.v.arrayBuffer();
                case 3:
                  data = _context.v;
                case 4:
                  _context.n = 11;
                  break;
                case 5:
                  if (!(file instanceof URL)) {
                    _context.n = 8;
                    break;
                  }
                  _context.n = 6;
                  return fetch(file);
                case 6:
                  _context.n = 7;
                  return _context.v.arrayBuffer();
                case 7:
                  data = _context.v;
                  _context.n = 11;
                  break;
                case 8:
                  if (!(file instanceof File || file instanceof Blob)) {
                    _context.n = 10;
                    break;
                  }
                  _context.n = 9;
                  return readFromBlobOrFile(file);
                case 9:
                  data = _context.v;
                  _context.n = 11;
                  break;
                case 10:
                  return _context.a(2, new Uint8Array());
                case 11:
                  return _context.a(2, new Uint8Array(data));
              }
            }, _callee);
          }));
          return function (_x) {
            return _ref.apply(this, arguments);
          };
        }());
        /**
         * importScript dynamically import a script, useful when you
         * want to use different versions of ffmpeg.wasm based on environment.
         *
         * Example:
         *
         * ```ts
         * await importScript("http://localhost:3000/ffmpeg.js");
         * ```
         */
        var importScript = exports("importScript", /*#__PURE__*/function () {
          var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(url) {
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  return _context2.a(2, new Promise(resolve => {
                    var script = document.createElement("script");
                    var eventHandler = () => {
                      script.removeEventListener("load", eventHandler);
                      resolve();
                    };
                    script.src = url;
                    script.type = "text/javascript";
                    script.addEventListener("load", eventHandler);
                    document.getElementsByTagName("head")[0].appendChild(script);
                  }));
              }
            }, _callee2);
          }));
          return function (_x2) {
            return _ref2.apply(this, arguments);
          };
        }());
        /**
         * Download content of a URL with progress.
         *
         * Progress only works when Content-Length is provided by the server.
         *
         */
        var downloadWithProgress = exports("downloadWithProgress", /*#__PURE__*/function () {
          var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(url, cb) {
            var resp, buf, _resp$body, total, reader, chunks, received, _yield$reader$read, done, value, delta, data, position, _i, _chunks, chunk, _t;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.p = _context3.n) {
                case 0:
                  _context3.n = 1;
                  return fetch(url);
                case 1:
                  resp = _context3.v;
                  _context3.p = 2;
                  // Set total to -1 to indicate that there is not Content-Type Header.
                  total = parseInt(resp.headers.get(HeaderContentLength) || "-1");
                  reader = (_resp$body = resp.body) === null || _resp$body === void 0 ? void 0 : _resp$body.getReader();
                  if (reader) {
                    _context3.n = 3;
                    break;
                  }
                  throw ERROR_RESPONSE_BODY_READER;
                case 3:
                  chunks = [];
                  received = 0;
                case 4:
                  _context3.n = 5;
                  return reader.read();
                case 5:
                  _yield$reader$read = _context3.v;
                  done = _yield$reader$read.done;
                  value = _yield$reader$read.value;
                  delta = value ? value.length : 0;
                  if (!done) {
                    _context3.n = 7;
                    break;
                  }
                  if (!(total != -1 && total !== received)) {
                    _context3.n = 6;
                    break;
                  }
                  throw ERROR_INCOMPLETED_DOWNLOAD;
                case 6:
                  cb && cb({
                    url,
                    total,
                    received,
                    delta,
                    done
                  });
                  return _context3.a(3, 9);
                case 7:
                  chunks.push(value);
                  received += delta;
                  cb && cb({
                    url,
                    total,
                    received,
                    delta,
                    done
                  });
                case 8:
                  _context3.n = 4;
                  break;
                case 9:
                  data = new Uint8Array(received);
                  position = 0;
                  for (_i = 0, _chunks = chunks; _i < _chunks.length; _i++) {
                    chunk = _chunks[_i];
                    data.set(chunk, position);
                    position += chunk.length;
                  }
                  buf = data.buffer;
                  _context3.n = 12;
                  break;
                case 10:
                  _context3.p = 10;
                  _t = _context3.v;
                  console.log(`failed to send download progress event: `, _t);
                  // Fetch arrayBuffer directly when it is not possible to get progress.
                  _context3.n = 11;
                  return resp.arrayBuffer();
                case 11:
                  buf = _context3.v;
                  cb && cb({
                    url,
                    total: buf.byteLength,
                    received: buf.byteLength,
                    delta: 0,
                    done: true
                  });
                case 12:
                  return _context3.a(2, buf);
              }
            }, _callee3, null, [[2, 10]]);
          }));
          return function (_x3, _x4) {
            return _ref3.apply(this, arguments);
          };
        }());
        /**
         * toBlobURL fetches data from an URL and return a blob URL.
         *
         * Example:
         *
         * ```ts
         * await toBlobURL("http://localhost:3000/ffmpeg.js", "text/javascript");
         * ```
         */
        var toBlobURL = exports("toBlobURL", /*#__PURE__*/function () {
          var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(url, mimeType, progress = false, cb) {
            var buf, blob, _t2;
            return _regenerator().w(function (_context4) {
              while (1) switch (_context4.n) {
                case 0:
                  if (!progress) {
                    _context4.n = 2;
                    break;
                  }
                  _context4.n = 1;
                  return downloadWithProgress(url, cb);
                case 1:
                  _t2 = _context4.v;
                  _context4.n = 5;
                  break;
                case 2:
                  _context4.n = 3;
                  return fetch(url);
                case 3:
                  _context4.n = 4;
                  return _context4.v.arrayBuffer();
                case 4:
                  _t2 = _context4.v;
                case 5:
                  buf = _t2;
                  blob = new Blob([buf], {
                    type: mimeType
                  });
                  return _context4.a(2, URL.createObjectURL(blob));
              }
            }, _callee4);
          }));
          return function (_x5, _x6) {
            return _ref4.apply(this, arguments);
          };
        }());
      }
    };
  });
})();

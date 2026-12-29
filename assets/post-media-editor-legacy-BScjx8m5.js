;
(function () {
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./video-convert-legacy-eykUqbHt.js', './preload-helper-legacy-BE8yj2ir.js'], function (exports, module) {
    'use strict';

    var isVideoFile, watermarkPostVideo;
    return {
      setters: [module => {
        isVideoFile = module.isVideoFile;
        watermarkPostVideo = module.watermarkPostVideo;
      }, null],
      execute: function execute() {
        exports("editPostMedia", editPostMedia);
        var BRAND_ICON_URL = "/icons/icon-192.png";
        function clamp(value, min, max) {
          return Math.min(max, Math.max(min, Number(value) || 0));
        }
        function iconImage() {
          return _iconImage.apply(this, arguments);
        }
        function _iconImage() {
          _iconImage = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
            var response, blob, url, image;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.p = _context.n) {
                case 0:
                  _context.n = 1;
                  return fetch(BRAND_ICON_URL, {
                    cache: "force-cache"
                  });
                case 1:
                  response = _context.v;
                  if (response.ok) {
                    _context.n = 2;
                    break;
                  }
                  throw new Error("Campus Connect's watermark icon could not be loaded.");
                case 2:
                  _context.n = 3;
                  return response.blob();
                case 3:
                  blob = _context.v;
                  if (!(typeof createImageBitmap === "function")) {
                    _context.n = 4;
                    break;
                  }
                  return _context.a(2, createImageBitmap(blob));
                case 4:
                  url = URL.createObjectURL(blob);
                  _context.p = 5;
                  image = new Image();
                  image.src = url;
                  _context.n = 6;
                  return image.decode();
                case 6:
                  return _context.a(2, image);
                case 7:
                  _context.p = 7;
                  URL.revokeObjectURL(url);
                  return _context.f(7);
                case 8:
                  return _context.a(2);
              }
            }, _callee, null, [[5,, 7, 8]]);
          }));
          return _iconImage.apply(this, arguments);
        }
        function loadPhoto(file) {
          if (typeof createImageBitmap === "function") return createImageBitmap(file);
          return new Promise((resolve, reject) => {
            var url = URL.createObjectURL(file);
            var image = new Image();
            image.onload = () => {
              URL.revokeObjectURL(url);
              resolve(image);
            };
            image.onerror = () => {
              URL.revokeObjectURL(url);
              reject(new Error("This photo could not be opened for editing."));
            };
            image.src = url;
          });
        }
        function canvasBlob(canvas, type, quality) {
          return new Promise((resolve, reject) => {
            canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("The edited photo could not be saved.")), type, quality);
          });
        }
        function editPostMedia(_x) {
          return _editPostMedia.apply(this, arguments);
        }
        function _editPostMedia() {
          _editPostMedia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(file, options = {}, onProgress = () => {}) {
            var _options$brightness, _options$contrast, _options$saturation;
            var edits, result, _bitmap$close, bitmap, quarterTurn, canvas, context, icon, minSide, markHeight, iconSize, fontSize, text, padding, pillWidth, pillHeight, x, y, radius, type, blob, extension, basename;
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  if (file) {
                    _context2.n = 1;
                    break;
                  }
                  throw new Error("Choose a photo or video first.");
                case 1:
                  edits = {
                    brightness: clamp((_options$brightness = options.brightness) !== null && _options$brightness !== void 0 ? _options$brightness : 100, 50, 150),
                    contrast: clamp((_options$contrast = options.contrast) !== null && _options$contrast !== void 0 ? _options$contrast : 100, 50, 150),
                    saturation: clamp((_options$saturation = options.saturation) !== null && _options$saturation !== void 0 ? _options$saturation : 100, 0, 200),
                    rotation: ((Number(options.rotation) || 0) % 360 + 360) % 360
                  };
                  if (!isVideoFile(file)) {
                    _context2.n = 3;
                    break;
                  }
                  _context2.n = 2;
                  return watermarkPostVideo(file, edits, onProgress);
                case 2:
                  result = _context2.v;
                  _context2.n = 8;
                  break;
                case 3:
                  _context2.n = 4;
                  return loadPhoto(file);
                case 4:
                  bitmap = _context2.v;
                  quarterTurn = edits.rotation % 180 !== 0;
                  canvas = document.createElement("canvas");
                  canvas.width = quarterTurn ? bitmap.height : bitmap.width;
                  canvas.height = quarterTurn ? bitmap.width : bitmap.height;
                  context = canvas.getContext("2d", {
                    alpha: false
                  });
                  if (context) {
                    _context2.n = 5;
                    break;
                  }
                  throw new Error("Photo editing is not available on this phone.");
                case 5:
                  context.fillStyle = "#fff";
                  context.fillRect(0, 0, canvas.width, canvas.height);
                  context.filter = `brightness(${edits.brightness}%) contrast(${edits.contrast}%) saturate(${edits.saturation}%)`;
                  context.translate(canvas.width / 2, canvas.height / 2);
                  context.rotate(edits.rotation * Math.PI / 180);
                  context.drawImage(bitmap, -bitmap.width / 2, -bitmap.height / 2);
                  (_bitmap$close = bitmap.close) === null || _bitmap$close === void 0 || _bitmap$close.call(bitmap);
                  _context2.n = 6;
                  return iconImage();
                case 6:
                  icon = _context2.v;
                  minSide = Math.min(canvas.width, canvas.height);
                  markHeight = Math.max(30, Math.min(66, Math.round(minSide * 0.11)));
                  iconSize = Math.round(markHeight * 0.74);
                  fontSize = Math.max(12, Math.round(markHeight * 0.33));
                  context.filter = "none";
                  context.font = `700 ${fontSize}px system-ui, sans-serif`;
                  text = "Campus Connect";
                  padding = Math.round(markHeight * 0.22);
                  pillWidth = Math.min(canvas.width - 20, iconSize + padding * 3 + context.measureText(text).width);
                  pillHeight = Math.min(markHeight, canvas.height - 20);
                  x = canvas.width - pillWidth - Math.max(10, Math.round(minSide * 0.025));
                  y = canvas.height - pillHeight - Math.max(10, Math.round(minSide * 0.025));
                  radius = pillHeight / 2;
                  context.fillStyle = "rgba(10, 16, 24, 0.72)";
                  context.beginPath();
                  if (typeof context.roundRect === "function") context.roundRect(x, y, pillWidth, pillHeight, radius);else context.rect(x, y, pillWidth, pillHeight);
                  context.fill();
                  context.drawImage(icon, x + padding, y + (pillHeight - iconSize) / 2, iconSize, iconSize);
                  icon.close();
                  context.fillStyle = "#fff";
                  context.textBaseline = "middle";
                  context.fillText(text, x + padding * 2 + iconSize, y + pillHeight / 2, Math.max(0, pillWidth - iconSize - padding * 3));
                  type = file.type === "image/png" ? "image/png" : "image/jpeg";
                  _context2.n = 7;
                  return canvasBlob(canvas, type, 0.93);
                case 7:
                  blob = _context2.v;
                  extension = type === "image/png" ? ".png" : ".jpg";
                  basename = String(file.name || "photo").replace(/\.[^.]+$/, "");
                  result = new File([blob], `${basename}-campus-connect${extension}`, {
                    type,
                    lastModified: Date.now()
                  });
                case 8:
                  return _context2.a(2, result);
              }
            }, _callee2);
          }));
          return _editPostMedia.apply(this, arguments);
        }
      }
    };
  });
})();

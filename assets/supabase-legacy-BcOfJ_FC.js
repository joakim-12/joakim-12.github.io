;
(function () {
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./index-legacy-CypF8kLE.js', './preload-helper-legacy-BE8yj2ir.js'], function (exports, module) {
    'use strict';

    var createClient, __vitePreload;
    return {
      setters: [module => {
        createClient = module.c;
      }, module => {
        __vitePreload = module._;
      }],
      execute: function execute() {
        var _httpsPbljfmmliwhh, _sb_publishable_2N4Li;
        exports({
          b: rememberOfflineUser,
          c: isServiceRestrictedError,
          d: isNetworkError,
          e: readOfflineUser,
          f: forgetOfflineUser,
          i: isServiceRestrictedMode,
          r: resolveBootUser
        });

        /*! Capacitor: https://capacitorjs.com/ - MIT License */
        var ExceptionCode;
        (function (ExceptionCode) {
          /**
           * API is not implemented.
           *
           * This usually means the API can't be used because it is not implemented for
           * the current platform.
           */
          ExceptionCode["Unimplemented"] = "UNIMPLEMENTED";
          /**
           * API is not available.
           *
           * This means the API can't be used right now because:
           *   - it is currently missing a prerequisite, such as network connectivity
           *   - it requires a particular platform or browser version
           */
          ExceptionCode["Unavailable"] = "UNAVAILABLE";
        })(ExceptionCode || (ExceptionCode = {}));
        class CapacitorException extends Error {
          constructor(message, code, data) {
            super(message);
            this.message = message;
            this.code = code;
            this.data = data;
          }
        }
        var getPlatformId = win => {
          var _a, _b;
          if (win === null || win === void 0 ? void 0 : win.androidBridge) {
            return 'android';
          } else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) {
            return 'ios';
          } else {
            return 'web';
          }
        };
        var createCapacitor = win => {
          var capCustomPlatform = win.CapacitorCustomPlatform || null;
          var cap = win.Capacitor || {};
          var Plugins = cap.Plugins = cap.Plugins || {};
          var getPlatform = () => {
            return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
          };
          var isNativePlatform = () => getPlatform() !== 'web';
          var isPluginAvailable = pluginName => {
            var plugin = registeredPlugins.get(pluginName);
            if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) {
              // JS implementation available for the current platform.
              return true;
            }
            if (getPluginHeader(pluginName)) {
              // Native implementation available.
              return true;
            }
            return false;
          };
          var getPluginHeader = pluginName => {
            var _a;
            return (_a = cap.PluginHeaders) === null || _a === void 0 ? void 0 : _a.find(h => h.name === pluginName);
          };
          var handleError = err => win.console.error(err);
          var registeredPlugins = new Map();
          var registerPlugin = (pluginName, jsImplementations = {}) => {
            var registeredPlugin = registeredPlugins.get(pluginName);
            if (registeredPlugin) {
              console.warn(`Capacitor plugin "${pluginName}" already registered. Cannot register plugins twice.`);
              return registeredPlugin.proxy;
            }
            var platform = getPlatform();
            var pluginHeader = getPluginHeader(pluginName);
            var jsImplementation;
            var loadPluginImplementation = /*#__PURE__*/function () {
              var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
                var _t, _t2;
                return _regenerator().w(function (_context) {
                  while (1) switch (_context.n) {
                    case 0:
                      if (!(!jsImplementation && platform in jsImplementations)) {
                        _context.n = 4;
                        break;
                      }
                      if (!(typeof jsImplementations[platform] === 'function')) {
                        _context.n = 2;
                        break;
                      }
                      _context.n = 1;
                      return jsImplementations[platform]();
                    case 1:
                      _t = jsImplementation = _context.v;
                      _context.n = 3;
                      break;
                    case 2:
                      _t = jsImplementation = jsImplementations[platform];
                    case 3:
                      jsImplementation = _t;
                      _context.n = 8;
                      break;
                    case 4:
                      if (!(capCustomPlatform !== null && !jsImplementation && 'web' in jsImplementations)) {
                        _context.n = 8;
                        break;
                      }
                      if (!(typeof jsImplementations['web'] === 'function')) {
                        _context.n = 6;
                        break;
                      }
                      _context.n = 5;
                      return jsImplementations['web']();
                    case 5:
                      _t2 = jsImplementation = _context.v;
                      _context.n = 7;
                      break;
                    case 6:
                      _t2 = jsImplementation = jsImplementations['web'];
                    case 7:
                      jsImplementation = _t2;
                    case 8:
                      return _context.a(2, jsImplementation);
                  }
                }, _callee);
              }));
              return function loadPluginImplementation() {
                return _ref.apply(this, arguments);
              };
            }();
            var createPluginMethod = (impl, prop) => {
              var _a, _b;
              if (pluginHeader) {
                var methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find(m => prop === m.name);
                if (methodHeader) {
                  if (methodHeader.rtype === 'promise') {
                    return options => cap.nativePromise(pluginName, prop.toString(), options);
                  } else {
                    return (options, callback) => cap.nativeCallback(pluginName, prop.toString(), options, callback);
                  }
                } else if (impl) {
                  return (_a = impl[prop]) === null || _a === void 0 ? void 0 : _a.bind(impl);
                }
              } else if (impl) {
                return (_b = impl[prop]) === null || _b === void 0 ? void 0 : _b.bind(impl);
              } else {
                throw new CapacitorException(`"${pluginName}" plugin is not implemented on ${platform}`, ExceptionCode.Unimplemented);
              }
            };
            var createPluginMethodWrapper = prop => {
              var remove;
              var wrapper = (...args) => {
                var p = loadPluginImplementation().then(impl => {
                  var fn = createPluginMethod(impl, prop);
                  if (fn) {
                    var _p = fn(...args);
                    remove = _p === null || _p === void 0 ? void 0 : _p.remove;
                    return _p;
                  } else {
                    throw new CapacitorException(`"${pluginName}.${prop}()" is not implemented on ${platform}`, ExceptionCode.Unimplemented);
                  }
                });
                if (prop === 'addListener') {
                  p.remove = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
                    return _regenerator().w(function (_context2) {
                      while (1) switch (_context2.n) {
                        case 0:
                          return _context2.a(2, remove());
                      }
                    }, _callee2);
                  }));
                }
                return p;
              };
              // Some flair ✨
              wrapper.toString = () => `${prop.toString()}() { [capacitor code] }`;
              Object.defineProperty(wrapper, 'name', {
                value: prop,
                writable: false,
                configurable: false
              });
              return wrapper;
            };
            var addListener = createPluginMethodWrapper('addListener');
            var removeListener = createPluginMethodWrapper('removeListener');
            var addListenerNative = (eventName, callback) => {
              // keep only the callback id: the wrapper promise's `remove` closure retains the callback
              var call = addListener({
                eventName
              }, callback).then(callbackId => callbackId);
              var remove = /*#__PURE__*/function () {
                var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
                  var callbackId;
                  return _regenerator().w(function (_context3) {
                    while (1) switch (_context3.n) {
                      case 0:
                        _context3.n = 1;
                        return call;
                      case 1:
                        callbackId = _context3.v;
                        _context3.n = 2;
                        return removeListener({
                          eventName,
                          callbackId
                        });
                      case 2:
                        return _context3.a(2);
                    }
                  }, _callee3);
                }));
                return function remove() {
                  return _ref3.apply(this, arguments);
                };
              }();
              var p = new Promise(resolve => call.then(() => resolve({
                remove
              })));
              p.remove = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
                return _regenerator().w(function (_context4) {
                  while (1) switch (_context4.n) {
                    case 0:
                      console.warn(`Using addListener() without 'await' is deprecated.`);
                      _context4.n = 1;
                      return remove();
                    case 1:
                      return _context4.a(2);
                  }
                }, _callee4);
              }));
              return p;
            };
            var proxy = new Proxy({}, {
              get(_, prop) {
                switch (prop) {
                  // https://github.com/facebook/react/issues/20030
                  case '$$typeof':
                    return undefined;
                  case 'toJSON':
                    return () => ({});
                  case 'addListener':
                    return pluginHeader ? addListenerNative : addListener;
                  case 'removeListener':
                    return removeListener;
                  default:
                    return createPluginMethodWrapper(prop);
                }
              }
            });
            Plugins[pluginName] = proxy;
            registeredPlugins.set(pluginName, {
              name: pluginName,
              proxy,
              platforms: new Set([...Object.keys(jsImplementations), ...(pluginHeader ? [platform] : [])])
            });
            return proxy;
          };
          // Add in convertFileSrc for web, it will already be available in native context
          if (!cap.convertFileSrc) {
            cap.convertFileSrc = filePath => filePath;
          }
          cap.getPlatform = getPlatform;
          cap.handleError = handleError;
          cap.isNativePlatform = isNativePlatform;
          cap.isPluginAvailable = isPluginAvailable;
          cap.registerPlugin = registerPlugin;
          cap.Exception = CapacitorException;
          cap.DEBUG = !!cap.DEBUG;
          cap.isLoggingEnabled = !!cap.isLoggingEnabled;
          return cap;
        };
        var initCapacitorGlobal = win => win.Capacitor = createCapacitor(win);
        var Capacitor = exports("C", /*#__PURE__*/initCapacitorGlobal(typeof globalThis !== 'undefined' ? globalThis : typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : {}));
        var registerPlugin = exports("a", Capacitor.registerPlugin);

        /**
         * Base class web plugins should extend.
         */
        class WebPlugin {
          constructor() {
            this.listeners = {};
            this.retainedEventArguments = {};
            this.windowListeners = {};
          }
          addListener(eventName, listenerFunc) {
            var _this = this;
            var firstListener = false;
            var listeners = this.listeners[eventName];
            if (!listeners) {
              this.listeners[eventName] = [];
              firstListener = true;
            }
            this.listeners[eventName].push(listenerFunc);
            // If we haven't added a window listener for this event and it requires one,
            // go ahead and add it
            var windowListener = this.windowListeners[eventName];
            if (windowListener && !windowListener.registered) {
              this.addWindowListener(windowListener);
            }
            if (firstListener) {
              this.sendRetainedArgumentsForEvent(eventName);
            }
            var remove = /*#__PURE__*/function () {
              var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
                return _regenerator().w(function (_context5) {
                  while (1) switch (_context5.n) {
                    case 0:
                      return _context5.a(2, _this.removeListener(eventName, listenerFunc));
                  }
                }, _callee5);
              }));
              return function remove() {
                return _ref5.apply(this, arguments);
              };
            }();
            var p = Promise.resolve({
              remove
            });
            return p;
          }
          removeAllListeners() {
            var _this2 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
              var listener;
              return _regenerator().w(function (_context6) {
                while (1) switch (_context6.n) {
                  case 0:
                    _this2.listeners = {};
                    for (listener in _this2.windowListeners) {
                      _this2.removeWindowListener(_this2.windowListeners[listener]);
                    }
                    _this2.windowListeners = {};
                  case 1:
                    return _context6.a(2);
                }
              }, _callee6);
            }))();
          }
          notifyListeners(eventName, data, retainUntilConsumed) {
            var listeners = this.listeners[eventName];
            if (!listeners) {
              if (retainUntilConsumed) {
                var args = this.retainedEventArguments[eventName];
                if (!args) {
                  args = [];
                }
                args.push(data);
                this.retainedEventArguments[eventName] = args;
              }
              return;
            }
            listeners.forEach(listener => listener(data));
          }
          hasListeners(eventName) {
            var _a;
            return !!((_a = this.listeners[eventName]) === null || _a === void 0 ? void 0 : _a.length);
          }
          registerWindowListener(windowEventName, pluginEventName) {
            this.windowListeners[pluginEventName] = {
              registered: false,
              windowEventName,
              pluginEventName,
              handler: event => {
                this.notifyListeners(pluginEventName, event);
              }
            };
          }
          unimplemented(msg = 'not implemented') {
            return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
          }
          unavailable(msg = 'not available') {
            return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
          }
          removeListener(eventName, listenerFunc) {
            var _this3 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
              var listeners, index;
              return _regenerator().w(function (_context7) {
                while (1) switch (_context7.n) {
                  case 0:
                    listeners = _this3.listeners[eventName];
                    if (listeners) {
                      _context7.n = 1;
                      break;
                    }
                    return _context7.a(2);
                  case 1:
                    index = listeners.indexOf(listenerFunc);
                    if (index !== -1) {
                      _this3.listeners[eventName].splice(index, 1);
                    }
                    // If there are no more listeners for this type of event,
                    // remove the window listener
                    if (!_this3.listeners[eventName].length) {
                      _this3.removeWindowListener(_this3.windowListeners[eventName]);
                    }
                  case 2:
                    return _context7.a(2);
                }
              }, _callee7);
            }))();
          }
          addWindowListener(handle) {
            window.addEventListener(handle.windowEventName, handle.handler);
            handle.registered = true;
          }
          removeWindowListener(handle) {
            if (!handle) {
              return;
            }
            window.removeEventListener(handle.windowEventName, handle.handler);
            handle.registered = false;
          }
          sendRetainedArgumentsForEvent(eventName) {
            var args = this.retainedEventArguments[eventName];
            if (!args) {
              return;
            }
            delete this.retainedEventArguments[eventName];
            args.forEach(arg => {
              this.notifyListeners(eventName, arg);
            });
          }
        }
        exports("W", WebPlugin);
        /******** END WEB VIEW PLUGIN ********/
        /******** COOKIES PLUGIN ********/
        /**
         * Safely web encode a string value (inspired by js-cookie)
         * @param str The string value to encode
         */
        var encode = str => encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
        /**
         * Safely web decode a string value (inspired by js-cookie)
         * @param str The string value to decode
         */
        var decode = str => str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
        class CapacitorCookiesPluginWeb extends WebPlugin {
          getCookies() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
              var cookies, cookieMap;
              return _regenerator().w(function (_context8) {
                while (1) switch (_context8.n) {
                  case 0:
                    cookies = document.cookie;
                    cookieMap = {};
                    cookies.split(';').forEach(cookie => {
                      if (cookie.length <= 0) return;
                      // Replace first "=" with CAP_COOKIE to prevent splitting on additional "="
                      var _cookie$replace$split = cookie.replace(/=/, 'CAP_COOKIE').split('CAP_COOKIE'),
                        _cookie$replace$split2 = _slicedToArray(_cookie$replace$split, 2),
                        key = _cookie$replace$split2[0],
                        value = _cookie$replace$split2[1];
                      key = decode(key).trim();
                      value = decode(value).trim();
                      cookieMap[key] = value;
                    });
                    return _context8.a(2, cookieMap);
                }
              }, _callee8);
            }))();
          }
          setCookie(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
              var encodedKey, encodedValue, expires, path, domain, _t3;
              return _regenerator().w(function (_context9) {
                while (1) switch (_context9.p = _context9.n) {
                  case 0:
                    _context9.p = 0;
                    // Safely Encoded Key/Value
                    encodedKey = encode(options.key);
                    encodedValue = encode(options.value); // Clean & sanitize options
                    expires = options.expires ? `; expires=${options.expires.replace('expires=', '')}` : '';
                    path = (options.path || '/').replace('path=', ''); // Default is "path=/"
                    domain = options.url != null && options.url.length > 0 ? `domain=${options.url}` : '';
                    document.cookie = `${encodedKey}=${encodedValue || ''}${expires}; path=${path}; ${domain};`;
                    _context9.n = 2;
                    break;
                  case 1:
                    _context9.p = 1;
                    _t3 = _context9.v;
                    return _context9.a(2, Promise.reject(_t3));
                  case 2:
                    return _context9.a(2);
                }
              }, _callee9, null, [[0, 1]]);
            }))();
          }
          deleteCookie(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
              var _t4;
              return _regenerator().w(function (_context0) {
                while (1) switch (_context0.p = _context0.n) {
                  case 0:
                    _context0.p = 0;
                    document.cookie = `${options.key}=; Max-Age=0`;
                    _context0.n = 2;
                    break;
                  case 1:
                    _context0.p = 1;
                    _t4 = _context0.v;
                    return _context0.a(2, Promise.reject(_t4));
                  case 2:
                    return _context0.a(2);
                }
              }, _callee0, null, [[0, 1]]);
            }))();
          }
          clearCookies() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
              var cookies, _iterator, _step, cookie, _t5;
              return _regenerator().w(function (_context1) {
                while (1) switch (_context1.p = _context1.n) {
                  case 0:
                    _context1.p = 0;
                    cookies = document.cookie.split(';') || [];
                    _iterator = _createForOfIteratorHelper(cookies);
                    try {
                      for (_iterator.s(); !(_step = _iterator.n()).done;) {
                        cookie = _step.value;
                        document.cookie = cookie.replace(/^ +/, '').replace(/=.*/, `=;expires=${new Date().toUTCString()};path=/`);
                      }
                    } catch (err) {
                      _iterator.e(err);
                    } finally {
                      _iterator.f();
                    }
                    _context1.n = 2;
                    break;
                  case 1:
                    _context1.p = 1;
                    _t5 = _context1.v;
                    return _context1.a(2, Promise.reject(_t5));
                  case 2:
                    return _context1.a(2);
                }
              }, _callee1, null, [[0, 1]]);
            }))();
          }
          clearAllCookies() {
            var _this4 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
              var _t6;
              return _regenerator().w(function (_context10) {
                while (1) switch (_context10.p = _context10.n) {
                  case 0:
                    _context10.p = 0;
                    _context10.n = 1;
                    return _this4.clearCookies();
                  case 1:
                    _context10.n = 3;
                    break;
                  case 2:
                    _context10.p = 2;
                    _t6 = _context10.v;
                    return _context10.a(2, Promise.reject(_t6));
                  case 3:
                    return _context10.a(2);
                }
              }, _callee10, null, [[0, 2]]);
            }))();
          }
        }
        registerPlugin('CapacitorCookies', {
          web: () => new CapacitorCookiesPluginWeb()
        });
        // UTILITY FUNCTIONS
        /**
         * Read in a Blob value and return it as a base64 string
         * @param blob The blob value to convert to a base64 string
         */
        var readBlobAsBase64 = /*#__PURE__*/function () {
          var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(blob) {
            return _regenerator().w(function (_context11) {
              while (1) switch (_context11.n) {
                case 0:
                  return _context11.a(2, new Promise((resolve, reject) => {
                    var reader = new FileReader();
                    reader.onload = () => {
                      var base64String = reader.result;
                      // remove prefix "data:application/pdf;base64,"
                      resolve(base64String.indexOf(',') >= 0 ? base64String.split(',')[1] : base64String);
                    };
                    reader.onerror = error => reject(error);
                    reader.readAsDataURL(blob);
                  }));
              }
            }, _callee11);
          }));
          return function readBlobAsBase64(_x) {
            return _ref6.apply(this, arguments);
          };
        }();
        /**
         * Normalize an HttpHeaders map by lowercasing all of the values
         * @param headers The HttpHeaders object to normalize
         */
        var normalizeHttpHeaders = (headers = {}) => {
          var originalKeys = Object.keys(headers);
          var loweredKeys = Object.keys(headers).map(k => k.toLocaleLowerCase());
          var normalized = loweredKeys.reduce((acc, key, index) => {
            acc[key] = headers[originalKeys[index]];
            return acc;
          }, {});
          return normalized;
        };
        /**
         * Builds a string of url parameters that
         * @param params A map of url parameters
         * @param shouldEncode true if you should encodeURIComponent() the values (true by default)
         */
        var buildUrlParams = (params, shouldEncode = true) => {
          if (!params) return null;
          var output = Object.entries(params).reduce((accumulator, entry) => {
            var _entry = _slicedToArray(entry, 2),
              key = _entry[0],
              value = _entry[1];
            var encodedValue;
            var item;
            if (Array.isArray(value)) {
              item = '';
              value.forEach(str => {
                encodedValue = shouldEncode ? encodeURIComponent(str) : str;
                item += `${key}=${encodedValue}&`;
              });
              // last character will always be "&" so slice it off
              item.slice(0, -1);
            } else {
              encodedValue = shouldEncode ? encodeURIComponent(value) : value;
              item = `${key}=${encodedValue}`;
            }
            return `${accumulator}&${item}`;
          }, '');
          // Remove initial "&" from the reduce
          return output.substr(1);
        };
        /**
         * Build the RequestInit object based on the options passed into the initial request
         * @param options The Http plugin options
         * @param extra Any extra RequestInit values
         */
        var buildRequestInit = (options, extra = {}) => {
          var output = Object.assign({
            method: options.method || 'GET',
            headers: options.headers
          }, extra);
          // Get the content-type
          var headers = normalizeHttpHeaders(options.headers);
          var type = headers['content-type'] || '';
          // If body is already a string, then pass it through as-is.
          if (typeof options.data === 'string') {
            output.body = options.data;
          }
          // Build request initializers based off of content-type
          else if (type.includes('application/x-www-form-urlencoded')) {
            var params = new URLSearchParams();
            for (var _i = 0, _Object$entries = Object.entries(options.data || {}); _i < _Object$entries.length; _i++) {
              var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
                key = _Object$entries$_i[0],
                value = _Object$entries$_i[1];
              params.set(key, value);
            }
            output.body = params.toString();
          } else if (type.includes('multipart/form-data') || options.data instanceof FormData) {
            var form = new FormData();
            if (options.data instanceof FormData) {
              options.data.forEach((value, key) => {
                form.append(key, value);
              });
            } else {
              for (var _i2 = 0, _Object$keys = Object.keys(options.data); _i2 < _Object$keys.length; _i2++) {
                var _key = _Object$keys[_i2];
                form.append(_key, options.data[_key]);
              }
            }
            output.body = form;
            var _headers = new Headers(output.headers);
            _headers.delete('content-type'); // content-type will be set by `window.fetch` to includy boundary
            output.headers = _headers;
          } else if (type.includes('application/json') || typeof options.data === 'object') {
            output.body = JSON.stringify(options.data);
          }
          return output;
        };
        // WEB IMPLEMENTATION
        class CapacitorHttpPluginWeb extends WebPlugin {
          /**
           * Perform an Http request given a set of options
           * @param options Options to build the HTTP request
           */
          request(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
              var requestInit, urlParams, url, response, contentType, _ref7, _ref7$responseType, responseType, data, blob, headers, _t7;
              return _regenerator().w(function (_context12) {
                while (1) switch (_context12.n) {
                  case 0:
                    requestInit = buildRequestInit(options, options.webFetchExtra);
                    urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
                    url = urlParams ? `${options.url}?${urlParams}` : options.url;
                    _context12.n = 1;
                    return fetch(url, requestInit);
                  case 1:
                    response = _context12.v;
                    contentType = response.headers.get('content-type') || ''; // Default to 'text' responseType so no parsing happens
                    _ref7 = response.ok ? options : {}, _ref7$responseType = _ref7.responseType, responseType = _ref7$responseType === void 0 ? 'text' : _ref7$responseType; // If the response content-type is json, force the response to be json
                    if (contentType.includes('application/json')) {
                      responseType = 'json';
                    }
                    _t7 = responseType;
                    _context12.n = _t7 === 'arraybuffer' ? 2 : _t7 === 'blob' ? 2 : _t7 === 'json' ? 5 : _t7 === 'document' ? 7 : _t7 === 'text' ? 7 : 7;
                    break;
                  case 2:
                    _context12.n = 3;
                    return response.blob();
                  case 3:
                    blob = _context12.v;
                    _context12.n = 4;
                    return readBlobAsBase64(blob);
                  case 4:
                    data = _context12.v;
                    return _context12.a(3, 9);
                  case 5:
                    _context12.n = 6;
                    return response.json();
                  case 6:
                    data = _context12.v;
                    return _context12.a(3, 9);
                  case 7:
                    _context12.n = 8;
                    return response.text();
                  case 8:
                    data = _context12.v;
                  case 9:
                    // Convert fetch headers to Capacitor HttpHeaders
                    headers = {};
                    response.headers.forEach((value, key) => {
                      headers[key] = value;
                    });
                    return _context12.a(2, {
                      data,
                      headers,
                      status: response.status,
                      url: response.url
                    });
                }
              }, _callee12);
            }))();
          }
          /**
           * Perform an Http GET request given a set of options
           * @param options Options to build the HTTP request
           */
          get(options) {
            var _this5 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
              return _regenerator().w(function (_context13) {
                while (1) switch (_context13.n) {
                  case 0:
                    return _context13.a(2, _this5.request(Object.assign(Object.assign({}, options), {
                      method: 'GET'
                    })));
                }
              }, _callee13);
            }))();
          }
          /**
           * Perform an Http POST request given a set of options
           * @param options Options to build the HTTP request
           */
          post(options) {
            var _this6 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
              return _regenerator().w(function (_context14) {
                while (1) switch (_context14.n) {
                  case 0:
                    return _context14.a(2, _this6.request(Object.assign(Object.assign({}, options), {
                      method: 'POST'
                    })));
                }
              }, _callee14);
            }))();
          }
          /**
           * Perform an Http PUT request given a set of options
           * @param options Options to build the HTTP request
           */
          put(options) {
            var _this7 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
              return _regenerator().w(function (_context15) {
                while (1) switch (_context15.n) {
                  case 0:
                    return _context15.a(2, _this7.request(Object.assign(Object.assign({}, options), {
                      method: 'PUT'
                    })));
                }
              }, _callee15);
            }))();
          }
          /**
           * Perform an Http PATCH request given a set of options
           * @param options Options to build the HTTP request
           */
          patch(options) {
            var _this8 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
              return _regenerator().w(function (_context16) {
                while (1) switch (_context16.n) {
                  case 0:
                    return _context16.a(2, _this8.request(Object.assign(Object.assign({}, options), {
                      method: 'PATCH'
                    })));
                }
              }, _callee16);
            }))();
          }
          /**
           * Perform an Http DELETE request given a set of options
           * @param options Options to build the HTTP request
           */
          delete(options) {
            var _this9 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
              return _regenerator().w(function (_context17) {
                while (1) switch (_context17.n) {
                  case 0:
                    return _context17.a(2, _this9.request(Object.assign(Object.assign({}, options), {
                      method: 'DELETE'
                    })));
                }
              }, _callee17);
            }))();
          }
        }
        registerPlugin('CapacitorHttp', {
          web: () => new CapacitorHttpPluginWeb()
        });
        /******** END HTTP PLUGIN ********/
        /******** SYSTEM BARS PLUGIN ********/
        /**
         * Available status bar styles.
         */
        var SystemBarsStyle;
        (function (SystemBarsStyle) {
          /**
           * Light system bar content on a dark background.
           *
           * @since 8.0.0
           */
          SystemBarsStyle["Dark"] = "DARK";
          /**
           * For dark system bar content on a light background.
           *
           * @since 8.0.0
           */
          SystemBarsStyle["Light"] = "LIGHT";
          /**
           * The style is based on the device appearance or the underlying content.
           * If the device is using Dark mode, the system bars content will be light.
           * If the device is using Light mode, the system bars content will be dark.
           *
           * @since 8.0.0
           */
          SystemBarsStyle["Default"] = "DEFAULT";
        })(SystemBarsStyle || (SystemBarsStyle = {}));
        /**
         * Available system bar types.
         */
        var SystemBarType;
        (function (SystemBarType) {
          /**
           * The top status bar on both Android and iOS.
           *
           * @since 8.0.0
           */
          SystemBarType["StatusBar"] = "StatusBar";
          /**
           * The navigation bar (or gesture bar on iOS) on both Android and iOS.
           *
           * @since 8.0.0
           */
          SystemBarType["NavigationBar"] = "NavigationBar";
        })(SystemBarType || (SystemBarType = {}));
        class SystemBarsPluginWeb extends WebPlugin {
          setStyle() {
            var _this0 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18() {
              return _regenerator().w(function (_context18) {
                while (1) switch (_context18.n) {
                  case 0:
                    _this0.unavailable('not available for web');
                  case 1:
                    return _context18.a(2);
                }
              }, _callee18);
            }))();
          }
          setAnimation() {
            var _this1 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19() {
              return _regenerator().w(function (_context19) {
                while (1) switch (_context19.n) {
                  case 0:
                    _this1.unavailable('not available for web');
                  case 1:
                    return _context19.a(2);
                }
              }, _callee19);
            }))();
          }
          show() {
            var _this10 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20() {
              return _regenerator().w(function (_context20) {
                while (1) switch (_context20.n) {
                  case 0:
                    _this10.unavailable('not available for web');
                  case 1:
                    return _context20.a(2);
                }
              }, _callee20);
            }))();
          }
          hide() {
            var _this11 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21() {
              return _regenerator().w(function (_context21) {
                while (1) switch (_context21.n) {
                  case 0:
                    _this11.unavailable('not available for web');
                  case 1:
                    return _context21.a(2);
                }
              }, _callee21);
            }))();
          }
        }
        registerPlugin('SystemBars', {
          web: () => new SystemBarsPluginWeb()
        });
        var App = exports("A", registerPlugin('App', {
          web: () => __vitePreload(() => module.import('./web-legacy-CmG-quWS.js'), false              ? __VITE_PRELOAD__ : void 0).then(m => new m.AppWeb())
        }));
        var index = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
          __proto__: null,
          App
        }, Symbol.toStringTag, {
          value: 'Module'
        }));
        exports("g", index);

        /* Supabase keeps the session in local storage, but an access token dies after an
           hour and refreshing it needs the network. So a student who opens the app in a
           hostel with no data used to land back on the sign-in page even though nothing
           about his account had changed. This module keeps a copy of the signed-in user
           so the app can open straight into its saved content, and clears that copy the
           moment the account genuinely signs out. */

        var OFFLINE_USER_KEY = "campus-connect-offline-user";
        var OFFLINE_USER_TTL_MS = 30 * 24 * 60 * 60 * 1000;
        var serviceRestrictedMode = false;
        function isServiceRestrictedMode() {
          return serviceRestrictedMode;
        }
        function noteServiceRestricted() {
          if (serviceRestrictedMode) return;
          serviceRestrictedMode = true;
          window.dispatchEvent(new Event("campus-connect:service-restricted"));
        }
        function noteServiceRestored() {
          if (!serviceRestrictedMode) return;
          serviceRestrictedMode = false;
          window.dispatchEvent(new Event("campus-connect:service-restored"));
        }
        function isNetworkError(error) {
          var text = `${(error === null || error === void 0 ? void 0 : error.message) || ""} ${(error === null || error === void 0 ? void 0 : error.name) || ""}`.toLowerCase();
          return /failed to fetch|networkerror|network request failed|err_network|load failed|offline/.test(text);
        }

        /* Supabase uses HTTP 402 when an organization is restricted by a usage quota.
           The phone may still have internet, but writes cannot reach the app's backend.
           Treat that response as a temporary service outage for queued offline work. */
        function isServiceRestrictedError(error) {
          var _error$context, _error$context2;
          var statuses = [error === null || error === void 0 ? void 0 : error.status, error === null || error === void 0 ? void 0 : error.statusCode, error === null || error === void 0 || (_error$context = error.context) === null || _error$context === void 0 ? void 0 : _error$context.status, error === null || error === void 0 || (_error$context2 = error.context) === null || _error$context2 === void 0 || (_error$context2 = _error$context2.response) === null || _error$context2 === void 0 ? void 0 : _error$context2.status].map(Number);
          if (statuses.includes(402)) return true;
          var text = `${(error === null || error === void 0 ? void 0 : error.message) || ""} ${(error === null || error === void 0 ? void 0 : error.code) || ""}`.toLowerCase();
          return /exceed(?:ed|s)?[_ -](?:cached[_ -])?egress[_ -]quota|service (?:is )?restricted|organization.{0,40}restricted/.test(text);
        }
        function rememberOfflineUser(user) {
          if (!(user !== null && user !== void 0 && user.id)) return;
          try {
            localStorage.setItem(OFFLINE_USER_KEY, JSON.stringify({
              id: user.id,
              email: user.email || "",
              phone: user.phone || "",
              user_metadata: user.user_metadata || {},
              savedAt: Date.now()
            }));
          } catch (_unused) {
            // Storage full or blocked; offline restore simply stays unavailable.
          }
        }
        function forgetOfflineUser() {
          try {
            localStorage.removeItem(OFFLINE_USER_KEY);
          } catch (_unused2) {
            // Nothing to clean up.
          }
        }
        function readOfflineUser() {
          var snapshot;
          try {
            var raw = localStorage.getItem(OFFLINE_USER_KEY);
            snapshot = raw ? JSON.parse(raw) : null;
          } catch (_unused3) {
            return null;
          }
          if (!(snapshot !== null && snapshot !== void 0 && snapshot.id)) return null;
          if (Date.now() - (snapshot.savedAt || 0) > OFFLINE_USER_TTL_MS) {
            forgetOfflineUser();
            return null;
          }
          return snapshot;
        }

        /* A missing live session only counts as "signed out" when Supabase answered
           normally. A quota response is an outage, not a logout: keep the saved account
           open in read-only mode until the service is available again. */
        function resolveBootUser(_x2) {
          return _resolveBootUser.apply(this, arguments);
        }
        function _resolveBootUser() {
          _resolveBootUser = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(supabase) {
            var _data$session;
            var _yield$supabase$auth$3, data, error, user, saved;
            return _regenerator().w(function (_context24) {
              while (1) switch (_context24.n) {
                case 0:
                  _context24.n = 1;
                  return supabase.auth.getSession();
                case 1:
                  _yield$supabase$auth$3 = _context24.v;
                  data = _yield$supabase$auth$3.data;
                  error = _yield$supabase$auth$3.error;
                  user = (data === null || data === void 0 || (_data$session = data.session) === null || _data$session === void 0 ? void 0 : _data$session.user) || null;
                  if (!user) {
                    _context24.n = 2;
                    break;
                  }
                  rememberOfflineUser(user);
                  return _context24.a(2, {
                    user,
                    offline: false
                  });
                case 2:
                  if (!(!error && navigator.onLine)) {
                    _context24.n = 3;
                    break;
                  }
                  return _context24.a(2, {
                    user: null,
                    offline: false
                  });
                case 3:
                  saved = readOfflineUser();
                  if (saved) {
                    _context24.n = 4;
                    break;
                  }
                  return _context24.a(2, {
                    user: null,
                    offline: false,
                    error
                  });
                case 4:
                  if (!(navigator.onLine && !isNetworkError(error) && !isServiceRestrictedError(error))) {
                    _context24.n = 5;
                    break;
                  }
                  return _context24.a(2, {
                    user: null,
                    offline: false,
                    error
                  });
                case 5:
                  if (isServiceRestrictedError(error)) noteServiceRestricted();
                  return _context24.a(2, {
                    user: saved,
                    offline: true,
                    error
                  });
              }
            }, _callee24);
          }));
          return _resolveBootUser.apply(this, arguments);
        }
        var supabaseUrl = (_httpsPbljfmmliwhh = "https://pbljfmmliwhhxjqgmrns.supabase.co") === null || _httpsPbljfmmliwhh === void 0 ? void 0 : _httpsPbljfmmliwhh.trim();
        var supabaseKey = (_sb_publishable_2N4Li = "sb_publishable_2N4LicVxJjJFPQlXsdVgSA_Plv2nisk") === null || _sb_publishable_2N4Li === void 0 ? void 0 : _sb_publishable_2N4Li.trim();
        if (!supabaseUrl || !supabaseKey) {
          throw new Error("Supabase configuration is missing. Copy .env.example to .env, add your Supabase Project URL and publishable key, then restart the app.");
        }
        if (/your-project|your-supabase-publishable-key|\.\.\./i.test(`${supabaseUrl} ${supabaseKey}`)) {
          throw new Error("Supabase is still using example placeholders. Put the real Project URL and publishable (or anon) key from Supabase Settings → API in .env, then rebuild the app.");
        }
        try {
          var parsedUrl = new URL(supabaseUrl);
          if (parsedUrl.protocol !== "https:" || !parsedUrl.hostname.endsWith(".supabase.co")) {
            throw new Error("Invalid Supabase project URL.");
          }
        } catch (_unused4) {
          throw new Error("Your Supabase URL is invalid. Copy the Project URL from your Supabase dashboard.");
        }
        var quotaAwareFetch = /*#__PURE__*/function () {
          var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(input, init) {
            var response;
            return _regenerator().w(function (_context22) {
              while (1) switch (_context22.n) {
                case 0:
                  _context22.n = 1;
                  return globalThis.fetch(input, init);
                case 1:
                  response = _context22.v;
                  if (response.status === 402) noteServiceRestricted();
                  return _context22.a(2, response);
              }
            }, _callee22);
          }));
          return function quotaAwareFetch(_x3, _x4) {
            return _ref8.apply(this, arguments);
          };
        }();
        var supabase = exports("s", createClient(supabaseUrl, supabaseKey, {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
          },
          global: {
            fetch: quotaAwareFetch
          }
        }));
        var lastRecoveryCheck = 0;
        var recoveryCheckInFlight = false;
        window.addEventListener("campus-connect:service-restricted", () => {
          lastRecoveryCheck = Date.now();
        });
        function checkServiceRecovery() {
          return _checkServiceRecovery.apply(this, arguments);
        }
        function _checkServiceRecovery() {
          _checkServiceRecovery = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25() {
            var _yield$supabase$from$, error, _t8;
            return _regenerator().w(function (_context25) {
              while (1) switch (_context25.p = _context25.n) {
                case 0:
                  if (!(!isServiceRestrictedMode() || !navigator.onLine || document.visibilityState !== "visible" || recoveryCheckInFlight || Date.now() - lastRecoveryCheck < 5 * 60 * 1e3)) {
                    _context25.n = 1;
                    break;
                  }
                  return _context25.a(2);
                case 1:
                  recoveryCheckInFlight = true;
                  lastRecoveryCheck = Date.now();
                  _context25.p = 2;
                  _context25.n = 3;
                  return supabase.from("posts").select("id", {
                    head: true
                  }).limit(1);
                case 3:
                  _yield$supabase$from$ = _context25.v;
                  error = _yield$supabase$from$.error;
                  if (!error) noteServiceRestored();
                  _context25.n = 5;
                  break;
                case 4:
                  _context25.p = 4;
                  _t8 = _context25.v;
                case 5:
                  _context25.p = 5;
                  recoveryCheckInFlight = false;
                  return _context25.f(5);
                case 6:
                  return _context25.a(2);
              }
            }, _callee25, null, [[2, 4, 5, 6]]);
          }));
          return _checkServiceRecovery.apply(this, arguments);
        }
        window.setInterval(() => void checkServiceRecovery(), 6e4);
        window.addEventListener("online", () => void checkServiceRecovery());
        document.addEventListener("visibilitychange", () => void checkServiceRecovery());
        var sessionRefreshInFlight = null;
        var lastSessionRefreshAt = 0;
        function refreshSessionIfNeeded() {
          return _refreshSessionIfNeeded.apply(this, arguments);
        }
        function _refreshSessionIfNeeded() {
          _refreshSessionIfNeeded = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(force = false) {
            return _regenerator().w(function (_context27) {
              while (1) switch (_context27.n) {
                case 0:
                  if (!(!navigator.onLine || sessionRefreshInFlight)) {
                    _context27.n = 1;
                    break;
                  }
                  return _context27.a(2, sessionRefreshInFlight);
                case 1:
                  if (!(Date.now() - lastSessionRefreshAt < 15e3)) {
                    _context27.n = 2;
                    break;
                  }
                  return _context27.a(2);
                case 2:
                  sessionRefreshInFlight = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26() {
                    var _yield$supabase$auth$4, data, error, expiresAt, _yield$supabase$auth$5, refreshError, _t9;
                    return _regenerator().w(function (_context26) {
                      while (1) switch (_context26.p = _context26.n) {
                        case 0:
                          _context26.p = 0;
                          _context26.n = 1;
                          return supabase.auth.getSession();
                        case 1:
                          _yield$supabase$auth$4 = _context26.v;
                          data = _yield$supabase$auth$4.data;
                          error = _yield$supabase$auth$4.error;
                          if (!(error || !(data !== null && data !== void 0 && data.session))) {
                            _context26.n = 2;
                            break;
                          }
                          return _context26.a(2);
                        case 2:
                          expiresAt = Number(data.session.expires_at || 0) * 1e3;
                          if (!(!force && expiresAt && expiresAt - Date.now() > 2 * 60 * 1e3)) {
                            _context26.n = 3;
                            break;
                          }
                          return _context26.a(2);
                        case 3:
                          lastSessionRefreshAt = Date.now();
                          _context26.n = 4;
                          return supabase.auth.refreshSession();
                        case 4:
                          _yield$supabase$auth$5 = _context26.v;
                          refreshError = _yield$supabase$auth$5.error;
                          if (refreshError) {
                            console.warn("Campus Connect could not refresh the session yet:", refreshError.message);
                          }
                          _context26.n = 6;
                          break;
                        case 5:
                          _context26.p = 5;
                          _t9 = _context26.v;
                          console.warn("Campus Connect could not refresh the session yet:", _t9);
                        case 6:
                          _context26.p = 6;
                          sessionRefreshInFlight = null;
                          return _context26.f(6);
                        case 7:
                          return _context26.a(2);
                      }
                    }, _callee26, null, [[0, 5, 6, 7]]);
                  }))();
                  return _context27.a(2, sessionRefreshInFlight);
              }
            }, _callee27);
          }));
          return _refreshSessionIfNeeded.apply(this, arguments);
        }
        void refreshSessionIfNeeded();
        window.addEventListener("online", () => void refreshSessionIfNeeded(true));
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") void refreshSessionIfNeeded(true);
        });
        function getAuthRedirectUrl() {
          return Capacitor.isNativePlatform() ? "com.campusconnect.app://auth/callback" : window.location.origin;
        }
        if (Capacitor.isNativePlatform()) {
          App.addListener("appStateChange", ({
            isActive
          }) => {
            if (isActive) void refreshSessionIfNeeded(true);
          }).catch(error => {
            console.warn("Campus Connect could not register its session resume handler:", error);
          });
          App.addListener("appUrlOpen", /*#__PURE__*/function () {
            var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23({
              url
            }) {
              var callback, configuredPublicHost, acceptedHosts, destination, current, code, _yield$supabase$auth$, error, callbackParams, accessToken, refreshToken, _yield$supabase$auth$2, _error;
              return _regenerator().w(function (_context23) {
                while (1) switch (_context23.n) {
                  case 0:
                    callback = new URL(url);
                    configuredPublicHost = (() => {
                      try {
                        return new URL("https://joakim-12.github.io").hostname;
                      } catch (_unused5) {
                        return "";
                      }
                    })();
                    acceptedHosts = new Set([configuredPublicHost, "joincampusconnect.co.ke", "www.joincampusconnect.co.ke"].filter(Boolean));
                    if (!(["http:", "https:"].includes(callback.protocol) && acceptedHosts.has(callback.hostname))) {
                      _context23.n = 1;
                      break;
                    }
                    destination = `${callback.pathname}${callback.search}${callback.hash}`;
                    current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
                    if (destination !== current) window.location.replace(destination);
                    return _context23.a(2);
                  case 1:
                    code = callback.searchParams.get("code");
                    if (!code) {
                      _context23.n = 3;
                      break;
                    }
                    _context23.n = 2;
                    return supabase.auth.exchangeCodeForSession(code);
                  case 2:
                    _yield$supabase$auth$ = _context23.v;
                    error = _yield$supabase$auth$.error;
                    if (error) {
                      console.error("Campus Connect could not complete native sign-in:", error);
                    }
                    return _context23.a(2);
                  case 3:
                    callbackParams = new URLSearchParams(callback.hash.slice(1));
                    accessToken = callbackParams.get("access_token");
                    refreshToken = callbackParams.get("refresh_token");
                    if (!(accessToken && refreshToken)) {
                      _context23.n = 5;
                      break;
                    }
                    _context23.n = 4;
                    return supabase.auth.setSession({
                      access_token: accessToken,
                      refresh_token: refreshToken
                    });
                  case 4:
                    _yield$supabase$auth$2 = _context23.v;
                    _error = _yield$supabase$auth$2.error;
                    if (_error) {
                      console.error("Campus Connect could not complete native sign-in:", _error);
                    }
                    _context23.n = 6;
                    break;
                  case 5:
                    if (callbackParams.has("error_description")) {
                      console.error("Campus Connect native sign-in failed:", callbackParams.get("error_description"));
                    }
                  case 6:
                    return _context23.a(2);
                }
              }, _callee23);
            }));
            return function (_x5) {
              return _ref9.apply(this, arguments);
            };
          }()).catch(error => {
            console.error("Campus Connect could not register its native sign-in handler:", error);
          });
        }
        console.info("Campus Connect: Supabase client initialized successfully.");
        var supabase$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
          __proto__: null,
          getAuthRedirectUrl,
          supabase,
          supabaseKey,
          supabaseUrl
        }, Symbol.toStringTag, {
          value: 'Module'
        }));
        exports("h", supabase$1);
      }
    };
  });
})();

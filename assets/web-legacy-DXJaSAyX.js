;
(function () {
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./supabase-legacy-BcOfJ_FC.js', './chat-organize-legacy-BeIhyliL.js', './index-legacy-CypF8kLE.js', './preload-helper-legacy-BE8yj2ir.js', './offline-banner-legacy-BUvCFmJK.js', './profile-identity-legacy-MnIfW25i.js'], function (exports, module) {
    'use strict';

    var WebPlugin, BiometryType, AuthenticationStrength;
    return {
      setters: [module => {
        WebPlugin = module.W;
      }, module => {
        BiometryType = module.C;
        AuthenticationStrength = module.D;
      }, null, null, null, null],
      execute: function execute() {
        class NativeBiometricWeb extends WebPlugin {
          constructor() {
            super();
            /**
             * In-memory credential storage for browser development/testing.
             * Credentials are stored temporarily and cleared on page refresh.
             * This is NOT secure storage and should only be used for development purposes.
             */
            this.credentialStore = new Map();
            this.dataStore = new Map();
          }
          isAvailable() {
            // Web platform: return a dummy implementation for development/testing
            // Using TOUCH_ID as a generic placeholder for simulated biometric authentication
            return Promise.resolve({
              isAvailable: true,
              authenticationStrength: AuthenticationStrength.STRONG,
              biometryType: BiometryType.TOUCH_ID,
              deviceIsSecure: true,
              strongBiometryIsAvailable: true
            });
          }
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          addListener(_eventName, _listener) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.n) {
                  case 0:
                    return _context2.a(2, {
                      remove: function () {
                        var _remove = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
                          return _regenerator().w(function (_context) {
                            while (1) switch (_context.n) {
                              case 0:
                                return _context.a(2);
                            }
                          }, _callee);
                        }));
                        function remove() {
                          return _remove.apply(this, arguments);
                        }
                        return remove;
                      }()
                    });
                }
              }, _callee2);
            }))();
          }
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          verifyIdentity(_options) {
            console.log('verifyIdentity (dummy implementation)');
            // Dummy implementation: always succeeds for browser testing
            return Promise.resolve();
          }
          getCredentials(_options) {
            console.log('getCredentials (dummy implementation)', {
              server: _options.server
            });
            var credentials = this.credentialStore.get(_options.server);
            if (!credentials) {
              throw new Error('No credentials found for the specified server');
            }
            return Promise.resolve(credentials);
          }
          getSecureCredentials(_options) {
            console.log('getSecureCredentials (dummy implementation)', {
              server: _options.server
            });
            var credentials = this.credentialStore.get(_options.server);
            if (!credentials) {
              throw new Error('No credentials found for the specified server');
            }
            return Promise.resolve(credentials);
          }
          setCredentials(_options) {
            console.log('setCredentials (dummy implementation)', {
              server: _options.server
            });
            // Dummy implementation: store in memory
            this.credentialStore.set(_options.server, {
              username: _options.username,
              password: _options.password
            });
            return Promise.resolve();
          }
          deleteCredentials(_options) {
            console.log('deleteCredentials (dummy implementation)', {
              server: _options.server
            });
            // Dummy implementation: remove from in-memory store
            this.credentialStore.delete(_options.server);
            return Promise.resolve();
          }
          isCredentialsSaved(_options) {
            console.log('isCredentialsSaved (dummy implementation)', {
              server: _options.server
            });
            // Dummy implementation: check in-memory store
            return Promise.resolve({
              isSaved: this.credentialStore.has(_options.server)
            });
          }
          setData(_options) {
            console.log('setData (dummy implementation)', {
              key: _options.key
            });
            this.dataStore.set(_options.key, _options.value);
            return Promise.resolve();
          }
          getData(_options) {
            console.log('getData (dummy implementation)', {
              key: _options.key
            });
            var value = this.dataStore.get(_options.key);
            if (value === undefined) {
              throw new Error('No data found for the specified key');
            }
            return Promise.resolve({
              value
            });
          }
          getSecureData(_options) {
            console.log('getSecureData (dummy implementation)', {
              key: _options.key
            });
            var value = this.dataStore.get(_options.key);
            if (value === undefined) {
              throw new Error('No protected data found for the specified key');
            }
            return Promise.resolve({
              value
            });
          }
          deleteData(_options) {
            console.log('deleteData (dummy implementation)', {
              key: _options.key
            });
            this.dataStore.delete(_options.key);
            return Promise.resolve();
          }
          isDataSaved(_options) {
            console.log('isDataSaved (dummy implementation)', {
              key: _options.key
            });
            return Promise.resolve({
              isSaved: this.dataStore.has(_options.key)
            });
          }
          getPluginVersion() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
              return _regenerator().w(function (_context3) {
                while (1) switch (_context3.n) {
                  case 0:
                    return _context3.a(2, {
                      version: 'web'
                    });
                }
              }, _callee3);
            }))();
          }
        }
        exports("NativeBiometricWeb", NativeBiometricWeb);
      }
    };
  });
})();

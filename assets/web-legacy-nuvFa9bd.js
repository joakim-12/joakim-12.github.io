;
(function () {
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./supabase-legacy-BcOfJ_FC.js', './esm-legacy-BW7ohPAm.js', './index-legacy-CypF8kLE.js', './preload-helper-legacy-BE8yj2ir.js'], function (exports, module) {
    'use strict';

    var WebPlugin, AdmobConsentStatus;
    return {
      setters: [module => {
        WebPlugin = module.W;
      }, module => {
        AdmobConsentStatus = module.AdmobConsentStatus;
      }, null, null],
      execute: function execute() {
        /**
         *  For more information:
         *  https://developers.google.com/admob/unity/reference/namespace/google-mobile-ads/ump/api#privacyoptionsrequirementstatus
         *
         * */
        var PrivacyOptionsRequirementStatus;
        (function (PrivacyOptionsRequirementStatus) {
          /**
           * Privacy options entry point is not required.
           */
          PrivacyOptionsRequirementStatus["NOT_REQUIRED"] = "NOT_REQUIRED";
          /**
           * Privacy options entry point is required.
           */
          PrivacyOptionsRequirementStatus["REQUIRED"] = "REQUIRED";
          /**
           * Privacy options requirement status is unknown.
           */
          PrivacyOptionsRequirementStatus["UNKNOWN"] = "UNKNOWN";
        })(PrivacyOptionsRequirementStatus || (PrivacyOptionsRequirementStatus = {}));
        class AdMobWeb extends WebPlugin {
          initialize() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
              return _regenerator().w(function (_context) {
                while (1) switch (_context.n) {
                  case 0:
                    console.log('initialize');
                  case 1:
                    return _context.a(2);
                }
              }, _callee);
            }))();
          }
          requestTrackingAuthorization() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.n) {
                  case 0:
                    console.log('requestTrackingAuthorization');
                  case 1:
                    return _context2.a(2);
                }
              }, _callee2);
            }))();
          }
          trackingAuthorizationStatus() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
              return _regenerator().w(function (_context3) {
                while (1) switch (_context3.n) {
                  case 0:
                    return _context3.a(2, {
                      status: 'authorized'
                    });
                }
              }, _callee3);
            }))();
          }
          requestConsentInfo(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
              return _regenerator().w(function (_context4) {
                while (1) switch (_context4.n) {
                  case 0:
                    console.log('requestConsentInfo', options);
                    return _context4.a(2, {
                      status: AdmobConsentStatus.REQUIRED,
                      isConsentFormAvailable: true,
                      canRequestAds: true,
                      privacyOptionsRequirementStatus: PrivacyOptionsRequirementStatus.REQUIRED
                    });
                }
              }, _callee4);
            }))();
          }
          showPrivacyOptionsForm() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
              return _regenerator().w(function (_context5) {
                while (1) switch (_context5.n) {
                  case 0:
                    console.log('showPrivacyOptionsForm');
                  case 1:
                    return _context5.a(2);
                }
              }, _callee5);
            }))();
          }
          showConsentForm() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
              return _regenerator().w(function (_context6) {
                while (1) switch (_context6.n) {
                  case 0:
                    console.log('showConsentForm');
                    return _context6.a(2, {
                      status: AdmobConsentStatus.REQUIRED,
                      canRequestAds: true,
                      privacyOptionsRequirementStatus: PrivacyOptionsRequirementStatus.REQUIRED
                    });
                }
              }, _callee6);
            }))();
          }
          resetConsentInfo() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
              return _regenerator().w(function (_context7) {
                while (1) switch (_context7.n) {
                  case 0:
                    console.log('resetConsentInfo');
                  case 1:
                    return _context7.a(2);
                }
              }, _callee7);
            }))();
          }
          setApplicationMuted(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
              return _regenerator().w(function (_context8) {
                while (1) switch (_context8.n) {
                  case 0:
                    console.log('setApplicationMuted', options);
                  case 1:
                    return _context8.a(2);
                }
              }, _callee8);
            }))();
          }
          setApplicationVolume(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
              return _regenerator().w(function (_context9) {
                while (1) switch (_context9.n) {
                  case 0:
                    console.log('setApplicationVolume', options);
                  case 1:
                    return _context9.a(2);
                }
              }, _callee9);
            }))();
          }
          showBanner(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
              return _regenerator().w(function (_context0) {
                while (1) switch (_context0.n) {
                  case 0:
                    console.log('showBanner', options);
                  case 1:
                    return _context0.a(2);
                }
              }, _callee0);
            }))();
          }
          hideBanner() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
              return _regenerator().w(function (_context1) {
                while (1) switch (_context1.n) {
                  case 0:
                    console.log('hideBanner');
                  case 1:
                    return _context1.a(2);
                }
              }, _callee1);
            }))();
          }
          resumeBanner() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
              return _regenerator().w(function (_context10) {
                while (1) switch (_context10.n) {
                  case 0:
                    console.log('resumeBanner');
                  case 1:
                    return _context10.a(2);
                }
              }, _callee10);
            }))();
          }
          removeBanner() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
              return _regenerator().w(function (_context11) {
                while (1) switch (_context11.n) {
                  case 0:
                    console.log('removeBanner');
                  case 1:
                    return _context11.a(2);
                }
              }, _callee11);
            }))();
          }
          prepareInterstitial(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
              return _regenerator().w(function (_context12) {
                while (1) switch (_context12.n) {
                  case 0:
                    console.log('prepareInterstitial', options);
                    return _context12.a(2, {
                      adUnitId: options.adId
                    });
                }
              }, _callee12);
            }))();
          }
          showInterstitial(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
              return _regenerator().w(function (_context13) {
                while (1) switch (_context13.n) {
                  case 0:
                    console.log('showInterstitial', options);
                  case 1:
                    return _context13.a(2);
                }
              }, _callee13);
            }))();
          }
          prepareRewardVideoAd(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
              return _regenerator().w(function (_context14) {
                while (1) switch (_context14.n) {
                  case 0:
                    console.log('prepareRewardVideoAd', options);
                    return _context14.a(2, {
                      adUnitId: options.adId
                    });
                }
              }, _callee14);
            }))();
          }
          showRewardVideoAd(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
              return _regenerator().w(function (_context15) {
                while (1) switch (_context15.n) {
                  case 0:
                    console.log('showRewardVideoAd', options);
                    return _context15.a(2, {
                      type: '',
                      amount: 0
                    });
                }
              }, _callee15);
            }))();
          }
          prepareRewardInterstitialAd(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
              return _regenerator().w(function (_context16) {
                while (1) switch (_context16.n) {
                  case 0:
                    console.log('prepareRewardInterstitialAd', options);
                    return _context16.a(2, {
                      adUnitId: options.adId
                    });
                }
              }, _callee16);
            }))();
          }
          showRewardInterstitialAd(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
              return _regenerator().w(function (_context17) {
                while (1) switch (_context17.n) {
                  case 0:
                    console.log('showRewardInterstitialAd', options);
                    return _context17.a(2, {
                      type: '',
                      amount: 0
                    });
                }
              }, _callee17);
            }))();
          }
          loadAppOpen(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18() {
              return _regenerator().w(function (_context18) {
                while (1) switch (_context18.n) {
                  case 0:
                    console.log('loadAppOpen', options);
                    return _context18.a(2, {
                      adUnitId: options.adId
                    });
                }
              }, _callee18);
            }))();
          }
          showAppOpen(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19() {
              return _regenerator().w(function (_context19) {
                while (1) switch (_context19.n) {
                  case 0:
                    console.log('showAppOpen', options);
                  case 1:
                    return _context19.a(2);
                }
              }, _callee19);
            }))();
          }
          isAppOpenLoaded() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20() {
              return _regenerator().w(function (_context20) {
                while (1) switch (_context20.n) {
                  case 0:
                    return _context20.a(2, {
                      value: false
                    });
                }
              }, _callee20);
            }))();
          }
          addListener(eventName, listenerFunc) {
            console.log('addListener', eventName);
            return Promise.resolve({
              remove: () => Promise.resolve()
            });
          }
        }
        exports("AdMobWeb", AdMobWeb);
      }
    };
  });
})();

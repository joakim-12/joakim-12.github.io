;
(function () {
  function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(typeof e + " is not iterable"); }
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./supabase-legacy-BcOfJ_FC.js', './index-legacy-CypF8kLE.js', './preload-helper-legacy-BE8yj2ir.js'], function (exports, module) {
    'use strict';

    var WebPlugin;
    return {
      setters: [module => {
        WebPlugin = module.W;
      }, null, null],
      execute: function execute() {
        class LocalNotificationsWeb extends WebPlugin {
          constructor() {
            super(...arguments);
            this.pending = [];
            this.deliveredNotifications = [];
            this.hasNotificationSupport = () => {
              if (!('Notification' in window) || !Notification.requestPermission) {
                return false;
              }
              if (Notification.permission !== 'granted') {
                // don't test for `new Notification` if permission has already been granted
                // otherwise this sends a real notification on supported browsers
                try {
                  new Notification('');
                } catch (e) {
                  if (e instanceof Error && e.name === 'TypeError') {
                    return false;
                  }
                }
              }
              return true;
            };
          }
          getDeliveredNotifications() {
            var _this = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
              var deliveredSchemas, _iterator, _step, notification, deliveredSchema;
              return _regenerator().w(function (_context) {
                while (1) switch (_context.n) {
                  case 0:
                    deliveredSchemas = [];
                    _iterator = _createForOfIteratorHelper(_this.deliveredNotifications);
                    try {
                      for (_iterator.s(); !(_step = _iterator.n()).done;) {
                        notification = _step.value;
                        deliveredSchema = {
                          title: notification.title,
                          id: parseInt(notification.tag),
                          body: notification.body
                        };
                        deliveredSchemas.push(deliveredSchema);
                      }
                    } catch (err) {
                      _iterator.e(err);
                    } finally {
                      _iterator.f();
                    }
                    return _context.a(2, {
                      notifications: deliveredSchemas
                    });
                }
              }, _callee);
            }))();
          }
          removeDeliveredNotifications(delivered) {
            var _this2 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
              var _iterator2, _step2, _loop, _t;
              return _regenerator().w(function (_context3) {
                while (1) switch (_context3.p = _context3.n) {
                  case 0:
                    _iterator2 = _createForOfIteratorHelper(delivered.notifications);
                    _context3.p = 1;
                    _loop = /*#__PURE__*/_regenerator().m(function _loop() {
                      var toRemove, found;
                      return _regenerator().w(function (_context2) {
                        while (1) switch (_context2.n) {
                          case 0:
                            toRemove = _step2.value;
                            found = _this2.deliveredNotifications.find(n => n.tag === String(toRemove.id));
                            found === null || found === void 0 ? void 0 : found.close();
                            _this2.deliveredNotifications = _this2.deliveredNotifications.filter(() => !found);
                          case 1:
                            return _context2.a(2);
                        }
                      }, _loop);
                    });
                    _iterator2.s();
                  case 2:
                    if ((_step2 = _iterator2.n()).done) {
                      _context3.n = 4;
                      break;
                    }
                    return _context3.d(_regeneratorValues(_loop()), 3);
                  case 3:
                    _context3.n = 2;
                    break;
                  case 4:
                    _context3.n = 6;
                    break;
                  case 5:
                    _context3.p = 5;
                    _t = _context3.v;
                    _iterator2.e(_t);
                  case 6:
                    _context3.p = 6;
                    _iterator2.f();
                    return _context3.f(6);
                  case 7:
                    return _context3.a(2);
                }
              }, _callee2, null, [[1, 5, 6, 7]]);
            }))();
          }
          removeDeliveredNotificationsById(options) {
            var _this3 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
              var _iterator3, _step3, _loop2, _t2;
              return _regenerator().w(function (_context5) {
                while (1) switch (_context5.p = _context5.n) {
                  case 0:
                    _iterator3 = _createForOfIteratorHelper(options.ids);
                    _context5.p = 1;
                    _loop2 = /*#__PURE__*/_regenerator().m(function _loop2() {
                      var id, found;
                      return _regenerator().w(function (_context4) {
                        while (1) switch (_context4.n) {
                          case 0:
                            id = _step3.value;
                            found = _this3.deliveredNotifications.find(n => n.tag === String(id));
                            found === null || found === void 0 ? void 0 : found.close();
                            _this3.deliveredNotifications = _this3.deliveredNotifications.filter(n => n !== found);
                          case 1:
                            return _context4.a(2);
                        }
                      }, _loop2);
                    });
                    _iterator3.s();
                  case 2:
                    if ((_step3 = _iterator3.n()).done) {
                      _context5.n = 4;
                      break;
                    }
                    return _context5.d(_regeneratorValues(_loop2()), 3);
                  case 3:
                    _context5.n = 2;
                    break;
                  case 4:
                    _context5.n = 6;
                    break;
                  case 5:
                    _context5.p = 5;
                    _t2 = _context5.v;
                    _iterator3.e(_t2);
                  case 6:
                    _context5.p = 6;
                    _iterator3.f();
                    return _context5.f(6);
                  case 7:
                    return _context5.a(2);
                }
              }, _callee3, null, [[1, 5, 6, 7]]);
            }))();
          }
          removeAllDeliveredNotifications() {
            var _this4 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
              var _iterator4, _step4, notification;
              return _regenerator().w(function (_context6) {
                while (1) switch (_context6.n) {
                  case 0:
                    _iterator4 = _createForOfIteratorHelper(_this4.deliveredNotifications);
                    try {
                      for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                        notification = _step4.value;
                        notification.close();
                      }
                    } catch (err) {
                      _iterator4.e(err);
                    } finally {
                      _iterator4.f();
                    }
                    _this4.deliveredNotifications = [];
                  case 1:
                    return _context6.a(2);
                }
              }, _callee4);
            }))();
          }
          getByIds(options) {
            var _this5 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
              var ids, scheduled, delivered;
              return _regenerator().w(function (_context7) {
                while (1) switch (_context7.n) {
                  case 0:
                    ids = options.ids.map(id => String(id));
                    scheduled = _this5.pending.filter(n => ids.includes(String(n.id)));
                    delivered = _this5.deliveredNotifications.filter(n => ids.includes(n.tag)).map(n => _this5.deliveredToSchema(n));
                    return _context7.a(2, {
                      notifications: [...scheduled, ...delivered]
                    });
                }
              }, _callee5);
            }))();
          }
          getAll(options) {
            var _this6 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
              var scheduled, delivered;
              return _regenerator().w(function (_context8) {
                while (1) switch (_context8.n) {
                  case 0:
                    scheduled = [..._this6.pending];
                    delivered = _this6.deliveredNotifications.map(n => _this6.deliveredToSchema(n));
                    if (!((options === null || options === void 0 ? void 0 : options.state) === 'SCHEDULED')) {
                      _context8.n = 1;
                      break;
                    }
                    return _context8.a(2, {
                      notifications: scheduled
                    });
                  case 1:
                    if (!((options === null || options === void 0 ? void 0 : options.state) === 'TRIGGERED')) {
                      _context8.n = 2;
                      break;
                    }
                    return _context8.a(2, {
                      notifications: delivered
                    });
                  case 2:
                    return _context8.a(2, {
                      notifications: [...scheduled, ...delivered]
                    });
                }
              }, _callee6);
            }))();
          }
          deliveredToSchema(notification) {
            return {
              title: notification.title,
              id: parseInt(notification.tag),
              body: notification.body
            };
          }
          createChannel() {
            var _this7 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
              return _regenerator().w(function (_context9) {
                while (1) switch (_context9.n) {
                  case 0:
                    throw _this7.unimplemented('Not implemented on web.');
                  case 1:
                    return _context9.a(2);
                }
              }, _callee7);
            }))();
          }
          deleteChannel() {
            var _this8 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
              return _regenerator().w(function (_context0) {
                while (1) switch (_context0.n) {
                  case 0:
                    throw _this8.unimplemented('Not implemented on web.');
                  case 1:
                    return _context0.a(2);
                }
              }, _callee8);
            }))();
          }
          listChannels() {
            var _this9 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
              return _regenerator().w(function (_context1) {
                while (1) switch (_context1.n) {
                  case 0:
                    throw _this9.unimplemented('Not implemented on web.');
                  case 1:
                    return _context1.a(2);
                }
              }, _callee9);
            }))();
          }
          schedule(options) {
            var _this0 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
              var _iterator5, _step5, notification;
              return _regenerator().w(function (_context10) {
                while (1) switch (_context10.n) {
                  case 0:
                    if (_this0.hasNotificationSupport()) {
                      _context10.n = 1;
                      break;
                    }
                    throw _this0.unavailable('Notifications not supported in this browser.');
                  case 1:
                    _iterator5 = _createForOfIteratorHelper(options.notifications);
                    try {
                      for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
                        notification = _step5.value;
                        _this0.sendNotification(notification);
                      }
                    } catch (err) {
                      _iterator5.e(err);
                    } finally {
                      _iterator5.f();
                    }
                    return _context10.a(2, {
                      notifications: options.notifications.map(notification => ({
                        id: notification.id
                      }))
                    });
                }
              }, _callee0);
            }))();
          }
          update(options) {
            var _this1 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
              var updated, _iterator6, _step6, _loop3, _t3;
              return _regenerator().w(function (_context12) {
                while (1) switch (_context12.p = _context12.n) {
                  case 0:
                    if (_this1.hasNotificationSupport()) {
                      _context12.n = 1;
                      break;
                    }
                    throw _this1.unavailable('Notifications not supported in this browser.');
                  case 1:
                    updated = [];
                    _iterator6 = _createForOfIteratorHelper(options.notifications);
                    _context12.p = 2;
                    _loop3 = /*#__PURE__*/_regenerator().m(function _loop3() {
                      var notification, index;
                      return _regenerator().w(function (_context11) {
                        while (1) switch (_context11.n) {
                          case 0:
                            notification = _step6.value;
                            index = _this1.pending.findIndex(n => n.id === notification.id);
                            if (!(index === -1)) {
                              _context11.n = 1;
                              break;
                            }
                            return _context11.a(2, 1);
                          case 1:
                            _this1.pending.splice(index, 1);
                            _this1.sendNotification(notification);
                            updated.push(notification);
                          case 2:
                            return _context11.a(2);
                        }
                      }, _loop3);
                    });
                    _iterator6.s();
                  case 3:
                    if ((_step6 = _iterator6.n()).done) {
                      _context12.n = 6;
                      break;
                    }
                    return _context12.d(_regeneratorValues(_loop3()), 4);
                  case 4:
                    if (!_context12.v) {
                      _context12.n = 5;
                      break;
                    }
                    return _context12.a(3, 5);
                  case 5:
                    _context12.n = 3;
                    break;
                  case 6:
                    _context12.n = 8;
                    break;
                  case 7:
                    _context12.p = 7;
                    _t3 = _context12.v;
                    _iterator6.e(_t3);
                  case 8:
                    _context12.p = 8;
                    _iterator6.f();
                    return _context12.f(8);
                  case 9:
                    return _context12.a(2, {
                      notifications: updated.map(notification => ({
                        id: notification.id
                      }))
                    });
                }
              }, _callee1, null, [[2, 7, 8, 9]]);
            }))();
          }
          getPending() {
            var _this10 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
              return _regenerator().w(function (_context13) {
                while (1) switch (_context13.n) {
                  case 0:
                    return _context13.a(2, {
                      notifications: _this10.pending
                    });
                }
              }, _callee10);
            }))();
          }
          cancelAll() {
            var _this11 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
              return _regenerator().w(function (_context14) {
                while (1) switch (_context14.n) {
                  case 0:
                    _this11.pending = [];
                  case 1:
                    return _context14.a(2);
                }
              }, _callee11);
            }))();
          }
          registerActionTypes() {
            var _this12 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
              return _regenerator().w(function (_context15) {
                while (1) switch (_context15.n) {
                  case 0:
                    throw _this12.unimplemented('Not implemented on web.');
                  case 1:
                    return _context15.a(2);
                }
              }, _callee12);
            }))();
          }
          cancel(pending) {
            var _this13 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
              return _regenerator().w(function (_context16) {
                while (1) switch (_context16.n) {
                  case 0:
                    _this13.pending = _this13.pending.filter(notification => !pending.notifications.find(n => n.id === notification.id));
                  case 1:
                    return _context16.a(2);
                }
              }, _callee13);
            }))();
          }
          areEnabled() {
            var _this14 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
              var _yield$_this14$checkP, display;
              return _regenerator().w(function (_context17) {
                while (1) switch (_context17.n) {
                  case 0:
                    _context17.n = 1;
                    return _this14.checkPermissions();
                  case 1:
                    _yield$_this14$checkP = _context17.v;
                    display = _yield$_this14$checkP.display;
                    return _context17.a(2, {
                      value: display === 'granted'
                    });
                }
              }, _callee14);
            }))();
          }
          changeExactNotificationSetting() {
            var _this15 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
              return _regenerator().w(function (_context18) {
                while (1) switch (_context18.n) {
                  case 0:
                    throw _this15.unimplemented('Not implemented on web.');
                  case 1:
                    return _context18.a(2);
                }
              }, _callee15);
            }))();
          }
          checkExactNotificationSetting() {
            var _this16 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
              return _regenerator().w(function (_context19) {
                while (1) switch (_context19.n) {
                  case 0:
                    throw _this16.unimplemented('Not implemented on web.');
                  case 1:
                    return _context19.a(2);
                }
              }, _callee16);
            }))();
          }
          requestPermissions() {
            var _this17 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
              var display, _t4;
              return _regenerator().w(function (_context20) {
                while (1) switch (_context20.n) {
                  case 0:
                    if (_this17.hasNotificationSupport()) {
                      _context20.n = 1;
                      break;
                    }
                    throw _this17.unavailable('Notifications not supported in this browser.');
                  case 1:
                    _t4 = _this17;
                    _context20.n = 2;
                    return Notification.requestPermission();
                  case 2:
                    display = _t4.transformNotificationPermission.call(_t4, _context20.v);
                    return _context20.a(2, {
                      display
                    });
                }
              }, _callee17);
            }))();
          }
          checkPermissions() {
            var _this18 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18() {
              var display;
              return _regenerator().w(function (_context21) {
                while (1) switch (_context21.n) {
                  case 0:
                    if (_this18.hasNotificationSupport()) {
                      _context21.n = 1;
                      break;
                    }
                    throw _this18.unavailable('Notifications not supported in this browser.');
                  case 1:
                    display = _this18.transformNotificationPermission(Notification.permission);
                    return _context21.a(2, {
                      display
                    });
                }
              }, _callee18);
            }))();
          }
          transformNotificationPermission(permission) {
            switch (permission) {
              case 'granted':
                return 'granted';
              case 'denied':
                return 'denied';
              default:
                return 'prompt';
            }
          }
          sendPending() {
            var _a;
            var toRemove = [];
            var now = new Date().getTime();
            var _iterator7 = _createForOfIteratorHelper(this.pending),
              _step7;
            try {
              for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
                var notification = _step7.value;
                if (((_a = notification.schedule) === null || _a === void 0 ? void 0 : _a.at) && notification.schedule.at.getTime() <= now) {
                  this.buildNotification(notification);
                  toRemove.push(notification);
                }
              }
            } catch (err) {
              _iterator7.e(err);
            } finally {
              _iterator7.f();
            }
            this.pending = this.pending.filter(notification => !toRemove.find(n => n === notification));
          }
          sendNotification(notification) {
            var _a;
            if ((_a = notification.schedule) === null || _a === void 0 ? void 0 : _a.at) {
              var diff = notification.schedule.at.getTime() - new Date().getTime();
              this.pending.push(notification);
              setTimeout(() => {
                this.sendPending();
              }, diff);
              return;
            }
            this.buildNotification(notification);
          }
          buildNotification(notification) {
            var localNotification = new Notification(notification.title, {
              body: notification.body,
              tag: String(notification.id)
            });
            localNotification.addEventListener('click', this.onClick.bind(this, notification), false);
            localNotification.addEventListener('show', this.onShow.bind(this, notification), false);
            localNotification.addEventListener('close', () => {
              this.deliveredNotifications = this.deliveredNotifications.filter(() => !this);
            }, false);
            this.deliveredNotifications.push(localNotification);
            return localNotification;
          }
          onClick(notification) {
            var data = {
              actionId: 'tap',
              notification
            };
            this.notifyListeners('localNotificationActionPerformed', data);
          }
          onShow(notification) {
            this.notifyListeners('localNotificationReceived', notification);
          }
        }
        exports("LocalNotificationsWeb", LocalNotificationsWeb);
      }
    };
  });
})();

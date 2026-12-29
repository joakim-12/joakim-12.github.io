;
(function () {
  function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(typeof e + " is not iterable"); }
  function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
  function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
  function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
  function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
  function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
  function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
  System.register(['./supabase-legacy-BcOfJ_FC.js', './chat-organize-legacy-BeIhyliL.js', './index-legacy-CypF8kLE.js', './preload-helper-legacy-BE8yj2ir.js', './offline-banner-legacy-BUvCFmJK.js', './profile-identity-legacy-MnIfW25i.js'], function (exports, module) {
    'use strict';

    var WebPlugin, registerVersion, _registerComponent, Component, _getProvider, ErrorFactory, openDB, FirebaseError, validateIndexedDBOpenable, isIndexedDBAvailable, areCookiesEnabled, getModularInstance, getApp, deleteDB;
    return {
      setters: [module => {
        WebPlugin = module.W;
      }, module => {
        registerVersion = module.ax;
        _registerComponent = module.ay;
        Component = module.az;
        _getProvider = module.aA;
        ErrorFactory = module.aB;
        openDB = module.aC;
        FirebaseError = module.aD;
        validateIndexedDBOpenable = module.aE;
        isIndexedDBAvailable = module.aF;
        areCookiesEnabled = module.aG;
        getModularInstance = module.aH;
        getApp = module.aI;
        deleteDB = module.aJ;
      }, null, null, null, null],
      execute: function execute() {
        var name$1 = "@firebase/installations";
        var version$1 = "0.6.24";

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var PENDING_TIMEOUT_MS = 10000;
        var PACKAGE_VERSION = `w:${version$1}`;
        var INTERNAL_AUTH_VERSION = 'FIS_v2';
        var INSTALLATIONS_API_URL = 'https://firebaseinstallations.googleapis.com/v1';
        var TOKEN_EXPIRATION_BUFFER = 60 * 60 * 1000; // One hour
        var SERVICE = 'installations';
        var SERVICE_NAME = 'Installations';

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var ERROR_DESCRIPTION_MAP = {
          ["missing-app-config-values" /* ErrorCode.MISSING_APP_CONFIG_VALUES */]: 'Missing App configuration value: "{$valueName}"',
          ["not-registered" /* ErrorCode.NOT_REGISTERED */]: 'Firebase Installation is not registered.',
          ["installation-not-found" /* ErrorCode.INSTALLATION_NOT_FOUND */]: 'Firebase Installation not found.',
          ["request-failed" /* ErrorCode.REQUEST_FAILED */]: '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
          ["app-offline" /* ErrorCode.APP_OFFLINE */]: 'Could not process request. Application offline.',
          ["delete-pending-registration" /* ErrorCode.DELETE_PENDING_REGISTRATION */]: "Can't delete installation while there is a pending registration request."
        };
        var ERROR_FACTORY$1 = new ErrorFactory(SERVICE, SERVICE_NAME, ERROR_DESCRIPTION_MAP);
        /** Returns true if error is a FirebaseError that is based on an error from the server. */
        function isServerError(error) {
          return error instanceof FirebaseError && error.code.includes("request-failed" /* ErrorCode.REQUEST_FAILED */);
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function getInstallationsEndpoint({
          projectId
        }) {
          return `${INSTALLATIONS_API_URL}/projects/${projectId}/installations`;
        }
        function extractAuthTokenInfoFromResponse(response) {
          return {
            token: response.token,
            requestStatus: 2 /* RequestStatus.COMPLETED */,
            expiresIn: getExpiresInFromResponseExpiresIn(response.expiresIn),
            creationTime: Date.now()
          };
        }
        function getErrorFromResponse(_x, _x2) {
          return _getErrorFromResponse.apply(this, arguments);
        }
        function _getErrorFromResponse() {
          _getErrorFromResponse = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(requestName, response) {
            var responseJson, errorData;
            return _regenerator().w(function (_context13) {
              while (1) switch (_context13.n) {
                case 0:
                  _context13.n = 1;
                  return response.json();
                case 1:
                  responseJson = _context13.v;
                  errorData = responseJson.error;
                  return _context13.a(2, ERROR_FACTORY$1.create("request-failed" /* ErrorCode.REQUEST_FAILED */, {
                    requestName,
                    serverCode: errorData.code,
                    serverMessage: errorData.message,
                    serverStatus: errorData.status
                  }));
              }
            }, _callee13);
          }));
          return _getErrorFromResponse.apply(this, arguments);
        }
        function getHeaders$1({
          apiKey
        }) {
          return new Headers({
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'x-goog-api-key': apiKey
          });
        }
        function getHeadersWithAuth(appConfig, {
          refreshToken
        }) {
          var headers = getHeaders$1(appConfig);
          headers.append('Authorization', getAuthorizationHeader(refreshToken));
          return headers;
        }
        /**
         * Calls the passed in fetch wrapper and returns the response.
         * If the returned response has a status of 5xx, re-runs the function once and
         * returns the response.
         */
        function retryIfServerError(_x3) {
          return _retryIfServerError.apply(this, arguments);
        }
        function _retryIfServerError() {
          _retryIfServerError = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(fn) {
            var result;
            return _regenerator().w(function (_context14) {
              while (1) switch (_context14.n) {
                case 0:
                  _context14.n = 1;
                  return fn();
                case 1:
                  result = _context14.v;
                  if (!(result.status >= 500 && result.status < 600)) {
                    _context14.n = 2;
                    break;
                  }
                  return _context14.a(2, fn());
                case 2:
                  return _context14.a(2, result);
              }
            }, _callee14);
          }));
          return _retryIfServerError.apply(this, arguments);
        }
        function getExpiresInFromResponseExpiresIn(responseExpiresIn) {
          // This works because the server will never respond with fractions of a second.
          return Number(responseExpiresIn.replace('s', '000'));
        }
        function getAuthorizationHeader(refreshToken) {
          return `${INTERNAL_AUTH_VERSION} ${refreshToken}`;
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function createInstallationRequest(_x4, _x5) {
          return _createInstallationRequest.apply(this, arguments);
        }
        function _createInstallationRequest() {
          _createInstallationRequest = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15({
            appConfig,
            heartbeatServiceProvider
          }, {
            fid
          }) {
            var endpoint, headers, heartbeatService, heartbeatsHeader, body, request, response, responseValue, registeredInstallationEntry;
            return _regenerator().w(function (_context15) {
              while (1) switch (_context15.n) {
                case 0:
                  endpoint = getInstallationsEndpoint(appConfig);
                  headers = getHeaders$1(appConfig); // If heartbeat service exists, add the heartbeat string to the header.
                  heartbeatService = heartbeatServiceProvider.getImmediate({
                    optional: true
                  });
                  if (!heartbeatService) {
                    _context15.n = 2;
                    break;
                  }
                  _context15.n = 1;
                  return heartbeatService.getHeartbeatsHeader();
                case 1:
                  heartbeatsHeader = _context15.v;
                  if (heartbeatsHeader) {
                    headers.append('x-firebase-client', heartbeatsHeader);
                  }
                case 2:
                  body = {
                    fid,
                    authVersion: INTERNAL_AUTH_VERSION,
                    appId: appConfig.appId,
                    sdkVersion: PACKAGE_VERSION
                  };
                  request = {
                    method: 'POST',
                    headers,
                    body: JSON.stringify(body)
                  };
                  _context15.n = 3;
                  return retryIfServerError(() => fetch(endpoint, request));
                case 3:
                  response = _context15.v;
                  if (!response.ok) {
                    _context15.n = 5;
                    break;
                  }
                  _context15.n = 4;
                  return response.json();
                case 4:
                  responseValue = _context15.v;
                  registeredInstallationEntry = {
                    fid: responseValue.fid || fid,
                    registrationStatus: 2 /* RequestStatus.COMPLETED */,
                    refreshToken: responseValue.refreshToken,
                    authToken: extractAuthTokenInfoFromResponse(responseValue.authToken)
                  };
                  return _context15.a(2, registeredInstallationEntry);
                case 5:
                  _context15.n = 6;
                  return getErrorFromResponse('Create Installation', response);
                case 6:
                  throw _context15.v;
                case 7:
                  return _context15.a(2);
              }
            }, _callee15);
          }));
          return _createInstallationRequest.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /** Returns a promise that resolves after given time passes. */
        function sleep(ms) {
          return new Promise(resolve => {
            setTimeout(resolve, ms);
          });
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function bufferToBase64UrlSafe(array) {
          var b64 = btoa(String.fromCharCode(...array));
          return b64.replace(/\+/g, '-').replace(/\//g, '_');
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var VALID_FID_PATTERN = /^[cdef][\w-]{21}$/;
        var INVALID_FID = '';
        /**
         * Generates a new FID using random values from Web Crypto API.
         * Returns an empty string if FID generation fails for any reason.
         */
        function generateFid() {
          try {
            // A valid FID has exactly 22 base64 characters, which is 132 bits, or 16.5
            // bytes. our implementation generates a 17 byte array instead.
            var fidByteArray = new Uint8Array(17);
            var crypto = self.crypto || self.msCrypto;
            crypto.getRandomValues(fidByteArray);
            // Replace the first 4 random bits with the constant FID header of 0b0111.
            fidByteArray[0] = 0b01110000 + fidByteArray[0] % 0b00010000;
            var fid = encode(fidByteArray);
            return VALID_FID_PATTERN.test(fid) ? fid : INVALID_FID;
          } catch (_unused) {
            // FID generation errored
            return INVALID_FID;
          }
        }
        /** Converts a FID Uint8Array to a base64 string representation. */
        function encode(fidByteArray) {
          var b64String = bufferToBase64UrlSafe(fidByteArray);
          // Remove the 23rd character that was added because of the extra 4 bits at the
          // end of our 17 byte array, and the '=' padding.
          return b64String.substr(0, 22);
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /** Returns a string key that can be used to identify the app. */
        function getKey$1(appConfig) {
          return `${appConfig.appName}!${appConfig.appId}`;
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var fidChangeCallbacks = new Map();
        /**
         * Calls the onIdChange callbacks with the new FID value, and broadcasts the
         * change to other tabs.
         */
        function fidChanged(appConfig, fid) {
          var key = getKey$1(appConfig);
          callFidChangeCallbacks(key, fid);
          broadcastFidChange(key, fid);
        }
        function addCallback(appConfig, callback) {
          // Open the broadcast channel if it's not already open,
          // to be able to listen to change events from other tabs.
          getBroadcastChannel();
          var key = getKey$1(appConfig);
          var callbackSet = fidChangeCallbacks.get(key);
          if (!callbackSet) {
            callbackSet = new Set();
            fidChangeCallbacks.set(key, callbackSet);
          }
          callbackSet.add(callback);
        }
        function removeCallback(appConfig, callback) {
          var key = getKey$1(appConfig);
          var callbackSet = fidChangeCallbacks.get(key);
          if (!callbackSet) {
            return;
          }
          callbackSet.delete(callback);
          if (callbackSet.size === 0) {
            fidChangeCallbacks.delete(key);
          }
          // Close broadcast channel if there are no more callbacks.
          closeBroadcastChannel();
        }
        function callFidChangeCallbacks(key, fid) {
          var callbacks = fidChangeCallbacks.get(key);
          if (!callbacks) {
            return;
          }
          var _iterator = _createForOfIteratorHelper(callbacks),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var callback = _step.value;
              callback(fid);
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
        }
        function broadcastFidChange(key, fid) {
          var channel = getBroadcastChannel();
          if (channel) {
            channel.postMessage({
              key,
              fid
            });
          }
          closeBroadcastChannel();
        }
        var broadcastChannel = null;
        /** Opens and returns a BroadcastChannel if it is supported by the browser. */
        function getBroadcastChannel() {
          if (!broadcastChannel && 'BroadcastChannel' in self) {
            broadcastChannel = new BroadcastChannel('[Firebase] FID Change');
            broadcastChannel.onmessage = e => {
              callFidChangeCallbacks(e.data.key, e.data.fid);
            };
          }
          return broadcastChannel;
        }
        function closeBroadcastChannel() {
          if (fidChangeCallbacks.size === 0 && broadcastChannel) {
            broadcastChannel.close();
            broadcastChannel = null;
          }
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var DATABASE_NAME$1 = 'firebase-installations-database';
        var DATABASE_VERSION$1 = 1;
        var OBJECT_STORE_NAME = 'firebase-installations-store';
        var dbPromise$1 = null;
        function getDbPromise$1() {
          if (!dbPromise$1) {
            dbPromise$1 = openDB(DATABASE_NAME$1, DATABASE_VERSION$1, {
              upgrade: (db, oldVersion) => {
                // We don't use 'break' in this switch statement, the fall-through
                // behavior is what we want, because if there are multiple versions between
                // the old version and the current version, we want ALL the migrations
                // that correspond to those versions to run, not only the last one.
                // eslint-disable-next-line default-case
                switch (oldVersion) {
                  case 0:
                    db.createObjectStore(OBJECT_STORE_NAME);
                }
              }
            });
          }
          return dbPromise$1;
        }
        /** Assigns or overwrites the record for the given key with the given value. */
        function set(_x6, _x7) {
          return _set.apply(this, arguments);
        }
        function _set() {
          _set = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(appConfig, value) {
            var key, db, tx, objectStore, oldValue;
            return _regenerator().w(function (_context16) {
              while (1) switch (_context16.n) {
                case 0:
                  key = getKey$1(appConfig);
                  _context16.n = 1;
                  return getDbPromise$1();
                case 1:
                  db = _context16.v;
                  tx = db.transaction(OBJECT_STORE_NAME, 'readwrite');
                  objectStore = tx.objectStore(OBJECT_STORE_NAME);
                  _context16.n = 2;
                  return objectStore.get(key);
                case 2:
                  oldValue = _context16.v;
                  _context16.n = 3;
                  return objectStore.put(value, key);
                case 3:
                  _context16.n = 4;
                  return tx.done;
                case 4:
                  if (!oldValue || oldValue.fid !== value.fid) {
                    fidChanged(appConfig, value.fid);
                  }
                  return _context16.a(2, value);
              }
            }, _callee16);
          }));
          return _set.apply(this, arguments);
        }
        /** Removes record(s) from the objectStore that match the given key. */
        function remove(_x8) {
          return _remove.apply(this, arguments);
        }
        function _remove() {
          _remove = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(appConfig) {
            var key, db, tx;
            return _regenerator().w(function (_context17) {
              while (1) switch (_context17.n) {
                case 0:
                  key = getKey$1(appConfig);
                  _context17.n = 1;
                  return getDbPromise$1();
                case 1:
                  db = _context17.v;
                  tx = db.transaction(OBJECT_STORE_NAME, 'readwrite');
                  _context17.n = 2;
                  return tx.objectStore(OBJECT_STORE_NAME).delete(key);
                case 2:
                  _context17.n = 3;
                  return tx.done;
                case 3:
                  return _context17.a(2);
              }
            }, _callee17);
          }));
          return _remove.apply(this, arguments);
        }
        /**
         * Atomically updates a record with the result of updateFn, which gets
         * called with the current value. If newValue is undefined, the record is
         * deleted instead.
         * @return Updated value
         */
        function update(_x9, _x0) {
          return _update.apply(this, arguments);
        }
        function _update() {
          _update = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(appConfig, updateFn) {
            var key, db, tx, store, oldValue, newValue;
            return _regenerator().w(function (_context18) {
              while (1) switch (_context18.n) {
                case 0:
                  key = getKey$1(appConfig);
                  _context18.n = 1;
                  return getDbPromise$1();
                case 1:
                  db = _context18.v;
                  tx = db.transaction(OBJECT_STORE_NAME, 'readwrite');
                  store = tx.objectStore(OBJECT_STORE_NAME);
                  _context18.n = 2;
                  return store.get(key);
                case 2:
                  oldValue = _context18.v;
                  newValue = updateFn(oldValue);
                  if (!(newValue === undefined)) {
                    _context18.n = 4;
                    break;
                  }
                  _context18.n = 3;
                  return store.delete(key);
                case 3:
                  _context18.n = 5;
                  break;
                case 4:
                  _context18.n = 5;
                  return store.put(newValue, key);
                case 5:
                  _context18.n = 6;
                  return tx.done;
                case 6:
                  if (newValue && (!oldValue || oldValue.fid !== newValue.fid)) {
                    fidChanged(appConfig, newValue.fid);
                  }
                  return _context18.a(2, newValue);
              }
            }, _callee18);
          }));
          return _update.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /**
         * Updates and returns the InstallationEntry from the database.
         * Also triggers a registration request if it is necessary and possible.
         */
        function getInstallationEntry(_x1) {
          return _getInstallationEntry.apply(this, arguments);
        }
        function _getInstallationEntry() {
          _getInstallationEntry = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(installations) {
            var registrationPromise, installationEntry, _t;
            return _regenerator().w(function (_context19) {
              while (1) switch (_context19.n) {
                case 0:
                  _context19.n = 1;
                  return update(installations.appConfig, oldEntry => {
                    var installationEntry = updateOrCreateInstallationEntry(oldEntry);
                    var entryWithPromise = triggerRegistrationIfNecessary(installations, installationEntry);
                    registrationPromise = entryWithPromise.registrationPromise;
                    return entryWithPromise.installationEntry;
                  });
                case 1:
                  installationEntry = _context19.v;
                  if (!(installationEntry.fid === INVALID_FID)) {
                    _context19.n = 3;
                    break;
                  }
                  _context19.n = 2;
                  return registrationPromise;
                case 2:
                  _t = _context19.v;
                  return _context19.a(2, {
                    installationEntry: _t
                  });
                case 3:
                  return _context19.a(2, {
                    installationEntry,
                    registrationPromise
                  });
              }
            }, _callee19);
          }));
          return _getInstallationEntry.apply(this, arguments);
        }
        /**
         * Creates a new Installation Entry if one does not exist.
         * Also clears timed out pending requests.
         */
        function updateOrCreateInstallationEntry(oldEntry) {
          var entry = oldEntry || {
            fid: generateFid(),
            registrationStatus: 0 /* RequestStatus.NOT_STARTED */
          };
          return clearTimedOutRequest(entry);
        }
        /**
         * If the Firebase Installation is not registered yet, this will trigger the
         * registration and return an InProgressInstallationEntry.
         *
         * If registrationPromise does not exist, the installationEntry is guaranteed
         * to be registered.
         */
        function triggerRegistrationIfNecessary(installations, installationEntry) {
          if (installationEntry.registrationStatus === 0 /* RequestStatus.NOT_STARTED */) {
            if (!navigator.onLine) {
              // Registration required but app is offline.
              var registrationPromiseWithError = Promise.reject(ERROR_FACTORY$1.create("app-offline" /* ErrorCode.APP_OFFLINE */));
              return {
                installationEntry,
                registrationPromise: registrationPromiseWithError
              };
            }
            // Try registering. Change status to IN_PROGRESS.
            var inProgressEntry = {
              fid: installationEntry.fid,
              registrationStatus: 1 /* RequestStatus.IN_PROGRESS */,
              registrationTime: Date.now()
            };
            var registrationPromise = registerInstallation(installations, inProgressEntry);
            return {
              installationEntry: inProgressEntry,
              registrationPromise
            };
          } else if (installationEntry.registrationStatus === 1 /* RequestStatus.IN_PROGRESS */) {
            return {
              installationEntry,
              registrationPromise: waitUntilFidRegistration(installations)
            };
          } else {
            return {
              installationEntry
            };
          }
        }
        /** This will be executed only once for each new Firebase Installation. */
        function registerInstallation(_x10, _x11) {
          return _registerInstallation.apply(this, arguments);
        }
        function _registerInstallation() {
          _registerInstallation = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(installations, installationEntry) {
            var registeredInstallationEntry, _t2;
            return _regenerator().w(function (_context20) {
              while (1) switch (_context20.p = _context20.n) {
                case 0:
                  _context20.p = 0;
                  _context20.n = 1;
                  return createInstallationRequest(installations, installationEntry);
                case 1:
                  registeredInstallationEntry = _context20.v;
                  return _context20.a(2, set(installations.appConfig, registeredInstallationEntry));
                case 2:
                  _context20.p = 2;
                  _t2 = _context20.v;
                  if (!(isServerError(_t2) && _t2.customData.serverCode === 409)) {
                    _context20.n = 4;
                    break;
                  }
                  _context20.n = 3;
                  return remove(installations.appConfig);
                case 3:
                  _context20.n = 5;
                  break;
                case 4:
                  _context20.n = 5;
                  return set(installations.appConfig, {
                    fid: installationEntry.fid,
                    registrationStatus: 0 /* RequestStatus.NOT_STARTED */
                  });
                case 5:
                  throw _t2;
                case 6:
                  return _context20.a(2);
              }
            }, _callee20, null, [[0, 2]]);
          }));
          return _registerInstallation.apply(this, arguments);
        }
        /** Call if FID registration is pending in another request. */
        function waitUntilFidRegistration(_x12) {
          return _waitUntilFidRegistration.apply(this, arguments);
        }
        function _waitUntilFidRegistration() {
          _waitUntilFidRegistration = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(installations) {
            var entry, _yield$getInstallatio, installationEntry, registrationPromise;
            return _regenerator().w(function (_context21) {
              while (1) switch (_context21.n) {
                case 0:
                  _context21.n = 1;
                  return updateInstallationRequest(installations.appConfig);
                case 1:
                  entry = _context21.v;
                case 2:
                  if (!(entry.registrationStatus === 1 /* RequestStatus.IN_PROGRESS */)) {
                    _context21.n = 5;
                    break;
                  }
                  _context21.n = 3;
                  return sleep(100);
                case 3:
                  _context21.n = 4;
                  return updateInstallationRequest(installations.appConfig);
                case 4:
                  entry = _context21.v;
                  _context21.n = 2;
                  break;
                case 5:
                  if (!(entry.registrationStatus === 0 /* RequestStatus.NOT_STARTED */)) {
                    _context21.n = 8;
                    break;
                  }
                  _context21.n = 6;
                  return getInstallationEntry(installations);
                case 6:
                  _yield$getInstallatio = _context21.v;
                  installationEntry = _yield$getInstallatio.installationEntry;
                  registrationPromise = _yield$getInstallatio.registrationPromise;
                  if (!registrationPromise) {
                    _context21.n = 7;
                    break;
                  }
                  return _context21.a(2, registrationPromise);
                case 7:
                  return _context21.a(2, installationEntry);
                case 8:
                  return _context21.a(2, entry);
              }
            }, _callee21);
          }));
          return _waitUntilFidRegistration.apply(this, arguments);
        }
        /**
         * Called only if there is a CreateInstallation request in progress.
         *
         * Updates the InstallationEntry in the DB based on the status of the
         * CreateInstallation request.
         *
         * Returns the updated InstallationEntry.
         */
        function updateInstallationRequest(appConfig) {
          return update(appConfig, oldEntry => {
            if (!oldEntry) {
              throw ERROR_FACTORY$1.create("installation-not-found" /* ErrorCode.INSTALLATION_NOT_FOUND */);
            }
            return clearTimedOutRequest(oldEntry);
          });
        }
        function clearTimedOutRequest(entry) {
          if (hasInstallationRequestTimedOut(entry)) {
            return {
              fid: entry.fid,
              registrationStatus: 0 /* RequestStatus.NOT_STARTED */
            };
          }
          return entry;
        }
        function hasInstallationRequestTimedOut(installationEntry) {
          return installationEntry.registrationStatus === 1 /* RequestStatus.IN_PROGRESS */ && installationEntry.registrationTime + PENDING_TIMEOUT_MS < Date.now();
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function generateAuthTokenRequest(_x13, _x14) {
          return _generateAuthTokenRequest.apply(this, arguments);
        }
        function _generateAuthTokenRequest() {
          _generateAuthTokenRequest = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22({
            appConfig,
            heartbeatServiceProvider
          }, installationEntry) {
            var endpoint, headers, heartbeatService, heartbeatsHeader, body, request, response, responseValue, completedAuthToken;
            return _regenerator().w(function (_context22) {
              while (1) switch (_context22.n) {
                case 0:
                  endpoint = getGenerateAuthTokenEndpoint(appConfig, installationEntry);
                  headers = getHeadersWithAuth(appConfig, installationEntry); // If heartbeat service exists, add the heartbeat string to the header.
                  heartbeatService = heartbeatServiceProvider.getImmediate({
                    optional: true
                  });
                  if (!heartbeatService) {
                    _context22.n = 2;
                    break;
                  }
                  _context22.n = 1;
                  return heartbeatService.getHeartbeatsHeader();
                case 1:
                  heartbeatsHeader = _context22.v;
                  if (heartbeatsHeader) {
                    headers.append('x-firebase-client', heartbeatsHeader);
                  }
                case 2:
                  body = {
                    installation: {
                      sdkVersion: PACKAGE_VERSION,
                      appId: appConfig.appId
                    }
                  };
                  request = {
                    method: 'POST',
                    headers,
                    body: JSON.stringify(body)
                  };
                  _context22.n = 3;
                  return retryIfServerError(() => fetch(endpoint, request));
                case 3:
                  response = _context22.v;
                  if (!response.ok) {
                    _context22.n = 5;
                    break;
                  }
                  _context22.n = 4;
                  return response.json();
                case 4:
                  responseValue = _context22.v;
                  completedAuthToken = extractAuthTokenInfoFromResponse(responseValue);
                  return _context22.a(2, completedAuthToken);
                case 5:
                  _context22.n = 6;
                  return getErrorFromResponse('Generate Auth Token', response);
                case 6:
                  throw _context22.v;
                case 7:
                  return _context22.a(2);
              }
            }, _callee22);
          }));
          return _generateAuthTokenRequest.apply(this, arguments);
        }
        function getGenerateAuthTokenEndpoint(appConfig, {
          fid
        }) {
          return `${getInstallationsEndpoint(appConfig)}/${fid}/authTokens:generate`;
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /**
         * Returns a valid authentication token for the installation. Generates a new
         * token if one doesn't exist, is expired or about to expire.
         *
         * Should only be called if the Firebase Installation is registered.
         */
        function refreshAuthToken(_x15) {
          return _refreshAuthToken.apply(this, arguments);
        }
        function _refreshAuthToken() {
          _refreshAuthToken = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(installations, forceRefresh = false) {
            var tokenPromise, entry, authToken, _t3;
            return _regenerator().w(function (_context23) {
              while (1) switch (_context23.n) {
                case 0:
                  _context23.n = 1;
                  return update(installations.appConfig, oldEntry => {
                    if (!isEntryRegistered(oldEntry)) {
                      throw ERROR_FACTORY$1.create("not-registered" /* ErrorCode.NOT_REGISTERED */);
                    }
                    var oldAuthToken = oldEntry.authToken;
                    if (!forceRefresh && isAuthTokenValid(oldAuthToken)) {
                      // There is a valid token in the DB.
                      return oldEntry;
                    } else if (oldAuthToken.requestStatus === 1 /* RequestStatus.IN_PROGRESS */) {
                      // There already is a token request in progress.
                      tokenPromise = waitUntilAuthTokenRequest(installations, forceRefresh);
                      return oldEntry;
                    } else {
                      // No token or token expired.
                      if (!navigator.onLine) {
                        throw ERROR_FACTORY$1.create("app-offline" /* ErrorCode.APP_OFFLINE */);
                      }
                      var inProgressEntry = makeAuthTokenRequestInProgressEntry(oldEntry);
                      tokenPromise = fetchAuthTokenFromServer(installations, inProgressEntry);
                      return inProgressEntry;
                    }
                  });
                case 1:
                  entry = _context23.v;
                  if (!tokenPromise) {
                    _context23.n = 3;
                    break;
                  }
                  _context23.n = 2;
                  return tokenPromise;
                case 2:
                  _t3 = _context23.v;
                  _context23.n = 4;
                  break;
                case 3:
                  _t3 = entry.authToken;
                case 4:
                  authToken = _t3;
                  return _context23.a(2, authToken);
              }
            }, _callee23);
          }));
          return _refreshAuthToken.apply(this, arguments);
        }
        /**
         * Call only if FID is registered and Auth Token request is in progress.
         *
         * Waits until the current pending request finishes. If the request times out,
         * tries once in this thread as well.
         */
        function waitUntilAuthTokenRequest(_x16, _x17) {
          return _waitUntilAuthTokenRequest.apply(this, arguments);
        }
        function _waitUntilAuthTokenRequest() {
          _waitUntilAuthTokenRequest = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(installations, forceRefresh) {
            var entry, authToken;
            return _regenerator().w(function (_context24) {
              while (1) switch (_context24.n) {
                case 0:
                  _context24.n = 1;
                  return updateAuthTokenRequest(installations.appConfig);
                case 1:
                  entry = _context24.v;
                case 2:
                  if (!(entry.authToken.requestStatus === 1 /* RequestStatus.IN_PROGRESS */)) {
                    _context24.n = 5;
                    break;
                  }
                  _context24.n = 3;
                  return sleep(100);
                case 3:
                  _context24.n = 4;
                  return updateAuthTokenRequest(installations.appConfig);
                case 4:
                  entry = _context24.v;
                  _context24.n = 2;
                  break;
                case 5:
                  authToken = entry.authToken;
                  if (!(authToken.requestStatus === 0 /* RequestStatus.NOT_STARTED */)) {
                    _context24.n = 6;
                    break;
                  }
                  return _context24.a(2, refreshAuthToken(installations, forceRefresh));
                case 6:
                  return _context24.a(2, authToken);
                case 7:
                  return _context24.a(2);
              }
            }, _callee24);
          }));
          return _waitUntilAuthTokenRequest.apply(this, arguments);
        }
        /**
         * Called only if there is a GenerateAuthToken request in progress.
         *
         * Updates the InstallationEntry in the DB based on the status of the
         * GenerateAuthToken request.
         *
         * Returns the updated InstallationEntry.
         */
        function updateAuthTokenRequest(appConfig) {
          return update(appConfig, oldEntry => {
            if (!isEntryRegistered(oldEntry)) {
              throw ERROR_FACTORY$1.create("not-registered" /* ErrorCode.NOT_REGISTERED */);
            }
            var oldAuthToken = oldEntry.authToken;
            if (hasAuthTokenRequestTimedOut(oldAuthToken)) {
              return _objectSpread(_objectSpread({}, oldEntry), {}, {
                authToken: {
                  requestStatus: 0 /* RequestStatus.NOT_STARTED */
                }
              });
            }
            return oldEntry;
          });
        }
        function fetchAuthTokenFromServer(_x18, _x19) {
          return _fetchAuthTokenFromServer.apply(this, arguments);
        }
        function _fetchAuthTokenFromServer() {
          _fetchAuthTokenFromServer = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25(installations, installationEntry) {
            var authToken, updatedInstallationEntry, _updatedInstallationEntry, _t4;
            return _regenerator().w(function (_context25) {
              while (1) switch (_context25.p = _context25.n) {
                case 0:
                  _context25.p = 0;
                  _context25.n = 1;
                  return generateAuthTokenRequest(installations, installationEntry);
                case 1:
                  authToken = _context25.v;
                  updatedInstallationEntry = _objectSpread(_objectSpread({}, installationEntry), {}, {
                    authToken
                  });
                  _context25.n = 2;
                  return set(installations.appConfig, updatedInstallationEntry);
                case 2:
                  return _context25.a(2, authToken);
                case 3:
                  _context25.p = 3;
                  _t4 = _context25.v;
                  if (!(isServerError(_t4) && (_t4.customData.serverCode === 401 || _t4.customData.serverCode === 404))) {
                    _context25.n = 5;
                    break;
                  }
                  _context25.n = 4;
                  return remove(installations.appConfig);
                case 4:
                  _context25.n = 6;
                  break;
                case 5:
                  _updatedInstallationEntry = _objectSpread(_objectSpread({}, installationEntry), {}, {
                    authToken: {
                      requestStatus: 0 /* RequestStatus.NOT_STARTED */
                    }
                  });
                  _context25.n = 6;
                  return set(installations.appConfig, _updatedInstallationEntry);
                case 6:
                  throw _t4;
                case 7:
                  return _context25.a(2);
              }
            }, _callee25, null, [[0, 3]]);
          }));
          return _fetchAuthTokenFromServer.apply(this, arguments);
        }
        function isEntryRegistered(installationEntry) {
          return installationEntry !== undefined && installationEntry.registrationStatus === 2 /* RequestStatus.COMPLETED */;
        }
        function isAuthTokenValid(authToken) {
          return authToken.requestStatus === 2 /* RequestStatus.COMPLETED */ && !isAuthTokenExpired(authToken);
        }
        function isAuthTokenExpired(authToken) {
          var now = Date.now();
          return now < authToken.creationTime || authToken.creationTime + authToken.expiresIn < now + TOKEN_EXPIRATION_BUFFER;
        }
        /** Returns an updated InstallationEntry with an InProgressAuthToken. */
        function makeAuthTokenRequestInProgressEntry(oldEntry) {
          var inProgressAuthToken = {
            requestStatus: 1 /* RequestStatus.IN_PROGRESS */,
            requestTime: Date.now()
          };
          return _objectSpread(_objectSpread({}, oldEntry), {}, {
            authToken: inProgressAuthToken
          });
        }
        function hasAuthTokenRequestTimedOut(authToken) {
          return authToken.requestStatus === 1 /* RequestStatus.IN_PROGRESS */ && authToken.requestTime + PENDING_TIMEOUT_MS < Date.now();
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /**
         * Creates a Firebase Installation if there isn't one for the app and
         * returns the Installation ID.
         * @param installations - The `Installations` instance.
         *
         * @public
         */
        function _getId2(_x20) {
          return _getId.apply(this, arguments);
        }
        function _getId() {
          _getId = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26(installations) {
            var installationsImpl, _yield$getInstallatio2, installationEntry, registrationPromise;
            return _regenerator().w(function (_context26) {
              while (1) switch (_context26.n) {
                case 0:
                  installationsImpl = installations;
                  _context26.n = 1;
                  return getInstallationEntry(installationsImpl);
                case 1:
                  _yield$getInstallatio2 = _context26.v;
                  installationEntry = _yield$getInstallatio2.installationEntry;
                  registrationPromise = _yield$getInstallatio2.registrationPromise;
                  if (registrationPromise) {
                    registrationPromise.catch(console.error);
                  } else {
                    // If the installation is already registered, update the authentication
                    // token if needed.
                    refreshAuthToken(installationsImpl).catch(console.error);
                  }
                  return _context26.a(2, installationEntry.fid);
              }
            }, _callee26);
          }));
          return _getId.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /**
         * Returns a Firebase Installations auth token, identifying the current
         * Firebase Installation.
         * @param installations - The `Installations` instance.
         * @param forceRefresh - Force refresh regardless of token expiration.
         *
         * @public
         */
        function getToken$2(_x21) {
          return _getToken$.apply(this, arguments);
        }
        function _getToken$() {
          _getToken$ = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27(installations, forceRefresh = false) {
            var installationsImpl, authToken;
            return _regenerator().w(function (_context27) {
              while (1) switch (_context27.n) {
                case 0:
                  installationsImpl = installations;
                  _context27.n = 1;
                  return completeInstallationRegistration(installationsImpl);
                case 1:
                  _context27.n = 2;
                  return refreshAuthToken(installationsImpl, forceRefresh);
                case 2:
                  authToken = _context27.v;
                  return _context27.a(2, authToken.token);
              }
            }, _callee27);
          }));
          return _getToken$.apply(this, arguments);
        }
        function completeInstallationRegistration(_x22) {
          return _completeInstallationRegistration.apply(this, arguments);
        }
        function _completeInstallationRegistration() {
          _completeInstallationRegistration = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28(installations) {
            var _yield$getInstallatio3, registrationPromise;
            return _regenerator().w(function (_context28) {
              while (1) switch (_context28.n) {
                case 0:
                  _context28.n = 1;
                  return getInstallationEntry(installations);
                case 1:
                  _yield$getInstallatio3 = _context28.v;
                  registrationPromise = _yield$getInstallatio3.registrationPromise;
                  if (!registrationPromise) {
                    _context28.n = 2;
                    break;
                  }
                  _context28.n = 2;
                  return registrationPromise;
                case 2:
                  return _context28.a(2);
              }
            }, _callee28);
          }));
          return _completeInstallationRegistration.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /**
         * Sets a new callback that will get called when Installation ID changes.
         * Returns an unsubscribe function that will remove the callback when called.
         * @param installations - The `Installations` instance.
         * @param callback - The callback function that is invoked when FID changes.
         * @returns A function that can be called to unsubscribe.
         *
         * @public
         */
        function onIdChange(installations, callback) {
          var appConfig = installations.appConfig;
          addCallback(appConfig, callback);
          return () => {
            removeCallback(appConfig, callback);
          };
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function extractAppConfig$1(app) {
          if (!app || !app.options) {
            throw getMissingValueError$1('App Configuration');
          }
          if (!app.name) {
            throw getMissingValueError$1('App Name');
          }
          // Required app config keys
          var configKeys = ['projectId', 'apiKey', 'appId'];
          for (var _i = 0, _configKeys = configKeys; _i < _configKeys.length; _i++) {
            var keyName = _configKeys[_i];
            if (!app.options[keyName]) {
              throw getMissingValueError$1(keyName);
            }
          }
          return {
            appName: app.name,
            projectId: app.options.projectId,
            apiKey: app.options.apiKey,
            appId: app.options.appId
          };
        }
        function getMissingValueError$1(valueName) {
          return ERROR_FACTORY$1.create("missing-app-config-values" /* ErrorCode.MISSING_APP_CONFIG_VALUES */, {
            valueName
          });
        }

        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var INSTALLATIONS_NAME = 'installations';
        var INSTALLATIONS_NAME_INTERNAL = 'installations-internal';
        var publicFactory = container => {
          var app = container.getProvider('app').getImmediate();
          // Throws if app isn't configured properly.
          var appConfig = extractAppConfig$1(app);
          var heartbeatServiceProvider = _getProvider(app, 'heartbeat');
          var installationsImpl = {
            app,
            appConfig,
            heartbeatServiceProvider,
            _delete: () => Promise.resolve()
          };
          return installationsImpl;
        };
        var internalFactory = container => {
          var app = container.getProvider('app').getImmediate();
          // Internal FIS instance relies on public FIS instance.
          var installations = _getProvider(app, INSTALLATIONS_NAME).getImmediate();
          var installationsInternal = {
            getId: () => _getId2(installations),
            getToken: forceRefresh => getToken$2(installations, forceRefresh)
          };
          return installationsInternal;
        };
        function registerInstallations() {
          _registerComponent(new Component(INSTALLATIONS_NAME, publicFactory, "PUBLIC" /* ComponentType.PUBLIC */));
          _registerComponent(new Component(INSTALLATIONS_NAME_INTERNAL, internalFactory, "PRIVATE" /* ComponentType.PRIVATE */));
        }

        /**
         * The Firebase Installations Web SDK.
         * This SDK does not work in a Node.js environment.
         *
         * @packageDocumentation
         */
        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        registerInstallations();
        registerVersion(name$1, version$1);
        // BUILD_TARGET will be replaced by values like esm, cjs, etc during the compilation
        registerVersion(name$1, version$1, 'esm2020');

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var DEFAULT_SW_PATH = '/firebase-messaging-sw.js';
        var DEFAULT_SW_SCOPE = '/firebase-cloud-messaging-push-scope';
        var DEFAULT_VAPID_KEY = 'BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4';
        var ENDPOINT = 'https://fcmregistrations.googleapis.com/v1';
        var CONSOLE_CAMPAIGN_ID = 'google.c.a.c_id';
        var CONSOLE_CAMPAIGN_NAME = 'google.c.a.c_l';
        var CONSOLE_CAMPAIGN_TIME = 'google.c.a.ts';
        /** Set to '1' if Analytics is enabled for the campaign */
        var CONSOLE_CAMPAIGN_ANALYTICS_ENABLED = 'google.c.a.e';
        var DEFAULT_REGISTRATION_TIMEOUT = 10000;
        var MessageType$1;
        (function (MessageType) {
          MessageType[MessageType["DATA_MESSAGE"] = 1] = "DATA_MESSAGE";
          MessageType[MessageType["DISPLAY_NOTIFICATION"] = 3] = "DISPLAY_NOTIFICATION";
        })(MessageType$1 || (MessageType$1 = {}));

        /**
         * @license
         * Copyright 2018 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except
         * in compliance with the License. You may obtain a copy of the License at
         *
         * http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software distributed under the License
         * is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express
         * or implied. See the License for the specific language governing permissions and limitations under
         * the License.
         */
        var MessageType;
        (function (MessageType) {
          MessageType["PUSH_RECEIVED"] = "push-received";
          MessageType["NOTIFICATION_CLICKED"] = "notification-clicked";
          MessageType["FID_REGISTERED"] = "fid-registered";
        })(MessageType || (MessageType = {}));

        /**
         * @license
         * Copyright 2017 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function arrayToBase64(array) {
          var uint8Array = new Uint8Array(array);
          var base64String = btoa(String.fromCharCode(...uint8Array));
          return base64String.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
        }
        function base64ToArray(base64String) {
          var padding = '='.repeat((4 - base64String.length % 4) % 4);
          var base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/');
          var rawData = atob(base64);
          var outputArray = new Uint8Array(rawData.length);
          for (var i = 0; i < rawData.length; ++i) {
            outputArray[i] = rawData.charCodeAt(i);
          }
          return outputArray;
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var OLD_DB_NAME = 'fcm_token_details_db';
        /**
         * The last DB version of 'fcm_token_details_db' was 4. This is one higher, so that the upgrade
         * callback is called for all versions of the old DB.
         */
        var OLD_DB_VERSION = 5;
        var OLD_OBJECT_STORE_NAME = 'fcm_token_object_Store';
        function migrateOldDatabase(_x23) {
          return _migrateOldDatabase.apply(this, arguments);
        }
        function _migrateOldDatabase() {
          _migrateOldDatabase = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30(senderId) {
            var databases, dbNames, tokenDetails, db;
            return _regenerator().w(function (_context30) {
              while (1) switch (_context30.n) {
                case 0:
                  if (!('databases' in indexedDB)) {
                    _context30.n = 2;
                    break;
                  }
                  _context30.n = 1;
                  return indexedDB.databases();
                case 1:
                  databases = _context30.v;
                  dbNames = databases.map(db => db.name);
                  if (dbNames.includes(OLD_DB_NAME)) {
                    _context30.n = 2;
                    break;
                  }
                  return _context30.a(2, null);
                case 2:
                  tokenDetails = null;
                  _context30.n = 3;
                  return openDB(OLD_DB_NAME, OLD_DB_VERSION, {
                    upgrade: function () {
                      var _upgrade = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29(db, oldVersion, newVersion, upgradeTransaction) {
                        var objectStore, value, _oldDetails$createTim, oldDetails, _oldDetails, _oldDetails2;
                        return _regenerator().w(function (_context29) {
                          while (1) switch (_context29.n) {
                            case 0:
                              if (!(oldVersion < 2)) {
                                _context29.n = 1;
                                break;
                              }
                              return _context29.a(2);
                            case 1:
                              if (db.objectStoreNames.contains(OLD_OBJECT_STORE_NAME)) {
                                _context29.n = 2;
                                break;
                              }
                              return _context29.a(2);
                            case 2:
                              objectStore = upgradeTransaction.objectStore(OLD_OBJECT_STORE_NAME);
                              _context29.n = 3;
                              return objectStore.index('fcmSenderId').get(senderId);
                            case 3:
                              value = _context29.v;
                              _context29.n = 4;
                              return objectStore.clear();
                            case 4:
                              if (value) {
                                _context29.n = 5;
                                break;
                              }
                              return _context29.a(2);
                            case 5:
                              if (!(oldVersion === 2)) {
                                _context29.n = 7;
                                break;
                              }
                              oldDetails = value;
                              if (!(!oldDetails.auth || !oldDetails.p256dh || !oldDetails.endpoint)) {
                                _context29.n = 6;
                                break;
                              }
                              return _context29.a(2);
                            case 6:
                              tokenDetails = {
                                token: oldDetails.fcmToken,
                                createTime: (_oldDetails$createTim = oldDetails.createTime) !== null && _oldDetails$createTim !== void 0 ? _oldDetails$createTim : Date.now(),
                                subscriptionOptions: {
                                  auth: oldDetails.auth,
                                  p256dh: oldDetails.p256dh,
                                  endpoint: oldDetails.endpoint,
                                  swScope: oldDetails.swScope,
                                  vapidKey: typeof oldDetails.vapidKey === 'string' ? oldDetails.vapidKey : arrayToBase64(oldDetails.vapidKey)
                                }
                              };
                              _context29.n = 8;
                              break;
                            case 7:
                              if (oldVersion === 3) {
                                _oldDetails = value;
                                tokenDetails = {
                                  token: _oldDetails.fcmToken,
                                  createTime: _oldDetails.createTime,
                                  subscriptionOptions: {
                                    auth: arrayToBase64(_oldDetails.auth),
                                    p256dh: arrayToBase64(_oldDetails.p256dh),
                                    endpoint: _oldDetails.endpoint,
                                    swScope: _oldDetails.swScope,
                                    vapidKey: arrayToBase64(_oldDetails.vapidKey)
                                  }
                                };
                              } else if (oldVersion === 4) {
                                _oldDetails2 = value;
                                tokenDetails = {
                                  token: _oldDetails2.fcmToken,
                                  createTime: _oldDetails2.createTime,
                                  subscriptionOptions: {
                                    auth: arrayToBase64(_oldDetails2.auth),
                                    p256dh: arrayToBase64(_oldDetails2.p256dh),
                                    endpoint: _oldDetails2.endpoint,
                                    swScope: _oldDetails2.swScope,
                                    vapidKey: arrayToBase64(_oldDetails2.vapidKey)
                                  }
                                };
                              }
                            case 8:
                              return _context29.a(2);
                          }
                        }, _callee29);
                      }));
                      function upgrade(_x81, _x82, _x83, _x84) {
                        return _upgrade.apply(this, arguments);
                      }
                      return upgrade;
                    }()
                  });
                case 3:
                  db = _context30.v;
                  db.close();
                  // Delete all old databases.
                  _context30.n = 4;
                  return deleteDB(OLD_DB_NAME);
                case 4:
                  _context30.n = 5;
                  return deleteDB('fcm_vapid_details_db');
                case 5:
                  _context30.n = 6;
                  return deleteDB('undefined');
                case 6:
                  return _context30.a(2, checkTokenDetails(tokenDetails) ? tokenDetails : null);
              }
            }, _callee30);
          }));
          return _migrateOldDatabase.apply(this, arguments);
        }
        function checkTokenDetails(tokenDetails) {
          if (!tokenDetails || !tokenDetails.subscriptionOptions) {
            return false;
          }
          var subscriptionOptions = tokenDetails.subscriptionOptions;
          return typeof tokenDetails.createTime === 'number' && tokenDetails.createTime > 0 && typeof tokenDetails.token === 'string' && tokenDetails.token.length > 0 && typeof subscriptionOptions.auth === 'string' && subscriptionOptions.auth.length > 0 && typeof subscriptionOptions.p256dh === 'string' && subscriptionOptions.p256dh.length > 0 && typeof subscriptionOptions.endpoint === 'string' && subscriptionOptions.endpoint.length > 0 && typeof subscriptionOptions.swScope === 'string' && subscriptionOptions.swScope.length > 0 && typeof subscriptionOptions.vapidKey === 'string' && subscriptionOptions.vapidKey.length > 0;
        }

        /**
         * @license
         * Copyright 2017 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var ERROR_MAP = {
          ["missing-app-config-values" /* ErrorCode.MISSING_APP_CONFIG_VALUES */]: 'Missing App configuration value: "{$valueName}"',
          ["only-available-in-window" /* ErrorCode.AVAILABLE_IN_WINDOW */]: 'This method is available in a Window context.',
          ["only-available-in-sw" /* ErrorCode.AVAILABLE_IN_SW */]: 'This method is available in a service worker context.',
          ["permission-default" /* ErrorCode.PERMISSION_DEFAULT */]: 'The notification permission was not granted and dismissed instead.',
          ["permission-blocked" /* ErrorCode.PERMISSION_BLOCKED */]: 'The notification permission was not granted and blocked instead.',
          ["unsupported-browser" /* ErrorCode.UNSUPPORTED_BROWSER */]: "This browser doesn't support the API's required to use the Firebase SDK.",
          ["indexed-db-unsupported" /* ErrorCode.INDEXED_DB_UNSUPPORTED */]: "This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)",
          ["failed-service-worker-registration" /* ErrorCode.FAILED_DEFAULT_REGISTRATION */]: 'We are unable to register the default service worker. {$browserErrorMessage}',
          ["token-subscribe-failed" /* ErrorCode.TOKEN_SUBSCRIBE_FAILED */]: 'A problem occurred while subscribing the user to FCM: {$errorInfo}',
          ["token-subscribe-no-token" /* ErrorCode.TOKEN_SUBSCRIBE_NO_TOKEN */]: 'FCM returned no token when subscribing the user to push.',
          ["fid-registration-failed" /* ErrorCode.FID_REGISTRATION_FAILED */]: 'A problem occurred while creating an FCM registration via FID: {$errorInfo}',
          ["fid-unregister-failed" /* ErrorCode.FID_UNREGISTER_FAILED */]: 'A problem occurred while unregistering the FCM registration via FID: {$errorInfo}',
          ["fid-registration-idb-schema-unavailable" /* ErrorCode.FID_REGISTRATION_IDB_SCHEMA_UNAVAILABLE */]: 'Unable to read or persist FID registration metadata because the messaging ' + 'IndexedDB schema is unavailable (for example, the database could not be ' + 'upgraded to the latest version).',
          ["token-unsubscribe-failed" /* ErrorCode.TOKEN_UNSUBSCRIBE_FAILED */]: 'A problem occurred while unsubscribing the ' + 'user from FCM: {$errorInfo}',
          ["token-update-failed" /* ErrorCode.TOKEN_UPDATE_FAILED */]: 'A problem occurred while updating the user from FCM: {$errorInfo}',
          ["token-update-no-token" /* ErrorCode.TOKEN_UPDATE_NO_TOKEN */]: 'FCM returned no token when updating the user to push.',
          ["use-sw-after-get-token" /* ErrorCode.USE_SW_AFTER_GET_TOKEN */]: 'The useServiceWorker() method may only be called once and must be ' + 'called before calling getToken() to ensure your service worker is used.',
          ["invalid-sw-registration" /* ErrorCode.INVALID_SW_REGISTRATION */]: 'The input to useServiceWorker() must be a ServiceWorkerRegistration.',
          ["invalid-bg-handler" /* ErrorCode.INVALID_BG_HANDLER */]: 'The input to setBackgroundMessageHandler() must be a function.',
          ["invalid-vapid-key" /* ErrorCode.INVALID_VAPID_KEY */]: 'The public VAPID key must be a string.',
          ["use-vapid-key-after-get-token" /* ErrorCode.USE_VAPID_KEY_AFTER_GET_TOKEN */]: 'The usePublicVapidKey() method may only be called once and must be ' + 'called before calling getToken() to ensure your VAPID key is used.',
          ["invalid-on-registered-handler" /* ErrorCode.INVALID_ON_REGISTERED_HANDLER */]: 'No onRegistered callback handler was provided or registered. Implement onRegistered() before register().'
        };
        var ERROR_FACTORY = new ErrorFactory('messaging', 'Messaging', ERROR_MAP);

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var DATABASE_NAME = 'firebase-messaging-database';
        var DATABASE_VERSION = 2;
        var TOKEN_OBJECT_STORE_NAME = 'firebase-messaging-store';
        var FID_REGISTRATION_OBJECT_STORE_NAME = 'firebase-messaging-fid-registration-store';
        var defaultIdb = {
          openDB,
          deleteDB
        };
        var idbImpl = defaultIdb;
        // Open v2, but fall back to v1 if upgrade/open fails. Cache as `unknown` and guard store access.
        var dbPromise = null;
        function migrateMessagingDb(upgradeDb, oldVersion, targetSchemaVersion) {
          // Intentional fall-through for v2: run all intermediate migrations.
          // eslint-disable-next-line default-case
          switch (oldVersion) {
            case 0:
              upgradeDb.createObjectStore(TOKEN_OBJECT_STORE_NAME);
              if (targetSchemaVersion === 1) {
                break;
              }
            // fall through
            case 1:
              if (targetSchemaVersion === 2) {
                upgradeDb.createObjectStore(FID_REGISTRATION_OBJECT_STORE_NAME);
              }
          }
        }
        function createOpenDbOptions(targetSchemaVersion) {
          return {
            upgrade: (upgradeDb, oldVersion) => {
              migrateMessagingDb(upgradeDb, oldVersion, targetSchemaVersion);
            },
            blocked: () => {
              /* no-op */
            },
            blocking: (_currentVersion, _blockedVersion, event) => {
              var _event$target;
              dbPromise = null;
              (_event$target = event.target) === null || _event$target === void 0 || _event$target.close();
            },
            terminated: () => {
              dbPromise = null;
            }
          };
        }
        function getDbPromise() {
          if (!dbPromise) {
            var openLatest = idbImpl.openDB(DATABASE_NAME, DATABASE_VERSION, createOpenDbOptions(2));
            // Assign synchronously to avoid concurrent openDB() calls.
            dbPromise = openLatest.catch(() => idbImpl.openDB(DATABASE_NAME, DATABASE_VERSION - 1, createOpenDbOptions(1)));
          }
          return dbPromise;
        }
        function hasObjectStore(db, storeName) {
          return db.objectStoreNames.contains(storeName);
        }
        function assertFidRegistrationObjectStore(db) {
          if (!hasObjectStore(db, FID_REGISTRATION_OBJECT_STORE_NAME)) {
            throw ERROR_FACTORY.create("fid-registration-idb-schema-unavailable" /* ErrorCode.FID_REGISTRATION_IDB_SCHEMA_UNAVAILABLE */);
          }
        }
        function dbGet(_x24) {
          return _dbGet.apply(this, arguments);
        }
        function _dbGet() {
          _dbGet = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31(firebaseDependencies) {
            var key, db, tokenDetails, oldTokenDetails;
            return _regenerator().w(function (_context31) {
              while (1) switch (_context31.n) {
                case 0:
                  key = getKey(firebaseDependencies);
                  _context31.n = 1;
                  return getDbPromise();
                case 1:
                  db = _context31.v;
                  _context31.n = 2;
                  return db.transaction(TOKEN_OBJECT_STORE_NAME).objectStore(TOKEN_OBJECT_STORE_NAME).get(key);
                case 2:
                  tokenDetails = _context31.v;
                  if (!tokenDetails) {
                    _context31.n = 3;
                    break;
                  }
                  return _context31.a(2, tokenDetails);
                case 3:
                  _context31.n = 4;
                  return migrateOldDatabase(firebaseDependencies.appConfig.senderId);
                case 4:
                  oldTokenDetails = _context31.v;
                  if (!oldTokenDetails) {
                    _context31.n = 6;
                    break;
                  }
                  _context31.n = 5;
                  return dbSet(firebaseDependencies, oldTokenDetails);
                case 5:
                  return _context31.a(2, oldTokenDetails);
                case 6:
                  return _context31.a(2);
              }
            }, _callee31);
          }));
          return _dbGet.apply(this, arguments);
        }
        function dbSet(_x25, _x26) {
          return _dbSet.apply(this, arguments);
        }
        function _dbSet() {
          _dbSet = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(firebaseDependencies, tokenDetails) {
            var key, db, stores, hasFidStore, tx;
            return _regenerator().w(function (_context32) {
              while (1) switch (_context32.n) {
                case 0:
                  key = getKey(firebaseDependencies);
                  _context32.n = 1;
                  return getDbPromise();
                case 1:
                  db = _context32.v;
                  stores = [TOKEN_OBJECT_STORE_NAME];
                  hasFidStore = hasObjectStore(db, FID_REGISTRATION_OBJECT_STORE_NAME);
                  if (hasFidStore) {
                    stores.push(FID_REGISTRATION_OBJECT_STORE_NAME);
                  }
                  tx = db.transaction(stores, 'readwrite');
                  _context32.n = 2;
                  return tx.objectStore(TOKEN_OBJECT_STORE_NAME).put(tokenDetails, key);
                case 2:
                  if (!hasFidStore) {
                    _context32.n = 3;
                    break;
                  }
                  _context32.n = 3;
                  return tx.objectStore(FID_REGISTRATION_OBJECT_STORE_NAME).delete(key);
                case 3:
                  _context32.n = 4;
                  return tx.done;
                case 4:
                  return _context32.a(2, tokenDetails);
              }
            }, _callee32);
          }));
          return _dbSet.apply(this, arguments);
        }
        function dbRemove(_x27) {
          return _dbRemove.apply(this, arguments);
        }
        function _dbRemove() {
          _dbRemove = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(firebaseDependencies) {
            var key, db, tx;
            return _regenerator().w(function (_context33) {
              while (1) switch (_context33.n) {
                case 0:
                  key = getKey(firebaseDependencies);
                  _context33.n = 1;
                  return getDbPromise();
                case 1:
                  db = _context33.v;
                  tx = db.transaction(TOKEN_OBJECT_STORE_NAME, 'readwrite');
                  _context33.n = 2;
                  return tx.objectStore(TOKEN_OBJECT_STORE_NAME).delete(key);
                case 2:
                  _context33.n = 3;
                  return tx.done;
                case 3:
                  return _context33.a(2);
              }
            }, _callee33);
          }));
          return _dbRemove.apply(this, arguments);
        }
        function dbGetFidRegistration(_x28) {
          return _dbGetFidRegistration.apply(this, arguments);
        }
        function _dbGetFidRegistration() {
          _dbGetFidRegistration = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(firebaseDependencies) {
            var key, db;
            return _regenerator().w(function (_context34) {
              while (1) switch (_context34.n) {
                case 0:
                  key = getKey(firebaseDependencies);
                  _context34.n = 1;
                  return getDbPromise();
                case 1:
                  db = _context34.v;
                  assertFidRegistrationObjectStore(db);
                  _context34.n = 2;
                  return db.transaction(FID_REGISTRATION_OBJECT_STORE_NAME).objectStore(FID_REGISTRATION_OBJECT_STORE_NAME).get(key);
                case 2:
                  return _context34.a(2, _context34.v);
              }
            }, _callee34);
          }));
          return _dbGetFidRegistration.apply(this, arguments);
        }
        function dbSetFidRegistration(_x29, _x30) {
          return _dbSetFidRegistration.apply(this, arguments);
        }
        function _dbSetFidRegistration() {
          _dbSetFidRegistration = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(firebaseDependencies, details) {
            var key, db, tx;
            return _regenerator().w(function (_context35) {
              while (1) switch (_context35.n) {
                case 0:
                  key = getKey(firebaseDependencies);
                  _context35.n = 1;
                  return getDbPromise();
                case 1:
                  db = _context35.v;
                  assertFidRegistrationObjectStore(db);
                  tx = db.transaction([TOKEN_OBJECT_STORE_NAME, FID_REGISTRATION_OBJECT_STORE_NAME], 'readwrite');
                  _context35.n = 2;
                  return tx.objectStore(FID_REGISTRATION_OBJECT_STORE_NAME).put(details, key);
                case 2:
                  _context35.n = 3;
                  return tx.objectStore(TOKEN_OBJECT_STORE_NAME).delete(key);
                case 3:
                  _context35.n = 4;
                  return tx.done;
                case 4:
                  return _context35.a(2, details);
              }
            }, _callee35);
          }));
          return _dbSetFidRegistration.apply(this, arguments);
        }
        function dbRemoveFidRegistration(_x31) {
          return _dbRemoveFidRegistration.apply(this, arguments);
        }
        function _dbRemoveFidRegistration() {
          _dbRemoveFidRegistration = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36(firebaseDependencies) {
            var key, db, tx;
            return _regenerator().w(function (_context36) {
              while (1) switch (_context36.n) {
                case 0:
                  key = getKey(firebaseDependencies);
                  _context36.n = 1;
                  return getDbPromise();
                case 1:
                  db = _context36.v;
                  assertFidRegistrationObjectStore(db);
                  tx = db.transaction(FID_REGISTRATION_OBJECT_STORE_NAME, 'readwrite');
                  _context36.n = 2;
                  return tx.objectStore(FID_REGISTRATION_OBJECT_STORE_NAME).delete(key);
                case 2:
                  _context36.n = 3;
                  return tx.done;
                case 3:
                  return _context36.a(2);
              }
            }, _callee36);
          }));
          return _dbRemoveFidRegistration.apply(this, arguments);
        }
        function getKey({
          appConfig
        }) {
          return appConfig.appId;
        }
        var name = "@firebase/messaging";
        var version = "0.13.3";

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /** Max attempts (initial fetch + retries) when CreateRegistration `fetch()` throws. */
        var FID_REGISTRATION_FETCH_MAX_ATTEMPTS = 3;
        /** Base delay in ms; backoff is `BASE * 2^attempt` after each failed attempt. */
        var FID_REGISTRATION_FETCH_BASE_BACKOFF_MS = 1000;
        function requestGetToken(_x32, _x33) {
          return _requestGetToken.apply(this, arguments);
        }
        function _requestGetToken() {
          _requestGetToken = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37(firebaseDependencies, subscriptionOptions) {
            var headers, body, subscribeOptions, responseData, response, message, _t5;
            return _regenerator().w(function (_context37) {
              while (1) switch (_context37.p = _context37.n) {
                case 0:
                  _context37.n = 1;
                  return getHeaders(firebaseDependencies);
                case 1:
                  headers = _context37.v;
                  body = getBody(subscriptionOptions, firebaseDependencies.appConfig.appName, /* includeSdkVersion= */false);
                  subscribeOptions = {
                    method: 'POST',
                    headers,
                    body: JSON.stringify(body)
                  };
                  _context37.p = 2;
                  _context37.n = 3;
                  return fetch(getEndpoint(firebaseDependencies.appConfig), subscribeOptions);
                case 3:
                  response = _context37.v;
                  _context37.n = 4;
                  return response.json();
                case 4:
                  responseData = _context37.v;
                  _context37.n = 6;
                  break;
                case 5:
                  _context37.p = 5;
                  _t5 = _context37.v;
                  throw ERROR_FACTORY.create("token-subscribe-failed" /* ErrorCode.TOKEN_SUBSCRIBE_FAILED */, {
                    errorInfo: _t5 === null || _t5 === void 0 ? void 0 : _t5.toString()
                  });
                case 6:
                  if (!responseData.error) {
                    _context37.n = 7;
                    break;
                  }
                  message = responseData.error.message;
                  throw ERROR_FACTORY.create("token-subscribe-failed" /* ErrorCode.TOKEN_SUBSCRIBE_FAILED */, {
                    errorInfo: message
                  });
                case 7:
                  if (responseData.token) {
                    _context37.n = 8;
                    break;
                  }
                  throw ERROR_FACTORY.create("token-subscribe-no-token" /* ErrorCode.TOKEN_SUBSCRIBE_NO_TOKEN */);
                case 8:
                  return _context37.a(2, responseData.token);
              }
            }, _callee37, null, [[2, 5]]);
          }));
          return _requestGetToken.apply(this, arguments);
        }
        function requestCreateRegistration(_x34, _x35) {
          return _requestCreateRegistration.apply(this, arguments);
        }
        function _requestCreateRegistration() {
          _requestCreateRegistration = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38(firebaseDependencies, subscriptionOptions) {
            var _responseData$error$m, _responseData$error;
            var headers, body, subscribeOptions, response, responseFid, responseData, message, _t6, _t7;
            return _regenerator().w(function (_context38) {
              while (1) switch (_context38.p = _context38.n) {
                case 0:
                  _context38.n = 1;
                  return getHeaders(firebaseDependencies);
                case 1:
                  headers = _context38.v;
                  body = getBody(subscriptionOptions, firebaseDependencies.appConfig.appName, /* includeSdkVersion= */true);
                  subscribeOptions = {
                    method: 'POST',
                    headers,
                    body: JSON.stringify(body)
                  };
                  _context38.p = 2;
                  _context38.n = 3;
                  return fetchWithExponentialRetry(() => fetch(getEndpoint(firebaseDependencies.appConfig), subscribeOptions), FID_REGISTRATION_FETCH_MAX_ATTEMPTS, FID_REGISTRATION_FETCH_BASE_BACKOFF_MS);
                case 3:
                  response = _context38.v;
                  _context38.n = 5;
                  break;
                case 4:
                  _context38.p = 4;
                  _t6 = _context38.v;
                  throw ERROR_FACTORY.create("fid-registration-failed" /* ErrorCode.FID_REGISTRATION_FAILED */, {
                    errorInfo: _t6 === null || _t6 === void 0 ? void 0 : _t6.toString()
                  });
                case 5:
                  if (!response.ok) {
                    _context38.n = 7;
                    break;
                  }
                  _context38.n = 6;
                  return parseCreateRegistrationSuccessFid(response);
                case 6:
                  responseFid = _context38.v;
                  return _context38.a(2, {
                    responseFid
                  });
                case 7:
                  _context38.p = 7;
                  _context38.n = 8;
                  return response.json();
                case 8:
                  responseData = _context38.v;
                  _context38.n = 10;
                  break;
                case 9:
                  _context38.p = 9;
                  _t7 = _context38.v;
                  throw ERROR_FACTORY.create("fid-registration-failed" /* ErrorCode.FID_REGISTRATION_FAILED */, {
                    errorInfo: response.statusText
                  });
                case 10:
                  message = (_responseData$error$m = (_responseData$error = responseData.error) === null || _responseData$error === void 0 ? void 0 : _responseData$error.message) !== null && _responseData$error$m !== void 0 ? _responseData$error$m : response.statusText;
                  throw ERROR_FACTORY.create("fid-registration-failed" /* ErrorCode.FID_REGISTRATION_FAILED */, {
                    errorInfo: message
                  });
                case 11:
                  return _context38.a(2);
              }
            }, _callee38, null, [[7, 9], [2, 4]]);
          }));
          return _requestCreateRegistration.apply(this, arguments);
        }
        /**
         * Deletes an FCM Web registration via DeleteRegistration using the Firebase Installation ID (FID).
         */
        function requestDeleteRegistration(_x36, _x37) {
          return _requestDeleteRegistration.apply(this, arguments);
        }
        function _requestDeleteRegistration() {
          _requestDeleteRegistration = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39(firebaseDependencies, fid) {
            var headers, options, response, _responseData$error$m2, _responseData$error2, responseData, message, _t8, _t9;
            return _regenerator().w(function (_context39) {
              while (1) switch (_context39.p = _context39.n) {
                case 0:
                  _context39.n = 1;
                  return getHeaders(firebaseDependencies);
                case 1:
                  headers = _context39.v;
                  options = {
                    method: 'DELETE',
                    headers
                  };
                  _context39.p = 2;
                  _context39.n = 3;
                  return fetch(`${getEndpoint(firebaseDependencies.appConfig)}/${fid}`, options);
                case 3:
                  response = _context39.v;
                  _context39.n = 5;
                  break;
                case 4:
                  _context39.p = 4;
                  _t8 = _context39.v;
                  throw ERROR_FACTORY.create("fid-unregister-failed" /* ErrorCode.FID_UNREGISTER_FAILED */, {
                    errorInfo: _t8 === null || _t8 === void 0 ? void 0 : _t8.toString()
                  });
                case 5:
                  if (!response.ok) {
                    _context39.n = 6;
                    break;
                  }
                  return _context39.a(2);
                case 6:
                  _context39.p = 6;
                  _context39.n = 7;
                  return response.json();
                case 7:
                  responseData = _context39.v;
                  message = (_responseData$error$m2 = (_responseData$error2 = responseData.error) === null || _responseData$error2 === void 0 ? void 0 : _responseData$error2.message) !== null && _responseData$error$m2 !== void 0 ? _responseData$error$m2 : response.statusText;
                  throw message;
                case 8:
                  _context39.p = 8;
                  _t9 = _context39.v;
                  throw ERROR_FACTORY.create("fid-unregister-failed" /* ErrorCode.FID_UNREGISTER_FAILED */, {
                    errorInfo: typeof _t9 === 'string' && _t9 || response.statusText || (_t9 === null || _t9 === void 0 ? void 0 : _t9.toString())
                  });
                case 9:
                  return _context39.a(2);
              }
            }, _callee39, null, [[6, 8], [2, 4]]);
          }));
          return _requestDeleteRegistration.apply(this, arguments);
        }
        /**
         * Parses a successful CreateRegistration body. The backend must return JSON with a non-empty
         * string `name`: a resource name `projects/{projectId}/registrations/{fid}`
         */
        function parseCreateRegistrationSuccessFid(_x38) {
          return _parseCreateRegistrationSuccessFid.apply(this, arguments);
        }
        function _parseCreateRegistrationSuccessFid() {
          _parseCreateRegistrationSuccessFid = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40(response) {
            var text, data, name, _t0;
            return _regenerator().w(function (_context40) {
              while (1) switch (_context40.p = _context40.n) {
                case 0:
                  _context40.n = 1;
                  return response.text();
                case 1:
                  text = _context40.v;
                  if (text.trim()) {
                    _context40.n = 2;
                    break;
                  }
                  throw ERROR_FACTORY.create("fid-registration-failed" /* ErrorCode.FID_REGISTRATION_FAILED */, {
                    errorInfo: 'CreateRegistration succeeded but response body is empty'
                  });
                case 2:
                  _context40.p = 2;
                  data = JSON.parse(text);
                  _context40.n = 4;
                  break;
                case 3:
                  _context40.p = 3;
                  _t0 = _context40.v;
                  throw ERROR_FACTORY.create("fid-registration-failed" /* ErrorCode.FID_REGISTRATION_FAILED */, {
                    errorInfo: 'CreateRegistration succeeded but response body is not valid JSON'
                  });
                case 4:
                  name = data.name;
                  if (!(typeof name !== 'string' || name.length === 0)) {
                    _context40.n = 5;
                    break;
                  }
                  throw ERROR_FACTORY.create("fid-registration-failed" /* ErrorCode.FID_REGISTRATION_FAILED */, {
                    errorInfo: 'CreateRegistration succeeded but response did not include a non-empty name'
                  });
                case 5:
                  return _context40.a(2, parseFidFromRegistrationResourceName(name));
              }
            }, _callee40, null, [[2, 3]]);
          }));
          return _parseCreateRegistrationSuccessFid.apply(this, arguments);
        }
        var REGISTRATIONS_NAME_SEGMENT = '/registrations/';
        /** Extracts the Firebase Installation ID from CreateRegistration `name` (resource path). */
        function parseFidFromRegistrationResourceName(name) {
          var segmentIndex = name.indexOf(REGISTRATIONS_NAME_SEGMENT);
          if (segmentIndex !== -1) {
            var fid = name.slice(segmentIndex + REGISTRATIONS_NAME_SEGMENT.length);
            if (fid.length > 0) {
              return fid;
            }
          }
          throw ERROR_FACTORY.create("fid-registration-failed" /* ErrorCode.FID_REGISTRATION_FAILED */, {
            errorInfo: 'CreateRegistration succeeded but response name is not a valid registration resource name'
          });
        }
        function requestUpdateToken(_x39, _x40) {
          return _requestUpdateToken.apply(this, arguments);
        }
        function _requestUpdateToken() {
          _requestUpdateToken = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee41(firebaseDependencies, tokenDetails) {
            var headers, body, updateOptions, responseData, response, message, _t1;
            return _regenerator().w(function (_context41) {
              while (1) switch (_context41.p = _context41.n) {
                case 0:
                  _context41.n = 1;
                  return getHeaders(firebaseDependencies);
                case 1:
                  headers = _context41.v;
                  body = getBody(tokenDetails.subscriptionOptions, firebaseDependencies.appConfig.appName, /* includeSdkVersion= */false);
                  updateOptions = {
                    method: 'PATCH',
                    headers,
                    body: JSON.stringify(body)
                  };
                  _context41.p = 2;
                  _context41.n = 3;
                  return fetch(`${getEndpoint(firebaseDependencies.appConfig)}/${tokenDetails.token}`, updateOptions);
                case 3:
                  response = _context41.v;
                  _context41.n = 4;
                  return response.json();
                case 4:
                  responseData = _context41.v;
                  _context41.n = 6;
                  break;
                case 5:
                  _context41.p = 5;
                  _t1 = _context41.v;
                  throw ERROR_FACTORY.create("token-update-failed" /* ErrorCode.TOKEN_UPDATE_FAILED */, {
                    errorInfo: _t1 === null || _t1 === void 0 ? void 0 : _t1.toString()
                  });
                case 6:
                  if (!responseData.error) {
                    _context41.n = 7;
                    break;
                  }
                  message = responseData.error.message;
                  throw ERROR_FACTORY.create("token-update-failed" /* ErrorCode.TOKEN_UPDATE_FAILED */, {
                    errorInfo: message
                  });
                case 7:
                  if (responseData.token) {
                    _context41.n = 8;
                    break;
                  }
                  throw ERROR_FACTORY.create("token-update-no-token" /* ErrorCode.TOKEN_UPDATE_NO_TOKEN */);
                case 8:
                  return _context41.a(2, responseData.token);
              }
            }, _callee41, null, [[2, 5]]);
          }));
          return _requestUpdateToken.apply(this, arguments);
        }
        function requestDeleteToken(_x41, _x42) {
          return _requestDeleteToken.apply(this, arguments);
        }
        function _requestDeleteToken() {
          _requestDeleteToken = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee42(firebaseDependencies, token) {
            var headers, unsubscribeOptions, response, responseData, message, _t10;
            return _regenerator().w(function (_context42) {
              while (1) switch (_context42.p = _context42.n) {
                case 0:
                  _context42.n = 1;
                  return getHeaders(firebaseDependencies);
                case 1:
                  headers = _context42.v;
                  unsubscribeOptions = {
                    method: 'DELETE',
                    headers
                  };
                  _context42.p = 2;
                  _context42.n = 3;
                  return fetch(`${getEndpoint(firebaseDependencies.appConfig)}/${token}`, unsubscribeOptions);
                case 3:
                  response = _context42.v;
                  _context42.n = 4;
                  return response.json();
                case 4:
                  responseData = _context42.v;
                  if (!responseData.error) {
                    _context42.n = 5;
                    break;
                  }
                  message = responseData.error.message;
                  throw ERROR_FACTORY.create("token-unsubscribe-failed" /* ErrorCode.TOKEN_UNSUBSCRIBE_FAILED */, {
                    errorInfo: message
                  });
                case 5:
                  _context42.n = 7;
                  break;
                case 6:
                  _context42.p = 6;
                  _t10 = _context42.v;
                  throw ERROR_FACTORY.create("token-unsubscribe-failed" /* ErrorCode.TOKEN_UNSUBSCRIBE_FAILED */, {
                    errorInfo: _t10 === null || _t10 === void 0 ? void 0 : _t10.toString()
                  });
                case 7:
                  return _context42.a(2);
              }
            }, _callee42, null, [[2, 6]]);
          }));
          return _requestDeleteToken.apply(this, arguments);
        }
        /**
         * Re-runs `operation` when it throws, with exponential backoff between attempts.
         * Rethrows the last error if all attempts fail.
         */
        function fetchWithExponentialRetry(_x43, _x44, _x45) {
          return _fetchWithExponentialRetry.apply(this, arguments);
        }
        function _fetchWithExponentialRetry() {
          _fetchWithExponentialRetry = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee43(operation, maxAttempts, baseBackoffMs) {
            var lastError, _loop, _ret, attempt;
            return _regenerator().w(function (_context44) {
              while (1) switch (_context44.n) {
                case 0:
                  _loop = /*#__PURE__*/_regenerator().m(function _loop() {
                    var delayMs, _t11, _t12;
                    return _regenerator().w(function (_context43) {
                      while (1) switch (_context43.p = _context43.n) {
                        case 0:
                          _context43.p = 0;
                          _context43.n = 1;
                          return operation();
                        case 1:
                          _t11 = _context43.v;
                          return _context43.a(2, {
                            v: _t11
                          });
                        case 2:
                          _context43.p = 2;
                          _t12 = _context43.v;
                          lastError = _t12;
                          if (!(attempt < maxAttempts - 1)) {
                            _context43.n = 3;
                            break;
                          }
                          delayMs = baseBackoffMs * Math.pow(2, attempt);
                          _context43.n = 3;
                          return new Promise(resolve => setTimeout(resolve, delayMs));
                        case 3:
                          return _context43.a(2);
                      }
                    }, _loop, null, [[0, 2]]);
                  });
                  attempt = 0;
                case 1:
                  if (!(attempt < maxAttempts)) {
                    _context44.n = 4;
                    break;
                  }
                  return _context44.d(_regeneratorValues(_loop()), 2);
                case 2:
                  _ret = _context44.v;
                  if (!_ret) {
                    _context44.n = 3;
                    break;
                  }
                  return _context44.a(2, _ret.v);
                case 3:
                  attempt++;
                  _context44.n = 1;
                  break;
                case 4:
                  throw lastError;
                case 5:
                  return _context44.a(2);
              }
            }, _callee43);
          }));
          return _fetchWithExponentialRetry.apply(this, arguments);
        }
        function getEndpoint({
          projectId
        }) {
          return `${ENDPOINT}/projects/${projectId}/registrations`;
        }
        function getHeaders(_x46) {
          return _getHeaders.apply(this, arguments);
        }
        function _getHeaders() {
          _getHeaders = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee44({
            appConfig,
            installations
          }) {
            var authToken;
            return _regenerator().w(function (_context45) {
              while (1) switch (_context45.n) {
                case 0:
                  _context45.n = 1;
                  return installations.getToken();
                case 1:
                  authToken = _context45.v;
                  return _context45.a(2, new Headers({
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'x-goog-api-key': appConfig.apiKey,
                    'x-goog-firebase-installations-auth': `FIS ${authToken}`
                  }));
              }
            }, _callee44);
          }));
          return _getHeaders.apply(this, arguments);
        }
        /**
         * Hostname for the registering web client (e.g. `www.example.com`), or the app name
         * (`appNameFallback`) when the scope cannot be resolved (e.g. some test environments).
         */
        function getRegistrationOrigin(swScope, appNameFallback) {
          var _self$location2;
          try {
            if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(swScope)) {
              return new URL(swScope).host;
            }
          } catch (_unused2) {
            // Fall through to relative-scope handling.
          }
          try {
            var _self$location;
            if (typeof self !== 'undefined' && (_self$location = self.location) !== null && _self$location !== void 0 && _self$location.href) {
              return new URL(swScope, self.location.origin).host;
            }
          } catch (_unused3) {
            // Fall through.
          }
          if (typeof self !== 'undefined' && (_self$location2 = self.location) !== null && _self$location2 !== void 0 && _self$location2.host) {
            return self.location.host;
          }
          return appNameFallback;
        }
        function getBody({
          p256dh,
          auth,
          endpoint,
          vapidKey,
          swScope
        }, appNameFallback, includeSdkVersion) {
          var body = {
            web: {
              origin: getRegistrationOrigin(swScope, appNameFallback),
              endpoint,
              auth,
              p256dh
            }
          };
          if (includeSdkVersion) {
            // eslint-disable-next-line camelcase
            body.fcm_sdk_version = version;
          }
          if (vapidKey !== DEFAULT_VAPID_KEY) {
            body.web.applicationPubKey = vapidKey;
          }
          return body;
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        // UpdateRegistration will be called once every week.
        var TOKEN_EXPIRATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
        function getTokenInternal(_x47) {
          return _getTokenInternal.apply(this, arguments);
        }
        function _getTokenInternal() {
          _getTokenInternal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee45(messaging) {
            var pushSubscription, subscriptionOptions, tokenDetails, _t13;
            return _regenerator().w(function (_context46) {
              while (1) switch (_context46.p = _context46.n) {
                case 0:
                  _context46.n = 1;
                  return getPushSubscription$1(messaging.swRegistration, messaging.vapidKey);
                case 1:
                  pushSubscription = _context46.v;
                  subscriptionOptions = {
                    vapidKey: messaging.vapidKey,
                    swScope: messaging.swRegistration.scope,
                    endpoint: pushSubscription.endpoint,
                    auth: arrayToBase64(pushSubscription.getKey('auth')),
                    p256dh: arrayToBase64(pushSubscription.getKey('p256dh'))
                  };
                  _context46.n = 2;
                  return dbGet(messaging.firebaseDependencies);
                case 2:
                  tokenDetails = _context46.v;
                  if (tokenDetails) {
                    _context46.n = 3;
                    break;
                  }
                  return _context46.a(2, getNewToken(messaging.firebaseDependencies, subscriptionOptions));
                case 3:
                  if (isTokenValid(tokenDetails.subscriptionOptions, subscriptionOptions)) {
                    _context46.n = 8;
                    break;
                  }
                  _context46.p = 4;
                  _context46.n = 5;
                  return requestDeleteToken(messaging.firebaseDependencies, tokenDetails.token);
                case 5:
                  _context46.n = 7;
                  break;
                case 6:
                  _context46.p = 6;
                  _t13 = _context46.v;
                  // Suppress errors because of #2364
                  console.warn(_t13);
                case 7:
                  return _context46.a(2, getNewToken(messaging.firebaseDependencies, subscriptionOptions));
                case 8:
                  if (!(Date.now() >= tokenDetails.createTime + TOKEN_EXPIRATION_MS)) {
                    _context46.n = 9;
                    break;
                  }
                  return _context46.a(2, updateToken(messaging, {
                    token: tokenDetails.token,
                    createTime: Date.now(),
                    subscriptionOptions
                  }));
                case 9:
                  return _context46.a(2, tokenDetails.token);
                case 10:
                  return _context46.a(2);
              }
            }, _callee45, null, [[4, 6]]);
          }));
          return _getTokenInternal.apply(this, arguments);
        }
        /**
         * Legacy getToken() path: there is a token row in IndexedDB. Revoke it with FCM, drop the row, and
         * clear any leftover FID registration metadata (apps may mix APIs).
         */
        function revokeLegacyFcmTokenAndClearCaches(_x48, _x49) {
          return _revokeLegacyFcmTokenAndClearCaches.apply(this, arguments);
        }
        function _revokeLegacyFcmTokenAndClearCaches() {
          _revokeLegacyFcmTokenAndClearCaches = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee46(messaging, tokenDetails) {
            return _regenerator().w(function (_context47) {
              while (1) switch (_context47.n) {
                case 0:
                  _context47.n = 1;
                  return requestDeleteToken(messaging.firebaseDependencies, tokenDetails.token);
                case 1:
                  _context47.n = 2;
                  return dbRemove(messaging.firebaseDependencies);
                case 2:
                  _context47.n = 3;
                  return removeFidRegistrationBestEffort(messaging.firebaseDependencies);
                case 3:
                  return _context47.a(2);
              }
            }, _callee46);
          }));
          return _revokeLegacyFcmTokenAndClearCaches.apply(this, arguments);
        }
        /**
         * No legacy token row: the client may only have FID-based registration (register() flow). If so,
         * delete that registration on the server, always scrub local FID metadata, then surface
         * onUnregistered when we actually had an FID.
         */
        function revokeFidRegistrationIfStored(_x50) {
          return _revokeFidRegistrationIfStored.apply(this, arguments);
        }
        function _revokeFidRegistrationIfStored() {
          _revokeFidRegistrationIfStored = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee47(messaging) {
            var stored, fid;
            return _regenerator().w(function (_context48) {
              while (1) switch (_context48.n) {
                case 0:
                  _context48.n = 1;
                  return dbGetFidRegistration(messaging.firebaseDependencies).catch(() => undefined);
                case 1:
                  stored = _context48.v;
                  fid = stored === null || stored === void 0 ? void 0 : stored.fid;
                  if (!fid) {
                    _context48.n = 2;
                    break;
                  }
                  _context48.n = 2;
                  return requestDeleteRegistration(messaging.firebaseDependencies, fid);
                case 2:
                  _context48.n = 3;
                  return removeFidRegistrationBestEffort(messaging.firebaseDependencies);
                case 3:
                  if (fid) {
                    notifyOnUnregistered(messaging, fid);
                  }
                case 4:
                  return _context48.a(2);
              }
            }, _callee47);
          }));
          return _revokeFidRegistrationIfStored.apply(this, arguments);
        }
        /**
         * Revokes the app's FCM registration: legacy token (getToken/deleteToken) and/or FID-based
         * registration (register/unregister), clears local caches, notifies onUnregistered when a stored
         * FID existed, then unsubscribes the push subscription when present.
         */
        function revokeRegistrationInternal(_x51) {
          return _revokeRegistrationInternal.apply(this, arguments);
        }
        function _revokeRegistrationInternal() {
          _revokeRegistrationInternal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee48(messaging) {
            var tokenDetails, pushSubscription;
            return _regenerator().w(function (_context49) {
              while (1) switch (_context49.n) {
                case 0:
                  _context49.n = 1;
                  return dbGet(messaging.firebaseDependencies);
                case 1:
                  tokenDetails = _context49.v;
                  if (!tokenDetails) {
                    _context49.n = 3;
                    break;
                  }
                  _context49.n = 2;
                  return revokeLegacyFcmTokenAndClearCaches(messaging, tokenDetails);
                case 2:
                  _context49.n = 4;
                  break;
                case 3:
                  _context49.n = 4;
                  return revokeFidRegistrationIfStored(messaging);
                case 4:
                  _context49.n = 5;
                  return messaging.swRegistration.pushManager.getSubscription();
                case 5:
                  pushSubscription = _context49.v;
                  if (!pushSubscription) {
                    _context49.n = 6;
                    break;
                  }
                  return _context49.a(2, pushSubscription.unsubscribe());
                case 6:
                  return _context49.a(2, true);
              }
            }, _callee48);
          }));
          return _revokeRegistrationInternal.apply(this, arguments);
        }
        function updateToken(_x52, _x53) {
          return _updateToken.apply(this, arguments);
        }
        function _updateToken() {
          _updateToken = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee49(messaging, tokenDetails) {
            var updatedToken, updatedTokenDetails, _t14;
            return _regenerator().w(function (_context50) {
              while (1) switch (_context50.p = _context50.n) {
                case 0:
                  _context50.p = 0;
                  _context50.n = 1;
                  return requestUpdateToken(messaging.firebaseDependencies, tokenDetails);
                case 1:
                  updatedToken = _context50.v;
                  updatedTokenDetails = _objectSpread(_objectSpread({}, tokenDetails), {}, {
                    token: updatedToken,
                    createTime: Date.now()
                  });
                  _context50.n = 2;
                  return dbSet(messaging.firebaseDependencies, updatedTokenDetails);
                case 2:
                  return _context50.a(2, updatedToken);
                case 3:
                  _context50.p = 3;
                  _t14 = _context50.v;
                  throw _t14;
                case 4:
                  return _context50.a(2);
              }
            }, _callee49, null, [[0, 3]]);
          }));
          return _updateToken.apply(this, arguments);
        }
        function getNewToken(_x54, _x55) {
          return _getNewToken.apply(this, arguments);
        }
        function _getNewToken() {
          _getNewToken = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee50(firebaseDependencies, subscriptionOptions) {
            var token, tokenDetails;
            return _regenerator().w(function (_context51) {
              while (1) switch (_context51.n) {
                case 0:
                  _context51.n = 1;
                  return requestGetToken(firebaseDependencies, subscriptionOptions);
                case 1:
                  token = _context51.v;
                  tokenDetails = {
                    token,
                    createTime: Date.now(),
                    subscriptionOptions
                  };
                  _context51.n = 2;
                  return dbSet(firebaseDependencies, tokenDetails);
                case 2:
                  return _context51.a(2, tokenDetails.token);
              }
            }, _callee50);
          }));
          return _getNewToken.apply(this, arguments);
        }
        /**
         * Gets a PushSubscription for the current user.
         */
        function getPushSubscription$1(_x56, _x57) {
          return _getPushSubscription$.apply(this, arguments);
        }
        function _getPushSubscription$() {
          _getPushSubscription$ = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee51(swRegistration, vapidKey) {
            var subscription;
            return _regenerator().w(function (_context52) {
              while (1) switch (_context52.n) {
                case 0:
                  _context52.n = 1;
                  return swRegistration.pushManager.getSubscription();
                case 1:
                  subscription = _context52.v;
                  if (!subscription) {
                    _context52.n = 2;
                    break;
                  }
                  return _context52.a(2, subscription);
                case 2:
                  return _context52.a(2, swRegistration.pushManager.subscribe({
                    userVisibleOnly: true,
                    // Chrome <= 75 doesn't support base64-encoded VAPID key. For backward compatibility, VAPID key
                    // submitted to pushManager#subscribe must be of type Uint8Array.
                    applicationServerKey: base64ToArray(vapidKey)
                  }));
              }
            }, _callee51);
          }));
          return _getPushSubscription$.apply(this, arguments);
        }
        /**
         * Checks if the saved tokenDetails object matches the configuration provided.
         */
        function isTokenValid(dbOptions, currentOptions) {
          var isVapidKeyEqual = currentOptions.vapidKey === dbOptions.vapidKey;
          var isEndpointEqual = currentOptions.endpoint === dbOptions.endpoint;
          var isAuthEqual = currentOptions.auth === dbOptions.auth;
          var isP256dhEqual = currentOptions.p256dh === dbOptions.p256dh;
          return isVapidKeyEqual && isEndpointEqual && isAuthEqual && isP256dhEqual;
        }
        /** Clears FID registration metadata; apps may mix legacy getToken() with FID register/unregister. */
        function removeFidRegistrationBestEffort(_x58) {
          return _removeFidRegistrationBestEffort.apply(this, arguments);
        }
        function _removeFidRegistrationBestEffort() {
          _removeFidRegistrationBestEffort = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee52(firebaseDependencies) {
            var _t15;
            return _regenerator().w(function (_context53) {
              while (1) switch (_context53.p = _context53.n) {
                case 0:
                  _context53.p = 0;
                  _context53.n = 1;
                  return dbRemoveFidRegistration(firebaseDependencies);
                case 1:
                  _context53.n = 3;
                  break;
                case 2:
                  _context53.p = 2;
                  _t15 = _context53.v;
                case 3:
                  return _context53.a(2);
              }
            }, _callee52, null, [[0, 2]]);
          }));
          return _removeFidRegistrationBestEffort.apply(this, arguments);
        }
        function notifyOnRegistered(messaging, fid) {
          var handler = messaging.onRegisteredHandler;
          if (!handler) {
            return;
          }
          if (typeof handler === 'function') {
            handler(fid);
          } else {
            handler.next(fid);
          }
        }
        function notifyOnUnregistered(messaging, fid) {
          var handler = messaging.onUnregisteredHandler;
          if (!handler) {
            return;
          }
          if (typeof handler === 'function') {
            handler(fid);
          } else {
            handler.next(fid);
          }
        }

        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function registerDefaultSw(_x59) {
          return _registerDefaultSw.apply(this, arguments);
        }
        function _registerDefaultSw() {
          _registerDefaultSw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee53(messaging) {
            var _t16;
            return _regenerator().w(function (_context54) {
              while (1) switch (_context54.p = _context54.n) {
                case 0:
                  _context54.p = 0;
                  _context54.n = 1;
                  return navigator.serviceWorker.register(DEFAULT_SW_PATH, {
                    scope: DEFAULT_SW_SCOPE
                  });
                case 1:
                  messaging.swRegistration = _context54.v;
                  // The timing when browser updates sw when sw has an update is unreliable from experiment. It
                  // leads to version conflict when the SDK upgrades to a newer version in the main page, but sw
                  // is stuck with the old version. For example,
                  // https://github.com/firebase/firebase-js-sdk/issues/2590 The following line reliably updates
                  // sw if there was an update.
                  messaging.swRegistration.update().catch(() => {
                    /* it is non blocking and we don't care if it failed */
                  });
                  _context54.n = 2;
                  return waitForRegistrationActive(messaging.swRegistration);
                case 2:
                  _context54.n = 4;
                  break;
                case 3:
                  _context54.p = 3;
                  _t16 = _context54.v;
                  throw ERROR_FACTORY.create("failed-service-worker-registration" /* ErrorCode.FAILED_DEFAULT_REGISTRATION */, {
                    browserErrorMessage: _t16 === null || _t16 === void 0 ? void 0 : _t16.message
                  });
                case 4:
                  return _context54.a(2);
              }
            }, _callee53, null, [[0, 3]]);
          }));
          return _registerDefaultSw.apply(this, arguments);
        }
        /**
         * Waits for registration to become active. MDN documentation claims that
         * a service worker registration should be ready to use after awaiting
         * navigator.serviceWorker.register() but that doesn't seem to be the case in
         * practice, causing the SDK to throw errors when calling
         * swRegistration.pushManager.subscribe() too soon after register(). The only
         * solution seems to be waiting for the service worker registration `state`
         * to become "active".
         */
        function waitForRegistrationActive(_x60) {
          return _waitForRegistrationActive.apply(this, arguments);
        }
        function _waitForRegistrationActive() {
          _waitForRegistrationActive = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee54(registration) {
            return _regenerator().w(function (_context55) {
              while (1) switch (_context55.n) {
                case 0:
                  return _context55.a(2, new Promise((resolve, reject) => {
                    var rejectTimeout = setTimeout(() => reject(new Error(`Service worker not registered after ${DEFAULT_REGISTRATION_TIMEOUT} ms`)), DEFAULT_REGISTRATION_TIMEOUT);
                    var incomingSw = registration.installing || registration.waiting;
                    if (registration.active) {
                      clearTimeout(rejectTimeout);
                      resolve();
                    } else if (incomingSw) {
                      incomingSw.onstatechange = ev => {
                        var _ev$target;
                        if (((_ev$target = ev.target) === null || _ev$target === void 0 ? void 0 : _ev$target.state) === 'activated') {
                          incomingSw.onstatechange = null;
                          clearTimeout(rejectTimeout);
                          resolve();
                        }
                      };
                    } else {
                      clearTimeout(rejectTimeout);
                      reject(new Error('No incoming service worker found.'));
                    }
                  }));
              }
            }, _callee54);
          }));
          return _waitForRegistrationActive.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function updateSwReg(_x61, _x62) {
          return _updateSwReg.apply(this, arguments);
        }
        function _updateSwReg() {
          _updateSwReg = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee55(messaging, swRegistration) {
            return _regenerator().w(function (_context56) {
              while (1) switch (_context56.n) {
                case 0:
                  if (!(!swRegistration && !messaging.swRegistration)) {
                    _context56.n = 1;
                    break;
                  }
                  _context56.n = 1;
                  return registerDefaultSw(messaging);
                case 1:
                  if (!(!swRegistration && !!messaging.swRegistration)) {
                    _context56.n = 2;
                    break;
                  }
                  return _context56.a(2);
                case 2:
                  if (swRegistration instanceof ServiceWorkerRegistration) {
                    _context56.n = 3;
                    break;
                  }
                  throw ERROR_FACTORY.create("invalid-sw-registration" /* ErrorCode.INVALID_SW_REGISTRATION */);
                case 3:
                  messaging.swRegistration = swRegistration;
                case 4:
                  return _context56.a(2);
              }
            }, _callee55);
          }));
          return _updateSwReg.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function updateVapidKey(_x63, _x64) {
          return _updateVapidKey.apply(this, arguments);
        }
        function _updateVapidKey() {
          _updateVapidKey = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee56(messaging, vapidKey) {
            return _regenerator().w(function (_context57) {
              while (1) switch (_context57.n) {
                case 0:
                  if (!!vapidKey) {
                    messaging.vapidKey = vapidKey;
                  } else if (!messaging.vapidKey) {
                    messaging.vapidKey = DEFAULT_VAPID_KEY;
                  }
                case 1:
                  return _context57.a(2);
              }
            }, _callee56);
          }));
          return _updateVapidKey.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /** Retries when CreateRegistration echoes an FID that does not match Installations.getId(). */
        var FID_REGISTRATION_FID_MATCH_MAX_ATTEMPTS = 3;
        /**
         * For the new FID-based register path:
         * - Create (or refresh) an FCM Web registration in the backend via CreateRegistration.
         * - Use the FIS auth token produced by the installations instance (implicitly associated with FID).
         * - CreateRegistration must echo the installation in `name` (e.g.
         *   `projects/{projectId}/registrations/{fid}`); it must match `expectedFid` from
         *   Installations.getId(). On mismatch we refresh the auth token and retry, then fail with
         *   `fid-registration-failed`.
         */
        function registerFcmRegistrationWithFid(_x65, _x66) {
          return _registerFcmRegistrationWithFid.apply(this, arguments);
        }
        function _registerFcmRegistrationWithFid() {
          _registerFcmRegistrationWithFid = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee57(messaging, expectedFid) {
            var pushSubscription, subscriptionOptions, installations, attempt, _yield$requestCreateR, responseFid;
            return _regenerator().w(function (_context58) {
              while (1) switch (_context58.n) {
                case 0:
                  _context58.n = 1;
                  return getPushSubscription(messaging.swRegistration, messaging.vapidKey);
                case 1:
                  pushSubscription = _context58.v;
                  subscriptionOptions = {
                    vapidKey: messaging.vapidKey,
                    swScope: messaging.swRegistration.scope,
                    endpoint: pushSubscription.endpoint,
                    auth: arrayToBase64(pushSubscription.getKey('auth')),
                    p256dh: arrayToBase64(pushSubscription.getKey('p256dh'))
                  };
                  installations = messaging.firebaseDependencies.installations;
                  attempt = 0;
                case 2:
                  if (!(attempt < FID_REGISTRATION_FID_MATCH_MAX_ATTEMPTS)) {
                    _context58.n = 6;
                    break;
                  }
                  _context58.n = 3;
                  return requestCreateRegistration(messaging.firebaseDependencies, subscriptionOptions);
                case 3:
                  _yield$requestCreateR = _context58.v;
                  responseFid = _yield$requestCreateR.responseFid;
                  if (!(responseFid === expectedFid)) {
                    _context58.n = 4;
                    break;
                  }
                  return _context58.a(2);
                case 4:
                  if (!(attempt < FID_REGISTRATION_FID_MATCH_MAX_ATTEMPTS - 1)) {
                    _context58.n = 5;
                    break;
                  }
                  _context58.n = 5;
                  return installations.getToken(true);
                case 5:
                  attempt++;
                  _context58.n = 2;
                  break;
                case 6:
                  throw ERROR_FACTORY.create("fid-registration-failed" /* ErrorCode.FID_REGISTRATION_FAILED */, {
                    errorInfo: 'CreateRegistration response FID does not match Firebase Installation ID'
                  });
                case 7:
                  return _context58.a(2);
              }
            }, _callee57);
          }));
          return _registerFcmRegistrationWithFid.apply(this, arguments);
        }
        function getPushSubscription(_x67, _x68) {
          return _getPushSubscription.apply(this, arguments);
        }
        function _getPushSubscription() {
          _getPushSubscription = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee58(swRegistration, vapidKey) {
            var subscription;
            return _regenerator().w(function (_context59) {
              while (1) switch (_context59.n) {
                case 0:
                  _context59.n = 1;
                  return swRegistration.pushManager.getSubscription();
                case 1:
                  subscription = _context59.v;
                  if (!subscription) {
                    _context59.n = 2;
                    break;
                  }
                  return _context59.a(2, subscription);
                case 2:
                  return _context59.a(2, swRegistration.pushManager.subscribe({
                    userVisibleOnly: true,
                    // `PushManager.subscribe` expects a `BufferSource`; `base64ToArray` produces a typed array.
                    // Cast to satisfy the lib typing differences across TS DOM versions.
                    applicationServerKey: base64ToArray(vapidKey)
                  }));
              }
            }, _callee58);
          }));
          return _getPushSubscription.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var FID_REGISTRATION_REFRESH_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
        /**
         * Registers the app instance with FCM using its Firebase Installation ID (FID). The FID is
         * delivered via the `onRegistered` callback. Call this to establish an FID-based identity.
         * Once `onRegistered` provides an FID, instruct your backend to remove any legacy token
         * previously associated with this instance. The backend send API supports FID as a target.
         *
         * When called multiple times, `onRegistered` is invoked on each call with the current FID.
         * Backend registration sync runs on first register, when the FID changes, or on weekly refresh.
         *
         * @param messaging - The MessagingService instance.
         * @param options - Optional. Same options as getToken (vapidKey, serviceWorkerRegistration).
         */
        function register$1(_x69, _x70) {
          return _register$.apply(this, arguments);
        }
        function _register$() {
          _register$ = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee60(messaging, options) {
            var prev;
            return _regenerator().w(function (_context61) {
              while (1) switch (_context61.n) {
                case 0:
                  if (navigator) {
                    _context61.n = 1;
                    break;
                  }
                  throw ERROR_FACTORY.create("only-available-in-window" /* ErrorCode.AVAILABLE_IN_WINDOW */);
                case 1:
                  if (!(Notification.permission === 'default')) {
                    _context61.n = 2;
                    break;
                  }
                  _context61.n = 2;
                  return Notification.requestPermission();
                case 2:
                  if (!(Notification.permission !== 'granted')) {
                    _context61.n = 3;
                    break;
                  }
                  throw ERROR_FACTORY.create("permission-blocked" /* ErrorCode.PERMISSION_BLOCKED */);
                case 3:
                  if (messaging.onRegisteredHandler) {
                    _context61.n = 4;
                    break;
                  }
                  throw ERROR_FACTORY.create("invalid-on-registered-handler" /* ErrorCode.INVALID_ON_REGISTERED_HANDLER */);
                case 4:
                  _context61.n = 5;
                  return updateVapidKey(messaging, options === null || options === void 0 ? void 0 : options.vapidKey);
                case 5:
                  _context61.n = 6;
                  return updateSwReg(messaging, options === null || options === void 0 ? void 0 : options.serviceWorkerRegistration);
                case 6:
                  // Keep the queue alive after a failed register() so future calls can retry.
                  prev = messaging._registerNotifyChain.catch(() => {});
                  messaging._registerNotifyChain = prev.then(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee59() {
                    var fid, stored, now, shouldRefresh, handler;
                    return _regenerator().w(function (_context60) {
                      while (1) switch (_context60.n) {
                        case 0:
                          _context60.n = 1;
                          return messaging.firebaseDependencies.installations.getId();
                        case 1:
                          fid = _context60.v;
                          _context60.n = 2;
                          return dbGetFidRegistration(messaging.firebaseDependencies);
                        case 2:
                          stored = _context60.v;
                          now = Date.now();
                          shouldRefresh = !stored || stored.fid !== fid || now >= stored.lastRegisterTime + FID_REGISTRATION_REFRESH_MS;
                          if (!shouldRefresh) {
                            _context60.n = 4;
                            break;
                          }
                          _context60.n = 3;
                          return registerFcmRegistrationWithFid(messaging, fid);
                        case 3:
                          _context60.n = 4;
                          return dbSetFidRegistration(messaging.firebaseDependencies, {
                            fid,
                            lastRegisterTime: now,
                            vapidKey: messaging.vapidKey
                          });
                        case 4:
                          handler = messaging.onRegisteredHandler;
                          if (handler) {
                            _context60.n = 5;
                            break;
                          }
                          throw ERROR_FACTORY.create("invalid-on-registered-handler" /* ErrorCode.INVALID_ON_REGISTERED_HANDLER */);
                        case 5:
                          notifyOnRegistered(messaging, fid);
                        case 6:
                          return _context60.a(2);
                      }
                    }, _callee59);
                  })));
                  return _context61.a(2, messaging._registerNotifyChain);
              }
            }, _callee60);
          }));
          return _register$.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2026 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /**
         * When the Firebase Installation ID changes, re-run `register()` so FCM registration and
         * onRegistered run for the new FID. No-op if no onRegistered handler is set or the app
         * instance was never registered with FCM.
         */
        function subscribeFidChangeRegistration(messaging, installations) {
          return onIdChange(installations, () => {
            void _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
              var stored;
              return _regenerator().w(function (_context) {
                while (1) switch (_context.n) {
                  case 0:
                    if (messaging.onRegisteredHandler) {
                      _context.n = 1;
                      break;
                    }
                    return _context.a(2);
                  case 1:
                    _context.n = 2;
                    return dbGetFidRegistration(messaging.firebaseDependencies);
                  case 2:
                    stored = _context.v;
                    if (stored) {
                      _context.n = 3;
                      break;
                    }
                    return _context.a(2);
                  case 3:
                    _context.n = 4;
                    return register$1(messaging).catch(() => {
                      // Best-effort: permission may be revoked or SW unavailable after FID rotation.
                    });
                  case 4:
                    return _context.a(2);
                }
              }, _callee);
            }))();
          });
        }

        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function externalizePayload(internalPayload) {
          var payload = {
            from: internalPayload.from,
            // eslint-disable-next-line camelcase
            collapseKey: internalPayload.collapse_key,
            // eslint-disable-next-line camelcase
            messageId: internalPayload.fcmMessageId
          };
          propagateNotificationPayload(payload, internalPayload);
          propagateDataPayload(payload, internalPayload);
          propagateFcmOptions(payload, internalPayload);
          return payload;
        }
        function propagateNotificationPayload(payload, messagePayloadInternal) {
          if (!messagePayloadInternal.notification) {
            return;
          }
          payload.notification = {};
          var title = messagePayloadInternal.notification.title;
          if (!!title) {
            payload.notification.title = title;
          }
          var body = messagePayloadInternal.notification.body;
          if (!!body) {
            payload.notification.body = body;
          }
          var image = messagePayloadInternal.notification.image;
          if (!!image) {
            payload.notification.image = image;
          }
          var icon = messagePayloadInternal.notification.icon;
          if (!!icon) {
            payload.notification.icon = icon;
          }
        }
        function propagateDataPayload(payload, messagePayloadInternal) {
          if (!messagePayloadInternal.data) {
            return;
          }
          payload.data = messagePayloadInternal.data;
        }
        function propagateFcmOptions(payload, messagePayloadInternal) {
          var _messagePayloadIntern, _messagePayloadIntern2, _messagePayloadIntern3, _messagePayloadIntern4, _messagePayloadIntern5;
          // fcmOptions.link value is written into notification.click_action. see more in b/232072111
          if (!messagePayloadInternal.fcmOptions && !((_messagePayloadIntern = messagePayloadInternal.notification) !== null && _messagePayloadIntern !== void 0 && _messagePayloadIntern.click_action)) {
            return;
          }
          payload.fcmOptions = {};
          var link = (_messagePayloadIntern2 = (_messagePayloadIntern3 = messagePayloadInternal.fcmOptions) === null || _messagePayloadIntern3 === void 0 ? void 0 : _messagePayloadIntern3.link) !== null && _messagePayloadIntern2 !== void 0 ? _messagePayloadIntern2 : (_messagePayloadIntern4 = messagePayloadInternal.notification) === null || _messagePayloadIntern4 === void 0 ? void 0 : _messagePayloadIntern4.click_action;
          if (!!link) {
            payload.fcmOptions.link = link;
          }
          // eslint-disable-next-line camelcase
          var analyticsLabel = (_messagePayloadIntern5 = messagePayloadInternal.fcmOptions) === null || _messagePayloadIntern5 === void 0 ? void 0 : _messagePayloadIntern5.analytics_label;
          if (!!analyticsLabel) {
            payload.fcmOptions.analyticsLabel = analyticsLabel;
          }
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function isConsoleMessage(data) {
          // This message has a campaign ID, meaning it was sent using the Firebase Console.
          return typeof data === 'object' && !!data && CONSOLE_CAMPAIGN_ID in data;
        }

        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function extractAppConfig(app) {
          if (!app || !app.options) {
            throw getMissingValueError('App Configuration Object');
          }
          if (!app.name) {
            throw getMissingValueError('App Name');
          }
          // Required app config keys
          var configKeys = ['projectId', 'apiKey', 'appId', 'messagingSenderId'];
          var options = app.options;
          for (var _i2 = 0, _configKeys2 = configKeys; _i2 < _configKeys2.length; _i2++) {
            var keyName = _configKeys2[_i2];
            if (!options[keyName]) {
              throw getMissingValueError(keyName);
            }
          }
          return {
            appName: app.name,
            projectId: options.projectId,
            apiKey: options.apiKey,
            appId: options.appId,
            senderId: options.messagingSenderId
          };
        }
        function getMissingValueError(valueName) {
          return ERROR_FACTORY.create("missing-app-config-values" /* ErrorCode.MISSING_APP_CONFIG_VALUES */, {
            valueName
          });
        }

        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        class MessagingService {
          constructor(app, installations, analyticsProvider) {
            // logging is only done with end user consent. Default to false.
            this.deliveryMetricsExportedToBigQueryEnabled = false;
            this.onBackgroundMessageHandler = null;
            this.onMessageHandler = null;
            /** Observer for the event that the app instance is registered with FCM via Firebase Installation ID (FID). */
            this.onRegisteredHandler = null;
            /** Observer for the event that the app instance is unregistered from FCM (FID no longer active). */
            this.onUnregisteredHandler = null;
            /**
             * Serializes the FID get + compare + notify step so concurrent register() calls
             * do not race each other.
             */
            this._registerNotifyChain = Promise.resolve();
            /** Unsubscribe from Installations `onIdChange` when messaging is deleted. */
            this._fidChangeUnsubscribe = null;
            this.logEvents = [];
            /**
             * Single source of truth for the logging loop lifecycle.
             *
             * `scheduled` holds the active timer id; `flushing` indicates an async dispatch
             * is in progress (prevents duplicate starts); `stopped` means idle.
             */
            this.logQueue = {
              state: 'stopped'
            };
            var appConfig = extractAppConfig(app);
            this.firebaseDependencies = {
              app,
              appConfig,
              installations,
              analyticsProvider
            };
          }
          _delete() {
            if (this._fidChangeUnsubscribe) {
              this._fidChangeUnsubscribe();
              this._fidChangeUnsubscribe = null;
            }
            if (this.logQueue.state === 'scheduled') {
              clearTimeout(this.logQueue.timerId);
            }
            this.logQueue = {
              state: 'stopped'
            };
            return Promise.resolve();
          }
        }

        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function getToken$1(_x71, _x72) {
          return _getToken$2.apply(this, arguments);
        }
        function _getToken$2() {
          _getToken$2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee61(messaging, options) {
            return _regenerator().w(function (_context62) {
              while (1) switch (_context62.n) {
                case 0:
                  if (navigator) {
                    _context62.n = 1;
                    break;
                  }
                  throw ERROR_FACTORY.create("only-available-in-window" /* ErrorCode.AVAILABLE_IN_WINDOW */);
                case 1:
                  if (!(Notification.permission === 'default')) {
                    _context62.n = 2;
                    break;
                  }
                  _context62.n = 2;
                  return Notification.requestPermission();
                case 2:
                  if (!(Notification.permission !== 'granted')) {
                    _context62.n = 3;
                    break;
                  }
                  throw ERROR_FACTORY.create("permission-blocked" /* ErrorCode.PERMISSION_BLOCKED */);
                case 3:
                  _context62.n = 4;
                  return updateVapidKey(messaging, options === null || options === void 0 ? void 0 : options.vapidKey);
                case 4:
                  _context62.n = 5;
                  return updateSwReg(messaging, options === null || options === void 0 ? void 0 : options.serviceWorkerRegistration);
                case 5:
                  return _context62.a(2, getTokenInternal(messaging));
              }
            }, _callee61);
          }));
          return _getToken$2.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2019 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function logToScion(_x73, _x74, _x75) {
          return _logToScion.apply(this, arguments);
        }
        function _logToScion() {
          _logToScion = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee62(messaging, messageType, data) {
            var eventType, analytics;
            return _regenerator().w(function (_context63) {
              while (1) switch (_context63.n) {
                case 0:
                  eventType = getEventType(messageType);
                  _context63.n = 1;
                  return messaging.firebaseDependencies.analyticsProvider.get();
                case 1:
                  analytics = _context63.v;
                  analytics.logEvent(eventType, {
                    /* eslint-disable camelcase */
                    message_id: data[CONSOLE_CAMPAIGN_ID],
                    message_name: data[CONSOLE_CAMPAIGN_NAME],
                    message_time: data[CONSOLE_CAMPAIGN_TIME],
                    message_device_time: Math.floor(Date.now() / 1000)
                    /* eslint-enable camelcase */
                  });
                case 2:
                  return _context63.a(2);
              }
            }, _callee62);
          }));
          return _logToScion.apply(this, arguments);
        }
        function getEventType(messageType) {
          switch (messageType) {
            case MessageType.NOTIFICATION_CLICKED:
              return 'notification_open';
            case MessageType.PUSH_RECEIVED:
              return 'notification_foreground';
            default:
              throw new Error();
          }
        }

        /**
         * @license
         * Copyright 2017 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function messageEventListener(_x76, _x77) {
          return _messageEventListener.apply(this, arguments);
        }
        function _messageEventListener() {
          _messageEventListener = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee63(messaging, event) {
            var internalPayload, fid, dataPayload;
            return _regenerator().w(function (_context64) {
              while (1) switch (_context64.n) {
                case 0:
                  internalPayload = event.data;
                  if (internalPayload.isFirebaseMessaging) {
                    _context64.n = 1;
                    break;
                  }
                  return _context64.a(2);
                case 1:
                  if (messaging.onMessageHandler && internalPayload.messageType === MessageType.PUSH_RECEIVED) {
                    if (typeof messaging.onMessageHandler === 'function') {
                      messaging.onMessageHandler(externalizePayload(internalPayload));
                    } else {
                      messaging.onMessageHandler.next(externalizePayload(internalPayload));
                    }
                  }
                  if (messaging.onRegisteredHandler && internalPayload.messageType === MessageType.FID_REGISTERED) {
                    fid = internalPayload.fid;
                    if (typeof messaging.onRegisteredHandler === 'function') {
                      messaging.onRegisteredHandler(fid);
                    } else {
                      messaging.onRegisteredHandler.next(fid);
                    }
                  }
                  // Log to Scion if applicable
                  dataPayload = internalPayload.data;
                  if (!(isConsoleMessage(dataPayload) && dataPayload[CONSOLE_CAMPAIGN_ANALYTICS_ENABLED] === '1')) {
                    _context64.n = 2;
                    break;
                  }
                  _context64.n = 2;
                  return logToScion(messaging, internalPayload.messageType, dataPayload);
                case 2:
                  return _context64.a(2);
              }
            }, _callee63);
          }));
          return _messageEventListener.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        var WindowMessagingFactory = container => {
          var messaging = new MessagingService(container.getProvider('app').getImmediate(), container.getProvider('installations-internal').getImmediate(), container.getProvider('analytics-internal'));
          navigator.serviceWorker.addEventListener('message', e => messageEventListener(messaging, e));
          messaging._fidChangeUnsubscribe = subscribeFidChangeRegistration(messaging, container.getProvider('installations').getImmediate());
          return messaging;
        };
        var WindowMessagingInternalFactory = container => {
          var messaging = container.getProvider('messaging').getImmediate();
          var messagingInternal = {
            getToken: options => getToken$1(messaging, options),
            register: options => register$1(messaging, options)
          };
          return messagingInternal;
        };
        function registerMessagingInWindow() {
          _registerComponent(new Component('messaging', WindowMessagingFactory, "PUBLIC" /* ComponentType.PUBLIC */));
          _registerComponent(new Component('messaging-internal', WindowMessagingInternalFactory, "PRIVATE" /* ComponentType.PRIVATE */));
          registerVersion(name, version);
          // BUILD_TARGET will be replaced by values like esm, cjs, etc during the compilation
          registerVersion(name, version, 'esm2020');
        }

        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /**
         * Checks if all required APIs exist in the browser.
         * @returns a Promise that resolves to a boolean.
         *
         * @public
         */
        function isWindowSupported() {
          return _isWindowSupported.apply(this, arguments);
        }
        function _isWindowSupported() {
          _isWindowSupported = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee64() {
            var _t17;
            return _regenerator().w(function (_context65) {
              while (1) switch (_context65.p = _context65.n) {
                case 0:
                  _context65.p = 0;
                  _context65.n = 1;
                  return validateIndexedDBOpenable();
                case 1:
                  _context65.n = 3;
                  break;
                case 2:
                  _context65.p = 2;
                  _t17 = _context65.v;
                  return _context65.a(2, false);
                case 3:
                  return _context65.a(2, typeof window !== 'undefined' && isIndexedDBAvailable() && areCookiesEnabled() && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && 'fetch' in window && ServiceWorkerRegistration.prototype.hasOwnProperty('showNotification') && PushSubscription.prototype.hasOwnProperty('getKey'));
              }
            }, _callee64, null, [[0, 2]]);
          }));
          return _isWindowSupported.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function deleteToken$1(_x78) {
          return _deleteToken$.apply(this, arguments);
        }
        function _deleteToken$() {
          _deleteToken$ = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee65(messaging) {
            return _regenerator().w(function (_context66) {
              while (1) switch (_context66.n) {
                case 0:
                  if (navigator) {
                    _context66.n = 1;
                    break;
                  }
                  throw ERROR_FACTORY.create("only-available-in-window" /* ErrorCode.AVAILABLE_IN_WINDOW */);
                case 1:
                  if (messaging.swRegistration) {
                    _context66.n = 2;
                    break;
                  }
                  _context66.n = 2;
                  return registerDefaultSw(messaging);
                case 2:
                  return _context66.a(2, revokeRegistrationInternal(messaging));
              }
            }, _callee65);
          }));
          return _deleteToken$.apply(this, arguments);
        }
        /**
         * @license
         * Copyright 2020 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        function onMessage$1(messaging, nextOrObserver) {
          if (!navigator) {
            throw ERROR_FACTORY.create("only-available-in-window" /* ErrorCode.AVAILABLE_IN_WINDOW */);
          }
          messaging.onMessageHandler = nextOrObserver;
          return () => {
            messaging.onMessageHandler = null;
          };
        }

        /**
         * @license
         * Copyright 2017 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        /**
         * Retrieves a Firebase Cloud Messaging instance.
         *
         * @returns The Firebase Cloud Messaging instance associated with the provided firebase app.
         *
         * @public
         */
        function getMessagingInWindow(app = getApp()) {
          // Conscious decision to make this async check non-blocking during the messaging instance
          // initialization phase for performance consideration. An error would be thrown latter for
          // developer's information. Developers can then choose to import and call `isSupported` for
          // special handling.
          isWindowSupported().then(isSupported => {
            // If `isWindowSupported()` resolved, but returned false.
            if (!isSupported) {
              throw ERROR_FACTORY.create("unsupported-browser" /* ErrorCode.UNSUPPORTED_BROWSER */);
            }
          }, _ => {
            // If `isWindowSupported()` rejected.
            throw ERROR_FACTORY.create("indexed-db-unsupported" /* ErrorCode.INDEXED_DB_UNSUPPORTED */);
          });
          return _getProvider(getModularInstance(app), 'messaging').getImmediate();
        }
        /**
         * Subscribes the {@link Messaging} instance to push notifications. Returns a Firebase Cloud
         * Messaging registration token that can be used to send push messages to that {@link Messaging}
         * instance.
         *
         * If notification permission isn't already granted, this method asks the user for permission. The
         * returned promise rejects if the user does not allow the app to show notifications.
         *
         * @param messaging - The {@link Messaging} instance.
         * @param options - Provides an optional vapid key and an optional service worker registration.
         *
         * @returns The promise resolves with an FCM registration token.
         *
         * @deprecated Use {@link register} together with {@link onRegistered} for Firebase
         * Installation ID-based messaging instead of retrieving an FCM registration token with this API.
         *
         * @public
         */
        function getToken(_x79, _x80) {
          return _getToken.apply(this, arguments);
        }
        function _getToken() {
          _getToken = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee66(messaging, options) {
            return _regenerator().w(function (_context67) {
              while (1) switch (_context67.n) {
                case 0:
                  messaging = getModularInstance(messaging);
                  return _context67.a(2, getToken$1(messaging, options));
              }
            }, _callee66);
          }));
          return _getToken.apply(this, arguments);
        }
        /**
         * Deletes the registration token associated with this {@link Messaging} instance and unsubscribes
         * the {@link Messaging} instance from the push subscription.
         *
         * If there is no legacy registration token but the client has FID-based registration metadata
         * (from {@link register}), this deletes that registration on the server, clears local metadata, and
         * invokes {@link onUnregistered} with the removed FID when successful.
         *
         * @param messaging - The {@link Messaging} instance.
         *
         * @returns The promise resolves when the token has been successfully deleted.
         *
         * @deprecated Use {@link onUnregistered} to observe when the client is no longer
         * registered and update your backend accordingly, instead of explicitly deleting the
         * registration token with this API.
         *
         * @public
         */
        function deleteToken(messaging) {
          messaging = getModularInstance(messaging);
          return deleteToken$1(messaging);
        }
        /**
         * When a push message is received and the user is currently on a page for your origin, the
         * message is passed to the page and an `onMessage()` event is dispatched with the payload of
         * the push message.
         *
         *
         * @param messaging - The {@link Messaging} instance.
         * @param nextOrObserver - This function, or observer object with `next` defined,
         *     is called when a message is received and the user is currently viewing your page.
         * @returns To stop listening for messages execute this returned function.
         *
         * @public
         */
        function onMessage(messaging, nextOrObserver) {
          messaging = getModularInstance(messaging);
          return onMessage$1(messaging, nextOrObserver);
        }

        /**
         * The Firebase Cloud Messaging Web SDK.
         * This SDK does not work in a Node.js environment.
         *
         * @packageDocumentation
         */
        /**
         * @license
         * Copyright 2017 Google LLC
         *
         * Licensed under the Apache License, Version 2.0 (the "License");
         * you may not use this file except in compliance with the License.
         * You may obtain a copy of the License at
         *
         *   http://www.apache.org/licenses/LICENSE-2.0
         *
         * Unless required by applicable law or agreed to in writing, software
         * distributed under the License is distributed on an "AS IS" BASIS,
         * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
         * See the License for the specific language governing permissions and
         * limitations under the License.
         */
        registerMessagingInWindow();
        class FirebaseMessagingWeb extends WebPlugin {
          constructor() {
            super();
            isWindowSupported().then(supported => {
              if (!supported) {
                return;
              }
              var messaging = getMessagingInWindow();
              onMessage(messaging, payload => this.handleNotificationReceived(payload));
            });
          }
          checkPermissions() {
            var _this = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
              var isSupported, receive;
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.n) {
                  case 0:
                    _context2.n = 1;
                    return isWindowSupported();
                  case 1:
                    isSupported = _context2.v;
                    if (isSupported) {
                      _context2.n = 2;
                      break;
                    }
                    return _context2.a(2, {
                      receive: 'denied'
                    });
                  case 2:
                    receive = _this.convertNotificationPermissionToPermissionState(Notification.permission);
                    return _context2.a(2, {
                      receive
                    });
                }
              }, _callee2);
            }))();
          }
          requestPermissions() {
            var _this2 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
              var isSupported, notificationPermission, receive;
              return _regenerator().w(function (_context3) {
                while (1) switch (_context3.n) {
                  case 0:
                    _context3.n = 1;
                    return isWindowSupported();
                  case 1:
                    isSupported = _context3.v;
                    if (isSupported) {
                      _context3.n = 2;
                      break;
                    }
                    return _context3.a(2, {
                      receive: 'denied'
                    });
                  case 2:
                    _context3.n = 3;
                    return Notification.requestPermission();
                  case 3:
                    notificationPermission = _context3.v;
                    receive = _this2.convertNotificationPermissionToPermissionState(notificationPermission);
                    return _context3.a(2, {
                      receive
                    });
                }
              }, _callee3);
            }))();
          }
          isSupported() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
              var isSupported;
              return _regenerator().w(function (_context4) {
                while (1) switch (_context4.n) {
                  case 0:
                    _context4.n = 1;
                    return isWindowSupported();
                  case 1:
                    isSupported = _context4.v;
                    return _context4.a(2, {
                      isSupported
                    });
                }
              }, _callee4);
            }))();
          }
          getToken(options) {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
              var messaging, token;
              return _regenerator().w(function (_context5) {
                while (1) switch (_context5.n) {
                  case 0:
                    messaging = getMessagingInWindow();
                    _context5.n = 1;
                    return getToken(messaging, {
                      vapidKey: options.vapidKey,
                      serviceWorkerRegistration: options.serviceWorkerRegistration
                    });
                  case 1:
                    token = _context5.v;
                    return _context5.a(2, {
                      token
                    });
                }
              }, _callee5);
            }))();
          }
          deleteToken() {
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
              var messaging;
              return _regenerator().w(function (_context6) {
                while (1) switch (_context6.n) {
                  case 0:
                    messaging = getMessagingInWindow();
                    _context6.n = 1;
                    return deleteToken(messaging);
                  case 1:
                    return _context6.a(2);
                }
              }, _callee6);
            }))();
          }
          getDeliveredNotifications() {
            var _this3 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
              return _regenerator().w(function (_context7) {
                while (1) switch (_context7.n) {
                  case 0:
                    _this3.throwUnimplementedError();
                  case 1:
                    return _context7.a(2);
                }
              }, _callee7);
            }))();
          }
          removeDeliveredNotifications(_options) {
            var _this4 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
              return _regenerator().w(function (_context8) {
                while (1) switch (_context8.n) {
                  case 0:
                    _this4.throwUnimplementedError();
                  case 1:
                    return _context8.a(2);
                }
              }, _callee8);
            }))();
          }
          removeAllDeliveredNotifications() {
            var _this5 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
              return _regenerator().w(function (_context9) {
                while (1) switch (_context9.n) {
                  case 0:
                    _this5.throwUnimplementedError();
                  case 1:
                    return _context9.a(2);
                }
              }, _callee9);
            }))();
          }
          subscribeToTopic(_options) {
            var _this6 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
              return _regenerator().w(function (_context0) {
                while (1) switch (_context0.n) {
                  case 0:
                    _this6.throwUnimplementedError();
                  case 1:
                    return _context0.a(2);
                }
              }, _callee0);
            }))();
          }
          unsubscribeFromTopic(_options) {
            var _this7 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
              return _regenerator().w(function (_context1) {
                while (1) switch (_context1.n) {
                  case 0:
                    _this7.throwUnimplementedError();
                  case 1:
                    return _context1.a(2);
                }
              }, _callee1);
            }))();
          }
          createChannel(_options) {
            var _this8 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
              return _regenerator().w(function (_context10) {
                while (1) switch (_context10.n) {
                  case 0:
                    _this8.throwUnimplementedError();
                  case 1:
                    return _context10.a(2);
                }
              }, _callee10);
            }))();
          }
          deleteChannel(_options) {
            var _this9 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
              return _regenerator().w(function (_context11) {
                while (1) switch (_context11.n) {
                  case 0:
                    _this9.throwUnimplementedError();
                  case 1:
                    return _context11.a(2);
                }
              }, _callee11);
            }))();
          }
          listChannels() {
            var _this0 = this;
            return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
              return _regenerator().w(function (_context12) {
                while (1) switch (_context12.n) {
                  case 0:
                    _this0.throwUnimplementedError();
                  case 1:
                    return _context12.a(2);
                }
              }, _callee12);
            }))();
          }
          handleNotificationReceived(messagePayload) {
            var notification = this.createNotificationResult(messagePayload);
            var event = {
              notification
            };
            this.notifyListeners(FirebaseMessagingWeb.notificationReceivedEvent, event);
          }
          createNotificationResult(messagePayload) {
            var _a, _b, _c;
            var notification = {
              body: (_a = messagePayload.notification) === null || _a === void 0 ? void 0 : _a.body,
              data: messagePayload.data,
              id: messagePayload.messageId,
              image: (_b = messagePayload.notification) === null || _b === void 0 ? void 0 : _b.image,
              title: (_c = messagePayload.notification) === null || _c === void 0 ? void 0 : _c.title
            };
            return notification;
          }
          convertNotificationPermissionToPermissionState(permission) {
            var state = 'prompt';
            switch (permission) {
              case 'granted':
                state = 'granted';
                break;
              case 'denied':
                state = 'denied';
                break;
            }
            return state;
          }
          throwUnimplementedError() {
            throw this.unimplemented('Not implemented on web.');
          }
        }
        exports("FirebaseMessagingWeb", FirebaseMessagingWeb);
        FirebaseMessagingWeb.notificationReceivedEvent = 'notificationReceived';
      }
    };
  });
})();

const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-ChwLgVbh.js","assets/index-1ExBtk0x.js","assets/preload-helper-BsroaPdf.js"])))=>i.map(i=>d[i]);
import { c as createClient } from "./index-1ExBtk0x.js";
import { _ as __vitePreload } from "./preload-helper-BsroaPdf.js";
/*! Capacitor: https://capacitorjs.com/ - MIT License */
var ExceptionCode;
(function(ExceptionCode2) {
  ExceptionCode2["Unimplemented"] = "UNIMPLEMENTED";
  ExceptionCode2["Unavailable"] = "UNAVAILABLE";
})(ExceptionCode || (ExceptionCode = {}));
class CapacitorException extends Error {
  constructor(message, code, data) {
    super(message);
    this.message = message;
    this.code = code;
    this.data = data;
  }
}
const getPlatformId = (win) => {
  var _a, _b;
  if (win === null || win === void 0 ? void 0 : win.androidBridge) {
    return "android";
  } else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) {
    return "ios";
  } else {
    return "web";
  }
};
const createCapacitor = (win) => {
  const capCustomPlatform = win.CapacitorCustomPlatform || null;
  const cap = win.Capacitor || {};
  const Plugins = cap.Plugins = cap.Plugins || {};
  const getPlatform = () => {
    return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
  };
  const isNativePlatform = () => getPlatform() !== "web";
  const isPluginAvailable = (pluginName) => {
    const plugin = registeredPlugins.get(pluginName);
    if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) {
      return true;
    }
    if (getPluginHeader(pluginName)) {
      return true;
    }
    return false;
  };
  const getPluginHeader = (pluginName) => {
    var _a;
    return (_a = cap.PluginHeaders) === null || _a === void 0 ? void 0 : _a.find((h) => h.name === pluginName);
  };
  const handleError = (err) => win.console.error(err);
  const registeredPlugins = /* @__PURE__ */ new Map();
  const registerPlugin2 = (pluginName, jsImplementations = {}) => {
    const registeredPlugin = registeredPlugins.get(pluginName);
    if (registeredPlugin) {
      console.warn('Capacitor plugin "'.concat(pluginName, '" already registered. Cannot register plugins twice.'));
      return registeredPlugin.proxy;
    }
    const platform = getPlatform();
    const pluginHeader = getPluginHeader(pluginName);
    let jsImplementation;
    const loadPluginImplementation = async () => {
      if (!jsImplementation && platform in jsImplementations) {
        jsImplementation = typeof jsImplementations[platform] === "function" ? jsImplementation = await jsImplementations[platform]() : jsImplementation = jsImplementations[platform];
      } else if (capCustomPlatform !== null && !jsImplementation && "web" in jsImplementations) {
        jsImplementation = typeof jsImplementations["web"] === "function" ? jsImplementation = await jsImplementations["web"]() : jsImplementation = jsImplementations["web"];
      }
      return jsImplementation;
    };
    const createPluginMethod = (impl, prop) => {
      var _a, _b;
      if (pluginHeader) {
        const methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find((m) => prop === m.name);
        if (methodHeader) {
          if (methodHeader.rtype === "promise") {
            return (options) => cap.nativePromise(pluginName, prop.toString(), options);
          } else {
            return (options, callback) => cap.nativeCallback(pluginName, prop.toString(), options, callback);
          }
        } else if (impl) {
          return (_a = impl[prop]) === null || _a === void 0 ? void 0 : _a.bind(impl);
        }
      } else if (impl) {
        return (_b = impl[prop]) === null || _b === void 0 ? void 0 : _b.bind(impl);
      } else {
        throw new CapacitorException('"'.concat(pluginName, '" plugin is not implemented on ').concat(platform), ExceptionCode.Unimplemented);
      }
    };
    const createPluginMethodWrapper = (prop) => {
      let remove;
      const wrapper = (...args) => {
        const p = loadPluginImplementation().then((impl) => {
          const fn = createPluginMethod(impl, prop);
          if (fn) {
            const p2 = fn(...args);
            remove = p2 === null || p2 === void 0 ? void 0 : p2.remove;
            return p2;
          } else {
            throw new CapacitorException('"'.concat(pluginName, ".").concat(prop, '()" is not implemented on ').concat(platform), ExceptionCode.Unimplemented);
          }
        });
        if (prop === "addListener") {
          p.remove = async () => remove();
        }
        return p;
      };
      wrapper.toString = () => "".concat(prop.toString(), "() { [capacitor code] }");
      Object.defineProperty(wrapper, "name", {
        value: prop,
        writable: false,
        configurable: false
      });
      return wrapper;
    };
    const addListener = createPluginMethodWrapper("addListener");
    const removeListener = createPluginMethodWrapper("removeListener");
    const addListenerNative = (eventName, callback) => {
      const call = addListener({ eventName }, callback).then((callbackId) => callbackId);
      const remove = async () => {
        const callbackId = await call;
        await removeListener({
          eventName,
          callbackId
        });
      };
      const p = new Promise((resolve) => call.then(() => resolve({ remove })));
      p.remove = async () => {
        console.warn("Using addListener() without 'await' is deprecated.");
        await remove();
      };
      return p;
    };
    const proxy = new Proxy({}, {
      get(_, prop) {
        switch (prop) {
          // https://github.com/facebook/react/issues/20030
          case "$$typeof":
            return void 0;
          case "toJSON":
            return () => ({});
          case "addListener":
            return pluginHeader ? addListenerNative : addListener;
          case "removeListener":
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
      platforms: /* @__PURE__ */ new Set([...Object.keys(jsImplementations), ...pluginHeader ? [platform] : []])
    });
    return proxy;
  };
  if (!cap.convertFileSrc) {
    cap.convertFileSrc = (filePath) => filePath;
  }
  cap.getPlatform = getPlatform;
  cap.handleError = handleError;
  cap.isNativePlatform = isNativePlatform;
  cap.isPluginAvailable = isPluginAvailable;
  cap.registerPlugin = registerPlugin2;
  cap.Exception = CapacitorException;
  cap.DEBUG = !!cap.DEBUG;
  cap.isLoggingEnabled = !!cap.isLoggingEnabled;
  return cap;
};
const initCapacitorGlobal = (win) => win.Capacitor = createCapacitor(win);
const Capacitor = /* @__PURE__ */ initCapacitorGlobal(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
const registerPlugin = Capacitor.registerPlugin;
class WebPlugin {
  constructor() {
    this.listeners = {};
    this.retainedEventArguments = {};
    this.windowListeners = {};
  }
  addListener(eventName, listenerFunc) {
    let firstListener = false;
    const listeners = this.listeners[eventName];
    if (!listeners) {
      this.listeners[eventName] = [];
      firstListener = true;
    }
    this.listeners[eventName].push(listenerFunc);
    const windowListener = this.windowListeners[eventName];
    if (windowListener && !windowListener.registered) {
      this.addWindowListener(windowListener);
    }
    if (firstListener) {
      this.sendRetainedArgumentsForEvent(eventName);
    }
    const remove = async () => this.removeListener(eventName, listenerFunc);
    const p = Promise.resolve({ remove });
    return p;
  }
  async removeAllListeners() {
    this.listeners = {};
    for (const listener in this.windowListeners) {
      this.removeWindowListener(this.windowListeners[listener]);
    }
    this.windowListeners = {};
  }
  notifyListeners(eventName, data, retainUntilConsumed) {
    const listeners = this.listeners[eventName];
    if (!listeners) {
      if (retainUntilConsumed) {
        let args = this.retainedEventArguments[eventName];
        if (!args) {
          args = [];
        }
        args.push(data);
        this.retainedEventArguments[eventName] = args;
      }
      return;
    }
    listeners.forEach((listener) => listener(data));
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
      handler: (event) => {
        this.notifyListeners(pluginEventName, event);
      }
    };
  }
  unimplemented(msg = "not implemented") {
    return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
  }
  unavailable(msg = "not available") {
    return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
  }
  async removeListener(eventName, listenerFunc) {
    const listeners = this.listeners[eventName];
    if (!listeners) {
      return;
    }
    const index2 = listeners.indexOf(listenerFunc);
    if (index2 !== -1) {
      this.listeners[eventName].splice(index2, 1);
    }
    if (!this.listeners[eventName].length) {
      this.removeWindowListener(this.windowListeners[eventName]);
    }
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
    const args = this.retainedEventArguments[eventName];
    if (!args) {
      return;
    }
    delete this.retainedEventArguments[eventName];
    args.forEach((arg) => {
      this.notifyListeners(eventName, arg);
    });
  }
}
const encode = (str) => encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
const decode = (str) => str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
class CapacitorCookiesPluginWeb extends WebPlugin {
  async getCookies() {
    const cookies = document.cookie;
    const cookieMap = {};
    cookies.split(";").forEach((cookie) => {
      if (cookie.length <= 0)
        return;
      let [key, value] = cookie.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
      key = decode(key).trim();
      value = decode(value).trim();
      cookieMap[key] = value;
    });
    return cookieMap;
  }
  async setCookie(options) {
    try {
      const encodedKey = encode(options.key);
      const encodedValue = encode(options.value);
      const expires = options.expires ? "; expires=".concat(options.expires.replace("expires=", "")) : "";
      const path = (options.path || "/").replace("path=", "");
      const domain = options.url != null && options.url.length > 0 ? "domain=".concat(options.url) : "";
      document.cookie = "".concat(encodedKey, "=").concat(encodedValue || "").concat(expires, "; path=").concat(path, "; ").concat(domain, ";");
    } catch (error) {
      return Promise.reject(error);
    }
  }
  async deleteCookie(options) {
    try {
      document.cookie = "".concat(options.key, "=; Max-Age=0");
    } catch (error) {
      return Promise.reject(error);
    }
  }
  async clearCookies() {
    try {
      const cookies = document.cookie.split(";") || [];
      for (const cookie of cookies) {
        document.cookie = cookie.replace(/^ +/, "").replace(/=.*/, "=;expires=".concat((/* @__PURE__ */ new Date()).toUTCString(), ";path=/"));
      }
    } catch (error) {
      return Promise.reject(error);
    }
  }
  async clearAllCookies() {
    try {
      await this.clearCookies();
    } catch (error) {
      return Promise.reject(error);
    }
  }
}
registerPlugin("CapacitorCookies", {
  web: () => new CapacitorCookiesPluginWeb()
});
const readBlobAsBase64 = async (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => {
    const base64String = reader.result;
    resolve(base64String.indexOf(",") >= 0 ? base64String.split(",")[1] : base64String);
  };
  reader.onerror = (error) => reject(error);
  reader.readAsDataURL(blob);
});
const normalizeHttpHeaders = (headers = {}) => {
  const originalKeys = Object.keys(headers);
  const loweredKeys = Object.keys(headers).map((k) => k.toLocaleLowerCase());
  const normalized = loweredKeys.reduce((acc, key, index2) => {
    acc[key] = headers[originalKeys[index2]];
    return acc;
  }, {});
  return normalized;
};
const buildUrlParams = (params, shouldEncode = true) => {
  if (!params)
    return null;
  const output = Object.entries(params).reduce((accumulator, entry) => {
    const [key, value] = entry;
    let encodedValue;
    let item;
    if (Array.isArray(value)) {
      item = "";
      value.forEach((str) => {
        encodedValue = shouldEncode ? encodeURIComponent(str) : str;
        item += "".concat(key, "=").concat(encodedValue, "&");
      });
      item.slice(0, -1);
    } else {
      encodedValue = shouldEncode ? encodeURIComponent(value) : value;
      item = "".concat(key, "=").concat(encodedValue);
    }
    return "".concat(accumulator, "&").concat(item);
  }, "");
  return output.substr(1);
};
const buildRequestInit = (options, extra = {}) => {
  const output = Object.assign({ method: options.method || "GET", headers: options.headers }, extra);
  const headers = normalizeHttpHeaders(options.headers);
  const type = headers["content-type"] || "";
  if (typeof options.data === "string") {
    output.body = options.data;
  } else if (type.includes("application/x-www-form-urlencoded")) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(options.data || {})) {
      params.set(key, value);
    }
    output.body = params.toString();
  } else if (type.includes("multipart/form-data") || options.data instanceof FormData) {
    const form = new FormData();
    if (options.data instanceof FormData) {
      options.data.forEach((value, key) => {
        form.append(key, value);
      });
    } else {
      for (const key of Object.keys(options.data)) {
        form.append(key, options.data[key]);
      }
    }
    output.body = form;
    const headers2 = new Headers(output.headers);
    headers2.delete("content-type");
    output.headers = headers2;
  } else if (type.includes("application/json") || typeof options.data === "object") {
    output.body = JSON.stringify(options.data);
  }
  return output;
};
class CapacitorHttpPluginWeb extends WebPlugin {
  /**
   * Perform an Http request given a set of options
   * @param options Options to build the HTTP request
   */
  async request(options) {
    const requestInit = buildRequestInit(options, options.webFetchExtra);
    const urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
    const url = urlParams ? "".concat(options.url, "?").concat(urlParams) : options.url;
    const response = await fetch(url, requestInit);
    const contentType = response.headers.get("content-type") || "";
    let { responseType = "text" } = response.ok ? options : {};
    if (contentType.includes("application/json")) {
      responseType = "json";
    }
    let data;
    let blob;
    switch (responseType) {
      case "arraybuffer":
      case "blob":
        blob = await response.blob();
        data = await readBlobAsBase64(blob);
        break;
      case "json":
        data = await response.json();
        break;
      case "document":
      case "text":
      default:
        data = await response.text();
    }
    const headers = {};
    response.headers.forEach((value, key) => {
      headers[key] = value;
    });
    return {
      data,
      headers,
      status: response.status,
      url: response.url
    };
  }
  /**
   * Perform an Http GET request given a set of options
   * @param options Options to build the HTTP request
   */
  async get(options) {
    return this.request(Object.assign(Object.assign({}, options), { method: "GET" }));
  }
  /**
   * Perform an Http POST request given a set of options
   * @param options Options to build the HTTP request
   */
  async post(options) {
    return this.request(Object.assign(Object.assign({}, options), { method: "POST" }));
  }
  /**
   * Perform an Http PUT request given a set of options
   * @param options Options to build the HTTP request
   */
  async put(options) {
    return this.request(Object.assign(Object.assign({}, options), { method: "PUT" }));
  }
  /**
   * Perform an Http PATCH request given a set of options
   * @param options Options to build the HTTP request
   */
  async patch(options) {
    return this.request(Object.assign(Object.assign({}, options), { method: "PATCH" }));
  }
  /**
   * Perform an Http DELETE request given a set of options
   * @param options Options to build the HTTP request
   */
  async delete(options) {
    return this.request(Object.assign(Object.assign({}, options), { method: "DELETE" }));
  }
}
registerPlugin("CapacitorHttp", {
  web: () => new CapacitorHttpPluginWeb()
});
var SystemBarsStyle;
(function(SystemBarsStyle2) {
  SystemBarsStyle2["Dark"] = "DARK";
  SystemBarsStyle2["Light"] = "LIGHT";
  SystemBarsStyle2["Default"] = "DEFAULT";
})(SystemBarsStyle || (SystemBarsStyle = {}));
var SystemBarType;
(function(SystemBarType2) {
  SystemBarType2["StatusBar"] = "StatusBar";
  SystemBarType2["NavigationBar"] = "NavigationBar";
})(SystemBarType || (SystemBarType = {}));
class SystemBarsPluginWeb extends WebPlugin {
  async setStyle() {
    this.unavailable("not available for web");
  }
  async setAnimation() {
    this.unavailable("not available for web");
  }
  async show() {
    this.unavailable("not available for web");
  }
  async hide() {
    this.unavailable("not available for web");
  }
}
registerPlugin("SystemBars", {
  web: () => new SystemBarsPluginWeb()
});
const App = registerPlugin("App", {
  web: () => __vitePreload(() => import("./web-ChwLgVbh.js"), true ? __vite__mapDeps([0,1,2]) : void 0).then((m) => new m.AppWeb())
});
const index = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  App
}, Symbol.toStringTag, { value: "Module" }));
const OFFLINE_USER_KEY = "campus-connect-offline-user";
const OFFLINE_USER_TTL_MS = 30 * 24 * 60 * 60 * 1e3;
let serviceRestrictedMode = false;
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
  const text = "".concat((error == null ? void 0 : error.message) || "", " ").concat((error == null ? void 0 : error.name) || "").toLowerCase();
  return /failed to fetch|networkerror|network request failed|err_network|load failed|offline/.test(text);
}
function isServiceRestrictedError(error) {
  var _a, _b, _c;
  const statuses = [
    error == null ? void 0 : error.status,
    error == null ? void 0 : error.statusCode,
    (_a = error == null ? void 0 : error.context) == null ? void 0 : _a.status,
    (_c = (_b = error == null ? void 0 : error.context) == null ? void 0 : _b.response) == null ? void 0 : _c.status
  ].map(Number);
  if (statuses.includes(402)) return true;
  const text = "".concat((error == null ? void 0 : error.message) || "", " ").concat((error == null ? void 0 : error.code) || "").toLowerCase();
  return /exceed(?:ed|s)?[_ -](?:cached[_ -])?egress[_ -]quota|service (?:is )?restricted|organization.{0,40}restricted/.test(text);
}
function rememberOfflineUser(user) {
  if (!(user == null ? void 0 : user.id)) return;
  try {
    localStorage.setItem(OFFLINE_USER_KEY, JSON.stringify({
      id: user.id,
      email: user.email || "",
      phone: user.phone || "",
      user_metadata: user.user_metadata || {},
      savedAt: Date.now()
    }));
  } catch (e) {
  }
}
function forgetOfflineUser() {
  try {
    localStorage.removeItem(OFFLINE_USER_KEY);
  } catch (e) {
  }
}
function readOfflineUser() {
  let snapshot;
  try {
    const raw = localStorage.getItem(OFFLINE_USER_KEY);
    snapshot = raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
  if (!(snapshot == null ? void 0 : snapshot.id)) return null;
  if (Date.now() - (snapshot.savedAt || 0) > OFFLINE_USER_TTL_MS) {
    forgetOfflineUser();
    return null;
  }
  return snapshot;
}
async function resolveBootUser(supabase2) {
  var _a;
  const { data, error } = await supabase2.auth.getSession();
  const user = ((_a = data == null ? void 0 : data.session) == null ? void 0 : _a.user) || null;
  if (user) {
    rememberOfflineUser(user);
    return { user, offline: false };
  }
  if (!error && navigator.onLine) return { user: null, offline: false };
  const saved = readOfflineUser();
  if (!saved) return { user: null, offline: false, error };
  if (navigator.onLine && !isNetworkError(error) && !isServiceRestrictedError(error)) {
    return { user: null, offline: false, error };
  }
  if (isServiceRestrictedError(error)) noteServiceRestricted();
  return { user: saved, offline: true, error };
}
const supabaseUrl = "https://pbljfmmliwhhxjqgmrns.supabase.co" == null ? void 0 : "https://pbljfmmliwhhxjqgmrns.supabase.co".trim();
const supabaseKey = "sb_publishable_2N4LicVxJjJFPQlXsdVgSA_Plv2nisk" == null ? void 0 : "sb_publishable_2N4LicVxJjJFPQlXsdVgSA_Plv2nisk".trim();
if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Supabase configuration is missing. Copy .env.example to .env, add your Supabase Project URL and publishable key, then restart the app."
  );
}
if (/your-project|your-supabase-publishable-key|\.\.\./i.test("".concat(supabaseUrl, " ").concat(supabaseKey))) {
  throw new Error(
    "Supabase is still using example placeholders. Put the real Project URL and publishable (or anon) key from Supabase Settings → API in .env, then rebuild the app."
  );
}
try {
  const parsedUrl = new URL(supabaseUrl);
  if (parsedUrl.protocol !== "https:" || !parsedUrl.hostname.endsWith(".supabase.co")) {
    throw new Error("Invalid Supabase project URL.");
  }
} catch (e) {
  throw new Error(
    "Your Supabase URL is invalid. Copy the Project URL from your Supabase dashboard."
  );
}
const quotaAwareFetch = async (input, init) => {
  const response = await globalThis.fetch(input, init);
  if (response.status === 402) noteServiceRestricted();
  return response;
};
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  },
  global: { fetch: quotaAwareFetch }
});
let lastRecoveryCheck = 0;
let recoveryCheckInFlight = false;
window.addEventListener("campus-connect:service-restricted", () => {
  lastRecoveryCheck = Date.now();
});
async function checkServiceRecovery() {
  if (!isServiceRestrictedMode() || !navigator.onLine || document.visibilityState !== "visible" || recoveryCheckInFlight || Date.now() - lastRecoveryCheck < 5 * 60 * 1e3) return;
  recoveryCheckInFlight = true;
  lastRecoveryCheck = Date.now();
  try {
    const { error } = await supabase.from("posts").select("id", { head: true }).limit(1);
    if (!error) noteServiceRestored();
  } catch (e) {
  } finally {
    recoveryCheckInFlight = false;
  }
}
window.setInterval(() => void checkServiceRecovery(), 6e4);
window.addEventListener("online", () => void checkServiceRecovery());
document.addEventListener("visibilitychange", () => void checkServiceRecovery());
let sessionRefreshInFlight = null;
let lastSessionRefreshAt = 0;
async function refreshSessionIfNeeded(force = false) {
  if (!navigator.onLine || sessionRefreshInFlight) return sessionRefreshInFlight;
  if (Date.now() - lastSessionRefreshAt < 15e3) return;
  sessionRefreshInFlight = (async () => {
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error || !(data == null ? void 0 : data.session)) return;
      const expiresAt = Number(data.session.expires_at || 0) * 1e3;
      if (!force && expiresAt && expiresAt - Date.now() > 2 * 60 * 1e3) return;
      lastSessionRefreshAt = Date.now();
      const { error: refreshError } = await supabase.auth.refreshSession();
      if (refreshError) {
        console.warn("Campus Connect could not refresh the session yet:", refreshError.message);
      }
    } catch (error) {
      console.warn("Campus Connect could not refresh the session yet:", error);
    } finally {
      sessionRefreshInFlight = null;
    }
  })();
  return sessionRefreshInFlight;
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
  App.addListener("appStateChange", ({ isActive }) => {
    if (isActive) void refreshSessionIfNeeded(true);
  }).catch((error) => {
    console.warn("Campus Connect could not register its session resume handler:", error);
  });
  App.addListener("appUrlOpen", async ({ url }) => {
    const callback = new URL(url);
    const configuredPublicHost = (() => {
      try {
        return new URL("https://joakim-12.github.io").hostname;
      } catch (e) {
        return "";
      }
    })();
    const acceptedHosts = new Set([
      configuredPublicHost,
      "joincampusconnect.co.ke",
      "www.joincampusconnect.co.ke"
    ].filter(Boolean));
    if (["http:", "https:"].includes(callback.protocol) && acceptedHosts.has(callback.hostname)) {
      const destination = "".concat(callback.pathname).concat(callback.search).concat(callback.hash);
      const current = "".concat(window.location.pathname).concat(window.location.search).concat(window.location.hash);
      if (destination !== current) window.location.replace(destination);
      return;
    }
    const code = callback.searchParams.get("code");
    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) {
        console.error("Campus Connect could not complete native sign-in:", error);
      }
      return;
    }
    const callbackParams = new URLSearchParams(callback.hash.slice(1));
    const accessToken = callbackParams.get("access_token");
    const refreshToken = callbackParams.get("refresh_token");
    if (accessToken && refreshToken) {
      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken
      });
      if (error) {
        console.error("Campus Connect could not complete native sign-in:", error);
      }
    } else if (callbackParams.has("error_description")) {
      console.error(
        "Campus Connect native sign-in failed:",
        callbackParams.get("error_description")
      );
    }
  }).catch((error) => {
    console.error("Campus Connect could not register its native sign-in handler:", error);
  });
}
console.info("Campus Connect: Supabase client initialized successfully.");
const supabase$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getAuthRedirectUrl,
  supabase,
  supabaseKey,
  supabaseUrl
}, Symbol.toStringTag, { value: "Module" }));
export {
  App as A,
  Capacitor as C,
  WebPlugin as W,
  registerPlugin as a,
  rememberOfflineUser as b,
  isServiceRestrictedError as c,
  isNetworkError as d,
  readOfflineUser as e,
  forgetOfflineUser as f,
  index as g,
  supabase$1 as h,
  isServiceRestrictedMode as i,
  resolveBootUser as r,
  supabase as s
};

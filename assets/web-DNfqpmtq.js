import { W as WebPlugin } from "./supabase-D6o4bOde.js";
import { C as BiometryType, D as AuthenticationStrength } from "./chat-organize-bRdRge5-.js";
import "./index-1ExBtk0x.js";
import "./preload-helper-BsroaPdf.js";
import "./offline-banner-WF-gBRW1.js";
import "./profile-identity-DicoBvRH.js";
class NativeBiometricWeb extends WebPlugin {
  constructor() {
    super();
    this.credentialStore = /* @__PURE__ */ new Map();
    this.dataStore = /* @__PURE__ */ new Map();
  }
  isAvailable() {
    return Promise.resolve({
      isAvailable: true,
      authenticationStrength: AuthenticationStrength.STRONG,
      biometryType: BiometryType.TOUCH_ID,
      deviceIsSecure: true,
      strongBiometryIsAvailable: true
    });
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async addListener(_eventName, _listener) {
    return {
      remove: async () => {
      }
    };
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  verifyIdentity(_options) {
    console.log("verifyIdentity (dummy implementation)");
    return Promise.resolve();
  }
  getCredentials(_options) {
    console.log("getCredentials (dummy implementation)", { server: _options.server });
    const credentials = this.credentialStore.get(_options.server);
    if (!credentials) {
      throw new Error("No credentials found for the specified server");
    }
    return Promise.resolve(credentials);
  }
  getSecureCredentials(_options) {
    console.log("getSecureCredentials (dummy implementation)", { server: _options.server });
    const credentials = this.credentialStore.get(_options.server);
    if (!credentials) {
      throw new Error("No credentials found for the specified server");
    }
    return Promise.resolve(credentials);
  }
  setCredentials(_options) {
    console.log("setCredentials (dummy implementation)", { server: _options.server });
    this.credentialStore.set(_options.server, {
      username: _options.username,
      password: _options.password
    });
    return Promise.resolve();
  }
  deleteCredentials(_options) {
    console.log("deleteCredentials (dummy implementation)", { server: _options.server });
    this.credentialStore.delete(_options.server);
    return Promise.resolve();
  }
  isCredentialsSaved(_options) {
    console.log("isCredentialsSaved (dummy implementation)", { server: _options.server });
    return Promise.resolve({ isSaved: this.credentialStore.has(_options.server) });
  }
  setData(_options) {
    console.log("setData (dummy implementation)", { key: _options.key });
    this.dataStore.set(_options.key, _options.value);
    return Promise.resolve();
  }
  getData(_options) {
    console.log("getData (dummy implementation)", { key: _options.key });
    const value = this.dataStore.get(_options.key);
    if (value === void 0) {
      throw new Error("No data found for the specified key");
    }
    return Promise.resolve({ value });
  }
  getSecureData(_options) {
    console.log("getSecureData (dummy implementation)", { key: _options.key });
    const value = this.dataStore.get(_options.key);
    if (value === void 0) {
      throw new Error("No protected data found for the specified key");
    }
    return Promise.resolve({ value });
  }
  deleteData(_options) {
    console.log("deleteData (dummy implementation)", { key: _options.key });
    this.dataStore.delete(_options.key);
    return Promise.resolve();
  }
  isDataSaved(_options) {
    console.log("isDataSaved (dummy implementation)", { key: _options.key });
    return Promise.resolve({ isSaved: this.dataStore.has(_options.key) });
  }
  async getPluginVersion() {
    return { version: "web" };
  }
}
export {
  NativeBiometricWeb
};

const DB_NAME = "campus-connect-offline";
const STORE = "snapshots";
let dbPromise = null;
function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is not available on this device."));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "key" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("IndexedDB could not be opened."));
    request.onblocked = () => reject(new Error("IndexedDB is blocked by another tab."));
  }).catch((error) => {
    console.warn("Offline storage is unavailable:", error);
    dbPromise = null;
    return null;
  });
  return dbPromise;
}
function run(mode, action) {
  return openDb().then((db) => {
    if (!db) return null;
    return new Promise((resolve) => {
      let settled = false;
      const done = (value) => {
        if (settled) return;
        settled = true;
        resolve(value);
      };
      try {
        const transaction = db.transaction(STORE, mode);
        const request = action(transaction.objectStore(STORE));
        transaction.oncomplete = () => done(request ? request.result : null);
        transaction.onerror = () => done(null);
        transaction.onabort = () => done(null);
      } catch (error) {
        console.warn("Offline storage write failed:", error);
        done(null);
      }
    });
  });
}
function saveSnapshot(key, value) {
  if (!key || value === void 0) return Promise.resolve(false);
  return run("readwrite", (store) => store.put({ key, savedAt: Date.now(), value })).then((result) => result !== null);
}
function readSnapshot(key) {
  if (!key) return Promise.resolve(null);
  return run("readonly", (store) => store.get(key)).then((entry) => {
    if (!entry || typeof entry.value === "undefined") return null;
    return entry.value;
  });
}
function clearSnapshot(key) {
  if (!key) return Promise.resolve(false);
  return run("readwrite", (store) => store.delete(key)).then(() => true);
}
function clearUserSnapshots(userId) {
  if (!userId) return Promise.resolve(false);
  const prefix = "".concat(userId, ":");
  return run("readwrite", (store) => {
    const request = store.getAllKeys();
    request.onsuccess = () => {
      for (const key of request.result || []) {
        if (String(key).startsWith(prefix)) store.delete(key);
      }
    };
    return request;
  }).then(() => true);
}
function snapshotKey(userId, name) {
  return userId ? "".concat(userId, ":").concat(name) : name;
}
export {
  saveSnapshot as a,
  clearSnapshot as b,
  clearUserSnapshots as c,
  readSnapshot as r,
  snapshotKey as s
};

;
(function () {
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  System.register([], function (exports, module) {
    'use strict';

    return {
      execute: function execute() {
        exports({
          a: saveSnapshot,
          b: clearSnapshot,
          c: clearUserSnapshots,
          r: readSnapshot,
          s: snapshotKey
        });

        /* Local storage holds a few chat snapshots and the signed-in user, but it is
           small and shared, and a feed with photos, comments and author names is not a
           few bytes. Snapshots of what a student already loaded therefore go into
           IndexedDB, which has room for them and survives a build being installed over
           the old one. Everything here fails quietly: a browser that refuses IndexedDB
           (private mode) still gets a working app, just without offline content. */

        var DB_NAME = "campus-connect-offline";
        var STORE = "snapshots";
        var dbPromise = null;
        function openDb() {
          if (dbPromise) return dbPromise;
          dbPromise = new Promise((resolve, reject) => {
            if (typeof indexedDB === "undefined") {
              reject(new Error("IndexedDB is not available on this device."));
              return;
            }
            var request = indexedDB.open(DB_NAME, 1);
            request.onupgradeneeded = () => {
              var db = request.result;
              if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, {
                keyPath: "key"
              });
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error || new Error("IndexedDB could not be opened."));
            request.onblocked = () => reject(new Error("IndexedDB is blocked by another tab."));
          }).catch(error => {
            console.warn("Offline storage is unavailable:", error);
            dbPromise = null;
            return null;
          });
          return dbPromise;
        }
        function run(mode, action) {
          return openDb().then(db => {
            if (!db) return null;
            return new Promise(resolve => {
              var settled = false;
              var done = value => {
                if (settled) return;
                settled = true;
                resolve(value);
              };
              try {
                var transaction = db.transaction(STORE, mode);
                var request = action(transaction.objectStore(STORE));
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
          if (!key || value === undefined) return Promise.resolve(false);
          return run("readwrite", store => store.put({
            key,
            savedAt: Date.now(),
            value
          })).then(result => result !== null);
        }
        function readSnapshot(key) {
          if (!key) return Promise.resolve(null);
          return run("readonly", store => store.get(key)).then(entry => {
            if (!entry || typeof entry.value === "undefined") return null;
            return entry.value;
          });
        }
        function clearSnapshot(key) {
          if (!key) return Promise.resolve(false);
          return run("readwrite", store => store.delete(key)).then(() => true);
        }

        /* Signing out must not leave the next person on this phone reading somebody
           else's feed, so every key belonging to one account goes with the session. */
        function clearUserSnapshots(userId) {
          if (!userId) return Promise.resolve(false);
          var prefix = `${userId}:`;
          return run("readwrite", store => {
            var request = store.getAllKeys();
            request.onsuccess = () => {
              var _iterator = _createForOfIteratorHelper(request.result || []),
                _step;
              try {
                for (_iterator.s(); !(_step = _iterator.n()).done;) {
                  var key = _step.value;
                  if (String(key).startsWith(prefix)) store.delete(key);
                }
              } catch (err) {
                _iterator.e(err);
              } finally {
                _iterator.f();
              }
            };
            return request;
          }).then(() => true);
        }
        function snapshotKey(userId, name) {
          return userId ? `${userId}:${name}` : name;
        }
      }
    };
  });
})();

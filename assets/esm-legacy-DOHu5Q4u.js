;
(function () {
  var _excluded = ["classWorkerURL"];
  function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
  function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
  function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
  function _classPrivateFieldInitSpec(e, t, a) { _checkPrivateRedeclaration(e, t), t.set(e, a); }
  function _checkPrivateRedeclaration(e, t) { if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object"); }
  function _classPrivateFieldSet(s, a, r) { return s.set(_assertClassBrand(s, a), r), r; }
  function _classPrivateFieldGet(s, a) { return s.get(_assertClassBrand(s, a)); }
  function _assertClassBrand(e, t, n) { if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n; throw new TypeError("Private element is not present on this object"); }
  System.register([], function (exports, module) {
    'use strict';

    return {
      execute: function execute() {
        var FFMessageType;
        (function (FFMessageType) {
          FFMessageType["LOAD"] = "LOAD";
          FFMessageType["EXEC"] = "EXEC";
          FFMessageType["FFPROBE"] = "FFPROBE";
          FFMessageType["WRITE_FILE"] = "WRITE_FILE";
          FFMessageType["READ_FILE"] = "READ_FILE";
          FFMessageType["DELETE_FILE"] = "DELETE_FILE";
          FFMessageType["RENAME"] = "RENAME";
          FFMessageType["CREATE_DIR"] = "CREATE_DIR";
          FFMessageType["LIST_DIR"] = "LIST_DIR";
          FFMessageType["DELETE_DIR"] = "DELETE_DIR";
          FFMessageType["ERROR"] = "ERROR";
          FFMessageType["DOWNLOAD"] = "DOWNLOAD";
          FFMessageType["PROGRESS"] = "PROGRESS";
          FFMessageType["LOG"] = "LOG";
          FFMessageType["MOUNT"] = "MOUNT";
          FFMessageType["UNMOUNT"] = "UNMOUNT";
        })(FFMessageType || (FFMessageType = {}));

        /**
         * Generate an unique message ID.
         */
        var getMessageID = (() => {
          var messageID = 0;
          return () => messageID++;
        })();
        var ERROR_NOT_LOADED = new Error("ffmpeg is not loaded, call `await ffmpeg.load()` first");
        var ERROR_TERMINATED = new Error("called FFmpeg.terminate()");

        /**
         * Provides APIs to interact with ffmpeg web worker.
         *
         * @example
         * ```ts
         * const ffmpeg = new FFmpeg();
         * ```
         */
        var _worker = /*#__PURE__*/new WeakMap();
        var _resolves = /*#__PURE__*/new WeakMap();
        var _rejects = /*#__PURE__*/new WeakMap();
        var _logEventCallbacks = /*#__PURE__*/new WeakMap();
        var _progressEventCallbacks = /*#__PURE__*/new WeakMap();
        var _registerHandlers = /*#__PURE__*/new WeakMap();
        var _send = /*#__PURE__*/new WeakMap();
        class FFmpeg {
          constructor() {
            _classPrivateFieldInitSpec(this, _worker, null);
            /**
             * #resolves and #rejects tracks Promise resolves and rejects to
             * be called when we receive message from web worker.
             */
            _classPrivateFieldInitSpec(this, _resolves, {});
            _classPrivateFieldInitSpec(this, _rejects, {});
            _classPrivateFieldInitSpec(this, _logEventCallbacks, []);
            _classPrivateFieldInitSpec(this, _progressEventCallbacks, []);
            _defineProperty(this, "loaded", false);
            /**
             * register worker message event handlers.
             */
            _classPrivateFieldInitSpec(this, _registerHandlers, () => {
              if (_classPrivateFieldGet(_worker, this)) {
                _classPrivateFieldGet(_worker, this).onmessage = ({
                  data: {
                    id,
                    type,
                    data
                  }
                }) => {
                  switch (type) {
                    case FFMessageType.LOAD:
                      this.loaded = true;
                      _classPrivateFieldGet(_resolves, this)[id](data);
                      break;
                    case FFMessageType.MOUNT:
                    case FFMessageType.UNMOUNT:
                    case FFMessageType.EXEC:
                    case FFMessageType.FFPROBE:
                    case FFMessageType.WRITE_FILE:
                    case FFMessageType.READ_FILE:
                    case FFMessageType.DELETE_FILE:
                    case FFMessageType.RENAME:
                    case FFMessageType.CREATE_DIR:
                    case FFMessageType.LIST_DIR:
                    case FFMessageType.DELETE_DIR:
                      _classPrivateFieldGet(_resolves, this)[id](data);
                      break;
                    case FFMessageType.LOG:
                      _classPrivateFieldGet(_logEventCallbacks, this).forEach(f => f(data));
                      break;
                    case FFMessageType.PROGRESS:
                      _classPrivateFieldGet(_progressEventCallbacks, this).forEach(f => f(data));
                      break;
                    case FFMessageType.ERROR:
                      _classPrivateFieldGet(_rejects, this)[id](data);
                      break;
                  }
                  delete _classPrivateFieldGet(_resolves, this)[id];
                  delete _classPrivateFieldGet(_rejects, this)[id];
                };
              }
            });
            /**
             * Generic function to send messages to web worker.
             */
            _classPrivateFieldInitSpec(this, _send, ({
              type,
              data
            }, trans = [], signal) => {
              if (!_classPrivateFieldGet(_worker, this)) {
                return Promise.reject(ERROR_NOT_LOADED);
              }
              return new Promise((resolve, reject) => {
                var id = getMessageID();
                _classPrivateFieldGet(_worker, this) && _classPrivateFieldGet(_worker, this).postMessage({
                  id,
                  type,
                  data
                }, trans);
                _classPrivateFieldGet(_resolves, this)[id] = resolve;
                _classPrivateFieldGet(_rejects, this)[id] = reject;
                signal === null || signal === void 0 || signal.addEventListener("abort", () => {
                  reject(new DOMException(`Message # ${id} was aborted`, "AbortError"));
                }, {
                  once: true
                });
              });
            });
            /**
             * Loads ffmpeg-core inside web worker. It is required to call this method first
             * as it initializes WebAssembly and other essential variables.
             *
             * @category FFmpeg
             * @returns `true` if ffmpeg core is loaded for the first time.
             */
            _defineProperty(this, "load", (_ref = {}, {
              signal
            } = {}) => {
              var classWorkerURL = _ref.classWorkerURL,
                config = _objectWithoutProperties(_ref, _excluded);
              if (!_classPrivateFieldGet(_worker, this)) {
                _classPrivateFieldSet(_worker, this, classWorkerURL ? new Worker(new URL(classWorkerURL, module.meta.url), {
                  type: "module"
                }) :
                // We need to duplicated the code here to enable webpack
                // to bundle worekr.js here.
                new Worker(new URL(/* @vite-ignore */"/assets/worker-DKlEsc0Y.js", module.meta.url), {
                  type: "module"
                }));
                _classPrivateFieldGet(_registerHandlers, this).call(this);
              }
              return _classPrivateFieldGet(_send, this).call(this, {
                type: FFMessageType.LOAD,
                data: config
              }, undefined, signal);
            });
            /**
             * Execute ffmpeg command.
             *
             * @remarks
             * To avoid common I/O issues, ["-nostdin", "-y"] are prepended to the args
             * by default.
             *
             * @example
             * ```ts
             * const ffmpeg = new FFmpeg();
             * await ffmpeg.load();
             * await ffmpeg.writeFile("video.avi", ...);
             * // ffmpeg -i video.avi video.mp4
             * await ffmpeg.exec(["-i", "video.avi", "video.mp4"]);
             * const data = ffmpeg.readFile("video.mp4");
             * ```
             *
             * @returns `0` if no error, `!= 0` if timeout (1) or error.
             * @category FFmpeg
             */
            _defineProperty(this, "exec", (/** ffmpeg command line args */
            args,
            /**
             * milliseconds to wait before stopping the command execution.
             *
             * @defaultValue -1
             */
            timeout = -1, {
              signal
            } = {}) => _classPrivateFieldGet(_send, this).call(this, {
              type: FFMessageType.EXEC,
              data: {
                args,
                timeout
              }
            }, undefined, signal));
            /**
             * Execute ffprobe command.
             *
             * @example
             * ```ts
             * const ffmpeg = new FFmpeg();
             * await ffmpeg.load();
             * await ffmpeg.writeFile("video.avi", ...);
             * // Getting duration of a video in seconds: ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 video.avi -o output.txt
             * await ffmpeg.ffprobe(["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", "video.avi", "-o", "output.txt"]);
             * const data = ffmpeg.readFile("output.txt");
             * ```
             *
             * @returns `0` if no error, `!= 0` if timeout (1) or error.
             * @category FFmpeg
             */
            _defineProperty(this, "ffprobe", (/** ffprobe command line args */
            args,
            /**
             * milliseconds to wait before stopping the command execution.
             *
             * @defaultValue -1
             */
            timeout = -1, {
              signal
            } = {}) => _classPrivateFieldGet(_send, this).call(this, {
              type: FFMessageType.FFPROBE,
              data: {
                args,
                timeout
              }
            }, undefined, signal));
            /**
             * Terminate all ongoing API calls and terminate web worker.
             * `FFmpeg.load()` must be called again before calling any other APIs.
             *
             * @category FFmpeg
             */
            _defineProperty(this, "terminate", () => {
              var ids = Object.keys(_classPrivateFieldGet(_rejects, this));
              // rejects all incomplete Promises.
              for (var _i = 0, _ids = ids; _i < _ids.length; _i++) {
                var id = _ids[_i];
                _classPrivateFieldGet(_rejects, this)[id](ERROR_TERMINATED);
                delete _classPrivateFieldGet(_rejects, this)[id];
                delete _classPrivateFieldGet(_resolves, this)[id];
              }
              if (_classPrivateFieldGet(_worker, this)) {
                _classPrivateFieldGet(_worker, this).terminate();
                _classPrivateFieldSet(_worker, this, null);
                this.loaded = false;
              }
            });
            /**
             * Write data to ffmpeg.wasm.
             *
             * @example
             * ```ts
             * const ffmpeg = new FFmpeg();
             * await ffmpeg.load();
             * await ffmpeg.writeFile("video.avi", await fetchFile("../video.avi"));
             * await ffmpeg.writeFile("text.txt", "hello world");
             * ```
             *
             * @category File System
             */
            _defineProperty(this, "writeFile", (path, data, {
              signal
            } = {}) => {
              var trans = [];
              if (data instanceof Uint8Array) {
                trans.push(data.buffer);
              }
              return _classPrivateFieldGet(_send, this).call(this, {
                type: FFMessageType.WRITE_FILE,
                data: {
                  path,
                  data
                }
              }, trans, signal);
            });
            _defineProperty(this, "mount", (fsType, options, mountPoint) => {
              var trans = [];
              return _classPrivateFieldGet(_send, this).call(this, {
                type: FFMessageType.MOUNT,
                data: {
                  fsType,
                  options,
                  mountPoint
                }
              }, trans);
            });
            _defineProperty(this, "unmount", mountPoint => {
              var trans = [];
              return _classPrivateFieldGet(_send, this).call(this, {
                type: FFMessageType.UNMOUNT,
                data: {
                  mountPoint
                }
              }, trans);
            });
            /**
             * Read data from ffmpeg.wasm.
             *
             * @example
             * ```ts
             * const ffmpeg = new FFmpeg();
             * await ffmpeg.load();
             * const data = await ffmpeg.readFile("video.mp4");
             * ```
             *
             * @category File System
             */
            _defineProperty(this, "readFile", (path,
            /**
             * File content encoding, supports two encodings:
             * - utf8: read file as text file, return data in string type.
             * - binary: read file as binary file, return data in Uint8Array type.
             *
             * @defaultValue binary
             */
            encoding = "binary", {
              signal
            } = {}) => _classPrivateFieldGet(_send, this).call(this, {
              type: FFMessageType.READ_FILE,
              data: {
                path,
                encoding
              }
            }, undefined, signal));
            /**
             * Delete a file.
             *
             * @category File System
             */
            _defineProperty(this, "deleteFile", (path, {
              signal
            } = {}) => _classPrivateFieldGet(_send, this).call(this, {
              type: FFMessageType.DELETE_FILE,
              data: {
                path
              }
            }, undefined, signal));
            /**
             * Rename a file or directory.
             *
             * @category File System
             */
            _defineProperty(this, "rename", (oldPath, newPath, {
              signal
            } = {}) => _classPrivateFieldGet(_send, this).call(this, {
              type: FFMessageType.RENAME,
              data: {
                oldPath,
                newPath
              }
            }, undefined, signal));
            /**
             * Create a directory.
             *
             * @category File System
             */
            _defineProperty(this, "createDir", (path, {
              signal
            } = {}) => _classPrivateFieldGet(_send, this).call(this, {
              type: FFMessageType.CREATE_DIR,
              data: {
                path
              }
            }, undefined, signal));
            /**
             * List directory contents.
             *
             * @category File System
             */
            _defineProperty(this, "listDir", (path, {
              signal
            } = {}) => _classPrivateFieldGet(_send, this).call(this, {
              type: FFMessageType.LIST_DIR,
              data: {
                path
              }
            }, undefined, signal));
            /**
             * Delete an empty directory.
             *
             * @category File System
             */
            _defineProperty(this, "deleteDir", (path, {
              signal
            } = {}) => _classPrivateFieldGet(_send, this).call(this, {
              type: FFMessageType.DELETE_DIR,
              data: {
                path
              }
            }, undefined, signal));
          }
          on(event, callback) {
            if (event === "log") {
              _classPrivateFieldGet(_logEventCallbacks, this).push(callback);
            } else if (event === "progress") {
              _classPrivateFieldGet(_progressEventCallbacks, this).push(callback);
            }
          }
          off(event, callback) {
            if (event === "log") {
              _classPrivateFieldSet(_logEventCallbacks, this, _classPrivateFieldGet(_logEventCallbacks, this).filter(f => f !== callback));
            } else if (event === "progress") {
              _classPrivateFieldSet(_progressEventCallbacks, this, _classPrivateFieldGet(_progressEventCallbacks, this).filter(f => f !== callback));
            }
          }
        }
        exports("FFmpeg", FFmpeg);
        var FFFSType;
        exports("FFFSType", FFFSType);
        (function (FFFSType) {
          FFFSType["MEMFS"] = "MEMFS";
          FFFSType["NODEFS"] = "NODEFS";
          FFFSType["NODERAWFS"] = "NODERAWFS";
          FFFSType["IDBFS"] = "IDBFS";
          FFFSType["WORKERFS"] = "WORKERFS";
          FFFSType["PROXYFS"] = "PROXYFS";
        })(FFFSType || exports("FFFSType", FFFSType = {}));
      }
    };
  });
})();

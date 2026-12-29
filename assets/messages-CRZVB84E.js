const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/found-items-Cqp0YZpq.js","assets/preload-helper-BsroaPdf.js","assets/offline-store-DjoQFWCz.js","assets/promotions-CMFgdSVI.js","assets/supabase-D6o4bOde.js","assets/index-1ExBtk0x.js","assets/media-Bc4h7MV7.js","assets/_commonjsHelpers-DWwsNxpa.js","assets/video-convert-MXT8gnJH.js"])))=>i.map(i=>d[i]);
var _a;
import { _ as __vitePreload } from "./preload-helper-BsroaPdf.js";
import { t as translate, f as showSetupCard, i as installVitePreloadRecovery, a as initializeLanguageSelector, b as initializeAppInstallation, g as initializeAppSharing, k as copyLink, c as initializeTheme, d as toggleThemeMode, s as setOfflineBanner } from "./offline-banner-WF-gBRW1.js";
import { E as query, F as limit, G as where, H as collection, I as getDocs, J as onSnapshot, K as isFirebaseConfigured, L as firebaseAuth, M as firestore, N as firebaseStorage, O as firebaseConfigError, P as getDoc, Q as doc, T as Timestamp, R as runTransaction, S as addDoc, U as updateDoc, V as serverTimestamp, e as callWatchListening, W as refreshCallWatchListening, X as callWatchAnswerTarget, Y as callWatchRing, Z as callWatchRingStop, _ as holdCallWatch, $ as setCallWatchActive, a0 as announceFirebasePush, x as announcePush, a1 as createIdentityLock, i as installProfilePhotoViewer, a as initializeSettingsMenus, a2 as mirrorClass, a3 as createChatOrganize, s as setMessageBadge, a4 as applyCallWatchFix, b as buildInviteUrl, u as shareMyInvite, a5 as callWatchRow, a6 as readCallWatchState, a7 as addGroupMembers, a8 as createGroup, a9 as isMissingGroupObjects, aa as dismissMessageAlert, ab as getCachedConversationMessages, ac as getCachedCommunityMessages, ad as markGroupRead, w as confirmContentWarning, A as initializeAppLock, ae as askNotificationPermission, h as startCallWatch, r as registerPush, af as notifyIncomingMessage, m as markCallWatchPush, ag as watchNotificationChatTap, B as callWatchLaunchTarget, l as canonicalPhone, ah as samePhone, ai as readCallWatchCrash, aj as loadGroupMembers, v as loadGroups, ak as MAX_GROUP_MEMBERS, al as cacheConversationMessages, am as cacheCommunityMessages, an as clearMessageAlerts, ao as getCachedChatDirectory, ap as cacheChatDirectory, aq as callWatchMissedCalls, ar as readInviteParams, as as clearInviteParams, p as playMessageTone, o as openInPhonePlayer, at as callWatchClearMissed, t as renderInviteQr, au as forgetPush, av as stopCallWatch, k as clearUserChatCache, aw as clearUserChatFlags } from "./chat-organize-bRdRge5-.js";
import { C as Capacitor, a as registerPlugin, A as App, r as resolveBootUser, i as isServiceRestrictedMode, d as isNetworkError, c as isServiceRestrictedError, f as forgetOfflineUser } from "./supabase-D6o4bOde.js";
import { resolveCampusMediaUrl } from "./media-Bc4h7MV7.js";
import { saveMediaToGallery } from "./media-save-iVrOlR7-.js";
import { stopVoicePlayback, isImageUrl, isVideoUrl, isVoiceUrl, createVoicePlayer, onMediaFailure, onMediaStall, paintFirstFrame, onAudioOnlyVideo, replaceWithVoicePlayer } from "./voice-player-Tjf0S92J.js";
import { i as isMissingSchemaObject, a as appendRoleBadge, m as memberDisplayName, s as setMemberAvatar, n as noteMissingRoleColumn, c as roleColumn } from "./profile-identity-DicoBvRH.js";
import { e as ensureStaffAccess } from "./staff-verification-6eymyzkz.js";
import { s as sendMembersToBulletin } from "./member-view-CaP-k-ni.js";
import { c as clearUserSnapshots } from "./offline-store-DjoQFWCz.js";
import "./index-1ExBtk0x.js";
import "./_commonjsHelpers-DWwsNxpa.js";
const LEGACY_HOST = "pbljfmmliwhhxjqgmrns.supabase.co";
const TYPES = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
  mp4: "video/mp4",
  mov: "video/quicktime",
  m4v: "video/mp4",
  heic: "image/heic",
  webm: "video/webm",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  ogg: "audio/ogg",
  wav: "audio/wav",
  pdf: "application/pdf"
};
function legacyMediaStoragePath(value) {
  if (typeof value !== "string") return "";
  if (value.startsWith("private-media:")) {
    const object = value.slice("private-media:".length);
    if (!object || object.split("/").some((part) => !part || part === "." || part === ".." || part.includes("\\"))) return "";
    return "legacy-media/campus-private-media/".concat(object);
  }
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.hostname !== LEGACY_HOST) return "";
    const match = url.pathname.match(/^\/storage\/v1\/object\/(?:public|sign|authenticated)\/([^/]+)\/(.+)$/);
    if (!match) return "";
    const bucket = decodeURIComponent(match[1]);
    const object = match[2].split("/").map(decodeURIComponent).join("/");
    if (!bucket || !object || bucket.includes("/") || object.split("/").some((part) => !part || part === "." || part === "..")) return "";
    return "legacy-media/".concat(bucket, "/").concat(object);
  } catch (e) {
    return "";
  }
}
function normalizeFirebaseMedia(item) {
  var _a2;
  if (!item || typeof item !== "object" || Array.isArray(item) || item.storagePath) return item;
  const storagePath = legacyMediaStoragePath(item.url);
  if (!storagePath) return item;
  const fileName = storagePath.split("/").at(-1);
  const extension = (_a2 = fileName == null ? void 0 : fileName.split(".").at(-1)) == null ? void 0 : _a2.toLowerCase();
  const inferredType = extension === "webm" && /voice-message/i.test(fileName) ? "audio/webm" : TYPES[extension] || "";
  const contentType = item.contentType || inferredType;
  const type = item.type === "video" || contentType.startsWith("video/") ? "video" : item.type === "image" || contentType.startsWith("image/") ? "image" : contentType.startsWith("audio/") ? "audio" : item.type || "";
  return { ...item, storagePath, fileName: item.fileName || fileName, contentType, type };
}
function normalizeFirebaseRecordMedia(record) {
  if (!record || !("media" in record)) return record;
  const media = Array.isArray(record.media) ? record.media.map(normalizeFirebaseMedia) : normalizeFirebaseMedia(record.media);
  return { ...record, media };
}
function requireFirebase() {
  var _a2;
  if (!isFirebaseConfigured || !((_a2 = firebaseAuth) == null ? void 0 : _a2.currentUser) || !firestore || !firebaseStorage) {
    throw new Error(firebaseConfigError || "Sign in to Campus Connect before using Firebase.");
  }
  return { uid: firebaseAuth.currentUser.uid };
}
function asRecord(snapshot) {
  const record = normalizeFirebaseRecordMedia({ id: snapshot.id, ...snapshot.data() });
  if (record.deletedForEveryone === void 0 && record.deleted_for_everyone !== void 0) {
    record.deletedForEveryone = record.deleted_for_everyone === true;
  }
  if (record.deletedBy === void 0 && Array.isArray(record.deleted_by)) record.deletedBy = record.deleted_by;
  if (record.editedAt === void 0 && record.edited_at != null) record.editedAt = record.edited_at;
  if (record.replyTo === void 0 && record.reply_to != null) record.replyTo = record.reply_to;
  if (record.replyPreview === void 0 && record.reply_preview != null) record.replyPreview = record.reply_preview;
  return record;
}
function randomId() {
  var _a2, _b;
  return ((_b = (_a2 = globalThis.crypto) == null ? void 0 : _a2.randomUUID) == null ? void 0 : _b.call(_a2)) || "".concat(Date.now().toString(36), "-").concat(Math.random().toString(36).slice(2, 14));
}
async function getFirebaseProfile(uid) {
  const current = requireFirebase();
  const profileUid = String(uid || current.uid);
  const snapshot = await getDoc(doc(firestore, "users", profileUid));
  return snapshot.exists() ? asRecord(snapshot) : null;
}
async function startFirebaseCall({ callId = randomId(), recipientUid, callType = "audio" } = {}) {
  const { uid: callerUid } = requireFirebase();
  const targetUid = String(recipientUid || "");
  const id = String(callId || "");
  if (!id || id.length > 128 || !/^[\w.-]+$/.test(id)) throw new Error("This call has an invalid ID.");
  if (!targetUid || targetUid === callerUid) throw new Error("Choose another member to call.");
  if (!["audio", "video"].includes(callType)) throw new Error("Choose an audio or video call.");
  const expiresAt = Timestamp.fromMillis(Date.now() + 24 * 60 * 60 * 1e3);
  const callRef = doc(firestore, "callSignals", id);
  await runTransaction(firestore, async (transaction) => {
    var _a2, _b, _c, _d;
    const existing = await transaction.get(callRef);
    if (existing.exists()) {
      const data = existing.data();
      if (!((_a2 = data.participantUids) == null ? void 0 : _a2.includes(callerUid)) || !((_b = data.participantUids) == null ? void 0 : _b.includes(targetUid)) || ((_d = (_c = data.expiresAt) == null ? void 0 : _c.toDate) == null ? void 0 : _d.call(_c)) <= /* @__PURE__ */ new Date()) {
        throw new Error("This call ID is already in use or has expired.");
      }
      return;
    }
    transaction.set(callRef, {
      callerUid,
      recipientUid: targetUid,
      participantUids: [callerUid, targetUid],
      callType,
      status: "ringing",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      expiresAt
    });
  });
  return id;
}
async function updateFirebaseCallStatus(callId, status) {
  requireFirebase();
  if (!["accepted", "rejected", "busy", "cancelled", "ended"].includes(status)) {
    throw new Error("This call status is not supported.");
  }
  await updateDoc(doc(firestore, "callSignals", String(callId)), {
    status,
    updatedAt: serverTimestamp()
  });
}
async function listFirebaseIncomingCalls() {
  const { uid } = requireFirebase();
  const calls = query(
    collection(firestore, "callSignals"),
    where("participantUids", "array-contains", uid),
    limit(100)
  );
  const snapshot = await getDocs(calls);
  const now = Date.now();
  return snapshot.docs.map(asRecord).filter((call) => {
    var _a2, _b;
    return call.recipientUid === uid && call.status === "ringing" && (((_b = (_a2 = call.expiresAt) == null ? void 0 : _a2.toMillis) == null ? void 0 : _b.call(_a2)) || 0) > now;
  }).sort((a, b) => {
    var _a2, _b, _c, _d;
    return (((_b = (_a2 = a.expiresAt) == null ? void 0 : _a2.toMillis) == null ? void 0 : _b.call(_a2)) || 0) - (((_d = (_c = b.expiresAt) == null ? void 0 : _c.toMillis) == null ? void 0 : _d.call(_c)) || 0);
  }).slice(0, 10);
}
async function sendFirebaseCallSignal({ callId, recipientUid, kind, payload = {} } = {}) {
  var _a2, _b;
  const { uid: senderUid } = requireFirebase();
  const allowedKinds = ["offer", "answer", "ice", "end", "reject", "busy"];
  if (!allowedKinds.includes(kind)) throw new Error("This call signal is not supported.");
  const targetUid = String(recipientUid || "");
  if (!targetUid || targetUid === senderUid || !payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("This call signal is invalid.");
  }
  const callSnapshot = await getDoc(doc(firestore, "callSignals", String(callId)));
  if (!callSnapshot.exists()) throw new Error("This call has ended or expired.");
  const call = callSnapshot.data();
  if (!((_a2 = call.participantUids) == null ? void 0 : _a2.includes(senderUid)) || !((_b = call.participantUids) == null ? void 0 : _b.includes(targetUid))) {
    throw new Error("This call does not include the selected member.");
  }
  return addDoc(collection(firestore, "callSignals", String(callId), "events"), {
    senderUid,
    recipientUid: targetUid,
    kind,
    payload,
    createdAt: serverTimestamp(),
    expiresAt: call.expiresAt
  });
}
function asLegacyCallSignal(snapshot) {
  var _a2, _b, _c;
  const signal = snapshot.data();
  return {
    id: snapshot.id,
    call_id: ((_a2 = snapshot.ref.parent.parent) == null ? void 0 : _a2.id) || "",
    sender_id: signal.senderUid,
    recipient_id: signal.recipientUid,
    kind: signal.kind,
    payload: signal.payload || {},
    created_at: ((_c = (_b = signal.createdAt) == null ? void 0 : _b.toDate) == null ? void 0 : _c.call(_b).toISOString()) || ""
  };
}
function subscribeFirebaseIncomingCalls(onChange, onError = console.error) {
  const { uid } = requireFirebase();
  const calls = query(
    collection(firestore, "callSignals"),
    where("participantUids", "array-contains", uid),
    limit(100)
  );
  return onSnapshot(calls, (snapshot) => {
    const now = Date.now();
    const incoming = snapshot.docs.map(asRecord).filter((call) => {
      var _a2, _b;
      return call.recipientUid === uid && call.status === "ringing" && (((_b = (_a2 = call.expiresAt) == null ? void 0 : _a2.toMillis) == null ? void 0 : _b.call(_a2)) || 0) > now;
    }).sort((a, b) => {
      var _a2, _b, _c, _d;
      return (((_b = (_a2 = a.expiresAt) == null ? void 0 : _a2.toMillis) == null ? void 0 : _b.call(_a2)) || 0) - (((_d = (_c = b.expiresAt) == null ? void 0 : _c.toMillis) == null ? void 0 : _d.call(_c)) || 0);
    }).slice(0, 10);
    onChange(incoming, { fromCache: snapshot.metadata.fromCache });
  }, onError);
}
function subscribeFirebaseCallSignals(callId, onChange, onError = console.error, pageSize = 100) {
  const { uid } = requireFirebase();
  const events = collection(firestore, "callSignals", String(callId), "events");
  const safePageSize = Math.max(1, Math.min(Number(pageSize) || 100, 200));
  let sent = [];
  let received = [];
  let fromCache = true;
  let firstReady = false;
  const publish = () => {
    const byId = new Map([...sent, ...received].map((signal) => [signal.id, signal]));
    onChange([...byId.values()].sort((a, b) => Date.parse(a.created_at || "") - Date.parse(b.created_at || "")), { fromCache });
  };
  const onSide = (key) => (snapshot) => {
    if (key === "senderUid") sent = snapshot.docs.map(asLegacyCallSignal);
    else received = snapshot.docs.map(asLegacyCallSignal);
    fromCache = snapshot.metadata.fromCache;
    if (key === "recipientUid") firstReady = true;
    if (firstReady) publish();
  };
  const sentListener = onSnapshot(query(events, where("senderUid", "==", uid), limit(safePageSize)), onSide("senderUid"), onError);
  const receivedListener = onSnapshot(query(events, where("recipientUid", "==", uid), limit(safePageSize)), onSide("recipientUid"), onError);
  return () => {
    sentListener();
    receivedListener();
  };
}
const HEARTBEAT_MS = 2500;
const CLEAR_MS = 4e3;
const TYPING_IDLE_MS = 3500;
const STATES = /* @__PURE__ */ new Set(["typing", "recording"]);
function channelName(one, two) {
  return "chat-activity-".concat([one, two].sort().join("-"));
}
function createChatActivity({ supabase: supabase2, user, peerId: peerId2, onActivity }) {
  let mine = "";
  let theirs = "";
  let channel = null;
  let heartbeat = null;
  let idleTimer = null;
  let expireTimer = null;
  let closed = false;
  function emit() {
    onActivity(theirs, mine);
  }
  function publish(state) {
    if (closed || !channel) return;
    void channel.send({ type: "broadcast", event: "chat-activity", payload: { state } });
  }
  function setMine(state) {
    if (mine === state || closed) return;
    mine = state;
    window.clearInterval(heartbeat);
    heartbeat = null;
    if (state) {
      publish(state);
      heartbeat = window.setInterval(() => publish(state), HEARTBEAT_MS);
    } else {
      publish("");
    }
    emit();
  }
  function receive(state) {
    window.clearTimeout(expireTimer);
    theirs = STATES.has(state) ? state : "";
    if (theirs) {
      expireTimer = window.setTimeout(() => receive(""), CLEAR_MS);
    }
    emit();
  }
  channel = supabase2.channel(channelName(user.id, peerId2)).on("broadcast", { event: "chat-activity" }, ({ payload }) => {
    receive(payload == null ? void 0 : payload.state);
  }).subscribe((status) => {
    if (status !== "SUBSCRIBED") {
      window.clearInterval(heartbeat);
      heartbeat = null;
    }
  });
  return {
    setActivity: setMine,
    // Each keystroke pushes the quiet timer out; typing simply stops when he
    // pauses, sends, or leaves the thread.
    noteTyping() {
      setMine("typing");
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setMine(""), TYPING_IDLE_MS);
    },
    // Leaving a thread: say so out loud, otherwise the other phone keeps the
    // line up until its own expiry. The frame has to go out before the
    // channel is marked closed, or publish() drops it.
    dispose: () => {
      const announceStop = Boolean(mine);
      const live = channel;
      window.clearInterval(heartbeat);
      window.clearTimeout(idleTimer);
      window.clearTimeout(expireTimer);
      closed = true;
      mine = "";
      if (announceStop && live) {
        void live.send({ type: "broadcast", event: "chat-activity", payload: { state: "" } });
      }
      if (live) void supabase2.removeChannel(live);
      channel = null;
    }
  };
}
function activityText(state) {
  if (state === "recording") return "🎤 ".concat(translate("recording a voice message"), "…");
  return "".concat(translate("typing"), "…");
}
const DEVICES = ["audio", "video"];
const DEVICE_NAMES = { audio: "microphone", video: "camera" };
let warm = { audio: null, video: null };
let queueTail = Promise.resolve();
const CALL_AUDIO = {
  echoCancellation: true,
  noiseSuppression: true,
  autoGainControl: true,
  channelCount: 1
};
function audioConstraints() {
  return { audio: { ...CALL_AUDIO } };
}
function micSettings(track) {
  const settings = typeof (track == null ? void 0 : track.getSettings) === "function" ? track.getSettings() || {} : {};
  return {
    echoCancellation: settings.echoCancellation === true,
    noiseSuppression: settings.noiseSuppression === true,
    autoGainControl: settings.autoGainControl === true,
    channelCount: Number(settings.channelCount) || 0
  };
}
async function tuneAudioTrack(track) {
  if (!track || typeof track.applyConstraints !== "function") return track;
  if (micSettings(track).echoCancellation) return track;
  try {
    await track.applyConstraints(CALL_AUDIO);
  } catch (e) {
  }
  return track;
}
function liveTracks(stream, kind) {
  return stream.getTracks().filter((track) => track.kind === kind && track.readyState === "live");
}
function adoptTrack(track) {
  const previous = warm[track.kind];
  warm[track.kind] = track;
  if (previous && previous !== track) previous.stop();
  if (track.kind === "audio") void tuneAudioTrack(track);
}
function stopWarmStream() {
  var _a2;
  for (const kind of DEVICES) {
    (_a2 = warm[kind]) == null ? void 0 : _a2.stop();
    warm[kind] = null;
  }
}
function liveTrack(kind) {
  const track = warm[kind];
  if ((track == null ? void 0 : track.readyState) === "live") return track;
  if (track) warm[kind] = null;
  return null;
}
function borrowCallStream(mode) {
  const audio = liveTrack("audio");
  if (!audio) return null;
  if (mode !== "video") return { mode: "audio", stream: new MediaStream([audio]) };
  const video = liveTrack("video");
  if (!video) return null;
  return { mode: "video", stream: new MediaStream([audio, video]) };
}
function borrowRecordingAudio() {
  const audio = liveTrack("audio");
  return audio ? new MediaStream([audio]) : null;
}
async function grantRecordingAudio() {
  const borrowed = borrowRecordingAudio();
  if (borrowed) return borrowed;
  const audio = await grantDevice("audio");
  return new MediaStream([audio]);
}
function requestMedia(constraints) {
  const next = queueTail.then(() => navigator.mediaDevices.getUserMedia(constraints));
  queueTail = next.then(() => {
  }, () => {
  });
  return next;
}
function tagDevice(error, device) {
  const tagged = error instanceof Error ? error : new Error(String(error));
  try {
    tagged.device = device;
  } catch (e) {
  }
  return tagged;
}
async function grantDevice(kind) {
  const existing = liveTrack(kind);
  if (existing) return existing;
  const constraints = kind === "audio" ? audioConstraints() : { audio: false, video: true };
  let stream;
  try {
    stream = await requestMedia(constraints);
  } catch (error) {
    if (kind !== "audio" || (error == null ? void 0 : error.name) !== "OverconstrainedError") {
      throw tagDevice(error, DEVICE_NAMES[kind]);
    }
    try {
      stream = await requestMedia({ audio: true });
    } catch (retryError) {
      throw tagDevice(retryError, DEVICE_NAMES[kind]);
    }
  }
  const track = liveTracks(stream, kind)[0];
  for (const extra of stream.getTracks()) {
    if (extra !== track) extra.stop();
  }
  if (!track) throw tagDevice(new Error("No usable ".concat(kind, " device.")), DEVICE_NAMES[kind]);
  if (kind === "audio") await tuneAudioTrack(track);
  adoptTrack(track);
  return track;
}
async function grantCallStream(mode) {
  const borrowed = borrowCallStream(mode);
  if (borrowed) return borrowed;
  const audio = await grantDevice("audio");
  if (mode !== "video") return { mode: "audio", stream: new MediaStream([audio]) };
  try {
    const video = await grantDevice("video");
    return { mode: "video", stream: new MediaStream([audio, video]) };
  } catch (error) {
    if (!isPermissionFailure(error) && (error == null ? void 0 : error.name) !== "NotFoundError" && (error == null ? void 0 : error.name) !== "OverconstrainedError") {
      throw error;
    }
    return { mode: "audio", stream: new MediaStream([audio]), cameraBlocked: error };
  }
}
function isPermissionFailure(error) {
  return (error == null ? void 0 : error.name) === "NotAllowedError";
}
function grantCameraTrack() {
  return grantDevice("video");
}
async function acquireWarmStream({ video = true } = {}) {
  await grantDevice("audio");
  if (!video) return "audio";
  try {
    await grantDevice("video");
    return "video";
  } catch (error) {
    if (isPermissionFailure(error) || (error == null ? void 0 : error.name) === "NotFoundError" || (error == null ? void 0 : error.name) === "OverconstrainedError") {
      return "audio";
    }
    throw error;
  }
}
async function probeMedia() {
  const result = {};
  for (const kind of DEVICES) {
    const device = DEVICE_NAMES[kind];
    try {
      const track = await grantDevice(kind);
      result[device] = { ok: true };
      if (kind === "audio") {
        result[device].echoCancellation = micSettings(track).echoCancellation;
      }
    } catch (error) {
      result[device] = { ok: false, name: (error == null ? void 0 : error.name) || "Error" };
    }
  }
  return result;
}
async function grantedAlready() {
  var _a2;
  if (!((_a2 = navigator.permissions) == null ? void 0 : _a2.query)) return false;
  try {
    const checks = await Promise.all([
      navigator.permissions.query({ name: "microphone" }),
      navigator.permissions.query({ name: "camera" })
    ]);
    return checks.every((status) => status.state === "granted");
  } catch (e) {
    return false;
  }
}
window.addEventListener("pagehide", () => {
  stopWarmStream();
});
function permissionHint(error) {
  const device = (error == null ? void 0 : error.device) === "camera" ? "Camera" : (error == null ? void 0 : error.device) === "microphone" ? "Microphone" : "Camera and microphone";
  if ((error == null ? void 0 : error.name) === "NotAllowedError") {
    const where2 = Capacitor.isNativePlatform() ? "Allow ".concat(device, " for Campus Connect in your phone's settings, then try again. The app checks it by itself as soon as you come back.") : "Tap the lock icon left of the address bar, set ".concat(device, " to Allow, then refresh the page.");
    return "".concat(device, " was blocked by this device. ").concat(where2);
  }
  if ((error == null ? void 0 : error.name) === "NotFoundError" || (error == null ? void 0 : error.name) === "OverconstrainedError") {
    return "This device has no usable ".concat(device.toLowerCase(), ".");
  }
  if ((error == null ? void 0 : error.name) === "NotReadableError") {
    return "".concat(device, " is busy in another app. Close calls in other apps, then try again.");
  }
  return (error == null ? void 0 : error.message) || "Unknown error.";
}
function canOpenPhoneSettings(error) {
  return Capacitor.isNativePlatform() && (error == null ? void 0 : error.name) === "NotAllowedError";
}
const MediaPermissions = registerPlugin("MediaPermissions");
const isAndroid = Capacitor.getPlatform() === "android";
async function states() {
  if (!isAndroid) return null;
  try {
    return await MediaPermissions.checkPermissions();
  } catch (e) {
    return null;
  }
}
async function deviceAllowed(kind) {
  const status = await states();
  if (!status) return null;
  return status[kind] === "granted";
}
async function askNativeMedia({ video = false } = {}) {
  if (!isAndroid) return null;
  const permissions = video ? ["microphone", "camera"] : ["microphone"];
  try {
    await MediaPermissions.requestPermissions({ permissions });
  } catch (e) {
  }
  return states();
}
async function openMediaSettings() {
  if (!isAndroid) return false;
  try {
    await MediaPermissions.openSettings();
    return true;
  } catch (e) {
    return false;
  }
}
function watchDevicePermissions(onChange) {
  if (!isAndroid) return () => {
  };
  let last = null;
  let stopped = false;
  const look = async () => {
    const status = await states();
    if (!status || stopped) return;
    if (last && (last.microphone !== status.microphone || last.camera !== status.camera)) {
      onChange(status);
    }
    last = status;
  };
  void look();
  let handle = null;
  App.addListener("resume", () => void look()).then((listener) => {
    if (stopped) listener.remove();
    else handle = listener;
  }).catch(() => {
  });
  return () => {
    stopped = true;
    handle == null ? void 0 : handle.remove();
  };
}
const MAX_ENTRIES = 100;
const CALL_LOG_EVENT = "campus-connect:call-log-updated";
const logKey = (userId) => "campus-connect-call-log:".concat(userId);
const scheduleKey = (userId) => "campus-connect-scheduled-calls:".concat(userId);
function readJson(key, validator) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(validator) : [];
  } catch (e) {
    return [];
  }
}
function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
  }
}
const isEntry = (entry) => Boolean(entry && typeof entry.peerId === "string" && Number.isFinite(Number(entry.at)));
const isScheduled = (item) => Boolean(item && typeof item.id === "string" && typeof item.peerId === "string" && Number.isFinite(Number(item.at)));
function loadCallEntries(userId) {
  if (!userId) return [];
  return readJson(logKey(userId), isEntry).sort((a, b) => Number(b.at) - Number(a.at));
}
function addCallEntry(userId, entry) {
  if (!userId || !(entry == null ? void 0 : entry.peerId)) return;
  const clean = {
    peerId: entry.peerId,
    peerName: entry.peerName || "",
    mode: entry.mode === "video" ? "video" : "voice",
    outcome: entry.outcome || "ended",
    direction: entry.direction === "in" ? "in" : "out",
    at: Number(entry.at) || Date.now(),
    durationMs: Math.max(0, Number(entry.durationMs) || 0)
  };
  const entries = loadCallEntries(userId);
  const last = entries[0];
  if (last && last.peerId === clean.peerId && last.outcome === clean.outcome && Math.abs(last.at - clean.at) < 2e3) return;
  entries.unshift(clean);
  writeJson(logKey(userId), entries.slice(0, MAX_ENTRIES));
  window.dispatchEvent(new CustomEvent(CALL_LOG_EVENT, { detail: clean }));
}
function mergeNativeMisses(userId, misses) {
  if (!userId || !Array.isArray(misses)) return 0;
  const entries = loadCallEntries(userId);
  let added = 0;
  for (const miss of misses) {
    const at = Date.parse(String((miss == null ? void 0 : miss.at) || ""));
    const peerId2 = typeof (miss == null ? void 0 : miss.peer_id) === "string" ? miss.peer_id : "";
    if (!Number.isFinite(at) || !peerId2) continue;
    if (entries.some((entry) => entry.peerId === peerId2 && Math.abs(Number(entry.at) - at) < 5e3)) {
      continue;
    }
    addCallEntry(userId, {
      peerId: peerId2,
      peerName: "",
      mode: miss.mode === "video" ? "video" : "voice",
      outcome: "missed",
      direction: "in",
      at,
      durationMs: 0
    });
    added += 1;
  }
  return added;
}
function clearCallLog(userId) {
  if (!userId) return;
  try {
    localStorage.removeItem(logKey(userId));
  } catch (e) {
  }
  window.dispatchEvent(new CustomEvent(CALL_LOG_EVENT, { detail: { cleared: true } }));
}
function loadScheduledCalls(userId) {
  if (!userId) return [];
  return readJson(scheduleKey(userId), isScheduled).sort((a, b) => Number(a.at) - Number(b.at));
}
function addScheduledCall(userId, item) {
  if (!userId || !(item == null ? void 0 : item.peerId) || !Number.isFinite(Number(item.at))) return null;
  const scheduled = {
    id: crypto.randomUUID(),
    peerId: item.peerId,
    peerName: item.peerName || "",
    mode: item.mode === "video" ? "video" : "voice",
    at: Number(item.at)
  };
  writeJson(scheduleKey(userId), [...loadScheduledCalls(userId), scheduled].sort((a, b) => a.at - b.at));
  window.dispatchEvent(new CustomEvent(CALL_LOG_EVENT, { detail: { scheduled: true } }));
  return scheduled;
}
function removeScheduledCall(userId, id) {
  if (!userId) return;
  writeJson(scheduleKey(userId), loadScheduledCalls(userId).filter((item) => item.id !== id));
  window.dispatchEvent(new CustomEvent(CALL_LOG_EVENT, { detail: { scheduled: true } }));
}
function dueScheduledCalls(userId, now = Date.now()) {
  return loadScheduledCalls(userId).filter((item) => item.at <= now);
}
function groupCallEntries(entries) {
  const groups = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    const key = "".concat(entry.peerId, "|").concat(new Date(Number(entry.at)).toDateString());
    const existing = groups.get(key);
    if (existing) {
      existing.count += 1;
      if (entry.outcome === "missed" && existing.outcome !== "missed") {
        existing.outcome = "missed";
        existing.mode = entry.mode;
      }
    } else {
      groups.set(key, { ...entry, count: 1 });
    }
  }
  return [...groups.values()].sort((a, b) => Number(b.at) - Number(a.at));
}
function callEntriesForPeer(userId, peerId2) {
  return loadCallEntries(userId).filter((entry) => entry.peerId === peerId2).sort((a, b) => Number(a.at) - Number(b.at));
}
const AudioGraph = window.AudioContext || window.webkitAudioContext;
const METER_KEY = "campus-connect-call-meter";
function meterRequested() {
  try {
    return window.localStorage.getItem(METER_KEY) === "1";
  } catch (e) {
    return false;
  }
}
function setMeterRequested(on) {
  try {
    if (on) window.localStorage.setItem(METER_KEY, "1");
    else window.localStorage.removeItem(METER_KEY);
  } catch (e) {
  }
}
function metersSupported() {
  return Boolean(AudioGraph) && typeof AudioGraph.prototype.createMediaStreamSource === "function";
}
function peakLevel(buffer, analyser) {
  analyser.getByteTimeDomainData(buffer);
  let peak = 0;
  for (const sample of buffer) {
    const distance = Math.abs(sample - 128);
    if (distance > peak) peak = distance;
  }
  return Math.min(1, peak / 64);
}
function attachLevelMeter(readout, stream, { fps = 12 } = {}) {
  if (!readout || !stream || !metersSupported()) return null;
  let context = null;
  let source = null;
  let analyser = null;
  let sink = null;
  let buffer = null;
  let frame = 0;
  const silentOutputNeeded = typeof window.webkitAudioContext === "function";
  try {
    context = new AudioGraph();
    source = context.createMediaStreamSource(stream);
    analyser = context.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.55;
    buffer = new Uint8Array(analyser.fftSize);
    sink = context.createGain();
    sink.gain.value = 0;
    source.connect(analyser);
    analyser.connect(sink);
    if (silentOutputNeeded) sink.connect(context.destination);
  } catch (e) {
    try {
      context == null ? void 0 : context.close();
    } catch (e2) {
    }
    return null;
  }
  const period = Math.max(40, Math.round(1e3 / fps));
  let lastAt = 0;
  const tick = (now) => {
    frame = window.requestAnimationFrame(tick);
    if (now - lastAt < period) return;
    lastAt = now;
    if (context.state === "suspended") {
      context.resume().catch(() => {
      });
    }
    readout.style.width = "".concat(Math.round(peakLevel(buffer, analyser) * 100), "%");
  };
  frame = window.requestAnimationFrame(tick);
  return {
    stop() {
      window.cancelAnimationFrame(frame);
      try {
        source.disconnect();
      } catch (e) {
      }
      try {
        analyser.disconnect();
      } catch (e) {
      }
      try {
        sink.disconnect();
      } catch (e) {
      }
      context.close().catch(() => {
      });
    }
  };
}
const CallAudio = registerPlugin("CallAudio");
let routeLive = false;
function available() {
  try {
    return Capacitor.isPluginAvailable("CallAudio");
  } catch (e) {
    return false;
  }
}
function callRouteSupported() {
  return Capacitor.getPlatform() === "android" && available();
}
async function ask(method, options) {
  if (!callRouteSupported()) return null;
  try {
    return await CallAudio[method](options || {}) || null;
  } catch (error) {
    console.warn("The call audio path could not be changed:", error);
    return null;
  }
}
async function beginCallRoute({ speaker = false } = {}) {
  const result = await ask("begin", { speaker });
  if (result) routeLive = true;
  return result;
}
async function setCallSpeaker(on) {
  return ask("setSpeaker", { on });
}
async function endCallRoute() {
  if (!routeLive) return null;
  routeLive = false;
  return ask("end");
}
const CallProximity = registerPlugin("CallProximity");
async function setCallProximity(enabled) {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== "android") return;
  try {
    await CallProximity.setEnabled({ enabled: enabled === true });
  } catch (error) {
    console.info("Call proximity screen control is unavailable:", error);
  }
}
const AUDIO_MAX_BITRATE = 48e3;
const AUDIO_PARAMS = {
  "usedtx": "0",
  "stereo": "0",
  "sprop-stereo": "0",
  "maxplaybackrate": "24000",
  "maxaveragebitrate": String(AUDIO_MAX_BITRATE),
  "ptime": "20",
  "minptime": "10"
};
function lowLatencyAudio(description) {
  if (!description || typeof description.sdp !== "string") return description;
  const lines = description.sdp.split(/\r?\n/);
  if (lines[lines.length - 1] === "") lines.pop();
  const opusTypes = /* @__PURE__ */ new Set();
  for (const line of lines) {
    const rtpmap = /^a=rtpmap:(\d+) opus\/\d+/i.exec(line);
    if (rtpmap) opusTypes.add(rtpmap[1]);
  }
  const rewritten = lines.map((line) => {
    const fmtp = /^a=fmtp:(\d+) (.*)$/.exec(line);
    if (!fmtp || !opusTypes.has(fmtp[1])) return line;
    const kept = fmtp[2].split(";").map((part) => part.trim()).filter((part) => part && !Object.prototype.hasOwnProperty.call(
      AUDIO_PARAMS,
      part.split("=")[0].trim()
    ));
    for (const [name, value] of Object.entries(AUDIO_PARAMS)) {
      kept.push("".concat(name, "=").concat(value));
    }
    return "a=fmtp:".concat(fmtp[1], " ").concat(kept.join(";"));
  });
  return { type: description.type, sdp: "".concat(rewritten.join("\r\n"), "\r\n") };
}
function applyAudioBudget(sender) {
  if (!sender || typeof sender.getParameters !== "function") return false;
  try {
    const parameters = sender.getParameters();
    const encodings = Array.isArray(parameters.encodings) && parameters.encodings.length ? parameters.encodings.map((encoding) => ({ ...encoding, maxBitrate: AUDIO_MAX_BITRATE })) : [{ maxBitrate: AUDIO_MAX_BITRATE }];
    parameters.encodings = encodings;
    sender.setParameters(parameters).catch(() => {
    });
    return true;
  } catch (e) {
    return false;
  }
}
const STUN_SERVERS = [
  "stun:stun.l.google.com:19302",
  "stun:stun1.l.google.com:19302",
  "stun:stun2.l.google.com:19302"
];
function buildIceServers() {
  return STUN_SERVERS.map((urls) => ({ urls }));
}
function hasRelay(servers) {
  return (servers || []).some((server) => (Array.isArray(server.urls) ? server.urls : [server.urls]).some((url) => /^turns?:/i.test(String(url))));
}
let cachedRelayServers = null;
let cachedRelayExpiresAt = 0;
let relayFetchInFlight = null;
function copyIceServers(servers) {
  return servers.map((server) => ({
    ...server,
    urls: Array.isArray(server.urls) ? [...server.urls] : server.urls
  }));
}
async function fetchCallIceServers(supabase2, fallbackServers = []) {
  if (cachedRelayServers && Date.now() + 3e4 < cachedRelayExpiresAt) {
    return copyIceServers(cachedRelayServers);
  }
  if (relayFetchInFlight) return copyIceServers(await relayFetchInFlight);
  relayFetchInFlight = (async () => {
    const { data, error } = await supabase2.functions.invoke("turn-credentials", {
      body: {}
    });
    if (error) throw error;
    if (!Array.isArray(data == null ? void 0 : data.iceServers) || !hasRelay(data.iceServers)) {
      throw new Error("The call relay service did not return TURN servers.");
    }
    const ttlSeconds = Math.max(60, Number(data.expiresIn) || 300);
    cachedRelayServers = copyIceServers(data.iceServers);
    cachedRelayExpiresAt = Date.now() + ttlSeconds * 1e3;
    return cachedRelayServers;
  })();
  try {
    return copyIceServers(await relayFetchInFlight);
  } finally {
    relayFetchInFlight = null;
  }
}
function screenShareSupported() {
  var _a2;
  return typeof ((_a2 = navigator.mediaDevices) == null ? void 0 : _a2.getDisplayMedia) === "function";
}
function canvasShareSupported() {
  const probe = document.createElement("canvas");
  return typeof probe.captureStream === "function";
}
async function grantScreenTrack() {
  const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
  const track = stream.getVideoTracks()[0];
  for (const extra of stream.getTracks()) {
    if (extra !== track) extra.stop();
  }
  if (!track) throw new Error("The browser gave back no picture to share.");
  return track;
}
const INK$1 = "#111b21";
const BOARD = "#ffffff";
const ERASER = "#f7f9fa";
function createWhiteboard(canvas) {
  const context = canvas.getContext("2d");
  const strokes = [];
  let mode = "pen";
  let drawing = null;
  const sizeOf = () => {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rect.width * ratio));
    const height = Math.max(1, Math.round(rect.height * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      redraw();
    }
    return ratio;
  };
  function redraw() {
    context.fillStyle = BOARD;
    context.fillRect(0, 0, canvas.width, canvas.height);
    for (const stroke of strokes) paint(stroke);
  }
  function paint(stroke) {
    if (stroke.points.length < 2) return;
    context.strokeStyle = stroke.mode === "eraser" ? ERASER : INK$1;
    context.lineWidth = stroke.size;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(stroke.points[0].x, stroke.points[0].y);
    for (const spot of stroke.points.slice(1)) context.lineTo(spot.x, spot.y);
    context.stroke();
  }
  const at = (event) => {
    const rect = canvas.getBoundingClientRect();
    const ratio = sizeOf();
    return {
      x: (event.clientX - rect.left) * ratio,
      y: (event.clientY - rect.top) * ratio
    };
  };
  const start = (event) => {
    var _a2;
    if (event.button !== void 0 && event.button !== 0) return;
    try {
      (_a2 = canvas.setPointerCapture) == null ? void 0 : _a2.call(canvas, event.pointerId);
    } catch (e) {
    }
    drawing = { mode, size: mode === "eraser" ? 34 : 6, points: [at(event)] };
    strokes.push(drawing);
    event.preventDefault();
  };
  const move = (event) => {
    if (!drawing) return;
    drawing.points.push(at(event));
    paint({ ...drawing, points: drawing.points.slice(-2) });
  };
  const end = () => {
    drawing = null;
  };
  canvas.addEventListener("pointerdown", start);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("pointerleave", end);
  return {
    resize: sizeOf,
    redraw,
    setMode(next) {
      mode = next;
    },
    mode: () => mode,
    undo() {
      strokes.pop();
      redraw();
    },
    clear() {
      strokes.length = 0;
      redraw();
    },
    /* captureStream hands back a MediaStream; the call owns one track, so the
       video track is unwrapped here and stopping it is enough to end the
       share. A slow frame rate is enough for handwriting and keeps the
       call's bandwidth where it belongs: on the voice. */
    videoTrack(fps = 3) {
      return canvas.captureStream(fps).getVideoTracks()[0] || null;
    },
    destroy() {
      canvas.removeEventListener("pointerdown", start);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", end);
      canvas.removeEventListener("pointercancel", end);
      canvas.removeEventListener("pointerleave", end);
      strokes.length = 0;
    }
  };
}
const voiceButton = document.getElementById("voice-call-button");
const videoButton = document.getElementById("video-call-button");
const incomingDialog = document.getElementById("incoming-call-dialog");
const incomingDescription = document.getElementById("incoming-call-description");
const incomingTitle = document.getElementById("incoming-call-title");
const incomingKind = document.getElementById("incoming-call-kind");
const incomingAvatar = document.getElementById("incoming-call-avatar");
const incomingSelfView = document.getElementById("incoming-self-view");
const endAndAcceptButton = document.getElementById("end-and-accept-button");
const acceptCallButton = document.getElementById("accept-call-button");
const callDialog = document.getElementById("call-dialog");
const minimizeCallButton = document.getElementById("minimize-call-button");
const miniCallBar = document.getElementById("call-mini-bar");
const miniCallTitle = document.getElementById("call-mini-title");
const miniCallStatus = document.getElementById("call-mini-status");
const callTitle = document.getElementById("call-title");
const callStatus = document.getElementById("call-state");
const voiceStage = document.getElementById("call-voice-stage");
const voiceAvatar = document.getElementById("call-voice-avatar");
const voicePeerName = document.getElementById("call-voice-peer-name");
const voicePeerStatus = document.getElementById("call-voice-peer-status");
const localVideo = document.getElementById("local-video");
const remoteVideo = document.getElementById("remote-video");
const remoteAudio = document.getElementById("remote-audio");
const microphoneButton = document.getElementById("toggle-mic-button");
const speakerButton = document.getElementById("toggle-speaker-button");
const cameraButton = document.getElementById("toggle-camera-button");
const startVideoButton = document.getElementById("start-video-button");
const shareScreenButton = document.getElementById("share-screen-button");
const shareNotesButton = document.getElementById("share-notes-button");
const callMeters = document.getElementById("call-meters");
const meterLocal = document.getElementById("meter-local");
const meterRemote = document.getElementById("meter-remote");
const remoteSoundChip = document.getElementById("remote-sound-chip");
const notesDialog = document.getElementById("notes-dialog");
const notesCanvas = document.getElementById("notes-canvas");
const notesPenButton = document.getElementById("notes-pen-button");
const notesEraserButton = document.getElementById("notes-eraser-button");
const notesUndoButton = document.getElementById("notes-undo-button");
const notesClearButton = document.getElementById("notes-clear-button");
const notesStopButton = document.getElementById("notes-stop-button");
const notesCloseButton = document.getElementById("notes-close-button");
const meterToggleButton = document.getElementById("call-meter-button");
const callsMenuDialog$1 = document.getElementById("calls-menu-dialog");
const testMediaButton = document.getElementById("test-media-button");
const mediaTestDialog = document.getElementById("media-test-dialog");
const mediaTestMicrophone = document.getElementById("media-test-microphone");
const mediaTestCamera = document.getElementById("media-test-camera");
const mediaTestHelp = document.getElementById("media-test-help");
const mediaTestClose = document.getElementById("media-test-close");
const mediaTestSettings = document.getElementById("media-test-settings");
const callNetworkLine = document.getElementById("call-network-line");
const INCOMING_CALL_RING_TIMEOUT_MS = 6e4;
const LATE_ACCEPT_GRACE_MS = 1e4;
const CALL_ANSWER_TIMEOUT_MS = 75e3;
const CONNECT_DEADLINE_MS = 2e4;
const SIGNAL_POLL_MS = 1500;
const STALE_OFFER_MS = 55e3;
const ICE_RECOVERY_MS = 2500;
const ICE_RESTART_LIMIT = 2;
const BACKGROUND_SWEEP_EVERY = 3;
const END_SIGNAL_WAIT_MS = 4e3;
const TERMINAL_SIGNAL_KINDS = /* @__PURE__ */ new Set(["answer", "reject", "busy", "end"]);
const TERMINAL_SIGNAL_HOLD_MS = 3e4;
const SPEAKER_KEY = "campus-connect-call-speaker";
const SPEAKER_MIGRATION_KEY = "campus-connect-call-speaker-default-v1";
function speakerPreferred() {
  try {
    if (window.localStorage.getItem(SPEAKER_MIGRATION_KEY) !== "done") {
      window.localStorage.removeItem(SPEAKER_KEY);
      window.localStorage.setItem(SPEAKER_MIGRATION_KEY, "done");
    }
    return window.localStorage.getItem(SPEAKER_KEY) === "1";
  } catch (e) {
    return false;
  }
}
function rememberSpeakerPreference(on) {
  try {
    window.localStorage.setItem(SPEAKER_KEY, on ? "1" : "0");
  } catch (e) {
  }
}
function getIceServers() {
  return buildIceServers();
}
function relayConfigured(call = null) {
  return hasRelay((call == null ? void 0 : call.iceServers) || getIceServers());
}
function describeMediaFailure(call = activeCall) {
  if (relayConfigured(call)) {
    return translate("The call could not find a path between the two phones.");
  }
  return translate(
    "This phone and the other one are on networks that cannot reach each other directly, and no relay is set up."
  );
}
function isMissingTableError(error) {
  const code = String((error == null ? void 0 : error.code) || "");
  if (["42P01", "PGRST202", "PGRST205"].includes(code)) return true;
  return /does not exist|could not find the|schema cache/i.test(String((error == null ? void 0 : error.message) || ""));
}
const AUTH_ERROR_CODES = ["PGRST301", "401"];
function describeSignalingError(error) {
  if (isMissingTableError(error)) {
    return translate("The calls database is not set up yet. Run the setup SQL in Supabase.");
  }
  const message = String((error == null ? void 0 : error.message) || error || "").trim();
  const code = String((error == null ? void 0 : error.code) || "");
  if (AUTH_ERROR_CODES.includes(code) || /jwt|token|expired|unauthorized|invalid api key/i.test(message)) {
    return translate("This login has expired on this phone. Sign out, sign in again, then call.");
  }
  if (!code && /failed to fetch|networkerror|load failed|client exception|timeout|network request failed/i.test(message)) {
    return translate("This phone cannot reach the Campus Connect server. Check the connection and try again.");
  }
  return message || translate("Call signaling did not answer.");
}
function formatReminderTime(at) {
  const date = new Date(at);
  const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const sameDay = date.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
  return sameDay ? time : "".concat(date.toLocaleDateString([], { day: "numeric", month: "short" }), " ").concat(time);
}
let ringContext = null;
let ringTimer = null;
let ringNative = false;
let ringSeq = 0;
async function startRingtone({ quiet = false } = {}) {
  stopRingtone();
  const seq = ++ringSeq;
  if (quiet) {
    if (!navigator.vibrate) return;
    ringTimer = window.setInterval(() => {
      try {
        navigator.vibrate([220, 300, 220]);
      } catch (e) {
      }
    }, 1800);
    return;
  }
  let played = null;
  try {
    played = await callWatchRing();
  } catch (e) {
  }
  ringNative = played === true;
  if (seq !== ringSeq) {
    if (ringNative) {
      ringNative = false;
      callWatchRingStop();
    }
    return;
  }
  if (ringNative) {
    if (navigator.vibrate) {
      try {
        navigator.vibrate([220, 300, 220]);
      } catch (e) {
      }
      ringTimer = window.setInterval(() => {
        try {
          navigator.vibrate([220, 300, 220]);
        } catch (e) {
        }
      }, 1800);
    }
    return;
  }
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  try {
    ringContext = new AudioContextClass();
  } catch (e) {
    ringContext = null;
    return;
  }
  const beep = () => {
    if (!ringContext) return;
    if (ringContext.state === "suspended") ringContext.resume().catch(() => {
    });
    const now = ringContext.currentTime;
    for (const [offset, frequency] of [[0, 880], [0.2, 660]]) {
      const oscillator = ringContext.createOscillator();
      const gain = ringContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(1e-4, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.16, now + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + offset + 0.17);
      oscillator.connect(gain);
      gain.connect(ringContext.destination);
      oscillator.start(now + offset);
      oscillator.stop(now + offset + 0.2);
    }
    if (navigator.vibrate) {
      try {
        navigator.vibrate([220, 300, 220]);
      } catch (e) {
      }
    }
  };
  beep();
  ringTimer = window.setInterval(beep, 1800);
}
function stopRingtone() {
  ringSeq++;
  window.clearInterval(ringTimer);
  ringTimer = null;
  if (navigator.vibrate) {
    try {
      navigator.vibrate(0);
    } catch (e) {
    }
  }
  ringNative = false;
  callWatchRingStop();
  if (ringContext) {
    ringContext.close().catch(() => {
    });
    ringContext = null;
  }
}
const ANSWER_TARGET_KEEP_MS = 9e4;
const answerTargets = /* @__PURE__ */ new Map();
async function noteAnswerTargets() {
  let target = "";
  try {
    target = await callWatchAnswerTarget();
  } catch (e) {
  }
  if (!target) return;
  const now = Date.now();
  for (const [stale, until] of answerTargets) {
    if (until < now) answerTargets.delete(stale);
  }
  answerTargets.set(target, now + ANSWER_TARGET_KEEP_MS);
}
function shouldAutoAnswer(callId) {
  const until = answerTargets.get(callId);
  if (!until) return false;
  answerTargets.delete(callId);
  return Date.now() < until;
}
function createCallManager(supabase2, user, showNotice2, { firebase = false } = {}) {
  var _a2, _b;
  let selectedStudent = null;
  let activeCall2 = null;
  let callUiMinimized = false;
  let callChannel = null;
  let subscribed = false;
  let pollingReady = false;
  let signalingProblem = "";
  let resubscribeTimer = 0;
  let cleanupTimer;
  let signalPollTimer;
  let migrationNoticeShown = false;
  let pendingIncoming = null;
  let dialogIncoming = null;
  let speakerOn = speakerPreferred();
  let localMeter = null;
  let remoteMeter = null;
  let callDurationTimer = 0;
  let listeningHeartbeatTimer = 0;
  let whiteboard = null;
  let notesTrack = null;
  const seenSignalIds = /* @__PURE__ */ new Set();
  const firebaseCallListeners = /* @__PURE__ */ new Map();
  function reportCallSetup(error) {
    if (!isMissingTableError(error)) return error;
    if (!migrationNoticeShown) {
      migrationNoticeShown = true;
      showSetupCard({
        target: "#calls-recent-heading",
        position: "before",
        reason: translate("Calls need one database update before they can ring. Chats keep working meanwhile.")
      });
    }
    return new Error("Calls need the database setup SQL.");
  }
  function rememberSignal(signalId) {
    if (seenSignalIds.has(signalId)) return false;
    seenSignalIds.add(signalId);
    if (seenSignalIds.size > 300) seenSignalIds.delete(seenSignalIds.values().next().value);
    return true;
  }
  function setCallStatus(message) {
    callStatus.textContent = message;
    if (voicePeerStatus && callDialog.classList.contains("voice-mode")) {
      voicePeerStatus.textContent = message;
    }
    if (miniCallStatus) miniCallStatus.textContent = message;
  }
  function notifyCallUiState() {
    queueMicrotask(() => {
      const active = Boolean(
        activeCall2 || pendingIncoming || (incomingDialog == null ? void 0 : incomingDialog.open) || (callDialog == null ? void 0 : callDialog.open) || miniCallBar && !miniCallBar.hidden
      );
      window.dispatchEvent(new CustomEvent("campus-connect:call-ui-state", {
        detail: { active }
      }));
    });
  }
  function describeIncomingCall(call) {
    if (incomingKind) {
      incomingKind.textContent = call.mode === "video" ? "Incoming video call" : "Incoming voice call";
    }
    if (incomingTitle) incomingTitle.textContent = call.peerName || "Incoming call";
    if (incomingDescription) {
      incomingDescription.textContent = call.peerUsername ? "@".concat(call.peerUsername) : "";
    }
    if (incomingAvatar) {
      incomingAvatar.replaceChildren();
      if (call.peerAvatar) {
        const image = document.createElement("img");
        image.src = call.peerAvatar;
        image.alt = "";
        incomingAvatar.appendChild(image);
      } else {
        incomingAvatar.textContent = (call.peerName || "?").trim().charAt(0).toUpperCase() || "?";
      }
    }
  }
  function closeIncomingDialog() {
    dialogIncoming = null;
    if (incomingDialog.open) incomingDialog.close();
    stopRingtone();
    hideSelfView();
    notifyCallUiState();
  }
  function clearPendingIncoming() {
    if (!pendingIncoming) return;
    const stale = pendingIncoming;
    pendingIncoming = null;
    window.clearTimeout(stale.ringTimer);
    closeIncomingDialog();
    void sendSignal(stale.peerId, stale.id, "busy").catch((error) => {
      console.warn("Could not report being busy on a call:", error);
    });
  }
  function expireIncoming() {
    const call = activeCall2;
    if (!call || call.isCaller || call.ringExpired) return;
    call.ringExpired = true;
    window.clearTimeout(call.ringTimer);
    stopRingtone();
    hideSelfView();
    if (incomingKind) {
      incomingKind.textContent = translate("Answer now: the call is still open");
    }
    call.graceTimer = window.setTimeout(() => {
      if (activeCall2 !== call) return;
      finishCall("Missed call from ".concat(call.peerName || "a student"), "missed");
    }, LATE_ACCEPT_GRACE_MS);
  }
  function updateButtons() {
    const enabled = Boolean((subscribed || pollingReady) && selectedStudent && !activeCall2);
    voiceButton.disabled = !enabled;
    videoButton.disabled = !enabled;
  }
  function setSelectedStudent(student) {
    selectedStudent = student;
    updateButtons();
  }
  async function sendSignal(recipientId, callId, kind, payload = {}) {
    var _a3;
    if (firebase) {
      if (kind === "offer") {
        await startFirebaseCall({ callId, recipientUid: recipientId, callType: ((_a3 = payload == null ? void 0 : payload.sdp) == null ? void 0 : _a3.includes("m=video")) ? "video" : "audio" });
        listenToFirebaseCall(callId);
      }
      await sendFirebaseCallSignal({ callId, recipientUid: recipientId, kind, payload });
      if (kind === "answer") await updateFirebaseCallStatus(callId, "accepted");
      if (kind === "reject") await updateFirebaseCallStatus(callId, "rejected");
      if (kind === "busy") await updateFirebaseCallStatus(callId, "busy");
      if (kind === "end") await updateFirebaseCallStatus(callId, "ended");
      return;
    }
    const { error } = await supabase2.from("call_signals").insert({
      call_id: callId,
      sender_id: user.id,
      recipient_id: recipientId,
      kind,
      payload
    });
    if (error) throw reportCallSetup(error);
  }
  async function deleteSignal(signalId) {
    if (firebase) return;
    const { error } = await supabase2.from("call_signals").delete().eq("id", signalId).eq("recipient_id", user.id);
    if (error) throw reportCallSetup(error);
  }
  function retireSignal(signal) {
    const discard = () => deleteSignal(signal.id).catch((error) => {
      console.error("Could not remove processed call signal:", error);
    });
    if (!TERMINAL_SIGNAL_KINDS.has(signal.kind)) {
      void discard();
      return;
    }
    window.setTimeout(discard, TERMINAL_SIGNAL_HOLD_MS);
  }
  async function cleanExpiredSignals() {
    if (firebase) return;
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1e3).toISOString();
    for (const participantField of ["sender_id", "recipient_id"]) {
      const { error } = await supabase2.from("call_signals").delete().eq(participantField, user.id).lt("created_at", cutoff);
      if (error) {
        if (isMissingTableError(error)) {
          reportCallSetup(error);
          return;
        }
        console.error("Could not remove expired call signaling data:", error);
        showNotice2("Could not clean up expired call data: ".concat(error.message), true);
        return;
      }
    }
  }
  function callKindLabel(mode) {
    return mode === "video" ? translate("Video call") : translate("Voice call");
  }
  function refreshCallHeader(call = activeCall2) {
    if (!call) return;
    const who = call.peerName || "";
    const kind = callKindLabel(call.mode);
    callTitle.textContent = who ? "".concat(who, " · ").concat(kind) : kind;
    refreshCallButtons(call);
  }
  function refreshCallButtons(call) {
    if (!call) return;
    const sharing = call.sharing || "off";
    cameraButton.hidden = sharing !== "camera";
    startVideoButton.hidden = sharing === "camera";
    startVideoButton.textContent = sharing === "off" ? translate("Turn on video") : translate("Switch to camera");
    shareScreenButton.hidden = !screenShareSupported();
    shareNotesButton.hidden = !canvasShareSupported();
    shareScreenButton.textContent = sharing === "screen" ? translate("Stop sharing") : translate("Share screen");
    shareNotesButton.textContent = sharing === "notes" ? translate("Stop sharing") : translate("Share notes");
    shareScreenButton.classList.toggle("is-on", sharing === "screen");
    shareNotesButton.classList.toggle("is-on", sharing === "notes");
    if (sharing !== "notes") notesStopButton == null ? void 0 : notesStopButton.setAttribute("hidden", "");
  }
  function refreshSpeakerButton() {
    if (!speakerButton) return;
    const supported = callRouteSupported();
    speakerButton.hidden = !supported;
    if (!supported) return;
    speakerButton.textContent = speakerOn ? translate("Speaker") : translate("Earpiece");
    speakerButton.classList.toggle("is-on", speakerOn);
  }
  function openCallDialog(mode, stateText) {
    callUiMinimized = false;
    activeCall2.mode = mode;
    refreshCallHeader();
    const isVoiceCall = mode !== "video";
    callDialog.classList.toggle("voice-mode", isVoiceCall);
    if (voiceStage) voiceStage.hidden = !isVoiceCall;
    if (voicePeerName) voicePeerName.textContent = activeCall2.peerName || "Campus Connect member";
    if (voicePeerStatus) voicePeerStatus.textContent = stateText || "Connecting...";
    if (voiceAvatar) {
      voiceAvatar.replaceChildren();
      if (activeCall2.peerAvatar) {
        const image = document.createElement("img");
        image.src = activeCall2.peerAvatar;
        image.alt = "";
        voiceAvatar.appendChild(image);
      } else {
        voiceAvatar.textContent = (activeCall2.peerName || "CC").trim().split(/\\s+/).map((part) => part.charAt(0)).join("").slice(0, 2).toUpperCase() || "CC";
      }
    }
    refreshSpeakerButton();
    if (activeCall2.connectedAt) startCallDuration(activeCall2);
    else setCallStatus(stateText);
    if (miniCallBar) miniCallBar.hidden = true;
    if (!callDialog.open) callDialog.showModal();
    notifyCallUiState();
  }
  function minimizeActiveCall() {
    if (!activeCall2 || !miniCallBar) return;
    callUiMinimized = true;
    miniCallTitle.textContent = callTitle.textContent;
    miniCallStatus.textContent = callStatus.textContent || translate("Connected");
    miniCallBar.hidden = false;
    if (callDialog.open) callDialog.close();
    notifyCallUiState();
  }
  function restoreActiveCall() {
    if (!activeCall2) return;
    callUiMinimized = false;
    miniCallBar.hidden = true;
    openCallDialog(activeCall2.mode, callStatus.textContent || translate("Connected"));
  }
  function resetCallUI() {
    dialogIncoming = null;
    callUiMinimized = false;
    stopCallDuration();
    localVideo.srcObject = null;
    localVideo.style.display = "none";
    remoteVideo.srcObject = null;
    remoteAudio.srcObject = null;
    remoteVideo.style.display = "none";
    callDialog.classList.remove("voice-mode");
    if (voiceStage) voiceStage.hidden = true;
    cameraButton.hidden = false;
    microphoneButton.textContent = translate("Mute");
    cameraButton.textContent = translate("Camera");
    stopMeters();
    callNetworkLine.hidden = true;
    callNetworkLine.textContent = "";
    hideSoundChip();
    if (notesDialog == null ? void 0 : notesDialog.open) notesDialog.close();
    if (callDialog.open) callDialog.close();
    if (miniCallBar) miniCallBar.hidden = true;
    if (incomingDialog.open) incomingDialog.close();
    notifyCallUiState();
  }
  function showOutgoingPicture(track) {
    localVideo.srcObject = track ? new MediaStream([track]) : null;
    localVideo.style.display = track ? "block" : "none";
  }
  function stopMeters() {
    localMeter == null ? void 0 : localMeter.stop();
    remoteMeter == null ? void 0 : remoteMeter.stop();
    localMeter = null;
    remoteMeter = null;
    callMeters.hidden = true;
    meterLocal.style.width = "0%";
    meterRemote.style.width = "0%";
  }
  function startMeters(call) {
    var _a3, _b2;
    if (!meterRequested() || !metersSupported()) {
      callMeters.hidden = true;
      return;
    }
    localMeter == null ? void 0 : localMeter.stop();
    remoteMeter == null ? void 0 : remoteMeter.stop();
    localMeter = null;
    remoteMeter = null;
    const mine = (_b2 = (_a3 = call.localStream) == null ? void 0 : _a3.getAudioTracks) == null ? void 0 : _b2.call(_a3)[0];
    if (mine) localMeter = attachLevelMeter(meterLocal, new MediaStream([mine]));
    if (remoteAudio.srcObject) remoteMeter = attachLevelMeter(meterRemote, remoteAudio.srcObject);
    callMeters.hidden = !(localMeter || remoteMeter);
  }
  function startCallDuration(call) {
    if (!call) return;
    if (!call.connectedAt) call.connectedAt = Date.now();
    if (callDurationTimer) window.clearInterval(callDurationTimer);
    const update = () => {
      if (activeCall2 !== call) return;
      const elapsedSeconds = Math.max(0, Math.floor((Date.now() - call.connectedAt) / 1e3));
      const display = "".concat(String(Math.floor(elapsedSeconds / 60)).padStart(2, "0"), ":").concat(String(elapsedSeconds % 60).padStart(2, "0"));
      callStatus.textContent = display;
      if (voicePeerStatus) voicePeerStatus.textContent = "";
      if (miniCallStatus) miniCallStatus.textContent = display;
    };
    update();
    callDurationTimer = window.setInterval(update, 1e3);
  }
  function stopCallDuration() {
    if (callDurationTimer) window.clearInterval(callDurationTimer);
    callDurationTimer = 0;
    callNetworkLine.hidden = true;
    callNetworkLine.textContent = "";
  }
  function showSoundChip() {
    if (remoteSoundChip) remoteSoundChip.hidden = false;
  }
  function hideSoundChip() {
    if (remoteSoundChip) remoteSoundChip.hidden = true;
  }
  function showSelfView(stream) {
    var _a3;
    const track = (_a3 = stream == null ? void 0 : stream.getVideoTracks) == null ? void 0 : _a3.call(stream)[0];
    if (!track || !incomingSelfView) return;
    incomingSelfView.srcObject = new MediaStream([track]);
    incomingSelfView.classList.add("visible");
    incomingSelfView.play().catch(() => {
    });
  }
  function hideSelfView() {
    if (!incomingSelfView) return;
    incomingSelfView.srcObject = null;
    incomingSelfView.classList.remove("visible");
  }
  function logCall(call, outcome, durationMs) {
    if (!(call == null ? void 0 : call.peerId)) return;
    addCallEntry(user.id, {
      peerId: call.peerId,
      peerName: call.peerName,
      mode: call.mode,
      outcome,
      direction: call.isCaller ? "out" : "in",
      at: Date.now(),
      durationMs
    });
  }
  function finishCall(statusText = "Call ended", outcome = null) {
    stopRingtone();
    void setCallProximity(false);
    void endCallRoute();
    void holdCallWatch(false);
    hideSelfView();
    const previousCall = activeCall2;
    activeCall2 = null;
    if (firebase && previousCall) stopFirebaseCallListener(previousCall.id);
    void setCallWatchActive(false);
    window.clearTimeout(previousCall == null ? void 0 : previousCall.answerTimer);
    window.clearTimeout(previousCall == null ? void 0 : previousCall.ringTimer);
    window.clearTimeout(previousCall == null ? void 0 : previousCall.graceTimer);
    window.clearTimeout(previousCall == null ? void 0 : previousCall.connectTimer);
    window.clearTimeout(previousCall == null ? void 0 : previousCall.iceRecoveryTimer);
    updateButtons();
    if (previousCall) {
      const durationMs = previousCall.connectedAt ? Math.max(0, Date.now() - previousCall.connectedAt) : 0;
      logCall(previousCall, outcome || (durationMs > 0 ? "ended" : previousCall.isCaller ? "unanswered" : "missed"), durationMs);
    }
    if (previousCall == null ? void 0 : previousCall.peerConnection) {
      previousCall.peerConnection.onicecandidate = null;
      previousCall.peerConnection.ontrack = null;
      previousCall.peerConnection.close();
    }
    releaseCallMedia(previousCall);
    resetCallUI();
    if (statusText) {
      setCallStatus(statusText);
      showNotice2(statusText);
    }
  }
  function pauseOtherMedia() {
    stopVoicePlayback();
    document.querySelectorAll("video, audio").forEach((media) => {
      if (media === remoteAudio || media === remoteVideo || media === localVideo) return;
      if (!media.paused) media.pause();
    });
  }
  async function callIceServers() {
    const fallback = getIceServers();
    if (firebase) return fallback;
    try {
      return await fetchCallIceServers(supabase2, fallback);
    } catch (error) {
      console.warn("Temporary call relay credentials are unavailable; trying direct connectivity.", error);
      return fallback;
    }
  }
  function createPeerConnection(call = activeCall2) {
    const connection = new RTCPeerConnection({
      iceServers: (call == null ? void 0 : call.iceServers) || getIceServers(),
      /* One port for the whole call, because a campus network that blocks
         the extra ports a non-bundled call opens is a network that blocks
         the call. The small candidate pool is gathered before the offer is
         even sent, so a phone on a slow bundle is not still hunting for an
         address while the other student waits on "Connecting...". */
      bundlePolicy: "max-bundle",
      rtcpMuxPolicy: "require",
      iceCandidatePoolSize: 4
    });
    call.peerConnection = connection;
    connection.onicecandidate = (event) => {
      if (!event.candidate || activeCall2 !== call) return;
      sendSignal(
        call.peerId,
        call.id,
        "ice",
        event.candidate.toJSON()
      ).catch((error) => {
        console.error("Could not send call network information:", error);
        setCallStatus("Call connection error: ".concat(error.message));
      });
    };
    connection.ontrack = (event) => {
      if (activeCall2 !== call) return;
      const stream = event.streams[0] || new MediaStream([event.track]);
      const audioTracks = stream.getAudioTracks();
      const videoTracks = stream.getVideoTracks();
      if (audioTracks.length) {
        remoteAudio.srcObject = new MediaStream(audioTracks);
        remoteAudio.play().catch((error) => {
          console.warn("Remote call audio could not start automatically:", error);
          showSoundChip();
        });
        startMeters(call);
      }
      if (videoTracks.length) {
        remoteVideo.srcObject = new MediaStream(videoTracks);
        call.mode = "video";
        void setCallProximity(false);
      }
      remoteVideo.style.display = call.mode === "video" && videoTracks.length ? "block" : "none";
      refreshCallHeader(call);
    };
    connection.onconnectionstatechange = () => {
      if (activeCall2 !== call) return;
      if (connection.connectionState === "connected") {
        window.clearTimeout(call.answerTimer);
        window.clearTimeout(call.connectTimer);
        window.clearTimeout(call.ringTimer);
        window.clearTimeout(call.graceTimer);
        window.clearTimeout(call.iceRecoveryTimer);
        call.iceRecoveryTimer = 0;
        if (!call.connectedAt) call.connectedAt = Date.now();
        pauseOtherMedia();
        startCallDuration(call);
        void setCallProximity(call.mode !== "video" && !speakerOn);
        startMeters(call);
        refreshCallHeader(call);
        if (Capacitor.isNativePlatform()) minimizeActiveCall();
      } else if (connection.connectionState === "failed") {
        if (!restartCallPath(call, connection)) {
          void endCall(describeMediaFailure(), "failed", "no-connection");
        }
      } else if (connection.connectionState === "disconnected") {
        callNetworkLine.hidden = true;
        callNetworkLine.textContent = "";
        armIceRecovery(call, connection);
      }
    };
    for (const track of call.localStream.getTracks()) {
      const sender = connection.addTrack(track, call.localStream);
      if (track.kind === "video") {
        call.videoSender = sender;
      } else {
        applyAudioBudget(sender);
      }
    }
    return connection;
  }
  async function flushPendingCandidates() {
    const call = activeCall2;
    const connection = call == null ? void 0 : call.peerConnection;
    if (!connection) return;
    const pending = call.pendingCandidates.splice(0);
    for (const candidate of pending) {
      try {
        await connection.addIceCandidate(candidate);
      } catch (error) {
        console.warn("Ignoring one stale call network address:", error);
      }
    }
  }
  function restartAllowed(call) {
    return Boolean(call) && (call.iceRestarts || 0) < ICE_RESTART_LIMIT;
  }
  function restartCallPath(call, connection) {
    if (activeCall2 !== call || !connection || call.negotiating) return false;
    if (!restartAllowed(call)) return false;
    call.iceRestarts = (call.iceRestarts || 0) + 1;
    window.clearTimeout(call.iceRecoveryTimer);
    call.iceRecoveryTimer = 0;
    try {
      connection.restartIce();
    } catch (e) {
    }
    setCallStatus(translate("Your network changed. Finding a new path for the call..."));
    window.clearTimeout(call.connectTimer);
    call.connectTimer = window.setTimeout(() => {
      if (activeCall2 !== call || connection.connectionState === "connected") return;
      void endCall(describeMediaFailure(), "failed", "no-connection");
    }, CONNECT_DEADLINE_MS);
    void renegotiate(call).catch((error) => {
      console.warn("Could not put the call on a new network path:", error);
      if (activeCall2 !== call || connection.connectionState === "connected") return;
      try {
        connection.restartIce();
      } catch (e) {
      }
    });
    return true;
  }
  function armIceRecovery(call, connection) {
    if (call.iceRecoveryTimer || !restartAllowed(call)) {
      if (!restartAllowed(call) && connection.connectionState !== "connected") {
        void endCall(
          translate("The call dropped. The two phones lost each other's network."),
          "failed",
          "no-connection"
        );
      }
      return;
    }
    call.iceRecoveryTimer = window.setTimeout(() => {
      call.iceRecoveryTimer = 0;
      if (activeCall2 !== call) return;
      if (["connected", "connecting", "new"].includes(connection.connectionState)) return;
      if (!restartCallPath(call, connection)) {
        void endCall(
          translate("The call dropped. The two phones lost each other's network."),
          "failed",
          "no-connection"
        );
      }
    }, ICE_RECOVERY_MS);
  }
  function armSettingsShortcut(message, error) {
    const notice = document.getElementById("calls-notice");
    if (!notice) {
      showNotice2(message, true);
      return;
    }
    if (!canOpenPhoneSettings(error)) {
      notice.onclick = null;
      showNotice2(message, true);
      return;
    }
    showNotice2("".concat(message, " ").concat(translate("Tap this message to open your phone's settings.")), true);
    notice.onclick = () => {
      notice.onclick = null;
      void openMediaSettings();
    };
  }
  async function getCallStream(mode) {
    try {
      return await openCallStream(mode);
    } catch (error) {
      if ((error == null ? void 0 : error.name) !== "NotAllowedError" || (error == null ? void 0 : error.device) !== "microphone") throw error;
      if (await deviceAllowed("microphone") !== true) throw error;
      stopWarmStream();
      return await openCallStream(mode);
    }
  }
  async function openCallStream(mode) {
    const call = await grantCallStream(mode);
    if (call.cameraBlocked) {
      armSettingsShortcut(
        "Camera was blocked, so this call started as audio only. ".concat(permissionHint(call.cameraBlocked)),
        call.cameraBlocked
      );
    }
    return call;
  }
  function primeCallMedia(call, stream, mode) {
    call.localStream = stream;
    call.outgoingTrack = mode === "video" ? stream.getVideoTracks()[0] || null : null;
    call.sharing = call.outgoingTrack ? "camera" : "off";
    call.videoSender = null;
    call.negotiating = false;
    void holdCallWatch(true);
    void setCallWatchActive(true, mode);
    refreshSpeakerButton();
  }
  async function renegotiate(call) {
    const connection = call.peerConnection;
    call.negotiating = true;
    window.setTimeout(() => {
      if (activeCall2 === call) call.negotiating = false;
    }, 15e3);
    try {
      const offer = await connection.createOffer();
      await connection.setLocalDescription(lowLatencyAudio(offer));
      await sendSignal(call.peerId, call.id, "offer", connection.localDescription.toJSON());
    } catch (error) {
      call.negotiating = false;
      throw error;
    }
  }
  async function swapOutgoingVideo(call, track, source) {
    const connection = call.peerConnection;
    if (!connection) return false;
    const previous = call.outgoingTrack;
    const previousSource = call.sharing;
    let needsOffer = false;
    if (call.videoSender) {
      await call.videoSender.replaceTrack(track);
    } else if (track) {
      call.videoSender = connection.addTrack(track, call.localStream);
      needsOffer = true;
    }
    if (track) {
      for (const stale of call.localStream.getVideoTracks()) {
        if (stale !== track) call.localStream.removeTrack(stale);
      }
      if (!call.localStream.getVideoTracks().includes(track)) {
        call.localStream.addTrack(track);
      }
      call.mode = "video";
      void setCallProximity(false);
    }
    call.outgoingTrack = track;
    call.sharing = track ? source : "off";
    if (previous && previous !== track && previousSource !== "camera") previous.stop();
    showOutgoingPicture(track);
    refreshCallHeader(call);
    if (needsOffer) await renegotiate(call);
    return true;
  }
  function notesVideoTrack() {
    if (!whiteboard) whiteboard = createWhiteboard(notesCanvas);
    if (!notesTrack || notesTrack.readyState !== "live") notesTrack = whiteboard.videoTrack();
    return notesTrack;
  }
  async function shareSource(source) {
    const call = activeCall2;
    if (!(call == null ? void 0 : call.peerConnection)) return;
    try {
      if (source === "camera") {
        await swapOutgoingVideo(call, await grantCameraTrack(), "camera");
        return;
      }
      if (source === "screen") {
        const track = await grantScreenTrack();
        await swapOutgoingVideo(call, track, "screen");
        track.addEventListener("ended", () => {
          if (activeCall2 === call && call.sharing === "screen") {
            void swapOutgoingVideo(call, null, "off").catch(() => {
            });
          }
        });
        return;
      }
      if (source === "notes") {
        notesDialog == null ? void 0 : notesDialog.showModal();
        if (!whiteboard) whiteboard = createWhiteboard(notesCanvas);
        whiteboard.resize();
        await swapOutgoingVideo(call, notesVideoTrack(), "notes");
        notesStopButton == null ? void 0 : notesStopButton.removeAttribute("hidden");
        return;
      }
      if (source === "off") {
        await swapOutgoingVideo(call, null, "off");
        if (notesDialog == null ? void 0 : notesDialog.open) notesDialog.close();
      }
    } catch (error) {
      console.error("Could not change what the call sends:", error);
      showNotice2(
        "".concat(translate("That picture did not open on this phone."), " ").concat(permissionHint(error)),
        true
      );
    }
  }
  function releaseCallMedia(call) {
    if (!call) return;
    if (call.outgoingTrack && call.sharing !== "camera") call.outgoingTrack.stop();
    if (call.sharing === "notes") notesTrack = null;
    call.outgoingTrack = null;
    call.videoSender = null;
    call.sharing = "off";
  }
  async function answerUpgradeOffer(signal) {
    const call = activeCall2;
    const connection = call.peerConnection;
    if (!connection) {
      if (!call.isCaller && call.peerId === signal.sender_id) {
        call.pendingOffer = signal.payload;
      }
      return;
    }
    if (call.negotiating && call.isCaller) return;
    call.negotiating = false;
    await connection.setRemoteDescription(lowLatencyAudio(signal.payload));
    await flushPendingCandidates();
    const answer = await connection.createAnswer();
    await connection.setLocalDescription(lowLatencyAudio(answer));
    await sendSignal(call.peerId, call.id, "answer", connection.localDescription.toJSON());
  }
  async function startCall(mode) {
    var _a3;
    if (!selectedStudent || activeCall2) return;
    if (!subscribed && !pollingReady) {
      await sweepMissedSignals();
      if (!subscribed) subscribeToCalls();
      if (!subscribed && !pollingReady) {
        scheduleResubscribe();
        showNotice2(
          [translate("Calls are not ready yet."), signalingProblem].filter(Boolean).join(" "),
          true
        );
        return;
      }
    }
    if (!((_a3 = navigator.mediaDevices) == null ? void 0 : _a3.getUserMedia)) {
      showNotice2(Capacitor.isNativePlatform() ? "This installed app has no camera or microphone access at all. Reinstall Campus Connect and allow both when it asks." : "Calls need camera/microphone access on HTTPS or localhost.", true);
      return;
    }
    setCallStatus("Requesting microphone and camera access...");
    try {
      await beginCallRoute({ speaker: speakerOn });
      const [call, iceServers] = await Promise.all([
        getCallStream(mode),
        callIceServers()
      ]);
      const stream = call.stream;
      mode = call.mode;
      activeCall2 = {
        id: crypto.randomUUID(),
        peerId: selectedStudent.id,
        peerName: selectedStudent.full_name || selectedStudent.username || "Student",
        mode,
        isCaller: true,
        iceServers,
        localStream: stream,
        peerConnection: null,
        pendingOffer: null,
        pendingCandidates: []
      };
      primeCallMedia(activeCall2, stream, mode);
      updateButtons();
      showOutgoingPicture(activeCall2.outgoingTrack);
      remoteVideo.style.display = mode === "video" ? "block" : "none";
      openCallDialog(mode, "Calling ".concat(activeCall2.peerName, "..."));
      const connection = createPeerConnection(activeCall2);
      const offer = await connection.createOffer();
      await connection.setLocalDescription(lowLatencyAudio(offer));
      await sendSignal(activeCall2.peerId, activeCall2.id, "offer", connection.localDescription.toJSON());
      if (firebase) {
        void announceFirebasePush({
          toUser: activeCall2.peerId,
          kind: "call",
          callId: activeCall2.id
        });
      } else {
        void announcePush(supabase2, {
          toUser: activeCall2.peerId,
          kind: "call",
          title: "".concat(activeCall2.peerName, " ").concat(translate("is calling")),
          text: mode === "video" ? translate("Video call") : translate("Voice call"),
          thread: activeCall2.peerId,
          call: activeCall2.id,
          video: mode === "video"
        });
      }
      activeCall2.answerTimer = window.setTimeout(() => {
        var _a4;
        if (!activeCall2 || ((_a4 = activeCall2.peerConnection) == null ? void 0 : _a4.connectionState) === "connected") return;
        void endCall(
          translate("No answer. The student may be offline or away from the app."),
          "unanswered",
          "no-answer"
        );
      }, CALL_ANSWER_TIMEOUT_MS);
    } catch (error) {
      console.error("Could not start call:", error);
      finishCall("");
      stopWarmStream();
      armSettingsShortcut("Could not start call: ".concat(permissionHint(error)), error);
    }
  }
  async function acceptCall() {
    const call = activeCall2;
    if (!(call == null ? void 0 : call.pendingOffer)) return;
    stopRingtone();
    window.clearTimeout(call.ringTimer);
    window.clearTimeout(call.graceTimer);
    pendingIncoming = null;
    dialogIncoming = null;
    endAndAcceptButton.hidden = true;
    hideSelfView();
    let answerSent = false;
    let stage = "microphone";
    try {
      openCallDialog(call.mode, translate("Connecting..."));
      await beginCallRoute({ speaker: speakerOn });
      const [media, iceServers] = await Promise.all([
        getCallStream(call.mode),
        callIceServers()
      ]);
      if (activeCall2 !== call) return;
      call.mode = media.mode;
      call.iceServers = iceServers;
      if (activeCall2 !== call) return;
      primeCallMedia(call, media.stream, media.mode);
      showOutgoingPicture(call.outgoingTrack);
      const offer = call.pendingOffer;
      call.pendingOffer = null;
      incomingDialog.close();
      openCallDialog(media.mode, translate("Connecting..."));
      const connection = createPeerConnection(call);
      stage = "call details";
      await connection.setRemoteDescription(lowLatencyAudio(offer));
      stage = "network addresses";
      await flushPendingCandidates();
      stage = "your answer";
      const answer = await connection.createAnswer();
      await connection.setLocalDescription(lowLatencyAudio(answer));
      stage = "sending your answer";
      await sendSignal(call.peerId, call.id, "answer", connection.localDescription.toJSON());
      answerSent = true;
      if (activeCall2 !== call) return;
      call.connectTimer = window.setTimeout(() => {
        var _a3;
        if (((_a3 = activeCall2 == null ? void 0 : activeCall2.peerConnection) == null ? void 0 : _a3.connectionState) === "connected") return;
        finishCall(translate("The other student is no longer on the call"), "missed");
      }, CONNECT_DEADLINE_MS);
    } catch (error) {
      console.error("Could not accept call:", error);
      stopWarmStream();
      if (answerSent) {
        void endCall(
          translate("You answered, but the call could not connect."),
          "failed",
          "no-connection"
        );
      } else if (activeCall2 === call) {
        await reportCannotAnswer(error);
      }
      armSettingsShortcut("Could not accept call at ".concat(stage, ": ").concat(permissionHint(error)), error);
    }
  }
  async function reportCannotAnswer(error) {
    const call = activeCall2;
    if (!call) return;
    try {
      await sendSignal(call.peerId, call.id, "end", {
        reason: "cannot-answer",
        device: (error == null ? void 0 : error.device) || ""
      });
    } catch (sendError) {
      console.error("Could not report the failed answer:", sendError);
    } finally {
      finishCall(translate("Could not answer the call."), "failed");
    }
  }
  async function declineCall(kind = "reject") {
    if (!activeCall2) return;
    const call = activeCall2;
    try {
      await sendSignal(call.peerId, call.id, kind);
    } catch (error) {
      console.error("Could not send call response:", error);
      showNotice2("Could not send call response: ".concat(error.message), true);
    } finally {
      finishCall(kind === "reject" ? "Call declined" : "Call ended", "declined");
    }
  }
  async function endCall(statusText = "Call ended", outcome = null, reason = "") {
    if (!activeCall2) return;
    const call = activeCall2;
    const announced = sendSignal(call.peerId, call.id, "end", reason ? { reason } : {}).catch((error) => {
      console.error("Could not notify the other student that the call ended:", error);
      showNotice2("Call ended locally, but the other student may not be notified: ".concat(error.message), true);
    });
    const tooLate = new Promise((resolve) => {
      window.setTimeout(resolve, END_SIGNAL_WAIT_MS);
    });
    try {
      await Promise.race([announced, tooLate]);
    } finally {
      finishCall(statusText, outcome);
    }
  }
  async function handleSignal(signal) {
    var _a3, _b2, _c, _d, _e, _f, _g, _h;
    if (!rememberSignal(signal.id)) return;
    const offeredAt = Date.parse(signal.created_at || "");
    if (signal.kind === "offer" && Number.isFinite(offeredAt) && Date.now() - offeredAt > STALE_OFFER_MS) {
      void deleteSignal(signal.id).catch((error) => {
        console.warn("Could not remove a stale call offer:", error);
      });
      return;
    }
    try {
      if (signal.kind === "offer") {
        if ((activeCall2 == null ? void 0 : activeCall2.id) === signal.call_id && activeCall2.peerId === signal.sender_id) {
          await answerUpgradeOffer(signal);
          return;
        }
        const mode = ((_a3 = signal.payload) == null ? void 0 : _a3.type) === "offer" && ((_b2 = signal.payload) == null ? void 0 : _b2.sdp) ? ((_c = signal.payload) == null ? void 0 : _c.sdp.includes("m=video")) ? "video" : "voice" : null;
        if (!mode) {
          console.warn("Ignoring malformed incoming call offer.");
          return;
        }
        await noteAnswerTargets();
        const incoming = {
          id: signal.call_id,
          peerId: signal.sender_id,
          peerName: "Student",
          mode,
          isCaller: false,
          localStream: null,
          peerConnection: null,
          pendingOffer: signal.payload,
          pendingCandidates: []
        };
        if (activeCall2) {
          clearPendingIncoming();
          pendingIncoming = incoming;
          dialogIncoming = incoming;
          describeIncomingCall(incoming);
          endAndAcceptButton.hidden = false;
          incomingDialog.showModal();
          notifyCallUiState();
          startRingtone({ quiet: !!activeCall2.connectedAt });
          showSelfView((_d = borrowCallStream(mode)) == null ? void 0 : _d.stream);
          incoming.ringTimer = window.setTimeout(() => {
            clearPendingIncoming();
          }, INCOMING_CALL_RING_TIMEOUT_MS);
        } else {
          activeCall2 = incoming;
          dialogIncoming = incoming;
          updateButtons();
          endAndAcceptButton.hidden = true;
          describeIncomingCall(incoming);
          incomingDialog.showModal();
          notifyCallUiState();
          startRingtone();
          showSelfView((_e = borrowCallStream(mode)) == null ? void 0 : _e.stream);
          incoming.ringTimer = window.setTimeout(expireIncoming, INCOMING_CALL_RING_TIMEOUT_MS);
          if (shouldAutoAnswer(incoming.id)) {
            void acceptCall();
          }
        }
        const profileLookup = firebase ? getFirebaseProfile(signal.sender_id).then((data) => ({ data: data ? {
          full_name: data.displayName || data.full_name,
          username: data.username,
          avatar_url: data.avatarUrl || data.avatar_url
        } : null })) : supabase2.from("profiles").select("full_name, username, avatar_url").eq("id", signal.sender_id).maybeSingle();
        void profileLookup.then(({ data }) => {
          if (!data) return;
          const slot = (activeCall2 == null ? void 0 : activeCall2.id) === signal.call_id && !activeCall2.isCaller ? activeCall2 : (pendingIncoming == null ? void 0 : pendingIncoming.id) === signal.call_id ? pendingIncoming : null;
          if (!slot) return;
          slot.peerName = data.full_name || data.username || "Student";
          slot.peerUsername = data.username || "";
          slot.peerAvatar = data.avatar_url || "";
          describeIncomingCall(slot);
          if (slot === activeCall2 && callDialog.open) {
            refreshCallHeader(slot);
            if (callDialog.classList.contains("voice-mode")) {
              if (voicePeerName) voicePeerName.textContent = slot.peerName;
              if (voiceAvatar) {
                voiceAvatar.replaceChildren();
                if (slot.peerAvatar) {
                  const image = document.createElement("img");
                  image.src = slot.peerAvatar;
                  image.alt = "";
                  voiceAvatar.appendChild(image);
                } else {
                  voiceAvatar.textContent = slot.peerName.trim().split(/\\s+/).map((part) => part.charAt(0)).join("").slice(0, 2).toUpperCase() || "CC";
                }
              }
            }
          }
        }).catch(() => {
        });
        return;
      }
      if (!activeCall2 || signal.call_id !== activeCall2.id || signal.sender_id !== activeCall2.peerId) {
        return;
      }
      if (signal.kind === "answer" && ((_f = activeCall2.peerConnection) == null ? void 0 : _f.signalingState) === "have-local-offer") {
        activeCall2.negotiating = false;
        await activeCall2.peerConnection.setRemoteDescription(lowLatencyAudio(signal.payload));
        await flushPendingCandidates();
        if (activeCall2.connectedAt) return;
        window.clearTimeout(activeCall2.answerTimer);
        setCallStatus("Connecting...");
        activeCall2.connectTimer = window.setTimeout(() => {
          var _a4;
          if (((_a4 = activeCall2 == null ? void 0 : activeCall2.peerConnection) == null ? void 0 : _a4.connectionState) === "connected") return;
          void endCall(
            translate("They answered but the call could not connect. Check the network."),
            "failed",
            "no-connection"
          );
        }, CONNECT_DEADLINE_MS);
      } else if (signal.kind === "ice") {
        if ((_g = activeCall2.peerConnection) == null ? void 0 : _g.remoteDescription) {
          try {
            await activeCall2.peerConnection.addIceCandidate(signal.payload);
          } catch (error) {
            console.warn("Ignoring one call network address:", error);
          }
        } else {
          activeCall2.pendingCandidates.push(signal.payload);
        }
      } else if (signal.kind === "reject") {
        finishCall("".concat(activeCall2.peerName, " declined the call"), "declined");
      } else if (signal.kind === "busy") {
        finishCall("".concat(activeCall2.peerName, " is already on a call"), "busy");
      } else if (signal.kind === "end") {
        const reason = (_h = signal.payload) == null ? void 0 : _h.reason;
        const name = activeCall2.peerName || "a student";
        if (reason === "no-answer") {
          finishCall(
            activeCall2.isCaller ? translate("No answer. The student may be offline or away from the app.") : "Missed call from ".concat(name),
            activeCall2.isCaller ? "unanswered" : "missed"
          );
        } else if (reason === "no-connection") {
          finishCall(translate("The call could not connect on their side."), "failed");
        } else if (reason === "cannot-answer") {
          finishCall(translate("They could not answer: the call would not open on their phone."), "failed");
        } else if (reason === "call-failed") {
          finishCall(translate("Their app could not open the call."), "failed");
        } else {
          finishCall(
            activeCall2.connectedAt ? translate("The other student ended the call") : "Missed call from ".concat(name),
            activeCall2.connectedAt ? "ended" : "missed"
          );
        }
      }
    } catch (error) {
      console.error("Could not process call signal:", error);
      if (signal.kind === "offer" && (activeCall2 == null ? void 0 : activeCall2.id) === signal.call_id) {
        try {
          await sendSignal(signal.sender_id, signal.call_id, "end", { reason: "call-failed" });
        } catch (responseError) {
          console.error("Could not report the failed incoming call:", responseError);
        }
        finishCall(translate("Could not open the call."), "failed");
      }
      showNotice2("Call signaling error: ".concat(error.message), true);
    } finally {
      retireSignal(signal);
    }
  }
  function listenToFirebaseCall(callId) {
    const id = String(callId || "");
    if (!firebase || !id || firebaseCallListeners.has(id)) return;
    const unsubscribe = subscribeFirebaseCallSignals(id, (signals) => {
      for (const signal of signals) {
        if (signal.recipient_id === user.id) void handleSignal(signal);
      }
    }, (error) => {
      signalingProblem = (error == null ? void 0 : error.message) || "Firebase call signaling is unavailable.";
      console.error("Could not listen to Firebase call signals:", error);
    });
    firebaseCallListeners.set(id, unsubscribe);
  }
  function stopFirebaseCallListener(callId) {
    const unsubscribe = firebaseCallListeners.get(String(callId || ""));
    if (!unsubscribe) return;
    unsubscribe();
    firebaseCallListeners.delete(String(callId));
  }
  async function sweepMissedSignals() {
    if (firebase) {
      try {
        const calls = await listFirebaseIncomingCalls();
        calls.forEach((call) => listenToFirebaseCall(call.id));
        subscribed = true;
        pollingReady = true;
        signalingProblem = "";
        updateButtons();
        if (!activeCall2 && !pendingIncoming) setCallStatus("Ready for calls");
        return true;
      } catch (error) {
        signalingProblem = (error == null ? void 0 : error.message) || "Firebase call signaling is unavailable.";
        console.error("Could not check Firebase calls:", error);
        return false;
      }
    }
    let result;
    try {
      result = await supabase2.from("call_signals").select("id, call_id, sender_id, recipient_id, kind, payload, created_at").eq("recipient_id", user.id).order("created_at", { ascending: false }).limit(25);
    } catch (error) {
      signalingProblem = describeSignalingError(error);
      console.error("Could not reach the call signaling table:", error);
      return false;
    }
    if (result.error) {
      signalingProblem = describeSignalingError(result.error);
      if (isMissingTableError(result.error)) {
        reportCallSetup(result.error);
        return false;
      }
      console.error("Could not check for incoming call signals:", result.error);
      return false;
    }
    signalingProblem = "";
    if (!activeCall2 && !pendingIncoming && !subscribed && !pollingReady) {
      setCallStatus("Ready for calls");
    }
    pollingReady = true;
    updateButtons();
    for (const signal of (result.data || []).slice().reverse()) {
      void handleSignal(signal);
    }
    return true;
  }
  function onCallPageVisible() {
    if (document.visibilityState !== "visible") return;
    if (Capacitor.isNativePlatform() && activeCall2 && !callDialog.open && !callUiMinimized) {
      openCallDialog(activeCall2.mode, callStatus.textContent || translate("Connected"));
    }
    void callWatchListening(true);
    void sweepMissedSignals();
    if (!subscribed) subscribeToCalls();
    void noteAnswerTargets().then(() => {
      if (!(activeCall2 == null ? void 0 : activeCall2.pendingOffer) || activeCall2.isCaller) return;
      if (shouldAutoAnswer(activeCall2.id)) void acceptCall();
    });
  }
  let hiddenTicks = 0;
  function pollCallSignals() {
    if (document.visibilityState === "visible") {
      hiddenTicks = 0;
      onCallPageVisible();
      return;
    }
    hiddenTicks += 1;
    if (hiddenTicks % BACKGROUND_SWEEP_EVERY !== 0) return;
    void sweepMissedSignals();
    if (!subscribed) subscribeToCalls();
  }
  function onNetworkChanged() {
    void sweepMissedSignals();
    if (!subscribed) subscribeToCalls();
    const call = activeCall2;
    if (call == null ? void 0 : call.peerConnection) restartCallPath(call, call.peerConnection);
  }
  function networkStatus() {
    return navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
  }
  function watchNetworkChanges() {
    var _a3, _b2;
    window.addEventListener("online", onNetworkChanged);
    (_b2 = (_a3 = networkStatus()) == null ? void 0 : _a3.addEventListener) == null ? void 0 : _b2.call(_a3, "change", onNetworkChanged);
  }
  function stopWatchingNetworkChanges() {
    var _a3, _b2;
    window.removeEventListener("online", onNetworkChanged);
    (_b2 = (_a3 = networkStatus()) == null ? void 0 : _a3.removeEventListener) == null ? void 0 : _b2.call(_a3, "change", onNetworkChanged);
  }
  function subscribeToCalls() {
    if (callChannel) return;
    if (firebase) {
      callChannel = subscribeFirebaseIncomingCalls((calls) => {
        subscribed = true;
        pollingReady = true;
        signalingProblem = "";
        calls.forEach((call) => listenToFirebaseCall(call.id));
        const liveIds = new Set(calls.map((call) => call.id));
        for (const id of firebaseCallListeners.keys()) {
          if (!liveIds.has(id) && (activeCall2 == null ? void 0 : activeCall2.id) !== id && (pendingIncoming == null ? void 0 : pendingIncoming.id) !== id) stopFirebaseCallListener(id);
        }
        if (!activeCall2 && !pendingIncoming) setCallStatus("Ready for calls");
        updateButtons();
      }, (error) => {
        subscribed = false;
        signalingProblem = (error == null ? void 0 : error.message) || "Firebase call signaling is unavailable.";
        callChannel = null;
        scheduleResubscribe();
      });
      return;
    }
    const channel = supabase2.channel("call-signals-".concat(user.id));
    callChannel = channel;
    channel.on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "call_signals",
        filter: "recipient_id=eq.".concat(user.id)
      },
      ({ new: signal }) => {
        void handleSignal(signal);
      }
    ).subscribe((status) => {
      if (status === "SUBSCRIBED") {
        subscribed = true;
        signalingProblem = "";
        if (!activeCall2 && !pendingIncoming) setCallStatus("Ready for calls");
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
        subscribed = false;
        if (callChannel === channel) callChannel = null;
        void supabase2.removeChannel(channel).catch(() => {
        });
        scheduleResubscribe();
      }
      updateButtons();
    });
  }
  function scheduleResubscribe() {
    if (resubscribeTimer) return;
    resubscribeTimer = window.setTimeout(() => {
      resubscribeTimer = 0;
      if (subscribed) return;
      void sweepMissedSignals();
      subscribeToCalls();
    }, SIGNAL_POLL_MS * 2);
  }
  function listenForCalls() {
    subscribeToCalls();
    signalPollTimer = window.setInterval(pollCallSignals, SIGNAL_POLL_MS);
    void noteAnswerTargets();
    document.addEventListener("visibilitychange", onCallPageVisible);
    watchNetworkChanges();
    void callWatchListening(true);
    listeningHeartbeatTimer = window.setInterval(() => {
      if (document.visibilityState === "visible") void refreshCallWatchListening();
    }, 7e3);
    void sweepMissedSignals();
  }
  function lowerListeningOnPageHide() {
    void callWatchListening(false);
  }
  voiceButton.addEventListener("click", () => void startCall("voice"));
  videoButton.addEventListener("click", () => void startCall("video"));
  async function maybeShowCallSetup() {
    var _a3;
    const seenKey = "campus-connect-call-setup:".concat(user.id);
    try {
      if (localStorage.getItem(seenKey) === "done") return;
    } catch (e) {
    }
    if (!((_a3 = navigator.mediaDevices) == null ? void 0 : _a3.getUserMedia)) return;
    if (await grantedAlready()) return;
    const dialog = document.createElement("dialog");
    dialog.innerHTML = '\n            <div class="call-setup-body">\n                <h3 style="margin:0 0 8px;font-size:1.05rem;">Prepare calls and voice messages</h3>\n                <p style="margin:0 0 14px;">Allow the microphone and camera now, once, so calls and voice\n                messages never interrupt you with permission popups again. Nothing is recorded until you\n                tap call, video call, or the microphone button.</p>\n                <p class="call-setup-status" style="margin:0 0 10px;min-height:1.2em;"></p>\n                <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">\n                    <button type="button" class="secondary call-setup-later">Later</button>\n                    <button type="button" class="secondary call-setup-audio">Microphone only</button>\n                    <button type="button" class="primary call-setup-allow">Allow microphone &amp; camera</button>\n                </div>\n            </div>';
    const statusLine = dialog.querySelector(".call-setup-status");
    const allowButton = dialog.querySelector(".call-setup-allow");
    const audioButton = dialog.querySelector(".call-setup-audio");
    const laterButton = dialog.querySelector(".call-setup-later");
    const close = () => {
      try {
        localStorage.setItem(seenKey, "done");
      } catch (e) {
      }
      dialog.remove();
    };
    const grant = async (video) => {
      allowButton.disabled = audioButton.disabled = laterButton.disabled = true;
      statusLine.textContent = "Waiting for your choice…";
      try {
        await askNativeMedia({ video });
        const mode = await acquireWarmStream({ video });
        statusLine.textContent = mode === "video" ? "Microphone and camera are ready." : "Microphone is ready.";
        showNotice2("Calls and voice messages are ready. You will not be asked again.");
      } catch (error) {
        statusLine.textContent = "";
        const message = "Could not reach the microphone: ".concat(permissionHint(error));
        if ((error == null ? void 0 : error.name) === "NotAllowedError") {
          armSettingsShortcut(message, error);
        } else {
          showNotice2(message, true);
        }
      }
      close();
    };
    allowButton.addEventListener("click", () => void grant(true));
    audioButton.addEventListener("click", () => void grant(false));
    laterButton.addEventListener("click", close);
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      close();
    });
    document.body.appendChild(dialog);
    dialog.showModal();
  }
  window.setTimeout(() => void maybeShowCallSetup(), 1500);
  const MEDIA_ERROR_CAUSES = /* @__PURE__ */ new Map([
    ["NotAllowedError", "permission is blocked"],
    ["NotFoundError", "this phone has no such device"],
    ["OverconstrainedError", "no matching device"],
    ["NotReadableError", "another app is using it"],
    ["SecurityError", "the app is not running over a secure connection"]
  ]);
  function mediaResultLine(label, result) {
    if (result == null ? void 0 : result.ok) {
      const echo = typeof result.echoCancellation === "boolean" ? " · ".concat(translate(result.echoCancellation ? "Echo cancellation: on" : "Echo cancellation: off")) : "";
      return "".concat(label, ": works ✓").concat(echo);
    }
    const cause = MEDIA_ERROR_CAUSES.get(result == null ? void 0 : result.name) || (result == null ? void 0 : result.name) || "unknown error";
    return "".concat(label, ": blocked ✗ (").concat(cause, ")");
  }
  async function runMediaTest() {
    var _a3;
    if (!((_a3 = navigator.mediaDevices) == null ? void 0 : _a3.getUserMedia)) {
      mediaTestMicrophone.textContent = "Microphone: not available here";
      mediaTestCamera.textContent = "Camera: not available here";
      mediaTestHelp.textContent = Capacitor.isNativePlatform() ? "This installed app build has no camera or microphone access at all. Reinstall Campus Connect and allow both when it asks." : "Calls need HTTPS. Open the app over https:// and try again.";
      return;
    }
    mediaTestMicrophone.textContent = translate("Microphone: checking…");
    mediaTestCamera.textContent = translate("Camera: checking…");
    mediaTestHelp.textContent = "If a permission popup appears, tap Allow.";
    mediaTestSettings.hidden = true;
    const result = await probeMedia();
    mediaTestMicrophone.textContent = mediaResultLine("Microphone", result.microphone);
    mediaTestCamera.textContent = mediaResultLine("Camera", result.camera);
    const blocked = ["microphone", "camera"].filter((device) => !result[device].ok);
    mediaTestSettings.hidden = !(blocked.length && Capacitor.isNativePlatform());
    mediaTestHelp.textContent = blocked.length ? blocked.map((device) => permissionHint({
      name: result[device].name,
      device
    })).join(" ") : result.microphone.echoCancellation === false ? translate("Both devices work, but this phone did not switch echo cancellation on. Lower the volume or use earphones so the other student hears no echo.") : "Both devices work. If a call still fails, ask the other student to reopen the app.";
  }
  testMediaButton == null ? void 0 : testMediaButton.addEventListener("click", () => {
    callsMenuDialog$1 == null ? void 0 : callsMenuDialog$1.close();
    mediaTestDialog == null ? void 0 : mediaTestDialog.showModal();
    void runMediaTest();
  });
  mediaTestClose == null ? void 0 : mediaTestClose.addEventListener("click", () => mediaTestDialog == null ? void 0 : mediaTestDialog.close());
  mediaTestSettings == null ? void 0 : mediaTestSettings.addEventListener("click", () => {
    mediaTestDialog == null ? void 0 : mediaTestDialog.close();
    void openMediaSettings();
  });
  watchDevicePermissions((status) => {
    if (status.microphone !== "granted" && status.camera !== "granted") return;
    stopWarmStream();
    showNotice2(translate("Permission is allowed now. Your next call will just work."));
  });
  function dismissIncoming() {
    if (pendingIncoming && dialogIncoming === pendingIncoming) {
      clearPendingIncoming();
      return;
    }
    void declineCall();
  }
  acceptCallButton.addEventListener("click", () => void acceptCall());
  endAndAcceptButton.addEventListener("click", () => {
    const incoming = pendingIncoming;
    if (!incoming) return;
    pendingIncoming = null;
    window.clearTimeout(incoming.ringTimer);
    closeIncomingDialog();
    void (async () => {
      await endCall("Previous call ended", "ended");
      activeCall2 = incoming;
      dialogIncoming = incoming;
      updateButtons();
      await acceptCall();
    })();
  });
  document.getElementById("decline-call-button").addEventListener("click", dismissIncoming);
  document.getElementById("incoming-message-button").addEventListener("click", () => {
    const peer = dialogIncoming;
    dismissIncoming();
    if (peer) {
      window.dispatchEvent(new CustomEvent("campus-connect:open-chat", {
        detail: { peerId: peer.peerId, peerName: peer.peerName }
      }));
    }
  });
  document.getElementById("incoming-remind-button").addEventListener("click", () => {
    const peer = dialogIncoming;
    dismissIncoming();
    if (!peer) return;
    const at = Date.now() + 15 * 60 * 1e3;
    addScheduledCall(user.id, {
      peerId: peer.peerId,
      peerName: peer.peerName,
      mode: peer.mode,
      at
    });
    showNotice2("Call reminder set for ".concat(formatReminderTime(at), "."));
  });
  document.getElementById("end-call-button").addEventListener("click", () => void endCall());
  minimizeCallButton == null ? void 0 : minimizeCallButton.addEventListener("click", minimizeActiveCall);
  (_a2 = document.getElementById("return-to-call-button")) == null ? void 0 : _a2.addEventListener("click", restoreActiveCall);
  (_b = document.getElementById("end-mini-call-button")) == null ? void 0 : _b.addEventListener("click", () => void endCall());
  microphoneButton.addEventListener("click", () => {
    var _a3;
    const track = (_a3 = activeCall2 == null ? void 0 : activeCall2.localStream) == null ? void 0 : _a3.getAudioTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    microphoneButton.textContent = track.enabled ? translate("Mute") : translate("Unmute");
  });
  speakerButton == null ? void 0 : speakerButton.addEventListener("click", () => {
    speakerOn = !speakerOn;
    rememberSpeakerPreference(speakerOn);
    refreshSpeakerButton();
    void setCallSpeaker(speakerOn);
    void setCallProximity(Boolean((activeCall2 == null ? void 0 : activeCall2.connectedAt) && activeCall2.mode !== "video" && !speakerOn));
  });
  cameraButton.addEventListener("click", () => {
    var _a3;
    const track = (_a3 = activeCall2 == null ? void 0 : activeCall2.localStream) == null ? void 0 : _a3.getVideoTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    cameraButton.textContent = track.enabled ? translate("Camera") : translate("Cam off");
  });
  startVideoButton.addEventListener("click", () => void shareSource("camera"));
  shareScreenButton.addEventListener("click", () => void shareSource(
    (activeCall2 == null ? void 0 : activeCall2.sharing) === "screen" ? "off" : "screen"
  ));
  shareNotesButton.addEventListener("click", () => void shareSource(
    (activeCall2 == null ? void 0 : activeCall2.sharing) === "notes" ? "off" : "notes"
  ));
  remoteSoundChip == null ? void 0 : remoteSoundChip.addEventListener("click", () => {
    remoteAudio.play().then(hideSoundChip).catch(() => {
      showNotice2(translate("Still no sound. Turn the volume up and check the other phone."), true);
    });
  });
  remoteAudio.addEventListener("playing", hideSoundChip);
  function setBoardMode(mode) {
    whiteboard == null ? void 0 : whiteboard.setMode(mode);
    notesPenButton == null ? void 0 : notesPenButton.classList.toggle("is-on", mode === "pen");
    notesEraserButton == null ? void 0 : notesEraserButton.classList.toggle("is-on", mode === "eraser");
  }
  notesPenButton == null ? void 0 : notesPenButton.addEventListener("click", () => setBoardMode("pen"));
  notesEraserButton == null ? void 0 : notesEraserButton.addEventListener("click", () => setBoardMode("eraser"));
  notesUndoButton == null ? void 0 : notesUndoButton.addEventListener("click", () => whiteboard == null ? void 0 : whiteboard.undo());
  notesClearButton == null ? void 0 : notesClearButton.addEventListener("click", () => whiteboard == null ? void 0 : whiteboard.clear());
  notesStopButton == null ? void 0 : notesStopButton.addEventListener("click", () => void shareSource("off"));
  notesCloseButton == null ? void 0 : notesCloseButton.addEventListener("click", () => notesDialog == null ? void 0 : notesDialog.close());
  notesDialog == null ? void 0 : notesDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    notesDialog.close();
  });
  window.addEventListener("resize", () => {
    if (notesDialog == null ? void 0 : notesDialog.open) whiteboard == null ? void 0 : whiteboard.resize();
  });
  function paintCallSwitches() {
    meterToggleButton == null ? void 0 : meterToggleButton.setAttribute("aria-pressed", meterRequested() ? "true" : "false");
    meterToggleButton == null ? void 0 : meterToggleButton.classList.toggle("is-on", meterRequested());
  }
  meterToggleButton == null ? void 0 : meterToggleButton.addEventListener("click", () => {
    setMeterRequested(!meterRequested());
    paintCallSwitches();
    showNotice2(translate("The sound bars appear in your next call."));
  });
  incomingDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dismissIncoming();
  });
  callDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    void endCall();
  });
  listenForCalls();
  window.addEventListener("pagehide", lowerListeningOnPageHide);
  void cleanExpiredSignals();
  cleanupTimer = window.setInterval(cleanExpiredSignals, 24 * 60 * 60 * 1e3);
  paintCallSwitches();
  updateButtons();
  return {
    setSelectedStudent,
    startCallWith: (student, mode) => {
      setSelectedStudent(student);
      return startCall(mode);
    },
    /* The main Firebase screen can open this chat after the user taps
       Accept on its incoming-call banner. Wait for this call's offer, then
       use the same permission and WebRTC path as the in-call dialog. */
    acceptIncomingCall: async (callId) => {
      const wantedId = String(callId || "");
      if (!wantedId) throw new Error("This incoming call link is incomplete.");
      const deadline = Date.now() + 15e3;
      while (Date.now() < deadline) {
        if ((activeCall2 == null ? void 0 : activeCall2.id) === wantedId && activeCall2.pendingOffer && !activeCall2.isCaller) {
          await acceptCall();
          return;
        }
        if ((activeCall2 == null ? void 0 : activeCall2.id) === wantedId && activeCall2.connectedAt) return;
        await new Promise((resolve) => window.setTimeout(resolve, 200));
      }
      throw new Error("This call expired before it could be answered. Ask the caller to try again.");
    },
    /* Is a live call sitting on this phone right now? The chat asks before
       announcing a dead one, so "Missed call" never contradicts a screen
       that is ringing. */
    hasLiveOffer: () => Boolean(activeCall2 && !activeCall2.isCaller) || Boolean(pendingIncoming),
    hasPendingAnswerTarget: (callId) => {
      const until = answerTargets.get(callId);
      if (!until) return false;
      if (until < Date.now()) {
        answerTargets.delete(callId);
        return false;
      }
      return true;
    },
    /* Has this page actually reached the signalling table yet? Without it a
       slow load could announce "they called" seconds before its own ringing
       dialog appears for that very call. */
    heardFromSignaling: () => subscribed || pollingReady,
    dispose: () => {
      if (activeCall2) finishCall("");
      window.clearInterval(cleanupTimer);
      window.clearInterval(signalPollTimer);
      window.clearTimeout(resubscribeTimer);
      window.clearInterval(listeningHeartbeatTimer);
      resubscribeTimer = 0;
      document.removeEventListener("visibilitychange", onCallPageVisible);
      window.removeEventListener("pagehide", lowerListeningOnPageHide);
      void callWatchListening(false);
      stopWatchingNetworkChanges();
      if (firebase) {
        if (typeof callChannel === "function") callChannel();
        for (const unsubscribe of firebaseCallListeners.values()) unsubscribe();
        firebaseCallListeners.clear();
      } else if (callChannel) void supabase2.removeChannel(callChannel);
      callChannel = null;
    }
  };
}
const EMOJI_GROUPS = [["Smileys & Emotion", "😀😃😄😁😆😅🤣😂🙂🙃🫠😉😊😇🥰😍🤩😘😗☺️😚😙🥲😋😛😜🤪😝🤑🤗🤭🫢🫣🤫🤔🫡🤐🤨😐😑😶🫥😶‍🌫️😏😒🙄😬😮‍💨🤥🫨🙂‍↔️🙂‍↕️😌😔😪🤤😴🫩😷🤒🤕🤢🤮🤧🥵🥶🥴😵😵‍💫🤯🤠🥳🥸😎🤓🧐😕🫤😟🙁☹️😮😯😲😳🥺🥹😦😧😨😰😥😢😭😱😖😣😞😓😩😫🥱😤😡😠🤬😈👿💀☠️💩🤡👹👺👻👽👾🤖😺😸😹😻😼😽🙀😿😾🙈🙉🙊💌💘💝💖💗💓💞💕💟❣️💔❤️‍🔥❤️‍🩹❤️🩷🧡💛💚💙🩵💜🤎🖤🩶🤍💋💯💢💥💫💦💨🕳️💬👁️‍🗨️🗨️🗯️💭💤"], ["People & Body", "👋🤚🖐️✋🖖🫱🫲🫳🫴🫷🫸👌🤌🤏✌️🤞🫰🤟🤘🤙👈👉👆🖕👇☝️🫵👍👎✊👊🤛🤜👏🙌🫶👐🤲🤝🙏✍️💅🤳💪🦾🦿🦵🦶👂🦻👃🧠🫀🫁🦷🦴👀👁️👅👄🫦👶🧒👦👧🧑👱👨🧔🧔‍♂️🧔‍♀️👨‍🦰👨‍🦱👨‍🦳👨‍🦲👩👩‍🦰🧑‍🦰👩‍🦱🧑‍🦱👩‍🦳🧑‍🦳👩‍🦲🧑‍🦲👱‍♀️👱‍♂️🧓👴👵🙍🙍‍♂️🙍‍♀️🙎🙎‍♂️🙎‍♀️🙅🙅‍♂️🙅‍♀️🙆🙆‍♂️🙆‍♀️💁💁‍♂️💁‍♀️🙋🙋‍♂️🙋‍♀️🧏🧏‍♂️🧏‍♀️🙇🙇‍♂️🙇‍♀️🤦🤦‍♂️🤦‍♀️🤷🤷‍♂️🤷‍♀️🧑‍⚕️👨‍⚕️👩‍⚕️🧑‍🎓👨‍🎓👩‍🎓🧑‍🏫👨‍🏫👩‍🏫🧑‍⚖️👨‍⚖️👩‍⚖️🧑‍🌾👨‍🌾👩‍🌾🧑‍🍳👨‍🍳👩‍🍳🧑‍🔧👨‍🔧👩‍🔧🧑‍🏭👨‍🏭👩‍🏭🧑‍💼👨‍💼👩‍💼🧑‍🔬👨‍🔬👩‍🔬🧑‍💻👨‍💻👩‍💻🧑‍🎤👨‍🎤👩‍🎤🧑‍🎨👨‍🎨👩‍🎨🧑‍✈️👨‍✈️👩‍✈️🧑‍🚀👨‍🚀👩‍🚀🧑‍🚒👨‍🚒👩‍🚒👮👮‍♂️👮‍♀️🕵️🕵️‍♂️🕵️‍♀️💂💂‍♂️💂‍♀️🥷👷👷‍♂️👷‍♀️🫅🤴👸👳👳‍♂️👳‍♀️👲🧕🤵🤵‍♂️🤵‍♀️👰👰‍♂️👰‍♀️🤰🫃🫄🤱👩‍🍼👨‍🍼🧑‍🍼👼🎅🤶🧑‍🎄🦸🦸‍♂️🦸‍♀️🦹🦹‍♂️🦹‍♀️🧙🧙‍♂️🧙‍♀️🧚🧚‍♂️🧚‍♀️🧛🧛‍♂️🧛‍♀️🧜🧜‍♂️🧜‍♀️🧝🧝‍♂️🧝‍♀️🧞🧞‍♂️🧞‍♀️🧟🧟‍♂️🧟‍♀️🧌💆💆‍♂️💆‍♀️💇💇‍♂️💇‍♀️🚶🚶‍♂️🚶‍♀️🚶‍➡️🚶‍♀️‍➡️🚶‍♂️‍➡️🧍🧍‍♂️🧍‍♀️🧎🧎‍♂️🧎‍♀️🧎‍➡️🧎‍♀️‍➡️🧎‍♂️‍➡️🧑‍🦯🧑‍🦯‍➡️👨‍🦯👨‍🦯‍➡️👩‍🦯👩‍🦯‍➡️🧑‍🦼🧑‍🦼‍➡️👨‍🦼👨‍🦼‍➡️👩‍🦼👩‍🦼‍➡️🧑‍🦽🧑‍🦽‍➡️👨‍🦽👨‍🦽‍➡️👩‍🦽👩‍🦽‍➡️🏃🏃‍♂️🏃‍♀️🏃‍➡️🏃‍♀️‍➡️🏃‍♂️‍➡️💃🕺🕴️👯👯‍♂️👯‍♀️🧖🧖‍♂️🧖‍♀️🧗🧗‍♂️🧗‍♀️🤺🏇⛷️🏂🏌️🏌️‍♂️🏌️‍♀️🏄🏄‍♂️🏄‍♀️🚣🚣‍♂️🚣‍♀️🏊🏊‍♂️🏊‍♀️⛹️⛹️‍♂️⛹️‍♀️🏋️🏋️‍♂️🏋️‍♀️🚴🚴‍♂️🚴‍♀️🚵🚵‍♂️🚵‍♀️🤸🤸‍♂️🤸‍♀️🤼🤼‍♂️🤼‍♀️🤽🤽‍♂️🤽‍♀️🤾🤾‍♂️🤾‍♀️🤹🤹‍♂️🤹‍♀️🧘🧘‍♂️🧘‍♀️🛀🛌🧑‍🤝‍🧑👭👫👬💏👩‍❤️‍💋‍👨👨‍❤️‍💋‍👨👩‍❤️‍💋‍👩💑👩‍❤️‍👨👨‍❤️‍👨👩‍❤️‍👩👨‍👩‍👦👨‍👩‍👧👨‍👩‍👧‍👦👨‍👩‍👦‍👦👨‍👩‍👧‍👧👨‍👨‍👦👨‍👨‍👧👨‍👨‍👧‍👦👨‍👨‍👦‍👦👨‍👨‍👧‍👧👩‍👩‍👦👩‍👩‍👧👩‍👩‍👧‍👦👩‍👩‍👦‍👦👩‍👩‍👧‍👧👨‍👦👨‍👦‍👦👨‍👧👨‍👧‍👦👨‍👧‍👧👩‍👦👩‍👦‍👦👩‍👧👩‍👧‍👦👩‍👧‍👧🗣️👤👥🫂👪🧑‍🧑‍🧒🧑‍🧑‍🧒‍🧒🧑‍🧒🧑‍🧒‍🧒👣🫆"], ["Animals & Nature", "🐵🐒🦍🦧🐶🐕🦮🐕‍🦺🐩🐺🦊🦝🐱🐈🐈‍⬛🦁🐯🐅🐆🐴🫎🫏🐎🦄🦓🦌🦬🐮🐂🐃🐄🐷🐖🐗🐽🐏🐑🐐🐪🐫🦙🦒🐘🦣🦏🦛🐭🐁🐀🐹🐰🐇🐿️🦫🦔🦇🐻🐻‍❄️🐨🐼🦥🦦🦨🦘🦡🐾🦃🐔🐓🐣🐤🐥🐦🐧🕊️🦅🦆🦢🦉🦤🪶🦩🦚🦜🪽🐦‍⬛🪿🐦‍🔥🐸🐊🐢🦎🐍🐲🐉🦕🦖🐳🐋🐬🦭🐟🐠🐡🦈🐙🐚🪸🪼🦀🦞🦐🦑🦪🐌🦋🐛🐜🐝🪲🐞🦗🪳🕷️🕸️🦂🦟🪰🪱🦠💐🌸💮🪷🏵️🌹🥀🌺🌻🌼🌷🪻🌱🪴🌲🌳🌴🌵🌾🌿☘️🍀🍁🍂🍃🪹🪺🍄🪾"], ["Food & Drink", "🍇🍈🍉🍊🍋🍋‍🟩🍌🍍🥭🍎🍏🍐🍑🍒🍓🫐🥝🍅🫒🥥🥑🍆🥔🥕🌽🌶️🫑🥒🥬🥦🧄🧅🥜🫘🌰🫚🫛🍄‍🟫🫜🍞🥐🥖🫓🥨🥯🥞🧇🧀🍖🍗🥩🥓🍔🍟🍕🌭🥪🌮🌯🫔🥙🧆🥚🍳🥘🍲🫕🥣🥗🍿🧈🧂🥫🍱🍘🍙🍚🍛🍜🍝🍠🍢🍣🍤🍥🥮🍡🥟🥠🥡🍦🍧🍨🍩🍪🎂🍰🧁🥧🍫🍬🍭🍮🍯🍼🥛☕🫖🍵🍶🍾🍷🍸🍹🍺🍻🥂🥃🫗🥤🧋🧃🧉🧊🥢🍽️🍴🥄🔪🫙🏺"], ["Travel & Places", "🌍🌎🌏🌐🗺️🗾🧭🏔️⛰️🌋🗻🏕️🏖️🏜️🏝️🏞️🏟️🏛️🏗️🧱🪨🪵🛖🏘️🏚️🏠🏡🏢🏣🏤🏥🏦🏨🏩🏪🏫🏬🏭🏯🏰💒🗼🗽⛪🕌🛕🕍⛩️🕋⛲⛺🌁🌃🏙️🌄🌅🌆🌇🌉♨️🎠🛝🎡🎢💈🎪🚂🚃🚄🚅🚆🚇🚈🚉🚊🚝🚞🚋🚌🚍🚎🚐🚑🚒🚓🚔🚕🚖🚗🚘🚙🛻🚚🚛🚜🏎️🏍️🛵🦽🦼🛺🚲🛴🛹🛼🚏🛣️🛤️🛢️⛽🛞🚨🚥🚦🛑🚧⚓🛟⛵🛶🚤🛳️⛴️🛥️🚢✈️🛩️🛫🛬🪂💺🚁🚟🚠🚡🛰️🚀🛸🛎️🧳⌛⏳⌚⏰⏱️⏲️🕰️🕛🕧🕐🕜🕑🕝🕒🕞🕓🕟🕔🕠🕕🕡🕖🕢🕗🕣🕘🕤🕙🕥🕚🕦🌑🌒🌓🌔🌕🌖🌗🌘🌙🌚🌛🌜🌡️☀️🌝🌞🪐⭐🌟🌠🌌☁️⛅⛈️🌤️🌥️🌦️🌧️🌨️🌩️🌪️🌫️🌬️🌀🌈🌂☂️☔⛱️⚡❄️☃️⛄☄️🔥💧🌊"], ["Activities", "🎃🎄🎆🎇🧨✨🎈🎉🎊🎋🎍🎎🎏🎐🎑🧧🎀🎁🎗️🎟️🎫🎖️🏆🏅🥇🥈🥉⚽⚾🥎🏀🏐🏈🏉🎾🥏🎳🏏🏑🏒🥍🏓🏸🥊🥋🥅⛳⛸️🎣🤿🎽🎿🛷🥌🎯🪀🪁🔫🎱🔮🪄🎮🕹️🎰🎲🧩🧸🪅🪩🪆♠️♥️♦️♣️♟️🃏🀄🎴🎭🖼️🎨🧵🪡🧶🪢"], ["Objects", "👓🕶️🥽🥼🦺👔👕👖🧣🧤🧥🧦👗👘🥻🩱🩲🩳👙👚🪭👛👜👝🛍️🎒🩴👞👟🥾🥿👠👡🩰👢🪮👑👒🎩🎓🧢🪖⛑️📿💄💍💎🔇🔈🔉🔊📢📣📯🔔🔕🎼🎵🎶🎙️🎚️🎛️🎤🎧📻🎷🪗🎸🎹🎺🎻🪕🥁🪘🪇🪈🪉📱📲☎️📞📟📠🔋🪫🔌💻🖥️🖨️⌨️🖱️🖲️💽💾💿📀🧮🎥🎞️📽️🎬📺📷📸📹📼🔍🔎🕯️💡🔦🏮🪔📔📕📖📗📘📙📚📓📒📃📜📄📰🗞️📑🔖🏷️💰🪙💴💵💶💷💸💳🧾💹✉️📧📨📩📤📥📦📫📪📬📭📮🗳️✏️✒️🖋️🖊️🖌️🖍️📝💼📁📂🗂️📅📆🗒️🗓️📇📈📉📊📋📌📍📎🖇️📏📐✂️🗃️🗄️🗑️🔒🔓🔏🔐🔑🗝️🔨🪓⛏️⚒️🛠️🗡️⚔️💣🪃🏹🛡️🪚🔧🪛🔩⚙️🗜️⚖️🦯🔗⛓️‍💥⛓️🪝🧰🧲🪜🪏⚗️🧪🧫🧬🔬🔭📡💉🩸💊🩹🩼🩺🩻🚪🛗🪞🪟🛏️🛋️🪑🚽🪠🚿🛁🪤🪒🧴🧷🧹🧺🧻🪣🧼🫧🪥🧽🧯🛒🚬⚰️🪦⚱️🧿🪬🗿🪧🪪"], ["Symbols", "🏧🚮🚰♿🚹🚺🚻🚼🚾🛂🛃🛄🛅⚠️🚸⛔🚫🚳🚭🚯🚱🚷📵🔞☢️☣️⬆️↗️➡️↘️⬇️↙️⬅️↖️↕️↔️↩️↪️⤴️⤵️🔃🔄🔙🔚🔛🔜🔝🛐⚛️🕉️✡️☸️☯️✝️☦️☪️☮️🕎🔯🪯♈♉♊♋♌♍♎♏♐♑♒♓⛎🔀🔁🔂▶️⏩⏭️⏯️◀️⏪⏮️🔼⏫🔽⏬⏸️⏹️⏺️⏏️🎦🔅🔆📶🛜📳📴♀️♂️⚧️✖️➕➖➗🟰♾️‼️⁉️❓❔❕❗〰️💱💲⚕️♻️⚜️🔱📛🔰⭕✅☑️✔️❌❎➰➿〽️✳️✴️❇️©️®️™️🫟#️⃣*️⃣0️⃣1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟🔠🔡🔢🔣🔤🅰️🆎🅱️🆑🆒🆓ℹ️🆔Ⓜ️🆕🆖🅾️🆗🅿️🆘🆙🆚🈁🈂️🈷️🈶🈯🉐🈹🈚🈲🉑🈸🈴🈳㊗️㊙️🈺🈵🔴🟠🟡🟢🔵🟣🟤⚫⚪🟥🟧🟨🟩🟦🟪🟫⬛⬜◼️◻️◾◽▪️▫️🔶🔷🔸🔹🔺🔻💠🔘🔳🔲"], ["Flags", "🏁🚩🎌🏴🏳️🏳️‍🌈🏳️‍⚧️🏴‍☠️🇦🇨🇦🇩🇦🇪🇦🇫🇦🇬🇦🇮🇦🇱🇦🇲🇦🇴🇦🇶🇦🇷🇦🇸🇦🇹🇦🇺🇦🇼🇦🇽🇦🇿🇧🇦🇧🇧🇧🇩🇧🇪🇧🇫🇧🇬🇧🇭🇧🇮🇧🇯🇧🇱🇧🇲🇧🇳🇧🇴🇧🇶🇧🇷🇧🇸🇧🇹🇧🇻🇧🇼🇧🇾🇧🇿🇨🇦🇨🇨🇨🇩🇨🇫🇨🇬🇨🇭🇨🇮🇨🇰🇨🇱🇨🇲🇨🇳🇨🇴🇨🇵🇨🇶🇨🇷🇨🇺🇨🇻🇨🇼🇨🇽🇨🇾🇨🇿🇩🇪🇩🇬🇩🇯🇩🇰🇩🇲🇩🇴🇩🇿🇪🇦🇪🇨🇪🇪🇪🇬🇪🇭🇪🇷🇪🇸🇪🇹🇪🇺🇫🇮🇫🇯🇫🇰🇫🇲🇫🇴🇫🇷🇬🇦🇬🇧🇬🇩🇬🇪🇬🇫🇬🇬🇬🇭🇬🇮🇬🇱🇬🇲🇬🇳🇬🇵🇬🇶🇬🇷🇬🇸🇬🇹🇬🇺🇬🇼🇬🇾🇭🇰🇭🇲🇭🇳🇭🇷🇭🇹🇭🇺🇮🇨🇮🇩🇮🇪🇮🇱🇮🇲🇮🇳🇮🇴🇮🇶🇮🇷🇮🇸🇮🇹🇯🇪🇯🇲🇯🇴🇯🇵🇰🇪🇰🇬🇰🇭🇰🇮🇰🇲🇰🇳🇰🇵🇰🇷🇰🇼🇰🇾🇰🇿🇱🇦🇱🇧🇱🇨🇱🇮🇱🇰🇱🇷🇱🇸🇱🇹🇱🇺🇱🇻🇱🇾🇲🇦🇲🇨🇲🇩🇲🇪🇲🇫🇲🇬🇲🇭🇲🇰🇲🇱🇲🇲🇲🇳🇲🇴🇲🇵🇲🇶🇲🇷🇲🇸🇲🇹🇲🇺🇲🇻🇲🇼🇲🇽🇲🇾🇲🇿🇳🇦🇳🇨🇳🇪🇳🇫🇳🇬🇳🇮🇳🇱🇳🇴🇳🇵🇳🇷🇳🇺🇳🇿🇴🇲🇵🇦🇵🇪🇵🇫🇵🇬🇵🇭🇵🇰🇵🇱🇵🇲🇵🇳🇵🇷🇵🇸🇵🇹🇵🇼🇵🇾🇶🇦🇷🇪🇷🇴🇷🇸🇷🇺🇷🇼🇸🇦🇸🇧🇸🇨🇸🇩🇸🇪🇸🇬🇸🇭🇸🇮🇸🇯🇸🇰🇸🇱🇸🇲🇸🇳🇸🇴🇸🇷🇸🇸🇸🇹🇸🇻🇸🇽🇸🇾🇸🇿🇹🇦🇹🇨🇹🇩🇹🇫🇹🇬🇹🇭🇹🇯🇹🇰🇹🇱🇹🇲🇹🇳🇹🇴🇹🇷🇹🇹🇹🇻🇹🇼🇹🇿🇺🇦🇺🇬🇺🇲🇺🇳🇺🇸🇺🇾🇺🇿🇻🇦🇻🇨🇻🇪🇻🇬🇻🇮🇻🇳🇻🇺🇼🇫🇼🇸🇽🇰🇾🇪🇾🇹🇿🇦🇿🇲🇿🇼🏴󠁧󠁢󠁥󠁮󠁧󠁿🏴󠁧󠁢󠁳󠁣󠁴󠁿🏴󠁧󠁢󠁷󠁬󠁳󠁿"]];
const MARKS_EVENT = "campus-connect:marks-updated";
const MAX_LOCAL_IDS = 2e3;
const localKey = (userId) => "campus-connect-message-marks:".concat(userId);
function readLocal(userId) {
  try {
    const parsed = JSON.parse(localStorage.getItem(localKey(userId)) || "{}");
    return {
      reactions: (parsed == null ? void 0 : parsed.reactions) && typeof parsed.reactions === "object" ? parsed.reactions : {},
      stars: Array.isArray(parsed == null ? void 0 : parsed.stars) ? parsed.stars.slice(0, MAX_LOCAL_IDS) : []
    };
  } catch (e) {
    return { reactions: {}, stars: [] };
  }
}
function writeLocal(userId, data) {
  try {
    localStorage.setItem(localKey(userId), JSON.stringify(data));
  } catch (e) {
  }
}
function createMessageMarks({ getSupabase, getUserId, onWarning }) {
  let serverAvailable = true;
  const reactions = /* @__PURE__ */ new Map();
  const stars = /* @__PURE__ */ new Set();
  const loaded = /* @__PURE__ */ new Set();
  function announce(messageId) {
    window.dispatchEvent(new CustomEvent(MARKS_EVENT, { detail: { messageId } }));
  }
  function seedFromLocal() {
    const userId = getUserId();
    if (!userId) return;
    const stored = readLocal(userId);
    for (const [messageId, byUser] of Object.entries(stored.reactions)) {
      if (!byUser || typeof byUser !== "object") continue;
      reactions.set(messageId, { ...reactions.get(messageId), ...byUser });
    }
    for (const messageId of stored.stars) stars.add(messageId);
  }
  function persistLocal(messageId) {
    const userId = getUserId();
    if (!userId) return;
    const stored = readLocal(userId);
    const mine = reactions.get(messageId) || {};
    if (Object.keys(mine).length) stored.reactions[messageId] = mine;
    else delete stored.reactions[messageId];
    stored.stars = [...stars];
    writeLocal(userId, stored);
  }
  async function load(messageIds) {
    const userId = getUserId();
    const supabase2 = getSupabase();
    const ids = (messageIds || []).filter((id) => id && !loaded.has(id));
    if (!userId || !ids.length) return;
    ids.forEach((id) => loaded.add(id));
    if (!supabase2 || !serverAvailable) return;
    try {
      const [{ data: reactionRows, error: reactionError }, { data: starRows, error: starError }] = await Promise.all([
        supabase2.from("message_reactions").select("message_id, user_id, emoji").in("message_id", ids),
        supabase2.from("message_stars").select("message_id").eq("user_id", userId).in("message_id", ids)
      ]);
      if (reactionError || starError) {
        if (isMissingSchemaObject(reactionError) || isMissingSchemaObject(starError)) {
          serverAvailable = false;
          return;
        }
        throw reactionError || starError;
      }
      for (const row of reactionRows || []) {
        const byUser = reactions.get(row.message_id) || {};
        byUser[row.user_id] = row.emoji;
        reactions.set(row.message_id, byUser);
      }
      for (const row of starRows || []) stars.add(row.message_id);
    } catch (error) {
      console.error("Could not load message reactions:", error);
      onWarning == null ? void 0 : onWarning(error);
    }
  }
  function remember(messageId, nextByUser) {
    if (nextByUser && Object.keys(nextByUser).length) reactions.set(messageId, nextByUser);
    else reactions.delete(messageId);
    persistLocal(messageId);
    announce(messageId);
  }
  async function toggleReaction(messageId, emoji) {
    const userId = getUserId();
    const supabase2 = getSupabase();
    if (!userId || !messageId) return;
    const current = { ...reactions.get(messageId) || {} };
    const removing = current[userId] === emoji;
    if (removing) delete current[userId];
    else current[userId] = emoji;
    remember(messageId, current);
    if (!supabase2 || !serverAvailable) return;
    try {
      if (removing) {
        const { error } = await supabase2.from("message_reactions").delete().eq("message_id", messageId).eq("user_id", userId);
        if (error && !isMissingSchemaObject(error)) throw error;
      } else {
        await supabase2.from("message_reactions").delete().eq("message_id", messageId).eq("user_id", userId);
        const { error } = await supabase2.from("message_reactions").insert({
          message_id: messageId,
          user_id: userId,
          emoji
        });
        if (error && !isMissingSchemaObject(error)) throw error;
      }
      serverAvailable = true;
    } catch (error) {
      console.error("Could not save the reaction:", error);
      onWarning == null ? void 0 : onWarning(error);
    }
  }
  async function toggleStar(messageId) {
    const userId = getUserId();
    const supabase2 = getSupabase();
    if (!userId || !messageId) return;
    const adding = !stars.has(messageId);
    if (adding) stars.add(messageId);
    else stars.delete(messageId);
    persistLocal(messageId);
    announce(messageId);
    if (!supabase2 || !serverAvailable) return;
    try {
      const request = adding ? supabase2.from("message_stars").insert({ message_id: messageId, user_id: userId }) : supabase2.from("message_stars").delete().eq("message_id", messageId).eq("user_id", userId);
      const { error } = await request;
      if (error && !isMissingSchemaObject(error)) throw error;
      serverAvailable = true;
    } catch (error) {
      console.error("Could not save the starred message:", error);
      onWarning == null ? void 0 : onWarning(error);
    }
  }
  seedFromLocal();
  return {
    load,
    reactionsFor: (messageId) => reactions.get(messageId) || {},
    myReaction: (messageId) => {
      var _a2;
      const userId = getUserId();
      return userId ? ((_a2 = reactions.get(messageId)) == null ? void 0 : _a2[userId]) || "" : "";
    },
    toggleReaction,
    isStarred: (messageId) => stars.has(messageId),
    toggleStar,
    starCount: () => stars.size,
    onUpdated: (handler) => {
      window.addEventListener(MARKS_EVENT, handler);
      return () => window.removeEventListener(MARKS_EVENT, handler);
    }
  };
}
const GLOBAL_KEY = (userId) => "campus-connect-chat-theme:".concat(userId);
const PRESETS = [
  {
    id: "deep-sea",
    name: "Deep sea",
    light: { wall: "#dce8f2", received: "#ffffff", sent: "#c9e3da" },
    dark: { wall: "#0b1c2b", received: "#17293b", sent: "#123f4f" }
  },
  {
    id: "warm-sand",
    name: "Warm sand",
    light: { wall: "#f5eadb", received: "#fffaf3", sent: "#e6d4b6" },
    dark: { wall: "#211c14", received: "#2f2718", sent: "#43351f" }
  },
  {
    id: "plum",
    name: "Plum",
    light: { wall: "#ecdfef", received: "#ffffff", sent: "#e0cbe8" },
    dark: { wall: "#1a1122", received: "#271a33", sent: "#3b2450" }
  },
  {
    id: "forest",
    name: "Forest",
    light: { wall: "#dfe9df", received: "#ffffff", sent: "#c6e0c6" },
    dark: { wall: "#0f1d15", received: "#17281d", sent: "#22422d" }
  },
  {
    id: "ember",
    name: "Ember",
    light: { wall: "#f6e4dc", received: "#fff8f5", sent: "#f1cfba" },
    dark: { wall: "#221210", received: "#2f1a17", sent: "#4b241c" }
  },
  {
    id: "quiet-grey",
    name: "Quiet grey",
    light: { wall: "#eaeaea", received: "#ffffff", sent: "#d8d8d8" },
    dark: { wall: "#101214", received: "#1b1e21", sent: "#282c30" }
  },
  {
    id: "berry",
    name: "Berry",
    light: { wall: "#f3dbe4", received: "#fff5f9", sent: "#efc6d6" },
    dark: { wall: "#24101a", received: "#331624", sent: "#4f2237" }
  },
  {
    id: "lagoon",
    name: "Lagoon",
    light: { wall: "#d7eeea", received: "#ffffff", sent: "#b9e6dc" },
    dark: { wall: "#07242a", received: "#0e3339", sent: "#134f58" }
  }
];
const INK = "#111b21";
const CHALK = "#e9edef";
function clamp(value) {
  return Math.max(0, Math.min(255, Math.round(value)));
}
function parseHexColor(value) {
  const hex = String(value || "").trim().replace(/^#/, "");
  const full = hex.length === 3 ? hex.split("").map((part) => part + part).join("") : hex;
  if (!/^[0-9a-f]{6}$/i.test(full)) return null;
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
}
function toHex(rgb) {
  return "#".concat(rgb.map((v) => clamp(v).toString(16).padStart(2, "0")).join(""));
}
function mix(from, to, amount) {
  const a = parseHexColor(from);
  const b = parseHexColor(to);
  if (!a || !b) return from;
  return toHex(a.map((value, index) => value + (b[index] - value) * amount));
}
function luminance(color) {
  const rgb = parseHexColor(color);
  if (!rgb) return 1;
  const channels = rgb.map((value) => {
    const s = value / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}
function contrastRatio(a, b) {
  const one = luminance(a);
  const other = luminance(b);
  const lighter = Math.max(one, other);
  const darker = Math.min(one, other);
  return (lighter + 0.05) / (darker + 0.05);
}
function inkOn(background) {
  return contrastRatio(INK, background) >= contrastRatio(CHALK, background) ? INK : CHALK;
}
function isColor(value) {
  return Boolean(parseHexColor(value));
}
function describeThemeId(value) {
  const raw = String(value || "").trim();
  if (!raw || raw === "default") return { kind: "default" };
  if (raw.startsWith("color:")) {
    const color = raw.slice("color:".length);
    return isColor(color) ? { kind: "color", color: toHex(parseHexColor(color)) } : { kind: "default" };
  }
  if (raw.startsWith("preset:")) {
    const id = raw.slice("preset:".length);
    return PRESETS.some((preset) => preset.id === id) ? { kind: "preset", id } : { kind: "default" };
  }
  return { kind: "default" };
}
function themeIdFor(value) {
  const described = describeThemeId(value);
  if (described.kind === "preset") return "preset:".concat(described.id);
  if (described.kind === "color") return "color:".concat(described.color);
  return "";
}
function deriveBubbles(wall) {
  const dark = luminance(wall) < 0.45;
  const received = mix(wall, dark ? "#ffffff" : "#ffffff", dark ? 0.14 : 0.66);
  const sent = mix(wall, "#ffffff", dark ? 0.27 : 0.3);
  return { wall, received, sent };
}
function resolvePalette(theme) {
  if (theme.kind === "preset") {
    const preset = PRESETS.find((item) => item.id === theme.id);
    return { light: preset.light, dark: preset.dark, name: preset.name };
  }
  return {
    light: deriveBubbles(theme.color),
    dark: deriveBubbles(theme.color),
    name: theme.color
  };
}
function themeForValue(value) {
  const described = describeThemeId(value);
  if (described.kind === "default") return null;
  return resolvePalette(described);
}
function buildThemeVars(palette, darkMode) {
  const source = darkMode ? palette.dark : palette.light;
  const text = inkOn(source.sent) === inkOn(source.received) ? inkOn(source.sent) : (luminance(source.sent) + luminance(source.received)) / 2 > 0.4 ? INK : CHALK;
  const header = mix(source.wall, text, darkMode ? 0.1 : 0.06);
  return {
    "--page": source.wall,
    "--received": source.received,
    "--sent": source.sent,
    "--text": text,
    "--muted": mix(text, source.wall, 0.42),
    "--border": mix(text, source.wall, 0.72),
    "--panel": header,
    "--input": mix(source.wall, text, darkMode ? 0.12 : 0.05),
    "--chat-theme-wall": source.wall,
    "--chat-theme-sent": source.sent,
    "--chat-theme-received": source.received
  };
}
const VAR_NAMES = [
  "--page",
  "--received",
  "--sent",
  "--text",
  "--muted",
  "--border",
  "--panel",
  "--input",
  "--chat-theme-wall",
  "--chat-theme-sent",
  "--chat-theme-received"
];
function applyChatTheme(element, value, darkMode) {
  if (!element) return false;
  const palette = themeForValue(value);
  if (!palette) {
    clearChatTheme(element);
    return false;
  }
  const vars = buildThemeVars(palette, darkMode);
  for (const name of VAR_NAMES) {
    element.style.setProperty(name, vars[name]);
  }
  element.setAttribute("data-chat-theme", palette.name || "custom");
  return true;
}
function clearChatTheme(element) {
  if (!element) return;
  for (const name of VAR_NAMES) {
    element.style.removeProperty(name);
  }
  element.removeAttribute("data-chat-theme");
}
function readGlobalTheme(userId) {
  if (!userId) return "";
  try {
    return themeIdFor(localStorage.getItem(GLOBAL_KEY(userId)) || "");
  } catch (e) {
    return "";
  }
}
function writeGlobalTheme(userId, value) {
  if (!userId) return;
  try {
    const id = themeIdFor(value);
    if (id) localStorage.setItem(GLOBAL_KEY(userId), id);
    else localStorage.removeItem(GLOBAL_KEY(userId));
  } catch (e) {
  }
}
function clearUserChatTheme(userId) {
  if (!userId) return;
  try {
    localStorage.removeItem(GLOBAL_KEY(userId));
  } catch (e) {
  }
}
function createChatLock({ getUserId }) {
  const unlocked = /* @__PURE__ */ new Set();
  let identity = null;
  let identityFor = null;
  function currentIdentity() {
    const userId = getUserId();
    if (!identity || identityFor !== userId) {
      identityFor = userId;
      identity = createIdentityLock({ userId, namespace: "chat" });
    }
    return identity;
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") unlocked.clear();
  });
  return {
    configured: () => currentIdentity().configured(),
    biometricReady: () => currentIdentity().biometricReady(),
    webAuthnReady: () => currentIdentity().webAuthnReady(),
    /* Called before a chat is opened. Resolves true once the person has
       proven who they are, and throws if they back out — the chat then
       simply stays shut. */
    async require(peerId2, title) {
      const gate = currentIdentity();
      if (!peerId2 || !gate.configured()) return true;
      if (unlocked.has(peerId2)) return true;
      await gate.verify({
        reason: title ? "Unlock ".concat(title) : "Unlock this chat",
        title: "Locked chat",
        description: "Verify your identity to read this conversation."
      });
      unlocked.add(peerId2);
      return true;
    },
    /* Turning a lock on has to leave something to unlock with, so the
       first one sets up biometrics or a PIN. */
    async ensureSetup(title) {
      const gate = currentIdentity();
      if (gate.configured()) return true;
      await gate.enable({
        reason: "Lock ".concat(title || "a chat"),
        title: "Locked chat",
        description: "Choose how to unlock your locked chats."
      });
      return true;
    },
    release(peerId2) {
      unlocked.delete(peerId2);
    }
  };
}
const DATABASE_NAME = "campus-connect-outbox";
const STORE_NAME = "pending-messages";
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE_NAME, { keyPath: "rowId" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("The message outbox is blocked by another tab."));
  });
}
async function withStore(mode, operation) {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, mode);
      const request = operation(transaction.objectStore(STORE_NAME));
      transaction.oncomplete = () => resolve(request && request.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error || new Error("The queued message could not be saved."));
    });
  } finally {
    database.close();
  }
}
function savePending(entry) {
  return withStore("readwrite", (store) => store.put({
    rowId: entry.rowId,
    kind: entry.kind,
    recipientId: entry.recipientId || "",
    communityId: entry.communityId || "",
    content: entry.content || "",
    mediaUrl: entry.mediaUrl || "",
    file: entry.file || null,
    viewOnce: Boolean(entry.viewOnce),
    replySnapshot: entry.replySnapshot || null,
    createdAt: entry.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
    savedAt: entry.savedAt || Date.now(),
    attempts: entry.attempts || 0
  }));
}
function listPending() {
  return withStore("readonly", (store) => store.getAll()).then((rows) => {
    const list = Array.isArray(rows) ? rows : [];
    list.sort((a, b) => a.savedAt - b.savedAt);
    return list;
  });
}
function clearPending(rowId) {
  return withStore("readwrite", (store) => store.delete(rowId));
}
function updatePendingContent(rowId, content) {
  return withStore("readwrite", (store) => {
    const request = store.get(rowId);
    request.onsuccess = () => {
      if (!request.result) return;
      request.result.content = content;
      store.put(request.result);
    };
    return request;
  });
}
function bumpAttempts(rowId) {
  return withStore("readwrite", (store) => {
    const get = store.get(rowId);
    get.onsuccess = () => {
      const row = get.result;
      if (!row) return;
      row.attempts = (row.attempts || 0) + 1;
      store.put(row);
    };
    return get;
  });
}
const SecureScreen = registerPlugin("SecureScreen");
const clearPreloadRetry = installVitePreloadRecovery();
installProfilePhotoViewer();
initializeLanguageSelector();
initializeAppInstallation();
initializeAppSharing();
initializeSettingsMenus();
mirrorClass(document.getElementById("messaging"), document.body, "chat-open");
const elements = {
  messaging: document.getElementById("messaging"),
  search: document.getElementById("conversation-search"),
  conversationList: document.getElementById("conversation-list"),
  communityPanel: document.getElementById("communities-panel"),
  communitiesList: document.getElementById("communities-list"),
  communityForm: document.getElementById("community-form"),
  communityNotice: document.getElementById("community-notice"),
  chatFilters: document.getElementById("chat-filters"),
  chatMessages: document.getElementById("chat-messages"),
  chatName: document.getElementById("chat-name"),
  chatAvatar: document.getElementById("chat-avatar"),
  chatStatus: document.getElementById("chat-status"),
  messageForm: document.getElementById("message-form"),
  messageInput: document.getElementById("message-input"),
  sendButton: document.getElementById("send-button"),
  mediaInput: document.getElementById("message-media"),
  callActions: document.getElementById("call-actions"),
  notice: document.getElementById("message-notice"),
  themeToggle: document.getElementById("theme-toggle")
};
const callsSearch = document.getElementById("calls-search");
const callsGenderSearch = document.getElementById("calls-gender-search");
const genderSearch = document.getElementById("gender-search");
const callDirectory = document.getElementById("call-directory");
const callsNotice = document.getElementById("calls-notice");
const callHistory = document.getElementById("call-history");
const callsPicker = document.getElementById("calls-picker");
const callsAddButton = document.getElementById("calls-add-button");
const callsMenuButton = document.getElementById("calls-menu-button");
const callsMenuDialog = document.getElementById("calls-menu-dialog");
const callWatchButton = document.getElementById("call-watch-button");
const appBadgeRow = document.getElementById("app-badge-row");
const appBadgeButton = document.getElementById("app-badge-button");
const appBadgeHint = document.getElementById("app-badge-hint");
const callCrashLine = document.getElementById("call-crash-line");
const clearCallHistoryButton = document.getElementById("clear-call-history-button");
const keypadDialog = document.getElementById("keypad-dialog");
const dialDisplay = document.getElementById("dial-display");
const dialPad = document.getElementById("dial-pad");
const dialCallLink = document.getElementById("dial-call-button");
const dialFindButton = document.getElementById("dial-find-button");
const dialResult = document.getElementById("dial-result");
const scheduleCallDialog = document.getElementById("schedule-call-dialog");
const scheduleCallContact = document.getElementById("schedule-call-contact");
const scheduleCallTime = document.getElementById("schedule-call-time");
const scheduleCallSaveButton = document.getElementById("schedule-call-save");
const scheduleCallCancelButton = document.getElementById("schedule-call-cancel");
const newChatDialog = document.getElementById("new-chat-dialog");
const newChatSearch = document.getElementById("new-chat-search");
const newChatBody = document.getElementById("new-chat-body");
const newChatResult = document.getElementById("new-chat-result");
const newChatCloseButton = document.getElementById("new-chat-close");
const newChatGroupButton = document.getElementById("new-chat-group");
const newChatContactButton = document.getElementById("new-chat-contact");
const chatGroupButton = document.getElementById("chat-group-button");
const groupCreateDialog = document.getElementById("group-create-dialog");
const groupCreateDialogTitle = document.getElementById("group-create-title");
const groupCreateCloseButton = document.getElementById("group-create-close");
const groupCreateCancelButton = document.getElementById("group-create-cancel");
const groupCreateSaveButton = document.getElementById("group-create-save");
const groupNameField = document.getElementById("group-name-field");
const groupMemberSearch = document.getElementById("group-member-search");
const groupPickedLine = document.getElementById("group-picked");
const groupMemberBody = document.getElementById("group-member-body");
const groupInfoDialog = document.getElementById("group-info-dialog");
const groupInfoCloseButton = document.getElementById("group-info-close");
const groupInfoName = document.getElementById("group-info-name");
const groupInfoCount = document.getElementById("group-info-count");
const groupInfoAdmin = document.getElementById("group-info-admin");
const groupInfoNameField = document.getElementById("group-info-name-field");
const groupInfoRenameButton = document.getElementById("group-info-rename");
const groupInfoAddButton = document.getElementById("group-info-add");
const groupInfoMembers = document.getElementById("group-info-members");
const groupInfoLeaveButton = document.getElementById("group-info-leave");
const groupInfoDeleteButton = document.getElementById("group-info-delete");
const groupInfoNotice = document.getElementById("group-info-notice");
const memberProfileDialog = document.getElementById("member-profile-dialog");
const memberProfileAvatar = document.getElementById("member-profile-avatar");
const startRecordingButton = document.getElementById("start-voice-recording");
const sendVoiceButton = document.getElementById("send-voice-message");
const discardVoiceButton = document.getElementById("discard-voice-message");
const voiceRecorder = document.getElementById("voice-recorder");
const recTimer = document.getElementById("rec-timer");
const recWave = document.getElementById("rec-wave");
const recPlay = document.getElementById("rec-play");
const attachButton = document.getElementById("attach-button");
const attachMenu = document.getElementById("attach-menu");
const emojiToggle = document.getElementById("emoji-toggle");
const emojiPicker = document.getElementById("emoji-picker");
const cameraShortcut = document.getElementById("camera-shortcut");
const blockedMembersList = document.getElementById("blocked-members-list");
const blockChatMemberButton = document.getElementById("block-chat-member");
const messageMemberProfileButton = document.getElementById("message-member-profile");
const invitePanel = document.getElementById("invite-panel");
const inviteHandle = document.getElementById("invite-handle");
const inviteLinkOutput = document.getElementById("invite-link");
const inviteQrContainer = document.getElementById("invite-qr");
const copyInviteLinkButton = document.getElementById("copy-invite-link");
const shareInviteLinkButton = document.getElementById("share-invite-link");
const chatFilterButtons = [...document.querySelectorAll("[data-chat-filter]")];
const chatHeading = document.querySelector(".conversation-heading");
const chatOptionsButton = document.getElementById("chat-options-button");
const chatCameraButton = document.getElementById("chat-camera-button");
const chatNewButton = document.getElementById("chat-new-button");
const renameContactButton = document.getElementById("rename-contact-button");
const contactNameDialog = document.getElementById("contact-name-dialog");
const contactNameInput = document.getElementById("contact-name-input");
const saveContactNameButton = document.getElementById("save-contact-name-button");
const clearContactNameButton = document.getElementById("clear-contact-name-button");
const cancelContactNameButton = document.getElementById("cancel-contact-name-button");
const messageActionDialog = document.getElementById("message-action-dialog");
const editMessageButton = document.getElementById("edit-message-button");
const deleteMessageMeButton = document.getElementById("delete-message-me-button");
const deleteMessageAllButton = document.getElementById("delete-message-all-button");
const messageActionHint = document.getElementById("message-action-hint");
const closeMessageActionButton = document.getElementById("close-message-action-button");
const navChatsBadge = document.getElementById("nav-chats-badge");
let unreadAlertsPending = false;
const navProfilePhoto = document.getElementById("nav-profile-photo");
const REFRESH_INTERVAL_MS = 6e4;
const MESSAGE_POLL_INTERVAL_MS = 3e4;
const MESSAGES_PER_PAGE = 100;
const UNREAD_COUNT_LIMIT = 2e3;
const MESSAGE_BASE_SELECT = "id, sender_id, receiver_id, content, media_url, created_at, is_read";
const MESSAGE_ACTION_SELECT = "".concat(MESSAGE_BASE_SELECT, ", edited_at, deleted_for_everyone, deleted_by");
const MESSAGE_RICH_SELECT = "".concat(MESSAGE_ACTION_SELECT, ", reply_to, reply_preview");
const MESSAGE_EDIT_WINDOW_MS = 20 * 60 * 1e3;
const MESSAGE_RECALL_WINDOW_MS = 15 * 60 * 1e3;
const SEND_IDLE_TIMEOUT_MS = 2e4;
const PROFILE_REFRESH_INTERVAL_MS = 6e4;
let supabase;
let currentUser;
let chatPromotionRows = [];
let chatPromotionLoadStarted = false;
let appLock;
let uploadCampusMedia;
const signedChatMediaUrls = /* @__PURE__ */ new Map();
const pendingChatMediaUrls = /* @__PURE__ */ new Map();
const failedChatMediaUrls = /* @__PURE__ */ new Set();
const CHAT_MEDIA_LINK_SECONDS = 15 * 60;
let validateCampusMedia;
let prepareImageForUpload;
let prepareVideoForUpload;
let students = [];
let allStudents = [];
let phoneSearchMatchIds = /* @__PURE__ */ new Set();
let myStaffRole = false;
let followingStudentIds = /* @__PURE__ */ new Set();
let followerStudentIds = /* @__PURE__ */ new Set();
let blockedStudentIds = /* @__PURE__ */ new Set();
const contactNames = /* @__PURE__ */ new Map();
let lastSeenByStudent = /* @__PURE__ */ new Map();
let socialAccessMigrationReady = false;
let presenceWarningShown = false;
let communities = [];
let communityMemberships = /* @__PURE__ */ new Set();
let myGroups = [];
let groupsAvailable = true;
let groupMemberCache = [];
let groupPickerMode = "create";
let groupPickerTarget = null;
const groupPickedIds = /* @__PURE__ */ new Set();
let latestByStudent = /* @__PURE__ */ new Map();
let activeStudent = null;
let activeCommunity = null;
let chatActivity = null;
let peerActivity = "";
let memberProfileStudent = null;
let activeChatFilter = "all";
let favoriteStudentIds = /* @__PURE__ */ new Set();
let favoriteStorageKey = "";
let pendingChatInviteIds = /* @__PURE__ */ new Set();
let pendingChatInviteStorageKey = "";
let displayedMessages = [];
const failedSends = /* @__PURE__ */ new Map();
let hasOlderMessages = false;
let isLoadingOlderMessages = false;
let olderMessagesRequestId = 0;
let refreshTimer;
let messagesPollTimer;
let isRefreshing = false;
let lastProfilesRefreshAt = 0;
let messagesChannel;
let messagesRealtimeConnected = false;
let conversationLoadId = 0;
let chatActionsAvailable = true;
let replyColumnsAvailable = true;
let actionMessage = null;
let contextMessage = null;
let pendingReply = null;
let inlineEditMessage = null;
const forwardTargets = /* @__PURE__ */ new Set();
let callManager;
let searchRequestId = 0;
let searchDebounceTimer;
let mediaRecorder;
let recordingStream;
let recordingChunks = [];
let recordedVoiceFile;
let recordingTimer;
let recordingStartedAt;
let recorderAnalyser;
let recorderContext;
let recorderRaf;
let voicePreviewAudio;
let voicePreviewUrl;
let voiceRecorderMode = "hidden";
const RECORDER_BAR_COUNT = 40;
const MAX_RECORDING_MS = 10 * 60 * 1e3;
function applyAccessMode() {
  elements.mediaInput.disabled = elements.messageInput.disabled;
  attachButton.disabled = elements.messageInput.disabled;
  emojiToggle.disabled = elements.messageInput.disabled;
  cameraShortcut.disabled = elements.mediaInput.disabled;
  chatCameraButton.disabled = elements.messageInput.disabled;
  chatNewButton.disabled = !currentUser;
  chatOptionsButton.disabled = elements.messageInput.disabled;
  startRecordingButton.disabled = !currentUser || !activeStudent && (!activeCommunity || activeCommunity.kind === "channel" && activeCommunity.owner_id !== currentUser.id);
  syncComposer();
  elements.callActions.classList.toggle("hidden", !activeStudent);
  elements.communityForm.querySelector('button[type="submit"]').disabled = !currentUser;
  blockChatMemberButton.hidden = !activeStudent;
  blockChatMemberButton.textContent = translate(
    activeStudent && blockedStudentIds.has(activeStudent.id) ? "Unblock" : "Block"
  );
}
const PROFILE_BASE_COLUMNS = "id, username, full_name, gender, course, bio, avatar_url, contact_email, contact_phone, share_email, share_phone, is_discoverable";
function profileColumns() {
  return PROFILE_BASE_COLUMNS + roleColumn();
}
function hiddenByRolePrivacy(profile) {
  if (myStaffRole || profile.role !== "lecturer") return false;
  return !latestByStudent.has(profile.id) && !followerStudentIds.has(profile.id) && !followingStudentIds.has(profile.id);
}
async function loadMyStaffRole() {
  if (!currentUser) return;
  const run = (columns) => supabase.from("profiles").select(columns).eq("id", currentUser.id).maybeSingle();
  let { data, error } = await run(profileColumns());
  if (error && noteMissingRoleColumn(error)) {
    ({ data } = await run(PROFILE_BASE_COLUMNS));
  }
  const role = (data == null ? void 0 : data.role) || "student";
  myStaffRole = role === "lecturer" || role === "admin";
}
function isMissingMigrationObject(error) {
  return (error == null ? void 0 : error.code) === "42P01" || (error == null ? void 0 : error.code) === "42883" || (error == null ? void 0 : error.code) === "42703" || (error == null ? void 0 : error.code) === "PGRST202" || (error == null ? void 0 : error.code) === "PGRST204" || (error == null ? void 0 : error.code) === "PGRST205";
}
function messageSelectColumns() {
  return replyColumnsAvailable ? MESSAGE_RICH_SELECT : chatActionsAvailable ? MESSAGE_ACTION_SELECT : MESSAGE_BASE_SELECT;
}
async function selectMessages(configure) {
  let columns = messageSelectColumns();
  let result = await configure(columns);
  while (result.error && isMissingMigrationObject(result.error) && columns !== MESSAGE_BASE_SELECT) {
    if (columns === MESSAGE_RICH_SELECT) {
      replyColumnsAvailable = false;
      columns = MESSAGE_ACTION_SELECT;
    } else {
      chatActionsAvailable = false;
      columns = MESSAGE_BASE_SELECT;
    }
    result = await configure(columns);
  }
  return result;
}
function visibleForMe(messages, peerId2) {
  if (!currentUser) return messages;
  const clearedAt = peerId2 ? Date.parse(chatOrganize.flagsFor(peerId2).clearedAt) : NaN;
  return messages.filter((message) => !(message.deleted_by || []).includes(currentUser.id) && (!Number.isFinite(clearedAt) || new Date(message.created_at).getTime() > clearedAt));
}
function reportPartialLoadFailure(label, error) {
  if (!error) return;
  console.error("Could not load ".concat(label, ":"), error);
  if (isNetworkError(error)) {
    setOfflineBanner(true);
    return;
  }
  if (isMissingMigrationObject(error)) {
    showMigrationWarning();
    return;
  }
  showNotice("Could not load ".concat(label, ": ").concat(error.message), true);
}
async function runUiStep(label, step) {
  try {
    await step();
  } catch (error) {
    console.error("Could not render ".concat(label, ":"), error);
    if (isNetworkError(error)) {
      setOfflineBanner(true);
      if (label === "conversation list") renderStudents();
      return;
    }
    showNotice("Could not render ".concat(label, ": ").concat(error.message || error), true);
  }
}
function showMigrationWarning() {
  if (presenceWarningShown) return;
  presenceWarningShown = true;
  showSetupCard({
    target: "#conversation-list",
    position: "before",
    reason: translate("Chats work, but online status, blocking and saved contact names still need one database update.")
  });
}
async function updateLastSeen() {
  if (!currentUser || !navigator.onLine || document.visibilityState !== "visible") return;
  let error;
  try {
    ({ error } = await supabase.rpc("update_last_seen"));
  } catch (requestError) {
    if (isNetworkError(requestError)) {
      setOfflineBanner(true);
      return;
    }
    throw requestError;
  }
  if (!error) return;
  console.error("Could not update online status:", error);
  if (isNetworkError(error)) {
    setOfflineBanner(true);
    return;
  }
  if (isMissingMigrationObject(error)) {
    showMigrationWarning();
    return;
  }
  showNotice("Could not update online status: ".concat(error.message), true);
}
function showNotice(message, isError = false) {
  if (message && /offline|connection|network.*(?:unavailable|failed|error)|(?:fetch|request).*(?:failed|unavailable)|failed to fetch|signaling is unavailable/i.test(message)) {
    message = "";
    isError = false;
  }
  elements.notice.textContent = message;
  elements.notice.classList.toggle("error", isError);
  callsNotice.textContent = message;
  callsNotice.classList.toggle("error", isError);
}
function persistPendingChatInvites() {
  if (!pendingChatInviteStorageKey) return;
  try {
    localStorage.setItem(
      pendingChatInviteStorageKey,
      JSON.stringify([...pendingChatInviteIds])
    );
  } catch (error) {
    console.error("Could not save pending chat invitations:", error);
    showNotice("Could not save pending chat invitations: ".concat(error.message), true);
  }
}
function setAvatarContent(container, profile) {
  setMemberAvatar(container, profile);
}
function studentName(student) {
  return contactNames.get(student == null ? void 0 : student.id) || memberDisplayName(student);
}
function openMemberProfile(student) {
  memberProfileStudent = student;
  setAvatarContent(memberProfileAvatar, student);
  const profileName = document.getElementById("member-profile-name");
  profileName.textContent = studentName(student);
  appendRoleBadge(profileName, student);
  document.getElementById("member-profile-username").textContent = "";
  document.getElementById("member-profile-course").textContent = student.course || "";
  document.getElementById("member-profile-bio").textContent = student.bio || "";
  const sharedContacts = [
    student.share_email && student.contact_email ? student.contact_email : "",
    student.share_phone && student.contact_phone ? student.contact_phone : ""
  ].filter(Boolean);
  document.getElementById("member-profile-contact").textContent = sharedContacts.join(" · ");
  const isBlocked = blockedStudentIds.has(student.id);
  messageMemberProfileButton.disabled = isBlocked;
  messageMemberProfileButton.textContent = translate(
    isBlocked ? "Unblock this member first" : "Message"
  );
  memberProfileDialog.showModal();
}
function genderLabel(gender) {
  if (gender === "male") return translate("Male");
  if (gender === "female") return translate("Female");
  if (gender === "other") return translate("Other genders");
  return "";
}
function formatTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(void 0, {
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}
function renderEmptyMessage(text, withLoginLink = false, welcome = false) {
  const empty = document.createElement("div");
  empty.className = "empty-state";
  if (welcome) {
    empty.classList.add("chat-welcome");
    const heading = document.createElement("strong");
    heading.textContent = translate("No messages here yet…");
    const prompt = document.createElement("p");
    prompt.textContent = translate("Send a message or tap the greeting below.");
    const greeting = document.createElement("button");
    greeting.type = "button";
    greeting.className = "chat-welcome-greeting";
    greeting.textContent = "👋";
    greeting.setAttribute("aria-label", translate("Send a greeting"));
    greeting.addEventListener("click", () => {
      elements.messageInput.value = "👋";
      syncComposer();
      elements.messageForm.requestSubmit();
    });
    empty.append(heading, prompt, greeting);
  } else {
    empty.textContent = text;
  }
  if (withLoginLink) {
    empty.append(" ");
    const link = document.createElement("a");
    link.href = "/";
    link.textContent = "Log in from the home page.";
    empty.appendChild(link);
  }
  elements.chatMessages.replaceChildren(empty);
}
const VIEW_ONCE_MARK = "👻 View once\n";
const pollByMessage = /* @__PURE__ */ new Map();
const viewOnceOpens = /* @__PURE__ */ new Map();
const openingViewOnce = /* @__PURE__ */ new Set();
const pollCheckedDone = /* @__PURE__ */ new Set();
const pollRetryAt = /* @__PURE__ */ new Map();
let opensLastFetchAt = 0;
let votesLastFetchAt = 0;
let pendingViewOnce = false;
function isViewOnceMessage(message) {
  return Boolean(message && String(message.content || "").startsWith(VIEW_ONCE_MARK));
}
function viewOnceCaption(message) {
  return String(message.content || "").slice(VIEW_ONCE_MARK.length).trim();
}
function viewOnceOpenedFor(message) {
  const opens = viewOnceOpens.get(message.id);
  if (!opens || !opens.size || !currentUser) return false;
  const viewerId = message.sender_id === currentUser.id ? message.receiver_id : currentUser.id;
  return Boolean(viewerId && opens.has(viewerId));
}
async function hydrateInteractive(messages) {
  if (!supabase || !currentUser) return;
  const now = Date.now();
  let changed = false;
  const wanted = messages.filter((message) => {
    if (!message.id || String(message.id).startsWith("pending")) return false;
    if (pollByMessage.has(message.id) || pollCheckedDone.has(message.id)) return false;
    const retry = pollRetryAt.get(message.id);
    return retry === void 0 || now >= retry;
  }).slice(-160);
  if (wanted.length) {
    const ids = wanted.map((message) => message.id);
    const birth = new Map(wanted.map((message) => [message.id, new Date(message.created_at || 0).getTime()]));
    try {
      const { data, error } = await supabase.from("polls").select("id, message_id, options, poll_votes(user_id, option_index)").in("message_id", ids);
      if (error) throw error;
      const found = /* @__PURE__ */ new Set();
      for (const row of data || []) {
        found.add(row.message_id);
        pollByMessage.set(row.message_id, {
          id: row.id,
          options: Array.isArray(row.options) ? row.options : [],
          votes: (row.poll_votes || []).map((vote) => ({
            userId: vote.user_id,
            index: Number(vote.option_index)
          }))
        });
        pollCheckedDone.add(row.message_id);
        changed = true;
      }
      for (const id of ids) {
        if (found.has(id) || pollCheckedDone.has(id)) continue;
        if (now - (birth.get(id) || 0) < 5 * 60 * 1e3) pollRetryAt.set(id, now + 1e4);
        else pollCheckedDone.add(id);
      }
    } catch (error) {
      if (isMissingMigrationObject(error)) {
        for (const id of ids) pollCheckedDone.add(id);
      } else {
        for (const id of ids) pollRetryAt.set(id, now + 6e4);
      }
      console.warn("Polls are not available on this database yet:", error.message);
    }
  }
  const ghosts = messages.filter((message) => message.id && !String(message.id).startsWith("pending") && isViewOnceMessage(message) && message.media_url && !viewOnceOpenedFor(message));
  if (ghosts.length && now - opensLastFetchAt >= 2e4) {
    opensLastFetchAt = now;
    try {
      const { data, error } = await supabase.from("view_once_opens").select("message_id, viewer_id").in("message_id", ghosts.slice(0, 160).map((message) => message.id));
      if (error) throw error;
      for (const row of data || []) {
        const opens = viewOnceOpens.get(row.message_id) || /* @__PURE__ */ new Set();
        if (!opens.has(row.viewer_id)) {
          opens.add(row.viewer_id);
          viewOnceOpens.set(row.message_id, opens);
          changed = true;
        }
      }
    } catch (error) {
      console.warn("View-once records are not available yet:", error.message);
    }
  }
  const threadIds = new Set(messages.map((message) => message.id));
  const livePolls = [];
  for (const [messageId, poll] of pollByMessage.entries()) {
    if (poll.id && threadIds.has(messageId) && !poll.pendingCreate) livePolls.push(poll);
  }
  if (livePolls.length && now - votesLastFetchAt >= 2e4) {
    votesLastFetchAt = now;
    try {
      const { data, error } = await supabase.from("poll_votes").select("poll_id, user_id, option_index").in("poll_id", livePolls.slice(0, 40).map((poll) => poll.id));
      if (error) throw error;
      const byPoll = new Map(livePolls.map((poll) => [poll.id, []]));
      for (const row of data || []) {
        const list = byPoll.get(row.poll_id);
        if (list) list.push({ userId: row.user_id, index: Number(row.option_index) });
      }
      for (const poll of livePolls) {
        const votes = byPoll.get(poll.id) || [];
        if (JSON.stringify(votes) !== JSON.stringify(poll.votes)) {
          poll.votes = votes;
          changed = true;
        }
      }
    } catch (error) {
      console.warn("Could not refresh the votes:", error.message);
    }
  }
  if (changed) renderMessages(displayedMessages, false);
}
function buildPollCard(message) {
  const poll = pollByMessage.get(message.id);
  if (!poll || !poll.id || !poll.options.length) return null;
  const card = document.createElement("div");
  card.className = "poll-card";
  const counts = poll.options.map(() => 0);
  for (const vote of poll.votes) if (counts[vote.index] !== void 0) counts[vote.index] += 1;
  const total = poll.votes.length;
  const myVote = currentUser ? poll.votes.find((vote) => vote.userId === currentUser.id) : null;
  poll.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "poll-option";
    if (myVote && myVote.index === index) button.classList.add("my-vote");
    const share = total ? Math.round(counts[index] / total * 100) : 0;
    const bar = document.createElement("span");
    bar.className = "poll-bar";
    bar.style.width = "".concat(share, "%");
    const label = document.createElement("span");
    label.className = "poll-label";
    label.textContent = "".concat(option, "  ·  ").concat(counts[index]);
    button.append(bar, label);
    button.addEventListener("click", () => {
      void castVote(poll, index);
    });
    card.appendChild(button);
  });
  const tally = document.createElement("div");
  tally.className = "poll-total";
  tally.textContent = total ? "".concat(total, " ").concat(translate("votes")) : translate("No votes yet");
  card.appendChild(tally);
  return card;
}
async function castVote(poll, index) {
  if (!currentUser || !poll.id) return;
  const previous = poll.votes.find((vote) => vote.userId === currentUser.id);
  const local = poll.votes.filter((vote) => vote.userId !== currentUser.id);
  if (previous && previous.index === index) {
    try {
      const { error } = await supabase.from("poll_votes").delete().eq("poll_id", poll.id).eq("user_id", currentUser.id);
      if (error) throw error;
      poll.votes = local;
    } catch (error) {
      console.error("Could not retract the vote:", error.message);
      showNotice(translate("Your vote could not be saved."), true);
      return;
    }
  } else {
    try {
      const { error } = await supabase.from("poll_votes").upsert(
        { poll_id: poll.id, user_id: currentUser.id, option_index: index },
        { onConflict: "poll_id,user_id" }
      );
      if (error) throw error;
      poll.votes = [...local, { userId: currentUser.id, index }];
    } catch (error) {
      console.error("Could not save the vote:", error.message);
      showNotice(translate("Your vote could not be saved."), true);
      return;
    }
  }
  renderMessages(displayedMessages, false);
}
function likeReaction(message) {
  if (!message || message.pending || !message.id) return;
  if (messageMarks.myReaction(message.id)) return;
  void messageMarks.toggleReaction(message.id, "❤️");
}
function buildViewOnceBubble(message) {
  const opened = viewOnceOpenedFor(message);
  const sent = message.sender_id === (currentUser == null ? void 0 : currentUser.id);
  const veil = document.createElement("button");
  veil.type = "button";
  veil.className = "view-once-veil";
  veil.classList.toggle("is-sent", sent);
  veil.classList.toggle("is-opened", opened);
  const mediaRef = String(message.view_once_mime_type || message.media_url || "").replace(/^(?:view-once-media|private-media):/, "");
  const mediaLabel = mediaRef.startsWith("video/") || isVideoUrl(mediaRef) ? translate("Video") : translate("Photo");
  veil.classList.toggle("is-failed", Boolean(message.failed));
  veil.textContent = opened ? "✓ ".concat(translate("Opened")) : sent && message.failed ? "① ".concat(mediaLabel, " · ").concat(translate("Not delivered")) : sent ? "① ".concat(mediaLabel) : "① ".concat(translate("Tap to view"));
  veil.setAttribute("aria-label", opened ? translate("Opened") : sent ? "".concat(translate("View once"), ": ").concat(mediaLabel) : translate("Tap to view"));
  if (message.failed && sent) {
    veil.addEventListener("click", (event) => {
      event.stopPropagation();
      void retryFailedSend(message.id);
    });
  } else if (opened || sent || message.pending) veil.disabled = true;
  else veil.addEventListener("click", () => void openViewOnceMessage(message));
  return veil;
}
async function openViewOnceMessage(message) {
  var _a2;
  if (!supabase || !currentUser || message.pending || message.receiver_id !== currentUser.id || !message.media_url || viewOnceOpenedFor(message) || openingViewOnce.has(message.id)) return;
  const viewer = document.getElementById("viewOnceViewer");
  const stage = document.getElementById("viewOnceStage");
  if (!viewer || !stage) return;
  openingViewOnce.add(message.id);
  let secureScreenEnabled = false;
  try {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;
    const accessToken = (_a2 = sessionData.session) == null ? void 0 : _a2.access_token;
    if (!accessToken) throw new Error("Sign in again to open this media.");
    const response = await fetch("".concat(supabase.supabaseUrl, "/functions/v1/view-once-media"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabase.supabaseKey,
        Authorization: "Bearer ".concat(accessToken)
      },
      body: JSON.stringify({ messageId: message.id }),
      cache: "no-store"
    });
    if (!response.ok) {
      const detail = await response.json().catch(() => ({}));
      if (response.status === 409 || detail.code === "ALREADY_OPENED") {
        const opens2 = viewOnceOpens.get(message.id) || /* @__PURE__ */ new Set();
        opens2.add(currentUser.id);
        viewOnceOpens.set(message.id, opens2);
        renderMessages(displayedMessages, false);
        showNotice(translate("This media has already been opened."), true);
        return;
      }
      if (response.status === 404 && detail.code === "NOT_FOUND") {
        showNotice(translate("The secure view-once reader is not deployed on this server yet."), true);
        return;
      }
      if (detail.code === "VIEW_ONCE_NOT_READY") {
        showNotice(translate("View-once is not ready on this server yet."), true);
        return;
      }
      throw new Error(detail.message || translate("This attachment could not be opened."));
    }
    const blob = await response.blob();
    if (!blob.type.startsWith("image/") && !blob.type.startsWith("video/")) {
      throw new Error(translate("This attachment could not be opened."));
    }
    const opens = viewOnceOpens.get(message.id) || /* @__PURE__ */ new Set();
    opens.add(currentUser.id);
    viewOnceOpens.set(message.id, opens);
    const objectUrl = URL.createObjectURL(blob);
    const media = blob.type.startsWith("video/") ? document.createElement("video") : document.createElement("img");
    media.className = "view-once-media";
    media.src = objectUrl;
    media.setAttribute("controlsList", "nodownload noplaybackrate");
    media.oncontextmenu = (event) => event.preventDefault();
    media.addEventListener("dragstart", (event) => event.preventDefault());
    if (media instanceof HTMLVideoElement) {
      media.controls = true;
      media.autoplay = true;
      media.playsInline = true;
      media.preload = "auto";
    } else {
      media.alt = viewOnceCaption(message) || translate("View once");
      media.draggable = false;
    }
    stage.replaceChildren(media);
    viewer.addEventListener("close", () => {
      var _a3, _b;
      if (secureScreenEnabled) {
        void SecureScreen.setEnabled({ enabled: false }).catch((error) => {
          console.warn("Could not restore normal screen capture after view-once closed:", error);
        });
      }
      if (media instanceof HTMLVideoElement) {
        media.pause();
        media.removeAttribute("src");
        media.load();
      }
      stage.replaceChildren();
      URL.revokeObjectURL(objectUrl);
      renderMessages(displayedMessages, false);
      (_b = (_a3 = elements.chatMessages) == null ? void 0 : _a3.focus) == null ? void 0 : _b.call(_a3, { preventScroll: true });
    }, { once: true });
    viewer.addEventListener("cancel", (event) => {
      event.preventDefault();
      if (viewer.open) viewer.close();
    }, { once: true });
    if (Capacitor.isNativePlatform()) {
      await SecureScreen.setEnabled({ enabled: true });
      secureScreenEnabled = true;
    }
    viewer.showModal();
    if (media instanceof HTMLVideoElement) void media.play().catch(() => {
    });
  } catch (error) {
    if (secureScreenEnabled) {
      void SecureScreen.setEnabled({ enabled: false }).catch(() => {
      });
    }
    console.warn("Could not open view-once media:", error);
    showNotice(error instanceof Error ? error.message : translate("This attachment could not be opened."), true);
  } finally {
    openingViewOnce.delete(message.id);
  }
}
function openViewOncePicker() {
  closeAttachMenu();
  if (activeCommunity || !activeStudent) {
    showNotice(translate("View-once media works in one-to-one chats for now."), true);
    return;
  }
  openFilePicker("photo", { viewOnce: true });
}
function openPollDialog() {
  closeAttachMenu();
  if (activeCommunity || !activeStudent) {
    showNotice(translate("Polls work in one-to-one chats for now."), true);
    return;
  }
  const dialog = document.getElementById("pollDialog");
  if (!dialog) return;
  const question = document.getElementById("pollQuestion");
  if (question) question.value = "";
  const rows = document.getElementById("pollOptions");
  if (rows) {
    rows.replaceChildren();
    for (let index = 0; index < 2; index += 1) addPollOptionRow(rows, "");
  }
  dialog.showModal();
}
function addPollOptionRow(rows, value) {
  if (rows.childElementCount >= 8) return;
  const row = document.createElement("div");
  row.className = "poll-option-row";
  const input = document.createElement("input");
  input.type = "text";
  input.maxLength = 80;
  input.value = value;
  input.placeholder = "".concat(rows.childElementCount + 1, ". ").concat(translate("Option"));
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "poll-option-remove";
  remove.setAttribute("aria-label", translate("Remove option"));
  remove.textContent = "✕";
  remove.addEventListener("click", () => {
    if (rows.childElementCount > 2) row.remove();
  });
  row.append(input, remove);
  rows.appendChild(row);
  input.focus();
}
async function createPollFromDialog() {
  var _a2;
  const dialog = document.getElementById("pollDialog");
  const question = String(((_a2 = document.getElementById("pollQuestion")) == null ? void 0 : _a2.value) || "").trim();
  const options = Array.from(
    document.querySelectorAll("#pollOptions input"),
    (input) => String(input.value || "").trim()
  ).filter(Boolean);
  if (!question || options.length < 2) {
    showNotice(translate("Ask a question and give at least two options."), true);
    return;
  }
  if (!currentUser || !activeStudent) return;
  const recipient = activeStudent;
  if (dialog) dialog.close();
  try {
    const { data, error } = await supabase.from("messages").insert({
      sender_id: currentUser.id,
      receiver_id: recipient.id,
      content: question
    }).select(messageSelectColumns()).single();
    if (error) throw error;
    const { data: pollRow, error: pollError } = await supabase.from("polls").insert({ message_id: data.id, creator_id: currentUser.id, options }).select("id").single();
    if (pollError) {
      console.warn("Could not attach the poll options:", pollError.message);
      showNotice(translate("The poll table is not in this database yet — run the polls migration."), true);
    } else {
      pollByMessage.set(data.id, { id: pollRow.id, options, votes: [] });
    }
    renderMessages([...displayedMessages, data], true);
    const previous = latestByStudent.get(recipient.id);
    latestByStudent.set(recipient.id, { latest: data, unread: (previous == null ? void 0 : previous.unread) || 0 });
    void loadStudentsAndConversations({ refreshProfiles: false }).catch(() => {
    });
  } catch (error) {
    console.error("Could not send the poll:", error.message || error);
    showNotice(translate("Could not send the poll."), true);
  }
}
function createMediaElement(url) {
  if (!url) return null;
  if (url.startsWith("private-media:")) {
    const storageUrl = url;
    const cached = signedChatMediaUrls.get(storageUrl);
    if (failedChatMediaUrls.has(storageUrl)) return null;
    if (!cached || cached.expiresAt <= Date.now()) {
      if (!pendingChatMediaUrls.has(storageUrl)) {
        void signedChatMediaUrl(storageUrl).then(() => {
          failedChatMediaUrls.delete(storageUrl);
          if (displayedMessages.some((message) => message.media_url === storageUrl)) {
            renderMessages(displayedMessages, false);
          }
        }).catch((error) => {
          console.warn("Could not load a private chat attachment:", error);
          failedChatMediaUrls.add(storageUrl);
          if (displayedMessages.some((message) => message.media_url === storageUrl)) {
            renderMessages(displayedMessages, false);
          }
        });
      }
      const loading = document.createElement("span");
      loading.className = "message-file";
      loading.textContent = translate("Loading attachment...");
      return loading;
    }
    url = cached.url;
  }
  const isVideo = isVideoUrl(url);
  const isAudio = isVoiceUrl(url);
  if (isAudio) return createVoicePlayer(url, { translate });
  const isImage = isImageUrl(url);
  if (!isVideo && !isImage) {
    const attachment = document.createElement("a");
    attachment.className = "message-file";
    attachment.href = url;
    attachment.target = "_blank";
    attachment.rel = "noopener noreferrer";
    attachment.textContent = "📎 ".concat(url.split("?")[0].split("/").pop() || "Download attachment");
    return attachment;
  }
  const media = document.createElement(isVideo ? "video" : "img");
  media.className = "message-media";
  media.src = url;
  if (isVideo) {
    media.controls = true;
    media.playsInline = true;
    media.preload = "metadata";
    const voiceOptions = { translate, onError: (message) => showNotice(message, true) };
    const fallback = (element) => {
      const play = document.createElement("button");
      play.type = "button";
      play.className = "message-file message-video-open";
      play.textContent = translate("▶ Play video");
      play.addEventListener("click", async () => {
        const opened = await openInPhonePlayer(url);
        if (!opened.ok) window.open(url, "_blank");
      });
      element.replaceWith(play);
    };
    onMediaFailure(media, fallback);
    onMediaStall(media, fallback);
    paintFirstFrame(media);
    onAudioOnlyVideo(media, (element) => replaceWithVoicePlayer(element, {
      ...voiceOptions,
      note: translate("No picture in this file, so it plays as audio.")
    }));
  } else {
    media.alt = "Shared image";
    media.loading = "lazy";
    media.decoding = "async";
  }
  return media;
}
function signedChatMediaUrl(mediaUrl) {
  const cached = signedChatMediaUrls.get(mediaUrl);
  if (cached && cached.expiresAt > Date.now()) return Promise.resolve(cached.url);
  if (pendingChatMediaUrls.has(mediaUrl)) return pendingChatMediaUrls.get(mediaUrl);
  const request = resolveCampusMediaUrl(supabase, mediaUrl, CHAT_MEDIA_LINK_SECONDS).then((url) => {
    signedChatMediaUrls.set(mediaUrl, {
      url,
      expiresAt: Date.now() + (CHAT_MEDIA_LINK_SECONDS - 30) * 1e3
    });
    return url;
  }).finally(() => pendingChatMediaUrls.delete(mediaUrl));
  pendingChatMediaUrls.set(mediaUrl, request);
  return request;
}
async function loadCommunities() {
  const [
    { data: communityRows, error: communityError },
    { data: memberships, error: membershipError }
  ] = await Promise.all([
    supabase.from("communities").select("id, owner_id, name, description, kind, created_at").order("created_at", { ascending: false }).limit(500),
    supabase.from("community_members").select("community_id").eq("user_id", currentUser.id)
  ]);
  if (communityError) throw communityError;
  if (membershipError) throw membershipError;
  communities = communityRows || [];
  communityMemberships = new Set((memberships || []).map((item) => item.community_id));
  renderCommunities();
}
async function loadCommunitiesSafely() {
  if (isServiceRestrictedMode()) return;
  try {
    await loadCommunities();
  } catch (error) {
    console.warn("Groups and channels are unavailable:", error);
    communities = [];
    communityMemberships = /* @__PURE__ */ new Set();
    elements.communitiesList.replaceChildren();
    const notice = document.createElement("p");
    notice.className = "empty-state";
    notice.textContent = error.code && isMissingMigrationObject(error) ? "Groups are not available yet. Ask the app owner to run database/RUN_ALL.sql once." : "Groups could not load: ".concat(error.message);
    elements.communitiesList.appendChild(notice);
  }
}
function renderCommunities() {
  const query2 = elements.search.value.trim().toLowerCase();
  const matches = communities.filter(
    (community) => "".concat(community.name, " ").concat(community.description, " ").concat(community.kind).toLowerCase().includes(query2)
  );
  elements.communitiesList.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = translate(communities.length ? "No groups or channels match your search." : "No groups or channels yet. Create one or invite friends to start.");
    elements.communitiesList.appendChild(empty);
    return;
  }
  for (const community of matches) {
    const isMember = communityMemberships.has(community.id);
    const card = document.createElement("article");
    card.className = "community-card";
    const name = document.createElement("h3");
    name.textContent = community.name;
    const kind = document.createElement("span");
    kind.className = "community-meta";
    kind.textContent = translate(community.kind === "channel" ? "Channel" : "Group");
    const description = document.createElement("p");
    description.textContent = community.description || translate("No description yet.");
    const actions = document.createElement("div");
    actions.className = "community-actions";
    const primary = document.createElement("button");
    primary.type = "button";
    primary.dataset.action = isMember ? "open" : "join";
    primary.dataset.id = community.id;
    primary.textContent = translate(isMember ? "Open" : "Join");
    actions.appendChild(primary);
    if (isMember && community.owner_id !== currentUser.id) {
      const leave = document.createElement("button");
      leave.type = "button";
      leave.className = "community-leave";
      leave.dataset.action = "leave";
      leave.dataset.id = community.id;
      leave.textContent = translate("Leave");
      actions.appendChild(leave);
    } else if (community.owner_id === currentUser.id) {
      const owner = document.createElement("span");
      owner.className = "community-meta";
      owner.textContent = translate("You own this");
      actions.appendChild(owner);
    }
    card.append(name, kind, description, actions);
    elements.communitiesList.appendChild(card);
  }
}
function restoreOfflineChats() {
  var _a2;
  const directory = getCachedChatDirectory(currentUser.id);
  if (!((_a2 = directory == null ? void 0 : directory.conversations) == null ? void 0 : _a2.length)) return false;
  latestByStudent = new Map(directory.conversations.filter((item) => item.latest && /^[0-9a-f-]{36}$/i.test(item.peerId)).map((item) => [item.peerId, { latest: item.latest, unread: item.unread || 0 }]));
  followingStudentIds = new Set(directory.followingIds || []);
  followerStudentIds = new Set(directory.followerIds || []);
  blockedStudentIds = new Set(directory.blockedIds || []);
  for (const profile of directory.profiles || []) {
    if (latestByStudent.has(profile.id) && !allStudents.some((item) => item.id === profile.id)) {
      allStudents.push(profile);
    }
  }
  students = allStudents;
  void renderStudents();
  renderNavUnread();
  return true;
}
async function loadUnreadCounts() {
  let columns = "sender_id, deleted_by";
  let rows = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const { data, error } = await supabase.from("messages").select(columns).eq("receiver_id", currentUser.id).eq("is_read", false).limit(UNREAD_COUNT_LIMIT);
    if (!error) {
      rows = data || [];
      break;
    }
    if (columns === "sender_id" || !isMissingMigrationObject(error)) {
      reportPartialLoadFailure("your unread counts", error);
      break;
    }
    columns = "sender_id";
  }
  const counts = /* @__PURE__ */ new Map();
  for (const row of rows || []) {
    if ((row.deleted_by || []).includes(currentUser.id)) continue;
    counts.set(row.sender_id, (counts.get(row.sender_id) || 0) + 1);
  }
  return counts;
}
async function loadStudentsAndConversations({ refreshProfiles = true, organizeReady = null, staffReady = null } = {}) {
  var _a2;
  const restoredChats = restoreOfflineChats();
  if (!restoredChats) {
    const loading = document.createElement("p");
    loading.className = "empty-state";
    loading.setAttribute("role", "status");
    loading.textContent = translate("Loading your chats…");
    elements.conversationList.replaceChildren(loading);
  }
  if (!navigator.onLine || isServiceRestrictedMode()) {
    setOfflineBanner(true);
    renderStudents();
    return;
  }
  if (organizeReady) {
    try {
      await organizeReady;
    } catch (e) {
    }
  }
  const shouldRefreshProfiles = refreshProfiles || Date.now() - lastProfilesRefreshAt >= PROFILE_REFRESH_INTERVAL_MS;
  const buildProfilesRequest = () => supabase.from("profiles").select(profileColumns()).neq("id", currentUser.id).eq("is_discoverable", true).order("username", { ascending: true }).limit(500);
  const profilesRequest = shouldRefreshProfiles ? buildProfilesRequest() : Promise.resolve({ data: allStudents, error: null });
  const messagesRequest = supabase.from("messages").select(messageSelectColumns()).or("sender_id.eq.".concat(currentUser.id, ",receiver_id.eq.").concat(currentUser.id)).order("created_at", { ascending: false }).limit(1e3);
  const relationshipsRequest = supabase.from("follows").select("follower_id, following_id").or("follower_id.eq.".concat(currentUser.id, ",following_id.eq.").concat(currentUser.id)).limit(2e3);
  const groupsRequest = loadGroups(supabase).then((rows) => ({ data: rows, error: null })).catch((error) => ({ data: null, error }));
  const unreadRequest = loadUnreadCounts();
  const blocksRequest = supabase.from("user_blocks").select("blocked_id");
  const contactNamesRequest = supabase.from("contact_names").select("peer_id,name");
  let [
    { data: profiles, error: profilesError },
    { data: messages, error: messagesError },
    { data: relationships, error: relationshipsError },
    { data: groupRows, error: groupsError },
    unreadCounts,
    savedConversations,
    blocksResult,
    contactNamesResult
  ] = await Promise.all([
    profilesRequest,
    messagesRequest,
    relationshipsRequest,
    groupsRequest,
    unreadRequest,
    Promise.resolve(((_a2 = getCachedChatDirectory(currentUser.id)) == null ? void 0 : _a2.conversations) || []),
    blocksRequest,
    contactNamesRequest
  ]);
  if (profilesError && noteMissingRoleColumn(profilesError)) {
    const retry = await buildProfilesRequest();
    profiles = retry.data;
    profilesError = retry.error;
  }
  if (messagesError && chatActionsAvailable && isMissingMigrationObject(messagesError)) {
    chatActionsAvailable = false;
    const retry = await supabase.from("messages").select(MESSAGE_BASE_SELECT).or("sender_id.eq.".concat(currentUser.id, ",receiver_id.eq.").concat(currentUser.id)).order("created_at", { ascending: false }).limit(1e3);
    messages = retry.data;
    messagesError = retry.error;
  }
  if (profilesError) reportPartialLoadFailure("the student list", profilesError);
  if (messagesError) reportPartialLoadFailure("your conversations", messagesError);
  if (relationshipsError) reportPartialLoadFailure("your connections", relationshipsError);
  if (groupsError) {
    if (isMissingGroupObjects(groupsError)) {
      groupsAvailable = false;
      myGroups = [];
    } else {
      reportPartialLoadFailure("your groups", groupsError);
    }
  } else {
    groupsAvailable = true;
    myGroups = groupRows || [];
  }
  const { data: blocks, error: blocksError } = blocksResult;
  if (blocksError && !isMissingMigrationObject(blocksError)) {
    reportPartialLoadFailure("your blocked members", blocksError);
  }
  socialAccessMigrationReady = !blocksError;
  const { data: contactNameRows, error: contactNamesError } = contactNamesResult;
  if (contactNamesError && !isMissingMigrationObject(contactNamesError)) {
    reportPartialLoadFailure("your saved contact names", contactNamesError);
  }
  if (contactNameRows) {
    contactNames.clear();
    for (const row of contactNameRows) contactNames.set(row.peer_id, row.name);
  }
  if (activeStudent && !activeCommunity) {
    elements.chatName.textContent = studentName(activeStudent);
  }
  followingStudentIds = new Set((relationships || []).filter((row) => row.follower_id === currentUser.id).map((row) => row.following_id));
  followerStudentIds = new Set((relationships || []).filter((row) => row.following_id === currentUser.id).map((row) => row.follower_id));
  blockedStudentIds = new Set((blocks || []).map((row) => row.blocked_id));
  if (staffReady) {
    try {
      await staffReady;
    } catch (e) {
    }
  }
  if (shouldRefreshProfiles) {
    const visibleProfiles = (profiles || []).filter((profile) => !hiddenByRolePrivacy(profile));
    const visibleIds = new Set(visibleProfiles.map((profile) => profile.id));
    const conversationIds = [.../* @__PURE__ */ new Set([
      ...(messages || []).flatMap((message) => [
        message.sender_id === currentUser.id ? message.receiver_id : message.sender_id
      ]),
      ...savedConversations.map((item) => item.peerId),
      ...pendingChatInviteIds,
      ...followerStudentIds
    ])].filter((id) => id !== currentUser.id && !visibleIds.has(id));
    let conversationProfiles = [];
    if (conversationIds.length) {
      const byIds = (columns) => supabase.from("profiles").select(columns).in("id", conversationIds);
      let { data, error } = await byIds(profileColumns());
      if (error && noteMissingRoleColumn(error)) {
        ({ data, error } = await byIds(PROFILE_BASE_COLUMNS));
      }
      if (error) {
        reportPartialLoadFailure("the profiles in your chats", error);
      } else {
        conversationProfiles = data || [];
      }
    }
    allStudents = [...visibleProfiles, ...conversationProfiles];
    lastProfilesRefreshAt = Date.now();
  }
  students = allStudents;
  latestByStudent = /* @__PURE__ */ new Map();
  await runUiStep("the blocked members panel", renderBlockedMembers);
  const mutualIds = allStudents.filter((profile) => followingStudentIds.has(profile.id) && followerStudentIds.has(profile.id)).map((profile) => profile.id);
  if (mutualIds.length) {
    const { data: presence, error: presenceError } = await supabase.from("user_presence").select("user_id, last_seen_at").in("user_id", mutualIds);
    if (presenceError) {
      reportPartialLoadFailure("online status", presenceError);
      socialAccessMigrationReady = false;
    }
    lastSeenByStudent = new Map((presence || []).map((item) => [item.user_id, item.last_seen_at]));
  } else {
    lastSeenByStudent.clear();
  }
  const acceptedInvite = [...pendingChatInviteIds].map((id) => allStudents.find((profile) => profile.id === id)).find((profile) => profile && followingStudentIds.has(profile.id) && followerStudentIds.has(profile.id));
  if (acceptedInvite && document.visibilityState === "visible") {
    pendingChatInviteIds.delete(acceptedInvite.id);
    persistPendingChatInvites();
  }
  for (const message of messages || []) {
    const otherId = message.sender_id === currentUser.id ? message.receiver_id : message.sender_id;
    if (!latestByStudent.has(otherId)) {
      latestByStudent.set(otherId, {
        latest: message,
        unread: unreadCounts.get(otherId) || 0
      });
    }
  }
  for (const saved of savedConversations) {
    if (!(saved == null ? void 0 : saved.latest) || latestByStudent.has(saved.peerId)) continue;
    if (!/^[0-9a-f-]{36}$/i.test(saved.peerId)) continue;
    latestByStudent.set(saved.peerId, {
      latest: saved.latest,
      unread: unreadCounts.get(saved.peerId) || 0
    });
  }
  for (const [peerId2, count] of unreadCounts) {
    if (!latestByStudent.has(peerId2)) latestByStudent.set(peerId2, { latest: null, unread: count });
  }
  if (navigator.onLine) {
    cacheChatDirectory(currentUser.id, {
      profiles: allStudents.filter((profile) => latestByStudent.has(profile.id)),
      followingIds: [...followingStudentIds],
      followerIds: [...followerStudentIds],
      blockedIds: [...blockedStudentIds],
      conversations: [...latestByStudent.entries()].map(([peerId2, conversation]) => ({
        peerId: peerId2,
        latest: conversation.latest,
        unread: conversation.unread
      }))
    });
  }
  await runUiStep("the conversation list", renderStudents);
  if (acceptedInvite && document.visibilityState === "visible") {
    void openConversation(acceptedInvite);
  }
}
function scheduleMemberSearch(query2, destination) {
  searchRequestId += 1;
  const requestId = searchRequestId;
  window.clearTimeout(searchDebounceTimer);
  searchDebounceTimer = window.setTimeout(() => {
    void searchMembers(query2, destination, requestId);
  }, 250);
}
async function searchMembers(query2, destination, requestId) {
  if (!currentUser) return;
  const safeQuery = normalizeMemberSearch(query2).replace(/[,%()'"\\*]/g, " ").replace(/\s+/g, " ").trim();
  const terms = safeQuery.split(" ").filter(Boolean).slice(0, 8);
  const selectedGender = destination === "calls" ? callsGenderSearch.value : genderSearch.value;
  if (!terms.length && !selectedGender) {
    phoneSearchMatchIds = /* @__PURE__ */ new Set();
    students = allStudents;
    renderStudents();
    return;
  }
  const buildSearch = (columns) => {
    let profilesRequest = supabase.from("profiles").select(columns).neq("id", currentUser.id).order("username", { ascending: true });
    if (destination === "calls") {
      profilesRequest = profilesRequest.eq("is_discoverable", true);
    } else if (followerStudentIds.size) {
      const followerIds = [...followerStudentIds].filter(
        (id) => /^[0-9a-f-]{36}$/i.test(id)
      );
      profilesRequest = profilesRequest.or(
        "is_discoverable.eq.true,id.in.(".concat(followerIds.join(","), ")")
      );
    } else {
      profilesRequest = profilesRequest.eq("is_discoverable", true);
    }
    if (terms.length) {
      const termGroups = terms.map(
        (term) => "or(username.ilike.%".concat(term, "%,full_name.ilike.%").concat(term, "%,gender.eq.").concat(term, ",course.ilike.%").concat(term, "%,and(share_email.eq.true,contact_email.ilike.%").concat(term, "%),and(share_phone.eq.true,contact_phone.ilike.%").concat(term, "%))")
      );
      profilesRequest = profilesRequest.or("and(".concat(termGroups.join(","), ")"));
    }
    if (selectedGender) profilesRequest = profilesRequest.eq("gender", selectedGender);
    return profilesRequest.limit(100);
  };
  let { data, error } = await buildSearch(profileColumns());
  if (error && noteMissingRoleColumn(error)) {
    ({ data, error } = await buildSearch(PROFILE_BASE_COLUMNS));
  }
  if (error) {
    console.error("Could not search members and universities:", error);
    showNotice("Could not search members: ".concat(error.message), true);
    return;
  }
  if (requestId !== searchRequestId) return;
  const phoneDigits = safeQuery.replace(/\D/g, "");
  let phoneMatches = [];
  if (phoneDigits.length >= 7) {
    const { data: byPhone, error: phoneError } = await supabase.rpc(
      "find_member_by_phone",
      { p_phone: safeQuery }
    );
    if (!phoneError) {
      phoneMatches = byPhone || [];
    } else if (!isMissingMigrationObject(phoneError)) {
      console.warn("Could not look up a member by phone:", phoneError);
    }
  }
  if (requestId !== searchRequestId) return;
  phoneSearchMatchIds = new Set(phoneMatches.map((profile) => profile.id));
  const merged = new Map((data || []).map((profile) => [profile.id, profile]));
  for (const profile of phoneMatches) {
    if (!merged.has(profile.id)) merged.set(profile.id, profile);
  }
  const visible = [...merged.values()].filter((profile) => !hiddenByRolePrivacy(profile));
  if (destination === "calls") {
    renderCallDirectory(visible);
  } else {
    students = visible;
    renderStudents();
  }
}
function studentSearchText(student) {
  return [
    studentName(student),
    student.username,
    genderLabel(student.gender),
    student.course,
    student.share_email ? student.contact_email : "",
    student.share_phone ? student.contact_phone : ""
  ].filter(Boolean).join(" ").toLowerCase();
}
function normalizeMemberSearch(value) {
  return value.normalize("NFKC").replace(/\s+/g, " ").trim();
}
function memberMatchesSearch(student, query2) {
  const terms = normalizeMemberSearch(query2).toLowerCase().split(" ").filter(Boolean);
  if (!terms.length) return true;
  const searchableText = studentSearchText(student);
  return terms.every((term) => searchableText.includes(term));
}
function totalUnread() {
  let total = 0;
  for (const conversation of latestByStudent.values()) {
    total += (conversation == null ? void 0 : conversation.unread) || 0;
  }
  for (const group of myGroups) total += group.unread_count || 0;
  return total;
}
function renderNavUnread() {
  const total = totalUnread();
  void setMessageBadge(total);
  if (navChatsBadge) {
    navChatsBadge.textContent = total > 99 ? "99+" : String(total);
    navChatsBadge.classList.toggle("hidden", total <= 0);
  }
  if (total > 0) {
    unreadAlertsPending = true;
  } else if (unreadAlertsPending) {
    unreadAlertsPending = false;
    void clearMessageAlerts();
  }
}
async function loadNavProfilePhoto() {
  const { data, error } = await supabase.from("profiles").select("avatar_url").eq("id", currentUser.id).maybeSingle();
  if (error || !data) return;
  setMemberAvatar(navProfilePhoto, data);
}
function isIncomingChatRequest(student) {
  return followerStudentIds.has(student.id) && !followingStudentIds.has(student.id);
}
function isChatContact(student) {
  const conversation = latestByStudent.get(student.id);
  return !!(conversation == null ? void 0 : conversation.latest) || !!(conversation == null ? void 0 : conversation.unread) || isIncomingChatRequest(student) || followingStudentIds.has(student.id) && followerStudentIds.has(student.id);
}
function isMutualFriend(id) {
  return followingStudentIds.has(id) && followerStudentIds.has(id);
}
function chatDoorNotice(student) {
  return isIncomingChatRequest(student) ? translate("They are waiting to chat. Accept their invitation first.") : translate(
    "You can only chat with a friend. Invite them first, and the chat opens once they accept."
  );
}
let foundItems = [];
async function refreshFoundChats() {
  if (!supabase || !currentUser) return;
  let module;
  try {
    module = await __vitePreload(() => import("./found-items-Cqp0YZpq.js").then((n) => n.N), true ? __vite__mapDeps([0,1,2]) : void 0);
  } catch (error) {
    console.warn("The found documents module could not be loaded:", error);
    return;
  }
  const rows = await module.loadMyFoundItems(supabase);
  if (!rows) return;
  const changed = JSON.stringify(rows) !== JSON.stringify(foundItems);
  foundItems = rows;
  if (changed) renderStudents();
}
function foundWhenLabel(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return "".concat(date.toLocaleDateString(void 0, { day: "numeric", month: "short" }), " · ") + "".concat(date.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" }));
}
function foundPreview(rows) {
  const open = rows.filter((row) => row.status !== "returned");
  if (!open.length) return translate("Things of yours that were found");
  const first = open[0];
  return "".concat(translate("Found at"), ": ").concat(first.place);
}
function foundChatItem() {
  const unseen = foundItems.filter((row) => !row.owner_seen_at && row.status !== "returned");
  const item = document.createElement("div");
  item.className = "student-directory-item";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "conversation";
  button.setAttribute("aria-label", translate("Something of yours was found"));
  const avatar = document.createElement("span");
  avatar.className = "avatar avatar-fallback";
  avatar.textContent = "🔎";
  const info = document.createElement("span");
  info.className = "conversation-info";
  const rowTop = document.createElement("span");
  rowTop.className = "conversation-top";
  const displayName = document.createElement("span");
  displayName.className = "conversation-name";
  displayName.textContent = unseen.length ? translate(unseen.length > 1 ? "Some things of yours were found" : "Something of yours was found") : translate("Things of yours that were found");
  const side = document.createElement("span");
  side.className = "conversation-side";
  const stamp = document.createElement("time");
  stamp.className = "conversation-time";
  const newest = foundItems.map((row) => row.found_at || "").sort().pop();
  stamp.dateTime = newest;
  stamp.textContent = formatListTime(newest);
  if (unseen.length) stamp.classList.add("has-unread");
  side.appendChild(stamp);
  if (unseen.length) {
    const unread = document.createElement("span");
    unread.className = "unread";
    unread.textContent = String(unseen.length);
    unread.setAttribute("aria-label", "".concat(unseen.length, " unread messages"));
    side.appendChild(unread);
  }
  rowTop.append(displayName, side);
  info.appendChild(rowTop);
  const preview = document.createElement("span");
  preview.className = "conversation-preview";
  preview.textContent = foundPreview(foundItems);
  info.appendChild(preview);
  button.append(avatar, info);
  button.addEventListener("click", () => openFoundChatDialog());
  item.appendChild(button);
  return item;
}
function foundItemCard(module, row) {
  const card = document.createElement("div");
  card.className = "found-item";
  const title = document.createElement("h4");
  title.textContent = "".concat(translate(module.foundKindLabel(row.kind))).concat(row.number_key ? " · ".concat(row.number_key) : "");
  const state = document.createElement("p");
  state.textContent = translate(row.status === "returned" ? "Was found and given back" : "Something of yours was found");
  const place = document.createElement("p");
  place.textContent = "".concat(translate("Found at"), ": ").concat(row.place);
  const when = document.createElement("p");
  when.textContent = "".concat(translate("When"), ": ").concat(foundWhenLabel(row.found_at));
  const kept = document.createElement("p");
  kept.textContent = "".concat(translate("It is with"), ": ").concat(translate(module.keptPlaceLabel(row.held_at)));
  card.append(title, state, place, when, kept);
  if (row.status !== "returned") {
    const row1 = document.createElement("div");
    row1.className = "dial-row";
    const collect = document.createElement("button");
    collect.type = "button";
    collect.className = "secondary-action";
    collect.textContent = translate("I have picked it up");
    collect.addEventListener("click", () => runFoundAction(module, collect, row.item_id, "returned"));
    row1.appendChild(collect);
    card.appendChild(row1);
  }
  if (!row.owner_seen_at) {
    const row2 = document.createElement("div");
    row2.className = "dial-row";
    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "secondary-action";
    dismiss.textContent = translate("This is not mine");
    dismiss.addEventListener("click", () => runFoundAction(module, dismiss, row.item_id, "seen"));
    row2.appendChild(dismiss);
    card.appendChild(row2);
  }
  return card;
}
async function runFoundAction(module, button, itemId, action) {
  const status = document.getElementById("found-chat-status");
  button.disabled = true;
  const done = action === "returned" ? await module.setFoundItemResult(supabase, { itemId, status: "returned" }) : await module.markFoundItemSeen(supabase, itemId);
  status.textContent = translate(done.message || "That could not be done.");
  if (done.ok) await refreshFoundChats();
  else button.disabled = false;
  renderFoundChatDialog(module);
}
function renderFoundChatDialog(module) {
  const list = document.getElementById("found-chat-list");
  const status = document.getElementById("found-chat-status");
  document.getElementById("found-chat-title").textContent = translate(
    foundItems.some((row) => !row.owner_seen_at && row.status !== "returned") ? "Something of yours was found" : "Things of yours that were found"
  );
  list.replaceChildren(...foundItems.map((row) => foundItemCard(module, row)));
  if (!foundItems.length) {
    const empty = document.createElement("p");
    empty.className = "dial-result";
    empty.textContent = translate("Nothing of yours has been handed in.");
    list.appendChild(empty);
  }
  status.textContent = translate(
    "You are told a place and a time, never the hands it passed through."
  );
}
async function openFoundChatDialog() {
  let module;
  try {
    module = await __vitePreload(() => import("./found-items-Cqp0YZpq.js").then((n) => n.N), true ? __vite__mapDeps([0,1,2]) : void 0);
  } catch (error) {
    console.warn("The found documents module could not be loaded:", error);
    showNotice(translate("Found documents are unavailable."), true);
    return;
  }
  renderFoundChatDialog(module);
  document.getElementById("found-chat-dialog").showModal();
  const unseen = foundItems.filter((row) => !row.owner_seen_at);
  for (const row of unseen) {
    await module.markFoundItemSeen(supabase, row.item_id).catch(() => {
    });
  }
  if (unseen.length) {
    await refreshFoundChats();
    renderFoundChatDialog(module);
  }
}
document.getElementById("found-chat-close").addEventListener("click", () => document.getElementById("found-chat-dialog").close());
function renderStudents() {
  if (currentUser && supabase && !chatPromotionLoadStarted) {
    chatPromotionLoadStarted = true;
    void __vitePreload(async () => {
      const { loadLivePromotions } = await import("./promotions-CMFgdSVI.js");
      return { loadLivePromotions };
    }, true ? __vite__mapDeps([3,4,5,1]) : void 0).then(
      ({ loadLivePromotions }) => loadLivePromotions("", supabase)
    ).then((rows) => {
      chatPromotionRows = (rows || []).slice(0, 1);
      if (chatPromotionRows.length) renderStudents();
    }).catch((error) => console.warn("Sponsored chat-directory placements are unavailable:", error));
  }
  renderNavUnread();
  renderArchivedCount();
  const query2 = normalizeMemberSearch(elements.search.value).toLowerCase();
  const listingChatsOnly = !query2 && !genderSearch.value;
  renderCallDirectory();
  const filteredStudents = students.filter((student) => !blockedStudentIds.has(student.id)).filter((student) => !hiddenByRolePrivacy(student)).filter((student) => {
    var _a2, _b;
    return !chatRowIsHidden(
      student.id,
      (_b = (_a2 = latestByStudent.get(student.id)) == null ? void 0 : _a2.latest) == null ? void 0 : _b.created_at
    );
  }).filter((student) => activeChatFilter === "archived" ? chatOrganize.isArchived(student.id) : !chatOrganize.isArchived(student.id)).filter((student) => !query2 || student.is_discoverable || followerStudentIds.has(student.id) || phoneSearchMatchIds.has(student.id)).filter((student) => memberMatchesSearch(student, query2) || phoneSearchMatchIds.has(student.id)).filter((student) => !genderSearch.value || student.gender === genderSearch.value).filter((student) => {
    const conversation = latestByStudent.get(student.id);
    if (activeChatFilter === "unread") return ((conversation == null ? void 0 : conversation.unread) || 0) > 0;
    if (activeChatFilter === "favorites") return favoriteStudentIds.has(student.id);
    if (activeChatFilter === "followers") return followerStudentIds.has(student.id);
    if (activeChatFilter === "people") return !isChatContact(student);
    return listingChatsOnly || isChatContact(student);
  }).sort((a, b) => {
    var _a2, _b, _c, _d;
    const aInvitation = isIncomingChatRequest(a);
    const bInvitation = isIncomingChatRequest(b);
    if (aInvitation !== bInvitation) return aInvitation ? -1 : 1;
    const aLatest = ((_b = (_a2 = latestByStudent.get(a.id)) == null ? void 0 : _a2.latest) == null ? void 0 : _b.created_at) || "";
    const bLatest = ((_d = (_c = latestByStudent.get(b.id)) == null ? void 0 : _c.latest) == null ? void 0 : _d.created_at) || "";
    return bLatest.localeCompare(aLatest) || studentName(a).localeCompare(studentName(b));
  });
  const groupEntries = visibleGroups(query2).map((group) => ({ kind: "group", group, at: group.last_message_at || "" }));
  const chatEntries = filteredStudents.filter((student) => !isIncomingChatRequest(student)).map((student) => {
    var _a2, _b;
    return {
      kind: "student",
      student,
      at: ((_b = (_a2 = latestByStudent.get(student.id)) == null ? void 0 : _a2.latest) == null ? void 0 : _b.created_at) || ""
    };
  });
  const ordered = [
    ...activeChatFilter === "all" && listingChatsOnly && foundItems.length ? [{ kind: "found" }] : [],
    ...filteredStudents.filter(isIncomingChatRequest).map((student) => ({ kind: "student", student })),
    ...[...chatEntries, ...groupEntries].sort((a, b) => {
      const aId = a.kind === "group" ? a.group.id : a.student.id;
      const bId = b.kind === "group" ? b.group.id : b.student.id;
      const pinnedOrder = Number(chatOrganize.isPinned(bId)) - Number(chatOrganize.isPinned(aId));
      return pinnedOrder || (b.at || "").localeCompare(a.at || "") || entryName(a).localeCompare(entryName(b));
    })
  ];
  elements.conversationList.replaceChildren();
  if (!ordered.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    const emptyMessage = activeChatFilter === "groups" ? "No groups yet. Tap the 👥 button above to make one with your friends." : activeChatFilter === "archived" ? "No archived chats. Long-press a chat and choose Archive." : activeChatFilter === "unread" ? "No unread chats." : activeChatFilter === "favorites" ? "No favorite chats yet." : activeChatFilter === "followers" ? "No followers to show yet." : activeChatFilter === "people" ? "No new students to show. Everyone registered is already in your chats." : listingChatsOnly ? students.length ? "No chats yet. Open People to find classmates and invite them." : "No other accounts yet. Invite someone to join Campus Connect." : "No members match that search.";
    empty.textContent = translate(emptyMessage);
    elements.conversationList.appendChild(empty);
    return;
  }
  for (const [index, entry] of ordered.entries()) {
    elements.conversationList.appendChild(
      entry.kind === "group" ? groupChatItem(entry.group) : entry.kind === "found" ? foundChatItem() : studentChatItem(entry.student)
    );
    if (index === 4 && ordered.length >= 6 && chatPromotionRows.length && activeChatFilter === "all" && listingChatsOnly) {
      elements.conversationList.appendChild(sponsoredChatCard(chatPromotionRows[0]));
    }
  }
}
function sponsoredChatCard(promotion) {
  const card = document.createElement("article");
  card.className = "sponsored-chat-card";
  const label = document.createElement("span");
  label.className = "sponsored-chat-label";
  label.textContent = translate("Sponsored");
  const business = document.createElement("strong");
  business.textContent = String(promotion.business || "").slice(0, 80);
  const headline = document.createElement("span");
  headline.textContent = String(promotion.headline || "").slice(0, 120);
  card.append(label, business, headline);
  if (promotion.image_url) {
    try {
      const imageUrl = new URL(promotion.image_url);
      if (imageUrl.protocol === "https:") {
        const image = document.createElement("img");
        image.src = imageUrl.href;
        image.alt = String(promotion.business || "Sponsored business").slice(0, 80);
        image.loading = "lazy";
        image.decoding = "async";
        card.appendChild(image);
      }
    } catch (e) {
    }
  }
  const destination = promotion.link || (promotion.contact ? "tel:".concat(String(promotion.contact).replace(/[^+\d]/g, "")) : "");
  if (destination) {
    const action = document.createElement("a");
    action.href = destination;
    action.textContent = translate("Open");
    if (/^https:\/\//i.test(destination)) {
      action.target = "_blank";
      action.rel = "noopener noreferrer";
    }
    card.appendChild(action);
  }
  if (promotion.body) {
    const detail = document.createElement("span");
    detail.textContent = String(promotion.body).slice(0, 300);
    card.appendChild(detail);
  }
  return card;
}
function studentChatItem(student) {
  var _a2, _b;
  const conversation = latestByStudent.get(student.id);
  const isFollowing = followingStudentIds.has(student.id);
  const followsStudent = followerStudentIds.has(student.id);
  const isMutual = isFollowing && followsStudent;
  const item = document.createElement("div");
  item.className = "student-directory-item";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "conversation";
  button.classList.toggle("selected", student.id === (activeStudent == null ? void 0 : activeStudent.id));
  button.setAttribute("aria-pressed", String(student.id === (activeStudent == null ? void 0 : activeStudent.id)));
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  setAvatarContent(avatar, student);
  button.setAttribute("aria-label", translate("Open private chat"));
  button.append(avatar);
  const info = document.createElement("span");
  info.className = "conversation-info";
  const rowTop = document.createElement("span");
  rowTop.className = "conversation-top";
  const displayName = document.createElement("span");
  displayName.className = "conversation-name";
  displayName.textContent = studentName(student);
  appendRoleBadge(displayName, student);
  chatRowFlags(student.id, displayName);
  const side = document.createElement("span");
  side.className = "conversation-side";
  const stamp = document.createElement("time");
  stamp.className = "conversation-time";
  stamp.dateTime = ((_a2 = conversation == null ? void 0 : conversation.latest) == null ? void 0 : _a2.created_at) || "";
  stamp.textContent = formatListTime((_b = conversation == null ? void 0 : conversation.latest) == null ? void 0 : _b.created_at);
  if (conversation == null ? void 0 : conversation.unread) stamp.classList.add("has-unread");
  side.appendChild(stamp);
  if (conversation == null ? void 0 : conversation.unread) {
    const unread = document.createElement("span");
    unread.className = "unread";
    unread.textContent = String(conversation.unread);
    unread.setAttribute("aria-label", "".concat(conversation.unread, " unread messages"));
    side.appendChild(unread);
  }
  rowTop.append(displayName, side);
  info.appendChild(rowTop);
  const preview = document.createElement("span");
  preview.className = "conversation-preview";
  const previewText = document.createElement("span");
  previewText.className = "conversation-preview-text";
  previewText.textContent = conversationPreview(conversation);
  preview.appendChild(previewText);
  const latestMessage = conversation == null ? void 0 : conversation.latest;
  if ((latestMessage == null ? void 0 : latestMessage.sender_id) === (currentUser == null ? void 0 : currentUser.id)) {
    const receipt = document.createElement("span");
    receipt.className = "conversation-receipt";
    receipt.classList.toggle("read", Boolean(latestMessage.is_read));
    receipt.textContent = latestMessage.is_read ? "✓✓" : "✓";
    receipt.setAttribute("aria-label", translate(latestMessage.is_read ? "Read" : "Sent"));
    preview.appendChild(receipt);
  }
  info.appendChild(preview);
  button.appendChild(info);
  const peer = chatPeerOf(student);
  button.addEventListener("click", () => {
    if (Date.now() - chatMenuOpenedAt < 600 || Date.now() - chatSwipeHandledAt < 500) return;
    void openConversation(student);
  });
  item.appendChild(createChatSwipeWrap(button, peer));
  const presence = document.createElement("span");
  presence.className = "member-presence";
  const connectionStatus = !isFollowing && followsStudent ? translate("Wants to connect") : isMutual ? presenceText(lastSeenByStudent.get(student.id)) : "";
  const visibleGender = genderLabel(student.gender);
  presence.textContent = [connectionStatus, visibleGender].filter(Boolean).join(" · ");
  const isFavorite = favoriteStudentIds.has(student.id);
  const favoriteButton = document.createElement("button");
  favoriteButton.type = "button";
  favoriteButton.className = "favorite-chat-button";
  favoriteButton.textContent = isFavorite ? "★" : "☆";
  favoriteButton.setAttribute("aria-pressed", String(isFavorite));
  favoriteButton.setAttribute("aria-label", translate(
    isFavorite ? "Remove from favorites" : "Add to favorites"
  ));
  favoriteButton.title = favoriteButton.getAttribute("aria-label");
  favoriteButton.addEventListener("click", () => toggleFavorite(student.id));
  item.appendChild(favoriteButton);
  const controls = document.createElement("div");
  controls.className = "student-controls";
  const profileButton = document.createElement("button");
  profileButton.type = "button";
  profileButton.textContent = translate("View profile");
  profileButton.addEventListener("click", () => openMemberProfile(student));
  controls.appendChild(profileButton);
  if (isMutualFriend(student.id)) {
    const messageButton = document.createElement("button");
    messageButton.type = "button";
    messageButton.className = "message-member-button";
    messageButton.textContent = translate("Message");
    messageButton.disabled = blockedStudentIds.has(student.id);
    messageButton.addEventListener("click", () => void openConversation(student));
    controls.appendChild(messageButton);
  }
  const followButton = document.createElement("button");
  followButton.type = "button";
  followButton.textContent = translate(
    isMutual ? "Open chat" : isFollowing ? "Cancel invitation" : followsStudent ? "Accept & chat" : "Invite to chat"
  );
  followButton.addEventListener("click", () => {
    if (isMutual) {
      void openConversation(student);
    } else if (!isFollowing && followsStudent) {
      followButton.disabled = true;
      void respondToInvitation(student, true);
    } else {
      followButton.disabled = true;
      void toggleFollow(student);
    }
  });
  controls.appendChild(followButton);
  if (!isFollowing && followsStudent) {
    const declineButton = document.createElement("button");
    declineButton.type = "button";
    declineButton.textContent = translate("Decline");
    declineButton.addEventListener("click", () => {
      declineButton.disabled = true;
      void respondToInvitation(student, false);
    });
    controls.appendChild(declineButton);
  }
  const blockButton = document.createElement("button");
  blockButton.type = "button";
  blockButton.textContent = translate("Block");
  blockButton.addEventListener("click", () => void toggleBlock(student));
  controls.appendChild(blockButton);
  if (!isMutual) {
    if (presence.textContent) item.appendChild(presence);
    item.appendChild(controls);
    const contactLinks = createStudentContactLinks(student, "student-contact-links");
    if (contactLinks) item.appendChild(contactLinks);
  }
  attachChatRowMenu(item, peer);
  return item;
}
function groupChatItem(group) {
  const item = document.createElement("div");
  item.className = "student-directory-item";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "conversation group-chat";
  button.classList.toggle("selected", group.id === (activeCommunity == null ? void 0 : activeCommunity.id));
  button.setAttribute("aria-pressed", String(group.id === (activeCommunity == null ? void 0 : activeCommunity.id)));
  button.setAttribute("aria-label", translate("Open group chat"));
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  avatar.textContent = "👥";
  button.appendChild(avatar);
  const info = document.createElement("span");
  info.className = "conversation-info";
  const rowTop = document.createElement("span");
  rowTop.className = "conversation-top";
  const displayName = document.createElement("span");
  displayName.className = "conversation-name";
  displayName.textContent = group.name;
  chatRowFlags(group.id, displayName);
  const side = document.createElement("span");
  side.className = "conversation-side";
  const stamp = document.createElement("time");
  stamp.className = "conversation-time";
  stamp.dateTime = group.last_message_at || "";
  stamp.textContent = formatListTime(group.last_message_at);
  if (group.unread_count) stamp.classList.add("has-unread");
  side.appendChild(stamp);
  if (group.unread_count) {
    const unread = document.createElement("span");
    unread.className = "unread";
    unread.textContent = String(group.unread_count);
    side.appendChild(unread);
  }
  rowTop.append(displayName, side);
  info.appendChild(rowTop);
  const preview = document.createElement("span");
  preview.className = "conversation-preview";
  preview.textContent = groupPreviewText(group);
  info.appendChild(preview);
  button.appendChild(info);
  const groupPeer = chatPeerOfGroup(group);
  button.addEventListener("click", () => {
    if (Date.now() - chatMenuOpenedAt < 600 || Date.now() - chatSwipeHandledAt < 500) return;
    void openGroupChat(group);
  });
  item.appendChild(createChatSwipeWrap(button, groupPeer));
  attachChatRowMenu(item, groupPeer);
  return item;
}
function groupPreviewText(group) {
  if (!group.last_message_at) return translate("Group created. Say hello.");
  const mine = group.last_sender_id === (currentUser == null ? void 0 : currentUser.id);
  const body = group.last_content || (isVoiceUrl(group.last_media_url) ? translate("Voice message") : translate("Attachment"));
  if (mine) return "".concat(translate("You"), ": ").concat(body);
  const sender = allStudents.find((student) => student.id === group.last_sender_id);
  if (sender) return "".concat(studentName(sender), ": ").concat(body);
  return body;
}
function visibleGroups(query2) {
  if (!groupsAvailable) return [];
  if (activeChatFilter === "favorites" || activeChatFilter === "followers" || activeChatFilter === "people") return [];
  const term = String(query2 || "");
  return myGroups.filter((group) => !term || group.name.toLowerCase().includes(term)).filter((group) => !chatRowIsHidden(group.id, group.last_message_at)).filter((group) => activeChatFilter === "archived" ? chatOrganize.isArchived(group.id) : !chatOrganize.isArchived(group.id)).filter((group) => activeChatFilter !== "unread" || group.unread_count > 0);
}
function entryName(entry) {
  return entry.kind === "group" ? entry.group.name : studentName(entry.student);
}
function groupById(id) {
  return myGroups.find((group) => group.id === id) || null;
}
function groupMemberLine(group) {
  const count = Number(group.member_count || 1);
  return count === 1 ? translate("1 member") : "".concat(count, " ").concat(translate("members"));
}
async function refreshGroups() {
  if (!currentUser || !groupsAvailable) return;
  try {
    myGroups = await loadGroups(supabase);
  } catch (error) {
    if (isMissingGroupObjects(error)) groupsAvailable = false;
    else console.error("Could not reload groups:", error);
  }
}
function applyGroupMessage(message) {
  dropLandedSend(message);
  const group = groupById(message.community_id);
  if (!group) return;
  group.last_message_at = message.created_at;
  group.last_sender_id = message.sender_id;
  group.last_content = message.content || "";
  group.last_media_url = message.media_url || null;
  const readingIt = (activeCommunity == null ? void 0 : activeCommunity.id) === group.id && document.visibilityState === "visible";
  group.unread_count = readingIt || message.sender_id === (currentUser == null ? void 0 : currentUser.id) ? 0 : group.unread_count + 1;
  renderStudents();
}
async function openGroupChat(group) {
  if (chatOrganize.isLocked(group.id)) {
    try {
      await chatLock.require(group.id, group.name);
    } catch (error) {
      showNotice((error == null ? void 0 : error.message) || translate("This chat stays locked until you verify your identity."), true);
      return;
    }
  }
  const loadId = ++conversationLoadId;
  clearPendingReply();
  closeInlineEdit();
  olderMessagesRequestId += 1;
  isLoadingOlderMessages = false;
  hasOlderMessages = false;
  displayedMessages = [];
  activeStudent = null;
  activeCommunity = group;
  resetVoiceMessage();
  elements.messaging.classList.remove("show-calls");
  elements.chatName.textContent = group.name;
  elements.chatAvatar.replaceChildren();
  elements.chatAvatar.textContent = "👥";
  closeChatActivity();
  elements.chatStatus.textContent = groupMemberLine(group);
  markGroupHeaders();
  elements.callActions.classList.add("hidden");
  renameContactButton.classList.add("hidden");
  const cachedMessages = getCachedCommunityMessages(currentUser.id, group.id);
  if (cachedMessages == null ? void 0 : cachedMessages.length) renderMessages(cachedMessages, true);
  else renderEmptyMessage(translate("Loading messages…"));
  elements.messageInput.disabled = false;
  elements.mediaInput.disabled = false;
  elements.sendButton.disabled = false;
  startRecordingButton.disabled = false;
  elements.messaging.classList.add("chat-open");
  applyAccessMode();
  refreshChatTheme();
  setActiveDestination("chats");
  void seedQueuedMessages();
  if (!navigator.onLine) {
    showNotice(translate("You appear to be offline. Showing saved messages."));
  } else {
    void loadCommunityMessages(group).then(({ messages, hasMore }) => {
      if (loadId !== conversationLoadId || (activeCommunity == null ? void 0 : activeCommunity.id) !== group.id) return;
      hasOlderMessages = hasMore || displayedMessages.length > messages.length;
      renderMessages(mergeCurrentMessages(messages), !(cachedMessages == null ? void 0 : cachedMessages.length));
      showNotice("");
      group.unread_count = 0;
      renderStudents();
      void markGroupRead(supabase, group.id);
    }).catch((error) => {
      if (loadId !== conversationLoadId || (activeCommunity == null ? void 0 : activeCommunity.id) !== group.id) return;
      console.error("Could not open the group:", error);
      showNotice((cachedMessages == null ? void 0 : cachedMessages.length) ? translate("You appear to be offline. Showing saved messages.") : "".concat(translate("Could not load this group:"), " ").concat(error.message), !(cachedMessages == null ? void 0 : cachedMessages.length));
    });
  }
}
function markGroupHeaders() {
  const isGroup = Boolean(activeCommunity);
  elements.chatName.classList.toggle("is-group", isGroup);
  elements.chatStatus.classList.toggle("is-group", isGroup);
}
function openGroupPicker(mode, group) {
  if (!currentUser) {
    window.location.assign("/");
    return;
  }
  groupPickerMode = mode;
  groupPickerTarget = mode === "add" ? group : null;
  groupPickedIds.clear();
  groupMemberSearch.value = "";
  const adding = mode === "add";
  groupNameField.closest(".sheet-field").classList.toggle("hidden", adding);
  groupCreateDialogTitle.textContent = translate(adding ? "Add people" : "New group");
  groupCreateSaveButton.textContent = translate(adding ? "Add people" : "Create group");
  groupCreateSaveButton.disabled = true;
  renderGroupPicked();
  renderGroupMemberPicker("");
  groupCreateDialog.showModal();
  if (adding) groupMemberSearch.focus();
  else groupNameField.focus();
}
function renderGroupPicked() {
  const count = groupPickedIds.size;
  groupPickedLine.textContent = count ? "".concat(count, " ").concat(translate("people selected")) : translate("Pick the people to put in the group.");
  const named = groupNameField.value.trim().length >= 3;
  groupCreateSaveButton.disabled = groupPickerMode === "add" ? !count : !(named && count);
}
function groupPickerPool(query2) {
  const term = normalizeMemberSearch(query2).toLowerCase();
  const pool = allStudents.filter((student) => !blockedStudentIds.has(student.id) && (student.is_discoverable || followerStudentIds.has(student.id)) && memberMatchesSearch(student, term));
  if (groupPickerMode === "add" && groupPickerTarget) {
    const inside = new Set(groupMemberCache.map((member) => member.user_id));
    inside.add(currentUser.id);
    return pool.filter((student) => !inside.has(student.id));
  }
  return pool;
}
function groupPickerRow(student) {
  const row = document.createElement("button");
  row.type = "button";
  row.className = "new-chat-row";
  row.setAttribute("aria-pressed", String(groupPickedIds.has(student.id)));
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  setAvatarContent(avatar, student);
  const text = document.createElement("span");
  const name = document.createElement("strong");
  name.textContent = studentName(student);
  appendRoleBadge(name, student);
  const detail = document.createElement("small");
  detail.textContent = [student.course, student.username ? "@".concat(student.username) : ""].filter(Boolean).join(" · ") || translate("Tap to add");
  text.append(name, detail);
  const check = document.createElement("span");
  check.className = "member-check";
  check.textContent = groupPickedIds.has(student.id) ? "✓" : "";
  row.append(avatar, text, check);
  row.addEventListener("click", () => {
    if (groupPickedIds.has(student.id)) groupPickedIds.delete(student.id);
    else if (groupPickedIds.size < MAX_GROUP_MEMBERS) groupPickedIds.add(student.id);
    row.setAttribute("aria-pressed", String(groupPickedIds.has(student.id)));
    check.textContent = groupPickedIds.has(student.id) ? "✓" : "";
    renderGroupPicked();
  });
  return row;
}
function renderGroupMemberPicker(query2) {
  groupMemberBody.replaceChildren();
  const pool = groupPickerPool(query2).sort((a, b) => studentName(a).localeCompare(studentName(b)));
  if (!pool.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = translate(
      "Nobody matches that name. Group members are people you can already find."
    );
    groupMemberBody.appendChild(empty);
    return;
  }
  const frequent = pool.filter((student) => isChatContact(student));
  const rest = pool.filter((student) => !isChatContact(student));
  const sections = [];
  if (frequent.length) sections.push([translate("Frequently contacted"), frequent]);
  if (rest.length) sections.push([translate("All contacts"), rest]);
  for (const [title, list] of sections) {
    const heading = document.createElement("p");
    heading.className = "calls-section-title";
    heading.textContent = title;
    groupMemberBody.appendChild(heading);
    for (const student of list) groupMemberBody.appendChild(groupPickerRow(student));
  }
}
async function submitGroupPicker() {
  groupCreateSaveButton.disabled = true;
  try {
    if (groupPickerMode === "add") {
      const total = await addGroupMembers(supabase, groupPickerTarget.id, [...groupPickedIds]);
      groupCreateDialog.close();
      if (total) groupPickerTarget.member_count = Number(total);
      groupInfoCount.textContent = groupMemberLine(groupPickerTarget);
      void reloadGroupMembers(groupPickerTarget);
      showNotice(translate("People added to the group."));
    } else {
      const name = groupNameField.value.trim();
      if (name.length < 3 || name.length > 80) {
        showNotice(translate("Group names must be between 3 and 80 characters."), true);
        return;
      }
      const id = await createGroup(supabase, name, [...groupPickedIds]);
      groupCreateDialog.close();
      groupNameField.value = "";
      await refreshGroups();
      const group = groupById(id);
      renderStudents();
      if (group) void openGroupChat(group);
    }
  } catch (error) {
    console.error("Could not build the group:", error);
    showNotice(isMissingGroupObjects(error) ? "".concat(translate("Groups need the newest database update."), " ").concat(translate("Paste database/RUN_ALL.sql in Supabase.")) : "".concat(translate("Could not create the group:"), " ").concat(error.message), true);
  } finally {
    groupCreateSaveButton.disabled = false;
  }
}
async function openGroupInfo() {
  const group = activeCommunity;
  if (!group) return;
  groupInfoNotice.textContent = "";
  groupInfoName.textContent = group.name;
  groupInfoNameField.value = group.name;
  groupInfoCount.textContent = groupMemberLine(group);
  const canManage = group.my_role === "owner" || group.my_role === "admin";
  groupInfoAdmin.classList.toggle("hidden", !canManage);
  groupInfoDeleteButton.classList.toggle("hidden", group.my_role !== "owner");
  groupInfoLeaveButton.classList.toggle("hidden", group.my_role === "owner");
  groupInfoMembers.replaceChildren();
  const loading = document.createElement("p");
  loading.className = "empty-state";
  loading.textContent = translate("Loading members…");
  groupInfoMembers.appendChild(loading);
  groupInfoDialog.showModal();
  await reloadGroupMembers(group);
}
async function reloadGroupMembers(group) {
  try {
    groupMemberCache = await loadGroupMembers(supabase, group.id);
    group.member_count = groupMemberCache.length || group.member_count;
    groupInfoCount.textContent = groupMemberLine(group);
    renderGroupInfoMembers(group);
  } catch (error) {
    console.error("Could not load group members:", error);
    groupInfoNotice.textContent = "".concat(translate("Could not load the members:")).concat(error.message);
  }
}
function renderGroupInfoMembers(group) {
  groupInfoMembers.replaceChildren();
  const canManage = group.my_role === "owner" || group.my_role === "admin";
  for (const member of groupMemberCache) {
    const row = document.createElement("div");
    row.className = "new-chat-row";
    const avatar = document.createElement("span");
    avatar.className = "avatar";
    setAvatarContent(avatar, member.profile || {});
    const text = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = member.user_id === currentUser.id ? translate("You") : member.profile ? member.profile.full_name || member.profile.username || translate("Member") : translate("Member");
    const tag = document.createElement("small");
    tag.className = "group-role-tag";
    tag.textContent = member.role === "owner" ? translate("Owner") : member.role === "admin" ? translate("Admin") : "";
    text.append(name, tag);
    row.append(avatar, text);
    if (canManage && member.role !== "owner" && member.user_id !== currentUser.id) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove-member-button";
      remove.textContent = translate("Remove");
      remove.addEventListener("click", () => void removeGroupMember(group, member));
      row.appendChild(remove);
    }
    groupInfoMembers.appendChild(row);
  }
  if (!groupMemberCache.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = translate("No members to show.");
    groupInfoMembers.appendChild(empty);
  }
}
async function removeGroupMember(group, member) {
  const { error } = await supabase.from("community_members").delete().eq("community_id", group.id).eq("user_id", member.user_id);
  if (error) {
    groupInfoNotice.textContent = "".concat(translate("Could not remove that member:")).concat(error.message);
    return;
  }
  groupMemberCache = groupMemberCache.filter((item) => item.user_id !== member.user_id);
  group.member_count = groupMemberCache.length;
  groupInfoCount.textContent = groupMemberLine(group);
  renderGroupInfoMembers(group);
  renderStudents();
}
async function renameGroup(group) {
  const name = groupInfoNameField.value.trim();
  if (name.length < 3 || name.length > 80) {
    groupInfoNotice.textContent = translate("Group names must be between 3 and 80 characters.");
    return;
  }
  const { error } = await supabase.from("communities").update({ name }).eq("id", group.id);
  if (error) {
    groupInfoNotice.textContent = "".concat(translate("Could not rename the group:")).concat(error.message);
    return;
  }
  group.name = name;
  groupInfoName.textContent = name;
  elements.chatName.textContent = name;
  groupInfoNotice.textContent = translate("Group renamed.");
  renderStudents();
}
async function leaveGroup(group) {
  const { error } = await supabase.from("community_members").delete().eq("community_id", group.id).eq("user_id", currentUser.id);
  if (error) {
    groupInfoNotice.textContent = "".concat(translate("Could not leave the group:")).concat(error.message);
    return;
  }
  groupInfoDialog.close();
  myGroups = myGroups.filter((item) => item.id !== group.id);
  if ((activeCommunity == null ? void 0 : activeCommunity.id) === group.id) {
    activeCommunity = null;
    markGroupHeaders();
    elements.messaging.classList.remove("chat-open");
    renderEmptyMessage(translate("Choose a student"));
  }
  renderStudents();
  showNotice(translate("You left the group."));
}
async function deleteGroup(group) {
  const { error } = await supabase.from("communities").delete().eq("id", group.id);
  if (error) {
    groupInfoNotice.textContent = "".concat(translate("Could not delete the group:")).concat(error.message);
    return;
  }
  groupInfoDialog.close();
  myGroups = myGroups.filter((item) => item.id !== group.id);
  if ((activeCommunity == null ? void 0 : activeCommunity.id) === group.id) {
    activeCommunity = null;
    markGroupHeaders();
    elements.messaging.classList.remove("chat-open");
    renderEmptyMessage(translate("Choose a student"));
  }
  renderStudents();
  showNotice(translate("Group deleted."));
}
function conversationPreview(conversation) {
  const message = conversation == null ? void 0 : conversation.latest;
  if (!message) return "";
  const prefix = message.sender_id === (currentUser == null ? void 0 : currentUser.id) ? "You: " : "";
  const media = message.media_url || "";
  if (/voice-message-/i.test(media)) return "".concat(prefix, "🎤 Voice message");
  if (/\.(avif|bmp|gif|jpe?g|png|svg|webp)(\?.*)?$/i.test(media)) return "".concat(prefix, "📷 Photo");
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(media)) return "".concat(prefix, "🎥 Video");
  if (media) return "".concat(prefix, "📎 ").concat(decodeURIComponent(media.split("?")[0].split("/").pop() || "Attachment"));
  return "".concat(prefix).concat((message.content || "").replace(/\s+/g, " ").trim());
}
function formatListTime(value) {
  const timestamp = new Date(value);
  if (!Number.isFinite(timestamp.getTime())) return "";
  const startOfToday = /* @__PURE__ */ new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const startOfDay = new Date(timestamp);
  startOfDay.setHours(0, 0, 0, 0);
  const days = Math.round((startOfToday.getTime() - startOfDay.getTime()) / 864e5);
  if (days === 0) return formatTime(timestamp);
  if (days === 1) return translate("Yesterday");
  if (days < 7) return new Intl.DateTimeFormat(void 0, { weekday: "short" }).format(timestamp);
  return new Intl.DateTimeFormat(void 0, { day: "2-digit", month: "2-digit", year: "numeric" }).format(timestamp);
}
function presenceText(lastSeenAt) {
  if (!lastSeenAt) return "";
  const timestamp = new Date(lastSeenAt);
  if (!Number.isFinite(timestamp.getTime())) return "";
  return Date.now() - timestamp.getTime() < 2 * 60 * 1e3 ? translate("Online") : "".concat(translate("Last seen"), ": ").concat(timestamp.toLocaleString());
}
function refreshChatStatus() {
  elements.chatStatus.classList.toggle("is-typing", peerActivity === "typing");
  if (!activeStudent) return;
  if (peerActivity) {
    elements.chatStatus.textContent = activityText(peerActivity);
    return;
  }
  elements.chatStatus.textContent = presenceText(lastSeenByStudent.get(activeStudent.id)) || translate("Only profile pictures are shown in chats.");
}
function closeChatActivity() {
  if (chatActivity) chatActivity.dispose();
  chatActivity = null;
  peerActivity = "";
}
function openChatActivity(peerId2) {
  closeChatActivity();
  if (!supabase || !currentUser) return;
  chatActivity = createChatActivity({
    supabase,
    user: currentUser,
    peerId: peerId2,
    onActivity: (state) => {
      peerActivity = state;
      refreshChatStatus();
    }
  });
}
async function toggleFollow(student) {
  const isFollowing = followingStudentIds.has(student.id);
  const followsCurrentUser = followerStudentIds.has(student.id);
  try {
    const result = isFollowing ? await supabase.from("follows").delete().eq("follower_id", currentUser.id).eq("following_id", student.id) : await supabase.from("follows").insert({
      follower_id: currentUser.id,
      following_id: student.id
    });
    if (result.error) throw result.error;
    if (isFollowing) {
      followingStudentIds.delete(student.id);
      pendingChatInviteIds.delete(student.id);
      persistPendingChatInvites();
    } else {
      followingStudentIds.add(student.id);
      if (followsCurrentUser) {
        pendingChatInviteIds.delete(student.id);
        persistPendingChatInvites();
      } else {
        pendingChatInviteIds.add(student.id);
        persistPendingChatInvites();
      }
    }
    renderStudents();
    if (!isFollowing && followsCurrentUser) {
      void openConversation(student);
    } else if (!isFollowing) {
      showNotice(translate(
        "Chat invitation sent. The conversation will open when they follow you back."
      ));
    }
  } catch (error) {
    console.error("Could not update connection:", error);
    showNotice("Could not update connection: ".concat(error.message), true);
    renderStudents();
  }
}
async function respondToInvitation(student, accept) {
  try {
    const { error } = await supabase.rpc("respond_to_chat_invitation", {
      p_inviter_id: student.id,
      p_accept: accept
    });
    if (error && accept && isMissingMigrationObject(error)) {
      const fallback = await supabase.from("follows").insert({
        follower_id: currentUser.id,
        following_id: student.id
      });
      if (fallback.error) throw fallback.error;
    } else if (error) {
      if (!accept && isMissingMigrationObject(error)) {
        throw new Error(
          "Declining invitations requires database/migrations/20261012_respond_to_chat_invitations.sql to be applied in Supabase."
        );
      }
      throw error;
    }
    if (accept) {
      followingStudentIds.add(student.id);
      pendingChatInviteIds.delete(student.id);
      persistPendingChatInvites();
      renderStudents();
      await openConversation(student);
    } else {
      followerStudentIds.delete(student.id);
      renderStudents();
      showNotice(translate("Invitation declined."));
    }
  } catch (error) {
    console.error("Could not respond to chat invitation:", error);
    showNotice("Could not respond to invitation: ".concat(error.message), true);
    renderStudents();
  }
}
async function toggleBlock(student) {
  if (!socialAccessMigrationReady) {
    showMigrationWarning();
    return;
  }
  const isBlocked = blockedStudentIds.has(student.id);
  if (!isBlocked) {
    const confirmed = await askChatConfirm({
      title: "Block this member?",
      body: "".concat(studentName(student), " will not be able to message, call, or view your private posts and statuses."),
      confirmLabel: "Block",
      danger: true
    });
    if (!confirmed) return;
  }
  try {
    const result = isBlocked ? await supabase.from("user_blocks").delete().eq("blocker_id", currentUser.id).eq("blocked_id", student.id) : await supabase.from("user_blocks").insert({
      blocker_id: currentUser.id,
      blocked_id: student.id
    });
    if (result.error) throw result.error;
    if (isBlocked) {
      blockedStudentIds.delete(student.id);
      if (!allStudents.some((profile) => profile.id === student.id)) {
        allStudents.push(student);
      }
    } else {
      blockedStudentIds.add(student.id);
      if ((activeStudent == null ? void 0 : activeStudent.id) === student.id) {
        activeStudent = null;
        resetVoiceMessage();
        elements.messaging.classList.remove("chat-open");
        elements.callActions.classList.add("hidden");
        renameContactButton.classList.add("hidden");
        renderEmptyMessage("This member is blocked.");
      }
    }
    await renderBlockedMembers();
    renderStudents();
    applyAccessMode();
    showNotice("");
  } catch (error) {
    console.error("Could not update blocked members:", error);
    showNotice("Could not update blocked members: ".concat(error.message), true);
  }
}
async function renderBlockedMembers() {
  const { data: profiles, error } = await supabase.rpc("get_blocked_profiles");
  if (error && isMissingMigrationObject(error)) {
    blockedMembersList.textContent = translate("Apply the social access controls database update first.");
    return;
  }
  if (error) {
    reportPartialLoadFailure("the blocked member list", error);
    blockedMembersList.textContent = translate("Blocked members are unavailable.");
    return;
  }
  blockedStudentIds = new Set((profiles || []).map((profile) => profile.id));
  blockedMembersList.replaceChildren();
  if (!(profiles == null ? void 0 : profiles.length)) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = translate("No blocked members.");
    blockedMembersList.appendChild(empty);
    return;
  }
  for (const profile of profiles) {
    const row = document.createElement("div");
    row.className = "blocked-member";
    const name = document.createElement("span");
    name.textContent = studentName(profile);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = translate("Unblock");
    button.addEventListener("click", () => void toggleBlock(profile));
    row.append(name, button);
    blockedMembersList.appendChild(row);
  }
}
function toggleFavorite(studentId) {
  if (favoriteStudentIds.has(studentId)) {
    favoriteStudentIds.delete(studentId);
  } else {
    favoriteStudentIds.add(studentId);
  }
  try {
    localStorage.setItem(favoriteStorageKey, JSON.stringify([...favoriteStudentIds]));
  } catch (error) {
    console.error("Could not save favorite chats:", error);
    showNotice("Could not save favorite chats: ".concat(error.message), true);
  }
  renderStudents();
}
function createStudentContactLinks(student, className) {
  var _a2, _b;
  const links = document.createElement("div");
  links.className = className;
  let hasLinks = false;
  const email = student.share_email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(((_a2 = student.contact_email) == null ? void 0 : _a2.trim()) || "") ? student.contact_email.trim() : "";
  const phone = student.share_phone ? (((_b = student.contact_phone) == null ? void 0 : _b.trim()) || "").replace(/[\s().-]/g, "") : "";
  if (email) {
    const link = document.createElement("a");
    link.href = "mailto:".concat(encodeURIComponent(email).replace(/%40/gi, "@"));
    link.textContent = "✉ ".concat(translate("Email"));
    link.setAttribute("aria-label", translate("Email"));
    links.appendChild(link);
    hasLinks = true;
  }
  if (phone) {
    if (/^\+?\d{7,15}$/.test(phone)) {
      const link = document.createElement("a");
      link.href = "tel:".concat(phone);
      link.textContent = "☎ ".concat(translate("Phone"));
      link.setAttribute("aria-label", translate("Phone"));
      links.appendChild(link);
      hasLinks = true;
    }
  }
  return hasLinks ? links : null;
}
function renderCallDirectory(studentList = students) {
  if (!callDirectory || !elements.messaging.classList.contains("show-calls")) return;
  const query2 = normalizeMemberSearch(callsSearch.value).toLowerCase();
  const filteredStudents = studentList.filter(
    (student) => (student.is_discoverable || phoneSearchMatchIds.has(student.id)) && !blockedStudentIds.has(student.id) && (memberMatchesSearch(student, query2) || findByPhone([student], query2).length > 0 || phoneSearchMatchIds.has(student.id)) && (!callsGenderSearch.value || student.gender === callsGenderSearch.value)
  );
  callDirectory.replaceChildren();
  if (!filteredStudents.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = translate(callsPickerMode === "favorites" ? "No favorite contacts to call yet." : studentList.length ? "No members match that search." : "No other accounts yet. Invite someone to join Campus Connect.");
    callDirectory.appendChild(empty);
    return;
  }
  for (const student of filteredStudents) {
    const row = document.createElement("article");
    row.className = "call-contact";
    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.setAttribute("aria-hidden", "true");
    setAvatarContent(avatar, student);
    const info = document.createElement("div");
    info.className = "call-contact-info";
    const name = document.createElement("div");
    name.className = "call-contact-name";
    name.textContent = studentName(student);
    const username = document.createElement("div");
    username.className = "call-contact-username";
    username.textContent = genderLabel(student.gender);
    info.append(name, username);
    const actions = document.createElement("div");
    actions.className = "call-contact-actions";
    for (const [mode, text, label] of [
      ["voice", "☎ Voice", "Start voice call"],
      ["video", "▣ Video", "Start video call"]
    ]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = translate(text);
      button.setAttribute("aria-label", translate(label));
      button.addEventListener("click", () => {
        if (!callManager) {
          showNotice("Calls are not ready yet.", true);
          return;
        }
        void callManager.startCallWith(student, mode);
      });
      actions.appendChild(button);
    }
    const contactLinks = createStudentContactLinks(student, "call-contact-actions");
    if (contactLinks) actions.append(...contactLinks.childNodes);
    row.append(avatar, info, actions);
    callDirectory.appendChild(row);
  }
}
const CALL_ICONS = {
  out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M18 6h-7M18 6v7"/></svg>',
  in: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 18v-7M6 18h7"/></svg>'
};
const DIAL_KEYS = [
  ["1", ""],
  ["2", "ABC"],
  ["3", "DEF"],
  ["4", "GHI"],
  ["5", "JKL"],
  ["6", "MNO"],
  ["7", "PQRS"],
  ["8", "TUV"],
  ["9", "WXYZ"],
  ["+", ""],
  ["0", ""],
  ["#", ""]
];
let callsPickerMode = "all";
let dialMatch = null;
function digitsOnly(value) {
  return String(value || "").replace(/\D/g, "");
}
function normalizePhoneNumber(value) {
  const trimmed = String(value || "").trim();
  return (trimmed.startsWith("+") ? "+" : "") + digitsOnly(trimmed);
}
function findByPhone(list, query2) {
  if (canonicalPhone(query2).length < 7) return [];
  const exact = list.filter((student) => samePhone(student.contact_phone, query2));
  if (exact.length) return exact;
  const tail = digitsOnly(query2).slice(-9);
  return list.filter((student) => {
    const candidate = canonicalPhone(student.contact_phone);
    return candidate.length >= 9 && candidate.slice(-9) === tail;
  });
}
let phoneLookupAvailable = true;
async function findMemberByPhone(query2) {
  const local = findByPhone(allStudents, query2);
  if (local.length || !phoneLookupAvailable || !currentUser) return local;
  const phone = canonicalPhone(query2);
  if (phone.length < 7) return local;
  const { data, error } = await supabase.rpc("find_member_by_phone", { p_phone: phone });
  if (error) {
    if (isMissingMigrationObject(error)) phoneLookupAvailable = false;
    else reportPartialLoadFailure("the phone number search", error);
    return local;
  }
  const found = data || [];
  for (const profile of found) {
    if (!allStudents.some((student) => student.id === profile.id)) {
      allStudents.push(profile);
    }
  }
  return found;
}
function formatCallDuration(ms) {
  const total = Math.max(0, Math.round(Number(ms) / 1e3));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return "".concat(minutes, ":").concat(String(seconds).padStart(2, "0"));
}
function formatWhen(at) {
  const date = new Date(Number(at));
  const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  if (date.toDateString() === (/* @__PURE__ */ new Date()).toDateString()) return time;
  return "".concat(date.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" }), " · ").concat(time);
}
function callOutcomeLabel(entry) {
  const kind = entry.mode === "video" ? "video call" : "voice call";
  if (entry.outcome === "missed") return translate("Missed ".concat(kind));
  if (entry.direction === "out" && ["unanswered", "declined", "busy"].includes(entry.outcome)) {
    return translate("Outgoing ".concat(kind));
  }
  if (entry.outcome === "declined") return translate("Declined ".concat(kind));
  if (entry.outcome === "failed") return translate("Failed ".concat(kind));
  if (entry.durationMs) return "".concat(translate(kind), " · ").concat(formatCallDuration(entry.durationMs));
  return translate(kind);
}
function callRowAvatar(container, peerId2, peerName) {
  const student = allStudents.find((item) => item.id === peerId2);
  if (student) {
    setAvatarContent(container, student);
    return student;
  }
  container.classList.add("avatar-fallback");
  container.textContent = (peerName || "?").trim().charAt(0).toUpperCase() || "?";
  return null;
}
function callActionButtons(peerId2, mode) {
  const actions = document.createElement("span");
  actions.className = "call-row-actions";
  for (const [kind, label, path] of [
    ["video", "Start video call", "M3 6.5h11v11H3zM14 10.5l7-3.5v10l-7-3.5z"],
    ["voice", "Start voice call", "M7.2 3.5 10 7.2 8.4 9.5a15 15 0 0 0 6.1 6.1l2.3-1.6 3.7 2.8-.8 3.3a2 2 0 0 1-2.1 1.5A17.5 17.5 0 0 1 2.4 6.1a2 2 0 0 1 1.5-2.1l3.3-.5Z"]
  ]) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", translate(label));
    button.setAttribute("title", translate(label));
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'.concat(path, '"/></svg>');
    button.addEventListener("click", () => {
      const student = allStudents.find((item) => item.id === peerId2);
      if (!student) {
        showNotice("That contact is no longer available in Campus Connect.", true);
        return;
      }
      if (!callManager) {
        showNotice("Calls are not ready yet.", true);
        return;
      }
      void callManager.startCallWith(student, kind);
    });
    actions.appendChild(button);
  }
  return actions;
}
function callHistoryRow(entry) {
  const row = document.createElement("div");
  row.className = "call-row";
  const main = document.createElement("button");
  main.type = "button";
  main.className = "call-row-main";
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  const student = callRowAvatar(avatar, entry.peerId, entry.peerName);
  const text = document.createElement("span");
  text.className = "call-row-text";
  const name = document.createElement("span");
  name.className = "call-row-name";
  name.textContent = student ? studentName(student) : entry.peerName || translate("Unknown caller");
  if (entry.count > 1) {
    const count = document.createElement("span");
    count.className = "call-count";
    count.textContent = " (".concat(entry.count, ")");
    name.appendChild(count);
  }
  const meta = document.createElement("span");
  meta.className = "call-row-meta";
  if (entry.outcome === "missed") meta.classList.add("missed");
  const icon = document.createElement("span");
  icon.className = "call-dir";
  icon.innerHTML = CALL_ICONS[entry.direction] || CALL_ICONS.out;
  const label = document.createElement("span");
  label.textContent = callOutcomeLabel(entry);
  const stamp = document.createElement("span");
  stamp.textContent = "· ".concat(formatListTime(entry.at));
  meta.append(icon, label, stamp);
  text.append(name, meta);
  main.append(avatar, text);
  main.addEventListener("click", () => {
    if (!student) {
      showNotice("That contact is no longer available in Campus Connect.", true);
      return;
    }
    void openConversation(student);
  });
  row.append(main, callActionButtons(entry.peerId));
  return row;
}
function scheduledCallRow(item) {
  const row = document.createElement("div");
  row.className = "call-row";
  const main = document.createElement("div");
  main.className = "call-row-main";
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  callRowAvatar(avatar, item.peerId, item.peerName);
  const text = document.createElement("span");
  text.className = "call-row-text";
  const name = document.createElement("span");
  name.className = "call-row-name";
  name.textContent = item.peerName || translate("Unknown caller");
  const meta = document.createElement("span");
  meta.className = "call-row-meta";
  meta.textContent = "".concat(translate("Scheduled"), " · ").concat(formatWhen(item.at));
  text.append(name, meta);
  main.append(avatar, text);
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.setAttribute("aria-label", translate("Cancel scheduled call"));
  cancel.setAttribute("title", translate("Cancel scheduled call"));
  cancel.textContent = "×";
  cancel.addEventListener("click", () => {
    removeScheduledCall(currentUser.id, item.id);
    showNotice(translate("Call reminder removed."));
  });
  row.append(main, cancel);
  return row;
}
function renderCallHistory() {
  if (!callHistory) return;
  callHistory.replaceChildren();
  if (!currentUser) return;
  const upcoming = loadScheduledCalls(currentUser.id).filter((item) => item.at > Date.now());
  for (const item of upcoming.slice(0, 5)) callHistory.appendChild(scheduledCallRow(item));
  const groups = groupCallEntries(loadCallEntries(currentUser.id)).slice(0, 40);
  if (!groups.length && !upcoming.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = translate("No calls yet. Tap Call to start one.");
    callHistory.appendChild(empty);
    return;
  }
  for (const group of groups) callHistory.appendChild(callHistoryRow(group));
}
async function refreshNativeMisses() {
  if (!currentUser) return;
  const misses = await callWatchMissedCalls();
  if (!(misses == null ? void 0 : misses.length)) return;
  mergeNativeMisses(currentUser.id, misses);
}
function toggleCallsPicker(open, favoritesOnly = false) {
  callsPickerMode = favoritesOnly ? "favorites" : "all";
  callsPicker.classList.toggle("open", open);
  callsAddButton.setAttribute("aria-expanded", String(open));
  if (open) {
    renderCallDirectory(visibleCallContacts());
    callsSearch.focus();
  }
}
function visibleCallContacts() {
  const base = allStudents.filter((student) => student.is_discoverable && !blockedStudentIds.has(student.id) && !hiddenByRolePrivacy(student));
  return callsPickerMode === "favorites" ? base.filter((student) => favoriteStudentIds.has(student.id)) : base;
}
function startScheduledCallTimer() {
  window.setInterval(() => {
    if (!currentUser || document.visibilityState !== "visible") return;
    const due = dueScheduledCalls(currentUser.id);
    if (!due.length) return;
    for (const item of due) {
      removeScheduledCall(currentUser.id, item.id);
      showNotice("".concat(translate("Call reminder"), ": ").concat(item.peerName || translate("Unknown caller"), "."));
    }
    if (elements.messaging.classList.contains("show-calls")) renderCallHistory();
  }, 3e4);
}
function buildDialKeys() {
  dialPad.replaceChildren();
  for (const [digit, letters] of DIAL_KEYS) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.digit = digit;
    button.textContent = digit;
    if (letters) {
      const small = document.createElement("small");
      small.textContent = letters;
      button.appendChild(small);
    }
    dialPad.appendChild(button);
  }
}
let dialSeq = 0;
function showDialMatch(student) {
  dialMatch = student;
  dialCallLink.href = "#";
  dialCallLink.dataset.i18n = "Call in Campus Connect";
  dialCallLink.textContent = translate("Call in Campus Connect");
  dialResult.textContent = "".concat(studentName(student), " · ").concat(translate("is on Campus Connect"));
}
function showNoDialAccount(digits) {
  dialCallLink.href = "tel:".concat(normalizePhoneNumber(digits));
  dialCallLink.dataset.i18n = "Call by phone";
  dialCallLink.textContent = translate("Call by phone");
  dialResult.textContent = (currentUser == null ? void 0 : currentUser.username) ? translate("No account yet. Use Find to send an invite by WhatsApp or SMS.") : translate("No Campus Connect account found for that number.");
}
async function syncDial() {
  const raw = normalizePhoneNumber(dialDisplay.value);
  const digits = digitsOnly(raw);
  const seq = ++dialSeq;
  dialMatch = null;
  dialCallLink.href = digits ? "tel:".concat(raw) : "#";
  dialCallLink.dataset.i18n = "Call by phone";
  dialCallLink.textContent = translate("Call by phone");
  if (!digits) {
    dialResult.textContent = translate("Enter a phone number.");
    return;
  }
  if (digits.length < 7) {
    dialResult.textContent = translate("Keep typing the number.");
    return;
  }
  const local = findByPhone(allStudents, digits);
  if (local.length) {
    showDialMatch(local[0]);
    return;
  }
  const matches = await findMemberByPhone(digits);
  if (seq !== dialSeq) return;
  if (matches.length) showDialMatch(matches[0]);
  else showNoDialAccount(digits);
}
function startDialCall() {
  if (!dialMatch) return;
  if (!callManager) {
    showNotice(translate("Calls are not ready yet."), true);
    return;
  }
  keypadDialog.close();
  void callManager.startCallWith(dialMatch, "voice");
}
async function inviteByPhone() {
  const raw = normalizePhoneNumber(dialDisplay.value);
  const digits = digitsOnly(raw);
  if (digits.length < 7) {
    showNotice(translate("Enter a full phone number first."), true);
    return;
  }
  const matches = dialMatch ? [dialMatch] : await findMemberByPhone(digits);
  if (matches.length) {
    keypadDialog.close();
    void openConversation(matches[0]);
    return;
  }
  const link = buildInviteUrl((currentUser == null ? void 0 : currentUser.username) || "");
  const message = "".concat(translate("Chat with me on Campus Connect:"), " ").concat(link);
  const target = "https://wa.me/".concat(digits, "?text=").concat(encodeURIComponent(message));
  const opened = window.open(target, "_blank", "noopener");
  if (!opened) {
    void copyLink(link);
    showNotice(translate("Could not open WhatsApp. Your invite link was copied instead."));
    return;
  }
  showNotice("".concat(translate("Invite opened for"), " ").concat(raw, "."));
}
function openScheduleDialog(preselectedId = "") {
  if (!currentUser) return;
  const contacts = allStudents.filter((student) => student.is_discoverable && !blockedStudentIds.has(student.id)).sort((a, b) => studentName(a).localeCompare(studentName(b)));
  scheduleCallContact.replaceChildren();
  for (const student of contacts) {
    const option = document.createElement("option");
    option.value = student.id;
    option.textContent = studentName(student);
    scheduleCallContact.appendChild(option);
  }
  if (preselectedId) scheduleCallContact.value = preselectedId;
  const soon = new Date(Date.now() + 30 * 60 * 1e3);
  soon.setSeconds(0, 0);
  soon.setMinutes(Math.round(soon.getMinutes() / 5) * 5);
  const pad = (value) => String(value).padStart(2, "0");
  scheduleCallTime.value = "".concat(soon.getFullYear(), "-").concat(pad(soon.getMonth() + 1), "-").concat(pad(soon.getDate())) + "T".concat(pad(soon.getHours()), ":").concat(pad(soon.getMinutes()));
  scheduleCallDialog.showModal();
}
async function openNewChatSheet() {
  if (!currentUser) {
    window.location.assign("/");
    return;
  }
  newChatSearch.value = "";
  renderNewChatSheet("");
  newChatDialog.showModal();
  newChatSearch.focus();
}
function newChatRow(student) {
  const row = document.createElement("button");
  row.type = "button";
  row.className = "new-chat-row";
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  setAvatarContent(avatar, student);
  const text = document.createElement("span");
  const name = document.createElement("strong");
  name.textContent = studentName(student);
  appendRoleBadge(name, student);
  const detail = document.createElement("small");
  detail.textContent = [student.course, student.username ? "@".concat(student.username) : ""].filter(Boolean).join(" · ") || translate("Tap to chat");
  text.append(name, detail);
  row.append(avatar, text);
  row.addEventListener("click", () => {
    newChatDialog.close();
    void openConversation(student);
  });
  return row;
}
let newChatSeq = 0;
function renderPhoneSection(term, matches, searching) {
  newChatBody.replaceChildren();
  newChatResult.textContent = "";
  const heading = document.createElement("p");
  heading.className = "calls-section-title";
  heading.textContent = translate("Phone number");
  newChatBody.appendChild(heading);
  if (searching) {
    const wait = document.createElement("p");
    wait.className = "empty-state";
    wait.textContent = translate("Looking for that number…");
    newChatBody.appendChild(wait);
    return;
  }
  if (matches.length) {
    for (const student of matches) newChatBody.appendChild(newChatRow(student));
    return;
  }
  const invite = document.createElement("button");
  invite.type = "button";
  invite.className = "new-chat-row";
  invite.textContent = "".concat(translate("Invite"), " ").concat(normalizePhoneNumber(term), " ") + translate("to join Campus Connect");
  invite.addEventListener("click", () => {
    dialDisplay.value = term;
    newChatDialog.close();
    keypadDialog.showModal();
    syncDial();
  });
  newChatBody.appendChild(invite);
  newChatResult.textContent = translate(
    "The person needs a Campus Connect account before you can chat. Send them the invite link."
  );
}
function renderNewChatSheet(query2) {
  const seq = ++newChatSeq;
  newChatBody.replaceChildren();
  newChatResult.textContent = "";
  const term = String(query2 || "").trim();
  const digits = digitsOnly(term);
  if (digits.length >= 7) {
    const local = findByPhone(allStudents, digits);
    if (local.length) {
      renderPhoneSection(term, local, false);
      return;
    }
    renderPhoneSection(term, [], true);
    void findMemberByPhone(digits).then((matches) => {
      if (seq === newChatSeq) renderPhoneSection(term, matches, false);
    });
    return;
  }
  const pool = allStudents.filter((student) => student.is_discoverable && !blockedStudentIds.has(student.id) && memberMatchesSearch(student, term.toLowerCase()));
  if (!term) {
    const frequent = [...latestByStudent.entries()].sort((a, b) => {
      var _a2, _b, _c, _d;
      return (((_b = (_a2 = b[1]) == null ? void 0 : _a2.latest) == null ? void 0 : _b.created_at) || "").localeCompare(((_d = (_c = a[1]) == null ? void 0 : _c.latest) == null ? void 0 : _d.created_at) || "");
    }).map(([id]) => allStudents.find((student) => student.id === id)).filter(Boolean).slice(0, 6);
    if (frequent.length) {
      const heading2 = document.createElement("p");
      heading2.className = "calls-section-title";
      heading2.textContent = translate("Frequently contacted");
      newChatBody.appendChild(heading2);
      for (const student of frequent) newChatBody.appendChild(newChatRow(student));
    }
  }
  const sorted = [...pool].sort((a, b) => studentName(a).localeCompare(studentName(b)));
  const heading = document.createElement("p");
  heading.className = "calls-section-title";
  heading.textContent = term ? translate("Matches") : translate("All contacts");
  newChatBody.appendChild(heading);
  if (!sorted.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = translate("No contact matches that search.");
    newChatBody.appendChild(empty);
    return;
  }
  const letters = /* @__PURE__ */ new Set();
  let currentLetter = "";
  for (const student of sorted) {
    const letter = studentName(student).trim().charAt(0).toUpperCase() || "#";
    if (letter !== currentLetter) {
      currentLetter = letter;
      letters.add(letter);
      const groupHeading = document.createElement("p");
      groupHeading.className = "calls-section-title az-heading";
      groupHeading.id = "az-".concat(letter);
      groupHeading.textContent = letter;
      newChatBody.appendChild(groupHeading);
    }
    newChatBody.appendChild(newChatRow(student));
  }
  const index = document.createElement("div");
  index.className = "az-index";
  for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = letter;
    button.disabled = !letters.has(letter);
    button.addEventListener("click", () => {
      var _a2;
      (_a2 = document.getElementById("az-".concat(letter))) == null ? void 0 : _a2.scrollIntoView({ block: "start" });
    });
    index.appendChild(button);
  }
  newChatBody.appendChild(index);
}
async function loadMessages(student) {
  var _a2;
  const { data, error } = await selectMessages((columns) => supabase.from("messages").select(columns).or(
    "and(sender_id.eq.".concat(currentUser.id, ",receiver_id.eq.").concat(student.id, "),and(sender_id.eq.").concat(student.id, ",receiver_id.eq.").concat(currentUser.id, ")")
  ).order("created_at", { ascending: false }).order("id", { ascending: false }).limit(MESSAGES_PER_PAGE + 1));
  if (error) throw error;
  const recent = data || [];
  const hasMore = recent.length > MESSAGES_PER_PAGE;
  const messages = visibleForMe(recent.slice(0, MESSAGES_PER_PAGE).reverse(), student.id);
  if (((_a2 = latestByStudent.get(student.id)) == null ? void 0 : _a2.unread) || messages.some((message) => message.receiver_id === currentUser.id && !message.is_read)) {
    void supabase.from("messages").update({ is_read: true }).eq("receiver_id", currentUser.id).eq("sender_id", student.id).eq("is_read", false).then(({ error: updateError }) => {
      if (updateError) console.warn("Messages could not be marked as read:", updateError);
    });
  }
  cacheConversationMessages(currentUser.id, student.id, messages);
  return { messages, hasMore };
}
async function loadOlderMessages() {
  if (isLoadingOlderMessages || !hasOlderMessages || !displayedMessages.length) return;
  if (activeCommunity) return loadOlderCommunityMessages();
  if (!activeStudent) return;
  const student = activeStudent;
  const loadId = conversationLoadId;
  const requestId = ++olderMessagesRequestId;
  const oldestMessage = displayedMessages.find((message) => !message.id.startsWith("pending-"));
  if (!oldestMessage) return;
  isLoadingOlderMessages = true;
  try {
    const cursor = "created_at.lt.".concat(oldestMessage.created_at, ",and(created_at.eq.").concat(oldestMessage.created_at, ",id.lt.").concat(oldestMessage.id, ")");
    const { data, error } = await selectMessages((columns) => supabase.from("messages").select(columns).or(
      "and(sender_id.eq.".concat(currentUser.id, ",receiver_id.eq.").concat(student.id, ",or(").concat(cursor, ")),and(sender_id.eq.").concat(student.id, ",receiver_id.eq.").concat(currentUser.id, ",or(").concat(cursor, "))")
    ).order("created_at", { ascending: false }).order("id", { ascending: false }).limit(MESSAGES_PER_PAGE + 1));
    if (error) throw error;
    if (loadId !== conversationLoadId || (activeStudent == null ? void 0 : activeStudent.id) !== student.id) return;
    const older = data || [];
    hasOlderMessages = older.length > MESSAGES_PER_PAGE;
    const olderPage = older.slice(0, MESSAGES_PER_PAGE);
    if (loadId !== conversationLoadId || (activeStudent == null ? void 0 : activeStudent.id) !== student.id) return;
    const currentIds = new Set(displayedMessages.map((message) => message.id));
    const newOlderMessages = visibleForMe(olderPage.reverse(), student.id).filter((message) => !currentIds.has(message.id));
    const currentHeight = elements.chatMessages.scrollHeight;
    const currentTop = elements.chatMessages.scrollTop;
    renderMessages([...newOlderMessages, ...displayedMessages]);
    elements.chatMessages.scrollTop = currentTop + elements.chatMessages.scrollHeight - currentHeight;
  } finally {
    if (requestId === olderMessagesRequestId) isLoadingOlderMessages = false;
  }
}
async function loadCommunityMessages(community, cursor) {
  let query2 = supabase.from("community_messages").select("id, sender_id, content, media_url, created_at").eq("community_id", community.id).order("created_at", { ascending: false }).order("id", { ascending: false }).limit(MESSAGES_PER_PAGE + 1);
  if (cursor) {
    query2 = query2.or(
      "created_at.lt.".concat(cursor.created_at, ",and(created_at.eq.").concat(cursor.created_at, ",id.lt.").concat(cursor.id, ")")
    );
  }
  const { data, error } = await query2;
  if (error) throw error;
  const recent = data || [];
  const hasMore = recent.length > MESSAGES_PER_PAGE;
  const messages = recent.slice(0, MESSAGES_PER_PAGE);
  const senderIds = [...new Set(messages.map((message) => message.sender_id))];
  const { data: profiles, error: profilesError } = senderIds.length ? await supabase.from("profiles").select("id, avatar_url").in("id", senderIds) : { data: [], error: null };
  if (profilesError) throw profilesError;
  const avatars = new Map((profiles || []).map((profile) => [profile.id, profile.avatar_url]));
  const mappedMessages = messages.map((message) => ({
    ...message,
    senderAvatar: avatars.get(message.sender_id)
  })).reverse();
  if (!cursor) cacheCommunityMessages(currentUser.id, community.id, mappedMessages);
  return {
    hasMore,
    messages: mappedMessages
  };
}
async function loadOlderCommunityMessages() {
  const group = activeCommunity;
  const loadId = conversationLoadId;
  const requestId = ++olderMessagesRequestId;
  const oldestMessage = displayedMessages.find((message) => !message.id.startsWith("pending-"));
  if (!oldestMessage) return;
  isLoadingOlderMessages = true;
  try {
    const older = await loadCommunityMessages(group, oldestMessage);
    if (loadId !== conversationLoadId || (activeCommunity == null ? void 0 : activeCommunity.id) !== group.id) return;
    hasOlderMessages = older.hasMore;
    const currentIds = new Set(displayedMessages.map((message) => message.id));
    const newOlderMessages = older.messages.filter((message) => !currentIds.has(message.id));
    const currentHeight = elements.chatMessages.scrollHeight;
    const currentTop = elements.chatMessages.scrollTop;
    renderMessages([...newOlderMessages, ...displayedMessages]);
    elements.chatMessages.scrollTop = currentTop + elements.chatMessages.scrollHeight - currentHeight;
  } finally {
    if (requestId === olderMessagesRequestId) isLoadingOlderMessages = false;
  }
}
function appendCallLogRow(entry) {
  const row = document.createElement("article");
  row.className = "message ".concat(entry.direction === "out" ? "sent" : "received", " call-log-row");
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  const line = document.createElement("div");
  line.className = "call-log-line";
  if (entry.outcome === "missed") line.classList.add("missed");
  const icon = document.createElement("span");
  icon.className = "call-dir";
  icon.innerHTML = CALL_ICONS[entry.direction] || CALL_ICONS.out;
  const kindIcon = document.createElement("span");
  kindIcon.className = "call-log-kind";
  kindIcon.setAttribute("aria-hidden", "true");
  kindIcon.textContent = entry.mode === "video" ? "📹" : "📞";
  const label = document.createElement("span");
  label.textContent = callOutcomeLabel(entry);
  line.append(icon, kindIcon, label);
  const time = document.createElement("time");
  time.className = "message-time";
  time.dateTime = new Date(Number(entry.at)).toISOString();
  time.textContent = formatTime(entry.at);
  bubble.append(line, time);
  row.appendChild(bubble);
  elements.chatMessages.appendChild(row);
}
function isStickerOnlyMessage(value) {
  const symbols = Array.from(String(value || "").trim());
  return symbols.length > 0 && symbols.length <= 12 && symbols.every(
    (symbol) => /(?:\u200d|\ufe0e|\ufe0f|\u20e3)/u.test(symbol) || new RegExp("\\p{Extended_Pictographic}|\\p{Emoji_Modifier}|\\p{Regional_Indicator}", "u").test(symbol)
  );
}
function renderMessages(messages, forceScrollToBottom = false) {
  displayedMessages = visibleForMe(messages, (activeStudent == null ? void 0 : activeStudent.id) || (activeCommunity == null ? void 0 : activeCommunity.id));
  if (currentUser && activeStudent) {
    cacheConversationMessages(currentUser.id, activeStudent.id, displayedMessages);
  } else if (currentUser && activeCommunity) {
    cacheCommunityMessages(currentUser.id, activeCommunity.id, displayedMessages);
  }
  void hydrateInteractive(displayedMessages);
  const wasAtBottom = elements.chatMessages.scrollHeight - elements.chatMessages.scrollTop - elements.chatMessages.clientHeight < 80;
  stopVoicePlayback();
  elements.chatMessages.replaceChildren();
  const callEntries = activeStudent && !activeCommunity && currentUser ? callEntriesForPeer(currentUser.id, activeStudent.id) : [];
  let callPointer = 0;
  if (hasOlderMessages && (activeStudent || activeCommunity)) {
    const olderButton = document.createElement("button");
    olderButton.type = "button";
    olderButton.className = "load-older-messages";
    olderButton.textContent = translate("Load earlier messages");
    olderButton.addEventListener("click", async () => {
      olderButton.disabled = true;
      try {
        await loadOlderMessages();
      } catch (error) {
        console.error("Could not load earlier messages:", error);
        showNotice("Could not load earlier messages: ".concat(error.message), true);
        olderButton.disabled = false;
      }
    });
    elements.chatMessages.appendChild(olderButton);
  }
  if (!messages.length) {
    renderEmptyMessage(activeCommunity ? translate("Say hello to the group!") : translate("Say hello to your classmate!"), false, true);
    while (callPointer < callEntries.length) {
      appendCallLogRow(callEntries[callPointer]);
      callPointer += 1;
    }
    return;
  }
  let priorSenderId = null;
  for (const message of messages) {
    while (callPointer < callEntries.length && Number(callEntries[callPointer].at) < Date.parse(message.created_at)) {
      appendCallLogRow(callEntries[callPointer]);
      callPointer += 1;
    }
    const row = document.createElement("article");
    const sent = message.sender_id === currentUser.id;
    row.className = "message ".concat(sent ? "sent" : "received");
    row.dataset.messageId = message.id;
    const showSender = !!activeCommunity && !sent && !message.deleted_for_everyone && message.sender_id !== priorSenderId;
    const isVoice = !message.deleted_for_everyone && isVoiceUrl(message.media_url);
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    if (messageMarks.isStarred(message.id)) bubble.classList.add("starred-message");
    if (message.deleted_for_everyone) {
      const gone = document.createElement("div");
      gone.className = "message-deleted";
      gone.textContent = translate("This message was deleted.");
      bubble.appendChild(gone);
    } else {
      if (message.reply_preview) bubble.appendChild(buildReplyQuote(message.reply_preview, sent));
      const shownContent = isViewOnceMessage(message) ? viewOnceCaption(message) : message.content;
      const media = isViewOnceMessage(message) && (message.media_url || message.pending || message.failed) ? buildViewOnceBubble(message) : createMediaElement(message.media_url);
      if (shownContent) {
        const content = document.createElement("div");
        content.textContent = shownContent;
        if (!media && !message.reply_preview && isStickerOnlyMessage(shownContent)) {
          bubble.classList.add("sticker-message");
          content.classList.add("sticker-content");
        }
        bubble.appendChild(content);
      }
      if (media) {
        if (media.classList.contains("message-media")) {
          media.addEventListener("dblclick", () => likeReaction(message));
        }
        bubble.appendChild(media);
      }
    }
    const time = document.createElement("time");
    time.className = "message-time";
    if (message.failed) {
      time.classList.add("failed");
      time.textContent = translate("Not delivered");
    } else if (message.pending) {
      time.textContent = translate("Sending…");
    } else {
      time.dateTime = message.created_at;
      time.textContent = formatTime(message.created_at);
      if (message.edited_at) {
        const edited = document.createElement("span");
        edited.className = "message-edited";
        edited.textContent = "· ".concat(translate("edited"));
        time.appendChild(edited);
      }
      if (sent) {
        const ticks = document.createElement("span");
        ticks.className = message.is_read ? "message-ticks read" : "message-ticks";
        ticks.textContent = message.is_read ? "✓✓" : "✓";
        ticks.setAttribute(
          "aria-label",
          message.is_read ? translate("Read") : translate("Sent")
        );
        time.appendChild(ticks);
      }
    }
    bubble.appendChild(time);
    if (message.failed && failedSends.has(message.id)) {
      bubble.classList.add("failed-message");
      bubble.title = translate("Tap to send again");
      bubble.addEventListener("click", () => void retryFailedSend(message.id));
    }
    const stack = document.createElement("div");
    stack.className = "message-stack";
    if (showSender) {
      const senderLine = document.createElement("div");
      senderLine.className = "message-sender";
      senderLine.textContent = senderLabel(message);
      senderLine.addEventListener("click", () => {
        const sender = allStudents.find((student) => student.id === message.sender_id);
        if (sender) openMemberProfile(sender);
      });
      stack.appendChild(senderLine);
    }
    stack.appendChild(bubble);
    const reactionRow = buildReactionRow(message.id);
    if (reactionRow) stack.appendChild(reactionRow);
    const pollCard = message.deleted_for_everyone ? null : buildPollCard(message);
    if (pollCard) stack.appendChild(pollCard);
    row.appendChild(stack);
    if (!sent) {
      const showAvatar = isVoice || activeCommunity;
      if (showAvatar) {
        const messageAvatar = document.createElement("span");
        messageAvatar.className = isVoice ? "avatar voice-avatar" : "avatar message-avatar";
        setAvatarContent(messageAvatar, {
          avatar_url: activeCommunity ? message.senderAvatar : activeStudent == null ? void 0 : activeStudent.avatar_url
        });
        row.appendChild(messageAvatar);
      }
    }
    if (!message.pending && !message.deleted_for_everyone && activeStudent && chatActionsAvailable) {
      const actions = document.createElement("button");
      actions.type = "button";
      actions.className = "message-actions-button";
      actions.setAttribute("aria-label", translate("Message options"));
      actions.textContent = "⋯";
      actions.addEventListener("click", () => openMessageMenu(message, bubble));
      row.appendChild(actions);
    }
    elements.chatMessages.appendChild(row);
    priorSenderId = message.sender_id;
  }
  while (callPointer < callEntries.length) {
    appendCallLogRow(callEntries[callPointer]);
    callPointer += 1;
  }
  void messageMarks.load(displayedMessages.map((message) => message.id));
  if (forceScrollToBottom || wasAtBottom) {
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
  }
}
function mergeCurrentMessages(recentMessages) {
  const messagesById = new Map(
    displayedMessages.map((message) => [message.id, message])
  );
  for (const message of recentMessages) messagesById.set(message.id, message);
  return [...messagesById.values()].sort(
    (left, right) => left.created_at.localeCompare(right.created_at) || left.id.localeCompare(right.id)
  );
}
function patchDisplayedMessage(id, patch) {
  var _a2;
  const next = displayedMessages.map(
    (message) => message.id === id ? { ...message, ...patch } : message
  );
  if (activeStudent) {
    const conversation = latestByStudent.get(activeStudent.id);
    if (((_a2 = conversation == null ? void 0 : conversation.latest) == null ? void 0 : _a2.id) === id) {
      latestByStudent.set(activeStudent.id, {
        ...conversation,
        latest: { ...conversation.latest, ...patch }
      });
    }
    cacheConversationMessages(currentUser.id, activeStudent.id, visibleForMe(next, activeStudent.id));
  }
  renderMessages(next);
  renderStudents();
}
function openMessageActions(message, isSent) {
  actionMessage = message;
  const ageMs = Date.now() - new Date(message.created_at).getTime();
  const canEdit = isSent && !!message.content && !message.media_url && ageMs < MESSAGE_EDIT_WINDOW_MS;
  const canRecall = isSent && ageMs < MESSAGE_RECALL_WINDOW_MS;
  editMessageButton.hidden = !canEdit;
  deleteMessageAllButton.hidden = !canRecall;
  messageActionHint.textContent = isSent && !canEdit && !canRecall ? translate("The time to edit or recall this message has passed.") : "";
  messageActionDialog.showModal();
}
async function applyMessageAction(message, patch) {
  if (String(message.id || "").startsWith("pending-")) {
    const rowId = message.id.slice("pending-".length);
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(rowId)) {
      showNotice("This queued message has an invalid local ID. Remove it and send it again.", true);
      return false;
    }
    try {
      const queuedRow = await updatePendingContent(rowId, patch.content);
      if (!queuedRow) throw new Error("The queued message is no longer on this device.");
      const queued = failedSends.get(message.id);
      if (queued) queued.content = patch.content;
      patchDisplayedMessage(message.id, { content: patch.content });
      return true;
    } catch (error2) {
      console.error("Could not update queued message:", error2);
      showNotice("Could not save the queued edit on this device. Try again.", true);
      return false;
    }
  }
  const { error } = await supabase.from("messages").update(patch).eq("id", message.id);
  if (error) {
    console.error("Could not update message:", error);
    showNotice("Could not update the message: ".concat(error.message), true);
    return false;
  }
  patchDisplayedMessage(message.id, patch);
  return true;
}
editMessageButton.addEventListener("click", () => {
  const message = actionMessage;
  messageActionDialog.close();
  if (!message) return;
  openInlineEdit(message);
});
renameContactButton.addEventListener("click", () => {
  if (!activeStudent) return;
  contactNameInput.value = contactNames.get(activeStudent.id) || "";
  contactNameInput.placeholder = studentName(activeStudent);
  contactNameDialog.showModal();
  contactNameInput.focus();
  contactNameInput.select();
});
function refreshNameViews(peer) {
  renderStudents();
  if ((activeStudent == null ? void 0 : activeStudent.id) === peer.id && !activeCommunity) {
    elements.chatName.textContent = studentName(activeStudent);
    appendRoleBadge(elements.chatName, activeStudent);
  }
}
saveContactNameButton.addEventListener("click", async () => {
  const peer = activeStudent;
  if (!peer) return;
  const name = contactNameInput.value.trim();
  if (!name) return;
  contactNameDialog.close();
  const { error } = await supabase.from("contact_names").upsert({
    author_id: currentUser.id,
    peer_id: peer.id,
    name,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }, { onConflict: "author_id,peer_id" });
  if (error) {
    showNotice(isMissingMigrationObject(error) ? translate("Saved contact names need one database update. Use Finish setup to do it in two taps.") : "Could not save the name: ".concat(error.message), true);
    if (isMissingMigrationObject(error)) {
      showSetupCard({
        target: "#conversation-list",
        position: "before",
        reason: translate("Saved contact names need one database update.")
      });
    }
    return;
  }
  contactNames.set(peer.id, name);
  refreshNameViews(peer);
  showNotice("Saved “".concat(name, "”. Only you see this name."));
});
clearContactNameButton.addEventListener("click", async () => {
  const peer = activeStudent;
  if (!peer) return;
  contactNameDialog.close();
  const { error } = await supabase.from("contact_names").delete().eq("author_id", currentUser.id).eq("peer_id", peer.id);
  if (error && !isMissingMigrationObject(error)) {
    showNotice("Could not remove the name: ".concat(error.message), true);
    return;
  }
  contactNames.delete(peer.id);
  refreshNameViews(peer);
});
cancelContactNameButton.addEventListener("click", () => contactNameDialog.close());
deleteMessageMeButton.addEventListener("click", () => {
  const message = actionMessage;
  messageActionDialog.close();
  if (!message || (message.deleted_by || []).includes(currentUser.id)) return;
  void applyMessageAction(message, {
    deleted_by: [...message.deleted_by || [], currentUser.id]
  });
});
deleteMessageAllButton.addEventListener("click", () => {
  const message = actionMessage;
  messageActionDialog.close();
  if (!message || message.deleted_for_everyone) return;
  void (async () => {
    const confirmed = await askChatConfirm({
      title: "Delete this message for everyone?",
      body: "It disappears from both phones.",
      confirmLabel: "Delete for everyone",
      danger: true
    });
    if (!confirmed) return;
    await applyMessageAction(message, {
      deleted_for_everyone: true,
      content: null,
      media_url: null
    });
  })();
});
closeMessageActionButton == null ? void 0 : closeMessageActionButton.addEventListener("click", () => messageActionDialog.close());
const QUICK_REACTIONS = ["👍", "❤️", "😂", "😮", "🙏", "🥰"];
const MORE_REACTIONS = ["👎", "🔥", "🎉", "😍", "😢", "😡", "🤔", "🤗", "👏", "💪", "✅", "❌", "💯", "🙌"];
const menuLayer = document.getElementById("messageMenuLayer");
const quickRow = document.getElementById("quickReactions");
const quickExtra = document.getElementById("quickExtra");
const menuList = document.getElementById("messageContextMenu");
const chatCompose = document.querySelector(".chat-compose");
const replyStrip = document.getElementById("reply-strip");
const replyStripName = document.getElementById("reply-strip-name");
const replyStripText = document.getElementById("reply-strip-text");
const editBar = document.getElementById("edit-bar");
const editBarInput = document.getElementById("edit-bar-input");
const forwardDialog = document.getElementById("forward-dialog");
const forwardSearch = document.getElementById("forward-search");
const forwardBody = document.getElementById("forward-body");
const forwardChips = document.getElementById("forward-chips");
const forwardResult = document.getElementById("forward-result");
const forwardSendButton = document.getElementById("forward-send");
const infoDialog = document.getElementById("message-info-dialog");
const infoList = document.getElementById("message-info-list");
const contextButtons = {
  reply: document.getElementById("ctx-reply"),
  forward: document.getElementById("ctx-forward"),
  copy: document.getElementById("ctx-copy"),
  edit: document.getElementById("ctx-edit"),
  note: document.getElementById("ctx-note"),
  info: document.getElementById("ctx-info"),
  star: document.getElementById("ctx-star"),
  save: document.getElementById("ctx-save"),
  delete: document.getElementById("ctx-delete"),
  more: document.getElementById("ctx-more")
};
let forwardSource = null;
const messageMarks = createMessageMarks({
  getSupabase: () => supabase,
  getUserId: () => currentUser == null ? void 0 : currentUser.id,
  onWarning: (error) => console.warn("Message marks stayed on this device:", (error == null ? void 0 : error.message) || error)
});
messageMarks.onUpdated(() => {
  if (activeStudent || activeCommunity) renderMessages(displayedMessages);
});
function senderLabel(message) {
  if (message.sender_id === (currentUser == null ? void 0 : currentUser.id)) return translate("You");
  const student = allStudents.find((item) => item.id === message.sender_id);
  if (student) return studentName(student);
  return message.sender_name || memberDisplayName(message) || translate("Student");
}
function messageSnippet(message) {
  if (isViewOnceMessage(message)) {
    const mediaRef = String(message.view_once_mime_type || message.media_url || "").replace(/^(?:view-once-media|private-media):/, "");
    return mediaRef.startsWith("video/") || isVideoUrl(mediaRef) ? translate("Video") : translate("Photo");
  }
  if (message.content) return message.content;
  if (isVoiceUrl(message.media_url)) return translate("Voice message");
  if (message.media_url) return translate("Attachment");
  return translate("Message");
}
function messageNotificationPreview(content, file, mediaUrl) {
  if (!String(content || "").startsWith(VIEW_ONCE_MARK)) {
    return content || translate("New message");
  }
  const mediaRef = String((file == null ? void 0 : file.type) || mediaUrl || "").replace(/^(?:view-once-media|private-media):/, "");
  return mediaRef.startsWith("video/") || isVideoUrl(mediaRef) ? translate("Video") : translate("Photo");
}
function replyPreviewFrom(reply) {
  if (!reply) return null;
  return {
    message_id: reply.id || null,
    author: reply.name || "",
    text: String(reply.text || "").slice(0, 300),
    forwarded: Boolean(reply.forwarded)
  };
}
function buildReplyQuote(preview, sent) {
  const quote = document.createElement("div");
  quote.className = "reply-quote";
  const name = document.createElement("strong");
  if (preview.story_id) {
    name.textContent = translate(sent ? "Status" : "Your status");
  } else {
    name.textContent = preview.forwarded ? translate("Forwarded") : preview.author || translate("Message");
  }
  const text = document.createElement("em");
  text.textContent = preview.text || "";
  quote.append(name, text);
  if (!preview.text) text.remove();
  if (preview.story_id) decorateStatusQuote(quote, preview);
  return quote;
}
function decorateStatusQuote(quote, preview) {
  quote.classList.add("reply-quote--status");
  quote.title = translate("Open status");
  const hint = document.createElement("span");
  hint.className = "reply-quote-link";
  hint.textContent = translate("Open status");
  quote.appendChild(hint);
  quote.addEventListener("click", () => {
    const hash = "#story-".concat(preview.story_id);
    if (document.getElementById("storyViewer")) {
      window.location.hash = hash;
      return;
    }
    window.location.href = "/".concat(hash);
  });
}
function setPendingReply(message) {
  pendingReply = {
    id: message.id,
    name: senderLabel(message),
    text: messageSnippet(message)
  };
  replyStripName.textContent = pendingReply.name;
  replyStripText.textContent = pendingReply.text;
  replyStrip.hidden = false;
}
function clearPendingReply() {
  pendingReply = null;
  replyStrip.hidden = true;
  replyStripName.textContent = "";
  replyStripText.textContent = "";
}
function clampLeft(preferred, width) {
  const margin = 10;
  const max = window.innerWidth - width - margin;
  return Math.max(margin, Math.min(preferred, max));
}
function closeMessageMenu() {
  menuLayer.hidden = true;
  quickExtra.hidden = true;
  contextMessage = null;
}
function buildQuickReactionBar(message) {
  const mine = messageMarks.myReaction(message.id);
  const buttons = QUICK_REACTIONS.map((emoji) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = emoji;
    button.classList.toggle("picked", mine === emoji);
    button.setAttribute("aria-label", "".concat(translate("React with"), " ").concat(emoji));
    button.addEventListener("click", () => {
      void messageMarks.toggleReaction(message.id, emoji);
      closeMessageMenu();
    });
    return button;
  });
  const more = document.createElement("button");
  more.type = "button";
  more.className = "quick-more";
  more.textContent = "+";
  more.setAttribute("aria-label", translate("More reactions"));
  more.addEventListener("click", (event) => {
    event.stopPropagation();
    quickExtra.hidden = !quickExtra.hidden;
    if (quickExtra.hidden) return;
    const layerBox = menuLayer.getBoundingClientRect();
    const rowBox = quickRow.getBoundingClientRect();
    quickExtra.style.left = "".concat(clampLeft(rowBox.left - layerBox.left, quickExtra.offsetWidth || 280), "px");
    quickExtra.style.top = "".concat(rowBox.bottom - layerBox.top + 6, "px");
  });
  quickExtra.replaceChildren(...MORE_REACTIONS.map((emoji) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = emoji;
    button.addEventListener("click", () => {
      void messageMarks.toggleReaction(message.id, emoji);
      closeMessageMenu();
    });
    return button;
  }));
  quickRow.replaceChildren(...buttons, more);
}
function openMessageMenu(message, bubble) {
  if (!currentUser || message.pending || message.deleted_for_everyone) return;
  contextMessage = message;
  const sent = message.sender_id === currentUser.id;
  buildQuickReactionBar(message);
  const text = (message.content || "").trim();
  const isViewOnce = isViewOnceMessage(message);
  const ageMs = Date.now() - new Date(message.created_at).getTime();
  contextButtons.copy.hidden = !text;
  contextButtons.note.hidden = !text || isViewOnce;
  contextButtons.forward.hidden = isViewOnce;
  const downloadableMedia = !!message.media_url && !isViewOnce && !isVoiceUrl(message.media_url) && (isImageUrl(message.media_url) || isVideoUrl(message.media_url));
  contextButtons.save.hidden = !downloadableMedia;
  contextButtons.edit.hidden = !(sent && text && !message.media_url && ageMs < MESSAGE_EDIT_WINDOW_MS);
  const starLabel = contextButtons.star.querySelector("span:last-child");
  starLabel.textContent = translate(messageMarks.isStarred(message.id) ? "Remove from starred" : "Star");
  menuLayer.hidden = false;
  quickExtra.hidden = true;
  const layerBox = menuLayer.getBoundingClientRect();
  const bubbleBox = bubble.getBoundingClientRect();
  const quickWidth = quickRow.offsetWidth || 300;
  const quickHeight = quickRow.offsetHeight || 50;
  let quickTop = bubbleBox.top - layerBox.top - quickHeight - 10;
  if (quickTop < 4) quickTop = bubbleBox.bottom - layerBox.top + 10;
  quickRow.style.top = "".concat(quickTop, "px");
  quickRow.style.left = "".concat(clampLeft(
    (sent ? bubbleBox.right - quickWidth : bubbleBox.left) - layerBox.left,
    quickWidth
  ), "px");
  const menuWidth = menuList.offsetWidth || 236;
  const menuHeight = menuList.offsetHeight || 300;
  let menuTop = quickTop + quickHeight + 8;
  if (menuTop + menuHeight > layerBox.height - 8) {
    menuTop = Math.max(8, layerBox.height - menuHeight - 8);
  }
  menuList.style.top = "".concat(menuTop, "px");
  menuList.style.left = "".concat(clampLeft(
    (sent ? bubbleBox.right - menuWidth : bubbleBox.left) - layerBox.left,
    menuWidth
  ), "px");
}
function messageFromTarget(target) {
  var _a2;
  const row = (_a2 = target.closest) == null ? void 0 : _a2.call(target, ".message[data-message-id]");
  if (!row) return null;
  const message = displayedMessages.find((item) => item.id === row.dataset.messageId);
  if (!message || message.pending || message.deleted_for_everyone) return null;
  return { message, bubble: row.querySelector(".bubble") || row };
}
let pressTimer = null;
let activeMessageSwipe = null;
function cancelMessagePress() {
  if (pressTimer) window.clearTimeout(pressTimer);
  pressTimer = null;
}
elements.chatMessages.addEventListener("pointerdown", (event) => {
  var _a2, _b;
  if (event.pointerType === "mouse" && event.button !== 0) return;
  if (!((_b = (_a2 = event.target).closest) == null ? void 0 : _b.call(_a2, ".bubble"))) return;
  const found = messageFromTarget(event.target);
  if (!found) return;
  cancelMessagePress();
  activeMessageSwipe = {
    ...found,
    row: found.bubble.closest(".message"),
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    direction: found.message.sender_id === (currentUser == null ? void 0 : currentUser.id) ? -1 : 1,
    offset: 0
  };
  pressTimer = window.setTimeout(() => {
    var _a3;
    pressTimer = null;
    activeMessageSwipe = null;
    (_a3 = navigator.vibrate) == null ? void 0 : _a3.call(navigator, 12);
    openMessageMenu(found.message, found.bubble);
  }, 360);
});
elements.chatMessages.addEventListener("pointermove", (event) => {
  var _a2, _b;
  const swipe = activeMessageSwipe;
  if (!swipe || swipe.pointerId !== event.pointerId) return;
  const deltaX = event.clientX - swipe.startX;
  const deltaY = event.clientY - swipe.startY;
  const directedX = deltaX * swipe.direction;
  if (Math.abs(deltaX) > 12 || Math.abs(deltaY) > 12) {
    cancelMessagePress();
  }
  if (Math.abs(deltaY) > 20 && Math.abs(deltaY) > Math.abs(deltaX) * 1.2) {
    (_a2 = swipe.row) == null ? void 0 : _a2.classList.remove("swiping-reply");
    if (swipe.row) {
      swipe.row.style.removeProperty("--message-swipe-x");
      swipe.row.style.removeProperty("--message-swipe-progress");
    }
    activeMessageSwipe = null;
    return;
  }
  if (directedX < 4) return;
  swipe.offset = Math.min(directedX, 76);
  (_b = swipe.row) == null ? void 0 : _b.classList.add("swiping-reply");
  if (swipe.row) {
    swipe.row.style.setProperty("--message-swipe-x", "".concat(swipe.offset * swipe.direction, "px"));
    swipe.row.style.setProperty("--message-swipe-progress", String(Math.min(1, swipe.offset / 58)));
  }
  if (swipe.offset > 10) event.preventDefault();
});
function finishMessageSwipe(event, cancelled = false) {
  var _a2, _b;
  const swipe = activeMessageSwipe;
  if (swipe && swipe.pointerId === event.pointerId) {
    const reply = !cancelled && swipe.offset >= 58;
    (_a2 = swipe.row) == null ? void 0 : _a2.classList.remove("swiping-reply");
    if (swipe.row) {
      swipe.row.style.removeProperty("--message-swipe-x");
      swipe.row.style.removeProperty("--message-swipe-progress");
    }
    activeMessageSwipe = null;
    if (reply) {
      cancelMessagePress();
      setPendingReply(swipe.message);
      (_b = navigator.vibrate) == null ? void 0 : _b.call(navigator, 10);
      elements.messageInput.focus();
    }
  }
  cancelMessagePress();
}
elements.chatMessages.addEventListener("pointerup", (event) => finishMessageSwipe(event));
elements.chatMessages.addEventListener("pointercancel", (event) => finishMessageSwipe(event, true));
elements.chatMessages.addEventListener("pointerleave", (event) => finishMessageSwipe(event, true));
elements.chatMessages.addEventListener("contextmenu", (event) => {
  const found = messageFromTarget(event.target);
  if (!found) return;
  event.preventDefault();
  cancelMessagePress();
  openMessageMenu(found.message, found.bubble);
});
menuLayer.addEventListener("click", (event) => {
  if (event.target === menuLayer) closeMessageMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menuLayer.hidden) closeMessageMenu();
});
const chatOrganize = createChatOrganize({
  getSupabase: () => supabase,
  getUserId: () => currentUser == null ? void 0 : currentUser.id,
  onWarning: (error) => console.warn("Chat settings stayed on this device:", (error == null ? void 0 : error.message) || error)
});
const chatLock = createChatLock({ getUserId: () => currentUser == null ? void 0 : currentUser.id });
const chatMenuLayer = document.getElementById("chatMenuLayer");
const chatMenuList = document.getElementById("chatContextMenu");
const chatListPanel = document.getElementById("chatListPanel");
const chatListNames = document.getElementById("chatListNames");
const chatListForm = document.getElementById("chatListForm");
const chatListInput = document.getElementById("chatListInput");
const chatConfirmDialog = document.getElementById("chat-confirm-dialog");
const chatConfirmTitle = document.getElementById("chat-confirm-title");
const chatConfirmBody = document.getElementById("chat-confirm-body");
const chatConfirmOk = document.getElementById("chat-confirm-ok");
const chatConfirmCancel = document.getElementById("chat-confirm-cancel");
const archivedCountBadge = document.getElementById("archived-count");
const chatMenuButtons = {
  read: document.getElementById("chat-ctx-read"),
  archive: document.getElementById("chat-ctx-archive"),
  mute: document.getElementById("chat-ctx-mute"),
  lock: document.getElementById("chat-ctx-lock"),
  favorite: document.getElementById("chat-ctx-favorite"),
  list: document.getElementById("chat-ctx-list"),
  block: document.getElementById("chat-ctx-block"),
  clear: document.getElementById("chat-ctx-clear"),
  delete: document.getElementById("chat-ctx-delete")
};
let contextPeer = null;
let chatMenuOpenedAt = 0;
let chatSwipeHandledAt = 0;
chatOrganize.onUpdated(() => renderStudents());
function chatPeerOf(student) {
  return { kind: "student", id: student.id, name: studentName(student), student };
}
function chatPeerOfGroup(group) {
  return { kind: "group", id: group.id, name: group.name, group };
}
function chatRowIsHidden(peerId2, lastActivityAt) {
  const hiddenAt = chatOrganize.flagsFor(peerId2).hiddenAt;
  if (!hiddenAt) return false;
  const latest = Date.parse(lastActivityAt || "");
  const until = Date.parse(hiddenAt);
  return !Number.isFinite(latest) || latest <= until;
}
function chatPeerUnread(peer) {
  var _a2, _b;
  if (peer.kind === "group") return Number(((_a2 = groupById(peer.id)) == null ? void 0 : _a2.unread_count) || 0);
  return ((_b = latestByStudent.get(peer.id)) == null ? void 0 : _b.unread) || 0;
}
function setChatMenuLabel(button, text) {
  button.querySelector("span:last-child").textContent = translate(text);
}
function closeChatMenu() {
  chatMenuLayer.hidden = true;
  chatListPanel.hidden = true;
  contextPeer = null;
}
function openChatMenu(peer, anchor) {
  if (!currentUser) return;
  contextPeer = peer;
  chatMenuOpenedAt = Date.now();
  const flags = chatOrganize.flagsFor(peer.id);
  const unread = chatPeerUnread(peer);
  setChatMenuLabel(chatMenuButtons.read, unread ? "Mark as read" : "Mark as unread");
  chatMenuButtons.read.hidden = peer.kind === "group" && !unread;
  setChatMenuLabel(chatMenuButtons.archive, flags.archived ? "Unarchive" : "Archive");
  setChatMenuLabel(chatMenuButtons.mute, flags.muted ? "Unmute notifications" : "Mute notifications");
  setChatMenuLabel(chatMenuButtons.lock, flags.locked ? "Unlock chat" : "Lock chat");
  chatMenuButtons.favorite.hidden = peer.kind !== "student";
  setChatMenuLabel(
    chatMenuButtons.favorite,
    favoriteStudentIds.has(peer.id) ? "Remove from favorites" : "Add to favorites"
  );
  chatMenuButtons.list.querySelector("span:last-child").textContent = flags.list ? "".concat(translate("List"), ": ").concat(flags.list) : translate("Add to list");
  chatMenuButtons.block.hidden = peer.kind !== "student";
  setChatMenuLabel(
    chatMenuButtons.block,
    blockedStudentIds.has(peer.id) ? "Unblock" : "".concat(translate("Block"), " ").concat(peer.name)
  );
  chatMenuList.hidden = false;
  chatListPanel.hidden = true;
  chatMenuLayer.hidden = false;
  const layerBox = chatMenuLayer.getBoundingClientRect();
  const anchorBox = anchor.getBoundingClientRect();
  const menuWidth = chatMenuList.offsetWidth || 236;
  const menuHeight = chatMenuList.offsetHeight || 380;
  let top = anchorBox.top - layerBox.top + 6;
  if (top + menuHeight > layerBox.height - 8) top = Math.max(8, layerBox.height - menuHeight - 8);
  const left = clampLeft(anchorBox.left - layerBox.left, menuWidth);
  chatMenuList.style.top = "".concat(top, "px");
  chatMenuList.style.left = "".concat(left, "px");
  chatListPanel.style.top = "".concat(top, "px");
  chatListPanel.style.left = "".concat(left, "px");
}
function showChatListPanel(peer) {
  const current = chatOrganize.flagsFor(peer.id).list;
  const names = [...new Set([...chatOrganize.listNames(), current].filter(Boolean))];
  chatListNames.replaceChildren();
  if (!names.length) {
    const empty = document.createElement("p");
    empty.className = "chat-list-empty";
    empty.textContent = translate("No lists yet. Create one below.");
    chatListNames.appendChild(empty);
  }
  for (const name of names) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "menuitem");
    button.textContent = "".concat(current === name ? "✓ " : "＋ ").concat(name);
    button.addEventListener("click", () => {
      void chatOrganize.setFlag(peer.id, "list", current === name ? "" : name);
      closeChatMenu();
    });
    chatListNames.appendChild(button);
  }
  chatListPanel.hidden = false;
  chatListInput.value = "";
}
function askChatConfirm({ title, body, confirmLabel, danger = false }) {
  chatConfirmTitle.textContent = translate(title);
  chatConfirmBody.textContent = translate(body);
  chatConfirmOk.textContent = translate(confirmLabel);
  chatConfirmOk.classList.toggle("message-action-danger", danger);
  chatConfirmOk.onclick = () => {
    chatConfirmDialog.dataset.answer = "yes";
    chatConfirmDialog.close();
  };
  chatConfirmCancel.onclick = () => chatConfirmDialog.close();
  chatConfirmDialog.dataset.answer = "no";
  chatConfirmDialog.showModal();
  return new Promise((resolve) => {
    chatConfirmDialog.addEventListener(
      "close",
      () => resolve(chatConfirmDialog.dataset.answer === "yes"),
      { once: true }
    );
  });
}
async function markPeerRead(peer) {
  try {
    if (peer.kind === "group") {
      await markGroupRead(supabase, peer.id);
      const group = groupById(peer.id);
      if (group) group.unread_count = 0;
    } else {
      const { error } = await supabase.from("messages").update({ is_read: true }).eq("receiver_id", currentUser.id).eq("sender_id", peer.id).eq("is_read", false);
      if (error) throw error;
      const current = latestByStudent.get(peer.id);
      if (current) latestByStudent.set(peer.id, { ...current, unread: 0 });
    }
    renderStudents();
  } catch (error) {
    console.error("Could not mark the chat as read:", error);
    showNotice("Could not mark as read: ".concat(error.message), true);
  }
}
async function markPeerUnread(peer) {
  try {
    const { error } = await supabase.from("messages").update({ is_read: false }).eq("receiver_id", currentUser.id).eq("sender_id", peer.id).eq("is_read", true);
    if (error) throw error;
    const current = latestByStudent.get(peer.id);
    if (current) {
      latestByStudent.set(peer.id, {
        latest: current.latest,
        unread: Math.max(1, current.unread || 0)
      });
    }
    renderStudents();
  } catch (error) {
    console.error("Could not mark the chat as unread:", error);
    showNotice("Could not mark as unread: ".concat(error.message), true);
  }
}
async function togglePeerArchive(peer) {
  const archived = !chatOrganize.flagsFor(peer.id).archived;
  await chatOrganize.setFlag(peer.id, "archived", archived);
  if (archived && chatMenuIsOpen(peer)) {
    elements.messaging.classList.remove("chat-open");
  }
  showNotice(translate(archived ? "Chat archived." : "Chat unarchived."));
}
function chatMenuIsOpen(peer) {
  return (activeStudent == null ? void 0 : activeStudent.id) === peer.id || (activeCommunity == null ? void 0 : activeCommunity.id) === peer.id;
}
async function togglePeerMute(peer) {
  const muted = !chatOrganize.flagsFor(peer.id).muted;
  await chatOrganize.setFlag(peer.id, "muted", muted);
  if (muted) void dismissMessageAlert(peer.id);
  showNotice(translate(muted ? "Notifications are off for this chat." : "Notifications are back on for this chat."));
}
async function togglePeerLock(peer) {
  const locked = !chatOrganize.flagsFor(peer.id).locked;
  try {
    if (locked) await chatLock.ensureSetup(peer.name);
    else await chatLock.require(peer.id, peer.name);
  } catch (error) {
    showNotice((error == null ? void 0 : error.message) || translate("Verification did not complete."), true);
    return;
  }
  await chatOrganize.setFlag(peer.id, "locked", locked);
  if (!locked) chatLock.release(peer.id);
  showNotice(translate(locked ? "Chat locked." : "Chat unlocked."));
}
async function clearPeerChat(peer) {
  const confirmed = await askChatConfirm({
    title: "Clear this chat?",
    body: "The messages disappear from your phone. The other person keeps theirs.",
    confirmLabel: "Clear chat"
  });
  if (!confirmed) return;
  await chatOrganize.clearChat(peer.id);
  if (chatMenuIsOpen(peer)) {
    displayedMessages = [];
    renderMessages([], true);
    if (peer.kind === "student") cacheConversationMessages(currentUser.id, peer.id, []);
  }
  renderStudents();
  showNotice(translate("Chat cleared."));
}
async function deletePeerChat(peer) {
  const confirmed = await askChatConfirm({
    title: "Delete this chat?",
    body: "It leaves your chat list and its messages are cleared. A new message from them brings it back.",
    confirmLabel: "Delete chat",
    danger: true
  });
  if (!confirmed) return;
  await chatOrganize.deleteChat(peer.id);
  if (chatMenuIsOpen(peer)) {
    displayedMessages = [];
    renderMessages([], true);
    elements.messaging.classList.remove("chat-open");
  }
  if (peer.kind === "student") {
    cacheConversationMessages(currentUser.id, peer.id, []);
    latestByStudent.delete(peer.id);
  }
  void dismissMessageAlert(peer.id);
  renderStudents();
  showNotice(translate("Chat deleted."));
}
chatMenuButtons.read.addEventListener("click", () => {
  const peer = contextPeer;
  closeChatMenu();
  if (!peer) return;
  void (chatPeerUnread(peer) ? markPeerRead(peer) : markPeerUnread(peer));
});
chatMenuButtons.archive.addEventListener("click", () => {
  const peer = contextPeer;
  closeChatMenu();
  if (peer) void togglePeerArchive(peer);
});
chatMenuButtons.mute.addEventListener("click", () => {
  const peer = contextPeer;
  closeChatMenu();
  if (peer) void togglePeerMute(peer);
});
chatMenuButtons.lock.addEventListener("click", () => {
  const peer = contextPeer;
  closeChatMenu();
  if (peer) void togglePeerLock(peer);
});
chatMenuButtons.favorite.addEventListener("click", () => {
  const peer = contextPeer;
  closeChatMenu();
  if ((peer == null ? void 0 : peer.kind) === "student") toggleFavorite(peer.id);
});
chatMenuButtons.list.addEventListener("click", (event) => {
  event.stopPropagation();
  if (contextPeer) showChatListPanel(contextPeer);
});
chatMenuButtons.block.addEventListener("click", () => {
  const peer = contextPeer;
  closeChatMenu();
  if ((peer == null ? void 0 : peer.kind) === "student") void toggleBlock(peer.student);
});
chatMenuButtons.clear.addEventListener("click", () => {
  const peer = contextPeer;
  closeChatMenu();
  if (peer) void clearPeerChat(peer);
});
chatMenuButtons.delete.addEventListener("click", () => {
  const peer = contextPeer;
  closeChatMenu();
  if (peer) void deletePeerChat(peer);
});
chatListForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = chatListInput.value.trim().slice(0, 40);
  const peer = contextPeer;
  if (!name || !peer) {
    closeChatMenu();
    return;
  }
  void chatOrganize.setFlag(peer.id, "list", name);
  closeChatMenu();
  showNotice("".concat(translate("Chat added to list"), ": ").concat(name));
});
chatListPanel.querySelector("[data-cancel]").addEventListener("click", closeChatMenu);
chatMenuLayer.addEventListener("click", (event) => {
  if (event.target === chatMenuLayer) closeChatMenu();
});
chatListPanel.addEventListener("click", (event) => event.stopPropagation());
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !chatMenuLayer.hidden) closeChatMenu();
});
const CHAT_SWIPE_ACTION_WIDTH = 160;
function createChatSwipeWrap(anchor, peer) {
  const wrap = document.createElement("div");
  wrap.className = "chat-swipe-wrap".concat(peer.kind === "group" ? " group" : "");
  const leading = document.createElement("div");
  leading.className = "chat-swipe-actions leading";
  leading.setAttribute("role", "group");
  leading.setAttribute("aria-label", translate("Chat actions"));
  const trailing = document.createElement("div");
  trailing.className = "chat-swipe-actions trailing";
  trailing.setAttribute("role", "group");
  trailing.setAttribute("aria-label", translate("Chat actions"));
  const addAction = (tray, action, icon, label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chat-swipe-action ".concat(action);
    button.innerHTML = '<span aria-hidden="true">'.concat(icon, "</span><small></small>");
    button.querySelector("small").textContent = translate(label);
    button.setAttribute("aria-label", translate(label));
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      wrap.style.setProperty("--chat-swipe-x", "0px");
      delete wrap.dataset.swipeOffset;
      delete wrap.dataset.swipeSide;
      if (action === "read") {
        void (chatPeerUnread(peer) ? markPeerRead(peer) : markPeerUnread(peer));
      } else if (action === "pin") {
        const pinned = !chatOrganize.isPinned(peer.id);
        void chatOrganize.setFlag(peer.id, "pinned", pinned);
        showNotice(translate(pinned ? "Chat pinned." : "Chat unpinned."));
      } else if (action === "archive") {
        void togglePeerArchive(peer);
      } else if (action === "more") {
        openChatMenu(peer, anchor);
      }
    });
    tray.appendChild(button);
  };
  addAction(leading, "read", "●", chatPeerUnread(peer) ? "Mark as read" : "Mark as unread");
  addAction(leading, "pin", "📌", chatOrganize.isPinned(peer.id) ? "Unpin chat" : "Pin chat");
  addAction(trailing, "more", "•••", "More");
  addAction(trailing, "archive", "▣", chatOrganize.flagsFor(peer.id).archived ? "Unarchive" : "Archive");
  wrap.append(leading, trailing, anchor);
  return wrap;
}
function attachChatRowMenu(item, peer) {
  const wrap = item.querySelector(".chat-swipe-wrap");
  const anchor = (wrap == null ? void 0 : wrap.querySelector(".conversation")) || item;
  let timer = null;
  let gesture = null;
  const cancelLongPress = () => {
    if (timer) window.clearTimeout(timer);
    timer = null;
  };
  const setOffset = (offset, dragging = false) => {
    wrap == null ? void 0 : wrap.classList.toggle("dragging", dragging);
    wrap == null ? void 0 : wrap.style.setProperty("--chat-swipe-x", "".concat(offset, "px"));
    if (wrap) {
      if (offset) {
        wrap.dataset.swipeOffset = String(offset);
        wrap.dataset.swipeSide = offset > 0 ? "leading" : "trailing";
      } else {
        delete wrap.dataset.swipeOffset;
        delete wrap.dataset.swipeSide;
      }
    }
  };
  anchor.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest(".chat-swipe-actions")) return;
    cancelLongPress();
    gesture = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      offset: Number((wrap == null ? void 0 : wrap.dataset.swipeOffset) || 0),
      dragging: false
    };
    timer = window.setTimeout(() => {
      var _a2;
      timer = null;
      if (gesture == null ? void 0 : gesture.dragging) return;
      (_a2 = navigator.vibrate) == null ? void 0 : _a2.call(navigator, 12);
      openChatMenu(peer, anchor);
    }, 360);
  });
  anchor.addEventListener("pointermove", (event) => {
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.dragging && Math.abs(dx) > 9 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      gesture.dragging = true;
      cancelLongPress();
      try {
        anchor.setPointerCapture(event.pointerId);
      } catch (e) {
      }
    } else if (!gesture.dragging && (Math.abs(dx) > 12 || Math.abs(dy) > 12)) {
      cancelLongPress();
    }
    if (!gesture.dragging) return;
    event.preventDefault();
    const offset = Math.max(-CHAT_SWIPE_ACTION_WIDTH, Math.min(CHAT_SWIPE_ACTION_WIDTH, gesture.offset + dx));
    setOffset(offset, true);
  });
  const finishGesture = (event) => {
    cancelLongPress();
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    if (gesture.dragging) {
      const current = Number.parseFloat((wrap == null ? void 0 : wrap.style.getPropertyValue("--chat-swipe-x")) || "0");
      const opened = Math.abs(current) >= CHAT_SWIPE_ACTION_WIDTH * 0.42 ? Math.sign(current) * CHAT_SWIPE_ACTION_WIDTH : 0;
      setOffset(opened);
      chatSwipeHandledAt = Date.now();
    }
    gesture = null;
  };
  anchor.addEventListener("pointerup", finishGesture);
  anchor.addEventListener("pointercancel", finishGesture);
  anchor.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    cancelLongPress();
    openChatMenu(peer, anchor);
  });
}
const chatPanel = document.getElementById("chat-panel");
const coloursPanel = document.getElementById("chat-colours-panel");
const coloursScopeRow = document.getElementById("chat-colours-scope");
const coloursSwatches = document.getElementById("chat-colours-swatches");
const coloursPicker = document.getElementById("chat-colour-picker");
const coloursApply = document.getElementById("chat-colours-apply");
const coloursReset = document.getElementById("chat-colours-reset");
const coloursNotice = document.getElementById("chat-colours-notice");
let coloursScope = "chat";
function isNightMode() {
  return document.body.classList.contains("dark-mode");
}
function activeColourPeer() {
  return (activeCommunity == null ? void 0 : activeCommunity.id) || (activeStudent == null ? void 0 : activeStudent.id) || "";
}
function effectiveThemeValue() {
  const peerId2 = activeColourPeer();
  return (peerId2 ? chatOrganize.themeFor(peerId2) : "") || readGlobalTheme(currentUser == null ? void 0 : currentUser.id);
}
function refreshChatTheme() {
  if (!chatPanel) return;
  applyChatTheme(chatPanel, effectiveThemeValue(), isNightMode());
  markSelectedSwatch(effectiveThemeValue());
}
function showColoursNotice(text, isError) {
  if (!coloursNotice) return;
  coloursNotice.textContent = text;
  coloursNotice.style.color = isError ? "#d13a2f" : "";
}
function markSelectedSwatch(value) {
  const id = themeIdFor(value);
  for (const button of [...coloursSwatches.children]) {
    button.setAttribute("aria-pressed", String(id && button.dataset.theme === id));
  }
}
function buildSwatch(id, label, palette) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "chat-colours-swatch";
  button.dataset.theme = id;
  button.setAttribute("aria-pressed", "false");
  const vars = palette ? buildThemeVars(palette, isNightMode()) : {
    "--page": isNightMode() ? "#0b141a" : "#efeae2",
    "--received": isNightMode() ? "#202c33" : "#ffffff",
    "--sent": isNightMode() ? "#005c4b" : "#d9fdd3",
    "--panel": isNightMode() ? "#111b21" : "#ffffff",
    "--text": isNightMode() ? "#e9edef" : "#111b21"
  };
  for (const name of ["--page", "--received", "--sent"]) {
    const band = document.createElement("i");
    band.style.background = vars[name];
    button.append(band);
  }
  const caption = document.createElement("span");
  caption.textContent = label;
  caption.style.background = vars["--panel"];
  caption.style.color = vars["--text"];
  button.append(caption);
  button.addEventListener("click", () => void chooseColour(id));
  return button;
}
function renderColourSwatches() {
  if (!coloursSwatches) return;
  coloursSwatches.replaceChildren(
    buildSwatch("", translate("Normal"), null),
    ...PRESETS.map((preset) => buildSwatch(
      "preset:".concat(preset.id),
      translate(preset.name),
      { light: preset.light, dark: preset.dark, name: preset.name }
    ))
  );
  markSelectedSwatch(effectiveThemeValue());
}
function renderColourScope() {
  if (!coloursScopeRow) return;
  coloursScopeRow.replaceChildren();
  for (const [value, label] of [["chat", "Just this chat"], ["all", "All my chats"]]) {
    const option = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "chat-colours-scope";
    radio.value = value;
    radio.checked = coloursScope === value;
    radio.addEventListener("change", () => {
      coloursScope = value;
    });
    option.append(radio, document.createTextNode(translate(label)));
    coloursScopeRow.append(option);
  }
}
async function chooseColour(id) {
  const value = themeIdFor(id);
  const peerId2 = activeColourPeer();
  if (coloursScope === "all") {
    if (!currentUser) {
      showColoursNotice(translate("Sign in first to keep this colour."), true);
      return;
    }
    writeGlobalTheme(currentUser == null ? void 0 : currentUser.id, value);
    if (peerId2 && chatOrganize.themeFor(peerId2)) await chatOrganize.setTheme(peerId2, "");
    showColoursNotice(translate("Saved for all your chats. A chat with its own colour keeps it."));
  } else {
    if (!peerId2) {
      showColoursNotice(translate("Open a chat to colour just that one."), true);
      return;
    }
    await chatOrganize.setTheme(peerId2, value);
    showColoursNotice(translate("This chat now has its own colour."));
  }
  refreshChatTheme();
}
if (coloursSwatches) {
  renderColourScope();
  renderColourSwatches();
  coloursApply.addEventListener("click", () => void chooseColour("color:".concat(coloursPicker.value)));
  coloursReset.addEventListener("click", () => void chooseColour(""));
  coloursPanel == null ? void 0 : coloursPanel.addEventListener("toggle", () => {
    if (coloursPanel.open) {
      renderColourSwatches();
      showColoursNotice(translate("Colours change how the chat looks on your phone only."));
    }
  });
  chatOrganize.onUpdated(() => {
    markSelectedSwatch(effectiveThemeValue());
  });
}
function renderArchivedCount() {
  const count = chatOrganize.archivedCount();
  archivedCountBadge.textContent = String(count);
  archivedCountBadge.hidden = count === 0;
}
function chatRowFlags(peerId2, displayName) {
  const flags = chatOrganize.flagsFor(peerId2);
  if (flags.pinned || flags.locked || flags.muted) {
    const mark = document.createElement("span");
    mark.className = "chat-flag";
    mark.textContent = "".concat(flags.pinned ? "📌" : "").concat(flags.locked ? "🔒" : "").concat(flags.muted ? "🔕" : "");
    const labels = [
      flags.pinned ? translate("Pinned chat") : "",
      flags.locked ? translate("Locked chat") : "",
      flags.muted ? translate("Muted notifications") : ""
    ].filter(Boolean);
    mark.setAttribute("aria-label", labels.join(", "));
    displayName.appendChild(mark);
  }
  if (flags.list) {
    const tag = document.createElement("span");
    tag.className = "chat-list-tag";
    tag.textContent = flags.list;
    displayName.appendChild(tag);
  }
  return flags;
}
function buildReactionRow(messageId) {
  const byUser = messageMarks.reactionsFor(messageId);
  const entries = Object.entries(byUser);
  if (!entries.length) return null;
  const counts = /* @__PURE__ */ new Map();
  for (const [userId, emoji] of entries) {
    const entry = counts.get(emoji) || { count: 0, mine: false };
    entry.count += 1;
    entry.mine = entry.mine || userId === (currentUser == null ? void 0 : currentUser.id);
    counts.set(emoji, entry);
  }
  const row = document.createElement("div");
  row.className = "message-reactions";
  for (const [emoji, entry] of counts) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = entry.mine ? "reaction-chip mine" : "reaction-chip";
    chip.textContent = emoji;
    if (entry.count > 1) {
      const count = document.createElement("small");
      count.textContent = String(entry.count);
      chip.appendChild(count);
    }
    chip.addEventListener("click", () => void messageMarks.toggleReaction(messageId, emoji));
    row.appendChild(chip);
  }
  return row;
}
async function copyMessageText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showNotice(translate("Copied."));
  } catch (error) {
    console.error("Could not copy the message:", error);
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("aria-hidden", "true");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    showNotice(copied ? translate("Copied.") : translate("Could not copy this message."), !copied);
  }
}
function openInlineEdit(message) {
  inlineEditMessage = message;
  editBarInput.value = message.content || "";
  editBar.hidden = false;
  chatCompose.classList.add("is-edit-mode");
  elements.messageInput.blur();
  editBarInput.focus();
  editBarInput.setSelectionRange(editBarInput.value.length, editBarInput.value.length);
}
function closeInlineEdit() {
  inlineEditMessage = null;
  editBar.hidden = true;
  chatCompose.classList.remove("is-edit-mode");
}
function commitInlineEdit() {
  const message = inlineEditMessage;
  if (!message) return;
  const content = editBarInput.value.trim();
  closeInlineEdit();
  if (!content || content === message.content) return;
  void applyMessageAction(message, { content, edited_at: (/* @__PURE__ */ new Date()).toISOString() });
}
document.getElementById("edit-bar-cancel").addEventListener("click", closeInlineEdit);
document.getElementById("edit-bar-confirm").addEventListener("click", commitInlineEdit);
editBarInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    commitInlineEdit();
  }
  if (event.key === "Escape") closeInlineEdit();
});
contextButtons.reply.addEventListener("click", () => {
  const message = contextMessage;
  closeMessageMenu();
  if (!message) return;
  if (!replyColumnsAvailable) {
    showNotice(translate(
      "Replies need one database update. Use Finish setup to do it in two taps."
    ), true);
    showSetupCard({
      target: "#conversation-list",
      position: "before",
      reason: translate("Replies and reactions need one database update.")
    });
  }
  setPendingReply(message);
  elements.messageInput.focus();
});
contextButtons.forward.addEventListener("click", () => {
  const message = contextMessage;
  closeMessageMenu();
  if (message) openForwardMenu(message);
});
contextButtons.copy.addEventListener("click", () => {
  const message = contextMessage;
  closeMessageMenu();
  if (message) void copyMessageText(message.content || "");
});
contextButtons.save.addEventListener("click", () => {
  const message = contextMessage;
  closeMessageMenu();
  if (!(message == null ? void 0 : message.media_url) || isViewOnceMessage(message)) return;
  void (async () => {
    var _a2;
    try {
      const url = message.media_url.startsWith("private-media:") ? await signedChatMediaUrl(message.media_url) : message.media_url;
      const video = isVideoUrl(url);
      const extension = ((_a2 = url.split(/[?#]/)[0].match(/\.([a-z0-9]+)$/i)) == null ? void 0 : _a2[1]) || (video ? "mp4" : "jpg");
      const result = await saveMediaToGallery(url, {
        filename: "campus-connect-".concat(Date.now(), ".").concat(extension),
        mimeType: video ? "video/".concat(extension === "mov" ? "quicktime" : extension) : "image/".concat(extension === "jpg" ? "jpeg" : extension)
      });
      showNotice(translate(result.ok ? "Saved to gallery." : "Could not save this media."), !result.ok);
    } catch (error) {
      console.warn("Could not save chat media:", error);
      showNotice(translate("Could not save this media."), true);
    }
  })();
});
contextButtons.edit.addEventListener("click", () => {
  const message = contextMessage;
  closeMessageMenu();
  if (message) openInlineEdit(message);
});
contextButtons.note.addEventListener("click", () => {
  const message = contextMessage;
  closeMessageMenu();
  if (!(message == null ? void 0 : message.content)) return;
  try {
    localStorage.setItem("campus-connect-note-draft", message.content);
  } catch (e) {
    showNotice(translate("This phone is blocking saved notes."), true);
    return;
  }
  window.location.assign("/#stories");
});
contextButtons.info.addEventListener("click", () => {
  const message = contextMessage;
  closeMessageMenu();
  if (message) openMessageInfo(message);
});
contextButtons.star.addEventListener("click", () => {
  const message = contextMessage;
  closeMessageMenu();
  if (message) void messageMarks.toggleStar(message.id);
});
contextButtons.delete.addEventListener("click", () => {
  const message = contextMessage;
  closeMessageMenu();
  if (!message) return;
  actionMessage = message;
  editMessageButton.hidden = true;
  messageActionHint.textContent = "";
  messageActionDialog.showModal();
});
contextButtons.more.addEventListener("click", () => {
  const message = contextMessage;
  closeMessageMenu();
  if (message) openMessageActions(message, message.sender_id === (currentUser == null ? void 0 : currentUser.id));
});
function messageKindLabel(message) {
  if (isViewOnceMessage(message)) return messageSnippet(message);
  if (isVoiceUrl(message.media_url)) return translate("Voice message");
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(message.media_url || "")) return translate("Video");
  if (/\.(avif|bmp|gif|jpe?g|png|svg|webp)(\?.*)?$/i.test(message.media_url || "")) return translate("Photo");
  if (message.media_url) return translate("Document");
  return translate("Text message");
}
function openMessageInfo(message) {
  var _a2;
  const sent = message.sender_id === currentUser.id;
  const read = sent ? message.is_read ? translate("Read") : translate("Sent") : translate("Received");
  const rows = [
    [translate(sent ? "From" : "To"), senderLabel(message)],
    [translate("Type"), messageKindLabel(message)],
    [translate("Sent"), new Date(message.created_at).toLocaleString()],
    [translate("Status"), isViewOnceMessage(message) && sent ? viewOnceOpenedFor(message) ? translate("Opened") : translate("Sent") : message.failed ? translate("Not delivered") : message.pending ? translate("Sending…") : read]
  ];
  if (message.edited_at) {
    rows.push([translate("Edited"), new Date(message.edited_at).toLocaleString()]);
  }
  if ((_a2 = message.reply_preview) == null ? void 0 : _a2.message_id) {
    rows.push([translate("Replying to"), message.reply_preview.author || translate("Message")]);
  }
  rows.push([translate("Starred"), messageMarks.isStarred(message.id) ? translate("Yes") : translate("No")]);
  const reactions = Object.values(messageMarks.reactionsFor(message.id));
  if (reactions.length) rows.push([translate("Reactions"), reactions.join(" ")]);
  infoList.replaceChildren();
  for (const [label, value] of rows) {
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    infoList.append(dt, dd);
  }
  infoDialog.showModal();
}
function renderForwardChips() {
  const chips = [...forwardTargets].map((id) => {
    const student = allStudents.find((item) => item.id === id);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "forward-chip";
    chip.textContent = "✕ ".concat(student ? studentName(student) : translate("Student"));
    chip.addEventListener("click", () => {
      forwardTargets.delete(id);
      renderForwardSheet();
    });
    return chip;
  });
  forwardChips.replaceChildren(...chips);
  forwardChips.hidden = !chips.length;
  forwardSendButton.disabled = !chips.length;
  forwardSendButton.textContent = "".concat(translate("Send")).concat(chips.length ? " (".concat(chips.length, ")") : "");
}
function renderForwardSheet() {
  const term = forwardSearch.value.trim().toLowerCase();
  const pool = allStudents.filter((student) => student.id !== currentUser.id && student.is_discoverable && isMutualFriend(student.id) && !blockedStudentIds.has(student.id) && memberMatchesSearch(student, term));
  const recent = [...latestByStudent.keys()];
  const ordered = [...pool].sort((left, right) => {
    const leftScore = recent.indexOf(left.id);
    const rightScore = recent.indexOf(right.id);
    return (leftScore < 0 ? 999 : leftScore) - (rightScore < 0 ? 999 : rightScore);
  });
  forwardBody.replaceChildren(...ordered.slice(0, 60).map((student) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "new-chat-row";
    const avatar = document.createElement("span");
    avatar.className = "avatar";
    setAvatarContent(avatar, student);
    const text = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = studentName(student);
    appendRoleBadge(name, student);
    const detail = document.createElement("small");
    detail.textContent = forwardTargets.has(student.id) ? translate("Tap to remove") : translate("Tap to forward");
    text.append(name, detail);
    row.append(avatar, text);
    row.addEventListener("click", () => {
      if (forwardTargets.has(student.id)) forwardTargets.delete(student.id);
      else forwardTargets.add(student.id);
      renderForwardSheet();
    });
    return row;
  }));
  if (!ordered.length) {
    const empty = document.createElement("p");
    empty.className = "channels-empty";
    empty.textContent = translate("No students match that name.");
    forwardBody.replaceChildren(empty);
  }
  renderForwardChips();
}
function openForwardMenu(message) {
  if (!message || message.pending || message.deleted_for_everyone) return;
  if (isViewOnceMessage(message)) {
    showNotice(translate("View-once media cannot be forwarded."), true);
    return;
  }
  if (!message.content && !message.media_url) return;
  forwardSource = message;
  forwardTargets.clear();
  forwardSearch.value = "";
  forwardResult.textContent = translate("Tap to forward");
  renderForwardSheet();
  forwardDialog.showModal();
}
async function sendForward() {
  const message = forwardSource;
  if (!message || !forwardTargets.size) return;
  forwardDialog.close();
  const preview = replyPreviewFrom({
    name: senderLabel(message),
    text: messageSnippet(message),
    forwarded: true,
    id: null
  });
  const payload = {
    sender_id: currentUser.id,
    content: message.content || messageSnippet(message),
    media_url: message.media_url
  };
  if (replyColumnsAvailable) payload.reply_preview = preview;
  const forwardTotal = forwardTargets.size;
  let delivered = 0;
  for (const receiver_id of forwardTargets) {
    try {
      const { data, error } = await supabase.from("messages").insert({ ...payload, receiver_id }).select(messageSelectColumns()).single();
      if (error) {
        if (replyColumnsAvailable && isMissingMigrationObject(error)) {
          replyColumnsAvailable = false;
          delete payload.reply_preview;
          const retry = await supabase.from("messages").insert({ ...payload, receiver_id }).select(messageSelectColumns()).single();
          if (retry.error) throw retry.error;
          if (retry.data && activeStudent && receiver_id === activeStudent.id) {
            renderMessages([...displayedMessages, retry.data], true);
          }
          continue;
        }
        throw error;
      }
      if (activeStudent && receiver_id === activeStudent.id) {
        renderMessages([...displayedMessages, data], true);
      }
      const previous = latestByStudent.get(receiver_id);
      latestByStudent.set(receiver_id, { latest: data, unread: (previous == null ? void 0 : previous.unread) || 0 });
      delivered += 1;
    } catch (error) {
      console.error("Could not forward the message:", error);
      showNotice(translate("Could not send this to someone who is not your friend."), true);
    }
  }
  forwardTargets.clear();
  renderStudents();
  if (delivered === forwardTotal) {
    showNotice(translate("Forwarded."));
  } else if (delivered > 0) {
    showNotice(translate("Forwarded to your friends only."), true);
  }
}
document.getElementById("forward-close").addEventListener("click", () => forwardDialog.close());
document.getElementById("message-info-close").addEventListener("click", () => infoDialog.close());
document.getElementById("reply-strip-cancel").addEventListener("click", clearPendingReply);
forwardSearch.addEventListener("input", renderForwardSheet);
forwardSendButton.addEventListener("click", () => void sendForward());
function handleRealtimeMessageEdit(message) {
  if (!(message == null ? void 0 : message.id) || activeCommunity || !activeStudent) return;
  if (message.sender_id !== activeStudent.id && message.receiver_id !== activeStudent.id) return;
  if (!displayedMessages.some((existing) => existing.id === message.id)) return;
  patchDisplayedMessage(message.id, {
    content: message.content,
    media_url: message.media_url,
    edited_at: message.edited_at,
    deleted_for_everyone: message.deleted_for_everyone,
    deleted_by: message.deleted_by
  });
}
async function openCommunity(community) {
  const loadId = ++conversationLoadId;
  olderMessagesRequestId += 1;
  isLoadingOlderMessages = false;
  hasOlderMessages = false;
  displayedMessages = [];
  activeStudent = null;
  activeCommunity = community;
  resetVoiceMessage();
  elements.messaging.classList.remove("show-calls");
  elements.chatName.textContent = translate(community.kind === "channel" ? "Channel" : "Group chat");
  elements.chatAvatar.replaceChildren();
  elements.chatAvatar.textContent = community.kind === "channel" ? "◉" : "👥";
  closeChatActivity();
  elements.chatStatus.textContent = community.kind === "channel" ? "Channel · only its owner can publish." : "Group chat · members can join the conversation.";
  elements.callActions.classList.add("hidden");
  renameContactButton.classList.add("hidden");
  const cachedMessages = getCachedCommunityMessages(currentUser.id, community.id);
  if (cachedMessages == null ? void 0 : cachedMessages.length) renderMessages(cachedMessages, true);
  else renderEmptyMessage("Loading messages…");
  elements.messageInput.disabled = community.kind === "channel" && community.owner_id !== currentUser.id;
  elements.mediaInput.disabled = elements.messageInput.disabled;
  elements.sendButton.disabled = elements.messageInput.disabled;
  startRecordingButton.disabled = elements.messageInput.disabled;
  elements.messaging.classList.add("chat-open");
  applyAccessMode();
  refreshChatTheme();
  setActiveDestination("chats");
  void seedQueuedMessages();
  if (!navigator.onLine) {
    showNotice(translate("You appear to be offline. Showing saved messages."));
  } else {
    void loadCommunityMessages(community).then(({ messages, hasMore }) => {
      if (loadId !== conversationLoadId || (activeCommunity == null ? void 0 : activeCommunity.id) !== community.id) return;
      hasOlderMessages = hasMore || displayedMessages.length > messages.length;
      renderMessages(mergeCurrentMessages(messages), !(cachedMessages == null ? void 0 : cachedMessages.length));
      showNotice("");
      void markGroupRead(supabase, community.id);
    }).catch((error) => {
      if (loadId !== conversationLoadId || (activeCommunity == null ? void 0 : activeCommunity.id) !== community.id) return;
      console.error("Could not open community:", error);
      showNotice((cachedMessages == null ? void 0 : cachedMessages.length) ? translate("You appear to be offline. Showing saved messages.") : "Could not load this community: ".concat(error.message), !(cachedMessages == null ? void 0 : cachedMessages.length));
    });
  }
  if (community.kind === "channel" && community.owner_id !== currentUser.id) {
    showNotice("You joined this channel. Only its owner can publish messages.");
  }
}
async function openConversation(student) {
  if (blockedStudentIds.has(student.id)) {
    showNotice("Unblock this member before opening the conversation.", true);
    return;
  }
  const cachedOfflineChat = !navigator.onLine && latestByStudent.has(student.id) && !blockedStudentIds.has(student.id);
  if (!isMutualFriend(student.id) && !cachedOfflineChat) {
    showNotice(chatDoorNotice(student), true);
    return;
  }
  if (chatOrganize.isLocked(student.id)) {
    try {
      await chatLock.require(student.id, studentName(student));
    } catch (error) {
      showNotice((error == null ? void 0 : error.message) || translate("This chat stays locked until you verify your identity."), true);
      return;
    }
  }
  const loadId = ++conversationLoadId;
  clearPendingReply();
  closeInlineEdit();
  closeMessageMenu();
  olderMessagesRequestId += 1;
  isLoadingOlderMessages = false;
  hasOlderMessages = false;
  displayedMessages = [];
  activeStudent = student;
  if (!allStudents.some((profile) => profile.id === student.id)) {
    allStudents.push(student);
  }
  activeCommunity = null;
  markGroupHeaders();
  resetVoiceMessage();
  elements.messaging.classList.remove("show-calls");
  elements.chatName.textContent = studentName(student);
  appendRoleBadge(elements.chatName, student);
  renameContactButton.classList.remove("hidden");
  setAvatarContent(elements.chatAvatar, student);
  openChatActivity(student.id);
  refreshChatStatus();
  elements.messageInput.disabled = false;
  elements.mediaInput.disabled = false;
  elements.sendButton.disabled = false;
  startRecordingButton.disabled = false;
  elements.callActions.classList.remove("hidden");
  elements.messaging.classList.add("chat-open");
  applyAccessMode();
  refreshChatTheme();
  setActiveDestination("chats");
  callManager == null ? void 0 : callManager.setSelectedStudent(student);
  void dismissMessageAlert(student.id);
  renderStudents();
  const savedMessages = getCachedConversationMessages(currentUser.id, student.id);
  if (savedMessages == null ? void 0 : savedMessages.length) {
    renderMessages(savedMessages, true);
  } else {
    renderEmptyMessage("Loading messages…");
  }
  void seedQueuedMessages();
  if (!navigator.onLine) {
    showNotice(translate("You appear to be offline. Showing saved messages."));
    return;
  }
  void loadMessages(student).then(({ messages, hasMore }) => {
    if (loadId !== conversationLoadId || (activeStudent == null ? void 0 : activeStudent.id) !== student.id) return;
    hasOlderMessages = hasMore || displayedMessages.length > messages.length;
    const previous = latestByStudent.get(student.id);
    latestByStudent.set(student.id, {
      latest: (previous == null ? void 0 : previous.latest) || messages[messages.length - 1],
      unread: 0
    });
    renderMessages(mergeCurrentMessages(messages), !(savedMessages == null ? void 0 : savedMessages.length));
    renderStudents();
    showNotice("");
  }).catch((error) => {
    if (loadId !== conversationLoadId || (activeStudent == null ? void 0 : activeStudent.id) !== student.id) return;
    console.error("Could not open conversation:", error);
    const cached = getCachedConversationMessages(currentUser.id, student.id);
    if (cached == null ? void 0 : cached.length) {
      hasOlderMessages = false;
      renderMessages(mergeCurrentMessages(cached));
      showNotice(translate("You appear to be offline. Showing saved messages."));
    } else {
      showNotice("Could not load this conversation: ".concat(error.message), true);
    }
  });
}
async function openInvitedChat() {
  const { to, chat } = readInviteParams();
  if (!to && !chat) return;
  const resolve = (columns) => {
    let request = supabase.from("profiles").select(columns).neq("id", currentUser.id).limit(1);
    return chat ? request.eq("id", chat) : request.eq("username", to);
  };
  let result = await resolve(profileColumns());
  if (result.error && noteMissingRoleColumn(result.error)) {
    result = await resolve(PROFILE_BASE_COLUMNS);
  }
  const { data, error } = result;
  clearInviteParams();
  if (error) {
    console.error("Could not resolve the invite link:", error);
    reportPartialLoadFailure("the invite link", error);
    return;
  }
  const target = (data || [])[0];
  if (!target) {
    showNotice(translate("This invite link no longer works."), true);
    return;
  }
  await openConversation(target);
}
function renderInvitePanel() {
  const handle = (currentUser == null ? void 0 : currentUser.username) || "";
  invitePanel.hidden = !currentUser;
  inviteHandle.textContent = handle ? "@".concat(handle) : translate("Choose a username first");
  inviteLinkOutput.textContent = handle ? buildInviteUrl(handle) : "";
  inviteQrContainer.replaceChildren();
}
function withSendDeadline(run) {
  let timer = null;
  let abandon;
  const idle = new Promise((resolve, reject) => {
    abandon = reject;
  });
  const keepAlive = () => {
    if (timer !== null) window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      const error = new Error(translate("The connection timed out."));
      error.name = "TimeoutError";
      abandon(error);
    }, SEND_IDLE_TIMEOUT_MS);
  };
  keepAlive();
  return Promise.race([run(keepAlive), idle]).finally(() => window.clearTimeout(timer));
}
function insertedMessageSelect(entry) {
  return entry.community ? "id, sender_id, content, media_url, created_at" : messageSelectColumns();
}
async function deliverMessage(entry, keepAlive) {
  var _a2;
  const table = entry.community ? "community_messages" : "messages";
  if (entry.file && !entry.mediaUrl) {
    const source = entry.file.type.startsWith("audio/") && !entry.file.name.startsWith("voice-message-") ? new File([entry.file], "voice-message-".concat(entry.file.name), { type: entry.file.type }) : entry.file;
    const prepared = await prepareVideoForUpload(source, {
      onStage: (stage, ratio) => {
        if (stage === "loading") {
          showNotice(translate("Getting the video converter ready..."));
          return;
        }
        keepAlive();
        showNotice("".concat(translate("Converting your video so every phone can play it"), " ").concat(Math.round(ratio * 100), "%"));
      }
    });
    const uploadSource = await prepareImageForUpload(prepared.file);
    const progress = (sent, total) => {
      keepAlive();
      showNotice("".concat(translate("Uploading attachment"), ": ").concat(Math.round(sent / total * 100), "%"));
    };
    try {
      entry.mediaUrl = await uploadCampusMedia(
        supabase,
        currentUser.id,
        uploadSource,
        progress,
        entry.viewOnce ? "campus-view-once-media" : "campus-private-media"
      );
    } catch (error) {
      const detail = String((error == null ? void 0 : error.message) || error || "").toLowerCase();
      const missingViewOnceBucket = entry.viewOnce && ((error == null ? void 0 : error.statusCode) === "404" || (error == null ? void 0 : error.status) === 404) && /bucket.*(not found|missing)|not found.*bucket/.test(detail);
      if (!missingViewOnceBucket) throw error;
      entry.mediaUrl = await uploadCampusMedia(
        supabase,
        currentUser.id,
        uploadSource,
        progress,
        "campus-private-media"
      );
    }
    if (prepared.warning) showNotice(translate(prepared.warning), true);
  }
  const replyFields = entry.replySnapshot && replyColumnsAvailable ? { reply_to: entry.replySnapshot.message_id, reply_preview: entry.replySnapshot } : {};
  const row = entry.community ? {
    id: entry.rowId,
    community_id: entry.community.id,
    sender_id: currentUser.id,
    content: entry.content,
    media_url: entry.mediaUrl
  } : {
    id: entry.rowId,
    sender_id: currentUser.id,
    receiver_id: entry.recipient.id,
    content: entry.content,
    media_url: entry.mediaUrl,
    ...replyFields
  };
  const runInsert = (payload) => supabase.from(table).insert(payload).select(insertedMessageSelect(entry)).single();
  let result = await runInsert(row);
  if (result.error && Object.keys(replyFields).length && isMissingMigrationObject(result.error)) {
    replyColumnsAvailable = false;
    result = await runInsert({ ...row, reply_to: void 0, reply_preview: void 0 });
  }
  if (((_a2 = result.error) == null ? void 0 : _a2.code) === "23505") {
    const landed = await supabase.from(table).select(insertedMessageSelect(entry)).eq("id", entry.rowId).maybeSingle();
    if (!landed.error && landed.data) return landed.data;
  }
  if (result.error) throw result.error;
  return result.data;
}
function pruneFailedSends() {
  for (const [pendingId, entry] of failedSends) {
    if (entry.loadId !== conversationLoadId) failedSends.delete(pendingId);
  }
}
function dropLandedSend(message) {
  if (!(message == null ? void 0 : message.id)) return;
  const pendingId = "pending-".concat(message.id);
  if (!failedSends.delete(pendingId)) return;
  displayedMessages = displayedMessages.filter((existing) => existing.id !== pendingId);
}
const MAX_OUTBOX_ATTEMPTS = 3;
let outboxFlushInFlight = false;
let outboxFlushAgain = false;
function noopKeepAlive() {
}
function outboxSnapshot(entry) {
  return {
    rowId: entry.rowId,
    kind: entry.community ? "community" : "direct",
    recipientId: entry.recipient ? entry.recipient.id : "",
    communityId: entry.community ? entry.community.id : "",
    content: entry.content || "",
    mediaUrl: entry.mediaUrl || "",
    file: entry.file || null,
    viewOnce: Boolean(entry.viewOnce),
    replySnapshot: entry.replySnapshot || null,
    createdAt: entry.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
    savedAt: Date.now(),
    attempts: entry.attempts || 0
  };
}
async function queueOutbox(entry) {
  try {
    await savePending(outboxSnapshot(entry));
    return true;
  } catch (error) {
    console.error("Could not queue the message for retry:", error);
    return false;
  }
}
function entryFromPending(pending) {
  const recipient = pending.kind === "direct" && pending.recipientId ? allStudents.find((student) => student.id === pending.recipientId) || { id: pending.recipientId } : null;
  const community = pending.kind === "community" && pending.communityId ? { id: pending.communityId } : null;
  return {
    rowId: pending.rowId,
    recipient,
    community,
    content: pending.content,
    mediaUrl: pending.mediaUrl || null,
    file: pending.file || null,
    viewOnce: Boolean(pending.viewOnce),
    replySnapshot: pending.replySnapshot || null
  };
}
async function flushOutbox() {
  if (outboxFlushInFlight) {
    outboxFlushAgain = true;
    return;
  }
  if (!currentUser || !supabase || !navigator.onLine || isServiceRestrictedMode()) return;
  outboxFlushInFlight = true;
  let resent = 0;
  try {
    let anotherPass = true;
    while (anotherPass) {
      anotherPass = false;
      const pendingList = await listPending();
      for (const pending of pendingList) {
        if (outboxFlushAgain) {
          outboxFlushAgain = false;
          anotherPass = true;
          break;
        }
        if ((pending.attempts || 0) >= MAX_OUTBOX_ATTEMPTS) continue;
        try {
          const delivered = await deliverMessage(entryFromPending(pending), noopKeepAlive);
          await clearPending(pending.rowId).catch(() => {
          });
          failedSends.delete("pending-".concat(pending.rowId));
          if (pending.kind === "community") {
            applyGroupMessage(delivered);
          } else if (pending.recipientId) {
            const previous = latestByStudent.get(pending.recipientId);
            latestByStudent.set(pending.recipientId, {
              latest: delivered,
              unread: (previous == null ? void 0 : previous.unread) || 0
            });
          }
          const isOpenDirect = pending.kind === "direct" && (activeStudent == null ? void 0 : activeStudent.id) === pending.recipientId;
          const isOpenCommunity = pending.kind === "community" && (activeCommunity == null ? void 0 : activeCommunity.id) === pending.communityId;
          if (isOpenDirect || isOpenCommunity) {
            displayedMessages = displayedMessages.filter(
              (message) => message.id !== "pending-".concat(pending.rowId) && message.id !== delivered.id
            );
            renderMessages(mergeCurrentMessages([delivered]), true);
          }
          renderStudents();
          if (pending.kind === "direct" && pending.recipientId) {
            void announcePush(supabase, {
              toUser: pending.recipientId,
              title: (currentUser == null ? void 0 : currentUser.username) || "Campus Connect",
              text: messageNotificationPreview(pending.content, pending.file, pending.mediaUrl),
              thread: pending.recipientId
            });
          }
          resent += 1;
        } catch (error) {
          if (isNetworkError(error) || isServiceRestrictedError(error) || isServiceRestrictedMode() || !navigator.onLine) return;
          await bumpAttempts(pending.rowId).catch(() => {
          });
        }
      }
    }
  } finally {
    outboxFlushInFlight = false;
  }
  if (resent === 1) showNotice(translate("Re-sent your message."));
  else if (resent > 1) showNotice(translate("Re-sent {n} messages.").split("{n}").join(String(resent)));
}
async function seedQueuedMessages() {
  var _a2;
  if (!currentUser) return;
  let pendingList;
  try {
    pendingList = await listPending();
  } catch (e) {
    return;
  }
  const mine = pendingList.filter(
    (pending) => activeStudent && pending.kind === "direct" && pending.recipientId === activeStudent.id || activeCommunity && pending.kind === "community" && pending.communityId === activeCommunity.id
  );
  if (!mine.length) return;
  const loadId = conversationLoadId;
  const recipient = activeStudent;
  const community = activeCommunity;
  let ghosts = 0;
  for (const pending of mine) {
    const pendingId = "pending-".concat(pending.rowId);
    if (!failedSends.has(pendingId)) {
      failedSends.set(pendingId, {
        pendingId,
        rowId: pending.rowId,
        recipient,
        community,
        content: pending.content,
        file: pending.file || null,
        mediaUrl: pending.mediaUrl || null,
        replySnapshot: pending.replySnapshot || null,
        loadId,
        attempts: pending.attempts || 0,
        isCurrentConversation: () => loadId === conversationLoadId && (recipient ? activeStudent && activeStudent.id === recipient.id : activeCommunity && activeCommunity.id === community.id)
      });
    }
    if (!displayedMessages.some((message) => message.id === pendingId)) {
      displayedMessages.push({
        id: pendingId,
        sender_id: currentUser.id,
        receiver_id: recipient ? recipient.id : null,
        content: pending.content || (pending.file ? "📎 Attachment queued" : ""),
        media_url: pending.mediaUrl || null,
        created_at: pending.createdAt,
        reply_preview: pending.replySnapshot || null,
        view_once_mime_type: pending.viewOnce ? ((_a2 = pending.file) == null ? void 0 : _a2.type) || "" : "",
        pending: (pending.attempts || 0) < MAX_OUTBOX_ATTEMPTS,
        failed: (pending.attempts || 0) >= MAX_OUTBOX_ATTEMPTS
      });
      ghosts += 1;
    }
  }
  if (ghosts) renderMessages(displayedMessages, true);
}
async function attemptSend(entry) {
  failedSends.set(entry.pendingId, entry);
  pruneFailedSends();
  const queued = entry.alreadyQueued || await queueOutbox(entry);
  if (queued) {
    elements.messageInput.value = "";
    elements.mediaInput.value = "";
    resetVoiceMessage();
    elements.messageInput.style.height = "";
    elements.sendButton.disabled = false;
    syncComposer();
  }
  if (!navigator.onLine) {
    if (queued) {
      patchDisplayedMessage(entry.pendingId, { pending: true, failed: false });
      showNotice(translate("Queued — will send when you're back online."));
    } else {
      patchDisplayedMessage(entry.pendingId, { pending: false, failed: true });
      showNotice("Could not save this message offline. Keep it in the box and try again.", true);
    }
    elements.sendButton.disabled = false;
    syncComposer();
    return;
  }
  showNotice(entry.file && !entry.mediaUrl ? translate("Uploading attachment...") : translate("Sending..."));
  try {
    const data = await withSendDeadline((keepAlive) => deliverMessage(entry, keepAlive));
    failedSends.delete(entry.pendingId);
    await clearPending(entry.rowId).catch(() => {
    });
    if (entry.replySource && pendingReply === entry.replySource) clearPendingReply();
    if (entry.community) applyGroupMessage(data);
    if (entry.recipient) {
      void announcePush(supabase, {
        toUser: entry.recipient.id,
        title: (currentUser == null ? void 0 : currentUser.username) || "Campus Connect",
        text: messageNotificationPreview(entry.content, entry.file, entry.mediaUrl),
        thread: entry.recipient.id
      });
    }
    if (entry.isCurrentConversation()) {
      elements.messageInput.value = "";
      elements.mediaInput.value = "";
      resetVoiceMessage();
      elements.messageInput.style.height = "";
      renderMessages([
        ...displayedMessages.filter(
          (message) => message.id !== entry.pendingId && message.id !== data.id
        ),
        data
      ], true);
    }
    if (entry.recipient) {
      const previous = latestByStudent.get(entry.recipient.id);
      latestByStudent.set(entry.recipient.id, {
        latest: data,
        unread: (previous == null ? void 0 : previous.unread) || 0
      });
      renderStudents();
    }
    showNotice("");
  } catch (error) {
    console.error("Could not send message:", error);
    if (entry.isCurrentConversation()) {
      patchDisplayedMessage(entry.pendingId, { pending: false, failed: true });
    }
    if (isNetworkError(error) || isServiceRestrictedError(error)) {
      showNotice(translate("Message saved on this phone. Tap to retry when Campus Connect is available."));
    } else {
      showNotice(!navigator.onLine ? translate("Queued — will send when you're back online.") : (error == null ? void 0 : error.name) === "TimeoutError" ? translate("Message not delivered. Tap it to send again.") : "".concat(translate("Message not delivered"), ": ").concat(error.message, ". ").concat(translate("Tap it to send again.")), true);
    }
  } finally {
    elements.sendButton.disabled = false;
    syncComposer();
    if (entry.isCurrentConversation()) elements.messageInput.focus();
  }
}
async function retryFailedSend(pendingId) {
  const entry = failedSends.get(pendingId);
  if (!entry) return;
  if (!entry.isCurrentConversation()) {
    showNotice(translate("Open this chat again to send the message."), true);
    return;
  }
  patchDisplayedMessage(pendingId, { pending: true, failed: false });
  await attemptSend(entry);
}
async function sendMessage(event) {
  event.preventDefault();
  const recipient = activeStudent;
  const community = activeCommunity;
  if ((community == null ? void 0 : community.kind) === "channel" && community.owner_id !== currentUser.id) {
    showNotice("Only channel owners can publish messages.", true);
    return;
  }
  const content = elements.messageInput.value.trim();
  const files = recordedVoiceFile ? [recordedVoiceFile] : Array.from(elements.mediaInput.files || []);
  const file = files[0] || null;
  if (recordedVoiceFile && files.length > 0 && elements.mediaInput.files.length > 0) {
    showNotice("Send the voice message or attached file separately.", true);
    return;
  }
  if (!content && !files.length) return;
  if (!recipient && !community) {
    showNotice("Open a chat on the left before sending a message.", true);
    return;
  }
  const viewOnceTake = pendingViewOnce && Boolean(file);
  if (viewOnceTake && files.length > 1) {
    showNotice(translate("Choose one photo or video for view-once."), true);
    return;
  }
  pendingViewOnce = false;
  if (viewOnceTake && !(file.type.startsWith("image/") || file.type.startsWith("video/") || isImageUrl(file.name) || isVideoUrl(file.name))) {
    showNotice(translate("View-once media must be a photo or video."), true);
    syncComposer();
    return;
  }
  const sendContent = viewOnceTake ? VIEW_ONCE_MARK + content : content;
  if (sendContent.length > 5e3) {
    showNotice("Messages must be 5,000 characters or fewer.", true);
    return;
  }
  if (files.length) {
    try {
      for (const selected of files) {
        await validateCampusMedia(selected, { knownDurationSeconds: selected.durationSeconds });
      }
    } catch (error) {
      showNotice(error.message, true);
      return;
    }
  }
  if (!confirmContentWarning(content, file)) return;
  chatActivity == null ? void 0 : chatActivity.setActivity("");
  const replySource = pendingReply;
  const replySnapshot = replyPreviewFrom(pendingReply);
  const loadId = conversationLoadId;
  const isCurrentConversation = () => loadId === conversationLoadId && (recipient ? (activeStudent == null ? void 0 : activeStudent.id) === recipient.id : (activeCommunity == null ? void 0 : activeCommunity.id) === community.id);
  const batch = (files.length ? files : [null]).map((selected, index) => {
    const rowId = crypto.randomUUID();
    return {
      pendingId: "pending-".concat(rowId),
      rowId,
      recipient,
      community,
      content: index === 0 ? sendContent : "",
      file: selected,
      viewOnce: viewOnceTake,
      mediaUrl: null,
      createdAt: new Date(Date.now() + index).toISOString(),
      replySource: index === 0 ? replySource : null,
      replySnapshot: index === 0 ? replySnapshot : null,
      loadId,
      isCurrentConversation
    };
  });
  if (isCurrentConversation()) {
    const pendingRows = batch.map((entry, index) => {
      var _a2;
      return {
        id: entry.pendingId,
        sender_id: currentUser.id,
        receiver_id: recipient == null ? void 0 : recipient.id,
        content: entry.content || (entry.file ? "📎 Uploading attachment…" : ""),
        media_url: null,
        view_once_mime_type: entry.viewOnce ? ((_a2 = entry.file) == null ? void 0 : _a2.type) || "" : "",
        created_at: entry.createdAt,
        reply_preview: index === 0 ? replySnapshot : null,
        pending: true
      };
    });
    renderMessages([...displayedMessages, ...pendingRows], true);
  }
  const queuedEntries = [];
  for (const entry of batch) {
    if (!await queueOutbox(entry)) {
      await Promise.all(queuedEntries.map((queued) => clearPending(queued.rowId).catch(() => {
      })));
      displayedMessages = displayedMessages.filter(
        (message) => !queuedEntries.some((queued) => message.id === queued.pendingId) && !batch.some((candidate) => message.id === candidate.pendingId)
      );
      renderMessages(displayedMessages, false);
      showNotice("Could not save the selected media for sending. Keep this chat open and try again.", true);
      return;
    }
    queuedEntries.push({ ...entry, alreadyQueued: true });
  }
  const concurrency = Math.min(3, queuedEntries.length);
  let nextEntry = 0;
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (nextEntry < queuedEntries.length) {
      const entry = queuedEntries[nextEntry++];
      await attemptSend(entry);
    }
  }));
}
function formatClock(ms) {
  const seconds = Math.max(0, Math.floor(ms / 1e3));
  return "".concat(Math.floor(seconds / 60), ":").concat(String(seconds % 60).padStart(2, "0"));
}
function buildRecorderBars() {
  if (recWave.childElementCount) return;
  for (let index = 0; index < RECORDER_BAR_COUNT; index += 1) {
    recWave.appendChild(document.createElement("i"));
  }
}
function stopLiveWave() {
  if (recorderRaf) window.cancelAnimationFrame(recorderRaf);
  recorderRaf = void 0;
  recorderAnalyser = void 0;
  if (recorderContext) {
    recorderContext.close().catch(() => {
    });
    recorderContext = void 0;
  }
}
function startLiveWave(stream) {
  buildRecorderBars();
  recWave.classList.add("live");
  const bars = [...recWave.children];
  bars.forEach((bar) => {
    bar.style.height = "18%";
  });
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    recorderContext = ctx;
    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    source.connect(analyser);
    recorderAnalyser = analyser;
    const data = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      if (!recorderAnalyser) return;
      recorderAnalyser.getByteFrequencyData(data);
      const step = Math.max(1, Math.floor(data.length / bars.length));
      for (let i = 0; i < bars.length; i += 1) {
        const value = data[i * step] || 0;
        bars[i].style.height = "".concat(Math.max(12, Math.min(100, value / 255 * 120)), "%");
      }
      recorderRaf = window.requestAnimationFrame(tick);
    };
    tick();
  } catch (error) {
    console.error("Live waveform unavailable:", error);
  }
}
function showRecorder(mode) {
  voiceRecorderMode = mode;
  chatActivity == null ? void 0 : chatActivity.setActivity(mode === "recording" ? "recording" : "");
  buildRecorderBars();
  recWave.classList.toggle("live", mode === "recording");
  voiceRecorder.hidden = false;
  elements.messageForm.style.display = "none";
  emojiPicker.style.display = "none";
  recPlay.classList.toggle("mode-recording", mode === "recording");
  recPlay.classList.toggle("mode-review", mode === "review");
  recPlay.classList.remove("playing");
  recPlay.classList.toggle("review", mode === "review");
  recPlay.setAttribute("aria-label", mode === "review" ? "Play recording" : "Stop recording");
  sendVoiceButton.disabled = mode !== "review";
  if (mode === "recording") {
    recTimer.textContent = "0:00";
    [...recWave.children].forEach((bar) => {
      bar.style.height = "18%";
    });
  }
}
function hideRecorder() {
  voiceRecorderMode = "hidden";
  chatActivity == null ? void 0 : chatActivity.setActivity("");
  stopLiveWave();
  if (voicePreviewAudio) {
    voicePreviewAudio.pause();
    voicePreviewAudio = void 0;
  }
  if (voicePreviewUrl) {
    try {
      URL.revokeObjectURL(voicePreviewUrl);
    } catch (e) {
    }
    voicePreviewUrl = void 0;
  }
  voiceRecorder.hidden = true;
  elements.messageForm.style.display = "";
  emojiPicker.style.display = "";
  recPlay.classList.remove("review", "mode-recording", "mode-review", "playing");
  sendVoiceButton.disabled = false;
}
function resetVoiceMessage() {
  window.clearInterval(recordingTimer);
  recordingTimer = void 0;
  recordingStream = void 0;
  mediaRecorder = void 0;
  recordingChunks = [];
  recordedVoiceFile = void 0;
  recordingStartedAt = void 0;
  hideRecorder();
  syncComposer();
  startRecordingButton.disabled = !currentUser || !activeStudent && (!activeCommunity || activeCommunity.kind === "channel" && activeCommunity.owner_id !== currentUser.id);
}
async function startVoiceRecording() {
  var _a2;
  if (!currentUser || !activeStudent && !activeCommunity || mediaRecorder) return;
  if (!((_a2 = navigator.mediaDevices) == null ? void 0 : _a2.getUserMedia) || !window.MediaRecorder) {
    showNotice("Voice recording is not supported in this browser. Try a current browser over HTTPS.", true);
    return;
  }
  try {
    recordingStream = await grantRecordingAudio();
    const mimeType = [
      "audio/webm;codecs=opus",
      "audio/ogg;codecs=opus",
      "audio/mp4"
    ].find((type) => typeof MediaRecorder.isTypeSupported === "function" && MediaRecorder.isTypeSupported(type));
    const recorder = new MediaRecorder(recordingStream, mimeType ? { mimeType } : void 0);
    mediaRecorder = recorder;
    recordingChunks = [];
    recorder.addEventListener("dataavailable", (event) => {
      if (event.data.size) recordingChunks.push(event.data);
    });
    recorder.addEventListener("error", (event) => {
      var _a3;
      console.error("Voice recording failed:", event.error);
      showNotice("Voice recording failed: ".concat(((_a3 = event.error) == null ? void 0 : _a3.message) || "microphone error"), true);
      resetVoiceMessage();
    });
    recorder.addEventListener("stop", () => {
      if (mediaRecorder !== recorder) return;
      recordingStream = void 0;
      window.clearInterval(recordingTimer);
      recordingTimer = void 0;
      const durationMs = recordingStartedAt ? Date.now() - recordingStartedAt : 0;
      const blob = new Blob(recordingChunks, { type: recorder.mimeType || "audio/webm" });
      if (!blob.size) {
        showNotice("The voice message was empty. Check your microphone and try again.", true);
        resetVoiceMessage();
        return;
      }
      const extension = recorder.mimeType.includes("ogg") ? "ogg" : recorder.mimeType.includes("mp4") ? "m4a" : "webm";
      recordedVoiceFile = new File(
        [blob],
        "voice-message-".concat(Date.now(), ".").concat(extension),
        { type: recorder.mimeType || "audio/webm" }
      );
      recordedVoiceFile.durationSeconds = durationMs / 1e3;
      enterReviewMode(blob, durationMs);
      syncComposer();
    });
    recorder.start();
    recordingStartedAt = Date.now();
    showRecorder("recording");
    startLiveWave(recordingStream);
    recordingTimer = window.setInterval(() => {
      const elapsed = Date.now() - recordingStartedAt;
      recTimer.textContent = formatClock(elapsed);
      if (elapsed >= MAX_RECORDING_MS && recorder.state === "recording") {
        showNotice("Voice messages are limited to 10 minutes.");
        recorder.stop();
      }
    }, 250);
  } catch (error) {
    console.error("Could not start voice recording:", error);
    resetVoiceMessage();
    if ((error == null ? void 0 : error.name) === "NotAllowedError") stopWarmStream();
    showNotice("Could not record the voice message: ".concat(permissionHint(error)), true);
  }
}
function enterReviewMode(blob, durationMs) {
  stopLiveWave();
  showRecorder("review");
  recTimer.textContent = formatClock(durationMs);
  const bars = [...recWave.children];
  bars.forEach((bar, index) => {
    const seed = Math.sin(index * 12.9898) * 43758.5453;
    const height = 22 + (seed - Math.floor(seed)) * 70;
    bar.style.height = "".concat(height, "%");
  });
  const url = URL.createObjectURL(blob);
  voicePreviewUrl = url;
  voicePreviewAudio = new Audio(url);
  voicePreviewAudio.addEventListener("ended", () => {
    pauseIconState();
  });
}
function pauseIconState() {
  recPlay.classList.remove("playing");
}
function toggleVoicePreview() {
  if (!voicePreviewAudio) return;
  if (voicePreviewAudio.paused) {
    void voicePreviewAudio.play();
    recPlay.classList.add("playing");
  } else {
    voicePreviewAudio.pause();
    pauseIconState();
  }
}
function stopVoiceRecording() {
  if ((mediaRecorder == null ? void 0 : mediaRecorder.state) === "recording") mediaRecorder.stop();
}
function discardVoiceRecording() {
  resetVoiceMessage();
}
const ATTACH_ACCEPT = {
  document: ".pdf,.txt,.csv,.rtf,.doc,.docx,.xls,.xlsx,.ppt,.pptx",
  photo: "image/*",
  gif: "image/gif",
  camera: "image/*"
};
function insertEmoji(emoji) {
  var _a2, _b;
  const field = elements.messageInput;
  const start = (_a2 = field.selectionStart) != null ? _a2 : field.value.length;
  const end = (_b = field.selectionEnd) != null ? _b : start;
  field.value = field.value.slice(0, start) + emoji + field.value.slice(end);
  field.focus();
  field.selectionStart = field.selectionEnd = start + emoji.length;
  syncComposer();
}
function composerHasContent() {
  return elements.messageInput.value.trim().length > 0 || elements.mediaInput.files.length > 0 || Boolean(recordedVoiceFile);
}
function syncComposer() {
  const hasContent = composerHasContent();
  elements.sendButton.hidden = !hasContent;
  if (!mediaRecorder && !recordedVoiceFile) {
    startRecordingButton.hidden = hasContent;
  }
  const pendingHint = document.getElementById("viewOncePendingHint");
  const pendingLabel = document.getElementById("viewOncePendingLabel");
  const selectedFile = elements.mediaInput.files[0];
  if (pendingHint && pendingLabel) {
    pendingHint.hidden = !(pendingViewOnce && selectedFile);
    if (pendingViewOnce && selectedFile) {
      pendingLabel.textContent = translate(selectedFile.type.startsWith("video/") ? "Video set to view once" : "Photo set to view once");
    }
  }
}
function closeAttachMenu() {
  attachMenu.hidden = true;
  attachButton.setAttribute("aria-expanded", "false");
}
function openFilePicker(kind, options = {}) {
  if (elements.mediaInput.disabled) return;
  closeAttachMenu();
  pendingViewOnce = Boolean(options.viewOnce);
  elements.mediaInput.accept = options.viewOnce ? "image/*,video/*" : kind === "photo" ? "image/*,video/*" : ATTACH_ACCEPT[kind] || ATTACH_ACCEPT.document;
  elements.mediaInput.multiple = kind === "photo" && !options.viewOnce;
  if (kind === "camera") elements.mediaInput.setAttribute("capture", "environment");
  else elements.mediaInput.removeAttribute("capture");
  elements.mediaInput.value = "";
  elements.mediaInput.click();
}
function appendToMessageInput(text) {
  const current = elements.messageInput.value.trim();
  elements.messageInput.value = current ? "".concat(current, "\n").concat(text) : text;
  syncComposer();
  elements.messageInput.focus();
}
function attachCurrentLocation() {
  closeAttachMenu();
  if (!navigator.geolocation) {
    showNotice("This device cannot share a location. Type the place name in the message instead.", true);
    return;
  }
  showNotice("Getting your location…");
  navigator.geolocation.getCurrentPosition((position) => {
    const { latitude, longitude } = position.coords;
    const link = "https://maps.google.com/?q=".concat(latitude.toFixed(6), ",").concat(longitude.toFixed(6));
    appendToMessageInput("📍 ".concat(link));
  }, (error) => {
    showNotice("Could not get your location: ".concat(error.message, ". Allow location access and try again."), true);
  }, { timeout: 12e3 });
}
async function attachContact() {
  var _a2;
  closeAttachMenu();
  if ((_a2 = navigator.contacts) == null ? void 0 : _a2.select) {
    try {
      const picks = await navigator.contacts.select(["name", "tel"], { multiple: true });
      if (!(picks == null ? void 0 : picks.length)) return;
      const text = picks.map((contact) => {
        var _a3, _b;
        const name = ((_a3 = contact.name) == null ? void 0 : _a3[0]) || "Contact";
        const tel = ((_b = contact.tel) == null ? void 0 : _b[0]) || "";
        return tel ? "".concat(name, ": ").concat(tel) : name;
      }).join("\n");
      appendToMessageInput("👤 ".concat(text));
      return;
    } catch (error) {
      console.warn("Contact picker failed:", error);
    }
  }
  showNotice("This device does not let the app read contacts here. Type the name and number in the message.");
}
const STICKER_EMOJI = ["👋", "❤️", "🥰", "😂", "🙌", "🎉", "🫂", "🐻", "🐱", "🐼", "🦊", "⭐", "🌈", "🔥", "💯", "🤗", "🫶", "🌻", "😎", "🥳", "🤩", "💖", "🙏", "👏", "🐸", "🐧", "🍓", "☀️", "🌙", "✨", "💐", "💌"];
let emojiPickerReady = false;
function emojiGraphemes(value) {
  var _a2;
  if ((_a2 = window.Intl) == null ? void 0 : _a2.Segmenter) {
    return [...new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(value)].map((part) => part.segment);
  }
  return Array.from(value);
}
function buildEmojiPicker() {
  if (emojiPickerReady) return;
  emojiPickerReady = true;
  let activeTab = "GIFs";
  let activeCategory = 0;
  const categories = document.createElement("div");
  categories.className = "emoji-category-row";
  const search = document.createElement("input");
  search.type = "search";
  search.className = "emoji-picker-search";
  search.placeholder = translate("Search");
  search.setAttribute("aria-label", translate("Search emoji and stickers"));
  const grid = document.createElement("div");
  grid.className = "emoji-picker-grid";
  const gifPanel = document.createElement("div");
  gifPanel.className = "gif-picker-panel";
  const gifStatus = document.createElement("p");
  gifStatus.className = "gif-picker-status";
  const gifResults = document.createElement("div");
  gifResults.className = "gif-picker-results";
  gifResults.setAttribute("aria-live", "polite");
  const gifAttribution = document.createElement("small");
  gifAttribution.className = "gif-picker-attribution";
  gifAttribution.textContent = translate("Powered by GIPHY");
  gifPanel.append(gifStatus, gifResults, gifAttribution);
  const tabs = document.createElement("div");
  tabs.className = "emoji-picker-tabs";
  const gifCache = /* @__PURE__ */ new Map();
  let gifSearchTimer;
  let gifSearchSequence = 0;
  const makeGridButton = (glyph, label, action, className = "") => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "emoji-grid-item ".concat(className).trim();
    button.textContent = glyph;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.addEventListener("click", action);
    return button;
  };
  const searchGifs = async () => {
    const sequence = ++gifSearchSequence;
    if (!supabase || !currentUser) {
      gifStatus.textContent = translate("Sign in to search GIFs.");
      gifResults.replaceChildren();
      return;
    }
    const query2 = search.value.trim();
    const cacheKey = query2.toLocaleLowerCase();
    if (gifCache.has(cacheKey)) {
      renderGifResults(gifCache.get(cacheKey));
      return;
    }
    gifStatus.textContent = translate("Searching GIFs…");
    gifResults.replaceChildren();
    try {
      const { data, error } = await supabase.functions.invoke("giphy-search", {
        body: { query: query2, limit: 24 }
      });
      if (error) throw new Error(error.message || translate("GIF search could not load right now."));
      const gifs = Array.isArray(data == null ? void 0 : data.gifs) ? data.gifs : [];
      if (sequence !== gifSearchSequence) return;
      gifCache.set(cacheKey, gifs);
      renderGifResults(gifs);
    } catch (error) {
      if (sequence !== gifSearchSequence) return;
      const message = String((error == null ? void 0 : error.message) || "");
      gifStatus.textContent = /not configured/i.test(message) ? translate("GIF search is not configured yet. Please try again later.") : /429|rate limit|busy/i.test(message) ? translate("GIF search is busy. Try again in a moment.") : translate("GIF search could not load right now.");
    }
  };
  const renderGifResults = (gifs) => {
    gifResults.replaceChildren();
    gifStatus.textContent = gifs.length ? "" : translate("No GIFs found. Try another search.");
    for (const gif of gifs) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gif-result";
      button.title = gif.title;
      button.setAttribute("aria-label", "".concat(translate("Send GIF"), ": ").concat(gif.title));
      const image = document.createElement("img");
      image.src = gif.preview;
      image.alt = gif.title;
      image.loading = "lazy";
      button.appendChild(image);
      button.addEventListener("click", async () => {
        button.disabled = true;
        gifStatus.textContent = translate("Preparing GIF…");
        try {
          const response = await fetch(gif.media);
          if (!response.ok) throw new Error(translate("That GIF could not be downloaded. Try another one."));
          const blob = await response.blob();
          const file = new File([blob], "campus-connect-".concat(gif.id, ".gif"), { type: "image/gif" });
          const transfer = new DataTransfer();
          transfer.items.add(file);
          elements.mediaInput.files = transfer.files;
          pendingViewOnce = false;
          elements.mediaInput.dispatchEvent(new Event("change", { bubbles: true }));
          emojiPicker.hidden = true;
          gifStatus.textContent = "";
        } catch (error) {
          button.disabled = false;
          gifStatus.textContent = error.message || translate("Could not prepare that GIF.");
        }
      });
      gifResults.appendChild(button);
    }
  };
  const drawGrid = () => {
    const query2 = search.value.trim().toLocaleLowerCase();
    categories.hidden = activeTab !== "Emoji" || Boolean(query2);
    search.hidden = false;
    search.placeholder = translate(activeTab === "GIFs" ? "Search GIFs" : "Search emoji and stickers");
    grid.hidden = activeTab === "GIFs";
    gifPanel.hidden = activeTab !== "GIFs";
    if (activeTab === "GIFs") {
      window.clearTimeout(gifSearchTimer);
      gifSearchTimer = window.setTimeout(() => void searchGifs(), 250);
    }
    grid.replaceChildren();
    const entries = activeTab === "Stickers" ? STICKER_EMOJI.map((glyph) => [glyph, translate("Stickers")]) : activeTab === "Emoji" ? EMOJI_GROUPS.flatMap(([name, glyphs], groupIndex) => (query2 ? emojiGraphemes(glyphs) : groupIndex === activeCategory ? emojiGraphemes(glyphs) : []).map((glyph) => [glyph, name])) : [];
    entries.filter(([glyph, name]) => !query2 || "".concat(glyph, " ").concat(name).toLocaleLowerCase().includes(query2)).slice(0, 200).forEach(([glyph]) => {
      const isSticker = activeTab === "Stickers";
      grid.appendChild(makeGridButton(glyph, "".concat(isSticker ? translate("Send sticker") : translate("Insert emoji"), " ").concat(glyph), () => {
        if (!isSticker) {
          insertEmoji(glyph);
          return;
        }
        if (elements.messageInput.value.trim()) {
          insertEmoji(glyph);
          return;
        }
        elements.messageInput.value = glyph;
        syncComposer();
        emojiPicker.hidden = true;
        elements.messageForm.requestSubmit();
      }, isSticker ? "sticker-choice" : ""));
    });
  };
  EMOJI_GROUPS.forEach(([name, glyphs], index) => {
    const groupIcon = emojiGraphemes(glyphs)[0] || "☺️";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = groupIcon;
    button.title = translate(name);
    button.setAttribute("aria-label", translate(name));
    button.setAttribute("aria-pressed", String(index === 0));
    button.addEventListener("click", () => {
      activeCategory = index;
      categories.querySelectorAll("button").forEach((item, itemIndex) => item.setAttribute("aria-pressed", String(itemIndex === index)));
      search.value = "";
      drawGrid();
    });
    categories.appendChild(button);
  });
  search.addEventListener("input", drawGrid);
  for (const tab of ["Emoji", "GIFs", "Stickers"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = translate(tab);
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(tab === activeTab));
    button.addEventListener("click", () => {
      activeTab = tab;
      tabs.querySelectorAll("button").forEach((item) => item.setAttribute("aria-selected", String(item === button)));
      drawGrid();
    });
    tabs.appendChild(button);
  }
  emojiPicker.replaceChildren(categories, search, grid, gifPanel, tabs);
  drawGrid();
}
attachButton.addEventListener("click", () => {
  attachMenu.hidden = !attachMenu.hidden;
  attachButton.setAttribute("aria-expanded", String(!attachMenu.hidden));
});
document.addEventListener("click", (event) => {
  if (!attachMenu.hidden && !attachMenu.contains(event.target) && event.target !== attachButton) {
    closeAttachMenu();
  }
});
document.getElementById("attach-document").addEventListener("click", () => openFilePicker("document"));
document.getElementById("attach-photo").addEventListener("click", () => openFilePicker("photo"));
document.getElementById("attach-gif").addEventListener("click", () => openFilePicker("gif"));
document.getElementById("attach-camera").addEventListener("click", () => openFilePicker("photo"));
document.getElementById("attach-location").addEventListener("click", attachCurrentLocation);
document.getElementById("attach-contact").addEventListener("click", attachContact);
document.getElementById("attach-poll").addEventListener("click", openPollDialog);
document.getElementById("attach-view-once").addEventListener("click", openViewOncePicker);
const pollDialogEl = document.getElementById("pollDialog");
if (pollDialogEl) {
  document.getElementById("pollAddOption").addEventListener("click", () => {
    const rows = document.getElementById("pollOptions");
    if (rows) addPollOptionRow(rows, "");
  });
  document.getElementById("pollCreate").addEventListener("click", () => {
    void createPollFromDialog();
  });
  document.getElementById("pollCancel").addEventListener("click", () => pollDialogEl.close());
}
cameraShortcut.addEventListener("click", () => openFilePicker("camera"));
emojiToggle.addEventListener("click", () => {
  buildEmojiPicker();
  emojiPicker.hidden = !emojiPicker.hidden;
});
chatOptionsButton.addEventListener("click", () => {
  const collapsed = chatHeading.classList.toggle("filters-collapsed");
  chatOptionsButton.setAttribute("aria-expanded", String(!collapsed));
});
chatCameraButton.addEventListener("click", () => {
  if (!activeStudent && !activeCommunity) {
    showNotice("Open a chat first, then tap the camera to snap and send.");
    return;
  }
  openFilePicker("camera");
});
chatNewButton.addEventListener("click", () => {
  void openNewChatSheet();
});
callsAddButton.addEventListener("click", () => {
  toggleCallsPicker(!callsPicker.classList.contains("open"));
});
for (const button of document.querySelectorAll("[data-calls-action]")) {
  button.addEventListener("click", () => {
    const action = button.dataset.callsAction;
    if (action === "call") {
      toggleCallsPicker(true);
    } else if (action === "favorites") {
      if (!favoriteStudentIds.size) {
        showNotice(translate("No favorite chats yet. Tap a chat in Chats and use the star."));
      }
      toggleCallsPicker(true, true);
    } else if (action === "keypad") {
      syncDial();
      keypadDialog.showModal();
    } else if (action === "schedule") {
      openScheduleDialog();
    }
  });
}
let callWatchCodeShown = "";
async function refreshCallWatchRow() {
  if (!callWatchButton) return;
  const row = callWatchRow(await readCallWatchState(), translate);
  callWatchButton.textContent = row.text;
  callWatchButton.disabled = !row.opens;
  callWatchCodeShown = row.code;
  void showCallWatchCrash();
  return row;
}
async function showCallWatchCrash() {
  if (!callCrashLine) return;
  const line = await readCallWatchCrash();
  if (!line) {
    callCrashLine.hidden = true;
    callCrashLine.textContent = "";
    return;
  }
  callCrashLine.textContent = "".concat(translate("The app stopped on its own once:"), " ").concat(line);
  callCrashLine.hidden = false;
}
callsMenuButton.addEventListener("click", () => {
  callsMenuDialog.showModal();
  void refreshCallWatchRow();
});
if (appBadgeRow && appBadgeButton && appBadgeHint) {
  const hasAppBadge = typeof navigator.setAppBadge === "function";
  const hasBrowserNotifications = !Capacitor.isNativePlatform() && "Notification" in window;
  const canEnableAlerts = hasAppBadge || hasBrowserNotifications;
  appBadgeRow.hidden = !canEnableAlerts;
  appBadgeHint.hidden = !canEnableAlerts;
}
appBadgeButton == null ? void 0 : appBadgeButton.addEventListener("click", async () => {
  if (!("Notification" in window)) return;
  try {
    const permission = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
    if (permission !== "granted") {
      showNotice(translate("Allow notifications to show the unread count on the app icon."), true);
      return;
    }
    if (typeof navigator.setAppBadge === "function") await setMessageBadge(totalUnread());
    showNotice(translate("Message notifications are enabled."));
  } catch (error) {
    console.warn("The app icon unread count could not be enabled:", error);
    showNotice(translate("The app icon unread count could not be enabled."), true);
  }
});
callWatchButton == null ? void 0 : callWatchButton.addEventListener("click", () => {
  void applyCallWatchFix(callWatchCodeShown).then(() => refreshCallWatchRow());
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && (callsMenuDialog == null ? void 0 : callsMenuDialog.open)) {
    void refreshCallWatchRow();
  }
});
clearCallHistoryButton.addEventListener("click", () => {
  if (!currentUser) return;
  clearCallLog(currentUser.id);
  void callWatchClearMissed();
  callsMenuDialog.close();
  renderCallHistory();
  showNotice(translate("Call history cleared."));
});
dialPad.addEventListener("click", (event) => {
  const key = event.target.closest("button[data-digit]");
  if (!key) return;
  dialDisplay.value += key.dataset.digit;
  syncDial();
});
dialDisplay.addEventListener("input", syncDial);
dialCallLink.addEventListener("click", (event) => {
  if (!digitsOnly(dialDisplay.value)) {
    event.preventDefault();
    return;
  }
  if (dialMatch) {
    event.preventDefault();
    startDialCall();
  }
});
dialFindButton.addEventListener("click", inviteByPhone);
scheduleCallSaveButton.addEventListener("click", () => {
  const student = allStudents.find((item) => item.id === scheduleCallContact.value);
  const at = Date.parse(scheduleCallTime.value);
  if (!student) {
    showNotice(translate("Choose a contact to call."), true);
    return;
  }
  if (!Number.isFinite(at) || at <= Date.now()) {
    showNotice(translate("Pick a time in the future."), true);
    return;
  }
  addScheduledCall(currentUser.id, {
    peerId: student.id,
    peerName: studentName(student),
    mode: "voice",
    at
  });
  scheduleCallDialog.close();
  renderCallHistory();
  showNotice("".concat(translate("Call reminder set for"), " ").concat(formatWhen(at), "."));
});
scheduleCallCancelButton.addEventListener("click", () => scheduleCallDialog.close());
newChatCloseButton.addEventListener("click", () => newChatDialog.close());
newChatContactButton.addEventListener("click", () => {
  newChatResult.textContent = translate("Type a name, @username or phone number.");
  newChatSearch.focus();
});
newChatGroupButton.addEventListener("click", () => {
  newChatDialog.close();
  openGroupPicker("create");
});
chatGroupButton.addEventListener("click", () => openGroupPicker("create"));
groupCreateCloseButton.addEventListener("click", () => groupCreateDialog.close());
groupCreateCancelButton.addEventListener("click", () => groupCreateDialog.close());
groupCreateSaveButton.addEventListener("click", () => void submitGroupPicker());
groupNameField.addEventListener("input", renderGroupPicked);
let groupPickerDebounce;
groupMemberSearch.addEventListener("input", () => {
  window.clearTimeout(groupPickerDebounce);
  const value = groupMemberSearch.value;
  groupPickerDebounce = window.setTimeout(() => renderGroupMemberPicker(value), 160);
});
groupInfoCloseButton.addEventListener("click", () => groupInfoDialog.close());
groupInfoRenameButton.addEventListener("click", () => {
  if (activeCommunity) void renameGroup(activeCommunity);
});
groupInfoAddButton.addEventListener("click", () => {
  if (activeCommunity) openGroupPicker("add", activeCommunity);
});
groupInfoLeaveButton.addEventListener("click", () => {
  if (activeCommunity) void leaveGroup(activeCommunity);
});
groupInfoDeleteButton.addEventListener("click", () => {
  if (activeCommunity) void deleteGroup(activeCommunity);
});
elements.chatName.addEventListener("click", () => {
  if (activeCommunity) void openGroupInfo();
});
elements.chatStatus.addEventListener("click", () => {
  if (activeCommunity) void openGroupInfo();
});
let newChatDebounce;
newChatSearch.addEventListener("input", () => {
  window.clearTimeout(newChatDebounce);
  const value = newChatSearch.value;
  newChatDebounce = window.setTimeout(() => renderNewChatSheet(value), 160);
});
window.addEventListener("campus-connect:call-log-updated", () => {
  if (elements.messaging.classList.contains("show-calls")) renderCallHistory();
  if (activeStudent && !activeCommunity) renderMessages(displayedMessages);
});
window.addEventListener("campus-connect:open-chat", (event) => {
  var _a2;
  const peerId2 = (_a2 = event.detail) == null ? void 0 : _a2.peerId;
  if (!peerId2) return;
  const student = allStudents.find((item) => item.id === peerId2);
  if (!student) {
    showNotice(translate("That contact is not on Campus Connect yet."), true);
    return;
  }
  elements.messaging.classList.remove("show-calls");
  setActiveDestination("chats");
  void openConversation(student);
});
buildDialKeys();
async function refresh({ refreshProfiles = false } = {}) {
  if (isRefreshing || !currentUser) return;
  isRefreshing = true;
  try {
    await loadStudentsAndConversations({ refreshProfiles });
    if (activeStudent) refreshChatStatus();
    if (activeChatFilter !== "groups" && elements.search.value.trim().length >= 2) {
      await searchMembers(elements.search.value.trim(), "conversations", ++searchRequestId);
    } else if (callsSearch.value.trim().length >= 2) {
      await searchMembers(callsSearch.value.trim(), "calls", ++searchRequestId);
    }
    if (activeStudent) {
      const { messages, hasMore } = await loadMessages(activeStudent);
      hasOlderMessages = hasMore || displayedMessages.length > messages.length;
      renderMessages(mergeCurrentMessages(messages));
    } else if (activeCommunity) {
      const { messages, hasMore } = await loadCommunityMessages(activeCommunity);
      hasOlderMessages = hasMore || displayedMessages.length > messages.length;
      renderMessages(mergeCurrentMessages(messages));
    }
  } catch (error) {
    console.error("Could not refresh messages:", error);
    showNotice("Could not refresh messages: ".concat(error.message), true);
  } finally {
    isRefreshing = false;
  }
}
async function handleRealtimeMessage(message) {
  var _a2;
  dropLandedSend(message);
  const otherId = message.sender_id === currentUser.id ? message.receiver_id : message.sender_id;
  let student = allStudents.find((profile) => profile.id === otherId);
  if (!student) {
    const { data, error } = await supabase.from("profiles").select("id, username, full_name, course, avatar_url, contact_email, contact_phone, share_email, share_phone").eq("id", otherId).maybeSingle();
    if (error) throw error;
    if (!data) return;
    student = data;
    allStudents.push(student);
  }
  const previous = latestByStudent.get(otherId);
  const latest = !previous || message.created_at > previous.latest.created_at ? message : previous.latest;
  const isIncoming = message.receiver_id === currentUser.id;
  const isOpenConversation = (activeStudent == null ? void 0 : activeStudent.id) === otherId;
  latestByStudent.set(otherId, {
    latest,
    unread: Math.max(0, (previous == null ? void 0 : previous.unread) || 0) + (isIncoming && !isOpenConversation ? 1 : 0)
  });
  renderStudents();
  if (isIncoming && !chatOrganize.isMuted(otherId)) {
    if (typeof navigator.vibrate === "function") {
      try {
        navigator.vibrate(isOpenConversation ? [35, 45, 35] : [90, 60, 90]);
      } catch (e) {
      }
    }
    void playMessageTone({ gentle: isOpenConversation });
  }
  if (isIncoming && !isOpenConversation && document.visibilityState !== "visible" && !chatOrganize.isMuted(otherId)) {
    void notifyIncomingMessage({
      peerId: otherId,
      title: studentName(student),
      body: ((_a2 = message.reply_preview) == null ? void 0 : _a2.story_id) ? "".concat(translate("In reply to your status"), ": ").concat(messageSnippet(message)) : messageSnippet(message),
      unread: totalUnread()
    });
  }
  if (isOpenConversation) {
    if (!displayedMessages.some((existing) => existing.id === message.id)) {
      renderMessages(mergeCurrentMessages([message]));
    }
    latestByStudent.set(otherId, { latest, unread: 0 });
    renderStudents();
    if (isIncoming && navigator.onLine) {
      void supabase.from("messages").update({ is_read: true }).eq("id", message.id).then(({ error }) => {
        if (error) console.warn("The new message could not be marked as read:", error);
      });
    }
  }
}
async function handleRealtimeCommunityMessage(message) {
  applyGroupMessage(message);
  if (message.sender_id !== (currentUser == null ? void 0 : currentUser.id) && groupById(message.community_id) && !chatOrganize.isMuted(message.community_id)) {
    if (typeof navigator.vibrate === "function") {
      try {
        navigator.vibrate((activeCommunity == null ? void 0 : activeCommunity.id) === message.community_id ? [35, 45, 35] : [90, 60, 90]);
      } catch (e) {
      }
    }
    void playMessageTone({ gentle: (activeCommunity == null ? void 0 : activeCommunity.id) === message.community_id });
  }
  if ((activeCommunity == null ? void 0 : activeCommunity.id) !== message.community_id) return;
  const knownSender = allStudents.find((profile) => profile.id === message.sender_id);
  const withAvatar = { ...message, senderAvatar: (knownSender == null ? void 0 : knownSender.avatar_url) || "" };
  if (!displayedMessages.some((existing) => existing.id === message.id)) {
    renderMessages(mergeCurrentMessages([withAvatar]));
  }
  if ((activeCommunity == null ? void 0 : activeCommunity.id) === message.community_id && navigator.onLine) {
    void markGroupRead(supabase, message.community_id);
  }
}
function subscribeToMessageUpdates() {
  if (isServiceRestrictedMode()) return;
  messagesChannel = supabase.channel("campus-messages-".concat(currentUser.id)).on("postgres_changes", {
    event: "INSERT",
    schema: "public",
    table: "messages",
    filter: "receiver_id=eq.".concat(currentUser.id)
  }, ({ new: message }) => {
    void handleRealtimeMessage(message).catch((error) => {
      console.error("Could not process a new message:", error);
    });
  }).on("postgres_changes", {
    event: "INSERT",
    schema: "public",
    table: "messages",
    filter: "sender_id=eq.".concat(currentUser.id)
  }, ({ new: message }) => {
    void handleRealtimeMessage(message).catch((error) => {
      console.error("Could not process a sent message update:", error);
    });
  }).on("postgres_changes", {
    event: "UPDATE",
    schema: "public",
    table: "messages",
    filter: "receiver_id=eq.".concat(currentUser.id)
  }, ({ new: message }) => {
    handleRealtimeMessageEdit(message);
  }).on("postgres_changes", {
    event: "UPDATE",
    schema: "public",
    table: "messages",
    filter: "sender_id=eq.".concat(currentUser.id)
  }, ({ new: message }) => {
    handleRealtimeMessageEdit(message);
  }).on("postgres_changes", {
    event: "INSERT",
    schema: "public",
    table: "community_messages"
  }, ({ new: message }) => {
    void handleRealtimeCommunityMessage(message).catch((error) => {
      console.error("Could not process a community message:", error);
    });
  }).subscribe((status) => {
    const wasConnected = messagesRealtimeConnected;
    messagesRealtimeConnected = status === "SUBSCRIBED";
    if (messagesRealtimeConnected && !wasConnected) void refresh();
  });
}
function stopMessageUpdates() {
  messagesRealtimeConnected = false;
  if (!messagesChannel || !supabase) return;
  void supabase.removeChannel(messagesChannel).catch((error) => {
    console.error("Could not stop message updates:", error);
  });
  messagesChannel = void 0;
}
window.addEventListener("campus-connect:service-restricted", () => {
  stopMessageUpdates();
  showNotice(translate("Showing the chats saved on this phone. Live updates are temporarily unavailable."));
});
window.addEventListener("campus-connect:service-restored", () => {
  if (!currentUser) return;
  showNotice(translate("Connection restored."));
  void loadStudentsAndConversations().then(loadCommunitiesSafely).catch(() => {
  });
  void flushOutbox();
  void refreshOpenConversation();
  if (!callManager) {
    callManager = createCallManager(supabase, currentUser, showNotice);
    renderCallHistory();
    startScheduledCallTimer();
    void refreshNativeMisses();
  }
  void subscribeToMessageUpdates();
  void startCallWatch();
});
async function refreshOpenConversation() {
  if (isServiceRestrictedMode() || isRefreshing || !currentUser || !navigator.onLine || !activeStudent && !activeCommunity) return;
  const student = activeStudent;
  const community = activeCommunity;
  const loadId = conversationLoadId;
  isRefreshing = true;
  try {
    if (student) {
      const { messages, hasMore } = await loadMessages(student);
      if (loadId !== conversationLoadId || (activeStudent == null ? void 0 : activeStudent.id) !== student.id) return;
      hasOlderMessages = hasMore || displayedMessages.length > messages.length;
      renderMessages(mergeCurrentMessages(messages));
    } else {
      const { messages, hasMore } = await loadCommunityMessages(community);
      if (loadId !== conversationLoadId || (activeCommunity == null ? void 0 : activeCommunity.id) !== community.id) return;
      hasOlderMessages = hasMore || displayedMessages.length > messages.length;
      renderMessages(mergeCurrentMessages(messages));
    }
  } catch (error) {
    console.warn("Could not refresh the open conversation:", error);
  } finally {
    isRefreshing = false;
  }
}
function startMessageRefreshTimers() {
  if (!refreshTimer) {
    refreshTimer = window.setInterval(() => {
      if (isServiceRestrictedMode() || !navigator.onLine || document.visibilityState !== "visible") return;
      void updateLastSeen();
      void loadStudentsAndConversations({ refreshProfiles: true }).catch((error) => {
        console.error("Could not refresh student presence:", error);
        showNotice("Could not refresh student presence: ".concat(error.message), true);
      });
    }, REFRESH_INTERVAL_MS);
  }
  if (!messagesPollTimer) {
    messagesPollTimer = window.setInterval(() => {
      if (isServiceRestrictedMode() || !navigator.onLine || document.visibilityState !== "visible") return;
      void refreshOpenConversation();
    }, MESSAGE_POLL_INTERVAL_MS);
  }
}
function renderThemeLabel(dark) {
  elements.themeToggle.textContent = translate(dark ? "☀️ Day Mode" : "🌙 Night Mode");
  elements.themeToggle.setAttribute("aria-pressed", String(dark));
}
function applyTheme() {
  renderThemeLabel(initializeTheme(renderThemeLabel));
}
function toggleTheme() {
  renderThemeLabel(toggleThemeMode());
  if (chatPanel == null ? void 0 : chatPanel.hasAttribute("data-chat-theme")) refreshChatTheme();
  else renderColourSwatches();
}
async function initialize() {
  applyTheme();
  applyAccessMode();
  try {
    ({ supabase } = await __vitePreload(() => import("./supabase-D6o4bOde.js").then((n) => n.h), true ? __vite__mapDeps([4,5,1]) : void 0));
    ({ uploadCampusMedia, validateCampusMedia, prepareImageForUpload } = await __vitePreload(() => import("./media-Bc4h7MV7.js"), true ? __vite__mapDeps([6,7]) : void 0));
    ({ prepareVideoForUpload } = await __vitePreload(() => import("./video-convert-MXT8gnJH.js"), true ? __vite__mapDeps([8,1]) : void 0));
    clearPreloadRetry();
    const boot = await resolveBootUser(supabase);
    if (boot.error && !boot.user && navigator.onLine) throw boot.error;
    currentUser = boot.user;
    applyAccessMode();
    setOfflineBanner(boot.offline);
    if (sendMembersToBulletin(currentUser)) return;
    renderInvitePanel();
    void updateLastSeen();
    const staffRolePromise = loadMyStaffRole().catch(() => {
    });
    staffRolePromise.then(() => {
      void ensureStaffAccess();
    });
    const bottomNav = document.querySelector(".bottom-nav");
    bottomNav.hidden = !currentUser;
    if (!currentUser) {
      if (window.location.hash === "#calls") {
        window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
      }
      showNotice("You need an account to chat.");
      renderEmptyMessage("Sign in to Campus Connect to message your friends.", true);
      elements.conversationList.replaceChildren();
      chatFilterButtons.find((button) => button.dataset.chatFilter === "groups").disabled = true;
      for (const control of elements.communityForm.elements) {
        control.disabled = true;
      }
      elements.communitiesList.textContent = "Sign in to discover or create groups and channels.";
      return;
    }
    appLock == null ? void 0 : appLock.destroy();
    await runUiStep("app lock", async () => {
      appLock = initializeAppLock(
        document.getElementById("biometric-lock-toggle"),
        currentUser.id
      );
    });
    document.getElementById("biometric-lock-toggle").hidden = false;
    const organizePromise = chatOrganize.load().catch((error) => {
      reportPartialLoadFailure("your chat settings", error);
    });
    favoriteStorageKey = "campus-favorite-chats:".concat(currentUser.id);
    try {
      const savedFavorites = JSON.parse(localStorage.getItem(favoriteStorageKey) || "[]");
      if (Array.isArray(savedFavorites) && savedFavorites.every((id) => typeof id === "string")) {
        favoriteStudentIds = new Set(savedFavorites);
      }
    } catch (error) {
      console.error("Could not load favorite chats:", error);
      showNotice("Could not load favorite chats: ".concat(error.message), true);
    }
    pendingChatInviteStorageKey = "campus-pending-chat-invites:".concat(currentUser.id);
    pendingChatInviteIds = /* @__PURE__ */ new Set();
    try {
      const savedInvites = JSON.parse(localStorage.getItem(pendingChatInviteStorageKey) || "[]");
      if (Array.isArray(savedInvites) && savedInvites.every((id) => typeof id === "string")) {
        pendingChatInviteIds = new Set(savedInvites);
      }
    } catch (error) {
      console.error("Could not load pending chat invitations:", error);
      showNotice("Could not load pending chat invitations: ".concat(error.message), true);
    }
    if (window.location.hash === "#calls") {
      elements.messaging.classList.add("show-calls");
      setActiveDestination("calls");
      renderCallHistory();
    }
    startMessageRefreshTimers();
    await runUiStep("conversation list", async () => {
      await loadStudentsAndConversations({
        organizeReady: organizePromise,
        staffReady: staffRolePromise
      });
      refreshChatTheme();
    });
    void loadCommunitiesSafely();
    void flushOutbox();
    void refreshFoundChats();
    void loadNavProfilePhoto();
    applyRequestedChatFilter();
    await runUiStep("calls and live message updates", async () => {
      if (isServiceRestrictedMode()) return;
      await Promise.all([
        (async () => {
          callManager = createCallManager(supabase, currentUser, showNotice);
          renderCallHistory();
          startScheduledCallTimer();
          void refreshNativeMisses();
        })(),
        subscribeToMessageUpdates()
      ]);
    });
    void askNotificationPermission();
    if (!isServiceRestrictedMode()) {
      void startCallWatch();
      void refreshCallWatchRow();
    }
    const openChatForPeer = (peerId2) => {
      if (!/^[0-9a-f-]{36}$/i.test(String(peerId2 || ""))) return;
      const params = new URLSearchParams(window.location.search);
      params.set("chat", peerId2);
      window.history.replaceState(
        {},
        document.title,
        "".concat(window.location.pathname, "?").concat(params.toString())
      );
      void openInvitedChat();
    };
    if (!isServiceRestrictedMode()) void registerPush(supabase, (data) => {
      if ((data == null ? void 0 : data.kind) === "message" && !data.notification_action && document.visibilityState === "visible" && Capacitor.getPlatform() === "ios" && data.from && !activeStudent && !activeCommunity) {
        void notifyIncomingMessage({
          peerId: data.from,
          title: data.title || "Campus Connect",
          body: data.text || translate("You have a new message."),
          unread: totalUnread()
        });
      }
      if (currentUser && !activeStudent && !activeCommunity) {
        void loadStudentsAndConversations().catch(() => {
        });
      }
      if ((data == null ? void 0 : data.kind) === "call") {
        if (peerId) openChatForPeer(peerId);
        if (callManager == null ? void 0 : callManager.hasLiveOffer()) return;
        showNotice(translate("They called while this phone was away from the app. Call them back."), true);
        openChatForPeer(data.from || data.thread);
        return;
      }
      if (!activeStudent && !activeCommunity) openChatForPeer((data == null ? void 0 : data.from) || (data == null ? void 0 : data.thread));
    }).then((result) => {
      void markCallWatchPush(result);
    });
    renderInvitePanel();
    void watchNotificationChatTap(openChatForPeer);
    let wokenCallSaid = false;
    const announceWokenCall = (callId, peerId2) => {
      if (!callId || wokenCallSaid) return;
      const checkCallWake = () => {
        if (!(callManager == null ? void 0 : callManager.heardFromSignaling())) {
          window.setTimeout(checkCallWake, 1500);
          return;
        }
        if (callManager == null ? void 0 : callManager.hasLiveOffer()) return;
        if (callManager == null ? void 0 : callManager.hasPendingAnswerTarget(callId)) {
          window.setTimeout(checkCallWake, 1500);
          return;
        }
        wokenCallSaid = true;
        showNotice(translate("They called while this phone was away from the app. Call them back."), true);
      };
      window.setTimeout(checkCallWake, 5e3);
    };
    const wokenParams = new URLSearchParams(window.location.search);
    announceWokenCall(wokenParams.get("call"), wokenParams.get("peer"));
    const handleNativeLaunchTarget = () => callWatchLaunchTarget().then((woken) => {
      announceWokenCall(woken.callId, woken.peerId);
      if (woken.chatPeerId) openChatForPeer(woken.chatPeerId);
    });
    void handleNativeLaunchTarget();
    void __vitePreload(async () => {
      const { App: App2 } = await import("./supabase-D6o4bOde.js").then((n) => n.g);
      return { App: App2 };
    }, true ? __vite__mapDeps([4,5,1]) : void 0).then(({ App: App2 }) => App2.addListener("appStateChange", ({ isActive }) => {
      if (isActive) void handleNativeLaunchTarget();
    })).catch(() => {
    });
    await runUiStep("chat invitation", async () => {
      await openInvitedChat();
    });
    void updateLastSeen();
  } catch (error) {
    console.error("Could not initialize messaging:", error);
    const reason = error.message || "Could not connect to Campus Connect.";
    showNotice(reason, true);
    renderEmptyMessage("Messaging could not connect: ".concat(reason));
    if (currentUser) {
      void loadStudentsAndConversations().then(loadCommunitiesSafely).catch(() => {
      });
    }
  }
}
window.addEventListener("offline", () => {
  showNotice(translate("You appear to be offline. Showing saved chats and messages."));
  if (currentUser && !activeStudent && !activeCommunity) {
    restoreOfflineChats();
  }
});
window.addEventListener("online", () => {
  if (!currentUser || isServiceRestrictedMode()) return;
  showNotice("");
  void loadStudentsAndConversations().catch(() => {
  });
  if (activeStudent || activeCommunity) {
    void refreshOpenConversation();
  }
  void flushOutbox();
});
elements.search.addEventListener("input", () => {
  if (activeChatFilter === "groups") {
    renderCommunities();
  } else {
    students = allStudents;
    renderStudents();
    const query2 = normalizeMemberSearch(elements.search.value);
    if (query2.length >= 2 || genderSearch.value) {
      scheduleMemberSearch(query2, "conversations");
    } else {
      searchRequestId += 1;
    }
  }
});
document.getElementById("conversation-search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const query2 = normalizeMemberSearch(elements.search.value);
  elements.search.value = query2;
  if (activeChatFilter === "groups") {
    renderCommunities();
  } else if (query2 || genderSearch.value) {
    window.clearTimeout(searchDebounceTimer);
    void searchMembers(query2, "conversations", ++searchRequestId);
  } else {
    searchRequestId += 1;
    students = allStudents;
    renderStudents();
  }
});
genderSearch.addEventListener("change", () => {
  const query2 = normalizeMemberSearch(elements.search.value);
  if (query2.length >= 2 || genderSearch.value) {
    window.clearTimeout(searchDebounceTimer);
    void searchMembers(query2, "conversations", ++searchRequestId);
  } else {
    searchRequestId += 1;
    students = allStudents;
    renderStudents();
  }
});
callsGenderSearch.addEventListener("change", () => {
  const query2 = normalizeMemberSearch(callsSearch.value);
  if (query2.length >= 2 || callsGenderSearch.value) {
    window.clearTimeout(searchDebounceTimer);
    void searchMembers(query2, "calls", ++searchRequestId);
  } else {
    searchRequestId += 1;
    renderCallDirectory(visibleCallContacts());
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && currentUser) {
    void updateLastSeen();
    void refresh({ refreshProfiles: true });
    void flushOutbox();
  }
});
callsSearch.addEventListener("input", () => {
  const query2 = normalizeMemberSearch(callsSearch.value);
  if (query2.length >= 2 || callsGenderSearch.value) {
    scheduleMemberSearch(query2, "calls");
  } else {
    searchRequestId += 1;
    renderCallDirectory(visibleCallContacts());
  }
});
async function selectChatFilter(button) {
  activeChatFilter = button.dataset.chatFilter;
  chatFilterButtons.forEach((filterButton) => {
    filterButton.setAttribute(
      "aria-pressed",
      String(filterButton === button)
    );
  });
  const showGroups = activeChatFilter === "groups";
  elements.communityPanel.classList.toggle("hidden", !showGroups);
  elements.search.placeholder = translate(showGroups ? "Search groups and channels..." : "Search members and universities...");
  elements.search.setAttribute("aria-label", translate(showGroups ? "Search groups and channels" : "Search members by name, username, or university."));
  elements.search.value = "";
  searchRequestId += 1;
  students = allStudents;
  renderStudents();
  if (showGroups) {
    try {
      await loadCommunities();
    } catch (error) {
      console.error("Could not load groups and channels:", error);
      elements.communityNotice.textContent = "Could not load communities: ".concat(error.message);
      elements.communityNotice.classList.add("error");
    }
  }
}
chatFilterButtons.forEach((button) => {
  button.addEventListener("click", () => selectChatFilter(button));
});
function applyRequestedChatFilter() {
  const params = new URLSearchParams(window.location.search);
  const wanted = params.get("filter");
  const button = chatFilterButtons.find((item) => item.dataset.chatFilter === wanted);
  if (!button || wanted === "all") return;
  params.delete("filter");
  const query2 = params.toString();
  window.history.replaceState({}, document.title, "".concat(window.location.pathname).concat(query2 ? "?".concat(query2) : ""));
  void selectChatFilter(button);
}
document.addEventListener("campus-connect:language-change", () => {
  applyTheme();
  renderStudents();
  renderCommunities();
  renderCallDirectory(allStudents);
});
elements.communityForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.getElementById("community-name").value.trim();
  const description = document.getElementById("community-description").value.trim();
  const kind = document.getElementById("community-kind").value;
  const button = document.getElementById("create-community-button");
  if (name.length < 3 || name.length > 80 || description.length > 500) {
    elements.communityNotice.textContent = "Names must be 3–80 characters and descriptions no longer than 500.";
    elements.communityNotice.classList.add("error");
    return;
  }
  button.disabled = true;
  elements.communityNotice.classList.remove("error");
  elements.communityNotice.textContent = "Creating...";
  try {
    const { data: communityId, error } = await supabase.rpc("create_community", {
      p_name: name,
      p_description: description,
      p_kind: kind
    });
    if (error) throw error;
    elements.communityForm.reset();
    await loadCommunities();
    const created = communities.find((community) => community.id === communityId);
    if (!created) throw new Error("Community was created but is not visible. Refresh and try again.");
    elements.communityNotice.textContent = "Community created.";
    await openCommunity(created);
  } catch (error) {
    console.error("Could not create community:", error);
    elements.communityNotice.textContent = "Could not create community: ".concat(error.message);
    elements.communityNotice.classList.add("error");
  } finally {
    button.disabled = false;
  }
});
elements.communitiesList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const community = communities.find((item) => item.id === button.dataset.id);
  if (!community) return;
  button.disabled = true;
  elements.communityNotice.classList.remove("error");
  try {
    if (button.dataset.action === "join") {
      const { error } = await supabase.from("community_members").insert({
        community_id: community.id,
        user_id: currentUser.id,
        role: "member"
      });
      if (error) throw error;
      await loadCommunities();
      await openCommunity(community);
    } else if (button.dataset.action === "leave") {
      const { error } = await supabase.from("community_members").delete().eq("community_id", community.id).eq("user_id", currentUser.id);
      if (error) throw error;
      if ((activeCommunity == null ? void 0 : activeCommunity.id) === community.id) {
        activeCommunity = null;
        elements.messaging.classList.remove("chat-open");
        renderEmptyMessage("You left this community.");
      }
      await loadCommunities();
    } else {
      await openCommunity(community);
    }
  } catch (error) {
    console.error("Could not update community membership:", error);
    elements.communityNotice.textContent = "Could not update this community: ".concat(error.message);
    elements.communityNotice.classList.add("error");
  } finally {
    button.disabled = false;
  }
});
callsSearch == null ? void 0 : callsSearch.addEventListener("input", () => {
  renderCallDirectory(allStudents);
});
document.getElementById("calls-search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const query2 = normalizeMemberSearch(callsSearch.value);
  callsSearch.value = query2;
  if (query2 || genderSearch.value) {
    window.clearTimeout(searchDebounceTimer);
    void searchMembers(query2, "calls", ++searchRequestId);
  } else {
    searchRequestId += 1;
    renderCallDirectory(visibleCallContacts());
  }
});
document.querySelector('[data-destination="calls"]').addEventListener("click", () => {
  if (!currentUser) {
    window.location.assign("/");
    return;
  }
  elements.messaging.classList.remove("chat-open");
  elements.messaging.classList.add("show-calls");
  setActiveDestination("calls");
  renderCallHistory();
  if (callsPicker.classList.contains("open")) renderCallDirectory(visibleCallContacts());
});
document.querySelectorAll(".bottom-nav [data-destination]").forEach((link) => {
  link.addEventListener("click", () => {
    if (link.dataset.destination !== "calls") {
      setActiveDestination(link.dataset.destination);
    }
  });
});
function setActiveDestination(destination) {
  document.querySelectorAll(".bottom-nav [data-destination]").forEach((link) => {
    const active = link.dataset.destination === destination;
    link.classList.toggle("active", active);
    if (link.tagName === "A") {
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    } else {
      link.setAttribute("aria-pressed", String(active));
    }
  });
}
elements.messageForm.addEventListener("submit", sendMessage);
blockChatMemberButton.addEventListener("click", () => {
  if (activeStudent) void toggleBlock(activeStudent);
});
startRecordingButton.addEventListener("click", (event) => {
  event.preventDefault();
  if (startRecordingButton.disabled || mediaRecorder) return;
  void startVoiceRecording();
});
startRecordingButton.addEventListener("contextmenu", (event) => event.preventDefault());
recPlay.addEventListener("click", () => {
  if (voiceRecorderMode === "recording") stopVoiceRecording();
  else if (voiceRecorderMode === "review") toggleVoicePreview();
});
sendVoiceButton.addEventListener("click", () => {
  if (voiceRecorderMode === "recording") stopVoiceRecording();
  else elements.messageForm.requestSubmit();
});
discardVoiceButton.addEventListener("click", discardVoiceRecording);
document.getElementById("close-member-profile").addEventListener("click", () => {
  memberProfileDialog.close();
});
messageMemberProfileButton.addEventListener("click", async () => {
  if (!memberProfileStudent) return;
  const student = memberProfileStudent;
  memberProfileDialog.close();
  await openConversation(student);
});
copyInviteLinkButton.addEventListener("click", () => {
  void copyLink(buildInviteUrl(currentUser == null ? void 0 : currentUser.username));
});
shareInviteLinkButton.addEventListener("click", () => {
  void shareMyInvite(currentUser == null ? void 0 : currentUser.username).catch((error) => {
    console.error("Could not share the invite link:", error);
    showNotice("Could not share your invite link: ".concat(error.message), true);
  });
});
invitePanel.addEventListener("toggle", () => {
  if (!invitePanel.open || !currentUser || inviteQrContainer.childElementCount) return;
  void renderInviteQr(inviteQrContainer, buildInviteUrl(currentUser.username));
});
elements.messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    elements.messageForm.requestSubmit();
  }
});
elements.messageInput.addEventListener("input", () => {
  elements.messageInput.style.height = "auto";
  elements.messageInput.style.height = "".concat(Math.min(elements.messageInput.scrollHeight, 130), "px");
  if (elements.messageInput.value.trim()) chatActivity == null ? void 0 : chatActivity.noteTyping();
  syncComposer();
});
elements.mediaInput.addEventListener("change", () => {
  const selectedFiles = Array.from(elements.mediaInput.files || []);
  const file = selectedFiles[0];
  if (!pendingViewOnce && selectedFiles.length > 1) {
    showNotice("".concat(selectedFiles.length, " photos/videos selected. Tap send to share them."));
  }
  if (pendingViewOnce && file) {
    const allowed = file.type.startsWith("image/") || file.type.startsWith("video/") || isImageUrl(file.name) || isVideoUrl(file.name);
    if (!allowed) {
      pendingViewOnce = false;
      elements.mediaInput.value = "";
      showNotice(translate("View-once media must be a photo or video."), true);
    } else {
      showNotice(translate(file.type.startsWith("video/") ? "Video set to view once" : "Photo set to view once"));
    }
  }
  syncComposer();
});
elements.mediaInput.addEventListener("cancel", () => {
  pendingViewOnce = false;
  syncComposer();
});
(_a = document.getElementById("viewOncePendingCancel")) == null ? void 0 : _a.addEventListener("click", () => {
  pendingViewOnce = false;
  elements.mediaInput.value = "";
  syncComposer();
});
document.getElementById("back-button").addEventListener("click", () => {
  elements.messaging.classList.remove("chat-open");
});
elements.themeToggle.addEventListener("click", toggleTheme);
document.getElementById("logout-button").addEventListener("click", async () => {
  if (!supabase) {
    window.location.assign("/");
    return;
  }
  await forgetPush(supabase);
  await stopCallWatch();
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error("Could not sign out:", error);
    showNotice("Could not sign out: ".concat(error.message), true);
    return;
  }
  forgetOfflineUser();
  clearUserChatCache(currentUser == null ? void 0 : currentUser.id);
  clearUserChatFlags(currentUser == null ? void 0 : currentUser.id);
  clearUserChatTheme(currentUser == null ? void 0 : currentUser.id);
  clearChatTheme(chatPanel);
  void clearUserSnapshots(currentUser == null ? void 0 : currentUser.id);
  currentUser = null;
  callManager == null ? void 0 : callManager.dispose();
  stopMessageUpdates();
  appLock == null ? void 0 : appLock.destroy();
  appLock = null;
  window.location.assign("/");
});
window.addEventListener("beforeunload", () => {
  window.clearInterval(refreshTimer);
  window.clearInterval(messagesPollTimer);
  window.clearInterval(recordingTimer);
  callManager == null ? void 0 : callManager.dispose();
  stopMessageUpdates();
});
initialize();

const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-BUqFeB5u.js","assets/supabase-D6o4bOde.js","assets/index-1ExBtk0x.js","assets/preload-helper-BsroaPdf.js","assets/chat-organize-bRdRge5-.js","assets/offline-banner-WF-gBRW1.js","assets/offline-banner-Bag5Wzp0.css","assets/profile-identity-DicoBvRH.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./preload-helper-BsroaPdf.js";
import { a as registerPlugin } from "./supabase-D6o4bOde.js";
import "./index-1ExBtk0x.js";
var Importance;
(function(Importance2) {
  Importance2[Importance2["Min"] = 1] = "Min";
  Importance2[Importance2["Low"] = 2] = "Low";
  Importance2[Importance2["Default"] = 3] = "Default";
  Importance2[Importance2["High"] = 4] = "High";
  Importance2[Importance2["Max"] = 5] = "Max";
})(Importance || (Importance = {}));
var Visibility;
(function(Visibility2) {
  Visibility2[Visibility2["Secret"] = -1] = "Secret";
  Visibility2[Visibility2["Private"] = 0] = "Private";
  Visibility2[Visibility2["Public"] = 1] = "Public";
})(Visibility || (Visibility = {}));
const FirebaseMessaging = registerPlugin("FirebaseMessaging", {
  web: () => __vitePreload(() => import("./web-BUqFeB5u.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7]) : void 0).then((m) => new m.FirebaseMessagingWeb())
});
export {
  FirebaseMessaging,
  Importance,
  Visibility
};

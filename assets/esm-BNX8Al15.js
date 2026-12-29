const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-CsBNYWHr.js","assets/supabase-D6o4bOde.js","assets/index-1ExBtk0x.js","assets/preload-helper-BsroaPdf.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./preload-helper-BsroaPdf.js";
import { a as registerPlugin } from "./supabase-D6o4bOde.js";
import "./index-1ExBtk0x.js";
var Weekday;
(function(Weekday2) {
  Weekday2[Weekday2["Sunday"] = 1] = "Sunday";
  Weekday2[Weekday2["Monday"] = 2] = "Monday";
  Weekday2[Weekday2["Tuesday"] = 3] = "Tuesday";
  Weekday2[Weekday2["Wednesday"] = 4] = "Wednesday";
  Weekday2[Weekday2["Thursday"] = 5] = "Thursday";
  Weekday2[Weekday2["Friday"] = 6] = "Friday";
  Weekday2[Weekday2["Saturday"] = 7] = "Saturday";
})(Weekday || (Weekday = {}));
const LocalNotifications = registerPlugin("LocalNotifications", {
  web: () => __vitePreload(() => import("./web-CsBNYWHr.js"), true ? __vite__mapDeps([0,1,2,3]) : void 0).then((m) => new m.LocalNotificationsWeb())
});
export {
  LocalNotifications,
  Weekday
};

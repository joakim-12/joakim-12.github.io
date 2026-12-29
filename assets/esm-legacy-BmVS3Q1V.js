;
(function () {
  System.register(['./preload-helper-legacy-BE8yj2ir.js', './supabase-legacy-BcOfJ_FC.js', './index-legacy-CypF8kLE.js'], function (exports, module) {
    'use strict';

    var __vitePreload, registerPlugin;
    return {
      setters: [module => {
        __vitePreload = module._;
      }, module => {
        registerPlugin = module.a;
      }, null],
      execute: function execute() {
        /// <reference types="@capacitor/cli" />
        /**
         * Day of the week. Used for scheduling notifications on a particular weekday.
         */
        var Weekday;
        exports("Weekday", Weekday);
        (function (Weekday) {
          Weekday[Weekday["Sunday"] = 1] = "Sunday";
          Weekday[Weekday["Monday"] = 2] = "Monday";
          Weekday[Weekday["Tuesday"] = 3] = "Tuesday";
          Weekday[Weekday["Wednesday"] = 4] = "Wednesday";
          Weekday[Weekday["Thursday"] = 5] = "Thursday";
          Weekday[Weekday["Friday"] = 6] = "Friday";
          Weekday[Weekday["Saturday"] = 7] = "Saturday";
        })(Weekday || exports("Weekday", Weekday = {}));
        var LocalNotifications = exports("LocalNotifications", registerPlugin('LocalNotifications', {
          web: () => __vitePreload(() => module.import('./web-legacy-DNU_VKBe.js'), false              ? __VITE_PRELOAD__ : void 0).then(m => new m.LocalNotificationsWeb())
        }));
      }
    };
  });
})();

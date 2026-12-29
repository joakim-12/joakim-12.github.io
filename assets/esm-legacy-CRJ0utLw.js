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
         * The importance level.
         *
         * For more details, see the [Android Developer Docs](https://developer.android.com/reference/android/app/NotificationManager#IMPORTANCE_DEFAULT)
         *
         * @since 1.4.0
         */
        var Importance;
        exports("Importance", Importance);
        (function (Importance) {
          /**
           * @since 1.4.0
           */
          Importance[Importance["Min"] = 1] = "Min";
          /**
           * @since 1.4.0
           */
          Importance[Importance["Low"] = 2] = "Low";
          /**
           * @since 1.4.0
           */
          Importance[Importance["Default"] = 3] = "Default";
          /**
           * @since 1.4.0
           */
          Importance[Importance["High"] = 4] = "High";
          /**
           * @since 1.4.0
           */
          Importance[Importance["Max"] = 5] = "Max";
        })(Importance || exports("Importance", Importance = {}));
        /**
         * The notification visibility.
         *
         * For more details, see the [Android Developer Docs](https://developer.android.com/reference/androidx/core/app/NotificationCompat#VISIBILITY_PRIVATE())
         *
         * @since 1.4.0
         */
        var Visibility;
        exports("Visibility", Visibility);
        (function (Visibility) {
          /**
           * @since 1.4.0
           */
          Visibility[Visibility["Secret"] = -1] = "Secret";
          /**
           * @since 1.4.0
           */
          Visibility[Visibility["Private"] = 0] = "Private";
          /**
           * @since 1.4.0
           */
          Visibility[Visibility["Public"] = 1] = "Public";
        })(Visibility || exports("Visibility", Visibility = {}));
        var FirebaseMessaging = exports("FirebaseMessaging", registerPlugin('FirebaseMessaging', {
          web: () => __vitePreload(() => module.import('./web-legacy-Bf-sIQd9.js'), false              ? __VITE_PRELOAD__ : void 0).then(m => new m.FirebaseMessagingWeb())
        }));
      }
    };
  });
})();

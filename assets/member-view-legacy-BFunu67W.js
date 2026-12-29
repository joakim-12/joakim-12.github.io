;
(function () {
  System.register([], function (exports, module) {
    'use strict';

    return {
      execute: function execute() {
        exports("s", sendMembersToBulletin);

        /* Accounts outside the university (parents, relatives, friends) are readers.
           Their only screen is the bulletin on the home page, so the campus pages hand
           the browser straight back instead of showing empty tabs. */

        function sendMembersToBulletin(user) {
          var _user$user_metadata;
          if (String((user === null || user === void 0 || (_user$user_metadata = user.user_metadata) === null || _user$user_metadata === void 0 ? void 0 : _user$user_metadata.account_kind) || "").toLowerCase() !== "member") return false;
          window.location.replace("/#bulletin");
          return true;
        }
      }
    };
  });
})();

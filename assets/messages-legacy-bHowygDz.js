;
(function () {
  System.register(['./modulepreload-polyfill-legacy-DbynL9wD.js', './preload-helper-legacy-BE8yj2ir.js'], function (exports, module) {
    'use strict';

    var __vitePreload;
    return {
      setters: [null, module => {
        __vitePreload = module._;
      }],
      execute: function execute() {
        // Keep the original Campus Connect discussion screen in the Chats tab.
        void __vitePreload(() => module.import('./messages-legacy-BIwf4JVv.js'), false              ? __VITE_PRELOAD__ : void 0);
      }
    };
  });
})();

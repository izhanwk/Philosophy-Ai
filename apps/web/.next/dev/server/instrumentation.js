"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "instrumentation";
exports.ids = ["instrumentation"];
exports.modules = {

/***/ "(instrument)/./instrumentation.ts":
/*!****************************!*\
  !*** ./instrumentation.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   register: () => (/* binding */ register)\n/* harmony export */ });\nasync function register() {\n    if (true) {\n        const { getDefaultAutoSelectFamilyAttemptTimeout, setDefaultAutoSelectFamilyAttemptTimeout } = await Promise.resolve(/*! import() */).then(__webpack_require__.t.bind(__webpack_require__, /*! node:net */ \"node:net\", 23));\n        // Node 22's 250 ms default can abandon a working IPv4 connection before\n        // it completes, then fail on unavailable IPv6 (including Google OAuth).\n        // Keep both address families enabled and preserve a larger operator setting.\n        if (getDefaultAutoSelectFamilyAttemptTimeout() < 3000) {\n            setDefaultAutoSelectFamilyAttemptTimeout(3000);\n        }\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGluc3RydW1lbnQpLy4vaW5zdHJ1bWVudGF0aW9uLnRzIiwibWFwcGluZ3MiOiI7Ozs7QUFBTyxlQUFlQTtJQUNwQixJQUFJQyxJQUFxQyxFQUFFO1FBQ3pDLE1BQU0sRUFDSkcsd0NBQXdDLEVBQ3hDQyx3Q0FBd0MsRUFDekMsR0FBRyxNQUFNLHNIQUFrQjtRQUU1Qix3RUFBd0U7UUFDeEUsd0VBQXdFO1FBQ3hFLDZFQUE2RTtRQUM3RSxJQUFJRCw2Q0FBNkMsTUFBTTtZQUNyREMseUNBQXlDO1FBQzNDO0lBQ0Y7QUFDRiIsInNvdXJjZXMiOlsiL2hvbWUvaXpoYW4td2FzZWVtL0RvY3VtZW50cy9QaGlsb3NvcGh5L1BoaWxvc29waHktQWktMi4wL2FwcHMvd2ViL2luc3RydW1lbnRhdGlvbi50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVnaXN0ZXIoKSB7XG4gIGlmIChwcm9jZXNzLmVudi5ORVhUX1JVTlRJTUUgPT09IFwibm9kZWpzXCIpIHtcbiAgICBjb25zdCB7XG4gICAgICBnZXREZWZhdWx0QXV0b1NlbGVjdEZhbWlseUF0dGVtcHRUaW1lb3V0LFxuICAgICAgc2V0RGVmYXVsdEF1dG9TZWxlY3RGYW1pbHlBdHRlbXB0VGltZW91dCxcbiAgICB9ID0gYXdhaXQgaW1wb3J0KFwibm9kZTpuZXRcIik7XG5cbiAgICAvLyBOb2RlIDIyJ3MgMjUwIG1zIGRlZmF1bHQgY2FuIGFiYW5kb24gYSB3b3JraW5nIElQdjQgY29ubmVjdGlvbiBiZWZvcmVcbiAgICAvLyBpdCBjb21wbGV0ZXMsIHRoZW4gZmFpbCBvbiB1bmF2YWlsYWJsZSBJUHY2IChpbmNsdWRpbmcgR29vZ2xlIE9BdXRoKS5cbiAgICAvLyBLZWVwIGJvdGggYWRkcmVzcyBmYW1pbGllcyBlbmFibGVkIGFuZCBwcmVzZXJ2ZSBhIGxhcmdlciBvcGVyYXRvciBzZXR0aW5nLlxuICAgIGlmIChnZXREZWZhdWx0QXV0b1NlbGVjdEZhbWlseUF0dGVtcHRUaW1lb3V0KCkgPCAzMDAwKSB7XG4gICAgICBzZXREZWZhdWx0QXV0b1NlbGVjdEZhbWlseUF0dGVtcHRUaW1lb3V0KDMwMDApO1xuICAgIH1cbiAgfVxufVxuIl0sIm5hbWVzIjpbInJlZ2lzdGVyIiwicHJvY2VzcyIsImVudiIsIk5FWFRfUlVOVElNRSIsImdldERlZmF1bHRBdXRvU2VsZWN0RmFtaWx5QXR0ZW1wdFRpbWVvdXQiLCJzZXREZWZhdWx0QXV0b1NlbGVjdEZhbWlseUF0dGVtcHRUaW1lb3V0Il0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(instrument)/./instrumentation.ts\n");

/***/ }),

/***/ "node:net":
/*!***************************!*\
  !*** external "node:net" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("node:net");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("./webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(instrument)/./instrumentation.ts"));
module.exports = __webpack_exports__;

})();
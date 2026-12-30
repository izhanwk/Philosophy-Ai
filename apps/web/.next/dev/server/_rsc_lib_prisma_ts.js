"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "_rsc_lib_prisma_ts";
exports.ids = ["_rsc_lib_prisma_ts"];
exports.modules = {

/***/ "(rsc)/../../packages/database/src/index.ts":
/*!********************************************!*\
  !*** ../../packages/database/src/index.ts ***!
  \********************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Prisma: () => (/* binding */ Prisma)\n/* harmony export */ });\n/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @prisma/client */ \"@prisma/client\");\n/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_prisma_client__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _prisma_adapter_pg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @prisma/adapter-pg */ \"(rsc)/../../node_modules/@prisma/adapter-pg/dist/index.mjs\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_prisma_adapter_pg__WEBPACK_IMPORTED_MODULE_1__]);\n_prisma_adapter_pg__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\nconst globalPrisma = globalThis;\nconst adapter = new _prisma_adapter_pg__WEBPACK_IMPORTED_MODULE_1__.PrismaPg({\n    connectionString: process.env.DATABASE_URL\n});\nconst Prisma = globalPrisma.prisma ?? new _prisma_client__WEBPACK_IMPORTED_MODULE_0__.PrismaClient({\n    adapter,\n    log: [\n        \"query\"\n    ]\n});\nif (true) {\n    globalPrisma.prisma = Prisma;\n}\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi4vLi4vcGFja2FnZXMvZGF0YWJhc2Uvc3JjL2luZGV4LnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7QUFBOEM7QUFDQTtBQUU5QyxNQUFNRSxlQUFlQztBQUlyQixNQUFNQyxVQUFVLElBQUlILHdEQUFRQSxDQUFDO0lBQzNCSSxrQkFBa0JDLFFBQVFDLEdBQUcsQ0FBQ0MsWUFBWTtBQUM1QztBQUVPLE1BQU1DLFNBQ1hQLGFBQWFRLE1BQU0sSUFDbkIsSUFBSVYsd0RBQVlBLENBQUM7SUFDZkk7SUFDQU8sS0FBSztRQUFDO0tBQVE7QUFDaEIsR0FBRztBQUVMLElBQUlMLElBQXFDLEVBQUU7SUFDekNKLGFBQWFRLE1BQU0sR0FBR0Q7QUFDeEIiLCJzb3VyY2VzIjpbIi9ob21lL2l6aGFuLXdhc2VlbS9Eb2N1bWVudHMvUGhpbG9zb3BoeS9QaGlsb3NvcGh5LUFpLTIuMC9wYWNrYWdlcy9kYXRhYmFzZS9zcmMvaW5kZXgudHMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgUHJpc21hQ2xpZW50IH0gZnJvbSBcIkBwcmlzbWEvY2xpZW50XCI7XG5pbXBvcnQgeyBQcmlzbWFQZyB9IGZyb20gXCJAcHJpc21hL2FkYXB0ZXItcGdcIjtcblxuY29uc3QgZ2xvYmFsUHJpc21hID0gZ2xvYmFsVGhpcyBhcyB1bmtub3duIGFzIHtcbiAgcHJpc21hOiBQcmlzbWFDbGllbnQgfCB1bmRlZmluZWQ7XG59O1xuXG5jb25zdCBhZGFwdGVyID0gbmV3IFByaXNtYVBnKHtcbiAgY29ubmVjdGlvblN0cmluZzogcHJvY2Vzcy5lbnYuREFUQUJBU0VfVVJMLFxufSk7XG5cbmV4cG9ydCBjb25zdCBQcmlzbWEgPVxuICBnbG9iYWxQcmlzbWEucHJpc21hID8/XG4gIG5ldyBQcmlzbWFDbGllbnQoe1xuICAgIGFkYXB0ZXIsXG4gICAgbG9nOiBbXCJxdWVyeVwiXSxcbiAgfSk7XG5cbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIHtcbiAgZ2xvYmFsUHJpc21hLnByaXNtYSA9IFByaXNtYTtcbn1cbiJdLCJuYW1lcyI6WyJQcmlzbWFDbGllbnQiLCJQcmlzbWFQZyIsImdsb2JhbFByaXNtYSIsImdsb2JhbFRoaXMiLCJhZGFwdGVyIiwiY29ubmVjdGlvblN0cmluZyIsInByb2Nlc3MiLCJlbnYiLCJEQVRBQkFTRV9VUkwiLCJQcmlzbWEiLCJwcmlzbWEiLCJsb2ciXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/../../packages/database/src/index.ts\n");

/***/ }),

/***/ "(rsc)/./lib/prisma.ts":
/*!***********************!*\
  !*** ./lib/prisma.ts ***!
  \***********************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Prisma: () => (/* reexport safe */ _philosophy_database__WEBPACK_IMPORTED_MODULE_0__.Prisma)\n/* harmony export */ });\n/* harmony import */ var _philosophy_database__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @philosophy/database */ \"(rsc)/../../packages/database/src/index.ts\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_philosophy_database__WEBPACK_IMPORTED_MODULE_0__]);\n_philosophy_database__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvcHJpc21hLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7O0FBQThDIiwic291cmNlcyI6WyIvaG9tZS9pemhhbi13YXNlZW0vRG9jdW1lbnRzL1BoaWxvc29waHkvUGhpbG9zb3BoeS1BaS0yLjAvYXBwcy93ZWIvbGliL3ByaXNtYS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgeyBQcmlzbWEgfSBmcm9tIFwiQHBoaWxvc29waHkvZGF0YWJhc2VcIjtcbiJdLCJuYW1lcyI6WyJQcmlzbWEiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/prisma.ts\n");

/***/ })

};
;
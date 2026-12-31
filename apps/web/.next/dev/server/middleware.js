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
exports.id = "proxy";
exports.ids = ["proxy"];
exports.modules = {

/***/ "(middleware)/../../node_modules/next/dist/build/webpack/loaders/next-middleware-loader.js?absolutePagePath=%2Fhome%2Fizhan-waseem%2FDocuments%2FPhilosophy%2FPhilosophy-Ai-2.0%2Fapps%2Fweb%2Fproxy.ts&page=%2Fproxy&rootDir=%2Fhome%2Fizhan-waseem%2FDocuments%2FPhilosophy%2FPhilosophy-Ai-2.0%2Fapps%2Fweb&matchers=&preferredRegion=&middlewareConfig=e30%3D!":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../node_modules/next/dist/build/webpack/loaders/next-middleware-loader.js?absolutePagePath=%2Fhome%2Fizhan-waseem%2FDocuments%2FPhilosophy%2FPhilosophy-Ai-2.0%2Fapps%2Fweb%2Fproxy.ts&page=%2Fproxy&rootDir=%2Fhome%2Fizhan-waseem%2FDocuments%2FPhilosophy%2FPhilosophy-Ai-2.0%2Fapps%2Fweb&matchers=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__),\n/* harmony export */   handler: () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var next_dist_build_adapter_setup_node_env_external__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/build/adapter/setup-node-env.external */ \"next/dist/build/adapter/setup-node-env.external\");\n/* harmony import */ var next_dist_build_adapter_setup_node_env_external__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_build_adapter_setup_node_env_external__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_web_globals__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/web/globals */ \"(middleware)/../../node_modules/next/dist/server/web/globals.js\");\n/* harmony import */ var next_dist_server_web_globals__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_web_globals__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var next_dist_server_web_adapter__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/web/adapter */ \"(middleware)/../../node_modules/next/dist/server/web/adapter.js\");\n/* harmony import */ var next_dist_server_web_adapter__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_web_adapter__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var next_dist_server_lib_incremental_cache__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! next/dist/server/lib/incremental-cache */ \"(middleware)/../../node_modules/next/dist/server/lib/incremental-cache/index.js\");\n/* harmony import */ var next_dist_server_lib_incremental_cache__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_incremental_cache__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _proxy_ts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./proxy.ts */ \"(middleware)/./proxy.ts\");\n/* harmony import */ var next_dist_client_components_is_next_router_error__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! next/dist/client/components/is-next-router-error */ \"(middleware)/../../node_modules/next/dist/client/components/is-next-router-error.js\");\n/* harmony import */ var next_dist_client_components_is_next_router_error__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(next_dist_client_components_is_next_router_error__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! next/dist/server/web/utils */ \"(middleware)/../../node_modules/next/dist/server/web/utils.js\");\n/* harmony import */ var next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_6__);\n\n\n\n\nconst incrementalCacheHandler = null\n// Import the userland code.\n;\n\n\n\nconst mod = {\n    ..._proxy_ts__WEBPACK_IMPORTED_MODULE_4__\n};\nconst page = \"/proxy\";\nconst isProxy = page === '/proxy' || page === '/src/proxy';\nconst handlerUserland = (isProxy ? mod.proxy : mod.middleware) || mod.default;\nclass ProxyMissingExportError extends Error {\n    constructor(message){\n        super(message);\n        // Stack isn't useful here, remove it considering it spams logs during development.\n        this.stack = '';\n    }\n}\n// TODO: This spams logs during development. Find a better way to handle this.\n// Removing this will spam \"fn is not a function\" logs which is worse.\nif (typeof handlerUserland !== 'function') {\n    throw new ProxyMissingExportError(`The ${isProxy ? 'Proxy' : 'Middleware'} file \"${page}\" must export a function named \\`${isProxy ? 'proxy' : 'middleware'}\\` or a default function.`);\n}\n// Proxy will only sent out the FetchEvent to next server,\n// so load instrumentation module here and track the error inside proxy module.\nfunction errorHandledHandler(fn) {\n    return async (...args)=>{\n        try {\n            return await fn(...args);\n        } catch (err) {\n            // In development, error the navigation API usage in runtime,\n            // since it's not allowed to be used in proxy as it's outside of react component tree.\n            if (true) {\n                if ((0,next_dist_client_components_is_next_router_error__WEBPACK_IMPORTED_MODULE_5__.isNextRouterError)(err)) {\n                    err.message = `Next.js navigation API is not allowed to be used in ${isProxy ? 'Proxy' : 'Middleware'}.`;\n                    throw err;\n                }\n            }\n            const req = args[0];\n            const url = new URL(req.url);\n            const resource = url.pathname + url.search;\n            await (0,next_dist_server_web_globals__WEBPACK_IMPORTED_MODULE_1__.edgeInstrumentationOnRequestError)(err, {\n                path: resource,\n                method: req.method,\n                headers: Object.fromEntries(req.headers.entries())\n            }, {\n                routerKind: 'Pages Router',\n                routePath: '/proxy',\n                routeType: 'proxy',\n                revalidateReason: undefined\n            });\n            throw err;\n        }\n    };\n}\nconst internalHandler = async (opts)=>{\n    let emitInstrumentationSpans;\n    let requestStartTime;\n    if (true) {\n        var _opts_request_requestMeta, _opts_request_requestMeta1;\n        // This mirrors what `RouteModule#prepare` does for routes\n        // edge runtime handles loading instrumentation at the edge adapter level\n        requestStartTime = performance.timeOrigin + performance.now();\n        const { join, relative } = __webpack_require__(/*! node:path */ \"node:path\");\n        const { ensureInstrumentationRegisteredWithDeferredSpans } = __webpack_require__(/*! next/dist/server/lib/router-utils/instrumentation-globals.external */ \"next/dist/server/lib/router-utils/instrumentation-globals.external\");\n        const absoluteProjectDir = join(/* turbopackIgnore: true */ process.cwd(), ((_opts_request_requestMeta = opts.request.requestMeta) == null ? void 0 : _opts_request_requestMeta.relativeProjectDir) || '');\n        const absoluteDistDir = (_opts_request_requestMeta1 = opts.request.requestMeta) == null ? void 0 : _opts_request_requestMeta1.distDir;\n        const distDir = absoluteDistDir ? relative(absoluteProjectDir, absoluteDistDir) : '.next';\n        // When this request registers `instrumentation.ts`, the adapter emits its\n        // lifecycle spans inside the middleware span.\n        emitInstrumentationSpans = await ensureInstrumentationRegisteredWithDeferredSpans(absoluteProjectDir, distDir);\n    }\n    try {\n        return await (0,next_dist_server_web_adapter__WEBPACK_IMPORTED_MODULE_2__.adapter)({\n            ...opts,\n            IncrementalCache: next_dist_server_lib_incremental_cache__WEBPACK_IMPORTED_MODULE_3__.IncrementalCache,\n            incrementalCacheHandler,\n            page,\n            handler: errorHandledHandler(handlerUserland),\n            emitInstrumentationSpans,\n            requestStartTime\n        });\n    } catch (err) {\n        // The adapter can throw before it runs the middleware and emits the\n        // lifecycle spans (e.g. when the configured cache handler throws). Later\n        // requests won't emit them, so emit them here instead (a no-op if they were\n        // emitted). Tracing must not replace the adapter's error.\n        try {\n            emitInstrumentationSpans == null ? void 0 : emitInstrumentationSpans();\n        } catch  {}\n        throw err;\n    }\n};\nasync function handler(request, ctx) {\n    const result = await internalHandler({\n        request: {\n            url: request.url,\n            method: request.method,\n            headers: (0,next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_6__.toNodeOutgoingHttpHeaders)(request.headers),\n            nextConfig: {\n                basePath: \"\",\n                // TODO(as-any): pre-existing cast, not yet reviewed\n                // eslint-disable-next-line @next/internal/no-as-any\n                i18n: \"\",\n                trailingSlash: Boolean(false),\n                experimental: {\n                    // TODO(as-any): pre-existing cast, not yet reviewed\n                    // eslint-disable-next-line @next/internal/no-as-any\n                    cacheLife: {\"default\":{\"stale\":300,\"revalidate\":900,\"expire\":4294967294},\"seconds\":{\"stale\":30,\"revalidate\":1,\"expire\":60},\"minutes\":{\"stale\":300,\"revalidate\":60,\"expire\":3600},\"hours\":{\"stale\":300,\"revalidate\":3600,\"expire\":86400},\"days\":{\"stale\":300,\"revalidate\":86400,\"expire\":604800},\"weeks\":{\"stale\":300,\"revalidate\":604800,\"expire\":2592000},\"max\":{\"stale\":300,\"revalidate\":2592000,\"expire\":31536000}},\n                    authInterrupts: Boolean(false),\n                    clientParamParsingOrigins: // TODO(as-any): pre-existing cast, not yet reviewed\n                    // eslint-disable-next-line @next/internal/no-as-any\n                    []\n                }\n            },\n            page: {\n                name: page\n            },\n            body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body ?? undefined : undefined,\n            waitUntil: ctx.waitUntil,\n            requestMeta: ctx.requestMeta,\n            signal: ctx.signal || new AbortController().signal\n        }\n    });\n    ctx.waitUntil == null ? void 0 : ctx.waitUntil.call(ctx, result.waitUntil);\n    return result.response;\n}\n// backwards compat for non-adapter setups\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (internalHandler);\n\n//# sourceMappingURL=middleware.js.map\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKG1pZGRsZXdhcmUpLy4uLy4uL25vZGVfbW9kdWxlcy9uZXh0L2Rpc3QvYnVpbGQvd2VicGFjay9sb2FkZXJzL25leHQtbWlkZGxld2FyZS1sb2FkZXIuanM/YWJzb2x1dGVQYWdlUGF0aD0lMkZob21lJTJGaXpoYW4td2FzZWVtJTJGRG9jdW1lbnRzJTJGUGhpbG9zb3BoeSUyRlBoaWxvc29waHktQWktMi4wJTJGYXBwcyUyRndlYiUyRnByb3h5LnRzJnBhZ2U9JTJGcHJveHkmcm9vdERpcj0lMkZob21lJTJGaXpoYW4td2FzZWVtJTJGRG9jdW1lbnRzJTJGUGhpbG9zb3BoeSUyRlBoaWxvc29waHktQWktMi4wJTJGYXBwcyUyRndlYiZtYXRjaGVycz0mcHJlZmVycmVkUmVnaW9uPSZtaWRkbGV3YXJlQ29uZmlnPWUzMCUzRCEiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQXlEO0FBQ25CO0FBQ2lCO0FBQ21CO0FBQzFFO0FBQ0E7QUFDQSxDQUFtQztBQUM4QztBQUNJO0FBQ2Q7QUFDdkU7QUFDQSxPQUFPLHNDQUFJO0FBQ1g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDZDQUE2QyxrQ0FBa0MsUUFBUSxLQUFLLG1DQUFtQyxpQ0FBaUM7QUFDaEs7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTtBQUNBLGdCQUFnQixJQUFxQztBQUNyRCxvQkFBb0IsbUdBQWlCO0FBQ3JDLHlGQUF5RixpQ0FBaUM7QUFDMUg7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esa0JBQWtCLCtGQUFpQztBQUNuRDtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxRQUFRLElBQW1DO0FBQzNDO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLGlCQUFpQixFQUFFLG1CQUFPLENBQUMsNEJBQVc7QUFDdEQsZ0JBQWdCLG1EQUFtRCxFQUFFLG1CQUFPLENBQUMsOElBQW9FO0FBQ2pKO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxxQkFBcUIscUVBQU87QUFDNUI7QUFDQSw0QkFBNEI7QUFDNUI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVCxNQUFNO0FBQ047QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsVUFBVTtBQUNWO0FBQ0E7QUFDQTtBQUNPO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQSxxQkFBcUIscUZBQXlCO0FBQzlDO0FBQ0EsMEJBQTBCLEVBQTRCO0FBQ3REO0FBQ0E7QUFDQSxzQkFBc0IsRUFBOEI7QUFDcEQsdUNBQXVDLEtBQWlDO0FBQ3hFO0FBQ0E7QUFDQTtBQUNBLCtCQUErQiwyWUFBNkI7QUFDNUQsNENBQTRDLEtBQStDO0FBQzNGO0FBQ0E7QUFDQSxvQkFBb0IsRUFBK0M7QUFDbkU7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBLGFBQWE7QUFDYjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUVBQWUsZUFBZSxFQUFDOztBQUUvQiIsInNvdXJjZXMiOlsiIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBcIm5leHQvZGlzdC9idWlsZC9hZGFwdGVyL3NldHVwLW5vZGUtZW52LmV4dGVybmFsXCI7XG5pbXBvcnQgXCJuZXh0L2Rpc3Qvc2VydmVyL3dlYi9nbG9iYWxzXCI7XG5pbXBvcnQgeyBhZGFwdGVyIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvd2ViL2FkYXB0ZXJcIjtcbmltcG9ydCB7IEluY3JlbWVudGFsQ2FjaGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9saWIvaW5jcmVtZW50YWwtY2FjaGVcIjtcbmNvbnN0IGluY3JlbWVudGFsQ2FjaGVIYW5kbGVyID0gbnVsbFxuLy8gSW1wb3J0IHRoZSB1c2VybGFuZCBjb2RlLlxuaW1wb3J0ICogYXMgX21vZCBmcm9tIFwiLi9wcm94eS50c1wiO1xuaW1wb3J0IHsgZWRnZUluc3RydW1lbnRhdGlvbk9uUmVxdWVzdEVycm9yIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvd2ViL2dsb2JhbHNcIjtcbmltcG9ydCB7IGlzTmV4dFJvdXRlckVycm9yIH0gZnJvbSBcIm5leHQvZGlzdC9jbGllbnQvY29tcG9uZW50cy9pcy1uZXh0LXJvdXRlci1lcnJvclwiO1xuaW1wb3J0IHsgdG9Ob2RlT3V0Z29pbmdIdHRwSGVhZGVycyB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL3dlYi91dGlsc1wiO1xuY29uc3QgbW9kID0ge1xuICAgIC4uLl9tb2Rcbn07XG5jb25zdCBwYWdlID0gXCIvcHJveHlcIjtcbmNvbnN0IGlzUHJveHkgPSBwYWdlID09PSAnL3Byb3h5JyB8fCBwYWdlID09PSAnL3NyYy9wcm94eSc7XG5jb25zdCBoYW5kbGVyVXNlcmxhbmQgPSAoaXNQcm94eSA/IG1vZC5wcm94eSA6IG1vZC5taWRkbGV3YXJlKSB8fCBtb2QuZGVmYXVsdDtcbmNsYXNzIFByb3h5TWlzc2luZ0V4cG9ydEVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICAgIGNvbnN0cnVjdG9yKG1lc3NhZ2Upe1xuICAgICAgICBzdXBlcihtZXNzYWdlKTtcbiAgICAgICAgLy8gU3RhY2sgaXNuJ3QgdXNlZnVsIGhlcmUsIHJlbW92ZSBpdCBjb25zaWRlcmluZyBpdCBzcGFtcyBsb2dzIGR1cmluZyBkZXZlbG9wbWVudC5cbiAgICAgICAgdGhpcy5zdGFjayA9ICcnO1xuICAgIH1cbn1cbi8vIFRPRE86IFRoaXMgc3BhbXMgbG9ncyBkdXJpbmcgZGV2ZWxvcG1lbnQuIEZpbmQgYSBiZXR0ZXIgd2F5IHRvIGhhbmRsZSB0aGlzLlxuLy8gUmVtb3ZpbmcgdGhpcyB3aWxsIHNwYW0gXCJmbiBpcyBub3QgYSBmdW5jdGlvblwiIGxvZ3Mgd2hpY2ggaXMgd29yc2UuXG5pZiAodHlwZW9mIGhhbmRsZXJVc2VybGFuZCAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBQcm94eU1pc3NpbmdFeHBvcnRFcnJvcihgVGhlICR7aXNQcm94eSA/ICdQcm94eScgOiAnTWlkZGxld2FyZSd9IGZpbGUgXCIke3BhZ2V9XCIgbXVzdCBleHBvcnQgYSBmdW5jdGlvbiBuYW1lZCBcXGAke2lzUHJveHkgPyAncHJveHknIDogJ21pZGRsZXdhcmUnfVxcYCBvciBhIGRlZmF1bHQgZnVuY3Rpb24uYCk7XG59XG4vLyBQcm94eSB3aWxsIG9ubHkgc2VudCBvdXQgdGhlIEZldGNoRXZlbnQgdG8gbmV4dCBzZXJ2ZXIsXG4vLyBzbyBsb2FkIGluc3RydW1lbnRhdGlvbiBtb2R1bGUgaGVyZSBhbmQgdHJhY2sgdGhlIGVycm9yIGluc2lkZSBwcm94eSBtb2R1bGUuXG5mdW5jdGlvbiBlcnJvckhhbmRsZWRIYW5kbGVyKGZuKSB7XG4gICAgcmV0dXJuIGFzeW5jICguLi5hcmdzKT0+e1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgcmV0dXJuIGF3YWl0IGZuKC4uLmFyZ3MpO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIC8vIEluIGRldmVsb3BtZW50LCBlcnJvciB0aGUgbmF2aWdhdGlvbiBBUEkgdXNhZ2UgaW4gcnVudGltZSxcbiAgICAgICAgICAgIC8vIHNpbmNlIGl0J3Mgbm90IGFsbG93ZWQgdG8gYmUgdXNlZCBpbiBwcm94eSBhcyBpdCdzIG91dHNpZGUgb2YgcmVhY3QgY29tcG9uZW50IHRyZWUuXG4gICAgICAgICAgICBpZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJykge1xuICAgICAgICAgICAgICAgIGlmIChpc05leHRSb3V0ZXJFcnJvcihlcnIpKSB7XG4gICAgICAgICAgICAgICAgICAgIGVyci5tZXNzYWdlID0gYE5leHQuanMgbmF2aWdhdGlvbiBBUEkgaXMgbm90IGFsbG93ZWQgdG8gYmUgdXNlZCBpbiAke2lzUHJveHkgPyAnUHJveHknIDogJ01pZGRsZXdhcmUnfS5gO1xuICAgICAgICAgICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3QgcmVxID0gYXJnc1swXTtcbiAgICAgICAgICAgIGNvbnN0IHVybCA9IG5ldyBVUkwocmVxLnVybCk7XG4gICAgICAgICAgICBjb25zdCByZXNvdXJjZSA9IHVybC5wYXRobmFtZSArIHVybC5zZWFyY2g7XG4gICAgICAgICAgICBhd2FpdCBlZGdlSW5zdHJ1bWVudGF0aW9uT25SZXF1ZXN0RXJyb3IoZXJyLCB7XG4gICAgICAgICAgICAgICAgcGF0aDogcmVzb3VyY2UsXG4gICAgICAgICAgICAgICAgbWV0aG9kOiByZXEubWV0aG9kLFxuICAgICAgICAgICAgICAgIGhlYWRlcnM6IE9iamVjdC5mcm9tRW50cmllcyhyZXEuaGVhZGVycy5lbnRyaWVzKCkpXG4gICAgICAgICAgICB9LCB7XG4gICAgICAgICAgICAgICAgcm91dGVyS2luZDogJ1BhZ2VzIFJvdXRlcicsXG4gICAgICAgICAgICAgICAgcm91dGVQYXRoOiAnL3Byb3h5JyxcbiAgICAgICAgICAgICAgICByb3V0ZVR5cGU6ICdwcm94eScsXG4gICAgICAgICAgICAgICAgcmV2YWxpZGF0ZVJlYXNvbjogdW5kZWZpbmVkXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHRocm93IGVycjtcbiAgICAgICAgfVxuICAgIH07XG59XG5jb25zdCBpbnRlcm5hbEhhbmRsZXIgPSBhc3luYyAob3B0cyk9PntcbiAgICBsZXQgZW1pdEluc3RydW1lbnRhdGlvblNwYW5zO1xuICAgIGxldCByZXF1ZXN0U3RhcnRUaW1lO1xuICAgIGlmIChwcm9jZXNzLmVudi5ORVhUX1JVTlRJTUUgIT09ICdlZGdlJykge1xuICAgICAgICB2YXIgX29wdHNfcmVxdWVzdF9yZXF1ZXN0TWV0YSwgX29wdHNfcmVxdWVzdF9yZXF1ZXN0TWV0YTE7XG4gICAgICAgIC8vIFRoaXMgbWlycm9ycyB3aGF0IGBSb3V0ZU1vZHVsZSNwcmVwYXJlYCBkb2VzIGZvciByb3V0ZXNcbiAgICAgICAgLy8gZWRnZSBydW50aW1lIGhhbmRsZXMgbG9hZGluZyBpbnN0cnVtZW50YXRpb24gYXQgdGhlIGVkZ2UgYWRhcHRlciBsZXZlbFxuICAgICAgICByZXF1ZXN0U3RhcnRUaW1lID0gcGVyZm9ybWFuY2UudGltZU9yaWdpbiArIHBlcmZvcm1hbmNlLm5vdygpO1xuICAgICAgICBjb25zdCB7IGpvaW4sIHJlbGF0aXZlIH0gPSByZXF1aXJlKCdub2RlOnBhdGgnKTtcbiAgICAgICAgY29uc3QgeyBlbnN1cmVJbnN0cnVtZW50YXRpb25SZWdpc3RlcmVkV2l0aERlZmVycmVkU3BhbnMgfSA9IHJlcXVpcmUoXCJuZXh0L2Rpc3Qvc2VydmVyL2xpYi9yb3V0ZXItdXRpbHMvaW5zdHJ1bWVudGF0aW9uLWdsb2JhbHMuZXh0ZXJuYWxcIik7XG4gICAgICAgIGNvbnN0IGFic29sdXRlUHJvamVjdERpciA9IGpvaW4oLyogdHVyYm9wYWNrSWdub3JlOiB0cnVlICovIHByb2Nlc3MuY3dkKCksICgoX29wdHNfcmVxdWVzdF9yZXF1ZXN0TWV0YSA9IG9wdHMucmVxdWVzdC5yZXF1ZXN0TWV0YSkgPT0gbnVsbCA/IHZvaWQgMCA6IF9vcHRzX3JlcXVlc3RfcmVxdWVzdE1ldGEucmVsYXRpdmVQcm9qZWN0RGlyKSB8fCAnJyk7XG4gICAgICAgIGNvbnN0IGFic29sdXRlRGlzdERpciA9IChfb3B0c19yZXF1ZXN0X3JlcXVlc3RNZXRhMSA9IG9wdHMucmVxdWVzdC5yZXF1ZXN0TWV0YSkgPT0gbnVsbCA/IHZvaWQgMCA6IF9vcHRzX3JlcXVlc3RfcmVxdWVzdE1ldGExLmRpc3REaXI7XG4gICAgICAgIGNvbnN0IGRpc3REaXIgPSBhYnNvbHV0ZURpc3REaXIgPyByZWxhdGl2ZShhYnNvbHV0ZVByb2plY3REaXIsIGFic29sdXRlRGlzdERpcikgOiAnLm5leHQnO1xuICAgICAgICAvLyBXaGVuIHRoaXMgcmVxdWVzdCByZWdpc3RlcnMgYGluc3RydW1lbnRhdGlvbi50c2AsIHRoZSBhZGFwdGVyIGVtaXRzIGl0c1xuICAgICAgICAvLyBsaWZlY3ljbGUgc3BhbnMgaW5zaWRlIHRoZSBtaWRkbGV3YXJlIHNwYW4uXG4gICAgICAgIGVtaXRJbnN0cnVtZW50YXRpb25TcGFucyA9IGF3YWl0IGVuc3VyZUluc3RydW1lbnRhdGlvblJlZ2lzdGVyZWRXaXRoRGVmZXJyZWRTcGFucyhhYnNvbHV0ZVByb2plY3REaXIsIGRpc3REaXIpO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICByZXR1cm4gYXdhaXQgYWRhcHRlcih7XG4gICAgICAgICAgICAuLi5vcHRzLFxuICAgICAgICAgICAgSW5jcmVtZW50YWxDYWNoZSxcbiAgICAgICAgICAgIGluY3JlbWVudGFsQ2FjaGVIYW5kbGVyLFxuICAgICAgICAgICAgcGFnZSxcbiAgICAgICAgICAgIGhhbmRsZXI6IGVycm9ySGFuZGxlZEhhbmRsZXIoaGFuZGxlclVzZXJsYW5kKSxcbiAgICAgICAgICAgIGVtaXRJbnN0cnVtZW50YXRpb25TcGFucyxcbiAgICAgICAgICAgIHJlcXVlc3RTdGFydFRpbWVcbiAgICAgICAgfSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIC8vIFRoZSBhZGFwdGVyIGNhbiB0aHJvdyBiZWZvcmUgaXQgcnVucyB0aGUgbWlkZGxld2FyZSBhbmQgZW1pdHMgdGhlXG4gICAgICAgIC8vIGxpZmVjeWNsZSBzcGFucyAoZS5nLiB3aGVuIHRoZSBjb25maWd1cmVkIGNhY2hlIGhhbmRsZXIgdGhyb3dzKS4gTGF0ZXJcbiAgICAgICAgLy8gcmVxdWVzdHMgd29uJ3QgZW1pdCB0aGVtLCBzbyBlbWl0IHRoZW0gaGVyZSBpbnN0ZWFkIChhIG5vLW9wIGlmIHRoZXkgd2VyZVxuICAgICAgICAvLyBlbWl0dGVkKS4gVHJhY2luZyBtdXN0IG5vdCByZXBsYWNlIHRoZSBhZGFwdGVyJ3MgZXJyb3IuXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBlbWl0SW5zdHJ1bWVudGF0aW9uU3BhbnMgPT0gbnVsbCA/IHZvaWQgMCA6IGVtaXRJbnN0cnVtZW50YXRpb25TcGFucygpO1xuICAgICAgICB9IGNhdGNoICB7fVxuICAgICAgICB0aHJvdyBlcnI7XG4gICAgfVxufTtcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBoYW5kbGVyKHJlcXVlc3QsIGN0eCkge1xuICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGludGVybmFsSGFuZGxlcih7XG4gICAgICAgIHJlcXVlc3Q6IHtcbiAgICAgICAgICAgIHVybDogcmVxdWVzdC51cmwsXG4gICAgICAgICAgICBtZXRob2Q6IHJlcXVlc3QubWV0aG9kLFxuICAgICAgICAgICAgaGVhZGVyczogdG9Ob2RlT3V0Z29pbmdIdHRwSGVhZGVycyhyZXF1ZXN0LmhlYWRlcnMpLFxuICAgICAgICAgICAgbmV4dENvbmZpZzoge1xuICAgICAgICAgICAgICAgIGJhc2VQYXRoOiBwcm9jZXNzLmVudi5fX05FWFRfQkFTRV9QQVRILFxuICAgICAgICAgICAgICAgIC8vIFRPRE8oYXMtYW55KTogcHJlLWV4aXN0aW5nIGNhc3QsIG5vdCB5ZXQgcmV2aWV3ZWRcbiAgICAgICAgICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQG5leHQvaW50ZXJuYWwvbm8tYXMtYW55XG4gICAgICAgICAgICAgICAgaTE4bjogcHJvY2Vzcy5lbnYuX19ORVhUX0kxOE5fQ09ORklHLFxuICAgICAgICAgICAgICAgIHRyYWlsaW5nU2xhc2g6IEJvb2xlYW4ocHJvY2Vzcy5lbnYuX19ORVhUX1RSQUlMSU5HX1NMQVNIKSxcbiAgICAgICAgICAgICAgICBleHBlcmltZW50YWw6IHtcbiAgICAgICAgICAgICAgICAgICAgLy8gVE9ETyhhcy1hbnkpOiBwcmUtZXhpc3RpbmcgY2FzdCwgbm90IHlldCByZXZpZXdlZFxuICAgICAgICAgICAgICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQG5leHQvaW50ZXJuYWwvbm8tYXMtYW55XG4gICAgICAgICAgICAgICAgICAgIGNhY2hlTGlmZTogcHJvY2Vzcy5lbnYuX19ORVhUX0NBQ0hFX0xJRkUsXG4gICAgICAgICAgICAgICAgICAgIGF1dGhJbnRlcnJ1cHRzOiBCb29sZWFuKHByb2Nlc3MuZW52Ll9fTkVYVF9FWFBFUklNRU5UQUxfQVVUSF9JTlRFUlJVUFRTKSxcbiAgICAgICAgICAgICAgICAgICAgY2xpZW50UGFyYW1QYXJzaW5nT3JpZ2luczogLy8gVE9ETyhhcy1hbnkpOiBwcmUtZXhpc3RpbmcgY2FzdCwgbm90IHlldCByZXZpZXdlZFxuICAgICAgICAgICAgICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQG5leHQvaW50ZXJuYWwvbm8tYXMtYW55XG4gICAgICAgICAgICAgICAgICAgIHByb2Nlc3MuZW52Ll9fTkVYVF9DTElFTlRfUEFSQU1fUEFSU0lOR19PUklHSU5TXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHBhZ2U6IHtcbiAgICAgICAgICAgICAgICBuYW1lOiBwYWdlXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgYm9keTogcmVxdWVzdC5tZXRob2QgIT09ICdHRVQnICYmIHJlcXVlc3QubWV0aG9kICE9PSAnSEVBRCcgPyByZXF1ZXN0LmJvZHkgPz8gdW5kZWZpbmVkIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgd2FpdFVudGlsOiBjdHgud2FpdFVudGlsLFxuICAgICAgICAgICAgcmVxdWVzdE1ldGE6IGN0eC5yZXF1ZXN0TWV0YSxcbiAgICAgICAgICAgIHNpZ25hbDogY3R4LnNpZ25hbCB8fCBuZXcgQWJvcnRDb250cm9sbGVyKCkuc2lnbmFsXG4gICAgICAgIH1cbiAgICB9KTtcbiAgICBjdHgud2FpdFVudGlsID09IG51bGwgPyB2b2lkIDAgOiBjdHgud2FpdFVudGlsLmNhbGwoY3R4LCByZXN1bHQud2FpdFVudGlsKTtcbiAgICByZXR1cm4gcmVzdWx0LnJlc3BvbnNlO1xufVxuLy8gYmFja3dhcmRzIGNvbXBhdCBmb3Igbm9uLWFkYXB0ZXIgc2V0dXBzXG5leHBvcnQgZGVmYXVsdCBpbnRlcm5hbEhhbmRsZXI7XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPW1pZGRsZXdhcmUuanMubWFwXG4iXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(middleware)/../../node_modules/next/dist/build/webpack/loaders/next-middleware-loader.js?absolutePagePath=%2Fhome%2Fizhan-waseem%2FDocuments%2FPhilosophy%2FPhilosophy-Ai-2.0%2Fapps%2Fweb%2Fproxy.ts&page=%2Fproxy&rootDir=%2Fhome%2Fizhan-waseem%2FDocuments%2FPhilosophy%2FPhilosophy-Ai-2.0%2Fapps%2Fweb&matchers=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(middleware)/./lib/authCookies.ts":
/*!****************************!*\
  !*** ./lib/authCookies.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   clearAuthCookies: () => (/* binding */ clearAuthCookies),\n/* harmony export */   readAccessToken: () => (/* binding */ readAccessToken),\n/* harmony export */   readRefreshToken: () => (/* binding */ readRefreshToken),\n/* harmony export */   setAuthCookies: () => (/* binding */ setAuthCookies)\n/* harmony export */ });\nconst isProd = \"development\" === \"production\";\nconst baseOptions = {\n    httpOnly: true,\n    secure: isProd,\n    sameSite: \"lax\",\n    path: \"/\"\n};\nfunction setAuthCookies(res, accessToken, refreshToken) {\n    res.cookies.set(\"accessToken\", accessToken, {\n        ...baseOptions,\n        maxAge: 60 * 5\n    });\n    if (refreshToken) {\n        res.cookies.set(\"refreshToken\", refreshToken, {\n            ...baseOptions,\n            maxAge: 60 * 60 * 24 * 45\n        });\n    }\n}\nfunction clearAuthCookies(res) {\n    res.cookies.set(\"accessToken\", \"\", {\n        ...baseOptions,\n        maxAge: 0\n    });\n    res.cookies.set(\"refreshToken\", \"\", {\n        ...baseOptions,\n        maxAge: 0\n    });\n}\nfunction readAccessToken(req) {\n    return req.cookies.get(\"accessToken\")?.value;\n}\nfunction readRefreshToken(req) {\n    return req.cookies.get(\"refreshToken\")?.value;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKG1pZGRsZXdhcmUpLy4vbGliL2F1dGhDb29raWVzLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFFQSxNQUFNQSxTQUFTQyxrQkFBeUI7QUFDeEMsTUFBTUMsY0FBYztJQUNsQkMsVUFBVTtJQUNWQyxRQUFRSjtJQUNSSyxVQUFVO0lBQ1ZDLE1BQU07QUFDUjtBQUVPLFNBQVNDLGVBQ2RDLEdBQWlCLEVBQ2pCQyxXQUFtQixFQUNuQkMsWUFBcUI7SUFFckJGLElBQUlHLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLGVBQWVILGFBQWE7UUFDMUMsR0FBR1AsV0FBVztRQUNkVyxRQUFRLEtBQUs7SUFDZjtJQUVBLElBQUlILGNBQWM7UUFDaEJGLElBQUlHLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLGdCQUFnQkYsY0FBYztZQUM1QyxHQUFHUixXQUFXO1lBQ2RXLFFBQVEsS0FBSyxLQUFLLEtBQUs7UUFDekI7SUFDRjtBQUNGO0FBRU8sU0FBU0MsaUJBQWlCTixHQUFpQjtJQUNoREEsSUFBSUcsT0FBTyxDQUFDQyxHQUFHLENBQUMsZUFBZSxJQUFJO1FBQUUsR0FBR1YsV0FBVztRQUFFVyxRQUFRO0lBQUU7SUFDL0RMLElBQUlHLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLGdCQUFnQixJQUFJO1FBQUUsR0FBR1YsV0FBVztRQUFFVyxRQUFRO0lBQUU7QUFDbEU7QUFFTyxTQUFTRSxnQkFBZ0JDLEdBQWdCO0lBQzlDLE9BQU9BLElBQUlMLE9BQU8sQ0FBQ00sR0FBRyxDQUFDLGdCQUFnQkM7QUFDekM7QUFFTyxTQUFTQyxpQkFBaUJILEdBQWdCO0lBQy9DLE9BQU9BLElBQUlMLE9BQU8sQ0FBQ00sR0FBRyxDQUFDLGlCQUFpQkM7QUFDMUMiLCJzb3VyY2VzIjpbIi9ob21lL2l6aGFuLXdhc2VlbS9Eb2N1bWVudHMvUGhpbG9zb3BoeS9QaGlsb3NvcGh5LUFpLTIuMC9hcHBzL3dlYi9saWIvYXV0aENvb2tpZXMudHMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmV4dFJlcXVlc3QsIE5leHRSZXNwb25zZSB9IGZyb20gXCJuZXh0L3NlcnZlclwiO1xuXG5jb25zdCBpc1Byb2QgPSBwcm9jZXNzLmVudi5OT0RFX0VOViA9PT0gXCJwcm9kdWN0aW9uXCI7XG5jb25zdCBiYXNlT3B0aW9ucyA9IHtcbiAgaHR0cE9ubHk6IHRydWUsXG4gIHNlY3VyZTogaXNQcm9kLFxuICBzYW1lU2l0ZTogXCJsYXhcIiBhcyBjb25zdCxcbiAgcGF0aDogXCIvXCIsXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gc2V0QXV0aENvb2tpZXMoXG4gIHJlczogTmV4dFJlc3BvbnNlLFxuICBhY2Nlc3NUb2tlbjogc3RyaW5nLFxuICByZWZyZXNoVG9rZW4/OiBzdHJpbmcsXG4pIHtcbiAgcmVzLmNvb2tpZXMuc2V0KFwiYWNjZXNzVG9rZW5cIiwgYWNjZXNzVG9rZW4sIHtcbiAgICAuLi5iYXNlT3B0aW9ucyxcbiAgICBtYXhBZ2U6IDYwICogNSwgLy8gNSBtaW51dGVzXG4gIH0pO1xuXG4gIGlmIChyZWZyZXNoVG9rZW4pIHtcbiAgICByZXMuY29va2llcy5zZXQoXCJyZWZyZXNoVG9rZW5cIiwgcmVmcmVzaFRva2VuLCB7XG4gICAgICAuLi5iYXNlT3B0aW9ucyxcbiAgICAgIG1heEFnZTogNjAgKiA2MCAqIDI0ICogNDUsIC8vIDQ1IGRheXNcbiAgICB9KTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY2xlYXJBdXRoQ29va2llcyhyZXM6IE5leHRSZXNwb25zZSkge1xuICByZXMuY29va2llcy5zZXQoXCJhY2Nlc3NUb2tlblwiLCBcIlwiLCB7IC4uLmJhc2VPcHRpb25zLCBtYXhBZ2U6IDAgfSk7XG4gIHJlcy5jb29raWVzLnNldChcInJlZnJlc2hUb2tlblwiLCBcIlwiLCB7IC4uLmJhc2VPcHRpb25zLCBtYXhBZ2U6IDAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWFkQWNjZXNzVG9rZW4ocmVxOiBOZXh0UmVxdWVzdCkge1xuICByZXR1cm4gcmVxLmNvb2tpZXMuZ2V0KFwiYWNjZXNzVG9rZW5cIik/LnZhbHVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVhZFJlZnJlc2hUb2tlbihyZXE6IE5leHRSZXF1ZXN0KSB7XG4gIHJldHVybiByZXEuY29va2llcy5nZXQoXCJyZWZyZXNoVG9rZW5cIik/LnZhbHVlO1xufVxuIl0sIm5hbWVzIjpbImlzUHJvZCIsInByb2Nlc3MiLCJiYXNlT3B0aW9ucyIsImh0dHBPbmx5Iiwic2VjdXJlIiwic2FtZVNpdGUiLCJwYXRoIiwic2V0QXV0aENvb2tpZXMiLCJyZXMiLCJhY2Nlc3NUb2tlbiIsInJlZnJlc2hUb2tlbiIsImNvb2tpZXMiLCJzZXQiLCJtYXhBZ2UiLCJjbGVhckF1dGhDb29raWVzIiwicmVhZEFjY2Vzc1Rva2VuIiwicmVxIiwiZ2V0IiwidmFsdWUiLCJyZWFkUmVmcmVzaFRva2VuIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(middleware)/./lib/authCookies.ts\n");

/***/ }),

/***/ "(middleware)/./proxy.ts":
/*!******************!*\
  !*** ./proxy.ts ***!
  \******************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   config: () => (/* binding */ config),\n/* harmony export */   proxy: () => (/* binding */ proxy)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(middleware)/../../node_modules/next/dist/api/server.js\");\n/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jsonwebtoken */ \"(middleware)/../../node_modules/jsonwebtoken/index.js\");\n/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(jsonwebtoken__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _lib_authCookies__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/lib/authCookies */ \"(middleware)/./lib/authCookies.ts\");\n\n\n\nasync function proxy(req) {\n    const tokenFromCookie = (0,_lib_authCookies__WEBPACK_IMPORTED_MODULE_2__.readAccessToken)(req);\n    const token = tokenFromCookie;\n    const jwtSecret = process.env.JWT_SECRET;\n    if (token && token !== \"undefined\" && token !== \"null\" && jwtSecret) {\n        try {\n            const decoded = jsonwebtoken__WEBPACK_IMPORTED_MODULE_1___default().verify(token, jwtSecret);\n            const requestHeaders = new Headers(req.headers);\n            if (decoded?.userId !== undefined && decoded?.userId !== null) {\n                requestHeaders.set(\"x-user-id\", String(decoded.userId));\n            }\n            if (decoded?.email) {\n                requestHeaders.set(\"x-user-email\", String(decoded.email));\n            }\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.next({\n                request: {\n                    headers: requestHeaders\n                }\n            });\n        } catch  {\n        // fall through to denied response\n        }\n    }\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        message: \"Token failed\"\n    }, {\n        status: 403\n    });\n}\nconst config = {\n    matcher: [\n        \"/api/token\",\n        \"/api/chat\",\n        \"/api/chat/history\",\n        \"/api/billing/status\",\n        \"/api/billing/checkout\",\n        \"/api/billing/portal\"\n    ]\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKG1pZGRsZXdhcmUpLy4vcHJveHkudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0FBQXdEO0FBQ1Q7QUFDSztBQUU3QyxlQUFlRyxNQUFNQyxHQUFnQjtJQUMxQyxNQUFNQyxrQkFBa0JILGlFQUFlQSxDQUFDRTtJQUN4QyxNQUFNRSxRQUFRRDtJQUVkLE1BQU1FLFlBQVlDLFFBQVFDLEdBQUcsQ0FBQ0MsVUFBVTtJQUN4QyxJQUFJSixTQUFTQSxVQUFVLGVBQWVBLFVBQVUsVUFBVUMsV0FBVztRQUNuRSxJQUFJO1lBQ0YsTUFBTUksVUFBVVYsMERBQVUsQ0FBQ0ssT0FBT0M7WUFDbEMsTUFBTU0saUJBQWlCLElBQUlDLFFBQVFWLElBQUlXLE9BQU87WUFDOUMsSUFBSUosU0FBU0ssV0FBV0MsYUFBYU4sU0FBU0ssV0FBVyxNQUFNO2dCQUM3REgsZUFBZUssR0FBRyxDQUFDLGFBQWFDLE9BQU9SLFFBQVFLLE1BQU07WUFDdkQ7WUFDQSxJQUFJTCxTQUFTUyxPQUFPO2dCQUNsQlAsZUFBZUssR0FBRyxDQUFDLGdCQUFnQkMsT0FBT1IsUUFBUVMsS0FBSztZQUN6RDtZQUNBLE9BQU9wQixxREFBWUEsQ0FBQ3FCLElBQUksQ0FBQztnQkFDdkJDLFNBQVM7b0JBQUVQLFNBQVNGO2dCQUFlO1lBQ3JDO1FBQ0YsRUFBRSxPQUFNO1FBQ04sa0NBQWtDO1FBQ3BDO0lBQ0Y7SUFFQSxPQUFPYixxREFBWUEsQ0FBQ3VCLElBQUksQ0FBQztRQUFFQyxTQUFTO0lBQWUsR0FBRztRQUFFQyxRQUFRO0lBQUk7QUFDdEU7QUFFTyxNQUFNQyxTQUFTO0lBQ3BCQyxTQUFTO1FBQ1A7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO0tBQ0Q7QUFDSCxFQUFFIiwic291cmNlcyI6WyIvaG9tZS9pemhhbi13YXNlZW0vRG9jdW1lbnRzL1BoaWxvc29waHkvUGhpbG9zb3BoeS1BaS0yLjAvYXBwcy93ZWIvcHJveHkudHMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmV4dFJlc3BvbnNlLCBOZXh0UmVxdWVzdCB9IGZyb20gXCJuZXh0L3NlcnZlclwiO1xuaW1wb3J0IGp3dCwgeyBKd3RQYXlsb2FkIH0gZnJvbSBcImpzb253ZWJ0b2tlblwiO1xuaW1wb3J0IHsgcmVhZEFjY2Vzc1Rva2VuIH0gZnJvbSBcIkAvbGliL2F1dGhDb29raWVzXCI7XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwcm94eShyZXE6IE5leHRSZXF1ZXN0KSB7XG4gIGNvbnN0IHRva2VuRnJvbUNvb2tpZSA9IHJlYWRBY2Nlc3NUb2tlbihyZXEpO1xuICBjb25zdCB0b2tlbiA9IHRva2VuRnJvbUNvb2tpZTtcblxuICBjb25zdCBqd3RTZWNyZXQgPSBwcm9jZXNzLmVudi5KV1RfU0VDUkVUO1xuICBpZiAodG9rZW4gJiYgdG9rZW4gIT09IFwidW5kZWZpbmVkXCIgJiYgdG9rZW4gIT09IFwibnVsbFwiICYmIGp3dFNlY3JldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkZWNvZGVkID0gand0LnZlcmlmeSh0b2tlbiwgand0U2VjcmV0KSBhcyBKd3RQYXlsb2FkO1xuICAgICAgY29uc3QgcmVxdWVzdEhlYWRlcnMgPSBuZXcgSGVhZGVycyhyZXEuaGVhZGVycyk7XG4gICAgICBpZiAoZGVjb2RlZD8udXNlcklkICE9PSB1bmRlZmluZWQgJiYgZGVjb2RlZD8udXNlcklkICE9PSBudWxsKSB7XG4gICAgICAgIHJlcXVlc3RIZWFkZXJzLnNldChcIngtdXNlci1pZFwiLCBTdHJpbmcoZGVjb2RlZC51c2VySWQpKTtcbiAgICAgIH1cbiAgICAgIGlmIChkZWNvZGVkPy5lbWFpbCkge1xuICAgICAgICByZXF1ZXN0SGVhZGVycy5zZXQoXCJ4LXVzZXItZW1haWxcIiwgU3RyaW5nKGRlY29kZWQuZW1haWwpKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBOZXh0UmVzcG9uc2UubmV4dCh7XG4gICAgICAgIHJlcXVlc3Q6IHsgaGVhZGVyczogcmVxdWVzdEhlYWRlcnMgfSxcbiAgICAgIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gZmFsbCB0aHJvdWdoIHRvIGRlbmllZCByZXNwb25zZVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IG1lc3NhZ2U6IFwiVG9rZW4gZmFpbGVkXCIgfSwgeyBzdGF0dXM6IDQwMyB9KTtcbn1cblxuZXhwb3J0IGNvbnN0IGNvbmZpZyA9IHtcbiAgbWF0Y2hlcjogW1xuICAgIFwiL2FwaS90b2tlblwiLFxuICAgIFwiL2FwaS9jaGF0XCIsXG4gICAgXCIvYXBpL2NoYXQvaGlzdG9yeVwiLFxuICAgIFwiL2FwaS9iaWxsaW5nL3N0YXR1c1wiLFxuICAgIFwiL2FwaS9iaWxsaW5nL2NoZWNrb3V0XCIsXG4gICAgXCIvYXBpL2JpbGxpbmcvcG9ydGFsXCIsXG4gIF0sXG59O1xuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsImp3dCIsInJlYWRBY2Nlc3NUb2tlbiIsInByb3h5IiwicmVxIiwidG9rZW5Gcm9tQ29va2llIiwidG9rZW4iLCJqd3RTZWNyZXQiLCJwcm9jZXNzIiwiZW52IiwiSldUX1NFQ1JFVCIsImRlY29kZWQiLCJ2ZXJpZnkiLCJyZXF1ZXN0SGVhZGVycyIsIkhlYWRlcnMiLCJoZWFkZXJzIiwidXNlcklkIiwidW5kZWZpbmVkIiwic2V0IiwiU3RyaW5nIiwiZW1haWwiLCJuZXh0IiwicmVxdWVzdCIsImpzb24iLCJtZXNzYWdlIiwic3RhdHVzIiwiY29uZmlnIiwibWF0Y2hlciJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(middleware)/./proxy.ts\n");

/***/ }),

/***/ "../app-render/action-async-storage.external":
/*!*******************************************************************************!*\
  !*** external "next/dist/server/app-render/action-async-storage.external.js" ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/server/app-render/action-async-storage.external.js");

/***/ }),

/***/ "../app-render/after-task-async-storage.external":
/*!***********************************************************************************!*\
  !*** external "next/dist/server/app-render/after-task-async-storage.external.js" ***!
  \***********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/server/app-render/after-task-async-storage.external.js");

/***/ }),

/***/ "../app-render/work-async-storage.external":
/*!*****************************************************************************!*\
  !*** external "next/dist/server/app-render/work-async-storage.external.js" ***!
  \*****************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/server/app-render/work-async-storage.external.js");

/***/ }),

/***/ "./memory-cache.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/lib/incremental-cache/memory-cache.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/server/lib/incremental-cache/memory-cache.external.js");

/***/ }),

/***/ "./runtime-reacts.external":
/*!**************************************************************!*\
  !*** external "next/dist/server/runtime-reacts.external.js" ***!
  \**************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/server/runtime-reacts.external.js");

/***/ }),

/***/ "./shared-cache-controls.external":
/*!*******************************************************************************************!*\
  !*** external "next/dist/server/lib/incremental-cache/shared-cache-controls.external.js" ***!
  \*******************************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/server/lib/incremental-cache/shared-cache-controls.external.js");

/***/ }),

/***/ "./tags-manifest.external":
/*!***********************************************************************************!*\
  !*** external "next/dist/server/lib/incremental-cache/tags-manifest.external.js" ***!
  \***********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/server/lib/incremental-cache/tags-manifest.external.js");

/***/ }),

/***/ "./work-unit-async-storage.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/app-render/work-unit-async-storage.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/server/app-render/work-unit-async-storage.external.js");

/***/ }),

/***/ "buffer":
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("buffer");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "next/dist/build/adapter/setup-node-env.external":
/*!******************************************************************!*\
  !*** external "next/dist/build/adapter/setup-node-env.external" ***!
  \******************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/build/adapter/setup-node-env.external");

/***/ }),

/***/ "next/dist/server/lib/router-utils/instrumentation-globals.external":
/*!*************************************************************************************!*\
  !*** external "next/dist/server/lib/router-utils/instrumentation-globals.external" ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/server/lib/router-utils/instrumentation-globals.external");

/***/ }),

/***/ "node:async_hooks":
/*!***********************************!*\
  !*** external "node:async_hooks" ***!
  \***********************************/
/***/ ((module) => {

module.exports = require("node:async_hooks");

/***/ }),

/***/ "node:path":
/*!****************************!*\
  !*** external "node:path" ***!
  \****************************/
/***/ ((module) => {

module.exports = require("node:path");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("path");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("stream");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("util");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("./webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/jsonwebtoken","vendor-chunks/lodash.includes","vendor-chunks/jws","vendor-chunks/lodash.once","vendor-chunks/jwa","vendor-chunks/lodash.isinteger","vendor-chunks/ecdsa-sig-formatter","vendor-chunks/ms","vendor-chunks/lodash.isplainobject","vendor-chunks/lodash.isstring","vendor-chunks/lodash.isnumber","vendor-chunks/@swc","vendor-chunks/lodash.isboolean","vendor-chunks/safe-buffer","vendor-chunks/buffer-equal-constant-time"], () => (__webpack_exec__("(middleware)/../../node_modules/next/dist/build/webpack/loaders/next-middleware-loader.js?absolutePagePath=%2Fhome%2Fizhan-waseem%2FDocuments%2FPhilosophy%2FPhilosophy-Ai-2.0%2Fapps%2Fweb%2Fproxy.ts&page=%2Fproxy&rootDir=%2Fhome%2Fizhan-waseem%2FDocuments%2FPhilosophy%2FPhilosophy-Ai-2.0%2Fapps%2Fweb&matchers=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();
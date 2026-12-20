globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { t as FastResponse } from "./_libs/srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"6e8-oaa7a4/FWsoSrA05ERBSgTXwN5E\"",
		"mtime": "2026-12-20T07:24:29.631Z",
		"size": 1768,
		"path": "../public/favicon.png"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-20T07:24:29.631Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/LegalPage-DpEWihv2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3cb-fOvI/oqDw72kS7Ffi0pft8TTpik\"",
		"mtime": "2026-12-20T07:24:29.379Z",
		"size": 971,
		"path": "../public/assets/LegalPage-DpEWihv2.js"
	},
	"/assets/SiteFooter-CkICwcdL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1970-pEcJFvz1caGyKtrNhbpgpclfbps\"",
		"mtime": "2026-12-20T07:24:29.380Z",
		"size": 6512,
		"path": "../public/assets/SiteFooter-CkICwcdL.js"
	},
	"/assets/cinebenk-logo-DIGzbb33.png": {
		"type": "image/png",
		"etag": "\"1492-HR+lzdCA9oH3kJVeGLxbHkA+8HA\"",
		"mtime": "2026-12-20T07:24:29.380Z",
		"size": 5266,
		"path": "../public/assets/cinebenk-logo-DIGzbb33.png"
	},
	"/assets/filmmaker-login-2DFBxLck.jpg": {
		"type": "image/jpeg",
		"etag": "\"f86d-nEoiN707PjcXB/Uh/zKgvb7EYUs\"",
		"mtime": "2026-12-20T07:24:29.380Z",
		"size": 63597,
		"path": "../public/assets/filmmaker-login-2DFBxLck.jpg"
	},
	"/assets/privacy-BUF_9bI2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9c-KrS7ILhwfdEt4QA1XGbcT/yAqSQ\"",
		"mtime": "2026-12-20T07:24:29.380Z",
		"size": 156,
		"path": "../public/assets/privacy-BUF_9bI2.js"
	},
	"/assets/terms-scmwJ_nK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a0-A74ekL4+9YT7v8mpNAyYRNa94gE\"",
		"mtime": "2026-12-20T07:24:29.380Z",
		"size": 160,
		"path": "../public/assets/terms-scmwJ_nK.js"
	},
	"/assets/styles-D-DFBIFR.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1c7c1-/gaGptlIeOwGWB9eoMaiRmIT02s\"",
		"mtime": "2026-12-20T07:24:29.380Z",
		"size": 116673,
		"path": "../public/assets/styles-D-DFBIFR.css"
	},
	"/assets/workspace-agreements-CdTQj_TV.jpg": {
		"type": "image/jpeg",
		"etag": "\"12e5c-rQHHd0NjawiAEBib/06k4fyCYtg\"",
		"mtime": "2026-12-20T07:24:29.381Z",
		"size": 77404,
		"path": "../public/assets/workspace-agreements-CdTQj_TV.jpg"
	},
	"/assets/index-DXothVd9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5cc4b-opYkS9GAPa/d2zjp9W68qBp9u08\"",
		"mtime": "2026-12-20T07:24:29.379Z",
		"size": 379979,
		"path": "../public/assets/index-DXothVd9.js"
	},
	"/assets/routes-COK7G0Dp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"60895-XBy1uerBhn6NgoEPdHe+jEFTA0k\"",
		"mtime": "2026-12-20T07:24:29.380Z",
		"size": 395413,
		"path": "../public/assets/routes-COK7G0Dp.js"
	},
	"/assets/viewer-home-Deehyw5G.jpg": {
		"type": "image/jpeg",
		"etag": "\"3f95f-KW279RZzwc6on03kF2ZOLF5JHaw\"",
		"mtime": "2026-12-20T07:24:29.381Z",
		"size": 260447,
		"path": "../public/assets/viewer-home-Deehyw5G.jpg"
	},
	"/assets/workspace-earnings-9EDp8Tmm.jpg": {
		"type": "image/jpeg",
		"etag": "\"13c63-OYiYN5XNxICepcPsjbo118bQkCU\"",
		"mtime": "2026-12-20T07:24:29.381Z",
		"size": 80995,
		"path": "../public/assets/workspace-earnings-9EDp8Tmm.jpg"
	},
	"/assets/workspace-analytics-D4uLBBRY.jpg": {
		"type": "image/jpeg",
		"etag": "\"138c5-A7SUikBUc5pwWeJvVLHzoaq/IG0\"",
		"mtime": "2026-12-20T07:24:29.381Z",
		"size": 80069,
		"path": "../public/assets/workspace-analytics-D4uLBBRY.jpg"
	},
	"/assets/workspace-catalog-zQcQmxJX.png": {
		"type": "image/png",
		"etag": "\"2babc-JYc8Yj60EVwuEivHfBnunXWGKOM\"",
		"mtime": "2026-12-20T07:24:29.381Z",
		"size": 178876,
		"path": "../public/assets/workspace-catalog-zQcQmxJX.png"
	},
	"/assets/workspace-submissions-Cr8hnXLS.jpg": {
		"type": "image/jpeg",
		"etag": "\"14640-SovUpR+JFhQGxOmXn7+IslaX3p0\"",
		"mtime": "2026-12-20T07:24:29.381Z",
		"size": 83520,
		"path": "../public/assets/workspace-submissions-Cr8hnXLS.jpg"
	},
	"/assets/workspace-overview-1YBbLIG-.jpg": {
		"type": "image/jpeg",
		"etag": "\"19fd7-1qzUlGDSJzGfOKBpU2ZVC5c4wq8\"",
		"mtime": "2026-12-20T07:24:29.381Z",
		"size": 106455,
		"path": "../public/assets/workspace-overview-1YBbLIG-.jpg"
	},
	"/posters/ata-nirjon-doporia.jpg": {
		"type": "image/jpeg",
		"etag": "\"1eba3-gc8yRmoLPe6+pE9TSFuF+BQenZo\"",
		"mtime": "2026-12-20T07:24:29.623Z",
		"size": 125859,
		"path": "../public/posters/ata-nirjon-doporia.jpg"
	},
	"/posters/baghjan.jpg": {
		"type": "image/jpeg",
		"etag": "\"376a2-PzdBcQL9p4XGuDtEzir6b8BCsSw\"",
		"mtime": "2026-12-20T07:24:29.625Z",
		"size": 226978,
		"path": "../public/posters/baghjan.jpg"
	},
	"/posters/boroxun-songs-for-rain.jpg": {
		"type": "image/jpeg",
		"etag": "\"464d7-VB5+LCS4WQfVx5GtPRsGzla6Gt4\"",
		"mtime": "2026-12-20T07:24:29.626Z",
		"size": 287959,
		"path": "../public/posters/boroxun-songs-for-rain.jpg"
	},
	"/posters/river-tales.jpg": {
		"type": "image/jpeg",
		"etag": "\"24f42-TAkfVrxPcQA7SWzZVQ55sm2y/rE\"",
		"mtime": "2026-12-20T07:24:29.630Z",
		"size": 151362,
		"path": "../public/posters/river-tales.jpg"
	},
	"/posters/tasam.jpg": {
		"type": "image/jpeg",
		"etag": "\"60e29-S4Ktwj7ZJjp+2VPA00mOsVtwr8c\"",
		"mtime": "2026-12-20T07:24:29.637Z",
		"size": 396841,
		"path": "../public/posters/tasam.jpg"
	},
	"/posters/in-the-swirls.jpg": {
		"type": "image/jpeg",
		"etag": "\"5971c-fyQxNEZ0vFTDzT1yJhynyD4BhLs\"",
		"mtime": "2026-12-20T07:24:29.629Z",
		"size": 366364,
		"path": "../public/posters/in-the-swirls.jpg"
	},
	"/posters/kangbo-aloti-the-lost-path.jpg": {
		"type": "image/jpeg",
		"etag": "\"8e637-A7+NG+oO3bsRPVbLTRJJCLK6PCE\"",
		"mtime": "2026-12-20T07:24:29.637Z",
		"size": 583223,
		"path": "../public/posters/kangbo-aloti-the-lost-path.jpg"
	},
	"/posters/vut-jolikia.jpg": {
		"type": "image/jpeg",
		"etag": "\"1571b-P0a/fREGFBLi1FsvBO8qNsIwdaQ\"",
		"mtime": "2026-12-20T07:24:29.631Z",
		"size": 87835,
		"path": "../public/posters/vut-jolikia.jpg"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_2_rVYT = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_2_rVYT
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };

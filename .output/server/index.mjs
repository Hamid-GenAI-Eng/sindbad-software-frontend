globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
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
	"/assets/bands-C2QOU7nb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4da7-8KsekxmEs3fFMQ4jQd1aiOXpmp4\"",
		"mtime": "2026-08-30T06:41:13.948Z",
		"size": 19879,
		"path": "../public/assets/bands-C2QOU7nb.js"
	},
	"/assets/calendar-6DyjGkAz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fd-gIRu4pmqdaeJWoI2DmZaBjTxQxo\"",
		"mtime": "2026-08-30T06:41:13.949Z",
		"size": 253,
		"path": "../public/assets/calendar-6DyjGkAz.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ\"",
		"mtime": "2026-08-17T15:02:20.327Z",
		"size": 174,
		"path": "../public/robots.txt"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"1cf7-CNNvdh6WGqePOjsew/ii3aFPs0Q\"",
		"mtime": "2026-08-17T15:02:20.325Z",
		"size": 7415,
		"path": "../public/favicon.png"
	},
	"/assets/chevron-right-D7pfm6j4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7e-eXV2FYVL5468yZTpPeO1fYf4pWg\"",
		"mtime": "2026-08-30T06:41:13.949Z",
		"size": 126,
		"path": "../public/assets/chevron-right-D7pfm6j4.js"
	},
	"/assets/avatar-admin-BUoMJTb6.png": {
		"type": "image/png",
		"etag": "\"1d863-jSWQfb+wd99y2/mKVeOLYKD7YbI\"",
		"mtime": "2026-08-30T06:41:13.980Z",
		"size": 120931,
		"path": "../public/assets/avatar-admin-BUoMJTb6.png"
	},
	"/assets/clock-BKBW0uks.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-XMVX/d+alpax4CLPG8pgKRsro3M\"",
		"mtime": "2026-08-30T06:41:13.950Z",
		"size": 165,
		"path": "../public/assets/clock-BKBW0uks.js"
	},
	"/assets/DashboardLayout-Ht639bWL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a1c-1HwDXGe2NmGbbo88yecucZu37ik\"",
		"mtime": "2026-08-30T06:41:13.947Z",
		"size": 10780,
		"path": "../public/assets/DashboardLayout-Ht639bWL.js"
	},
	"/assets/funnel-D84Z9ZqH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc-dWALQQDQEdo1usxZKjIaeekfXiw\"",
		"mtime": "2026-08-30T06:41:13.958Z",
		"size": 252,
		"path": "../public/assets/funnel-D84Z9ZqH.js"
	},
	"/assets/expenses-BDFAi_J-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5493-4H4iQbDH9n2ABlYWez/mZWRlr/A\"",
		"mtime": "2026-08-30T06:41:13.951Z",
		"size": 21651,
		"path": "../public/assets/expenses-BDFAi_J-.js"
	},
	"/assets/hero-park-RzcrJyQb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36-/GEZ9793v1PevELUGY7JYhcmp6M\"",
		"mtime": "2026-08-30T06:41:13.959Z",
		"size": 54,
		"path": "../public/assets/hero-park-RzcrJyQb.js"
	},
	"/assets/dashboard-DPUU6nzL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9c8c-F7T9jnwypJhdh1J76sq+H/7Tj6o\"",
		"mtime": "2026-08-30T06:41:13.950Z",
		"size": 40076,
		"path": "../public/assets/dashboard-DPUU6nzL.js"
	},
	"/assets/landmark-5xLFkqpT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18c-afN8Uu1MbOSN7Q7NfAU6fd4eeTk\"",
		"mtime": "2026-08-30T06:41:13.960Z",
		"size": 396,
		"path": "../public/assets/landmark-5xLFkqpT.js"
	},
	"/assets/link-CJ4YP44i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a8f-Dcw4FhgPwY+QRPzwHHshjwCXNR0\"",
		"mtime": "2026-08-30T06:41:13.960Z",
		"size": 27279,
		"path": "../public/assets/link-CJ4YP44i.js"
	},
	"/assets/manage-invoices-CqtFP-vZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b41-oIMML+vUT1xmsFLun9f83a1zTkI\"",
		"mtime": "2026-08-30T06:41:13.961Z",
		"size": 6977,
		"path": "../public/assets/manage-invoices-CqtFP-vZ.js"
	},
	"/assets/minus-CVVH-j7n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"71-QXOZbNug+qXMdzBMJLeMnhRdafw\"",
		"mtime": "2026-08-30T06:41:13.961Z",
		"size": 113,
		"path": "../public/assets/minus-CVVH-j7n.js"
	},
	"/assets/generateCategoricalChart-Bt3m9uuT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58d3e-f+/XtilUwYXjMYc53EJ8QxUVwqk\"",
		"mtime": "2026-08-30T06:41:13.959Z",
		"size": 363838,
		"path": "../public/assets/generateCategoricalChart-Bt3m9uuT.js"
	},
	"/assets/plus-CuQS6y-d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc-Pulh7CDyIVCGaIMidGVwi761en0\"",
		"mtime": "2026-08-30T06:41:13.962Z",
		"size": 220,
		"path": "../public/assets/plus-CuQS6y-d.js"
	},
	"/assets/pos-BjZP1bTa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"331d-RP/yKZp40Jip+RaB2w7FGIO/2Jc\"",
		"mtime": "2026-08-30T06:41:13.963Z",
		"size": 13085,
		"path": "../public/assets/pos-BjZP1bTa.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-08-30T06:41:13.963Z",
		"size": 716,
		"path": "../public/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/PieChart-NcrH2Yq3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f1a-fx6rYDD7ZwGVOYPVUfjxigrBvLA\"",
		"mtime": "2026-08-30T06:41:13.947Z",
		"size": 36634,
		"path": "../public/assets/PieChart-NcrH2Yq3.js"
	},
	"/assets/routes-DNB_D-Be.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14a9-6mGiSQLEiAXpRFursfET+5KOEZE\"",
		"mtime": "2026-08-30T06:41:13.963Z",
		"size": 5289,
		"path": "../public/assets/routes-DNB_D-Be.js"
	},
	"/assets/index-Cvah30nE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4cf39-NWrAtPr9WH/8/Ed1ZIW+nZhOOJo\"",
		"mtime": "2026-08-30T06:41:13.946Z",
		"size": 315193,
		"path": "../public/assets/index-Cvah30nE.js"
	},
	"/assets/pos-beep-CaV-tMIk.wav": {
		"type": "audio/wav",
		"etag": "\"754e-q7hL9K2As1+SEeXX1rZlg2rTkR4\"",
		"mtime": "2026-08-30T06:41:13.981Z",
		"size": 30030,
		"path": "../public/assets/pos-beep-CaV-tMIk.wav"
	},
	"/assets/hero-park-rvsianeg.jpg": {
		"type": "image/jpeg",
		"etag": "\"21e1f-KhmwhXlEoiROV9vmJNfikk0aVP4\"",
		"mtime": "2026-08-30T06:41:13.980Z",
		"size": 138783,
		"path": "../public/assets/hero-park-rvsianeg.jpg"
	},
	"/assets/search-BuovkeVw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"aa-5XtTEqK2fyU5x/Qt4UX453179wQ\"",
		"mtime": "2026-08-30T06:41:13.964Z",
		"size": 170,
		"path": "../public/assets/search-BuovkeVw.js"
	},
	"/assets/sindbad-logo-BROPXMBC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"504-HZjEM9ofCGRz50a6NcgiJti169Y\"",
		"mtime": "2026-08-30T06:41:13.965Z",
		"size": 1284,
		"path": "../public/assets/sindbad-logo-BROPXMBC.js"
	},
	"/assets/settings-A2Qib9Ad.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bea-mfTHfG2HeIu6IigB91qfNRnjbZY\"",
		"mtime": "2026-08-30T06:41:13.964Z",
		"size": 7146,
		"path": "../public/assets/settings-A2Qib9Ad.js"
	},
	"/assets/sidebar-bumper-CzGwYOoh.jpg": {
		"type": "image/jpeg",
		"etag": "\"14434-wlM5RKsAi0w8twpqaoehvjD1254\"",
		"mtime": "2026-08-30T06:41:13.981Z",
		"size": 82996,
		"path": "../public/assets/sidebar-bumper-CzGwYOoh.jpg"
	},
	"/assets/ThermalReceipt-B5ZcZ8gA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb6-yceArLMgvJrDE2tDR9HDVHkbpBs\"",
		"mtime": "2026-08-30T06:41:13.948Z",
		"size": 2998,
		"path": "../public/assets/ThermalReceipt-B5ZcZ8gA.js"
	},
	"/assets/ticket-2grSn_NB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13d-0BaB01Aq5hixCO5hKNEB5I7Piro\"",
		"mtime": "2026-08-30T06:41:13.965Z",
		"size": 317,
		"path": "../public/assets/ticket-2grSn_NB.js"
	},
	"/assets/tickets-BYeHIEVv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46be-iv+Acb1tYrIkSJs/bqV5e2eO6HE\"",
		"mtime": "2026-08-30T06:41:13.966Z",
		"size": 18110,
		"path": "../public/assets/tickets-BYeHIEVv.js"
	},
	"/assets/tokens-CkXZtHhY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55ac-kb2Q4CO96NHG6CG7euhn+TzIJRQ\"",
		"mtime": "2026-08-30T06:41:13.967Z",
		"size": 21932,
		"path": "../public/assets/tokens-CkXZtHhY.js"
	},
	"/assets/trash-a5tVm_kJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8-XoioUkB4iITXz5h7+yN0lf1RW2Y\"",
		"mtime": "2026-08-30T06:41:13.970Z",
		"size": 248,
		"path": "../public/assets/trash-a5tVm_kJ.js"
	},
	"/assets/trash-2-ZPkLDhER.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"144-g7NtnGjWj62qFLVAuX/Uoh9cGXc\"",
		"mtime": "2026-08-30T06:41:13.970Z",
		"size": 324,
		"path": "../public/assets/trash-2-ZPkLDhER.js"
	},
	"/assets/trending-down-DeGR7fO6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"267-qzp5CWKxeA/xSEbmDZ26K+OtOx4\"",
		"mtime": "2026-08-30T06:41:13.970Z",
		"size": 615,
		"path": "../public/assets/trending-down-DeGR7fO6.js"
	},
	"/assets/useNavigate-BE50xZjc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fa4-gc4aK9rnATilEpt4hxy9fhxpHKA\"",
		"mtime": "2026-08-30T06:41:13.971Z",
		"size": 8100,
		"path": "../public/assets/useNavigate-BE50xZjc.js"
	},
	"/assets/styles-Bimm27Sz.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1ac9f-ZiJMLUk0zw2SW5DUezkTRIB9QAw\"",
		"mtime": "2026-08-30T06:41:13.983Z",
		"size": 109727,
		"path": "../public/assets/styles-Bimm27Sz.css"
	},
	"/assets/users-D621DwzH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e-SCrhTGywiHpdAXnNgdWVyEnQJvk\"",
		"mtime": "2026-08-30T06:41:13.971Z",
		"size": 302,
		"path": "../public/assets/users-D621DwzH.js"
	},
	"/assets/wallet-DE8SeOw4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11a-1THaJ7h/zhowFK3fNpKXyIyrqOw\"",
		"mtime": "2026-08-30T06:41:13.976Z",
		"size": 282,
		"path": "../public/assets/wallet-DE8SeOw4.js"
	},
	"/assets/x-BF0L2_Fg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110-IRKlgg6t73ddEpJDYAMJX5gB/sQ\"",
		"mtime": "2026-08-30T06:41:13.978Z",
		"size": 272,
		"path": "../public/assets/x-BF0L2_Fg.js"
	},
	"/assets/sindbad-logo-WN1cAYAS.png": {
		"type": "image/png",
		"etag": "\"c5459-ppZ62kD/di9CnwUpiHLrObIkvfg\"",
		"mtime": "2026-08-30T06:41:13.982Z",
		"size": 808025,
		"path": "../public/assets/sindbad-logo-WN1cAYAS.png"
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
var _lazy_nvWeij = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_nvWeij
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

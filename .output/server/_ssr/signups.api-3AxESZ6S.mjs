import { n as string, t as object } from "../_libs/zod.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/signups.api-3AxESZ6S.js
var name = string().trim().min(2, "Please enter your name").max(150, "Name is too long");
var email = string().trim().toLowerCase().email("Please enter a valid email").max(200);
var phone = string().trim().regex(/^\+?[\d\s()-]{7,25}$/, "Please enter a valid phone number").refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter a valid phone number");
var trap = string().max(200).optional();
var filmmakerSchema = object({
	name,
	email,
	phone,
	profileLink: string().trim().max(500, "Link is too long").refine((v) => v === "" || /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v), { message: "Please enter a valid link" }).optional(),
	trap
});
var audienceSchema = object({
	name,
	mobile: phone,
	email,
	trap
});
var DEFAULT_API_BASE_URL = "https://api.cinebenk.com";
var apiFieldToFormField = {
	name: "name",
	email: "email",
	mobile_number: "phone",
	phone_number: "phone",
	profile_link: "profileLink"
};
function getApiBaseUrl() {
	return ((typeof processModule !== "undefined" ? processModule.env["API_BASE_URL"] || processModule.env["VITE_API_BASE_URL"] : void 0) || {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/"
	}["VITE_API_BASE_URL"] || DEFAULT_API_BASE_URL).replace(/\/+$/, "");
}
function parseApiError(status, body) {
	if (body && typeof body === "object" && "detail" in body) {
		const detail = body.detail;
		if (typeof detail === "string") return { error: detail };
		if (Array.isArray(detail)) {
			const fieldErrors = {};
			const messages = [];
			for (const rawItem of detail) {
				const item = rawItem;
				const msg = typeof item?.msg === "string" ? item.msg : "";
				if (msg) messages.push(msg);
				const lastLoc = Array.isArray(item?.loc) ? item.loc[item.loc.length - 1] : void 0;
				const mappedField = typeof lastLoc === "string" ? apiFieldToFormField[lastLoc] : void 0;
				if (mappedField && msg && fieldErrors[mappedField] === void 0) fieldErrors[mappedField] = msg;
			}
			if (messages.length > 0) return Object.keys(fieldErrors).length > 0 ? {
				error: messages.join("; "),
				fieldErrors
			} : { error: messages.join("; ") };
		}
	}
	return { error: `API responded with status ${status}` };
}
async function postSignup(path, body, trap) {
	if (trap) return { ok: true };
	const url = `${getApiBaseUrl()}${path}`;
	console.info(`[signups] POST ${url}`);
	try {
		const response = await fetch(url, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json"
			},
			body: JSON.stringify(body)
		});
		if (!response.ok) {
			let parsedBody;
			try {
				parsedBody = await response.json();
			} catch {
				parsedBody = void 0;
			}
			const parsedError = parseApiError(response.status, parsedBody);
			console.error(`[signups] POST ${url} failed (${response.status})`, parsedBody ?? parsedError.error);
			return {
				ok: false,
				...parsedError
			};
		}
		const created = await response.json();
		console.info(`[signups] POST ${url} succeeded`, { id: created.id });
		return typeof created.id === "number" ? {
			ok: true,
			id: created.id
		} : { ok: true };
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		console.error(`[signups] POST ${url} request error`, error);
		return {
			ok: false,
			error: message
		};
	}
}
async function submitFilmmakerSignup(data) {
	return postSignup("/api/filmmakers", {
		name: data.name,
		phone_number: data.phone,
		email: data.email,
		profile_link: data.profileLink ? data.profileLink : null
	}, data.trap);
}
async function submitAudienceSignup(data) {
	return postSignup("/api/audience", {
		name: data.name,
		mobile_number: data.mobile,
		email: data.email
	}, data.trap);
}
//#endregion
export { submitFilmmakerSignup as i, filmmakerSchema as n, submitAudienceSignup as r, audienceSchema as t };

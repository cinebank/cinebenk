import { a as string, i as object, n as _enum, r as boolean, t as number } from "../_libs/zod.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/signups.api-BJuHEyol.js
var FILM_CATEGORIES = [
	"Feature Film",
	"Short Film",
	"Documentary",
	"Animation"
];
function countWords(text) {
	const trimmed = text.trim();
	if (!trimmed) return 0;
	return trimmed.split(/\s+/).length;
}
var linkPattern = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(:\d+)?([/?#]\S*)?$/i;
var name = string().trim().min(2, "Please enter your full name").max(150, "Name is too long");
var email = string().trim().toLowerCase().email("Please enter a valid email address").max(200);
var phone = string().trim().regex(/^\+?[\d\s()-]{7,25}$/, "Please enter a valid mobile number").refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter a valid mobile number");
var trap = string().max(200).optional();
var filmmakerSchema = object({
	name,
	phone,
	email,
	state: string().trim().min(2, "Please enter your state or province").max(120, "State / Province is too long"),
	country: string().trim().min(2, "Please enter your country").max(120, "Country name is too long"),
	filmTitle: string().trim().min(1, "Please enter the film title").max(200, "Film title is too long"),
	directorName: string().trim().min(2, "Please enter the director's name").max(150, "Director's name is too long"),
	producerName: string().trim().min(2, "Please enter the producer's name or production house").max(200, "Producer / production house name is too long"),
	filmCategory: _enum(FILM_CATEGORIES, { message: "Please select a film category" }),
	durationMinutes: number({ message: "Please enter duration in minutes" }).int("Duration must be a whole number of minutes").min(1, "Duration must be at least 1 minute").max(600, "Duration must be 600 minutes or less"),
	language: string().trim().min(2, "Please enter the film language").max(120, "Language is too long"),
	genre: string().trim().min(2, "Please enter the film genre").max(120, "Genre is too long"),
	completionYear: number({ message: "Please enter the year of completion" }).int("Year must be a whole number").min(1900, "Please enter a valid year").max((/* @__PURE__ */ new Date()).getFullYear() + 1, "Please enter a valid completion year"),
	screenerLink: string().trim().min(1, "Please provide a private or unlisted screener link").max(500, "Link is too long").refine((v) => linkPattern.test(v), "Please enter a valid screener link"),
	screenerPassword: string().trim().max(200, "Screener password is too long").optional(),
	trailerLink: string().trim().max(500, "Link is too long").refine((v) => v === "" || linkPattern.test(v), "Please enter a valid trailer link").optional(),
	synopsis: string().trim().min(10, "Please enter a synopsis (at least 10 characters)").refine((v) => countWords(v) <= 300, "Film synopsis must be 300 words or fewer"),
	declaration: boolean().refine((v) => v === true, "Please confirm the declaration before submitting"),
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
	mobile_number: "phone",
	phone_number: "phone",
	email: "email",
	state_province: "state",
	country: "country",
	film_title: "filmTitle",
	director_name: "directorName",
	producer_name: "producerName",
	film_category: "filmCategory",
	duration_minutes: "durationMinutes",
	language: "language",
	genre: "genre",
	year_of_completion: "completionYear",
	screener_link: "screenerLink",
	screener_password: "screenerPassword",
	trailer_link: "trailerLink",
	synopsis: "synopsis",
	declaration_accepted: "declaration"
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
async function postSubmission(path, body, trap) {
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
	return postSubmission("/api/filmmakers", {
		name: data.name,
		phone_number: data.phone,
		email: data.email,
		state_province: data.state,
		country: data.country,
		film_title: data.filmTitle,
		director_name: data.directorName,
		producer_name: data.producerName,
		film_category: data.filmCategory,
		duration_minutes: data.durationMinutes,
		language: data.language,
		genre: data.genre,
		year_of_completion: data.completionYear,
		screener_link: data.screenerLink,
		screener_password: data.screenerPassword ? data.screenerPassword : null,
		trailer_link: data.trailerLink ? data.trailerLink : null,
		synopsis: data.synopsis,
		declaration_accepted: data.declaration
	}, data.trap);
}
async function submitAudienceSignup(data) {
	return postSubmission("/api/audience", {
		name: data.name,
		mobile_number: data.mobile,
		email: data.email
	}, data.trap);
}
//#endregion
export { submitAudienceSignup as a, filmmakerSchema as i, audienceSchema as n, submitFilmmakerSignup as o, countWords as r, FILM_CATEGORIES as t };

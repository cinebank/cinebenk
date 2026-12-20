import { a as string, i as object, n as _enum, r as boolean, t as number } from "../_libs/zod.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/signups.api-CsI0GXvz.js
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
function getMaxCompletionYear() {
	return (/* @__PURE__ */ new Date()).getFullYear() + 2;
}
var linkPattern = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(:\d+)?([/?#]\S*)?$/i;
var name = string().trim().min(2, "Please enter your full name").max(150, "Name is too long");
var email = string().trim().toLowerCase().email("Please enter a valid email address").max(200);
var phone = string().trim().regex(/^\+?[\d\s()-]{7,25}$/, "Please enter a valid mobile number").refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter a valid mobile number");
var countryCode = string().trim().min(1, "Please select a country code").max(10, "Country code is too long").default("+91");
var mobileNumber = string().trim().min(5, "Please enter a valid mobile number").max(25, "Mobile number is too long").regex(/^\+?[\d\s()-]{5,25}$/, "Please enter a valid mobile number").refine((v) => v.replace(/\D/g, "").length >= 5, "Please enter a valid mobile number");
var trap = string().max(200).optional();
var filmmakerSchema = object({
	name,
	countryCode,
	phone: mobileNumber,
	email,
	state: string().trim().min(2, "Please enter your state or province").max(120, "State / Province is too long"),
	country: string().trim().min(2, "Please enter your country").max(120, "Country name is too long"),
	profileLink: string().trim().max(500, "Profile link is too long").refine((v) => v === "" || linkPattern.test(v), "Please enter a valid profile link").optional(),
	filmTitle: string().trim().min(1, "Please enter the film title").max(255, "Film title is too long"),
	directorName: string().trim().min(2, "Please enter the director's name").max(150, "Director's name is too long"),
	producerName: string().trim().min(2, "Please enter the producer's name or production house").max(200, "Producer / production house name is too long"),
	filmCategory: _enum(FILM_CATEGORIES, { message: "Please select a film category" }),
	durationMinutes: number({ message: "Please enter duration in minutes" }).int("Duration must be a whole number of minutes").min(1, "Duration must be at least 1 minute").max(1e3, "Duration must be 1000 minutes or less"),
	language: string().trim().min(2, "Please enter the film language").max(100, "Language is too long"),
	genre: string().trim().min(2, "Please enter the film genre").max(150, "Genre is too long"),
	completionYear: number({ message: "Please enter the year of completion" }).int("Year must be a whole number").min(1900, "Please enter a valid year").refine((year) => year <= getMaxCompletionYear(), { error: () => `Year cannot be later than ${getMaxCompletionYear()}` }),
	screenerLink: string().trim().min(5, "Please provide a valid private or unlisted screener link").max(500, "Link is too long").refine((v) => linkPattern.test(v), "Please enter a valid screener link"),
	screenerPassword: string().optional(),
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
	full_name: "name",
	country_code: "phone",
	mobile_number: "phone",
	email: "email",
	state_province: "state",
	country: "country",
	profile_link: "profileLink",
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
	rights_confirmed: "declaration"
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
		full_name: data.name,
		email: data.email,
		country_code: data.countryCode,
		mobile_number: data.phone,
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
		rights_confirmed: data.declaration,
		profile_link: data.profileLink ? data.profileLink : null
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
export { getMaxCompletionYear as a, filmmakerSchema as i, audienceSchema as n, submitAudienceSignup as o, countWords as r, submitFilmmakerSignup as s, FILM_CATEGORIES as t };

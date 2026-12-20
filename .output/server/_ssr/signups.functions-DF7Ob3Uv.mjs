import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { i as filmmakerSchema, n as audienceSchema, o as submitAudienceSignup, s as submitFilmmakerSignup } from "./signups.api-CsI0GXvz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signups.functions-DF7Ob3Uv.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
async function saveFilmmaker(data) {
	return submitFilmmakerSignup(data);
}
async function saveAudience(data) {
	return submitAudienceSignup(data);
}
var registerFilmmaker_createServerFn_handler = createServerRpc({
	id: "c61b4d0358d620c5645dd8e8367d080e1ebc0e1758ed252f6ca6a7e51f9dc03c",
	name: "registerFilmmaker",
	filename: "src/lib/signups.functions.ts"
}, (opts) => registerFilmmaker.__executeServer(opts));
var registerFilmmaker = createServerFn({ method: "POST" }).inputValidator((d) => filmmakerSchema.parse(d)).handler(registerFilmmaker_createServerFn_handler, async ({ data }) => saveFilmmaker(data));
var requestEarlyAccess_createServerFn_handler = createServerRpc({
	id: "10f67e04569b0358d492abd896076b9e83dd336ba61d1e443b57d9bc2c8015d1",
	name: "requestEarlyAccess",
	filename: "src/lib/signups.functions.ts"
}, (opts) => requestEarlyAccess.__executeServer(opts));
var requestEarlyAccess = createServerFn({ method: "POST" }).inputValidator((d) => audienceSchema.parse(d)).handler(requestEarlyAccess_createServerFn_handler, async ({ data }) => saveAudience(data));
//#endregion
export { registerFilmmaker_createServerFn_handler, requestEarlyAccess_createServerFn_handler };

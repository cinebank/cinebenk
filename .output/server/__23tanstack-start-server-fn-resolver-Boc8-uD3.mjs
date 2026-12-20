//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-Boc8-uD3.js
var manifest = {
	"10f67e04569b0358d492abd896076b9e83dd336ba61d1e443b57d9bc2c8015d1": {
		functionName: "requestEarlyAccess_createServerFn_handler",
		importer: () => import("./_ssr/signups.functions-DF7Ob3Uv.mjs")
	},
	"c61b4d0358d620c5645dd8e8367d080e1ebc0e1758ed252f6ca6a7e51f9dc03c": {
		functionName: "registerFilmmaker_createServerFn_handler",
		importer: () => import("./_ssr/signups.functions-DF7Ob3Uv.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };

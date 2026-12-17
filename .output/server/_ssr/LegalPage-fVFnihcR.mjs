import { t as Link } from "../_libs/@tanstack/react-router~router-Bh42H6uC~terms-CXfQ-OAV~privacy-C9CBNlrS~routes-DcUCHXUp+[...].mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as ArrowLeft } from "../_libs/lucide-react2.mjs";
import { n as SiteFooter, t as BrandMark } from "./SiteFooter-jac5tdY5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LegalPage-fVFnihcR.js
var import_jsx_runtime = require_jsx_runtime();
function LegalPage({ title }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "cb-legal-shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "cb-topbar",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					className: "cb-brand",
					to: "/",
					"aria-label": "CineBenk home",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "cb-brand-name",
						children: "CINEBENK"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					className: "cb-nav-cta",
					to: "/",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { "aria-hidden": true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Back to home" }) })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "cb-legal-main",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "cb-legal-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "cb-legal-note",
						children: "This page is intentionally blank and will be updated before launch."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { LegalPage as t };

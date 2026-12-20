import { n as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { i as useRouter } from "../_libs/@tanstack/react-router~server-04wMG1C3~router-zhQMu2jN~terms-CXfQ-OAV~privacy-C9CBNlr~bztzsgdt+[...].mjs";
import { t as isRedirect } from "../_libs/tanstack__router-core.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-zhQMu2jN~terms-CXfQ-OAV~privacy-C9CBNlrS~routes-B5IJxWNF+[...].mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { a as Pause, c as ChevronsUpDown, d as ChevronLeft, f as ChevronDown, i as Play, l as ChevronUp, n as Search, o as Clapperboard, p as Check, r as Plus, s as CircleCheck, t as X, u as ChevronRight } from "../_libs/lucide-react3.mjs";
import { n as SiteFooter, t as BrandMark } from "./SiteFooter-jac5tdY5.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query2.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-Boc8-uD3.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { a as getMaxCompletionYear, i as filmmakerSchema, n as audienceSchema, o as submitAudienceSignup, r as countWords, s as submitFilmmakerSignup, t as FILM_CATEGORIES } from "./signups.api-CsI0GXvz.mjs";
import { n as getCountries, t as getCountryCallingCode } from "../_libs/libphonenumber-js.mjs";
import { t as _e } from "../_libs/cmdk.mjs";
import { n as CheckboxIndicator, s as Slot, t as Checkbox$1 } from "../_libs/@radix-ui/react-checkbox~routes-B5IJxWNF+[...].mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog~routes-B5IJxWNF+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { i as PopoverTrigger$1, n as PopoverContent$1, r as PopoverPortal, t as Popover$1 } from "../_libs/@radix-ui/react-popover~routes-B5IJxWNF+[...].mjs";
import { t as Label$1 } from "../_libs/radix-ui__react-label.mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select~routes-B5IJxWNF+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B5IJxWNF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var filmmaker_login_default = "/assets/filmmaker-login-2DFBxLck.jpg";
var viewer_home_default = "/assets/viewer-home-Deehyw5G.jpg";
var workspace_agreements_default = "/assets/workspace-agreements-CdTQj_TV.jpg";
var workspace_analytics_default = "/assets/workspace-analytics-D4uLBBRY.jpg";
var workspace_catalog_default = "/assets/workspace-catalog-zQcQmxJX.png";
var workspace_earnings_default = "/assets/workspace-earnings-9EDp8Tmm.jpg";
var workspace_overview_default = "/assets/workspace-overview-1YBbLIG-.jpg";
var workspace_submissions_default = "/assets/workspace-submissions-Cr8hnXLS.jpg";
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-[70] bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-[70] grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var Command$1 = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e, {
	ref,
	className: cn("flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground", className),
	...props
}));
Command$1.displayName = _e.displayName;
var CommandInput = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex items-center border-b px-3",
	"cmdk-input-wrapper": "",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "mr-2 h-4 w-4 shrink-0 opacity-50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Input, {
		ref,
		className: cn("flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	})]
}));
CommandInput.displayName = _e.Input.displayName;
var CommandList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.List, {
	ref,
	className: cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className),
	...props
}));
CommandList.displayName = _e.List.displayName;
var CommandEmpty = import_react.forwardRef((props, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Empty, {
	ref,
	className: "py-6 text-center text-sm",
	...props
}));
CommandEmpty.displayName = _e.Empty.displayName;
var CommandGroup = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Group, {
	ref,
	className: cn("overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", className),
	...props
}));
CommandGroup.displayName = _e.Group.displayName;
var CommandSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Separator, {
	ref,
	className: cn("-mx-1 h-px bg-border", className),
	...props
}));
CommandSeparator.displayName = _e.Separator.displayName;
var CommandItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Item, {
	ref,
	className: cn("relative flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm data-[selected=true]:outline-hidden data-[disabled=true]:pointer-events-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", className),
	...props
}));
CommandItem.displayName = _e.Item.displayName;
var CommandShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest text-muted-foreground", className),
		...props
	});
};
CommandShortcut.displayName = "CommandShortcut";
var Popover = Popover$1;
var PopoverTrigger = PopoverTrigger$1;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, disablePortal = false, ...props }, ref) => {
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent$1, {
		ref,
		align,
		sideOffset,
		className: cn("z-[80] w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
		...props
	});
	return disablePortal ? content : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPortal, { children: content });
});
PopoverContent.displayName = PopoverContent$1.displayName;
function toFlagEmoji(iso) {
	return iso.toUpperCase().replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
}
function buildCountryOptions() {
	const regionNames = typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function" ? new Intl.DisplayNames(["en"], { type: "region" }) : null;
	return getCountries().map((iso) => {
		return {
			iso,
			name: regionNames?.of(iso) ?? iso,
			dialCode: `+${getCountryCallingCode(iso)}`,
			flag: toFlagEmoji(iso)
		};
	}).sort((a, b) => {
		if (a.iso === "IN") return -1;
		if (b.iso === "IN") return 1;
		return a.name.localeCompare(b.name);
	});
}
function CountryCodePicker({ value, onChange, disablePortal = false }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const options = (0, import_react.useMemo)(() => buildCountryOptions(), []);
	const selected = options.find((item) => item.iso === value) ?? options[0] ?? {
		iso: "IN",
		name: "India",
		dialCode: "+91",
		flag: "🇮🇳"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type: "hidden",
		name: "countryCode",
		value: selected.dialCode
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "combobox",
				"aria-expanded": open,
				"aria-label": `Country code (${selected.name} ${selected.dialCode})`,
				className: "inline-flex h-11 shrink-0 items-center justify-between gap-2 rounded-md border border-input bg-background/60 px-3 text-sm text-foreground shadow-sm transition-colors hover:bg-background/80 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1.5 whitespace-nowrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						children: selected.flag
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium tabular-nums",
						children: selected.dialCode
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsUpDown, {
					className: "size-3.5 opacity-60",
					"aria-hidden": true
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
			align: "start",
			disablePortal,
			className: "w-[300px] border-border bg-card p-0 text-card-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$1, {
				className: "bg-card text-card-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, { placeholder: "Search country or code (e.g. India, +91)..." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandList, {
					className: "max-h-[260px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "No country found." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, { children: options.map((entry) => {
						const isSelected = entry.iso === selected.iso;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
							value: `${entry.name} ${entry.iso} ${entry.dialCode}`,
							onSelect: () => {
								onChange(entry.iso, entry.dialCode);
								setOpen(false);
							},
							className: "cursor-pointer justify-between gap-2 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex min-w-0 items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									children: entry.flag
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: entry.name
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground tabular-nums",
								children: [entry.dialCode, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: cn("size-3.5", isSelected ? "opacity-100" : "opacity-0"),
									"aria-hidden": true
								})]
							})]
						}, entry.iso);
					}) })]
				})]
			})
		})]
	})] });
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label$1, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Label$1.displayName;
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-hidden focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm focus:outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var registerFilmmaker = createServerFn({ method: "POST" }).inputValidator((d) => filmmakerSchema.parse(d)).handler(createSsrRpc("c61b4d0358d620c5645dd8e8367d080e1ebc0e1758ed252f6ca6a7e51f9dc03c"));
var requestEarlyAccess = createServerFn({ method: "POST" }).inputValidator((d) => audienceSchema.parse(d)).handler(createSsrRpc("10f67e04569b0358d492abd896076b9e83dd336ba61d1e443b57d9bc2c8015d1"));
var SUBMISSION_GUIDELINES = [
	"Feature films, short films, documentaries and animated films are welcome.",
	"Films in all languages are accepted.",
	"Films in languages other than English should preferably include English subtitles.",
	"Provide a working, private or unlisted screener link.",
	"Include the screening password, if applicable.",
	"The submitter must hold the necessary rights or authorization to submit the film.",
	"Submission does not guarantee selection or distribution.",
	"Our curation team will review your submission and contact you if your film is shortlisted."
];
function formatPhoneWithCountryCode(countryCode, rawPhone) {
	const trimmed = rawPhone.trim();
	if (!trimmed) return "";
	if (trimmed.startsWith("+")) return trimmed;
	return `${countryCode} ${trimmed}`;
}
function fieldErrors(error, aliasMap) {
	const out = {};
	for (const issue of error.issues) {
		const rawKey = issue.path[0];
		if (typeof rawKey === "string" && rawKey !== "trap") {
			const key = aliasMap?.[rawKey] ?? rawKey;
			if (out[key] === void 0) out[key] = issue.message;
		}
	}
	return out;
}
function mapServerFieldErrors(raw) {
	const out = {};
	for (const [key, msg] of Object.entries(raw)) if (key !== "trap") out[key] = msg;
	return out;
}
function canUseDirectCorsFallback() {
	if (typeof window === "undefined") return false;
	const { hostname } = window.location;
	return hostname !== "localhost" && hostname !== "127.0.0.1";
}
async function submitWithFallback(serverCall, directCall, input, label) {
	try {
		return await serverCall(input);
	} catch (error) {
		if (canUseDirectCorsFallback()) {
			console.warn(`[${label}] serverFn unavailable, falling back to direct API`);
			return directCall(input.data);
		}
		throw error;
	}
}
function fieldAria(prefix, key, error) {
	return {
		"aria-invalid": error ? true : void 0,
		"aria-describedby": error ? `${prefix}-${key}-error` : void 0
	};
}
function FormField({ id, label, optional, hint, error, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
					htmlFor: id,
					className: "text-[13px] font-medium text-foreground/90",
					children: [label, optional ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-normal text-muted-foreground",
						children: " (Optional)"
					}) : null]
				}), hint]
			}),
			children,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${id}-error`,
				className: "text-xs text-destructive",
				children: error
			}) : null
		]
	});
}
/** Dedicated film submission form for independent filmmakers. */
function FilmSubmissionForm() {
	const sendFilmmaker = useServerFn(registerFilmmaker);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [countryIso, setCountryIso] = (0, import_react.useState)("IN");
	const [filmCategory, setFilmCategory] = (0, import_react.useState)("");
	const [synopsisWords, setSynopsisWords] = (0, import_react.useState)(0);
	const [declaration, setDeclaration] = (0, import_react.useState)(false);
	const mutation = useMutation({
		mutationFn: (input) => submitWithFallback(sendFilmmaker, submitFilmmakerSignup, input, "FilmSubmission"),
		onSuccess: (result) => {
			if (result.ok) {
				setErrors({});
				console.info("[FilmSubmission] submission saved", result.id ? { id: result.id } : "");
			} else {
				if (result.fieldErrors) setErrors(mapServerFieldErrors(result.fieldErrors));
				console.error("[FilmSubmission] submission failed:", result.error);
			}
		},
		onError: (error) => {
			console.error("[FilmSubmission] request error:", error);
		}
	});
	const done = mutation.data?.ok === true;
	const failed = mutation.isError || mutation.data?.ok === false;
	const clearError = (key) => {
		setErrors((prev) => {
			if (prev[key] === void 0) return prev;
			const next = { ...prev };
			delete next[key];
			return next;
		});
	};
	function handleSubmit(event) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		const value = (key) => {
			const entry = form.get(key);
			return typeof entry === "string" ? entry : "";
		};
		const parsed = filmmakerSchema.safeParse({
			name: value("name"),
			countryCode: value("countryCode") || "+91",
			phone: value("phone"),
			email: value("email"),
			state: value("state"),
			country: value("country"),
			profileLink: value("profileLink"),
			filmTitle: value("filmTitle"),
			directorName: value("directorName"),
			producerName: value("producerName"),
			filmCategory: filmCategory || void 0,
			durationMinutes: value("durationMinutes"),
			language: value("language"),
			genre: value("genre"),
			completionYear: value("completionYear"),
			screenerLink: value("screenerLink"),
			screenerPassword: value("screenerPassword"),
			trailerLink: value("trailerLink"),
			synopsis: value("synopsis"),
			declaration,
			trap: value("trap")
		});
		if (!parsed.success) {
			const nextErrors = fieldErrors(parsed.error, { countryCode: "phone" });
			console.warn("[FilmSubmission] validation failed:", nextErrors);
			setErrors(nextErrors);
			const firstKey = Object.keys(nextErrors)[0];
			if (firstKey) document.getElementById(`submit-${firstKey}`)?.focus();
			return;
		}
		setErrors({});
		console.info("[FilmSubmission] submitting...");
		mutation.mutate({ data: parsed.data });
	}
	function handleReset() {
		mutation.reset();
		setErrors({});
		setFilmCategory("");
		setSynopsisWords(0);
		setDeclaration(false);
	}
	const inputClass = "h-11 border-border-strong bg-background/60 focus-visible:ring-primary";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "cb-submit-form-card relative overflow-hidden rounded-[20px] border border-border-strong bg-card p-6 sm:p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": true,
			className: "pointer-events-none absolute -top-28 -right-28 size-72 rounded-full bg-primary/20 blur-3xl"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative",
			children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "rounded-2xl border border-border bg-background/60 p-6 sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
						className: "size-9 text-primary-glow",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-4 text-xl font-bold text-foreground",
						children: "Submission Received"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-[15px] leading-relaxed text-soft",
						children: "Thank you for submitting your film to Cinebenk. Our curation team will review your submission and get in touch if your film is shortlisted."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: handleReset,
						className: "mt-6 border-border-strong bg-transparent hover:bg-background/60",
						children: "Submit another film"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				noValidate: true,
				className: "space-y-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
								className: "flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-primary-glow uppercase",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block h-px w-5 bg-primary",
									"aria-hidden": true
								}), "Personal Information"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
									id: "submit-name",
									label: "Full Name",
									error: errors.name,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "submit-name",
										name: "name",
										type: "text",
										maxLength: 150,
										placeholder: "Your full name",
										autoComplete: "name",
										required: true,
										onChange: () => clearError("name"),
										...fieldAria("submit", "name", errors.name),
										className: inputClass
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
									id: "submit-email",
									label: "Email Address",
									error: errors.email,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "submit-email",
										name: "email",
										type: "email",
										maxLength: 200,
										placeholder: "you@example.com",
										autoComplete: "email",
										required: true,
										onChange: () => clearError("email"),
										...fieldAria("submit", "email", errors.email),
										className: inputClass
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
								id: "submit-phone",
								label: "Mobile Number (with country code)",
								error: errors.phone,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountryCodePicker, {
										value: countryIso,
										onChange: (iso) => {
											setCountryIso(iso);
											clearError("phone");
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "submit-phone",
										name: "phone",
										type: "tel",
										maxLength: 25,
										placeholder: "98765 43210",
										autoComplete: "tel-national",
										required: true,
										onChange: () => clearError("phone"),
										...fieldAria("submit", "phone", errors.phone),
										className: inputClass
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
									id: "submit-state",
									label: "State / Province",
									error: errors.state,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "submit-state",
										name: "state",
										type: "text",
										maxLength: 120,
										placeholder: "e.g. Maharashtra, California",
										autoComplete: "address-level1",
										required: true,
										onChange: () => clearError("state"),
										...fieldAria("submit", "state", errors.state),
										className: inputClass
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
									id: "submit-country",
									label: "Country",
									error: errors.country,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "submit-country",
										name: "country",
										type: "text",
										maxLength: 120,
										placeholder: "e.g. India, United States",
										autoComplete: "country-name",
										required: true,
										onChange: () => clearError("country"),
										...fieldAria("submit", "country", errors.country),
										className: inputClass
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
								id: "submit-profileLink",
								label: "Profile Link",
								optional: true,
								error: errors.profileLink,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "submit-profileLink",
									name: "profileLink",
									type: "url",
									maxLength: 500,
									placeholder: "Personal website, IMDb, portfolio, or social profile URL",
									autoComplete: "url",
									onChange: () => clearError("profileLink"),
									...fieldAria("submit", "profileLink", errors.profileLink),
									className: inputClass
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "space-y-4 border-t border-border pt-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
								className: "flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-primary-glow uppercase",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block h-px w-5 bg-primary",
									"aria-hidden": true
								}), "Film Information"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
								id: "submit-filmTitle",
								label: "Film Title",
								error: errors.filmTitle,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "submit-filmTitle",
									name: "filmTitle",
									type: "text",
									maxLength: 255,
									placeholder: "Enter the title of your film",
									required: true,
									onChange: () => clearError("filmTitle"),
									...fieldAria("submit", "filmTitle", errors.filmTitle),
									className: inputClass
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
									id: "submit-directorName",
									label: "Director's Name",
									error: errors.directorName,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "submit-directorName",
										name: "directorName",
										type: "text",
										maxLength: 150,
										placeholder: "Full name of director",
										required: true,
										onChange: () => clearError("directorName"),
										...fieldAria("submit", "directorName", errors.directorName),
										className: inputClass
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
									id: "submit-producerName",
									label: "Producer's Name / Production House",
									error: errors.producerName,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "submit-producerName",
										name: "producerName",
										type: "text",
										maxLength: 200,
										placeholder: "Producer or banner name",
										required: true,
										onChange: () => clearError("producerName"),
										...fieldAria("submit", "producerName", errors.producerName),
										className: inputClass
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
									id: "submit-filmCategory",
									label: "Film Category",
									error: errors.filmCategory,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: filmCategory,
										onValueChange: (val) => {
											setFilmCategory(val);
											clearError("filmCategory");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											id: "submit-filmCategory",
											...fieldAria("submit", "filmCategory", errors.filmCategory),
											className: "h-11 border-border-strong bg-background/60 focus:ring-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select category" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
											className: "border-border bg-card text-card-foreground",
											children: FILM_CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: category,
												className: "cursor-pointer",
												children: category
											}, category))
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
									id: "submit-durationMinutes",
									label: "Duration (in minutes)",
									error: errors.durationMinutes,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "submit-durationMinutes",
										name: "durationMinutes",
										type: "number",
										min: 1,
										max: 1e3,
										step: 1,
										placeholder: "e.g. 95",
										required: true,
										onChange: () => clearError("durationMinutes"),
										...fieldAria("submit", "durationMinutes", errors.durationMinutes),
										className: inputClass
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
										id: "submit-language",
										label: "Language",
										error: errors.language,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "submit-language",
											name: "language",
											type: "text",
											maxLength: 100,
											placeholder: "e.g. Assamese, Hindi",
											required: true,
											onChange: () => clearError("language"),
											...fieldAria("submit", "language", errors.language),
											className: inputClass
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
										id: "submit-genre",
										label: "Genre",
										error: errors.genre,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "submit-genre",
											name: "genre",
											type: "text",
											maxLength: 150,
											placeholder: "e.g. Drama, Thriller",
											required: true,
											onChange: () => clearError("genre"),
											...fieldAria("submit", "genre", errors.genre),
											className: inputClass
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
										id: "submit-completionYear",
										label: "Year of Completion",
										error: errors.completionYear,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "submit-completionYear",
											name: "completionYear",
											type: "number",
											min: 1900,
											max: getMaxCompletionYear(),
											step: 1,
											placeholder: "e.g. 2026",
											required: true,
											onChange: () => clearError("completionYear"),
											...fieldAria("submit", "completionYear", errors.completionYear),
											className: inputClass
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
									id: "submit-screenerLink",
									label: "Film Screener Link",
									error: errors.screenerLink,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "submit-screenerLink",
										name: "screenerLink",
										type: "url",
										maxLength: 500,
										placeholder: "Private or unlisted Vimeo / Drive URL",
										required: true,
										onChange: () => clearError("screenerLink"),
										...fieldAria("submit", "screenerLink", errors.screenerLink),
										className: inputClass
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
									id: "submit-screenerPassword",
									label: "Screener Password",
									optional: true,
									error: errors.screenerPassword,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "submit-screenerPassword",
										name: "screenerPassword",
										type: "text",
										placeholder: "Password, if protected",
										onChange: () => clearError("screenerPassword"),
										...fieldAria("submit", "screenerPassword", errors.screenerPassword),
										className: inputClass
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
								id: "submit-trailerLink",
								label: "Film Trailer Link",
								optional: true,
								error: errors.trailerLink,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "submit-trailerLink",
									name: "trailerLink",
									type: "url",
									maxLength: 500,
									placeholder: "YouTube or Vimeo trailer URL",
									onChange: () => clearError("trailerLink"),
									...fieldAria("submit", "trailerLink", errors.trailerLink),
									className: inputClass
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
								id: "submit-synopsis",
								label: "Film Synopsis (Maximum 300 words)",
								error: errors.synopsis,
								hint: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `text-xs tabular-nums ${synopsisWords > 300 ? "text-destructive" : "text-muted-foreground"}`,
									children: [synopsisWords, " / 300 words"]
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "submit-synopsis",
									name: "synopsis",
									rows: 4,
									placeholder: "Tell our curation team about your film, its story, and key creative vision...",
									required: true,
									onChange: (e) => {
										setSynopsisWords(countWords(e.target.value));
										clearError("synopsis");
									},
									...fieldAria("submit", "synopsis", errors.synopsis),
									className: "min-h-[112px] border-border-strong bg-background/60 leading-relaxed focus-visible:ring-primary"
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 border-t border-border pt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 rounded-xl border border-border bg-background/40 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								id: "submit-declaration",
								checked: declaration,
								onCheckedChange: (checked) => {
									setDeclaration(checked === true);
									clearError("declaration");
								},
								...fieldAria("submit", "declaration", errors.declaration),
								className: "mt-0.5 border-border-strong data-[state=checked]:border-primary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "submit-declaration",
								className: "cursor-pointer text-[13.5px] leading-relaxed font-normal text-soft",
								children: [
									"I confirm that I hold the necessary rights or authorization to submit this film and agree to the submission guidelines and",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/privacy",
										className: "text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary-glow",
										children: "privacy policy"
									}),
									" ",
									"of Cinebenk."
								]
							})]
						}), errors.declaration ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: "submit-declaration-error",
							className: "text-xs text-destructive",
							children: errors.declaration
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "trap",
						type: "text",
						tabIndex: -1,
						autoComplete: "off",
						"aria-hidden": true,
						className: "absolute -left-[9999px] size-px opacity-0"
					}),
					failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "text-sm text-destructive",
						children: mutation.data?.ok === false ? mutation.data.error : "Something went wrong and your submission was not saved. Please try again."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						disabled: mutation.isPending,
						className: "h-12 w-full gap-2 rounded-[10px] text-[15px] font-bold hover:bg-[var(--primary-hover)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clapperboard, {
							className: "size-4",
							"aria-hidden": true
						}), mutation.isPending ? "Submitting…" : "Submit Your Film"]
					})
				]
			})
		})]
	});
}
/** Audience early-access beta & insider signup dialog opened from the launch section. */
function EarlyAccessDialog({ open, onOpenChange }) {
	const sendAudience = useServerFn(requestEarlyAccess);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [countryIso, setCountryIso] = (0, import_react.useState)("IN");
	const mutation = useMutation({
		mutationFn: (input) => submitWithFallback(sendAudience, submitAudienceSignup, input, "EarlyAccess"),
		onSuccess: (result) => {
			if (result.ok) {
				setErrors({});
				console.info("[EarlyAccess] submission saved", result.id ? { id: result.id } : "");
			} else {
				if (result.fieldErrors) setErrors(mapServerFieldErrors(result.fieldErrors));
				console.error("[EarlyAccess] submission failed:", result.error);
			}
		},
		onError: (error) => {
			console.error("[EarlyAccess] request error:", error);
		}
	});
	const done = mutation.data?.ok === true;
	const failed = mutation.isError || mutation.data?.ok === false;
	const clearError = (key) => {
		setErrors((prev) => {
			if (prev[key] === void 0) return prev;
			const next = { ...prev };
			delete next[key];
			return next;
		});
	};
	function handleOpenChange(nextOpen) {
		if (!nextOpen) {
			setErrors({});
			if (done) mutation.reset();
		}
		onOpenChange(nextOpen);
	}
	function handleSubmit(event) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		const value = (key) => {
			const entry = form.get(key);
			return typeof entry === "string" ? entry : "";
		};
		const fullPhone = formatPhoneWithCountryCode(value("countryCode") || "+91", value("phone"));
		const parsed = audienceSchema.safeParse({
			name: value("name"),
			mobile: fullPhone,
			email: value("email"),
			trap: value("trap")
		});
		if (!parsed.success) {
			const nextErrors = fieldErrors(parsed.error, { mobile: "phone" });
			console.warn("[EarlyAccess] validation failed:", nextErrors);
			setErrors(nextErrors);
			const firstKey = Object.keys(nextErrors)[0];
			if (firstKey) document.getElementById(`early-access-${firstKey}`)?.focus();
			return;
		}
		setErrors({});
		console.info("[EarlyAccess] submitting...");
		mutation.mutate({ data: parsed.data });
	}
	const inputClass = "h-11 border-border-strong bg-background/60 focus-visible:ring-primary";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: handleOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-md overflow-hidden rounded-[20px] border-border-strong bg-card p-6 text-card-foreground sm:p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/20 blur-3xl"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold tracking-[0.18em] text-primary-glow uppercase",
							children: "Beta & Insider Program"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "mt-2 text-xl font-bold leading-snug tracking-tight text-foreground",
							children: "Become part of our beta program and insider team and get access to our app before launch"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "mt-1.5 text-sm leading-relaxed text-soft",
							children: "Be among the first to discover stories beyond the boundaries of mainstream cinema when CineBenk launches."
						})
					]
				}), done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "status",
					className: "mt-6 rounded-2xl border border-border bg-background/60 p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
							className: "size-8 text-primary-glow",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-lg font-semibold",
							children: "Thank you for your interest."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "You're on the list. We will get in touch with you soon."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => handleOpenChange(false),
							className: "mt-5 border-border-strong bg-transparent hover:bg-background/60",
							children: "Close"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					noValidate: true,
					className: "mt-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
							id: "early-access-name",
							label: "Name",
							error: errors.name,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "early-access-name",
								name: "name",
								type: "text",
								placeholder: "Your full name",
								autoComplete: "name",
								required: true,
								onChange: () => clearError("name"),
								...fieldAria("early-access", "name", errors.name),
								className: inputClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
							id: "early-access-phone",
							label: "Mobile number",
							error: errors.phone,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountryCodePicker, {
									value: countryIso,
									disablePortal: true,
									onChange: (iso) => {
										setCountryIso(iso);
										clearError("phone");
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "early-access-phone",
									name: "phone",
									type: "tel",
									placeholder: "98765 43210",
									autoComplete: "tel-national",
									required: true,
									onChange: () => clearError("phone"),
									...fieldAria("early-access", "phone", errors.phone),
									className: inputClass
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
							id: "early-access-email",
							label: "Email",
							error: errors.email,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "early-access-email",
								name: "email",
								type: "email",
								placeholder: "you@example.com",
								autoComplete: "email",
								required: true,
								onChange: () => clearError("email"),
								...fieldAria("early-access", "email", errors.email),
								className: inputClass
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "trap",
							type: "text",
							tabIndex: -1,
							autoComplete: "off",
							"aria-hidden": true,
							className: "absolute -left-[9999px] size-px opacity-0"
						}),
						failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: mutation.data?.ok === false ? mutation.data.error : "Something went wrong and your details were not saved. Please try again."
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: mutation.isPending,
							className: "h-12 w-full rounded-[10px] text-[15px] font-bold hover:bg-[var(--primary-hover)]",
							children: mutation.isPending ? "Sending…" : "Get early access"
						})
					]
				})]
			})]
		})
	});
}
var films_default = [
	{
		"title": "Baghjan",
		"filmmaker": "Jaicheng Xai Dohutia",
		"poster": "baghjan.jpg",
		"trailerUrl": "https://www.youtube.com/watch?v=0Q1juSM7Y50"
	},
	{
		"title": "Kangbo Aloti: The Lost Path",
		"filmmaker": "Khanjan Kishore Nath",
		"poster": "kangbo-aloti-the-lost-path.jpg",
		"trailerUrl": "https://www.youtube.com/watch?v=CDxCuz618EY"
	},
	{
		"title": "In the Swirls",
		"filmmaker": "Arindam Barooah",
		"poster": "in-the-swirls.jpg",
		"trailerUrl": "https://www.youtube.com/watch?v=hAaMR6QL5bM"
	},
	{
		"title": "River Tales",
		"filmmaker": "Dr. Pankaj Borah",
		"poster": "river-tales.jpg",
		"trailerUrl": "https://www.youtube.com/watch?v=d8xydb_LfK8"
	},
	{
		"title": "Tasam",
		"filmmaker": "Dr. Tuliram Ronghang",
		"poster": "tasam.jpg",
		"trailerUrl": "https://www.youtube.com/watch?v=yoO8S7jhAvc"
	},
	{
		"title": "Ata Nirjon Doporia",
		"filmmaker": "Khanjan Kishore Nath",
		"poster": "ata-nirjon-doporia.jpg",
		"trailerUrl": "https://www.youtube.com/watch?v=F3cs0FkrzXo"
	},
	{
		"title": "Vut Jolikia",
		"filmmaker": "Chinmoy Sarmah",
		"poster": "vut-jolikia.jpg",
		"trailerUrl": "https://www.youtube.com/watch?v=6E1LK6t1_AA"
	},
	{
		"title": "Boroxun_Songs For Rain",
		"filmmaker": "Krrishna Kt Borah",
		"poster": "boroxun-songs-for-rain.jpg",
		"trailerUrl": "https://www.youtube.com/watch?v=PKnfFhKNB3g"
	}
];
var YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;
function toYouTubeEmbedUrl(rawUrl) {
	if (!rawUrl) return void 0;
	const trimmed = rawUrl.trim();
	if (!trimmed) return void 0;
	if (YOUTUBE_ID_RE.test(trimmed)) return `https://www.youtube.com/embed/${trimmed}?autoplay=1&rel=0`;
	let parsed;
	try {
		parsed = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
	} catch {
		return;
	}
	const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
	let videoId = null;
	if (host === "youtu.be") videoId = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
	else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") if (parsed.pathname === "/watch") videoId = parsed.searchParams.get("v");
	else {
		const segments = parsed.pathname.split("/").filter(Boolean);
		if (segments[0] === "embed" || segments[0] === "shorts" || segments[0] === "live" || segments[0] === "v") videoId = segments[1] ?? null;
	}
	if (!videoId || !YOUTUBE_ID_RE.test(videoId)) return void 0;
	return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
}
function resolvePosterUrl(rawPoster) {
	const trimmed = rawPoster?.trim();
	if (!trimmed) return void 0;
	if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith("/")) return trimmed;
	return `/posters/${trimmed.split("/").pop() ?? trimmed}`;
}
var released = films_default.map((item) => {
	const poster = resolvePosterUrl(item.poster);
	const trailerUrl = item.trailerUrl?.trim() || void 0;
	const trailerEmbedUrl = toYouTubeEmbedUrl(trailerUrl);
	return {
		title: item.title,
		filmmaker: item.filmmaker,
		...poster ? { poster } : {},
		...trailerUrl ? { trailerUrl } : {},
		...trailerEmbedUrl ? { trailerEmbedUrl } : {}
	};
});
var total = 16;
var films = [...released, ...Array.from({ length: Math.max(0, total - released.length) }, (_, index) => ({
	title: `Film Title ${String(released.length + index + 1).padStart(2, "0")}`,
	filmmaker: "Filmmaker name"
}))];
var greetings_default = [
	{
		"greeting": "Hello",
		"language": "English"
	},
	{
		"greeting": "নমস্কাৰ",
		"language": "Assamese"
	},
	{
		"greeting": "Jung Dang Sudi",
		"language": "Ao"
	},
	{
		"greeting": "Hempyo Alo",
		"language": "Apatani"
	},
	{
		"greeting": "নমস্কার",
		"language": "Bengali"
	},
	{
		"greeting": "खुलुमबाय",
		"language": "Bodo"
	},
	{
		"greeting": "Juthai",
		"language": "Dimasa"
	},
	{
		"greeting": "नमस्ते",
		"language": "Dogri"
	},
	{
		"greeting": "Ngo Aldu Re",
		"language": "Galo"
	},
	{
		"greeting": "Namenga Ma",
		"language": "Garo"
	},
	{
		"greeting": "નમસ્કાર",
		"language": "Gujarati"
	},
	{
		"greeting": "नमस्ते",
		"language": "Hindi"
	},
	{
		"greeting": "Chibai",
		"language": "Hmar"
	},
	{
		"greeting": "ನಮಸ್ಕಾರ",
		"language": "Kannada"
	},
	{
		"greeting": "Kardom",
		"language": "Karbi"
	},
	{
		"greeting": "السلام علیکم",
		"language": "Kashmiri"
	},
	{
		"greeting": "Kumno Phi Long",
		"language": "Khasi"
	},
	{
		"greeting": "Khulumkha",
		"language": "Kokborok"
	},
	{
		"greeting": "नमस्कार",
		"language": "Konkani"
	},
	{
		"greeting": "Koto Vanchola",
		"language": "Lotha"
	},
	{
		"greeting": "प्रणाम",
		"language": "Maithili"
	},
	{
		"greeting": "നമസ്കാരം",
		"language": "Malayalam"
	},
	{
		"greeting": "नमस्कार",
		"language": "Marathi"
	},
	{
		"greeting": "ꯈꯨꯔꯨꯝꯖꯔꯤ",
		"language": "Meitei (Manipuri)"
	},
	{
		"greeting": "Ghelin Zi Dow",
		"language": "Miji"
	},
	{
		"greeting": "Kumríg Sudung",
		"language": "Mising"
	},
	{
		"greeting": "Chibai",
		"language": "Mizo"
	},
	{
		"greeting": "Tashi Delek",
		"language": "Monpa"
	},
	{
		"greeting": "Bhal Ase",
		"language": "Nagamese"
	},
	{
		"greeting": "नमस्ते",
		"language": "Nepali"
	},
	{
		"greeting": "Hogu Nge",
		"language": "Nyishi"
	},
	{
		"greeting": "ନମସ୍କାର",
		"language": "Odia"
	},
	{
		"greeting": "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ",
		"language": "Punjabi"
	},
	{
		"greeting": "Srirasong",
		"language": "Rabha"
	},
	{
		"greeting": "नमो नमः",
		"language": "Sanskrit"
	},
	{
		"greeting": "ᱡᱚᱦᱟᱨ",
		"language": "Santali"
	},
	{
		"greeting": "نَمَستي",
		"language": "Sindhi"
	},
	{
		"greeting": "Kishi Aniye",
		"language": "Sumi"
	},
	{
		"greeting": "Khruptang",
		"language": "Tai-Ahom"
	},
	{
		"greeting": "வணக்கம்",
		"language": "Tamil"
	},
	{
		"greeting": "నమస్కారం",
		"language": "Telugu"
	},
	{
		"greeting": "Sewa",
		"language": "Tiwa"
	},
	{
		"greeting": "آداب",
		"language": "Urdu"
	}
];
var viewerReasons = [
	{
		title: "Regional, Indie & Mainstream Together",
		text: "Experience rich regional cinema and commercial mainstream hits side by side, with no jumping between niche apps and big platforms."
	},
	{
		title: "Hidden Gems & Bold Voices",
		text: "Discover raw, unfiltered stories from independent filmmakers that rarely make it onto mainstream streaming giants."
	},
	{
		title: "True Multilingual Discovery",
		text: "Watch cinema across a wide spectrum of languages and local dialects, opening up stories beyond the usual dominant industries."
	},
	{
		title: "Deep Cultural Immersion",
		text: "Explore authentic regional life, traditions, and perspectives told by filmmakers rooted in those very cultures."
	},
	{
		title: "Zero Clutter, Pure Cinema",
		text: "Skip the endless algorithm-driven scrolling. Every film is curated for storytelling and craft, so your watch time is always worth it."
	}
];
var filmmakerPoints = [
	{
		title: "Self-Serve Dashboard",
		text: "Upload films, manage releases, and control your entire catalog directly from one dedicated portal, with no middlemen required."
	},
	{
		title: "Transparent Approval Process",
		text: "Submit films through a clear, structured review workflow that gets your work live quickly while maintaining platform standards."
	},
	{
		title: "You Set the Price",
		text: "Unlike rigid flat-fee or opaque buyout platforms, you set your own ticket or rental pricing and can update it anytime."
	},
	{
		title: "Full Control Under Fair Terms",
		text: "Keep your film live, change its price, or bring it down, governed only by a transparent, mutually agreed minimum tenure starting at approval."
	},
	{
		title: "Automated Monthly Payouts",
		text: "Earnings follow a predictable monthly payment cycle. Once your balance reaches ₹1,000 or more, payouts transfer automatically, with no manual follow-ups."
	},
	{
		title: "Deep, Real-Time Audience Analytics",
		text: "Track exact live view counts, viewer locations (city, state, and country), scene-by-scene drop-off points, and attention hotspots."
	}
];
var screens = [
	{
		label: "Sign in",
		title: "Password-free sign-in",
		desc: "Log in with a six-digit OTP sent to your mobile number.",
		src: filmmaker_login_default,
		alt: "Filmmaker Room OTP login",
		height: 728
	},
	{
		label: "Overview",
		title: "One workspace for everything",
		desc: "Earnings, live views and your next payout at a glance.",
		src: workspace_overview_default,
		alt: "Overview dashboard",
		height: 1024
	},
	{
		label: "My catalog",
		title: "You set the price, your way",
		desc: "Every film with its status, price, views and earnings.",
		src: workspace_catalog_default,
		alt: "My catalog",
		height: 695
	},
	{
		label: "Submissions",
		title: "A clear review workflow",
		desc: "Follow each film from upload to release.",
		src: workspace_submissions_default,
		alt: "Submissions workflow",
		height: 789
	},
	{
		label: "Audience analytics",
		title: "See who watches, and where they leave",
		desc: "Views, viewer locations and scene-by-scene retention.",
		src: workspace_analytics_default,
		alt: "Audience analytics",
		height: 789
	},
	{
		label: "Earnings & payouts",
		title: "Paid automatically",
		desc: "Automatic monthly transfers once your balance reaches ₹1,000.",
		src: workspace_earnings_default,
		alt: "Earnings and payouts",
		height: 789
	},
	{
		label: "Agreements",
		title: "Clear terms, film by film",
		desc: "One agreement per film, reviewed before you accept.",
		src: workspace_agreements_default,
		alt: "Agreements",
		height: 789
	}
];
var aboutHighlights = [
	{
		title: "Exclusive Hidden Gems",
		desc: "Rare, handpicked stories and overlooked masterpieces curated beyond algorithmic feeds.",
		side: "left",
		slot: "top"
	},
	{
		title: "Indie Filmmaker Cinema",
		desc: "Bold, original films brought directly from independent voices and emerging directors.",
		side: "left",
		slot: "middle"
	},
	{
		title: "Multi-Regional Languages",
		desc: "Explore cinema across regional languages and local dialects with authentic storytelling.",
		side: "left",
		slot: "bottom"
	},
	{
		title: "Award-Winning Films",
		desc: "Festival favorites, critically acclaimed selections, and celebrated craft in one place.",
		side: "right",
		slot: "top"
	},
	{
		title: "Android, iOS & TV Support",
		desc: "Built natively for mobile, Smart TV, and Web so your cinema follows every screen.",
		side: "right",
		slot: "middle"
	},
	{
		title: "Zero-Latency Offline Watch",
		desc: "Download titles ahead of time for instant, buffer-free playback anywhere, anytime.",
		side: "right",
		slot: "bottom"
	}
];
var pad = (n) => String(n).padStart(2, "0");
function PlayStoreLogo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				opacity: "0.85",
				d: "M3.61 1.814L13.28 11.485 3.61 22.186a1.77 1.77 0 0 1-.61-1.35V3.164c0-.517.224-.995.61-1.35z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16.92 8.32L13.79 11.45 4.24 1.9c.38-.29.91-.36 1.4-.08l11.28 6.5z" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				opacity: "0.7",
				d: "M20.68 10.57c1.05.6 1.05 2.26 0 2.86l-3.11 1.78-3.27-3.21 3.27-3.21 3.11 1.78z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16.92 15.68L5.64 22.18c-.49.28-1.02.21-1.4-.08l9.55-9.55 3.13 3.13z" })
		]
	});
}
function AppleStoreLogo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16.365 12.695c-.022-2.297 1.874-3.404 1.96-3.457-1.072-1.566-2.735-1.78-3.32-1.804-1.397-.147-2.752.836-3.464.836-.726 0-1.825-.82-3.008-.797-1.523.023-2.948.905-3.73 2.27-1.613 2.794-.41 6.905 1.138 9.167.775 1.108 1.682 2.347 2.867 2.303 1.16-.047 1.594-.74 2.993-.74 1.387 0 1.79.74 3.002.712 1.244-.02 2.025-1.112 2.77-2.226.89-1.286 1.248-2.55 1.263-2.616-.028-.012-2.444-.934-2.471-3.648zM14.088 5.936c.626-.782 1.055-1.848.937-2.936-.907.04-2.04.626-2.692 1.391-.576.673-1.092 1.773-.957 2.815 1.019.078 2.065-.517 2.712-1.27z" })
	});
}
function AndroidTvLogo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fillRule: "evenodd",
			clipRule: "evenodd",
			d: "M17.53 10.67l1.73-3a.43.43 0 0 0-.16-.59.43.43 0 0 0-.59.16l-1.75 3.03A10.63 10.63 0 0 0 12 9.25c-1.7 0-3.31.37-4.76 1.02L5.49 7.24a.43.43 0 0 0-.59-.16.43.43 0 0 0-.16.59l1.73 3C3.65 12.22 1.78 15.05 1.5 18.38h21c-.28-3.33-2.15-6.16-4.97-7.71zM7.6 15.13a.92.92 0 1 1 0-1.84.92.92 0 0 1 0 1.84zm8.8 0a.92.92 0 1 1 0-1.84.92.92 0 0 1 0 1.84z"
		})
	});
}
function BrowserFrame({ label, className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `cb-browser ${className ?? ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cb-browser-bar",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })
			]
		}), children]
	});
}
function KeyPoints({ items, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "cb-points",
		"aria-label": label,
		children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			className: "cb-point",
			open: index === 0,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "cb-num",
					children: pad(index + 1)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "cb-point-title",
					children: item.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
					className: "cb-point-icon",
					"aria-hidden": true
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.text })]
		}, item.title))
	});
}
var filmsPerRow = 4;
var filmsPerScreen = 8;
var filmColumns = Array.from({ length: Math.ceil(films.length / filmsPerScreen) }, (_, screen) => Array.from({ length: filmsPerRow }, (_, column) => {
	const top = screen * filmsPerScreen + column;
	return [films[top], films[top + filmsPerRow]];
})).flat(2).filter((film) => film !== void 0);
var greetingList = greetings_default;
var fallbackGreeting = {
	greeting: "Hello",
	language: "English"
};
var posterFilms = films.filter((film) => typeof film.poster === "string");
function Index() {
	const [greetingIndex, setGreetingIndex] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (greetingList.length <= 1 || typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const timer = window.setInterval(() => {
			setGreetingIndex((index) => (index + 1) % greetingList.length);
		}, 650);
		return () => window.clearInterval(timer);
	}, []);
	const currentGreeting = greetingList[greetingIndex] ?? greetingList[0] ?? fallbackGreeting;
	const [reelPlaying, setReelPlaying] = (0, import_react.useState)(true);
	const toggleReel = () => setReelPlaying((playing) => !playing);
	const filmsRef = (0, import_react.useRef)(null);
	const [filmEdge, setFilmEdge] = (0, import_react.useState)("start");
	const onFilmsScroll = () => {
		const el = filmsRef.current;
		if (!el) return;
		const max = el.scrollWidth - el.clientWidth;
		setFilmEdge(el.scrollLeft <= 4 ? "start" : el.scrollLeft >= max - 4 ? "end" : "middle");
	};
	const scrollFilms = (direction) => {
		const el = filmsRef.current;
		if (!el) return;
		el.scrollBy({
			left: direction * el.clientWidth,
			behavior: "smooth"
		});
	};
	const trackRef = (0, import_react.useRef)(null);
	const goToScreen = (index) => {
		const track = trackRef.current;
		if (!track) return;
		const target = Math.max(0, Math.min(screens.length - 1, index));
		track.scrollTo({
			left: target * track.clientWidth,
			behavior: "smooth"
		});
	};
	const onTrackScroll = () => {
		const track = trackRef.current;
		if (!track || track.clientWidth === 0) return;
		setScreenIndex(Math.round(track.scrollLeft / track.clientWidth));
	};
	const [screenIndex, setScreenIndex] = (0, import_react.useState)(0);
	const [earlyAccessOpen, setEarlyAccessOpen] = (0, import_react.useState)(false);
	const [activeTrailer, setActiveTrailer] = (0, import_react.useState)(null);
	const screen = screens[screenIndex] ?? screens[0];
	const aboutStageRef = (0, import_react.useRef)(null);
	const [aboutVisible, setAboutVisible] = (0, import_react.useState)(false);
	const [activeAboutIndex, setActiveAboutIndex] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const node = aboutStageRef.current;
		if (!node) return;
		if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setAboutVisible(true);
			return;
		}
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((entry) => entry.isIntersecting)) {
				setAboutVisible(true);
				observer.disconnect();
			}
		}, {
			threshold: .18,
			rootMargin: "0px 0px -8% 0px"
		});
		observer.observe(node);
		return () => observer.disconnect();
	}, []);
	const onAboutPointerMove = (e) => {
		if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const el = aboutStageRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		const mx = (e.clientX - rect.left) / rect.width * 2 - 1;
		const my = (e.clientY - rect.top) / rect.height * 2 - 1;
		el.style.setProperty("--mx", mx.toFixed(3));
		el.style.setProperty("--my", my.toFixed(3));
	};
	const onAboutPointerLeave = () => {
		const el = aboutStageRef.current;
		if (!el) return;
		el.style.setProperty("--mx", "0");
		el.style.setProperty("--my", "0");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "cb-topbar",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "cb-brand",
					href: "#top",
					"aria-label": "CineBenk home",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "cb-brand-name",
						children: "CINEBENK"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "cb-navlinks",
					"aria-label": "Sections",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#top",
							children: "Home"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#about",
							children: "About Us"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#dashboard",
							children: "Filmmaker Room"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#why",
							children: "Why CineBenk"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "cb-nav-actions",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "cb-nav-submit-btn",
						href: "#submit",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clapperboard, { "aria-hidden": true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Submit Your Film" })]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "cb-slide cb-cover",
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cb-hero-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "cb-greeting-stage",
								"aria-live": "polite",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "cb-greeting-item",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "cb-greeting-word",
										children: currentGreeting.greeting
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "cb-greeting-sub",
										children: currentGreeting.language
									})]
								}, `${currentGreeting.language}-${currentGreeting.greeting}`)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cb-hero-logo",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "cb-wordmark",
									children: "CINEBENK"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: ["A Fresh ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "cb-red",
								children: "OTT Experience"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cb-launch-platforms",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "cb-launch-label",
									children: "launching soon on"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "cb-platform-list",
									"aria-label": "Upcoming launch platforms",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "cb-platform-pill",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayStoreLogo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
												className: "cb-platform-sub-upper",
												children: "Get it on"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Google Play" })] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "cb-platform-pill",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppleStoreLogo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Download on the" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "App Store" })] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "cb-platform-pill",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AndroidTvLogo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
												className: "cb-platform-sub-upper",
												children: "Watch on"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Android TV" })] })]
										})
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cb-video",
						"aria-label": "Preview reel of films in the CineBenk collection",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "cb-reel-stage",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `cb-reel-track ${reelPlaying ? "" : "is-paused"}`,
									children: [0, 1].map((copyIndex) => posterFilms.map((film) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "cb-reel-card",
										"aria-hidden": copyIndex === 1,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: film.poster,
											alt: copyIndex === 0 ? `${film.title} poster` : "",
											width: 400,
											height: 600
										})
									}, `${copyIndex}-${film.title}`)))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "cb-video-tag",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "Preview reel"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "cb-video-toggle",
								"aria-label": reelPlaying ? "Pause poster reel" : "Play poster reel",
								onClick: toggleReel,
								children: reelPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { "aria-hidden": true })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "cb-stats",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "April 2027" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Tentative launch" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "4 screens" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Android, iOS, Smart TV, Web" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Regional + Mainstream" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "One platform" })] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "cb-slide alt",
				id: "collection",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "cb-films-head",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "cb-display",
						children: ["An Exclusive Collection of ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "cb-red",
							children: "Curated Cinema"
						})]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cb-slider-nav",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "cb-slider-arrow",
							"aria-label": "Previous films",
							disabled: filmEdge === "start",
							onClick: () => scrollFilms(-1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { "aria-hidden": "true" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "cb-slider-arrow",
							"aria-label": "Next films",
							disabled: filmEdge === "end",
							onClick: () => scrollFilms(1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { "aria-hidden": "true" })
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "cb-films",
					ref: filmsRef,
					onScroll: onFilmsScroll,
					role: "list",
					"aria-label": "Curated films",
					tabIndex: 0,
					children: filmColumns.map((film) => {
						const posterContent = film.poster ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: film.poster,
							alt: `${film.title} poster`,
							width: 400,
							height: 600
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "cb-film-empty",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clapperboard, { "aria-hidden": true }), "Poster coming soon"]
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "cb-film",
							role: "listitem",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "cb-film-poster",
									children: film.trailerEmbedUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "cb-film-trigger",
										onClick: () => setActiveTrailer(film),
										"aria-label": `Watch trailer for ${film.title}`,
										children: [posterContent, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "cb-film-play",
											"aria-hidden": true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {})
										})]
									}) : posterContent
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: film.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: film.filmmaker })
							]
						}, film.title);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "cb-slide cb-about-section",
				id: "about",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "cb-about-head",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "About Us" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "cb-lead",
						children: "CineBenk gives great cinema a dedicated stage—bringing regional, independent, and mainstream films together across Android, iOS, Smart TV, and Web while giving filmmakers full control, transparent terms, and direct earnings."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: aboutStageRef,
					className: `cb-about-stage ${aboutVisible ? "is-visible" : ""}`,
					onPointerMove: onAboutPointerMove,
					onPointerLeave: onAboutPointerLeave,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							className: "cb-about-traces",
							viewBox: "0 0 1000 560",
							preserveAspectRatio: "none",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "cb-trace-left",
								x1: "100%",
								y1: "0%",
								x2: "0%",
								y2: "0%",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "var(--primary)",
									stopOpacity: "0.9"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "var(--primary-glow)",
									stopOpacity: "0.2"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "cb-trace-right",
								x1: "0%",
								y1: "0%",
								x2: "100%",
								y2: "0%",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "var(--primary)",
									stopOpacity: "0.9"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "var(--primary-glow)",
									stopOpacity: "0.2"
								})]
							})] }), [
								{
									d: "M 410 195 C 375 195, 360 95, 326 95",
									cx: 326,
									cy: 95,
									side: "left"
								},
								{
									d: "M 410 280 C 375 280, 360 280, 326 280",
									cx: 326,
									cy: 280,
									side: "left"
								},
								{
									d: "M 410 365 C 375 365, 360 465, 326 465",
									cx: 326,
									cy: 465,
									side: "left"
								},
								{
									d: "M 590 195 C 625 195, 640 95, 674 95",
									cx: 674,
									cy: 95,
									side: "right"
								},
								{
									d: "M 590 280 C 625 280, 640 280, 674 280",
									cx: 674,
									cy: 280,
									side: "right"
								},
								{
									d: "M 590 365 C 625 365, 640 465, 674 465",
									cx: 674,
									cy: 465,
									side: "right"
								}
							].map((trace, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
								className: `cb-trace-group ${activeAboutIndex === index ? "is-active" : ""}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										className: "cb-trace-line",
										d: trace.d,
										stroke: `url(#cb-trace-${trace.side})`,
										style: { "--trace-delay": `${180 + index * 90}ms` }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										className: "cb-trace-pulse",
										d: trace.d,
										style: { "--pulse-delay": `${index * .55}s` }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										className: "cb-trace-dot",
										cx: trace.cx,
										cy: trace.cy,
										r: "4",
										style: { "--trace-delay": `${420 + index * 90}ms` }
									})
								]
							}, trace.d))]
						}),
						["left", "right"].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `cb-about-col cb-about-col-${side}`,
							children: aboutHighlights.map((item, idx) => ({
								item,
								idx
							})).filter(({ item }) => item.side === side).map(({ item, idx }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
								className: `cb-about-box cb-about-box-${item.side} cb-about-box-${item.slot}`,
								style: {
									"--box-delay": `${160 + idx * 110}ms`,
									"--float-delay": `${idx * -1.1}s`,
									"--shimmer-delay": `${idx * 1.15}s`
								},
								onMouseEnter: () => setActiveAboutIndex(idx),
								onMouseLeave: () => setActiveAboutIndex(null),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "cb-about-box-inner",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.desc })]
								})
							}, item.title))
						}, side)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "cb-about-phone-wrap",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "cb-phone-aura",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "cb-phone-ring",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "cb-phone-ring cb-phone-ring-2",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "cb-phone",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "cb-screen",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: viewer_home_default,
											alt: "CineBenk viewer app home screen prototype",
											width: 935,
											height: 2e3,
											loading: "lazy"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "cb-screen-sheen",
											"aria-hidden": "true"
										})]
									})
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "cb-slide alt",
				id: "dashboard",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cb-head",
						style: { marginBottom: 24 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							style: { maxWidth: "none" },
							children: "A glimpse of how it works."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "cb-lead",
							children: "From signing in to getting paid: the filmmaker dashboard, screen by screen."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "cb-steps",
						role: "group",
						"aria-label": "Dashboard screens",
						children: screens.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: `cb-step ${index === screenIndex ? "on" : ""}`,
							"aria-current": index === screenIndex,
							onClick: () => goToScreen(index),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pad(index + 1) }), item.label]
						}, item.label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cb-slider",
						role: "group",
						"aria-roledescription": "carousel",
						"aria-label": "Filmmaker dashboard screens",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "cb-slider-track",
							ref: trackRef,
							onScroll: onTrackScroll,
							children: screens.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "cb-slider-item",
								role: "group",
								"aria-roledescription": "slide",
								"aria-label": `${index + 1} of ${screens.length}: ${item.label}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrowserFrame, {
									label: `Filmmaker Room · ${item.label}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										className: "cb-slider-img",
										src: item.src,
										alt: item.alt,
										width: 1200,
										height: item.height,
										loading: "lazy"
									})
								})
							}, item.label))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "cb-slider-foot",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cb-slider-info",
								"aria-live": "polite",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "cb-slider-count",
										children: [
											pad(screenIndex + 1),
											" / ",
											pad(screens.length),
											" · ",
											screen?.label
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: screen?.title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "cb-slider-desc",
										children: screen?.desc
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cb-slider-nav",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "cb-slider-arrow",
									"aria-label": "Previous screen",
									disabled: screenIndex === 0,
									onClick: () => goToScreen(screenIndex - 1),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { "aria-hidden": "true" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "cb-slider-arrow",
									"aria-label": "Next screen",
									disabled: screenIndex === screens.length - 1,
									onClick: () => goToScreen(screenIndex + 1),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { "aria-hidden": "true" })
								})]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "cb-slide has-forms cb-submit-section",
				id: "submit",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "cb-submit-head",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "cb-eyebrow cb-eyebrow-line",
							children: "Filmmaker Submissions"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Submit Your ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "cb-red",
							children: "Film"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "cb-lead",
							children: "Great stories deserve to be seen. Submit your film to Cinebenk and become part of a curated world of independent cinema."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "cb-submit-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "cb-guidelines-card",
						"aria-labelledby": "submission-guidelines-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "cb-guidelines-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "cb-eyebrow",
								style: { marginBottom: 8 },
								children: "Before you submit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								id: "submission-guidelines-heading",
								children: "Submission Guidelines"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "cb-guidelines-list",
							children: SUBMISSION_GUIDELINES.map((rule, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "cb-num",
								children: pad(index + 1)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rule })] }, rule))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilmSubmissionForm, {})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "cb-slide alt",
				id: "why",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "cb-split",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cb-points-head",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "cb-eyebrow",
								children: "For viewers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "cb-display",
								children: ["Cinema, without ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "cb-red",
									children: "the clutter."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "cb-lead",
								children: "Five reasons to watch on CineBenk. Open any point to read more."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyPoints, {
						items: viewerReasons,
						label: "Reasons for viewers"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "cb-slide",
				id: "filmmakers",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "cb-split",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cb-points-head",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "cb-eyebrow",
								children: "For filmmakers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "cb-display",
								children: ["Your films. Your pricing. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "cb-red",
									children: "Your terms."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "cb-lead",
								children: "Six things CineBenk gives filmmakers. Open any point to read more."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyPoints, {
						items: filmmakerPoints,
						label: "What filmmakers get"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "cb-slide cb-closing",
				id: "launch",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: ["Launching ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "cb-red",
						children: "April 2027."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "cb-lead",
						children: "The date is tentative and will be confirmed as the platform firms up. Cinema comes first, and so do the people who make it."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cb-cta",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "cb-btn cb-btn-primary",
							href: "#submit",
							children: "Submit Your Film"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "cb-btn cb-btn-ghost cursor-pointer",
							onClick: () => setEarlyAccessOpen(true),
							children: "Get early access"
						})]
					})
				]
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EarlyAccessDialog, {
			open: earlyAccessOpen,
			onOpenChange: setEarlyAccessOpen
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: activeTrailer !== null,
			onOpenChange: (open) => {
				if (!open) setActiveTrailer(null);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				"aria-describedby": void 0,
				className: "max-w-4xl gap-0 overflow-hidden border-border bg-black p-0",
				children: activeTrailer?.trailerEmbedUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "sr-only",
					children: activeTrailer.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "aspect-video w-full bg-black",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
						src: activeTrailer.trailerEmbedUrl,
						title: `${activeTrailer.title} trailer`,
						allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
						allowFullScreen: true,
						className: "h-full w-full border-0"
					})
				})] }) : null
			})
		})
	] });
}
//#endregion
export { Index as component };

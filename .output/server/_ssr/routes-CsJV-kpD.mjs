import { i as __toESM } from "../_runtime.mjs";
import { t as sindbad_logo_default } from "./sindbad-logo-C0FWGIDK.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as LoaderCircle, R as ChevronRight, T as Lock, w as Mail } from "../_libs/lucide-react.mjs";
import { t as hero_park_default } from "./hero-park-Chy-GJ9K.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CsJV-kpD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const handleLogin = async (e) => {
		e.preventDefault();
		setError("");
		setIsLoading(true);
		try {
			const response = await fetch(`http://localhost:5000/api/auth/login`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email,
					password
				})
			});
			const data = await response.json();
			if (response.ok) {
				localStorage.setItem("sindbad-token", data.token);
				navigate({ to: "/dashboard" });
			} else setError(data.message || "Invalid credentials");
		} catch (err) {
			setError("Server is unreachable. Please try again.");
		} finally {
			setIsLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen w-full flex items-center justify-center p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 z-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero_park_default,
					alt: "Arcade games at Sindbad Daska indoor park",
					className: "h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-brand-deep/80 backdrop-blur-[2px]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-brand-deep/90 via-background/60 to-primary/20" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "relative z-10 w-full max-w-[420px] rounded-3xl border border-white/10 bg-card/60 p-8 shadow-2xl backdrop-blur-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center mb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: sindbad_logo_default,
							alt: "Sindbad Daska Logo",
							className: "h-20 w-auto mb-4 drop-shadow-lg"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-extrabold tracking-tight text-white",
							children: "Welcome Back"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-sidebar-foreground mt-1 text-center",
							children: "Sign in to manage park operations, tickets, and revenue."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleLogin,
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[13px] font-semibold text-white/90",
							htmlFor: "email",
							children: "Email Address"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mt-1.5 flex items-center rounded-xl border border-white/20 bg-background/50 focus-within:border-primary/60 focus-within:bg-background/80 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3 size-4 text-white/50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "email",
								type: "email",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								placeholder: "admin@sindbaddaska.com",
								required: true,
								className: "h-11 w-full bg-transparent pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[13px] font-semibold text-white/90",
								htmlFor: "password",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#",
								className: "text-[12px] font-medium text-primary hover:text-primary/80 transition-colors",
								children: "Forgot password?"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mt-1.5 flex items-center rounded-xl border border-white/20 bg-background/50 focus-within:border-primary/60 focus-within:bg-background/80 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3 size-4 text-white/50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "password",
								type: "password",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								placeholder: "••••••••",
								required: true,
								className: "h-11 w-full bg-transparent pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								id: "remember",
								className: "size-4 rounded border-white/20 bg-background/50 accent-primary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "remember",
								className: "text-[13px] font-medium text-white/70 cursor-pointer select-none",
								children: "Remember me for 30 days"
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400 text-center",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: isLoading,
							className: "group relative flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand text-base font-bold text-primary-foreground shadow-card transition-all hover:opacity-90 hover:shadow-lg hover:shadow-primary/20 mt-4 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative z-10 flex items-center gap-2",
								children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Verifying..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Sign In", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 transition-transform group-hover:translate-x-1" })] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 z-0 bg-gradient-to-t from-black/10 to-transparent" })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-white/50",
						children: "Secure connection • Sindbad Daska Admin Portal"
					})
				})
			]
		})]
	});
}
//#endregion
export { LoginPage as component };

import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, g as Link, l as useLocation } from "../_libs/@tanstack/react-router+[...].mjs";
import { N as Coins, O as Gauge, R as ChevronLeft, S as Menu, _ as Receipt, d as Store, i as UserRound, m as Settings, n as Wallet, t as X, u as TicketCheck, z as ChevronDown } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/DashboardLayout-jKOAIeaw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var sidebar_bumper_default = "/assets/sidebar-bumper-CzGwYOoh.jpg";
var avatar_admin_default = "/assets/avatar-admin-BUoMJTb6.png";
var navItems = [
	{
		label: "Dashboard",
		icon: Gauge,
		path: "/dashboard"
	},
	{
		label: "Quick Sale",
		icon: Store,
		path: "/pos",
		subItems: [{
			label: "New Invoice",
			path: "/pos"
		}, {
			label: "Manage Invoices",
			path: "/manage-invoices"
		}]
	},
	{
		label: "Tickets",
		icon: TicketCheck,
		path: "/tickets"
	},
	{
		label: "Tokens",
		icon: Coins,
		path: "/tokens"
	},
	{
		label: "Bands",
		icon: Wallet,
		path: "/bands"
	},
	{
		label: "Expenses",
		icon: Receipt,
		path: "/expenses"
	}
];
function DashboardLayout({ children }) {
	const location = useLocation();
	const navigate = useNavigate();
	const [sidebarOpen, setSidebarOpen] = (0, import_react.useState)(false);
	const [desktopCollapsed, setDesktopCollapsed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!localStorage.getItem("sindbad-token")) navigate({ to: "/" });
	}, [navigate, location.pathname]);
	const handleLogout = () => {
		localStorage.removeItem("sindbad-token");
		navigate({ to: "/" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background font-sans text-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-screen relative",
			children: [
				sidebarOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-40 bg-black/50 lg:hidden",
					onClick: () => setSidebarOpen(false)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: `
            fixed inset-y-0 left-0 z-50 shrink-0 flex-col bg-gradient-sidebar transition-all duration-300 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:flex lg:translate-x-0
            ${sidebarOpen ? "translate-x-0 flex w-[248px]" : "-translate-x-full hidden lg:flex"}
            ${desktopCollapsed ? "lg:w-[88px]" : "lg:w-[248px]"}
          `,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-6 pt-6 relative min-h-[50px]",
							children: [
								!desktopCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/assets/sindbad-logo-WN1cAYAS.png",
									alt: "Sindbad Daska logo",
									width: 992,
									height: 672,
									className: "w-[168px] transition-all"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "lg:hidden text-sidebar-foreground absolute right-6",
									onClick: () => setSidebarOpen(false),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-6" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setDesktopCollapsed(!desktopCollapsed),
									className: `hidden lg:flex bg-white/10 hover:bg-white/20 p-1.5 rounded-lg text-sidebar-foreground hover:text-white transition-colors ${desktopCollapsed ? "mx-auto mt-2" : ""}`,
									children: desktopCollapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-5" })
								})
							]
						}),
						!desktopCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-5 pt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold tracking-wider text-sidebar-foreground/60",
								children: "MAIN MENU"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: `mt-4 flex-1 space-y-1.5 ${desktopCollapsed ? "px-2 pt-8" : "px-3"}`,
							children: navItems.map((item) => {
								const active = location.pathname === item.path || item.subItems && item.subItems.some((sub) => location.pathname === sub.path);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "group relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: item.path,
										onClick: () => setSidebarOpen(false),
										className: `flex items-center rounded-xl py-3 text-sm font-semibold transition-all ${active ? "bg-gradient-brand text-primary-foreground shadow-card" : "text-sidebar-foreground hover:bg-white/10 hover:text-white"} ${desktopCollapsed ? "justify-center px-0" : "gap-3 px-4"}`,
										title: desktopCollapsed ? item.label : void 0,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: `size-5 shrink-0 ${active ? "text-primary-foreground" : "text-sidebar-foreground/80 group-hover:text-white"}` }), !desktopCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
									}), item.subItems && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `absolute left-0 top-full mt-1 w-full bg-[#0a0514]/95 backdrop-blur-xl border border-white/10 rounded-xl p-1.5 shadow-2xl transition-all duration-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible origin-top scale-95 group-hover:scale-100 z-50 ${desktopCollapsed ? "left-full top-0 mt-0 ml-2 min-w-[160px] origin-left" : ""}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-col gap-0.5",
											children: item.subItems.map((sub) => {
												const subActive = location.pathname === sub.path;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: sub.path,
													onClick: () => setSidebarOpen(false),
													className: `rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${subActive ? "bg-primary text-primary-foreground" : "text-sidebar-foreground hover:bg-white/10 hover:text-white"}`,
													children: sub.label
												}, sub.label);
											})
										})
									})]
								}, item.label);
							})
						}),
						!desktopCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-5 py-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative overflow-hidden rounded-2xl bg-black shadow-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/assets/sidebar-bumper-CzGwYOoh.jpg",
									alt: "Bumper Cars",
									width: 800,
									height: 600,
									className: "h-[140px] w-full object-cover opacity-50 transition-opacity hover:opacity-60"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0 flex flex-col justify-end p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold text-warning",
										children: "DROP TOWER"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-extrabold text-white",
										children: "Maintenance Due"
									})]
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `mt-auto relative group flex items-center border-t border-white/10 py-5 ${desktopCollapsed ? "justify-center px-0" : "gap-3 px-5"} cursor-pointer`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: avatar_admin_default,
									alt: "Hamid Saifullah",
									width: 128,
									height: 128,
									className: "size-10 shrink-0 rounded-full border-2 border-primary/20 bg-muted object-cover relative z-10"
								}),
								!desktopCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex-1 overflow-hidden relative z-10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate block text-sm font-bold text-white",
										children: "Hamid Saifullah"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-sidebar-foreground/60",
										children: "Admin"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 text-sidebar-foreground/70 shrink-0 relative z-10" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `absolute bottom-full mb-3 origin-bottom-left rounded-2xl bg-[#0a0514]/95 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible scale-95 group-hover:scale-100 z-50 ${desktopCollapsed ? "left-4 min-w-[160px]" : "left-4 right-4"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col p-1.5 gap-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
												to: "/settings",
												className: "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-sidebar-foreground hover:bg-white/10 hover:text-white transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-4 text-primary" }), "System Settings"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-white/10 my-1 mx-2" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: handleLogout,
												className: "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-sidebar-foreground hover:bg-red-500/20 hover:text-red-400 transition-colors text-left",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4 text-red-500/70" }), "Logout"]
											})
										]
									})
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-w-0 flex-1 p-3 lg:py-4 lg:pl-1 lg:pr-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-[26px] bg-card shadow-shell min-h-[calc(100vh-2rem)] flex flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSidebarOpen(true),
							className: "absolute left-4 top-4 z-20 flex size-10 items-center justify-center rounded-xl bg-card shadow-card lg:hidden text-primary border border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}), children]
					})
				})
			]
		})
	});
}
//#endregion
export { sidebar_bumper_default as n, DashboardLayout as t };

import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Funnel, B as ChevronDown, U as Calendar, d as Store, h as Search, v as Receipt } from "../_libs/lucide-react.mjs";
import { t as DashboardLayout } from "./DashboardLayout-Mv5CwIa6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/manage-invoices-j17WWfCi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ManageInvoicesPage() {
	const [invoices, setInvoices] = (0, import_react.useState)([]);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [filterMethod, setFilterMethod] = (0, import_react.useState)("All");
	(0, import_react.useEffect)(() => {
		const fetchInvoices = async () => {
			try {
				const token = localStorage.getItem("sindbad-token");
				const res = await fetch(`http://localhost:5000/api/invoices`, { headers: { Authorization: `Bearer ${token}` } });
				if (res.ok) {
					const mapped = ((await res.json()).invoices || []).map((inv) => ({
						...inv,
						id: inv.invoiceId || "Unknown",
						items: inv.items || [],
						grandTotal: inv.grandTotal || 0,
						paymentMethod: inv.paymentMethod || "Unknown"
					}));
					setInvoices(mapped);
				}
			} catch (e) {
				console.error("Failed to fetch invoices", e);
			}
		};
		fetchInvoices();
	}, []);
	const groupedInvoices = (0, import_react.useMemo)(() => {
		let filtered = invoices.filter((inv) => {
			const matchesSearch = (inv.id || "").toLowerCase().includes(searchQuery.toLowerCase());
			const matchesMethod = filterMethod === "All" || inv.paymentMethod === filterMethod;
			return matchesSearch && matchesMethod;
		});
		const groups = {};
		filtered.forEach((inv) => {
			const date = new Date(inv.timestamp || Date.now());
			const dateStr = date.toLocaleDateString("en-GB", {
				day: "numeric",
				month: "short",
				year: "numeric"
			});
			const today = /* @__PURE__ */ new Date();
			const yesterday = /* @__PURE__ */ new Date();
			yesterday.setDate(today.getDate() - 1);
			const isToday = date.toDateString() === today.toDateString();
			const isYesterday = date.toDateString() === yesterday.toDateString();
			let groupKey = dateStr;
			if (isToday) groupKey = "Today";
			else if (isYesterday) groupKey = "Yesterday";
			if (!groups[groupKey]) groups[groupKey] = [];
			groups[groupKey].push(inv);
		});
		return groups;
	}, [
		invoices,
		searchQuery,
		filterMethod
	]);
	const paymentTone = {
		Cash: "border-success/30 bg-success-soft/70 text-success",
		JazzCash: "border-primary/25 bg-violet-soft text-primary",
		Easypaisa: "border-success/30 bg-success-soft/70 text-success",
		Bank: "border-info/30 bg-info-soft/70 text-info"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6 p-4 md:px-6 h-full min-h-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-12 items-center justify-center rounded-xl bg-gradient-brand shadow-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-6 text-white" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-extrabold tracking-tight text-card-foreground",
						children: "Manage Invoices"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "View past POS transactions organized by date."
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center bg-card rounded-xl p-1 border border-border shadow-sm w-full sm:w-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/pos",
						className: "flex-1 sm:flex-none text-center px-4 py-2 rounded-lg text-muted-foreground hover:text-card-foreground font-semibold text-sm transition-colors",
						children: "New Invoice"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/manage-invoices",
						className: "flex-1 sm:flex-none text-center px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm shadow-card",
						children: "Manage Invoices"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 w-full sm:w-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 sm:flex-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: "Search Invoice ID...",
							className: "h-10 w-full sm:w-[240px] rounded-xl border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium text-card-foreground hover:bg-muted transition-colors",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "size-4" }),
								filterMethod,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 text-muted-foreground" })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute right-0 top-full mt-1 hidden w-32 flex-col rounded-xl border border-border bg-card p-1 shadow-xl group-hover:flex z-50",
							children: [
								"All",
								"Cash",
								"Easypaisa",
								"Bank"
							].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setFilterMethod(m),
								className: "rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-muted",
								children: m
							}, m))
						})]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 overflow-y-auto min-h-0 bg-card rounded-2xl border border-border shadow-card p-4 sm:p-5",
			children: Object.keys(groupedInvoices).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "h-full flex flex-col items-center justify-center text-muted-foreground space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-16 opacity-20" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-medium text-card-foreground",
						children: "No invoices found"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: "Complete a transaction in Quick Sale to generate an invoice."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-8 pb-8",
				children: Object.entries(groupedInvoices).map(([dateLabel, invs]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 mb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-bold text-muted-foreground flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-4" }),
								" ",
								dateLabel
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-xl border border-border bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-muted/50 border-b border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold text-muted-foreground",
									children: "Invoice ID"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold text-muted-foreground",
									children: "Time"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold text-muted-foreground",
									children: "Items"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold text-muted-foreground",
									children: "Payment Method"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold text-muted-foreground text-right",
									children: "Grand Total"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border",
							children: invs.map((inv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-muted/30 transition-colors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 font-bold text-primary",
										children: inv.id
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 text-card-foreground",
										children: new Date(inv.timestamp).toLocaleTimeString([], {
											hour: "2-digit",
											minute: "2-digit"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-4 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-card-foreground",
											children: [(inv.items || []).reduce((sum, item) => sum + (item.qty || 0), 0), " items"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-muted-foreground ml-2",
											children: [
												"(Discount: Rs. ",
												inv.discount || 0,
												")"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-bold ${paymentTone[inv.paymentMethod] || "border-border bg-muted text-card-foreground"}`,
											children: inv.paymentMethod
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-4 py-3 text-right font-extrabold text-card-foreground",
										children: ["Rs. ", inv.grandTotal.toLocaleString()]
									})
								]
							}, inv.id))
						})]
					})
				})] }, dateLabel))
			})
		})]
	}) });
}
//#endregion
export { ManageInvoicesPage as component };

import { i as __toESM } from "../_runtime.mjs";
import { t as sindbad_logo_default } from "./sindbad-logo-C0FWGIDK.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { A as Funnel, B as ChevronDown, D as Landmark, G as Bell, H as ChartLine, I as CircleCheck, M as FileDown, U as Calendar, W as CalendarDays, a as TrendingUp, j as FileText, l as Ticket, o as TrendingDown, r as Users, t as X, y as Printer } from "../_libs/lucide-react.mjs";
import { t as DashboardLayout } from "./DashboardLayout-Mv5CwIa6.mjs";
import { t as hero_park_default } from "./hero-park-Chy-GJ9K.mjs";
import { a as YAxis, h as Legend, l as CartesianGrid, m as Tooltip, o as XAxis, p as ResponsiveContainer, s as Area, t as AreaChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-DFUbhPDg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var toneStyles = {
	violet: {
		card: "bg-violet-soft/70 border-primary/10",
		chip: "bg-gradient-brand text-primary-foreground",
		label: "text-primary",
		delta: "text-primary"
	},
	green: {
		card: "bg-success-soft/70 border-success/15",
		chip: "bg-success text-primary-foreground",
		label: "text-success",
		delta: "text-success"
	},
	blue: {
		card: "bg-info-soft/70 border-info/15",
		chip: "bg-info text-primary-foreground",
		label: "text-info",
		delta: "text-info"
	},
	orange: {
		card: "bg-warning-soft/70 border-warning/20",
		chip: "bg-warning text-primary-foreground",
		label: "text-warning",
		delta: "text-warning"
	}
};
var moduleColors = {
	Tickets: "text-warning border-warning/30 bg-warning-soft/80",
	Bands: "text-primary border-primary/25 bg-violet-soft",
	Tokens: "text-info border-info/30 bg-info-soft/70",
	Expenses: "text-pink-600 border-pink-200 bg-pink-50",
	POS: "text-primary border-primary/25 bg-primary/10"
};
function formatYAxis(value) {
	if (value === 0) return "0";
	return `${value}K`;
}
function DashboardPage() {
	const [reportGenerated, setReportGenerated] = (0, import_react.useState)(false);
	const [showReportModal, setShowReportModal] = (0, import_react.useState)(false);
	const [apiStats, setApiStats] = (0, import_react.useState)({
		totalRevenue: 0,
		totalVisitors: 0,
		ticketsSold: 0,
		netProfit: 0
	});
	const [recentActivityData, setRecentActivityData] = (0, import_react.useState)([]);
	const [revenueVsExpensesData, setRevenueVsExpensesData] = (0, import_react.useState)([]);
	const [moduleSales, setModuleSales] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const fetchDashboardStats = async () => {
			try {
				const token = localStorage.getItem("sindbad-token");
				const json = await (await fetch(`http://localhost:5000/api/dashboard/stats`, { headers: { Authorization: `Bearer ${token}` } })).json();
				if (json.success) {
					setApiStats({
						totalRevenue: json.data.totalRevenue,
						totalVisitors: json.data.totalVisitors,
						ticketsSold: json.data.ticketsSold,
						netProfit: json.data.netProfit
					});
					setRecentActivityData(json.data.recentActivity);
					setRevenueVsExpensesData(json.data.revenueVsExpensesData);
					setModuleSales(json.data.moduleSales);
				}
			} catch (err) {
				console.error("Failed to fetch dashboard stats", err);
			}
		};
		fetchDashboardStats();
	}, []);
	const stats = [
		{
			label: "Total Revenue",
			value: `Rs. ${apiStats.totalRevenue.toLocaleString()}`,
			delta: "",
			icon: Landmark,
			tone: "violet",
			trend: "up"
		},
		{
			label: "Total Visitors",
			value: apiStats.totalVisitors.toLocaleString(),
			delta: "",
			icon: Users,
			tone: "green",
			trend: "up"
		},
		{
			label: "Tickets Sold",
			value: apiStats.ticketsSold.toLocaleString(),
			delta: "",
			icon: Ticket,
			tone: "orange",
			trend: "up"
		},
		{
			label: apiStats.netProfit < 0 ? "Net Loss" : "Net Profit",
			value: `Rs. ${Math.abs(apiStats.netProfit).toLocaleString()}`,
			delta: "",
			icon: apiStats.netProfit < 0 ? TrendingDown : TrendingUp,
			tone: apiStats.netProfit < 0 ? "orange" : "blue",
			trend: apiStats.netProfit < 0 ? "down" : "up"
		}
	];
	const handleGenerateReport = (e) => {
		e.preventDefault();
		setShowReportModal(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DashboardLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "relative",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero_park_default,
					alt: "Arcade games at Sindbad Daska indoor park",
					width: 1920,
					height: 640,
					className: "h-[200px] w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-card via-card/90 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 flex flex-col justify-center pl-16 pr-8 lg:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-[42px] font-extrabold leading-none tracking-tight text-card-foreground",
							children: "Dashboard"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "underline-squiggle mt-2 text-lg font-semibold text-card-foreground",
							children: "Overview & Analytics"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 max-w-[22rem] text-sm leading-relaxed text-muted-foreground",
							children: [
								"Real-time overview of park operations,",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"revenue, and visitors."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden sm:flex absolute right-6 top-6 items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm font-semibold text-card-foreground shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4 text-primary" }),
							"17 Aug, 2026",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 text-muted-foreground" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						"aria-label": "Notifications",
						className: "relative flex size-11 items-center justify-center rounded-full bg-card shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-warning text-[11px] font-bold text-primary-foreground",
							children: "8"
						})]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 p-4 sm:p-5 pt-4 xl:grid-cols-[minmax(0,1fr)_340px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
						children: stats.map(({ label, value, delta, icon: Icon, tone, trend }) => {
							const t = toneStyles[tone];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: `rounded-2xl border p-4 ${t.card}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `flex size-11 shrink-0 items-center justify-center rounded-xl ${t.chip}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[13px] font-semibold ${t.label}`,
										children: label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-0.5 block whitespace-nowrap text-[22px] font-extrabold tracking-tight text-card-foreground",
										children: value
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs font-semibold ${t.delta}`,
										children: delta
									}), trend === "down" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { className: `size-5 ${t.delta}` }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: `size-5 ${t.delta}` })]
								})]
							}, label);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border border-border bg-card p-5 shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-bold text-card-foreground",
								children: "Revenue vs Expenses"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mt-1",
								children: "Last 7 days performance"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-4 text-muted-foreground" }),
									" This Week",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 text-muted-foreground" })
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-[280px] w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
									data: revenueVsExpensesData,
									margin: {
										top: 10,
										right: 10,
										left: 0,
										bottom: 0
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
											id: "colorRevenue",
											x1: "0",
											y1: "0",
											x2: "0",
											y2: "1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "5%",
												stopColor: "var(--color-primary)",
												stopOpacity: .3
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "95%",
												stopColor: "var(--color-primary)",
												stopOpacity: 0
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
											id: "colorExpenses",
											x1: "0",
											y1: "0",
											x2: "0",
											y2: "1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "5%",
												stopColor: "#ec4899",
												stopOpacity: .2
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "95%",
												stopColor: "#ec4899",
												stopOpacity: 0
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											dataKey: "name",
											axisLine: false,
											tickLine: false,
											tick: {
												fontSize: 12,
												fill: "var(--color-muted-foreground)"
											},
											dy: 10
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											axisLine: false,
											tickLine: false,
											tick: {
												fontSize: 12,
												fill: "var(--color-muted-foreground)"
											},
											tickFormatter: formatYAxis,
											width: 40
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
											strokeDasharray: "3 3",
											vertical: false,
											stroke: "var(--color-border)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
											borderRadius: "12px",
											border: "1px solid var(--color-border)",
											boxShadow: "var(--shadow-card)"
										} }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
											iconType: "circle",
											wrapperStyle: { paddingTop: "20px" }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
											type: "monotone",
											dataKey: "revenue",
											name: "Revenue (Rs.)",
											stroke: "var(--color-primary)",
											strokeWidth: 3,
											fillOpacity: 1,
											fill: "url(#colorRevenue)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
											type: "monotone",
											dataKey: "expenses",
											name: "Expenses (Rs.)",
											stroke: "#ec4899",
											strokeWidth: 3,
											fillOpacity: 1,
											fill: "url(#colorExpenses)"
										})
									]
								})
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border border-border bg-card p-5 shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-1 items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-10 items-center justify-center rounded-xl bg-info-soft",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-5 text-info" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xl font-bold tracking-tight text-card-foreground",
										children: "Recent Activity"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "size-4 text-primary" }),
										" Filter",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 text-muted-foreground" })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 overflow-x-auto rounded-xl border border-border",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full min-w-[800px] border-collapse text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
										className: "bg-muted/60",
										children: [
											"Transaction ID",
											"Description",
											"Module",
											"Amount",
											"Date & Time",
											"Status"
										].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "whitespace-nowrap px-3 py-3 text-[13px] font-semibold text-muted-foreground",
											children: h
										}, h))
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: recentActivityData.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t border-border",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "whitespace-nowrap px-3 py-4 text-sm font-semibold text-card-foreground",
												children: t.id
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block whitespace-nowrap text-sm font-medium text-card-foreground",
													children: t.description
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-bold ${moduleColors[t.module]}`,
													children: t.module
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: `whitespace-nowrap px-3 py-4 text-sm font-bold ${t.type === "income" ? "text-success" : "text-pink-600"}`,
												children: t.amount
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-3 py-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block whitespace-nowrap text-sm text-card-foreground",
													children: t.date
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs text-muted-foreground",
													children: t.time
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: t.status === "Completed" || t.status === "Paid" ? "inline-flex items-center rounded-lg border border-success/30 bg-success-soft/30 px-2.5 py-1 text-xs font-semibold text-success" : "inline-flex items-center rounded-lg border border-warning/30 bg-warning-soft/30 px-2.5 py-1 text-xs font-semibold text-warning",
													children: t.status
												})
											})
										]
									}, t.id)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "text-sm font-semibold text-primary hover:underline",
									children: "View All Transactions"
								})
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-5 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-start justify-between",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-xl font-bold tracking-tight text-card-foreground flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-5" })
							}), "Generate Daily Report"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-[13px] text-muted-foreground leading-relaxed",
							children: "Select modules to compile and export a comprehensive summary for the day."
						})] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleGenerateReport,
						className: "mt-6 space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[13px] font-semibold text-card-foreground",
								htmlFor: "report-date",
								children: "Select Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative mt-2 flex items-center gap-2 rounded-xl border border-border bg-card px-3 h-11 text-sm focus-within:border-primary/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4 text-muted-foreground shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "report-date",
										defaultValue: "17 Aug, 2026",
										className: "w-full bg-transparent font-medium text-card-foreground focus:outline-none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 text-muted-foreground" })
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[13px] font-semibold text-card-foreground block mb-2",
								children: "Include Modules"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: [
									"Revenue Overview",
									"Tickets Sales",
									"Tokens Usage",
									"Bands Distribution",
									"Expenses Log"
								].map((mod, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-3 cursor-pointer group",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex items-center justify-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												defaultChecked: i !== 4,
												className: "peer sr-only"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "size-5 rounded-md border-2 border-muted-foreground/30 bg-card peer-checked:border-primary peer-checked:bg-primary transition-colors" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
												className: "absolute size-3.5 text-primary-foreground opacity-0 peer-checked:opacity-100 transition-opacity",
												strokeWidth: 3
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium text-card-foreground group-hover:text-primary transition-colors",
										children: mod
									})]
								}, mod))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[13px] font-semibold text-card-foreground",
								htmlFor: "format-select",
								children: "Export Format"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative mt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "format-select",
									className: "h-11 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-sm font-medium text-card-foreground focus:border-primary/40 focus:outline-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "PDF Document (.pdf)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "CSV Spreadsheet (.csv)" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" })]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: reportGenerated,
									className: `flex h-12 w-full items-center justify-center gap-2 rounded-xl text-base font-semibold shadow-card transition-all ${reportGenerated ? "bg-success text-success-foreground" : "bg-gradient-brand text-primary-foreground"}`,
									children: reportGenerated ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-5" }), " Report Generated!"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-5" }), " Generate Report"] })
								})
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative overflow-hidden rounded-2xl bg-brand-deep",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-brand-deep via-brand-deep/70 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative p-6 flex flex-col justify-center gap-2 min-h-[140px] border border-primary/20 rounded-2xl bg-gradient-to-br from-brand-deep to-primary/20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-lg font-extrabold text-primary-foreground leading-tight",
								children: [
									"Need Detailed",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Analytics?"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-sidebar-foreground/80 leading-relaxed max-w-[75%]",
								children: "Visit the Reports module for comprehensive historical data."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute right-2 bottom-4 rotate-[-15deg] opacity-80",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartLine, {
									className: "size-16 text-warning",
									strokeWidth: 1.5,
									style: { filter: "drop-shadow(0 0 8px var(--color-warning))" }
								})
							})
						]
					})]
				})]
			})]
		}),
		showReportModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportPreviewModal, { onClose: () => setShowReportModal(false) })
	] });
}
function ReportPreviewModal({ onClose }) {
	const handlePrint = () => {
		window.print();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 print:bg-white print:p-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 z-0 print:hidden",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 w-full max-w-3xl rounded-3xl bg-white p-8 shadow-2xl print:w-full print:max-w-none print:shadow-none print:rounded-none print:p-4 max-h-[90vh] overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "absolute right-6 top-6 rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-colors print:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col md:flex-row justify-between items-start border-b border-slate-200 pb-6 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: sindbad_logo_default,
							alt: "Sindbad Daska",
							className: "h-16 brightness-0 invert",
							style: { filter: "invert(100%)" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-extrabold text-slate-900 tracking-tight",
							children: "Daily Operations Report"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-slate-500",
							children: "Sindbad Daska Arcade Management"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 md:mt-0 text-left md:text-right",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-bold text-slate-900",
								children: ["Date: ", (/* @__PURE__ */ new Date()).toLocaleDateString()]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-500 mt-1",
								children: "Generated by: Admin (Hamid Saifullah)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-400 mt-1",
								children: ["Report ID: SD-REP-", Math.floor(Math.random() * 1e4)]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-slate-50 p-4 border border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1",
								children: "Total Revenue"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xl font-bold text-slate-900",
								children: "Rs. 8,250"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-slate-50 p-4 border border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1",
								children: "Tickets Sold"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xl font-bold text-slate-900",
								children: "142"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-slate-50 p-4 border border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1",
								children: "Total Expenses"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xl font-bold text-slate-900",
								children: "Rs. 2,100"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-indigo-50 p-4 border border-indigo-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1",
								children: "Net Profit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xl font-bold text-indigo-900",
								children: "Rs. 6,150"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-bold text-slate-900 mb-4",
					children: "Transaction Summary"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto rounded-xl border border-slate-200",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-sm min-w-[600px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-slate-50 text-slate-500 border-b border-slate-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3 font-semibold",
										children: "Category"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3 font-semibold",
										children: "Description"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3 font-semibold",
										children: "Qty"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3 font-semibold text-right",
										children: "Amount"
									})
								] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
								className: "divide-y divide-slate-100",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 font-medium text-slate-900",
											children: "Revenue - Tickets"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-slate-600",
											children: "Standard Entry Passes"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-slate-600",
											children: "142"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-right font-medium text-emerald-600",
											children: "+ Rs. 3,550"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 font-medium text-slate-900",
											children: "Revenue - Tokens"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-slate-600",
											children: "Ride Tokens (Packs of 10)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-slate-600",
											children: "38"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-right font-medium text-emerald-600",
											children: "+ Rs. 1,900"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 font-medium text-slate-900",
											children: "Revenue - Bands"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-slate-600",
											children: "Unlimited Fun Bands"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-slate-600",
											children: "14"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-right font-medium text-emerald-600",
											children: "+ Rs. 2,800"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 font-medium text-slate-900",
											children: "Expense - Utilities"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-slate-600",
											children: "Daily Electricity Maintenance"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-slate-600",
											children: "1"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-right font-medium text-pink-600",
											children: "- Rs. 1,200"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 font-medium text-slate-900",
											children: "Expense - Staff"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-slate-600",
											children: "Daily Wages"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-slate-600",
											children: "1"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 text-right font-medium text-pink-600",
											children: "- Rs. 900"
										})
									] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", {
								className: "bg-slate-50 border-t border-slate-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 3,
									className: "px-4 py-4 text-right font-bold text-slate-700",
									children: "Total Net Profit:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-4 text-right font-extrabold text-indigo-700 text-lg",
									children: "Rs. 6,150"
								})] })
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex justify-end print:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handlePrint,
						className: "flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-indigo-700 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), "Download PDF / Print"]
					})
				})
			]
		})]
	});
}
//#endregion
export { DashboardPage as component };

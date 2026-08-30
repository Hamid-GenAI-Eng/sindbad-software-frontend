import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { A as Funnel, B as ChevronDown, F as Clock, N as EllipsisVertical, O as Info, P as Coins, S as Minus, V as Check, a as TrendingUp, b as Plus, h as Search, l as Ticket, n as Wallet, t as X } from "../_libs/lucide-react.mjs";
import { t as DashboardLayout } from "./DashboardLayout-Mv5CwIa6.mjs";
import { t as hero_park_default } from "./hero-park-Chy-GJ9K.mjs";
import { c as Line, d as Pie, f as Cell, i as LineChart, m as Tooltip, n as PieChart, o as XAxis, p as ResponsiveContainer } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bands-CrS_ekyh.js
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
var stats = [
	{
		label: "Total Bands Sold",
		value: "1,856",
		delta: "+20% vs yesterday",
		icon: Wallet,
		tone: "violet"
	},
	{
		label: "Active Bands",
		value: "1,342",
		delta: "+18% this week",
		icon: Clock,
		tone: "green"
	},
	{
		label: "Total Revenue",
		value: "Rs. 278,400",
		delta: "+22% vs yesterday",
		icon: Coins,
		tone: "blue"
	},
	{
		label: "Avg. Band Price",
		value: "Rs. 150",
		delta: "No change",
		icon: Ticket,
		tone: "orange"
	}
];
var initialBandsData = [
	{
		id: "BND-250817-001",
		customerName: "Usman Ahmad",
		customerPhone: "0333-1234567",
		bandType: "Standard Band",
		ridesAllowed: 10,
		ridesUsed: 3,
		date: "17 Aug 2026",
		time: "10:45 AM",
		status: "Active"
	},
	{
		id: "BND-250817-002",
		customerName: "Ali Raza",
		customerPhone: "0311-7654321",
		bandType: "Standard Band",
		ridesAllowed: 10,
		ridesUsed: 0,
		date: "17 Aug 2026",
		time: "11:02 AM",
		status: "Active"
	},
	{
		id: "BND-250817-003",
		customerName: "Muhammad Bilal",
		customerPhone: "0345-9876543",
		bandType: "Premium Band",
		ridesAllowed: 10,
		ridesUsed: 7,
		date: "17 Aug 2026",
		time: "11:15 AM",
		status: "Active"
	},
	{
		id: "BND-250817-004",
		customerName: "Saad Khan",
		customerPhone: "0300-1112222",
		bandType: "Standard Band",
		ridesAllowed: 10,
		ridesUsed: 10,
		date: "17 Aug 2026",
		time: "11:28 AM",
		status: "Completed"
	},
	{
		id: "BND-250817-005",
		customerName: "Ahsan Mehmood",
		customerPhone: "0321-5556666",
		bandType: "Premium Band",
		ridesAllowed: 10,
		ridesUsed: 2,
		date: "17 Aug 2026",
		time: "11:45 AM",
		status: "Active"
	}
];
var bandUsageData = [
	{
		name: "0 - 3 rides used",
		value: 620,
		percentage: "46%",
		color: "#3b82f6"
	},
	{
		name: "4 - 7 rides used",
		value: 412,
		percentage: "31%",
		color: "#7e22ce"
	},
	{
		name: "8 - 10 rides used",
		value: 268,
		percentage: "20%",
		color: "#f97316"
	},
	{
		name: "Completed",
		value: 56,
		percentage: "3%",
		color: "#94a3b8"
	}
];
var topRidesBandData = [
	{
		name: "Bumper Cars",
		value: 645,
		max: 700
	},
	{
		name: "Spin Zone",
		value: 598,
		max: 700
	},
	{
		name: "VR Adventure",
		value: 542,
		max: 700
	},
	{
		name: "Trampoline Park",
		value: 431,
		max: 700
	}
];
var soldOverTimeData = [
	{
		name: "11 Aug",
		sold: 200
	},
	{
		name: "12 Aug",
		sold: 350
	},
	{
		name: "13 Aug",
		sold: 800
	},
	{
		name: "14 Aug",
		sold: 500
	},
	{
		name: "15 Aug",
		sold: 400
	},
	{
		name: "16 Aug",
		sold: 600
	},
	{
		name: "17 Aug",
		sold: 900
	}
];
function BandsPage() {
	const [data, setData] = (0, import_react.useState)(initialBandsData);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [activeTab, setActiveTab] = (0, import_react.useState)("All Bands");
	const [isModalOpen, setIsModalOpen] = (0, import_react.useState)(false);
	const [isGenerating, setIsGenerating] = (0, import_react.useState)(false);
	const [formQty, setFormQty] = (0, import_react.useState)(1);
	const [formName, setFormName] = (0, import_react.useState)("");
	const [formBandType, setFormBandType] = (0, import_react.useState)("Standard Band (10 Rides)");
	const filteredData = (0, import_react.useMemo)(() => {
		return data.filter((t) => {
			const matchesSearch = t.id.toLowerCase().includes(searchQuery.toLowerCase()) || t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || t.customerPhone.includes(searchQuery);
			const matchesTab = activeTab === "All Bands" ? true : activeTab === "Today" ? t.date.includes("17 Aug") : activeTab === "Active" ? t.status === "Active" : true;
			return matchesSearch && matchesTab;
		});
	}, [
		data,
		searchQuery,
		activeTab
	]);
	const handleGenerate = () => {
		setIsGenerating(true);
		setTimeout(() => {
			const newBand = {
				id: `BND-250817-00${data.length + 1}`,
				customerName: formName || "Walk-in Customer",
				customerPhone: "-",
				bandType: formBandType.includes("Standard") ? "Standard Band" : "Premium Band",
				ridesAllowed: formBandType.includes("Standard") ? 10 : 99,
				ridesUsed: 0,
				date: "17 Aug 2026",
				time: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit"
				}),
				status: "Active"
			};
			setData([newBand, ...data]);
			setIsGenerating(false);
			setIsModalOpen(false);
			setFormName("");
			setFormQty(1);
		}, 1e3);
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
							children: "Bands"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "underline-squiggle mt-2 text-lg font-semibold text-card-foreground",
							children: "Band Management"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 max-w-[22rem] text-sm leading-relaxed text-muted-foreground",
							children: [
								"Manage unlimited ride access bands.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"One band = ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "10 rides" }),
								" on any attraction!"
							]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-5 pt-4 space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
					children: stats.map(({ label, value, delta, icon: Icon, tone }) => {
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
								}), delta === "No change" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: `size-5 ${t.delta}` }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: `size-5 ${t.delta}` })]
							})]
						}, label);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-5 shadow-card w-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex size-10 items-center justify-center rounded-xl bg-warning-soft",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
										className: "size-5 text-warning",
										style: { transform: "rotate(45deg)" }
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-bold tracking-tight text-card-foreground",
									children: "All Bands"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-3 w-full sm:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1 sm:flex-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "search",
										value: searchQuery,
										onChange: (e) => setSearchQuery(e.target.value),
										placeholder: "Search by band ID or customer...",
										"aria-label": "Search bands",
										className: "h-10 w-full sm:w-[260px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setIsModalOpen(true),
									className: "flex h-10 shrink-0 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " New Band"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap items-center gap-2.5",
							children: [[
								"All Bands",
								"Today",
								"Active",
								"This Month"
							].map((tab, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setActiveTab(tab),
								className: activeTab === tab ? "rounded-xl bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-card" : "rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted",
								children: tab
							}, tab)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "ml-auto flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground hover:bg-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "size-4 text-primary" }),
									" Filters",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 text-muted-foreground" })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 overflow-x-auto rounded-xl border border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[800px] border-collapse text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
									className: "bg-muted/60",
									children: [
										"Band ID",
										"Customer",
										"Band Type",
										"Rides Allowed",
										"Rides Used",
										"Date & Time",
										"Status",
										"Action"
									].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: `whitespace-nowrap px-3 py-3 text-[13px] font-semibold text-muted-foreground ${h === "Rides Allowed" || h === "Rides Used" ? "text-center" : ""}`,
										children: h
									}, h))
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredData.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 8,
									className: "text-center py-8 text-muted-foreground",
									children: "No bands found matching your criteria."
								}) }) : filteredData.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t border-border",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "whitespace-nowrap px-3 py-4 text-sm font-semibold text-primary",
											children: t.id
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-3 py-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block whitespace-nowrap text-sm font-semibold text-card-foreground",
												children: t.customerName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs text-muted-foreground",
												children: t.customerPhone
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `inline-flex items-center whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold ${t.bandType === "Standard Band" ? "bg-violet-soft text-primary" : "bg-warning-soft text-warning"}`,
												children: t.bandType
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4 text-center text-sm font-semibold text-card-foreground",
											children: t.ridesAllowed
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4 text-center text-sm font-semibold text-card-foreground",
											children: t.ridesUsed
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
												className: t.status === "Completed" ? "inline-flex items-center rounded-lg border border-info/30 bg-info-soft/30 px-2.5 py-1 text-xs font-semibold text-info" : "inline-flex items-center rounded-lg border border-success/30 bg-success-soft/30 px-2.5 py-1 text-xs font-semibold text-success",
												children: t.status
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4 text-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												"aria-label": `Actions for ${t.id}`,
												className: "flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-accent hover:text-primary",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "size-4" })
											})
										})
									]
								}, t.id)) })]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-5 lg:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-card-foreground",
								children: "Band Usage Overview"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex-1 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-[100px] h-[100px] shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
										width: "100%",
										height: "100%",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
											data: bandUsageData,
											innerRadius: 30,
											outerRadius: 45,
											paddingAngle: 5,
											dataKey: "value",
											stroke: "none",
											children: bandUsageData.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: entry.color }, `cell-${index}`))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {})] })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2 flex-1 ml-4",
									children: bandUsageData.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between items-center text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "size-2 rounded-sm shrink-0",
												style: { backgroundColor: r.color }
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: r.name
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-card-foreground",
												children: r.value
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-muted-foreground w-8 text-right",
												children: [
													"(",
													r.percentage,
													")"
												]
											})]
										})]
									}, r.name))
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-card-foreground",
								children: "Top Rides with Band Usage (This Week)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex-1 flex flex-col justify-between",
								children: topRidesBandData.map((ride, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[11px] gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "w-24 shrink-0 text-muted-foreground truncate",
											children: [
												index + 1,
												". ",
												ride.name
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex-1 h-1.5 bg-muted rounded-full overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full bg-primary rounded-full",
												style: { width: `${ride.value / ride.max * 100}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 shrink-0 text-right font-semibold text-card-foreground",
											children: ride.value
										})
									]
								}, ride.name))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "flex gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-border bg-card p-4 shadow-card flex-1 flex flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-card-foreground",
									children: "Bands Sold Over Time"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-auto h-[90px] w-full pt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
										width: "100%",
										height: "100%",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
											data: soldOverTimeData,
											margin: {
												top: 5,
												right: 10,
												left: 10,
												bottom: 0
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
													dataKey: "name",
													axisLine: false,
													tickLine: false,
													tick: {
														fontSize: 9,
														fill: "var(--color-muted-foreground)"
													},
													dy: 5
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
													type: "linear",
													dataKey: "sold",
													stroke: "var(--color-primary)",
													strokeWidth: 2,
													dot: {
														r: 3,
														fill: "var(--color-background)",
														stroke: "var(--color-primary)",
														strokeWidth: 2
													}
												})
											]
										})
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-border bg-card p-4 shadow-card w-[180px] flex flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-card-foreground",
									children: "Recent Activities"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 space-y-3 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between items-center text-[10px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-primary",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-primary" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold",
													children: "BND-006"
												}),
												" gen"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "12:15 PM"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between items-center text-[10px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-primary",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-primary" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold",
													children: "BND-007"
												}),
												" comp"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "12:10 PM"
										})]
									})]
								})]
							})]
						})
					]
				})
			]
		}),
		isModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-10 items-center justify-center rounded-xl bg-warning-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
								className: "size-5 text-warning",
								style: { transform: "rotate(45deg)" }
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold tracking-tight text-card-foreground",
							children: "Create New Band"
						}) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setIsModalOpen(false),
						className: "p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-sm font-semibold text-card-foreground",
							children: "Customer"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: formName,
								onChange: (e) => setFormName(e.target.value),
								placeholder: "Customer name (Optional)",
								className: "h-11 w-full rounded-xl border border-border bg-card px-3 pr-9 text-sm text-card-foreground focus:border-primary/40 focus:outline-none"
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-sm font-semibold text-card-foreground",
							children: "Band Type"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: formBandType,
								onChange: (e) => setFormBandType(e.target.value),
								className: "h-11 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-sm font-medium text-card-foreground focus:border-primary/40 focus:outline-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Standard Band (10 Rides)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Premium Band (Unlimited)" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" })]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 rounded-xl bg-violet-soft p-3 text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "size-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13px] font-medium leading-tight",
								children: "One band allows 10 rides on any attraction."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-sm font-semibold text-card-foreground",
							children: "Number of Bands"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex items-center overflow-hidden rounded-xl border border-border",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setFormQty(Math.max(1, formQty - 1)),
									className: "flex size-11 items-center justify-center border-r border-border text-muted-foreground hover:bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex-1 text-center text-base font-semibold text-card-foreground",
									children: formQty
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setFormQty(formQty + 1),
									className: "flex size-11 items-center justify-center border-l border-border text-muted-foreground hover:bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[13px] font-semibold text-card-foreground",
							children: "Payment Method"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 grid grid-cols-4 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "rounded-lg border border-success/40 bg-success-soft/60 py-2 text-xs font-semibold text-success ring-1 ring-success/30",
									children: "Cash"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "rounded-lg border border-border bg-card py-2 text-xs font-semibold text-muted-foreground",
									children: "JazzCash"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "rounded-lg border border-border bg-card py-2 text-xs font-semibold text-muted-foreground",
									children: "Easypaisa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "flex items-center justify-center gap-1 rounded-lg border border-border bg-card py-2 text-[11px] font-semibold text-muted-foreground",
									children: "Bank"
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pt-3 border-t border-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-card-foreground",
								children: "Total Amount"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xl font-extrabold text-primary",
								children: ["Rs. ", formQty * 150]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleGenerate,
							disabled: isGenerating,
							className: `flex h-12 w-full items-center justify-center gap-2 rounded-xl text-base font-semibold shadow-card transition-all ${isGenerating ? "bg-success text-white" : "bg-gradient-brand text-primary-foreground hover:opacity-90"}`,
							children: isGenerating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5" }), " Generated!"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
								className: "size-5",
								style: { transform: "rotate(45deg)" }
							}), " Generate Band"] })
						})
					]
				})]
			})
		})
	] });
}
//#endregion
export { BandsPage as component };

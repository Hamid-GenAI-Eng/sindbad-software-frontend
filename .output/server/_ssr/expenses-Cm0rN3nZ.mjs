import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { A as Funnel, B as ChevronDown, K as Banknote, U as Calendar, V as Check, W as CalendarDays, a as TrendingUp, b as Plus, h as Search, n as Wallet, o as TrendingDown, t as X } from "../_libs/lucide-react.mjs";
import { t as DashboardLayout } from "./DashboardLayout-Mv5CwIa6.mjs";
import { t as hero_park_default } from "./hero-park-Chy-GJ9K.mjs";
import { a as YAxis, c as Line, d as Pie, f as Cell, i as LineChart, m as Tooltip, n as PieChart, o as XAxis, p as ResponsiveContainer } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/expenses-Cm0rN3nZ.js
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
var categoryColors = {
	Utilities: "text-primary border-primary/25 bg-violet-soft",
	Salaries: "text-success border-success/30 bg-success-soft/70",
	Maintenance: "text-warning border-warning/30 bg-warning-soft/80",
	Supplies: "text-info border-info/30 bg-info-soft/70",
	Services: "text-primary border-primary/25 bg-violet-soft",
	Marketing: "text-pink-600 border-pink-200 bg-pink-50",
	Events: "text-success border-success/30 bg-success-soft/70"
};
var categoryChartColors = {
	Utilities: "#3b82f6",
	Salaries: "#22c55e",
	Maintenance: "#f97316",
	Supplies: "#06b6d4",
	Services: "#8b5cf6",
	Marketing: "#d946ef",
	Events: "#10b981"
};
var paymentTone = {
	Cash: "border-success/30 bg-success-soft/70 text-success",
	JazzCash: "border-primary/25 bg-violet-soft text-primary",
	Easypaisa: "border-success/30 bg-success-soft/70 text-success",
	"Bank Transfer": "border-info/30 bg-info-soft/70 text-info"
};
var dailyTrendData = [
	{
		name: "11 Aug",
		value: 5e3
	},
	{
		name: "12 Aug",
		value: 12e3
	},
	{
		name: "13 Aug",
		value: 8e3
	},
	{
		name: "14 Aug",
		value: 18e3
	},
	{
		name: "15 Aug",
		value: 1e4
	},
	{
		name: "16 Aug",
		value: 15e3
	},
	{
		name: "17 Aug",
		value: 14e3
	}
];
function formatYAxis(value) {
	if (value === 0) return "0";
	return `${value / 1e3}K`;
}
function generateExpenseId() {
	const date = /* @__PURE__ */ new Date();
	return `EXP-${date.getFullYear().toString().slice(-2)}${(date.getMonth() + 1).toString().padStart(2, "0")}${date.getDate().toString().padStart(2, "0")}-${Math.floor(Math.random() * 1e3).toString().padStart(3, "0")}`;
}
function ExpensesPage() {
	const [data, setData] = (0, import_react.useState)([]);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [activeTab, setActiveTab] = (0, import_react.useState)("All");
	const [isModalOpen, setIsModalOpen] = (0, import_react.useState)(false);
	const [isGenerating, setIsGenerating] = (0, import_react.useState)(false);
	const [formName, setFormName] = (0, import_react.useState)("");
	const [formCategory, setFormCategory] = (0, import_react.useState)("Utilities");
	const [formAmount, setFormAmount] = (0, import_react.useState)("");
	const [formPaidBy, setFormPaidBy] = (0, import_react.useState)("Admin");
	const [formPaymentMethod, setFormPaymentMethod] = (0, import_react.useState)("Cash");
	(0, import_react.useEffect)(() => {
		fetchExpenses();
	}, []);
	const fetchExpenses = async () => {
		try {
			const token = localStorage.getItem("sindbad-token");
			const res = await fetch(`http://localhost:5000/api/expenses`, { headers: { Authorization: `Bearer ${token}` } });
			if (res.ok) {
				const json = await res.json();
				setData(json);
			}
		} catch (error) {
			console.error("Error fetching expenses:", error);
		}
	};
	const computedChartData = (0, import_react.useMemo)(() => {
		let totalAmount = 0;
		const catMap = {};
		const topExp = [];
		let highestExpense = {
			name: "N/A",
			amount: 0
		};
		data.forEach((t) => {
			const amt = t.amount || 0;
			totalAmount += amt;
			catMap[t.category] = (catMap[t.category] || 0) + amt;
			topExp.push({
				name: t.expenseName,
				raw: amt,
				color: categoryChartColors[t.category] || "#8b5cf6"
			});
			if (amt > highestExpense.amount) highestExpense = {
				name: t.expenseName,
				amount: amt
			};
		});
		const categoryData = Object.entries(catMap).map(([name, value]) => ({
			name,
			value,
			percentage: totalAmount > 0 ? `${Math.round(value / totalAmount * 100)}%` : "0%",
			amount: `(Rs. ${value.toLocaleString()})`,
			color: categoryChartColors[name] || "#8b5cf6"
		})).sort((a, b) => b.value - a.value).slice(0, 5);
		topExp.sort((a, b) => b.raw - a.raw);
		const top5Exp = topExp.slice(0, 5).map((e) => ({
			...e,
			value: `Rs. ${e.raw.toLocaleString()}`,
			max: topExp[0]?.raw || 5e4
		}));
		const avgDailyExpense = data.length > 0 ? Math.round(totalAmount / 30) : 0;
		return {
			categoryData,
			top5Exp,
			totalAmount: `Rs. ${totalAmount.toLocaleString()}`,
			highestExpenseAmount: `Rs. ${highestExpense.amount.toLocaleString()}`,
			highestExpenseName: highestExpense.name,
			avgDailyExpense: `Rs. ${avgDailyExpense.toLocaleString()}`
		};
	}, [data]);
	const computedStats = (0, import_react.useMemo)(() => {
		let total = 0;
		let thisWeek = 0;
		let thisMonth = 0;
		data.forEach((t) => {
			total += t.amount;
			thisWeek += t.amount;
			thisMonth += t.amount;
		});
		return [
			{
				label: "Total Expenses",
				value: `Rs. ${total.toLocaleString()}`,
				delta: "+14% vs yesterday",
				icon: Wallet,
				tone: "violet",
				trend: "up"
			},
			{
				label: "This Week",
				value: `Rs. ${thisWeek.toLocaleString()}`,
				delta: "-8% vs last week",
				icon: Wallet,
				tone: "green",
				trend: "down"
			},
			{
				label: "This Month",
				value: `Rs. ${thisMonth.toLocaleString()}`,
				delta: "+22% vs last month",
				icon: CalendarDays,
				tone: "blue",
				trend: "up"
			},
			{
				label: "This Year",
				value: `Rs. ${total.toLocaleString()}`,
				delta: "+18% vs last year",
				icon: Wallet,
				tone: "orange",
				trend: "up"
			}
		];
	}, [data]);
	const filteredData = (0, import_react.useMemo)(() => {
		return data.filter((t) => {
			return (t.expenseName?.toLowerCase().includes(searchQuery.toLowerCase()) || t.expenseId?.toLowerCase().includes(searchQuery.toLowerCase()) || t.category?.toLowerCase().includes(searchQuery.toLowerCase())) && (activeTab === "All" ? true : activeTab === "Today" ? true : true);
		});
	}, [
		data,
		searchQuery,
		activeTab
	]);
	const handleGenerate = async () => {
		if (!formName || !formAmount) return;
		setIsGenerating(true);
		try {
			const token = localStorage.getItem("sindbad-token");
			const res = await fetch(`http://localhost:5000/api/expenses`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					expenseId: generateExpenseId(),
					expenseName: formName,
					category: formCategory,
					amount: parseFloat(formAmount),
					paidBy: formPaidBy,
					paymentMethod: formPaymentMethod,
					date: /* @__PURE__ */ new Date()
				})
			});
			if (res.ok) {
				const newExpense = await res.json();
				setData([newExpense, ...data]);
				setIsModalOpen(false);
				setFormName("");
				setFormAmount("");
			}
		} catch (error) {
			console.error("Error creating expense:", error);
		} finally {
			setIsGenerating(false);
		}
	};
	const handleDelete = async (id) => {
		if (!confirm("Are you sure you want to delete this expense?")) return;
		try {
			const token = localStorage.getItem("sindbad-token");
			if ((await fetch(`http://localhost:5000/api/expenses/${id}`, {
				method: "DELETE",
				headers: { Authorization: `Bearer ${token}` }
			})).ok) setData(data.filter((t) => t._id !== id));
		} catch (error) {
			console.error("Error deleting expense:", error);
		}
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
							children: "Expenses"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "underline-squiggle mt-2 text-lg font-semibold text-card-foreground",
							children: "Expense Management"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 max-w-[22rem] text-sm leading-relaxed text-muted-foreground",
							children: [
								"Track and manage all park expenses",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"in real-time."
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
					children: computedStats.map(({ label, value, delta, icon: Icon, tone, trend }) => {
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
					className: "rounded-2xl border border-border bg-card p-5 shadow-card w-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex size-10 items-center justify-center rounded-xl bg-warning-soft",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-5 text-warning" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-bold tracking-tight text-card-foreground",
									children: "All Expenses"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-3 w-full sm:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1 sm:flex-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "search",
										value: searchQuery,
										onChange: (e) => setSearchQuery(e.target.value),
										placeholder: "Search name or category...",
										"aria-label": "Search expenses",
										className: "h-10 w-full sm:w-[300px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setIsModalOpen(true),
									className: "flex h-10 shrink-0 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add Expense"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap items-center gap-2.5",
							children: [
								[
									"All",
									"Today",
									"This Week",
									"This Month"
								].map((tab, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setActiveTab(tab),
									className: activeTab === tab ? "rounded-xl bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-card" : "rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted",
									children: tab
								}, tab)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-4 text-muted-foreground" }), " Custom Range"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "ml-auto flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "size-4 text-primary" }),
										" Filters",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 text-muted-foreground" })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 overflow-x-auto rounded-xl border border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[900px] border-collapse text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
									className: "bg-muted/60",
									children: [
										"Expense ID",
										"Expense Name",
										"Category",
										"Amount",
										"Date & Time",
										"Paid By",
										"Payment Method",
										"Action"
									].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: `whitespace-nowrap px-3 py-3 text-[13px] font-semibold text-muted-foreground ${h === "Action" ? "text-center" : ""}`,
										children: h
									}, h))
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredData.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 8,
									className: "text-center py-8 text-muted-foreground",
									children: "No expenses found matching your criteria."
								}) }) : filteredData.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t border-border",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "whitespace-nowrap px-3 py-4 text-sm font-semibold text-primary",
											children: t.expenseId || t.id
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block whitespace-nowrap text-sm font-semibold text-card-foreground",
												children: t.expenseName
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-bold ${categoryColors[t.category] || "text-primary border-primary/25 bg-violet-soft"}`,
												children: t.category
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "whitespace-nowrap px-3 py-4 text-sm font-semibold text-card-foreground",
											children: typeof t.amount === "number" ? `Rs. ${t.amount.toLocaleString()}` : t.amount
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-3 py-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block whitespace-nowrap text-sm text-card-foreground",
												children: t.date ? new Date(t.date).toLocaleDateString("en-GB", {
													day: "2-digit",
													month: "short",
													year: "numeric"
												}) : ""
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs text-muted-foreground",
												children: t.date ? new Date(t.date).toLocaleTimeString("en-US", {
													hour: "2-digit",
													minute: "2-digit"
												}) : t.time
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4 text-sm font-semibold text-card-foreground",
											children: t.paidBy
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-bold ${paymentTone[t.paymentMethod] || "border-success/30 bg-success-soft/70 text-success"}`,
												children: t.paymentMethod
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4 text-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => handleDelete(t._id),
												"aria-label": `Delete ${t.expenseId || t.id}`,
												className: "flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-500 mx-auto",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
											})
										})
									]
								}, t._id || t.id)) })]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-5 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[13px] font-bold text-card-foreground",
								children: "Expenses by Category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex-1 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-[85px] h-[85px] shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
										width: "100%",
										height: "100%",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
											data: computedChartData.categoryData,
											innerRadius: 25,
											outerRadius: 40,
											paddingAngle: 4,
											dataKey: "value",
											stroke: "none",
											children: computedChartData.categoryData.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: entry.color }, `cell-${index}`))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {})] })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3 flex-1",
									children: computedChartData.categoryData.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between items-center pr-4 text-[10px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 w-[72px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "size-1.5 rounded-full shrink-0",
												style: { backgroundColor: r.color }
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground font-medium truncate",
												children: r.name
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex gap-1 flex-1 justify-end",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-card-foreground",
												children: r.percentage
											})
										})]
									}, r.name + i))
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border border-border bg-card p-4 shadow-card flex-1 flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[13px] font-bold text-card-foreground",
								children: "Daily Expense Trend (This Week)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-auto h-[100px] w-full pt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
										data: dailyTrendData,
										margin: {
											top: 5,
											right: 10,
											left: 0,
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
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												axisLine: false,
												tickLine: false,
												tick: {
													fontSize: 9,
													fill: "var(--color-muted-foreground)"
												},
												tickFormatter: formatYAxis,
												width: 25
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												type: "linear",
												dataKey: "value",
												stroke: "var(--color-primary)",
												strokeWidth: 1.5,
												dot: {
													r: 2.5,
													fill: "var(--color-background)",
													stroke: "var(--color-primary)",
													strokeWidth: 1.5
												}
											})
										]
									})
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[13px] font-bold text-card-foreground",
								children: "Top Expenses (This Month)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex-1 flex flex-col justify-between",
								children: computedChartData.top5Exp.map((exp, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[10px] gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "w-[18px] shrink-0 text-muted-foreground",
											children: [index + 1, "."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-24 shrink-0 text-muted-foreground truncate",
											children: exp.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex-1 h-1 bg-muted rounded-full overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full rounded-full",
												style: {
													width: `${exp.raw / exp.max * 100}%`,
													backgroundColor: exp.color
												}
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-14 shrink-0 text-right font-bold",
											style: { color: exp.color },
											children: exp.value
										})
									]
								}, exp.name + index))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border border-border bg-card p-5 shadow-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-card-foreground mb-4",
								children: "Expense Summary (This Month)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex size-8 items-center justify-center rounded-lg bg-info-soft border border-info/20 text-info",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[13px] font-semibold text-card-foreground",
												children: "Total Expenses"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-primary",
											children: computedChartData.totalAmount
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex size-8 items-center justify-center rounded-lg bg-pink-50 border border-pink-200 text-pink-600",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[13px] font-semibold text-card-foreground",
												children: "Highest Expense"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-sm font-bold text-primary",
												children: computedChartData.highestExpenseAmount
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "block text-[10px] text-muted-foreground font-medium",
												children: [
													"(",
													computedChartData.highestExpenseName,
													")"
												]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex size-8 items-center justify-center rounded-lg bg-success-soft/70 border border-success/20 text-success",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className: "size-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[13px] font-semibold text-card-foreground",
												children: "Avg. Daily Expense"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-primary",
											children: computedChartData.avgDailyExpense
										})]
									})
								]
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
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-5 text-warning" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold tracking-tight text-card-foreground",
							children: "Add New Expense"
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
							className: "text-[13px] font-semibold text-card-foreground",
							children: "Expense Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: formName,
							onChange: (e) => setFormName(e.target.value),
							placeholder: "e.g. Electric Bill",
							className: "mt-1.5 h-10 w-full rounded-xl border border-border bg-card px-3 text-[13px] text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[13px] font-semibold text-card-foreground",
							children: "Category"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mt-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: formCategory,
								onChange: (e) => setFormCategory(e.target.value),
								className: "h-10 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-[13px] font-medium text-card-foreground focus:border-primary/40 focus:outline-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Utilities" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Salaries" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Maintenance" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Supplies" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Services" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Events" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Marketing" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" })]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[13px] font-semibold text-card-foreground",
							children: "Amount"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mt-1.5 flex items-center overflow-hidden rounded-xl border border-border bg-card focus-within:border-primary/40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pl-3 pr-2 text-[13px] font-semibold text-card-foreground",
								children: "Rs."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: formAmount,
								onChange: (e) => setFormAmount(e.target.value),
								placeholder: "Enter amount",
								type: "number",
								className: "h-10 w-full bg-transparent pr-3 text-[13px] text-card-foreground placeholder:text-muted-foreground focus:outline-none"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[13px] font-semibold text-card-foreground",
							children: "Paid By"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mt-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: formPaidBy,
								onChange: (e) => setFormPaidBy(e.target.value),
								className: "h-10 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-[13px] font-medium text-card-foreground focus:border-primary/40 focus:outline-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Manager" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" })]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleGenerate,
							disabled: isGenerating,
							className: `flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold shadow-card transition-all mt-2 ${isGenerating ? "bg-success text-white" : "bg-gradient-brand text-primary-foreground hover:opacity-90"}`,
							children: isGenerating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5" }), " Saved!"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4" }), " Save Expense"] })
						})
					]
				})]
			})
		})
	] });
}
//#endregion
export { ExpensesPage as component };

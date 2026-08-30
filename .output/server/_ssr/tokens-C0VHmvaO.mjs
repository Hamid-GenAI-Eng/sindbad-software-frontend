import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { A as Funnel, B as ChevronDown, F as Clock, L as CircleCheckBig, S as Minus, V as Check, _ as RefreshCw, a as TrendingUp, b as Plus, h as Search, l as Ticket, s as Trash, t as X } from "../_libs/lucide-react.mjs";
import { n as sidebar_bumper_default, t as DashboardLayout } from "./DashboardLayout-Mv5CwIa6.mjs";
import { t as hero_park_default } from "./hero-park-Chy-GJ9K.mjs";
import { c as Line, d as Pie, f as Cell, i as LineChart, m as Tooltip, n as PieChart, o as XAxis, p as ResponsiveContainer, r as BarChart, u as Bar } from "../_libs/recharts+[...].mjs";
import { t as ThermalReceipt } from "./ThermalReceipt-mggOtGW0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tokens-C0VHmvaO.js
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
var topRidesData = [
	{
		name: "Bumper Cars",
		value: 2450,
		color: "#7e22ce"
	},
	{
		name: "Spin Zone",
		value: 1890,
		color: "#a855f7"
	},
	{
		name: "VR Adventure",
		value: 1560,
		color: "#d8b4fe"
	}
];
var tokenUsageData = [
	{
		name: "11 Aug",
		sold: 400,
		redeemed: 240
	},
	{
		name: "12 Aug",
		sold: 300,
		redeemed: 139
	},
	{
		name: "13 Aug",
		sold: 200,
		redeemed: 980
	},
	{
		name: "14 Aug",
		sold: 278,
		redeemed: 390
	},
	{
		name: "15 Aug",
		sold: 189,
		redeemed: 480
	},
	{
		name: "16 Aug",
		sold: 239,
		redeemed: 380
	},
	{
		name: "17 Aug",
		sold: 349,
		redeemed: 430
	}
];
var peakTimeData = [
	{
		time: "1PM",
		value: 20
	},
	{
		time: "2PM",
		value: 30
	},
	{
		time: "3PM",
		value: 45
	},
	{
		time: "4PM",
		value: 60
	},
	{
		time: "5PM",
		value: 100
	},
	{
		time: "6PM",
		value: 120
	},
	{
		time: "7PM",
		value: 110
	},
	{
		time: "8PM",
		value: 95
	}
];
function TokensPage() {
	const [data, setData] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [activeTab, setActiveTab] = (0, import_react.useState)("All Tokens");
	const [isModalOpen, setIsModalOpen] = (0, import_react.useState)(false);
	const [isGenerating, setIsGenerating] = (0, import_react.useState)(false);
	const [formQty, setFormQty] = (0, import_react.useState)(5);
	const [formName, setFormName] = (0, import_react.useState)("");
	const [formPhone, setFormPhone] = (0, import_react.useState)("");
	const [formPaymentMethod, setFormPaymentMethod] = (0, import_react.useState)("Cash");
	const [tokenProducts, setTokenProducts] = (0, import_react.useState)([]);
	const [selectedTokenId, setSelectedTokenId] = (0, import_react.useState)("");
	const [printData, setPrintData] = (0, import_react.useState)(null);
	const filteredData = (0, import_react.useMemo)(() => {
		return data.filter((t) => {
			const matchesSearch = t.id.toLowerCase().includes(searchQuery.toLowerCase()) || t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || t.customerPhone.includes(searchQuery);
			const matchesTab = activeTab === "All Tokens" ? true : activeTab === "Today" ? t.date.includes("17 Aug") : activeTab === "Active" ? t.status === "Active" : true;
			return matchesSearch && matchesTab;
		});
	}, [
		data,
		searchQuery,
		activeTab
	]);
	const computedStats = (0, import_react.useMemo)(() => {
		const totalSold = data.reduce((sum, t) => sum + (t.quantity || 0), 0);
		const totalRedeemed = data.reduce((sum, t) => sum + (t.redeemed || 0), 0);
		const activeTokens = totalSold - totalRedeemed;
		const totalRevenue = data.reduce((sum, t) => sum + (t.rawAmount || 0), 0);
		return [
			{
				label: "Total Tokens Sold",
				value: totalSold.toLocaleString(),
				delta: "All time",
				icon: Ticket,
				tone: "violet"
			},
			{
				label: "Total Redeemed",
				value: totalRedeemed.toLocaleString(),
				delta: "All time",
				icon: CircleCheckBig,
				tone: "green"
			},
			{
				label: "Active Tokens",
				value: activeTokens.toLocaleString(),
				delta: "Available for use",
				icon: Clock,
				tone: "blue"
			},
			{
				label: "Total Revenue",
				value: `Rs. ${totalRevenue.toLocaleString()}`,
				delta: "All time",
				icon: Ticket,
				tone: "orange"
			}
		];
	}, [data]);
	(0, import_react.useEffect)(() => {
		fetchTokens();
		fetchTokenProducts();
	}, []);
	const fetchTokenProducts = async () => {
		try {
			const token = localStorage.getItem("sindbad-token");
			const res = await fetch(`http://localhost:5000/api/products`, { headers: { Authorization: `Bearer ${token}` } });
			if (res.ok) {
				const tokensOnly = (await res.json()).filter((p) => p.category === "Token");
				setTokenProducts(tokensOnly);
				if (tokensOnly.length > 0) setSelectedTokenId(tokensOnly[0]._id);
			}
		} catch (err) {
			console.error(err);
		}
	};
	const fetchTokens = async () => {
		try {
			setLoading(true);
			const token = localStorage.getItem("sindbad-token");
			const res = await fetch(`http://localhost:5000/api/tokens`, { headers: { Authorization: `Bearer ${token}` } });
			if (res.ok) {
				const formatted = (await res.json()).map((t) => ({
					_id: t._id,
					id: t.tokenId,
					customerName: t.customerName,
					customerPhone: t.customerPhone,
					ride: t.tokenProductName,
					quantity: t.quantity,
					redeemed: t.redeemed,
					date: new Date(t.timestamp || t.createdAt).toLocaleDateString("en-GB", {
						day: "2-digit",
						month: "short",
						year: "numeric"
					}),
					time: new Date(t.timestamp || t.createdAt).toLocaleTimeString([], {
						hour: "2-digit",
						minute: "2-digit"
					}),
					amount: `Rs. ${t.amount.toLocaleString()}`,
					rawAmount: t.amount,
					payment: t.paymentMethod,
					status: t.status
				}));
				setData(formatted);
			}
		} catch (err) {
			console.error(err);
		} finally {
			setLoading(false);
		}
	};
	const handleGenerate = async () => {
		setIsGenerating(true);
		try {
			const token = localStorage.getItem("sindbad-token");
			const res = await fetch(`http://localhost:5000/api/tokens`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					tokenProductId: selectedTokenId,
					customerName: formName,
					customerPhone: formPhone,
					quantity: formQty,
					paymentMethod: formPaymentMethod
				})
			});
			if (res.ok) {
				const tokenObj = await res.json();
				const product = tokenProducts.find((p) => p._id === selectedTokenId);
				const dateObj = new Date(tokenObj.timestamp || /* @__PURE__ */ new Date());
				setPrintData({
					id: tokenObj.tokenId,
					date: dateObj.toLocaleDateString("en-GB"),
					time: dateObj.toLocaleTimeString([], {
						hour: "2-digit",
						minute: "2-digit"
					}),
					items: [{
						name: product?.name || "Token Pack",
						qty: formQty,
						price: product?.price || 0
					}],
					subTotal: tokenObj.amount,
					discount: 0,
					grandTotal: tokenObj.amount,
					paymentMethod: formPaymentMethod
				});
				setTimeout(() => {
					window.print();
				}, 300);
				await fetchTokens();
				setIsModalOpen(false);
				setFormName("");
				setFormPhone("");
				setFormQty(5);
				setFormPaymentMethod("Cash");
				setTimeout(() => {
					setPrintData(null);
				}, 2e3);
			}
		} catch (err) {
			console.error(err);
		} finally {
			setIsGenerating(false);
		}
	};
	const handleDelete = async (id) => {
		if (!confirm("Are you sure you want to delete this token record?")) return;
		try {
			const token = localStorage.getItem("sindbad-token");
			if ((await fetch(`http://localhost:5000/api/tokens/${id}`, {
				method: "DELETE",
				headers: { Authorization: `Bearer ${token}` }
			})).ok) await fetchTokens();
		} catch (err) {
			console.error(err);
		}
	};
	const handleRedeem = async (id, currentRedeemed, totalTokens) => {
		const amount = prompt("How many tokens to redeem?", "1");
		if (amount === null) return;
		const redeemAmount = parseInt(amount);
		if (isNaN(redeemAmount) || redeemAmount <= 0) return;
		if (currentRedeemed + redeemAmount > totalTokens) {
			alert("Cannot redeem more tokens than available.");
			return;
		}
		try {
			const token = localStorage.getItem("sindbad-token");
			if ((await fetch(`http://localhost:5000/api/tokens/${id}`, {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					redeemed: currentRedeemed + redeemAmount,
					status: currentRedeemed + redeemAmount === totalTokens ? "Completed" : "Active"
				})
			})).ok) await fetchTokens();
		} catch (err) {
			console.error(err);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DashboardLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThermalReceipt, { data: printData }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-8 px-4 py-6 md:px-8 print:hidden",
			children: [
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
									children: "Tokens"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "underline-squiggle mt-2 text-lg font-semibold text-card-foreground",
									children: "Token Management"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 max-w-[20rem] text-sm leading-relaxed text-muted-foreground",
									children: "Create, manage and track all ride tokens in real-time."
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
							children: computedStats.map(({ label, value, delta, icon: Icon, tone }) => {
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
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: `size-5 ${t.delta}` })]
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
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "size-5 text-warning" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-xl font-bold tracking-tight text-card-foreground",
											children: "All Tokens"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-3 w-full sm:w-auto",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex-1 sm:flex-none",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "search",
												value: searchQuery,
												onChange: (e) => setSearchQuery(e.target.value),
												placeholder: "Search token ID or customer...",
												"aria-label": "Search tokens",
												className: "h-10 w-full sm:w-[260px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setIsModalOpen(true),
											className: "flex h-10 shrink-0 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " New Token"]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-wrap items-center gap-2.5",
									children: [[
										"All Tokens",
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
												"Token ID",
												"Customer",
												"Ride / Attraction",
												"Tokens",
												"Redeemed",
												"Date & Time",
												"Status",
												"Action"
											].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "whitespace-nowrap px-3 py-3 text-[13px] font-semibold text-muted-foreground",
												children: h
											}, h))
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredData.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											colSpan: 8,
											className: "text-center py-8 text-muted-foreground",
											children: "No tokens found matching your criteria."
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
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: sidebar_bumper_default,
															alt: "",
															className: "size-8 rounded-lg object-cover"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-semibold text-card-foreground",
															children: t.ride
														})]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-3 py-4 text-sm font-semibold text-card-foreground",
													children: t.quantity
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-3 py-4 text-sm font-semibold text-card-foreground",
													children: t.redeemed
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
														className: t.status === "Completed" ? "inline-flex items-center rounded-lg border border-success/30 bg-success-soft/70 px-2.5 py-1 text-xs font-semibold text-success" : "inline-flex items-center rounded-lg border border-warning/30 bg-warning-soft/30 px-2.5 py-1 text-xs font-semibold text-warning",
														children: t.status
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-3 py-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															onClick: () => handleRedeem(t._id, t.redeemed, t.quantity),
															disabled: t.status === "Completed",
															"aria-label": `Redeem ${t.id}`,
															className: "flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-success-soft hover:text-success disabled:opacity-50 disabled:hover:bg-muted disabled:hover:text-muted-foreground",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-4" })
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															onClick: () => handleDelete(t._id),
															"aria-label": `Delete ${t.id}`,
															className: "flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-500",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash, { className: "size-4" })
														})]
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
										children: "Top Rides (This Week)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 flex-1 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-3 flex-1",
											children: topRidesData.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between items-center pr-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-sm text-muted-foreground",
													children: [
														i + 1,
														". ",
														r.name
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-semibold text-card-foreground",
													children: r.value.toLocaleString()
												})]
											}, r.name))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-[100px] h-[100px]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
												width: "100%",
												height: "100%",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
													data: topRidesData,
													innerRadius: 25,
													outerRadius: 45,
													paddingAngle: 5,
													dataKey: "value",
													children: topRidesData.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: entry.color }, `cell-${index}`))
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {})] })
											})
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-bold text-card-foreground",
											children: "Token Usage Overview"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-3 text-xs font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-primary",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-primary" }), " Sold"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-success",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-success" }), " Redeemed"]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4 h-[120px] w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
											width: "100%",
											height: "100%",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
												data: tokenUsageData,
												margin: {
													top: 5,
													right: 0,
													left: 0,
													bottom: 0
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
														dataKey: "name",
														axisLine: false,
														tickLine: false,
														tick: {
															fontSize: 10,
															fill: "var(--color-muted-foreground)"
														}
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
														type: "monotone",
														dataKey: "sold",
														stroke: "var(--color-primary)",
														strokeWidth: 2,
														dot: {
															r: 3,
															fill: "var(--color-primary)"
														}
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
														type: "monotone",
														dataKey: "redeemed",
														stroke: "var(--color-success)",
														strokeWidth: 2,
														dot: {
															r: 3,
															fill: "var(--color-success)"
														}
													})
												]
											})
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "flex gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl border border-border bg-card p-4 shadow-card flex-1 flex flex-col",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-2 items-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-sm font-bold text-card-foreground",
													children: "Peak Token Sale Time"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xl font-extrabold text-primary",
													children: "5 PM - 8 PM"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground",
													children: "Peak hours"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-auto h-[60px] w-full",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
													width: "100%",
													height: "100%",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
														data: peakTimeData,
														margin: {
															top: 0,
															right: 0,
															left: 0,
															bottom: 0
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "value",
															fill: "var(--color-primary)",
															radius: [
																2,
																2,
																0,
																0
															]
														})]
													})
												})
											})
										]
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
															children: "TOK-006"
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
													className: "flex items-center gap-1.5 text-success",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-success" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-semibold",
															children: "TOK-007"
														}),
														" red"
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
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "size-5 text-warning" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-bold tracking-tight text-card-foreground",
									children: "Create New Token"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Quick generate token"
								})] })]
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
										placeholder: "Customer Name (Optional)",
										className: "h-11 w-full rounded-xl border border-border bg-card px-3 pr-9 text-sm text-card-foreground focus:border-primary/40 focus:outline-none"
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-semibold text-card-foreground",
									children: "Token Type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: selectedTokenId,
										onChange: (e) => setSelectedTokenId(e.target.value),
										className: "h-11 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-sm font-medium text-card-foreground focus:border-primary/40 focus:outline-none",
										disabled: tokenProducts.length === 0,
										children: tokenProducts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "No token types found (Add in Settings)" }) : tokenProducts.map((tp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: tp._id,
											children: [
												tp.name,
												" (Rs. ",
												tp.price,
												")"
											]
										}, tp._id))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" })]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-semibold text-card-foreground",
									children: "Number of Tokens"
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
									className: "text-sm font-semibold text-card-foreground",
									children: "Payment Method"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 grid grid-cols-4 gap-2",
									children: [
										"Cash",
										"JazzCash",
										"Easypaisa",
										"Bank"
									].map((method) => {
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setFormPaymentMethod(method),
											className: `rounded-lg py-2 text-xs font-semibold transition-all ${formPaymentMethod === method ? "border border-success/40 bg-success-soft/60 text-success ring-1 ring-success/30" : "border border-border bg-card text-muted-foreground hover:bg-muted"}`,
											children: method
										}, method);
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between pt-3 border-t border-border",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-semibold text-card-foreground",
										children: "Total Amount"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xl font-extrabold text-primary",
										children: ["Rs. ", formQty * (tokenProducts.find((p) => p._id === selectedTokenId)?.price || 0)]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleGenerate,
									disabled: isGenerating,
									className: `flex h-12 w-full items-center justify-center gap-2 rounded-xl text-base font-semibold shadow-card transition-all ${isGenerating ? "bg-success text-white" : "bg-gradient-brand text-primary-foreground hover:opacity-90"}`,
									children: isGenerating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5" }), " Generated!"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "size-5" }), " Generate Token"] })
								})
							]
						})]
					})
				})
			]
		}),
		"`n    "
	] });
}
//#endregion
export { TokensPage as component };

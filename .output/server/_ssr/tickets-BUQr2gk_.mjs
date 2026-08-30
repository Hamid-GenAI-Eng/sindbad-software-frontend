import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { A as Funnel, B as ChevronDown, R as ChevronRight, S as Minus, V as Check, a as TrendingUp, b as Plus, f as SquarePen, h as Search, i as UserRound, l as Ticket, p as Sparkle, r as Users, s as Trash, t as X, u as TicketCheck, z as ChevronLeft } from "../_libs/lucide-react.mjs";
import { t as DashboardLayout } from "./DashboardLayout-Mv5CwIa6.mjs";
import { t as hero_park_default } from "./hero-park-Chy-GJ9K.mjs";
import { t as ThermalReceipt } from "./ThermalReceipt-mggOtGW0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tickets-BUQr2gk_.js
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
var paymentTone = {
	Cash: "border-success/30 bg-success-soft/70 text-success",
	JazzCash: "border-primary/25 bg-violet-soft text-primary",
	Easypaisa: "border-success/30 bg-success-soft/70 text-success",
	"Bank Transfer": "border-info/30 bg-info-soft/70 text-info"
};
function TicketsPage() {
	const [data, setData] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [activeTab, setActiveTab] = (0, import_react.useState)("All Tickets");
	const [isModalOpen, setIsModalOpen] = (0, import_react.useState)(false);
	const [isGenerating, setIsGenerating] = (0, import_react.useState)(false);
	const [formQty, setFormQty] = (0, import_react.useState)(2);
	const [formName, setFormName] = (0, import_react.useState)("");
	const [formPhone, setFormPhone] = (0, import_react.useState)("");
	const [formPaymentMethod, setFormPaymentMethod] = (0, import_react.useState)("Cash");
	const [ticketProducts, setTicketProducts] = (0, import_react.useState)([]);
	const [selectedTicketId, setSelectedTicketId] = (0, import_react.useState)("");
	const [printData, setPrintData] = (0, import_react.useState)(null);
	const filteredData = (0, import_react.useMemo)(() => {
		return data.filter((t) => {
			const matchesSearch = t.id?.toLowerCase().includes(searchQuery.toLowerCase()) || t.name?.toLowerCase().includes(searchQuery.toLowerCase()) || t.phone?.includes(searchQuery);
			const matchesTab = activeTab === "All Tickets" ? true : activeTab === "Today" ? t.date.includes("17 Aug") : activeTab === "Pending" ? t.status === "Pending" : true;
			return matchesSearch && matchesTab;
		});
	}, [
		data,
		searchQuery,
		activeTab
	]);
	const computedStats = (0, import_react.useMemo)(() => {
		const totalTickets = data.length;
		const totalVisitors = data.reduce((sum, t) => sum + (t.count || 0), 0);
		const totalRevenue = data.reduce((sum, t) => sum + (t.rawAmount || 0), 0);
		const avgPrice = totalVisitors > 0 ? Math.round(totalRevenue / totalVisitors) : 0;
		return [
			{
				label: "Total Tickets",
				value: totalTickets.toString(),
				delta: "All time",
				icon: Ticket,
				tone: "violet"
			},
			{
				label: "Total Visitors",
				value: totalVisitors.toLocaleString(),
				delta: "All time",
				icon: Users,
				tone: "green"
			},
			{
				label: "Revenue (Tickets)",
				value: `Rs. ${totalRevenue.toLocaleString()}`,
				delta: "All time",
				icon: Sparkle,
				tone: "blue"
			},
			{
				label: "Avg. Ticket Price",
				value: `Rs. ${avgPrice}`,
				delta: "Based on data",
				icon: TicketCheck,
				tone: "orange"
			}
		];
	}, [data]);
	(0, import_react.useEffect)(() => {
		fetchTickets();
		fetchTicketProducts();
	}, []);
	const fetchTicketProducts = async () => {
		try {
			const token = localStorage.getItem("sindbad-token");
			const res = await fetch(`http://localhost:5000/api/products`, { headers: { Authorization: `Bearer ${token}` } });
			if (res.ok) {
				const ticketsOnly = (await res.json()).filter((p) => p.category === "Ticket");
				setTicketProducts(ticketsOnly);
				if (ticketsOnly.length > 0) setSelectedTicketId(ticketsOnly[0]._id);
			}
		} catch (err) {
			console.error(err);
		}
	};
	const fetchTickets = async () => {
		try {
			setLoading(true);
			const token = localStorage.getItem("sindbad-token");
			const res = await fetch(`http://localhost:5000/api/tickets`, { headers: { Authorization: `Bearer ${token}` } });
			if (res.ok) {
				const formatted = (await res.json()).map((t) => ({
					_id: t._id,
					id: t.ticketId,
					name: t.customerName,
					phone: t.customerPhone,
					count: t.headcount,
					date: new Date(t.timestamp).toLocaleDateString("en-GB", {
						day: "2-digit",
						month: "short",
						year: "numeric"
					}),
					time: new Date(t.timestamp).toLocaleTimeString([], {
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
			const res = await fetch(`http://localhost:5000/api/tickets`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					ticketProductId: selectedTicketId,
					customerName: formName,
					customerPhone: formPhone,
					headcount: formQty,
					paymentMethod: formPaymentMethod,
					status: "Completed"
				})
			});
			if (res.ok) {
				const ticketObj = await res.json();
				const product = ticketProducts.find((p) => p._id === selectedTicketId);
				const dateObj = new Date(ticketObj.timestamp || /* @__PURE__ */ new Date());
				setPrintData({
					id: ticketObj.ticketId,
					date: dateObj.toLocaleDateString("en-GB"),
					time: dateObj.toLocaleTimeString([], {
						hour: "2-digit",
						minute: "2-digit"
					}),
					items: [{
						name: product?.name || "Entry Ticket",
						qty: formQty,
						price: product?.price || 0
					}],
					subTotal: ticketObj.amount,
					discount: 0,
					grandTotal: ticketObj.amount,
					paymentMethod: formPaymentMethod
				});
				setTimeout(() => {
					window.print();
				}, 300);
				await fetchTickets();
				setIsModalOpen(false);
				setFormName("");
				setFormPhone("");
				setFormQty(2);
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
		if (!confirm("Are you sure you want to delete this ticket?")) return;
		try {
			const token = localStorage.getItem("sindbad-token");
			if ((await fetch(`http://localhost:5000/api/tickets/${id}`, {
				method: "DELETE",
				headers: { Authorization: `Bearer ${token}` }
			})).ok) await fetchTickets();
		} catch (err) {
			console.error(err);
		}
	};
	const handleEdit = async (id, currentName) => {
		const newName = prompt("Edit Customer Name:", currentName);
		if (newName === null) return;
		try {
			const token = localStorage.getItem("sindbad-token");
			if ((await fetch(`http://localhost:5000/api/tickets/${id}`, {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({ customerName: newName })
			})).ok) await fetchTickets();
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
							alt: "Spin Zone ride at Sindbad Daska indoor park",
							width: 1920,
							height: 640,
							className: "h-[240px] w-full object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-card via-card/85 to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-0 flex flex-col justify-center pl-16 pr-8 lg:px-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-[42px] font-extrabold leading-none tracking-tight text-card-foreground",
									children: "Tickets"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "underline-squiggle mt-2 text-lg font-semibold text-card-foreground",
									children: "Entry Gate Pass Management"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 max-w-[16rem] text-sm leading-relaxed text-muted-foreground",
									children: "Create, manage and track all entry tickets in real-time."
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5 pt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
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
										}), delta === "No change" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: `size-4 ${t.delta}` }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: `size-5 ${t.delta}` })]
									})]
								}, label);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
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
											children: "All Tickets"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-3 w-full sm:w-auto",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex-1 sm:flex-none",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "search",
												value: searchQuery,
												onChange: (e) => setSearchQuery(e.target.value),
												placeholder: "Search ticket ID or name...",
												"aria-label": "Search tickets",
												className: "h-10 w-full sm:w-[248px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setIsModalOpen(true),
											className: "flex h-10 shrink-0 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " New Ticket"]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-wrap items-center gap-2.5",
									children: [[
										"All Tickets",
										"Today",
										"Pending",
										"This Month"
									].map((tab, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setActiveTab(tab),
										className: activeTab === tab ? "rounded-xl bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm" : "rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted",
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
										className: "w-full min-w-[740px] border-collapse text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
											className: "bg-muted/60",
											children: [
												"Ticket ID",
												"Customer",
												"Tickets",
												"Date & Time",
												"Amount",
												"Payment",
												"Status",
												"Action"
											].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "whitespace-nowrap px-3 py-3 text-[13px] font-semibold text-muted-foreground",
												children: h
											}, h))
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredData.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											colSpan: 8,
											className: "text-center py-8 text-muted-foreground",
											children: "No tickets found matching your criteria."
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
														children: t.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block text-xs text-muted-foreground",
														children: t.phone
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-3 py-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1.5 text-sm font-semibold text-card-foreground",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4 text-muted-foreground" }), t.count]
													})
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
													className: "whitespace-nowrap px-3 py-4 text-sm font-semibold text-card-foreground",
													children: t.amount
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-3 py-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold ${paymentTone[t.payment]}`,
														children: t.payment
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-3 py-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: t.status === "Completed" ? "inline-flex items-center rounded-lg border border-success/30 bg-success-soft/70 px-2.5 py-1 text-xs font-semibold text-success" : "inline-flex items-center rounded-lg border border-warning/30 bg-warning-soft/80 px-2.5 py-1 text-xs font-semibold text-warning",
														children: t.status
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-3 py-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															onClick: () => handleEdit(t._id, t.name),
															"aria-label": `Edit ${t.id}`,
															className: "flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-info-soft hover:text-info",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "size-4" })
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
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground",
										children: [
											"Showing ",
											filteredData.length,
											" entries"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
										className: "flex items-center gap-2",
										"aria-label": "Pagination",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												"aria-label": "Previous page",
												className: "flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: "size-9 rounded-lg bg-gradient-brand text-sm font-semibold text-primary-foreground",
												children: "1"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												"aria-label": "Next page",
												className: "flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
											})
										]
									})]
								})
							]
						})]
					})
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
									children: "Quick Ticket"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Create New Entry Ticket"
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
									children: "Number of Tickets"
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-semibold text-card-foreground",
									children: "Ticket Type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: selectedTicketId,
										onChange: (e) => setSelectedTicketId(e.target.value),
										className: "h-11 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-sm font-medium text-card-foreground focus:border-primary/40 focus:outline-none",
										disabled: ticketProducts.length === 0,
										children: ticketProducts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "No ticket types found (Add in Settings)" }) : ticketProducts.map((tp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-sm font-semibold text-card-foreground",
										children: "Customer Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: formName,
										onChange: (e) => setFormName(e.target.value),
										placeholder: "Optional",
										className: "mt-2 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm text-card-foreground focus:border-primary/40 focus:outline-none"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-sm font-semibold text-card-foreground",
										children: "Phone"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: formPhone,
										onChange: (e) => setFormPhone(e.target.value),
										placeholder: "03xx xxxxxx",
										className: "mt-2 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm text-card-foreground focus:border-primary/40 focus:outline-none"
									})] })]
								}),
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
										children: ["Rs. ", formQty * (ticketProducts.find((p) => p._id === selectedTicketId)?.price || 0)]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleGenerate,
									disabled: isGenerating,
									className: `flex h-12 w-full items-center justify-center gap-2 rounded-xl text-base font-semibold shadow-card transition-all ${isGenerating ? "bg-success text-white" : "bg-gradient-brand text-primary-foreground hover:opacity-90"}`,
									children: isGenerating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5" }), " Generated!"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "size-5" }), " Generate Ticket"] })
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
export { TicketsPage as component };

import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { P as Coins, V as Check, b as Plus, c as Trash2, g as Save, l as Ticket, m as Settings, n as Wallet } from "../_libs/lucide-react.mjs";
import { t as DashboardLayout } from "./DashboardLayout-Mv5CwIa6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-C8jbIIiq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var defaultProducts = {
	tickets: [{
		id: "tkt-1",
		name: "Standard Pass",
		price: 25
	}, {
		id: "tkt-2",
		name: "Premium Pass",
		price: 50
	}],
	tokens: [
		{
			id: "tok-1",
			name: "Single Token",
			price: 50
		},
		{
			id: "tok-2",
			name: "5 Tokens Pack",
			price: 200
		},
		{
			id: "tok-3",
			name: "10 Tokens Pack",
			price: 400
		}
	],
	bands: [{
		id: "bnd-1",
		name: "Standard Band",
		price: 200
	}, {
		id: "bnd-2",
		name: "Premium Band",
		price: 500
	}]
};
function SettingsPage() {
	const [products, setProducts] = (0, import_react.useState)(defaultProducts);
	const [isSaved, setIsSaved] = (0, import_react.useState)(false);
	const [activeTab, setActiveTab] = (0, import_react.useState)("tickets");
	(0, import_react.useEffect)(() => {
		fetchProducts();
	}, []);
	const fetchProducts = async () => {
		try {
			const token = localStorage.getItem("sindbad-token");
			const res = await fetch(`http://localhost:5000/api/products`, { headers: { Authorization: `Bearer ${token}` } });
			if (res.ok) {
				const json = await res.json();
				if (json.length === 0) return;
				const grouped = {
					tickets: [],
					tokens: [],
					bands: []
				};
				json.forEach((p) => {
					const mapped = {
						id: p._id,
						name: p.name,
						price: p.price
					};
					if (p.category === "Ticket") grouped.tickets.push(mapped);
					else if (p.category === "Token") grouped.tokens.push(mapped);
					else if (p.category === "Band") grouped.bands.push(mapped);
				});
				setProducts(grouped);
			}
		} catch (err) {
			console.error("Failed to load products from API", err);
		}
	};
	const handleSave = async () => {
		try {
			const token = localStorage.getItem("sindbad-token");
			if ((await fetch(`http://localhost:5000/api/products/bulk`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify(products)
			})).ok) {
				setIsSaved(true);
				setTimeout(() => setIsSaved(false), 2e3);
				await fetchProducts();
			}
		} catch (err) {
			console.error("Failed to save products", err);
		}
	};
	const updateProduct = (category, id, field, value) => {
		setProducts((prev) => ({
			...prev,
			[category]: prev[category].map((p) => p.id === id ? {
				...p,
				[field]: field === "price" ? parseInt(value) || 0 : value
			} : p)
		}));
	};
	const removeProduct = (category, id) => {
		setProducts((prev) => ({
			...prev,
			[category]: prev[category].filter((p) => p.id !== id)
		}));
	};
	const addProduct = (category) => {
		const newId = `${category.substring(0, 3)}-${Date.now().toString().slice(-4)}`;
		setProducts((prev) => ({
			...prev,
			[category]: [...prev[category], {
				id: newId,
				name: `New ${category.slice(0, -1)}`,
				price: 0
			}]
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100vh-4rem)] flex-col p-4 md:p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mb-8 flex items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-14 items-center justify-center rounded-2xl bg-muted border border-border shadow-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-7 text-muted-foreground" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-extrabold tracking-tight text-card-foreground",
				children: "Settings & Products"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Configure product types, prices, and system preferences."
			})] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-8 lg:grid-cols-[240px_1fr] max-w-6xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "space-y-2",
				children: [
					{
						id: "tickets",
						label: "Ticket Types",
						icon: Ticket,
						color: "text-primary bg-violet-soft border-primary/20"
					},
					{
						id: "tokens",
						label: "Token Types",
						icon: Coins,
						color: "text-warning bg-warning-soft border-warning/20"
					},
					{
						id: "bands",
						label: "Band Types",
						icon: Wallet,
						color: "text-info bg-info-soft border-info/20"
					}
				].map((tab) => {
					const isActive = activeTab === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab(tab.id),
						className: `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${isActive ? "bg-card border border-border shadow-card text-card-foreground" : "text-muted-foreground hover:bg-muted border border-transparent"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `flex size-8 items-center justify-center rounded-lg border ${isActive ? tab.color : "bg-muted border-transparent text-muted-foreground"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: "size-4" })
						}), tab.label]
					}, tab.id);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card flex flex-col min-h-[500px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-xl font-bold text-card-foreground flex items-center gap-2 capitalize",
							children: ["Manage ", activeTab]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => addProduct(activeTab),
							className: "flex items-center gap-2 rounded-xl bg-muted px-4 py-2 text-sm font-semibold text-card-foreground hover:bg-primary hover:text-primary-foreground transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add Type"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 flex-1",
						children: [products[activeTab].map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl border border-border bg-background/50 relative group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1 block",
									children: "Name / Title"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: product.name,
									onChange: (e) => updateProduct(activeTab, product.id, "name", e.target.value),
									className: "h-11 w-full rounded-xl border border-border bg-card px-4 text-sm font-bold text-card-foreground focus:border-primary/50 focus:outline-none"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full sm:w-[260px] flex items-end gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1 block",
										children: "Price"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold text-sm",
											children: "Rs."
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: product.price,
											onChange: (e) => updateProduct(activeTab, product.id, "price", e.target.value),
											className: "h-11 w-full rounded-xl border border-border bg-card pl-9 pr-4 text-sm font-bold text-card-foreground focus:border-primary/50 focus:outline-none"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "shrink-0 sm:pb-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => removeProduct(activeTab, product.id),
										className: "flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors",
										title: "Remove",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
									})
								})]
							})]
						}, product.id)), products[activeTab].length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center justify-center h-40 text-muted-foreground border-2 border-dashed border-border rounded-2xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: "No types configured."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => addProduct(activeTab),
								className: "mt-2 text-primary font-bold text-sm hover:underline",
								children: "Add one now"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 pt-6 border-t border-border flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleSave,
							disabled: isSaved,
							className: `flex h-12 w-[220px] items-center justify-center gap-2 rounded-xl text-sm font-bold shadow-card transition-all ${isSaved ? "bg-success text-white" : "bg-gradient-brand text-primary-foreground hover:opacity-90"}`,
							children: isSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }), " Saved Successfully"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-4" }), " Save Configurations"] })
						})
					})
				]
			})]
		})]
	}) });
}
//#endregion
export { SettingsPage as component };

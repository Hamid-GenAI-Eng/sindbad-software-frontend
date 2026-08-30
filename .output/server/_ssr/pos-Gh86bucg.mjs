import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as Landmark, P as Coins, S as Minus, V as Check, b as Plus, c as Trash2, d as Store, l as Ticket, n as Wallet, x as Percent } from "../_libs/lucide-react.mjs";
import { t as DashboardLayout } from "./DashboardLayout-Mv5CwIa6.mjs";
import { t as ThermalReceipt } from "./ThermalReceipt-mggOtGW0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pos-Gh86bucg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var pos_beep_default = "/assets/pos-beep-CaV-tMIk.wav";
var DEFAULT_PRODUCTS = [
	{
		id: "tkt-1",
		name: "Standard Pass",
		price: 25,
		category: "Ticket"
	},
	{
		id: "tkt-2",
		name: "Premium Pass",
		price: 50,
		category: "Ticket"
	},
	{
		id: "tok-1",
		name: "Single Token",
		price: 50,
		category: "Token"
	},
	{
		id: "tok-2",
		name: "5 Tokens Pack",
		price: 200,
		category: "Token"
	},
	{
		id: "tok-3",
		name: "10 Tokens Pack",
		price: 400,
		category: "Token"
	},
	{
		id: "bnd-1",
		name: "Standard Band",
		price: 200,
		category: "Band"
	},
	{
		id: "bnd-2",
		name: "Premium Band",
		price: 500,
		category: "Band"
	}
];
function PosPage() {
	const [products, setProducts] = (0, import_react.useState)(DEFAULT_PRODUCTS);
	const [cart, setCart] = (0, import_react.useState)([]);
	const [paymentMethod, setPaymentMethod] = (0, import_react.useState)("Cash");
	const [discount, setDiscount] = (0, import_react.useState)(0);
	const [isGenerated, setIsGenerated] = (0, import_react.useState)(false);
	const [printData, setPrintData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		fetchProducts();
	}, []);
	const fetchProducts = async () => {
		try {
			const token = localStorage.getItem("sindbad-token");
			const res = await fetch(`http://localhost:5000/api/products`, { headers: { Authorization: `Bearer ${token}` } });
			if (res.ok) {
				const mapped = (await res.json()).map((p) => ({
					id: p._id,
					name: p.name,
					price: p.price,
					category: p.category
				}));
				if (mapped.length > 0) setProducts(mapped);
			}
		} catch (err) {
			console.error("Failed to load products from API", err);
		}
	};
	const playPosBeep = () => {
		try {
			new Audio(pos_beep_default).play().catch((e) => console.log("Audio play failed:", e));
		} catch (e) {
			console.log("Audio API not supported");
		}
	};
	const addToCart = (product) => {
		setCart((prev) => {
			if (prev.find((item) => item.id === product.id)) return prev.map((item) => item.id === product.id ? {
				...item,
				qty: item.qty + 1
			} : item);
			return [...prev, {
				...product,
				qty: 1
			}];
		});
	};
	const updateQty = (id, delta) => {
		setCart((prev) => prev.map((item) => {
			if (item.id === id) {
				const newQty = Math.max(1, item.qty + delta);
				return {
					...item,
					qty: newQty
				};
			}
			return item;
		}));
	};
	const removeFromCart = (id) => {
		setCart((prev) => prev.filter((item) => item.id !== id));
	};
	const handleCheckout = async () => {
		if (cart.length === 0) return;
		playPosBeep();
		const items = cart.map((item) => ({
			productId: item.id,
			qty: item.qty
		}));
		try {
			const token = localStorage.getItem("sindbad-token");
			const res = await fetch(`http://localhost:5000/api/invoices`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					items,
					discount,
					paymentMethod
				})
			});
			if (res.ok) {
				const invoiceObj = await res.json();
				setIsGenerated(true);
				const dateObj = new Date(invoiceObj.timestamp || /* @__PURE__ */ new Date());
				setPrintData({
					id: invoiceObj.invoiceId,
					date: dateObj.toLocaleDateString("en-GB"),
					time: dateObj.toLocaleTimeString([], {
						hour: "2-digit",
						minute: "2-digit"
					}),
					items: invoiceObj.items.map((i) => ({
						name: i.name,
						qty: i.qty,
						price: i.price
					})),
					subTotal: invoiceObj.subTotal,
					discount: invoiceObj.discount,
					grandTotal: invoiceObj.grandTotal,
					paymentMethod: invoiceObj.paymentMethod
				});
				setTimeout(() => {
					window.print();
				}, 300);
				setTimeout(() => {
					setIsGenerated(false);
					setCart([]);
					setDiscount(0);
					setPrintData(null);
				}, 2500);
			} else {
				const errorData = await res.json();
				console.error("Checkout failed:", errorData.message);
				alert(`Checkout failed: ${errorData.message}`);
			}
		} catch (e) {
			console.error("Network error during checkout", e);
			alert("Network error. Please try again.");
		}
	};
	const subTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
	const grandTotal = Math.max(0, subTotal - discount);
	const getCategoryConfig = (category) => {
		switch (category) {
			case "Ticket": return {
				icon: Ticket,
				color: "text-primary",
				bg: "bg-primary-soft/50",
				border: "border-primary/20"
			};
			case "Token": return {
				icon: Coins,
				color: "text-warning",
				bg: "bg-warning-soft/50",
				border: "border-warning/20"
			};
			case "Band": return {
				icon: Wallet,
				color: "text-purple-500",
				bg: "bg-purple-500/10",
				border: "border-purple-500/20"
			};
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DashboardLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThermalReceipt, { data: printData }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6 p-4 md:px-6 h-full print:hidden min-h-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex size-12 items-center justify-center rounded-xl bg-gradient-brand shadow-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-6 text-white" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-extrabold tracking-tight text-card-foreground",
					children: "Point of Sale"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Build an invoice by adding items to the cart."
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center bg-card rounded-xl p-1 border border-border shadow-sm w-full sm:w-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/pos",
					className: "flex-1 sm:flex-none text-center px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm shadow-card",
					children: "New Invoice"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/manage-invoices",
					className: "flex-1 sm:flex-none text-center px-4 py-2 rounded-lg text-muted-foreground hover:text-card-foreground font-semibold text-sm transition-colors",
					children: "Manage Invoices"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col lg:flex-row gap-6 flex-1 min-h-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 flex flex-col min-h-0 bg-card rounded-2xl border border-border shadow-card overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5 border-b border-border bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold text-card-foreground",
						children: "Quick Add Items"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto p-5 space-y-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "size-4" }), " Tickets"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3",
							children: products.filter((p) => p.category === "Ticket").map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => addToCart(product),
								className: "flex flex-col items-start p-4 rounded-xl border border-primary/20 bg-primary-soft/30 hover:bg-primary-soft transition-colors text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-card-foreground text-sm",
									children: product.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-primary font-extrabold mt-1",
									children: ["Rs. ", product.price]
								})]
							}, product.id))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "size-4" }), " Tokens"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 xl:grid-cols-3 gap-3",
							children: products.filter((p) => p.category === "Token").map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => addToCart(product),
								className: "flex flex-col items-start p-4 rounded-xl border border-warning/20 bg-warning-soft/30 hover:bg-warning-soft transition-colors text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-card-foreground text-sm",
									children: product.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-warning-foreground font-extrabold mt-1",
									children: ["Rs. ", product.price]
								})]
							}, product.id))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4" }), " Bands"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 xl:grid-cols-3 gap-3",
							children: products.filter((p) => p.category === "Band").map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => addToCart(product),
								className: "flex flex-col items-start p-4 rounded-xl border border-purple-500/20 bg-purple-500/10 hover:bg-purple-500/20 transition-colors text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-card-foreground text-sm",
									children: product.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-purple-600 font-extrabold mt-1",
									children: ["Rs. ", product.price]
								})]
							}, product.id))
						})] })
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full lg:w-[400px] xl:w-[460px] flex flex-col min-h-[500px] lg:min-h-0 bg-card rounded-2xl border border-border shadow-card overflow-hidden shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-5 border-b border-border bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-lg font-bold text-card-foreground flex justify-between items-center",
							children: ["Current Invoice", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-semibold bg-primary text-primary-foreground px-2 py-1 rounded-full",
								children: [cart.reduce((sum, item) => sum + item.qty, 0), " Items"]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 overflow-y-auto p-3",
						children: cart.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "h-full flex flex-col items-center justify-center text-muted-foreground space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-12 opacity-20" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: "Your invoice is empty"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs opacity-60",
									children: "Click items on the left to add them."
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: cart.map((item) => {
								const config = getCategoryConfig(item.category);
								const Icon = config.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `flex items-center gap-3 p-3 rounded-xl border ${config.border} ${config.bg}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `flex size-10 items-center justify-center rounded-lg bg-card shadow-sm ${config.color}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-bold text-sm text-card-foreground truncate",
												children: item.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-semibold text-muted-foreground",
												children: [
													"Rs. ",
													item.price,
													" each"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center bg-card rounded-lg border border-border shadow-sm",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															onClick: () => updateQty(item.id, -1),
															className: "p-1.5 text-muted-foreground hover:text-card-foreground transition-colors",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-3.5" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-6 text-center text-sm font-bold",
															children: item.qty
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															onClick: () => updateQty(item.id, 1),
															className: "p-1.5 text-muted-foreground hover:text-card-foreground transition-colors",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5" })
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-right w-16",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "block text-sm font-extrabold text-card-foreground",
														children: ["Rs. ", item.price * item.qty]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => removeFromCart(item.id),
													className: "p-2 text-red-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
												})
											]
										})
									]
								}, item.id);
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-border bg-card p-5 space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between items-center text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Subtotal"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-card-foreground",
											children: ["Rs. ", subTotal.toLocaleString()]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between items-center text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted-foreground flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "size-3.5" }), " Discount"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative w-24",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold text-xs",
												children: "Rs."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: "0",
												value: discount || "",
												onChange: (e) => setDiscount(parseInt(e.target.value) || 0),
												className: "h-8 w-full rounded-md border border-border bg-muted pl-7 pr-2 text-xs font-bold text-card-foreground text-right focus:border-primary/50 focus:outline-none"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-2 border-t border-border mt-2 flex justify-between items-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-card-foreground",
											children: "Grand Total"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-2xl font-extrabold text-card-foreground tracking-tight text-primary",
											children: ["Rs. ", grandTotal.toLocaleString()]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-semibold text-muted-foreground block mb-2 uppercase tracking-wider",
								children: "Payment Method"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setPaymentMethod("Cash"),
										className: `rounded-xl py-2.5 text-xs font-bold transition-all border ${paymentMethod === "Cash" ? "border-primary bg-primary-soft text-primary shadow-sm ring-1 ring-primary/20" : "border-border bg-card text-muted-foreground hover:bg-muted"}`,
										children: "Cash"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setPaymentMethod("Easypaisa"),
										className: `rounded-xl py-2.5 text-xs font-bold transition-all border ${paymentMethod === "Easypaisa" ? "border-success bg-success-soft text-success shadow-sm ring-1 ring-success/20" : "border-border bg-card text-muted-foreground hover:bg-muted"}`,
										children: "Easypaisa"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => setPaymentMethod("Bank"),
										className: `flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-all border ${paymentMethod === "Bank" ? "border-info bg-info-soft text-info shadow-sm ring-1 ring-info/20" : "border-border bg-card text-muted-foreground hover:bg-muted"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "size-3.5" }), " Bank"]
									})
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: handleCheckout,
								disabled: cart.length === 0 || isGenerated,
								className: `flex h-14 w-full items-center justify-center gap-2 rounded-xl text-base font-bold shadow-card transition-all ${isGenerated ? "bg-success text-white" : cart.length === 0 ? "bg-muted text-muted-foreground cursor-not-allowed opacity-50" : "bg-gradient-brand text-primary-foreground hover:opacity-90 hover:scale-[0.99] active:scale-[0.97]"}`,
								children: isGenerated ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5" }), " Sale Completed"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Complete Sale" })
							})
						]
					})
				]
			})]
		})]
	})] });
}
//#endregion
export { PosPage as component };

import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Ticket, Coins, Wallet, Landmark, Plus, Minus, Trash2, Check, Store, Percent } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import customBeep from "@/assets/pos-beep.wav";
import { ThermalReceipt, ReceiptData } from "@/components/ThermalReceipt";

export const Route = createFileRoute("/pos")({
  component: PosPage,
});

type Category = "Ticket" | "Token" | "Band";

interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
}

interface CartItem extends Product {
  qty: number;
}

const DEFAULT_PRODUCTS: Product[] = [
  { id: "tkt-1", name: "Standard Pass", price: 25, category: "Ticket" },
  { id: "tkt-2", name: "Premium Pass", price: 50, category: "Ticket" },
  { id: "tok-1", name: "Single Token", price: 50, category: "Token" },
  { id: "tok-2", name: "5 Tokens Pack", price: 200, category: "Token" },
  { id: "tok-3", name: "10 Tokens Pack", price: 400, category: "Token" },
  { id: "bnd-1", name: "Standard Band", price: 200, category: "Band" },
  { id: "bnd-2", name: "Premium Band", price: 500, category: "Band" },
];

function PosPage() {
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<"Cash" | "Easypaisa" | "Bank">("Cash");
  const [discount, setDiscount] = useState<number>(0);
  const [isGenerated, setIsGenerated] = useState(false);
  const [printData, setPrintData] = useState<ReceiptData | null>(null);

  // Load dynamic pricing from Settings
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("sindbad-token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/products`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const json = await res.json();
        const mapped = json.map((p: any) => ({
          id: p._id,
          name: p.name,
          price: p.price,
          category: p.category
        }));
        if (mapped.length > 0) {
          setProducts(mapped);
        }
      }
    } catch (err) {
      console.error("Failed to load products from API", err);
    }
  };

  const playPosBeep = () => {
    try {
      const audio = new Audio(customBeep);
      audio.play().catch(e => console.log("Audio play failed:", e));
    } catch (e) {
      console.log("Audio API not supported");
    }
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.qty + delta);
          return { ...item, qty: newQty };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    
    // Play professional POS sound
    playPosBeep();

    const items = cart.map(item => ({
      productId: item.id,
      qty: item.qty
    }));

    try {
      const token = localStorage.getItem("sindbad-token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/invoices`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ items, discount, paymentMethod })
      });

      if (res.ok) {
        const invoiceObj = await res.json();
        setIsGenerated(true);
        
        const dateObj = new Date(invoiceObj.timestamp || new Date());
        setPrintData({
          id: invoiceObj.invoiceId,
          date: dateObj.toLocaleDateString('en-GB'),
          time: dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          items: invoiceObj.items.map((i: any) => ({ name: i.name, qty: i.qty, price: i.price })),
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

  const getCategoryConfig = (category: Category) => {
    switch (category) {
      case "Ticket": return { icon: Ticket, color: "text-primary", bg: "bg-primary-soft/50", border: "border-primary/20" };
      case "Token": return { icon: Coins, color: "text-warning", bg: "bg-warning-soft/50", border: "border-warning/20" };
      case "Band": return { icon: Wallet, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" };
    }
  };

  return (
    <DashboardLayout>
      <ThermalReceipt data={printData} />
      <div className="flex flex-col gap-6 p-4 md:px-6 h-full print:hidden min-h-0">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-brand shadow-card">
              <Store className="size-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-card-foreground">
                Point of Sale
              </h1>
              <p className="text-sm text-muted-foreground">
                Build an invoice by adding items to the cart.
              </p>
            </div>
          </div>
          <div className="flex items-center bg-card rounded-xl p-1 border border-border shadow-sm w-full sm:w-auto">
            <Link to="/pos" className="flex-1 sm:flex-none text-center px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm shadow-card">
              New Invoice
            </Link>
            <Link to="/manage-invoices" className="flex-1 sm:flex-none text-center px-4 py-2 rounded-lg text-muted-foreground hover:text-card-foreground font-semibold text-sm transition-colors">
              Manage Invoices
            </Link>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
          
          {/* Left Panel: Product Grid */}
          <div className="flex-1 flex flex-col min-h-0 bg-card rounded-2xl border border-border shadow-card overflow-hidden">
            <div className="p-5 border-b border-border bg-muted/30">
              <h2 className="text-lg font-bold text-card-foreground">Quick Add Items</h2>
            </div>
            
            <div className="flex-1 overflow-y-auto p-5 space-y-8">
              {/* Tickets Section */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                  <Ticket className="size-4" /> Tickets
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                  {products.filter(p => p.category === "Ticket").map(product => (
                    <button
                      key={product.id}
                      onClick={() => addToCart(product)}
                      className="flex flex-col items-start p-4 rounded-xl border border-primary/20 bg-primary-soft/30 hover:bg-primary-soft transition-colors text-left"
                    >
                      <span className="font-bold text-card-foreground text-sm">{product.name}</span>
                      <span className="text-primary font-extrabold mt-1">Rs. {product.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tokens Section */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                  <Coins className="size-4" /> Tokens
                </h3>
                <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
                  {products.filter(p => p.category === "Token").map(product => (
                    <button
                      key={product.id}
                      onClick={() => addToCart(product)}
                      className="flex flex-col items-start p-4 rounded-xl border border-warning/20 bg-warning-soft/30 hover:bg-warning-soft transition-colors text-left"
                    >
                      <span className="font-bold text-card-foreground text-sm">{product.name}</span>
                      <span className="text-warning-foreground font-extrabold mt-1">Rs. {product.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Bands Section */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                  <Wallet className="size-4" /> Bands
                </h3>
                <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
                  {products.filter(p => p.category === "Band").map(product => (
                    <button
                      key={product.id}
                      onClick={() => addToCart(product)}
                      className="flex flex-col items-start p-4 rounded-xl border border-purple-500/20 bg-purple-500/10 hover:bg-purple-500/20 transition-colors text-left"
                    >
                      <span className="font-bold text-card-foreground text-sm">{product.name}</span>
                      <span className="text-purple-600 font-extrabold mt-1">Rs. {product.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[400px] xl:w-[460px] flex flex-col min-h-[500px] lg:min-h-0 bg-card rounded-2xl border border-border shadow-card overflow-hidden shrink-0">
            <div className="p-5 border-b border-border bg-muted/30">
              <h2 className="text-lg font-bold text-card-foreground flex justify-between items-center">
                Current Invoice
                <span className="text-xs font-semibold bg-primary text-primary-foreground px-2 py-1 rounded-full">
                  {cart.reduce((sum, item) => sum + item.qty, 0)} Items
                </span>
              </h2>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-3">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-3">
                  <Store className="size-12 opacity-20" />
                  <p className="text-sm font-medium">Your invoice is empty</p>
                  <p className="text-xs opacity-60">Click items on the left to add them.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => {
                    const config = getCategoryConfig(item.category);
                    const Icon = config.icon;
                    return (
                      <div key={item.id} className={`flex items-center gap-3 p-3 rounded-xl border ${config.border} ${config.bg}`}>
                        <div className={`flex size-10 items-center justify-center rounded-lg bg-card shadow-sm ${config.color}`}>
                          <Icon className="size-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm text-card-foreground truncate">{item.name}</h4>
                          <p className="text-xs font-semibold text-muted-foreground">Rs. {item.price} each</p>
                        </div>
                        
                        {/* Qty Controls */}
                        <div className="flex items-center gap-3">
                          <div className="flex items-center bg-card rounded-lg border border-border shadow-sm">
                            <button 
                              onClick={() => updateQty(item.id, -1)}
                              className="p-1.5 text-muted-foreground hover:text-card-foreground transition-colors"
                            >
                              <Minus className="size-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                            <button 
                              onClick={() => updateQty(item.id, 1)}
                              className="p-1.5 text-muted-foreground hover:text-card-foreground transition-colors"
                            >
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                          <div className="text-right w-16">
                            <span className="block text-sm font-extrabold text-card-foreground">
                              Rs. {item.price * item.qty}
                            </span>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 text-red-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Checkout Footer */}
            <div className="border-t border-border bg-card p-5 space-y-5">
              
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold text-card-foreground">Rs. {subTotal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground flex items-center gap-1"><Percent className="size-3.5" /> Discount</span>
                  <div className="relative w-24">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold text-xs">Rs.</span>
                    <input 
                      type="number" 
                      min="0"
                      value={discount || ""}
                      onChange={(e) => setDiscount(parseInt(e.target.value) || 0)}
                      className="h-8 w-full rounded-md border border-border bg-muted pl-7 pr-2 text-xs font-bold text-card-foreground text-right focus:border-primary/50 focus:outline-none" 
                    />
                  </div>
                </div>
                
                <div className="pt-2 border-t border-border mt-2 flex justify-between items-center">
                  <span className="text-sm font-bold text-card-foreground">Grand Total</span>
                  <span className="text-2xl font-extrabold text-card-foreground tracking-tight text-primary">
                    Rs. {grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-2 uppercase tracking-wider">Payment Method</label>
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    onClick={() => setPaymentMethod("Cash")}
                    className={`rounded-xl py-2.5 text-xs font-bold transition-all border ${
                      paymentMethod === "Cash" 
                        ? "border-primary bg-primary-soft text-primary shadow-sm ring-1 ring-primary/20" 
                        : "border-border bg-card text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    Cash
                  </button>
                  <button 
                    onClick={() => setPaymentMethod("Easypaisa")}
                    className={`rounded-xl py-2.5 text-xs font-bold transition-all border ${
                      paymentMethod === "Easypaisa" 
                        ? "border-success bg-success-soft text-success shadow-sm ring-1 ring-success/20" 
                        : "border-border bg-card text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    Easypaisa
                  </button>
                  <button 
                    onClick={() => setPaymentMethod("Bank")}
                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-all border ${
                      paymentMethod === "Bank" 
                        ? "border-info bg-info-soft text-info shadow-sm ring-1 ring-info/20" 
                        : "border-border bg-card text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <Landmark className="size-3.5" /> Bank
                  </button>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={cart.length === 0 || isGenerated}
                className={`flex h-14 w-full items-center justify-center gap-2 rounded-xl text-base font-bold shadow-card transition-all ${
                  isGenerated
                    ? "bg-success text-white"
                    : cart.length === 0
                      ? "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
                      : "bg-gradient-brand text-primary-foreground hover:opacity-90 hover:scale-[0.99] active:scale-[0.97]"
                }`}
              >
                {isGenerated ? (
                  <>
                    <Check className="size-5" /> Sale Completed
                  </>
                ) : (
                  <>
                    Complete Sale
                  </>
                )}
              </button>
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}

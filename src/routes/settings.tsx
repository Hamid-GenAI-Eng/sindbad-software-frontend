import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Settings, Save, Check, Plus, Trash2, Ticket, Coins, Wallet } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

type Product = {
  id: string;
  name: string;
  price: number;
};

type ProductsState = {
  tickets: Product[];
  tokens: Product[];
  bands: Product[];
};

const defaultProducts: ProductsState = {
  tickets: [
    { id: "tkt-1", name: "Standard Pass", price: 25 },
    { id: "tkt-2", name: "Premium Pass", price: 50 }
  ],
  tokens: [
    { id: "tok-1", name: "Single Token", price: 50 },
    { id: "tok-2", name: "5 Tokens Pack", price: 200 },
    { id: "tok-3", name: "10 Tokens Pack", price: 400 }
  ],
  bands: [
    { id: "bnd-1", name: "Standard Band", price: 200 },
    { id: "bnd-2", name: "Premium Band", price: 500 }
  ]
};

function SettingsPage() {
  const [products, setProducts] = useState<ProductsState>(defaultProducts);
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<"tickets" | "tokens" | "bands">("tickets");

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
        if (json.length === 0) {
          // If database is empty, leave the defaultProducts in state so user can easily save them
          return;
        }
        const grouped: ProductsState = { tickets: [], tokens: [], bands: [] };
        json.forEach((p: any) => {
          const mapped = { id: p._id, name: p.name, price: p.price };
          if (p.category === 'Ticket') grouped.tickets.push(mapped);
          else if (p.category === 'Token') grouped.tokens.push(mapped);
          else if (p.category === 'Band') grouped.bands.push(mapped);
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
      const res = await fetch(`${import.meta.env.VITE_API_URL}/products/bulk`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(products)
      });
      if (res.ok) {
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
        await fetchProducts(); // Reload to get real MongoDB ObjectIDs for new items
      }
    } catch (err) {
      console.error("Failed to save products", err);
    }
  };

  const updateProduct = (category: keyof ProductsState, id: string, field: keyof Product, value: string | number) => {
    setProducts(prev => ({
      ...prev,
      [category]: prev[category].map(p => 
        p.id === id ? { ...p, [field]: field === 'price' ? (parseInt(value as string) || 0) : value } : p
      )
    }));
  };

  const removeProduct = (category: keyof ProductsState, id: string) => {
    setProducts(prev => ({
      ...prev,
      [category]: prev[category].filter(p => p.id !== id)
    }));
  };

  const addProduct = (category: keyof ProductsState) => {
    const newId = `${category.substring(0,3)}-${Date.now().toString().slice(-4)}`;
    setProducts(prev => ({
      ...prev,
      [category]: [...prev[category], { id: newId, name: `New ${category.slice(0,-1)}`, price: 0 }]
    }));
  };

  const tabs = [
    { id: "tickets", label: "Ticket Types", icon: Ticket, color: "text-primary bg-violet-soft border-primary/20" },
    { id: "tokens", label: "Token Types", icon: Coins, color: "text-warning bg-warning-soft border-warning/20" },
    { id: "bands", label: "Band Types", icon: Wallet, color: "text-info bg-info-soft border-info/20" },
  ] as const;

  return (
    <DashboardLayout>
      <div className="flex min-h-[calc(100vh-4rem)] flex-col p-4 md:p-8">
        <header className="mb-8 flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-muted border border-border shadow-sm">
            <Settings className="size-7 text-muted-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-card-foreground">
              Settings & Products
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Configure product types, prices, and system preferences.
            </p>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[240px_1fr] max-w-6xl">
          {/* Tabs Sidebar */}
          <aside className="space-y-2">
            {tabs.map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    isActive 
                      ? "bg-card border border-border shadow-card text-card-foreground" 
                      : "text-muted-foreground hover:bg-muted border border-transparent"
                  }`}
                >
                  <div className={`flex size-8 items-center justify-center rounded-lg border ${isActive ? tab.color : 'bg-muted border-transparent text-muted-foreground'}`}>
                    <tab.icon className="size-4" />
                  </div>
                  {tab.label}
                </button>
              )
            })}
          </aside>

          {/* Editor Area */}
          <section className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card flex flex-col min-h-[500px]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-card-foreground flex items-center gap-2 capitalize">
                Manage {activeTab}
              </h2>
              <button 
                onClick={() => addProduct(activeTab)}
                className="flex items-center gap-2 rounded-xl bg-muted px-4 py-2 text-sm font-semibold text-card-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Plus className="size-4" /> Add Type
              </button>
            </div>

            <div className="space-y-4 flex-1">
              {products[activeTab].map(product => (
                <div key={product.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl border border-border bg-background/50 relative group">
                  <div className="flex-1 w-full">
                    <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1 block">Name / Title</label>
                    <input 
                      type="text" 
                      value={product.name} 
                      onChange={(e) => updateProduct(activeTab, product.id, "name", e.target.value)} 
                      className="h-11 w-full rounded-xl border border-border bg-card px-4 text-sm font-bold text-card-foreground focus:border-primary/50 focus:outline-none" 
                    />
                  </div>
                  <div className="w-full sm:w-[260px] flex items-end gap-3">
                    <div className="flex-1">
                      <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1 block">Price</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold text-sm">Rs.</span>
                        <input 
                          type="number" 
                          value={product.price} 
                          onChange={(e) => updateProduct(activeTab, product.id, "price", e.target.value)} 
                          className="h-11 w-full rounded-xl border border-border bg-card pl-9 pr-4 text-sm font-bold text-card-foreground focus:border-primary/50 focus:outline-none" 
                        />
                      </div>
                    </div>
                    <div className="shrink-0 sm:pb-0">
                      <button 
                        onClick={() => removeProduct(activeTab, product.id)}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              {products[activeTab].length === 0 && (
                <div className="flex flex-col items-center justify-center h-40 text-muted-foreground border-2 border-dashed border-border rounded-2xl">
                  <p className="text-sm font-medium">No types configured.</p>
                  <button onClick={() => addProduct(activeTab)} className="mt-2 text-primary font-bold text-sm hover:underline">Add one now</button>
                </div>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-border flex justify-end">
              <button 
                onClick={handleSave}
                disabled={isSaved}
                className={`flex h-12 w-[220px] items-center justify-center gap-2 rounded-xl text-sm font-bold shadow-card transition-all ${
                  isSaved
                    ? "bg-success text-white"
                    : "bg-gradient-brand text-primary-foreground hover:opacity-90"
                }`}
              >
                {isSaved ? (
                  <><Check className="size-4" /> Saved Successfully</>
                ) : (
                  <><Save className="size-4" /> Save Configurations</>
                )}
              </button>
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}

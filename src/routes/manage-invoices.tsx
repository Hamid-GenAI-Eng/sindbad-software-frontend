import { createFileRoute, Link } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Receipt, Search, Filter, ChevronDown, Calendar as CalendarIcon, Store, Eye, Printer, Download, X } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { ThermalReceipt, ReceiptData } from "@/components/ThermalReceipt";

export const Route = createFileRoute("/manage-invoices")({
  head: () => ({
    meta: [
      { title: "Manage Invoices — Sindbad Daska" },
      { name: "description", content: "View and manage all POS invoices." },
    ],
  }),
  component: ManageInvoicesPage,
});

interface InvoiceItem {
  id: string;
  name: string;
  price: number;
  category: string;
  qty: number;
}

interface Invoice {
  id: string;
  timestamp: string;
  items: InvoiceItem[];
  subTotal: number;
  discount: number;
  grandTotal: number;
  paymentMethod: string;
}

function ManageInvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMethod, setFilterMethod] = useState("All");

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const token = localStorage.getItem("sindbad-token");
        const res = await fetch(`${import.meta.env.VITE_API_URL}/invoices`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const json = await res.json();
          const mapped = (json.invoices || []).map((inv: any) => ({
            ...inv,
            id: inv.invoiceId || "Unknown",
            items: inv.items || [],
            grandTotal: inv.grandTotal || 0,
            paymentMethod: inv.paymentMethod || "Unknown",
          }));
          setInvoices(mapped);
        }
      } catch (e) {
        console.error("Failed to fetch invoices", e);
      }
    };
    fetchInvoices();
  }, []);

  // Filter and group invoices
  const groupedInvoices = useMemo(() => {
    let filtered = invoices.filter(inv => {
      const matchesSearch = (inv.id || "").toLowerCase().includes(searchQuery.toLowerCase());
      const matchesMethod = filterMethod === "All" || inv.paymentMethod === filterMethod;
      return matchesSearch && matchesMethod;
    });

    const groups: Record<string, Invoice[]> = {};
    filtered.forEach(inv => {
      // Create a nice date string (e.g., "17 Aug 2026")
      const date = new Date(inv.timestamp || Date.now());
      const dateStr = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      
      // Determine if it's "Today", "Yesterday", or the date
      const today = new Date();
      const yesterday = new Date();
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
  }, [invoices, searchQuery, filterMethod]);

  const paymentTone: Record<string, string> = {
    Cash: "border-success/30 bg-success-soft/70 text-success",
    JazzCash: "border-primary/25 bg-violet-soft text-primary",
    Easypaisa: "border-success/30 bg-success-soft/70 text-success",
    Bank: "border-info/30 bg-info-soft/70 text-info",
  };

  const [printData, setPrintData] = useState<ReceiptData | null>(null);
  const [previewData, setPreviewData] = useState<ReceiptData | null>(null);

  const formatReceiptData = (inv: any): ReceiptData => {
    const dateObj = new Date(inv.timestamp);
    return {
      id: inv.id,
      date: dateObj.toLocaleDateString('en-GB'),
      time: dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: (inv.items || []).map((i: any) => ({ name: i.name || "Item", qty: i.qty || 1, price: i.price || 0 })),
      subTotal: inv.subTotal || 0,
      discount: inv.discount || 0,
      grandTotal: inv.grandTotal || 0,
      paymentMethod: inv.paymentMethod || "Cash"
    };
  };

  const handlePrint = (inv: any) => {
    setPrintData(formatReceiptData(inv));
    setTimeout(() => window.print(), 300);
  };

  return (
    <DashboardLayout>
      <ThermalReceipt data={printData} />
      
      {/* Preview Modal */}
      {previewData && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-card w-full max-w-sm rounded-3xl border border-border shadow-2xl overflow-hidden flex flex-col max-h-full">
            <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30 shrink-0">
              <h2 className="font-bold text-card-foreground">Invoice Preview</h2>
              <button onClick={() => setPreviewData(null)} className="p-2 bg-card border border-border rounded-full hover:bg-muted text-muted-foreground transition-colors">
                <X className="size-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto bg-muted/10">
              <ThermalReceipt data={previewData} preview={true} />
            </div>
            <div className="p-4 border-t border-border bg-card shrink-0 flex gap-3">
              <button 
                onClick={() => {
                  setPrintData(previewData);
                  setTimeout(() => window.print(), 300);
                }}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold h-12 rounded-xl hover:opacity-90 transition-opacity"
              >
                <Printer className="size-4" /> Print Receipt
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-6 p-4 md:px-6 h-full min-h-0 print:hidden">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-brand shadow-card">
              <Receipt className="size-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-card-foreground">
                Manage Invoices
              </h1>
              <p className="text-sm text-muted-foreground">
                View past POS transactions organized by date.
              </p>
            </div>
          </div>
          <div className="flex items-center bg-card rounded-xl p-1 border border-border shadow-sm w-full sm:w-auto">
            <Link to="/pos" className="flex-1 sm:flex-none text-center px-4 py-2 rounded-lg text-muted-foreground hover:text-card-foreground font-semibold text-sm transition-colors">
              New Invoice
            </Link>
            <Link to="/manage-invoices" className="flex-1 sm:flex-none text-center px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm shadow-card">
              Manage Invoices
            </Link>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search Invoice ID..."
                className="h-10 w-full sm:w-[240px] rounded-xl border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
              />
            </div>
            <div className="relative group">
              <button className="flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium text-card-foreground hover:bg-muted transition-colors">
                <Filter className="size-4" /> 
                {filterMethod} 
                <ChevronDown className="size-4 text-muted-foreground" />
              </button>
              <div className="absolute right-0 top-full mt-1 hidden w-32 flex-col rounded-xl border border-border bg-card p-1 shadow-xl group-hover:flex z-50">
                {["All", "Cash", "Easypaisa", "Bank"].map(m => (
                  <button 
                    key={m} 
                    onClick={() => setFilterMethod(m)}
                    className="rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-muted"
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto min-h-0 bg-card rounded-2xl border border-border shadow-card p-4 sm:p-5">
          {Object.keys(groupedInvoices).length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4">
              <Store className="size-16 opacity-20" />
              <p className="text-lg font-medium text-card-foreground">No invoices found</p>
              <p className="text-sm">Complete a transaction in Quick Sale to generate an invoice.</p>
            </div>
          ) : (
            <div className="space-y-8 pb-8">
              {Object.entries(groupedInvoices).map(([dateLabel, invs]) => (
                <section key={dateLabel}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-px flex-1 bg-border" />
                    <h3 className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                      <CalendarIcon className="size-4" /> {dateLabel}
                    </h3>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  
                  <div className="overflow-x-auto w-full rounded-xl border border-border bg-card">
                    <table className="w-full text-left text-sm min-w-[750px]">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-4 py-3 font-semibold text-muted-foreground">Invoice ID</th>
                          <th className="px-4 py-3 font-semibold text-muted-foreground">Time</th>
                          <th className="px-4 py-3 font-semibold text-muted-foreground">Items</th>
                          <th className="px-4 py-3 font-semibold text-muted-foreground">Payment Method</th>
                          <th className="px-4 py-3 font-semibold text-muted-foreground text-right">Grand Total</th>
                          <th className="px-4 py-3 font-semibold text-muted-foreground text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {invs.map(inv => (
                          <tr key={inv.id} className="hover:bg-muted/30 transition-colors">
                            <td className="px-4 py-3 font-bold text-primary">{inv.id}</td>
                            <td className="px-4 py-3 text-card-foreground">
                              {new Date(inv.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </td>
                            <td className="px-4 py-3">
                              <span className="font-semibold text-card-foreground">
                                {(inv.items || []).reduce((sum: number, item: any) => sum + (item.qty || 0), 0)} items
                              </span>
                              <span className="text-xs text-muted-foreground ml-2">
                                (Discount: Rs. {inv.discount || 0})
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-bold ${paymentTone[inv.paymentMethod] || "border-border bg-muted text-card-foreground"}`}
                              >
                                {inv.paymentMethod}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right font-extrabold text-card-foreground">
                              Rs. {inv.grandTotal.toLocaleString()}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center justify-center gap-2">
                                <button 
                                  onClick={() => setPreviewData(formatReceiptData(inv))}
                                  className="p-2 rounded-lg bg-primary-soft text-primary hover:bg-primary hover:text-white transition-colors"
                                  title="View Details"
                                >
                                  <Eye className="size-4" />
                                </button>
                                <button 
                                  onClick={() => handlePrint(inv)}
                                  className="p-2 rounded-lg bg-muted text-card-foreground hover:bg-card-foreground hover:text-card transition-colors border border-border"
                                  title="Print / Download Receipt"
                                >
                                  <Printer className="size-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

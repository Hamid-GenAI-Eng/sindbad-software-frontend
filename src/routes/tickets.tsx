import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coins,
  Filter,
  Gauge,
  Landmark,
  LayoutGrid,
  LineChart,
  type LucideIcon,
  Minus,
  MoreVertical,
  Plus,
  Receipt,
  Search,
  Settings,
  Sparkle,
  Ticket,
  TicketCheck,
  TrendingUp,
  UserRound,
  Users,
  Wallet,
  X,
  Trash,
  Edit,
  Check
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";

import logo from "@/assets/sindbad-logo.png";
import heroPark from "@/assets/hero-park.jpg";
import { ThermalReceipt, ReceiptData } from "@/components/ThermalReceipt";
import sidebarBumper from "@/assets/sidebar-bumper.jpg";
import promoFun from "@/assets/promo-fun.jpg";
import avatarAdmin from "@/assets/avatar-admin.png";

export const Route = createFileRoute("/tickets")({
  head: () => ({
    meta: [
      { title: "Tickets — Sindbad Daska Entry Gate Pass Management" },
      {
        name: "description",
        content:
          "Create, manage and track all Sindbad Daska entry tickets in real-time with live revenue and visitor stats.",
      },
      { property: "og:title", content: "Tickets — Sindbad Daska" },
      {
        property: "og:description",
        content:
          "Create, manage and track all Sindbad Daska entry tickets in real-time with live revenue and visitor stats.",
      },
    ],
  }),
  component: TicketsPage,
});

// Dynamic stats will be calculated inside the component

const toneStyles: Record<
  string,
  { card: string; chip: string; label: string; delta: string }
> = {
  violet: {
    card: "bg-violet-soft/70 border-primary/10",
    chip: "bg-gradient-brand text-primary-foreground",
    label: "text-primary",
    delta: "text-primary",
  },
  green: {
    card: "bg-success-soft/70 border-success/15",
    chip: "bg-success text-primary-foreground",
    label: "text-success",
    delta: "text-success",
  },
  blue: {
    card: "bg-info-soft/70 border-info/15",
    chip: "bg-info text-primary-foreground",
    label: "text-info",
    delta: "text-info",
  },
  orange: {
    card: "bg-warning-soft/70 border-warning/20",
    chip: "bg-warning text-primary-foreground",
    label: "text-warning",
    delta: "text-warning",
  },
};

const initialTickets = [
  {
    id: "TKT-250817-001",
    name: "Usman Ahmad",
    phone: "0333-1234567",
    count: 4,
    date: "17 Aug 2026",
    time: "10:45 AM",
    amount: "Rs. 800",
    payment: "Cash",
    status: "Completed",
  },
  {
    id: "TKT-250817-002",
    name: "Ali Raza",
    phone: "0311-7654321",
    count: 2,
    date: "17 Aug 2026",
    time: "11:02 AM",
    amount: "Rs. 400",
    payment: "JazzCash",
    status: "Completed",
  },
  {
    id: "TKT-250817-003",
    name: "Muhammad Bilal",
    phone: "0345-9876543",
    count: 8,
    date: "17 Aug 2026",
    time: "11:15 AM",
    amount: "Rs. 1,200",
    payment: "Easypaisa",
    status: "Completed",
  },
  {
    id: "TKT-250817-004",
    name: "Saad Khan",
    phone: "0300-1112222",
    count: 3,
    date: "17 Aug 2026",
    time: "11:28 AM",
    amount: "Rs. 600",
    payment: "Cash",
    status: "Pending",
  },
  {
    id: "TKT-250817-005",
    name: "Ahsan Mehmood",
    phone: "0321-5556666",
    count: 5,
    date: "17 Aug 2026",
    time: "11:45 AM",
    amount: "Rs. 1,000",
    payment: "Bank Transfer",
    status: "Completed",
  },
];

const paymentTone: Record<string, string> = {
  Cash: "border-success/30 bg-success-soft/70 text-success",
  JazzCash: "border-primary/25 bg-violet-soft text-primary",
  Easypaisa: "border-success/30 bg-success-soft/70 text-success",
  "Bank Transfer": "border-info/30 bg-info-soft/70 text-info",
};

function TicketsPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All Tickets");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formQty, setFormQty] = useState(2);
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formPaymentMethod, setFormPaymentMethod] = useState("Cash");
  const [ticketProducts, setTicketProducts] = useState<any[]>([]);
  const [selectedTicketId, setSelectedTicketId] = useState("");
  const [printData, setPrintData] = useState<ReceiptData | null>(null);

  const filteredData = useMemo(() => {
    return data.filter(t => {
      const matchesSearch = t.id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.phone?.includes(searchQuery);
                            
      // Simulate tab filtering (In reality, date logic applies here. For demo, we just return true or filter by pending)
      const matchesTab = activeTab === "All Tickets" ? true :
                         activeTab === "Today" ? t.date.includes("17 Aug") :
                         activeTab === "Pending" ? t.status === "Pending" : true;
                         
      return matchesSearch && matchesTab;
    });
  }, [data, searchQuery, activeTab]);

  const computedStats = useMemo(() => {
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
        tone: "violet",
      },
      {
        label: "Total Visitors",
        value: totalVisitors.toLocaleString(),
        delta: "All time",
        icon: Users,
        tone: "green",
      },
      {
        label: "Revenue (Tickets)",
        value: `Rs. ${totalRevenue.toLocaleString()}`,
        delta: "All time",
        icon: Sparkle,
        tone: "blue",
      },
      {
        label: "Avg. Ticket Price",
        value: `Rs. ${avgPrice}`,
        delta: "Based on data",
        icon: TicketCheck,
        tone: "orange",
      },
    ];
  }, [data]);

  useEffect(() => {
    fetchTickets();
    fetchTicketProducts();
  }, []);

  const fetchTicketProducts = async () => {
    try {
      const token = localStorage.getItem("sindbad-token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/products`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const json = await res.json();
        const ticketsOnly = json.filter((p: any) => p.category === 'Ticket');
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
      const res = await fetch(`${import.meta.env.VITE_API_URL}/tickets`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const json = await res.json();
        // Transform backend keys to match frontend expectation
        const formatted = json.map((t: any) => ({
          _id: t._id,
          id: t.ticketId,
          name: t.customerName,
          phone: t.customerPhone,
          count: t.headcount,
          date: new Date(t.timestamp).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          time: new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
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
      const res = await fetch(`${import.meta.env.VITE_API_URL}/tickets`, {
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
        
        // Find the product name and price for the receipt
        const product = ticketProducts.find(p => p._id === selectedTicketId);
        
        const dateObj = new Date(ticketObj.timestamp || new Date());
        setPrintData({
          id: ticketObj.ticketId,
          date: dateObj.toLocaleDateString('en-GB'),
          time: dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          items: [{ name: product?.name || 'Entry Ticket', qty: formQty, price: product?.price || 0 }],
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
        }, 2000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this ticket?")) return;
    try {
      const token = localStorage.getItem("sindbad-token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/tickets/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        await fetchTickets();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = async (id: string, currentName: string) => {
    const newName = prompt("Edit Customer Name:", currentName);
    if (newName === null) return;
    try {
      const token = localStorage.getItem("sindbad-token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/tickets/${id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ customerName: newName })
      });
      if (res.ok) {
        await fetchTickets();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <DashboardLayout>
      <ThermalReceipt data={printData} />
      <div className="flex flex-col gap-8 px-4 py-6 md:px-8 print:hidden">
            {/* Hero */}
            <header className="relative">
              <img
                src={heroPark}
                alt="Spin Zone ride at Sindbad Daska indoor park"
                width={1920}
                height={640}
                className="h-[240px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-card via-card/85 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center pl-16 pr-8 lg:px-8">
                <h1 className="text-[42px] font-extrabold leading-none tracking-tight text-card-foreground">
                  Tickets
                </h1>
                <p className="underline-squiggle mt-2 text-lg font-semibold text-card-foreground">
                  Entry Gate Pass Management
                </p>
                <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
                  Create, manage and track all entry tickets in real-time.
                </p>
              </div>
            </header>

            {/* Body */}
            <div className="p-5 pt-4">
              <div className="space-y-5">
                {/* Stats */}
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {computedStats.map(({ label, value, delta, icon: Icon, tone }) => {
                    const t = toneStyles[tone]!;
                    return (
                      <article
                        key={label}
                        className={`rounded-2xl border p-4 ${t.card}`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${t.chip}`}
                          >
                            <Icon className="size-5" />
                          </span>
                          <span>
                            <span
                              className={`block text-[13px] font-semibold ${t.label}`}
                            >
                              {label}
                            </span>
                            <span className="mt-0.5 block whitespace-nowrap text-[22px] font-extrabold tracking-tight text-card-foreground">
                              {value}
                            </span>
                          </span>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <span className={`text-xs font-semibold ${t.delta}`}>
                            {delta}
                          </span>
                          {delta === "No change" ? (
                            <Minus className={`size-4 ${t.delta}`} />
                          ) : (
                            <TrendingUp className={`size-5 ${t.delta}`} />
                          )}
                        </div>
                      </article>
                    );
                  })}
                </section>

                {/* Tickets table */}
                <section className="rounded-2xl border border-border bg-card p-5 shadow-card w-full">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-warning-soft">
                        <Ticket className="size-5 text-warning" />
                      </span>
                      <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                        All Tickets
                      </h2>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                      <div className="relative flex-1 sm:flex-none">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search ticket ID or name..."
                          aria-label="Search tickets"
                          className="h-10 w-full sm:w-[248px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                        />
                      </div>
                      <button 
                        onClick={() => setIsModalOpen(true)}
                        className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90"
                      >
                        <Plus className="size-4" /> New Ticket
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {["All Tickets", "Today", "Pending", "This Month"].map(
                      (tab, i) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={
                            activeTab === tab
                              ? "rounded-xl bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm"
                              : "rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
                          }
                        >
                          {tab}
                        </button>
                      ),
                    )}
                    <button className="ml-auto flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground hover:bg-muted">
                      <Filter className="size-4 text-primary" /> Filters
                      <ChevronDown className="size-4 text-muted-foreground" />
                    </button>
                  </div>

                  <div className="mt-4 overflow-x-auto rounded-xl border border-border">
                    <table className="w-full min-w-[740px] border-collapse text-left">
                      <thead>
                        <tr className="bg-muted/60">
                          {[
                            "Ticket ID",
                            "Customer",
                            "Tickets",
                            "Date & Time",
                            "Amount",
                            "Payment",
                            "Status",
                            "Action",
                          ].map((h) => (
                            <th
                              key={h}
                              className="whitespace-nowrap px-3 py-3 text-[13px] font-semibold text-muted-foreground"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filteredData.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="text-center py-8 text-muted-foreground">
                              No tickets found matching your criteria.
                            </td>
                          </tr>
                        ) : (
                          filteredData.map((t) => (
                            <tr key={t.id} className="border-t border-border">
                              <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-primary">
                                {t.id}
                              </td>
                              <td className="px-3 py-4">
                                <span className="block whitespace-nowrap text-sm font-semibold text-card-foreground">
                                  {t.name}
                                </span>
                                <span className="block text-xs text-muted-foreground">
                                  {t.phone}
                                </span>
                              </td>
                              <td className="px-3 py-4">
                                <span className="flex items-center gap-1.5 text-sm font-semibold text-card-foreground">
                                  <UserRound className="size-4 text-muted-foreground" />
                                  {t.count}
                                </span>
                              </td>
                              <td className="px-3 py-4">
                                <span className="block whitespace-nowrap text-sm text-card-foreground">
                                  {t.date}
                                </span>
                                <span className="block text-xs text-muted-foreground">
                                  {t.time}
                                </span>
                              </td>
                              <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-card-foreground">
                                {t.amount}
                              </td>
                              <td className="px-3 py-4">
                                <span
                                  className={`inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold ${paymentTone[t.payment]}`}
                                >
                                  {t.payment}
                                </span>
                              </td>
                              <td className="px-3 py-4">
                                <span
                                  className={
                                    t.status === "Completed"
                                      ? "inline-flex items-center rounded-lg border border-success/30 bg-success-soft/70 px-2.5 py-1 text-xs font-semibold text-success"
                                      : "inline-flex items-center rounded-lg border border-warning/30 bg-warning-soft/80 px-2.5 py-1 text-xs font-semibold text-warning"
                                  }
                                >
                                  {t.status}
                                </span>
                              </td>
                              <td className="px-3 py-4">
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => handleEdit(t._id, t.name)}
                                    aria-label={`Edit ${t.id}`}
                                    className="flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-info-soft hover:text-info"
                                  >
                                    <Edit className="size-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(t._id)}
                                    aria-label={`Delete ${t.id}`}
                                    className="flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-500"
                                  >
                                    <Trash className="size-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-muted-foreground">
                      Showing {filteredData.length} entries
                    </p>
                    <nav className="flex items-center gap-2" aria-label="Pagination">
                      <button
                        aria-label="Previous page"
                        className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                      <button className="size-9 rounded-lg bg-gradient-brand text-sm font-semibold text-primary-foreground">1</button>
                      <button
                        aria-label="Next page"
                        className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground"
                      >
                        <ChevronRight className="size-4" />
                      </button>
                    </nav>
                  </div>
                </section>
              </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
                <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-warning-soft">
                        <Ticket className="size-5 text-warning" />
                      </span>
                      <div>
                        <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                          Quick Ticket
                        </h2>
                        <p className="text-xs text-muted-foreground">Create New Entry Ticket</p>
                      </div>
                    </div>
                    <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors">
                      <X className="size-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-card-foreground">
                        Number of Tickets
                      </label>
                      <div className="mt-2 flex items-center overflow-hidden rounded-xl border border-border">
                        <button onClick={() => setFormQty(Math.max(1, formQty - 1))} className="flex size-11 items-center justify-center border-r border-border text-muted-foreground hover:bg-muted">
                          <Minus className="size-4" />
                        </button>
                        <span className="flex-1 text-center text-base font-semibold text-card-foreground">
                          {formQty}
                        </span>
                        <button onClick={() => setFormQty(formQty + 1)} className="flex size-11 items-center justify-center border-l border-border text-muted-foreground hover:bg-muted">
                          <Plus className="size-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-card-foreground">Ticket Type</label>
                      <div className="relative mt-2">
                        <select 
                          value={selectedTicketId}
                          onChange={(e) => setSelectedTicketId(e.target.value)}
                          className="h-11 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-sm font-medium text-card-foreground focus:border-primary/40 focus:outline-none"
                          disabled={ticketProducts.length === 0}
                        >
                          {ticketProducts.length === 0 ? (
                            <option>No ticket types found (Add in Settings)</option>
                          ) : (
                            ticketProducts.map(tp => (
                              <option key={tp._id} value={tp._id}>{tp.name} (Rs. {tp.price})</option>
                            ))
                          )}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-semibold text-card-foreground">Customer Name</label>
                        <input value={formName} onChange={e => setFormName(e.target.value)} placeholder="Optional" className="mt-2 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm text-card-foreground focus:border-primary/40 focus:outline-none" />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-card-foreground">Phone</label>
                        <input value={formPhone} onChange={e => setFormPhone(e.target.value)} placeholder="03xx xxxxxx" className="mt-2 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm text-card-foreground focus:border-primary/40 focus:outline-none" />
                      </div>
                    </div>

                    <div>
                      <span className="text-sm font-semibold text-card-foreground">Payment Method</span>
                      <div className="mt-2 grid grid-cols-4 gap-2">
                        {["Cash", "JazzCash", "Easypaisa", "Bank"].map((method) => {
                          const isActive = formPaymentMethod === method;
                          return (
                            <button 
                              key={method}
                              onClick={() => setFormPaymentMethod(method)}
                              className={`rounded-lg py-2 text-xs font-semibold transition-all ${
                                isActive 
                                  ? "border border-success/40 bg-success-soft/60 text-success ring-1 ring-success/30" 
                                  : "border border-border bg-card text-muted-foreground hover:bg-muted"
                              }`}
                            >
                              {method}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <span className="text-sm font-semibold text-card-foreground">Total Amount</span>
                      <span className="text-xl font-extrabold text-primary">
                        Rs. {formQty * (ticketProducts.find(p => p._id === selectedTicketId)?.price || 0)}
                      </span>
                    </div>

                    <button 
                      onClick={handleGenerate}
                      disabled={isGenerating}
                      className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl text-base font-semibold shadow-card transition-all ${
                        isGenerating ? "bg-success text-white" : "bg-gradient-brand text-primary-foreground hover:opacity-90"
                      }`}
                    >
                      {isGenerating ? <><Check className="size-5" /> Generated!</> : <><Ticket className="size-5" /> Generate Ticket</>}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>`n    </DashboardLayout>
  );
}

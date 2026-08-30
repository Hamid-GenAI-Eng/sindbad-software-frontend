import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  Minus,
  MoreVertical,
  Plus,
  Search,
  Ticket,
  CircleCheckBig,
  Clock,
  Landmark,
  Coins,
  TrendingUp,
  X,
  Check,
  Trash,
  RefreshCw
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import heroPark from "@/assets/hero-park.jpg";
import sidebarBumper from "@/assets/sidebar-bumper.jpg"; 
import { ThermalReceipt, ReceiptData } from "@/components/ThermalReceipt";

export const Route = createFileRoute("/tokens")({
  head: () => ({
    meta: [
      { title: "Tokens — Sindbad Daska" },
      {
        name: "description",
        content: "Create, manage and track all ride tokens in real-time.",
      },
    ],
  }),
  component: TokensPage,
});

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

// stats will be calculated dynamically

const initialTokensData = [
  {
    id: "TOK-250817-001",
    customerName: "Usman Ahmad",
    customerPhone: "0333-1234567",
    ride: "Bumper Cars",
    tokens: 5,
    redeemed: 2,
    date: "17 Aug 2026",
    time: "10:45 AM",
    status: "Active",
  },
  {
    id: "TOK-250817-002",
    customerName: "Ali Raza",
    customerPhone: "0311-7654321",
    ride: "VR Adventure",
    tokens: 10,
    redeemed: 5,
    date: "17 Aug 2026",
    time: "11:02 AM",
    status: "Active",
  },
  {
    id: "TOK-250817-003",
    customerName: "Muhammad Bilal",
    customerPhone: "0345-9876543",
    ride: "Spin Zone",
    tokens: 8,
    redeemed: 8,
    date: "17 Aug 2026",
    time: "11:15 AM",
    status: "Completed",
  },
  {
    id: "TOK-250817-004",
    customerName: "Saad Khan",
    customerPhone: "0300-1112222",
    ride: "Trampoline",
    tokens: 5,
    redeemed: 1,
    date: "17 Aug 2026",
    time: "11:28 AM",
    status: "Active",
  },
  {
    id: "TOK-250817-005",
    customerName: "Ahsan Mehmood",
    customerPhone: "0321-5556666",
    ride: "Drop Tower",
    tokens: 10,
    redeemed: 0,
    date: "17 Aug 2026",
    time: "11:45 AM",
    status: "Active",
  },
];

const topRidesData = [
  { name: "Bumper Cars", value: 2450, color: "#7e22ce" },
  { name: "Spin Zone", value: 1890, color: "#a855f7" },
  { name: "VR Adventure", value: 1560, color: "#d8b4fe" },
];

const tokenUsageData = [
  { name: "11 Aug", sold: 400, redeemed: 240 },
  { name: "12 Aug", sold: 300, redeemed: 139 },
  { name: "13 Aug", sold: 200, redeemed: 980 },
  { name: "14 Aug", sold: 278, redeemed: 390 },
  { name: "15 Aug", sold: 189, redeemed: 480 },
  { name: "16 Aug", sold: 239, redeemed: 380 },
  { name: "17 Aug", sold: 349, redeemed: 430 },
];

const peakTimeData = [
  { time: "1PM", value: 20 },
  { time: "2PM", value: 30 },
  { time: "3PM", value: 45 },
  { time: "4PM", value: 60 },
  { time: "5PM", value: 100 },
  { time: "6PM", value: 120 },
  { time: "7PM", value: 110 },
  { time: "8PM", value: 95 },
];

function TokensPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All Tokens");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Modal Form State
  const [formQty, setFormQty] = useState(5);
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formPaymentMethod, setFormPaymentMethod] = useState("Cash");
  const [tokenProducts, setTokenProducts] = useState<any[]>([]);
  const [selectedTokenId, setSelectedTokenId] = useState("");
  const [printData, setPrintData] = useState<ReceiptData | null>(null);

  const filteredData = useMemo(() => {
    return data.filter(t => {
      const matchesSearch = t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.customerPhone.includes(searchQuery);
                            
      const matchesTab = activeTab === "All Tokens" ? true :
                         activeTab === "Today" ? t.date.includes("17 Aug") :
                         activeTab === "Active" ? t.status === "Active" : true;
                         
      return matchesSearch && matchesTab;
    });
  }, [data, searchQuery, activeTab]);

  const computedStats = useMemo(() => {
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
        tone: "violet",
      },
      {
        label: "Total Redeemed",
        value: totalRedeemed.toLocaleString(),
        delta: "All time",
        icon: CircleCheckBig,
        tone: "green",
      },
      {
        label: "Active Tokens",
        value: activeTokens.toLocaleString(),
        delta: "Available for use",
        icon: Clock,
        tone: "blue",
      },
      {
        label: "Total Revenue",
        value: `Rs. ${totalRevenue.toLocaleString()}`,
        delta: "All time",
        icon: Ticket,
        tone: "orange",
      },
    ];
  }, [data]);

  useEffect(() => {
    fetchTokens();
    fetchTokenProducts();
  }, []);

  const fetchTokenProducts = async () => {
    try {
      const token = localStorage.getItem("sindbad-token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/products`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const json = await res.json();
        const tokensOnly = json.filter((p: any) => p.category === 'Token');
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
      const res = await fetch(`${import.meta.env.VITE_API_URL}/tokens`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const json = await res.json();
        const formatted = json.map((t: any) => ({
          _id: t._id,
          id: t.tokenId,
          customerName: t.customerName,
          customerPhone: t.customerPhone,
          ride: t.tokenProductName,
          quantity: t.quantity,
          redeemed: t.redeemed,
          date: new Date(t.timestamp || t.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          time: new Date(t.timestamp || t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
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
      const res = await fetch(`${import.meta.env.VITE_API_URL}/tokens`, {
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
        
        // Find the product name and price for the receipt
        const product = tokenProducts.find(p => p._id === selectedTokenId);
        
        const dateObj = new Date(tokenObj.timestamp || new Date());
        setPrintData({
          id: tokenObj.tokenId,
          date: dateObj.toLocaleDateString('en-GB'),
          time: dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          items: [{ name: product?.name || 'Token Pack', qty: formQty, price: product?.price || 0 }],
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
        }, 2000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this token record?")) return;
    try {
      const token = localStorage.getItem("sindbad-token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/tokens/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        await fetchTokens();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRedeem = async (id: string, currentRedeemed: number, totalTokens: number) => {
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
      const res = await fetch(`${import.meta.env.VITE_API_URL}/tokens/${id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ 
          redeemed: currentRedeemed + redeemAmount,
          status: currentRedeemed + redeemAmount === totalTokens ? "Completed" : "Active"
        })
      });
      if (res.ok) {
        await fetchTokens();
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
          alt="Arcade games at Sindbad Daska indoor park"
          width={1920}
          height={640}
          className="h-[200px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-card via-card/90 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center pl-16 pr-8 lg:px-8">
          <h1 className="text-[42px] font-extrabold leading-none tracking-tight text-card-foreground">
            Tokens
          </h1>
          <p className="underline-squiggle mt-2 text-lg font-semibold text-card-foreground">
            Token Management
          </p>
          <p className="mt-3 max-w-[20rem] text-sm leading-relaxed text-muted-foreground">
            Create, manage and track all ride tokens in real-time.
          </p>
        </div>
      </header>

      {/* Body */}
      <div className="p-5 pt-4 space-y-5">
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
                  <TrendingUp className={`size-5 ${t.delta}`} />
                </div>
              </article>
            );
          })}
        </section>

        {/* Tokens Table */}
        <section className="rounded-2xl border border-border bg-card p-5 shadow-card w-full">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-warning-soft">
                <Ticket className="size-5 text-warning" />
              </span>
              <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                All Tokens
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search token ID or customer..."
                  aria-label="Search tokens"
                  className="h-10 w-full sm:w-[260px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                />
              </div>
              <button onClick={() => setIsModalOpen(true)} className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
                <Plus className="size-4" /> New Token
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {["All Tokens", "Today", "Active", "This Month"].map(
              (tab, i) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={
                    activeTab === tab
                      ? "rounded-xl bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-card"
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
            <table className="w-full min-w-[800px] border-collapse text-left">
              <thead>
                <tr className="bg-muted/60">
                  {[
                    "Token ID",
                    "Customer",
                    "Ride / Attraction",
                    "Tokens",
                    "Redeemed",
                    "Date & Time",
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
                      No tokens found matching your criteria.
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
                          {t.customerName}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {t.customerPhone}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-2">
                          <img
                            src={sidebarBumper}
                            alt=""
                            className="size-8 rounded-lg object-cover"
                          />
                          <span className="text-sm font-semibold text-card-foreground">
                            {t.ride}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-sm font-semibold text-card-foreground">
                        {t.quantity}
                      </td>
                      <td className="px-3 py-4 text-sm font-semibold text-card-foreground">
                        {t.redeemed}
                      </td>
                      <td className="px-3 py-4">
                        <span className="block whitespace-nowrap text-sm text-card-foreground">
                          {t.date}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {t.time}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={
                            t.status === "Completed"
                              ? "inline-flex items-center rounded-lg border border-success/30 bg-success-soft/70 px-2.5 py-1 text-xs font-semibold text-success"
                              : "inline-flex items-center rounded-lg border border-warning/30 bg-warning-soft/30 px-2.5 py-1 text-xs font-semibold text-warning"
                          }
                        >
                          {t.status}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleRedeem(t._id, t.redeemed, t.quantity)}
                            disabled={t.status === "Completed"}
                            aria-label={`Redeem ${t.id}`}
                            className="flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-success-soft hover:text-success disabled:opacity-50 disabled:hover:bg-muted disabled:hover:text-muted-foreground"
                          >
                            <RefreshCw className="size-4" />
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
        </section>

        {/* Lower Charts Section */}
        <div className="grid gap-5 lg:grid-cols-3">
          {/* Top Rides */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col">
            <h3 className="text-sm font-bold text-card-foreground">
              Top Rides (This Week)
            </h3>
            <div className="mt-4 flex-1 flex items-center justify-between">
              <div className="space-y-3 flex-1">
                {topRidesData.map((r, i) => (
                  <div key={r.name} className="flex justify-between items-center pr-4">
                    <span className="text-sm text-muted-foreground">
                      {i + 1}. {r.name}
                    </span>
                    <span className="text-sm font-semibold text-card-foreground">
                      {r.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="w-[100px] h-[100px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={topRidesData}
                      innerRadius={25}
                      outerRadius={45}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {topRidesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* Token Usage Overview */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-card-foreground">
                Token Usage Overview
              </h3>
              <div className="flex gap-3 text-xs font-medium">
                <span className="flex items-center gap-1 text-primary">
                  <span className="size-2 rounded-full bg-primary" /> Sold
                </span>
                <span className="flex items-center gap-1 text-success">
                  <span className="size-2 rounded-full bg-success" /> Redeemed
                </span>
              </div>
            </div>
            <div className="mt-4 h-[120px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tokenUsageData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: "var(--color-muted-foreground)" }}
                  />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="sold"
                    stroke="var(--color-primary)"
                    strokeWidth={2}
                    dot={{ r: 3, fill: "var(--color-primary)" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="redeemed"
                    stroke="var(--color-success)"
                    strokeWidth={2}
                    dot={{ r: 3, fill: "var(--color-success)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Peak Token Sale Time & Recent Activities */}
          <section className="flex gap-4">
            <div className="rounded-2xl border border-border bg-card p-4 shadow-card flex-1 flex flex-col">
              <div className="flex gap-2 items-center">
                <Clock className="size-4 text-primary" />
                <h3 className="text-sm font-bold text-card-foreground">
                  Peak Token Sale Time
                </h3>
              </div>
              <div className="mt-2">
                <p className="text-xl font-extrabold text-primary">5 PM - 8 PM</p>
                <p className="text-xs text-muted-foreground">Peak hours</p>
              </div>
              <div className="mt-auto h-[60px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={peakTimeData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <Tooltip />
                    <Bar dataKey="value" fill="var(--color-primary)" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="rounded-2xl border border-border bg-card p-4 shadow-card w-[180px] flex flex-col">
              <h3 className="text-sm font-bold text-card-foreground">
                Recent Activities
              </h3>
              <div className="mt-3 space-y-3 flex-1">
                <div className="flex justify-between items-center text-[10px]">
                  <div className="flex items-center gap-1.5 text-primary">
                    <span className="size-1.5 rounded-full bg-primary" />
                    <span className="font-semibold">TOK-006</span> gen
                  </div>
                  <span className="text-muted-foreground">12:15 PM</span>
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <div className="flex items-center gap-1.5 text-success">
                    <span className="size-1.5 rounded-full bg-success" />
                    <span className="font-semibold">TOK-007</span> red
                  </div>
                  <span className="text-muted-foreground">12:10 PM</span>
                </div>
              </div>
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
                    Create New Token
                  </h2>
                  <p className="text-xs text-muted-foreground">Quick generate token</p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors">
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-card-foreground">Customer</label>
                <div className="relative mt-2">
                  <input
                    value={formName}
                    onChange={e => setFormName(e.target.value)}
                    placeholder="Customer Name (Optional)"
                    className="h-11 w-full rounded-xl border border-border bg-card px-3 pr-9 text-sm text-card-foreground focus:border-primary/40 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-card-foreground">Token Type</label>
                <div className="relative mt-2">
                  <select 
                    value={selectedTokenId}
                    onChange={e => setSelectedTokenId(e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-sm font-medium text-card-foreground focus:border-primary/40 focus:outline-none"
                    disabled={tokenProducts.length === 0}
                  >
                    {tokenProducts.length === 0 ? (
                      <option>No token types found (Add in Settings)</option>
                    ) : (
                      tokenProducts.map(tp => (
                        <option key={tp._id} value={tp._id}>{tp.name} (Rs. {tp.price})</option>
                      ))
                    )}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-card-foreground">Number of Tokens</label>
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
                  Rs. {formQty * (tokenProducts.find(p => p._id === selectedTokenId)?.price || 0)}
                </span>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl text-base font-semibold shadow-card transition-all ${
                  isGenerating ? "bg-success text-white" : "bg-gradient-brand text-primary-foreground hover:opacity-90"
                }`}
              >
                {isGenerating ? <><Check className="size-5" /> Generated!</> : <><Ticket className="size-5" /> Generate Token</>}
              </button>
            </div>
          </div>
        </div>
      )}
          </div>`n    </DashboardLayout>
  );
}

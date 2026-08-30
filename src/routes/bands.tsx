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
  Clock,
  Coins,
  TrendingUp,
  Wallet,
  Info,
  X,
  Check
} from "lucide-react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState, useMemo } from "react";

import heroPark from "@/assets/hero-park.jpg";

export const Route = createFileRoute("/bands")({
  head: () => ({
    meta: [
      { title: "Bands — Sindbad Daska" },
      {
        name: "description",
        content: "Manage unlimited ride access bands.",
      },
    ],
  }),
  component: BandsPage,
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

const stats = [
  {
    label: "Total Bands Sold",
    value: "1,856",
    delta: "+20% vs yesterday",
    icon: Wallet,
    tone: "violet",
  },
  {
    label: "Active Bands",
    value: "1,342",
    delta: "+18% this week",
    icon: Clock,
    tone: "green",
  },
  {
    label: "Total Revenue",
    value: "Rs. 278,400",
    delta: "+22% vs yesterday",
    icon: Coins,
    tone: "blue",
  },
  {
    label: "Avg. Band Price",
    value: "Rs. 150",
    delta: "No change",
    icon: Ticket,
    tone: "orange",
  },
];

const initialBandsData = [
  {
    id: "BND-250817-001",
    customerName: "Usman Ahmad",
    customerPhone: "0333-1234567",
    bandType: "Standard Band",
    ridesAllowed: 10,
    ridesUsed: 3,
    date: "17 Aug 2026",
    time: "10:45 AM",
    status: "Active",
  },
  {
    id: "BND-250817-002",
    customerName: "Ali Raza",
    customerPhone: "0311-7654321",
    bandType: "Standard Band",
    ridesAllowed: 10,
    ridesUsed: 0,
    date: "17 Aug 2026",
    time: "11:02 AM",
    status: "Active",
  },
  {
    id: "BND-250817-003",
    customerName: "Muhammad Bilal",
    customerPhone: "0345-9876543",
    bandType: "Premium Band",
    ridesAllowed: 10,
    ridesUsed: 7,
    date: "17 Aug 2026",
    time: "11:15 AM",
    status: "Active",
  },
  {
    id: "BND-250817-004",
    customerName: "Saad Khan",
    customerPhone: "0300-1112222",
    bandType: "Standard Band",
    ridesAllowed: 10,
    ridesUsed: 10,
    date: "17 Aug 2026",
    time: "11:28 AM",
    status: "Completed",
  },
  {
    id: "BND-250817-005",
    customerName: "Ahsan Mehmood",
    customerPhone: "0321-5556666",
    bandType: "Premium Band",
    ridesAllowed: 10,
    ridesUsed: 2,
    date: "17 Aug 2026",
    time: "11:45 AM",
    status: "Active",
  },
];

const bandUsageData = [
  { name: "0 - 3 rides used", value: 620, percentage: "46%", color: "#3b82f6" },
  { name: "4 - 7 rides used", value: 412, percentage: "31%", color: "#7e22ce" },
  { name: "8 - 10 rides used", value: 268, percentage: "20%", color: "#f97316" },
  { name: "Completed", value: 56, percentage: "3%", color: "#94a3b8" },
];

const topRidesBandData = [
  { name: "Bumper Cars", value: 645, max: 700 },
  { name: "Spin Zone", value: 598, max: 700 },
  { name: "VR Adventure", value: 542, max: 700 },
  { name: "Trampoline Park", value: 431, max: 700 },
];

const soldOverTimeData = [
  { name: "11 Aug", sold: 200 },
  { name: "12 Aug", sold: 350 },
  { name: "13 Aug", sold: 800 },
  { name: "14 Aug", sold: 500 },
  { name: "15 Aug", sold: 400 },
  { name: "16 Aug", sold: 600 },
  { name: "17 Aug", sold: 900 },
];

function BandsPage() {
  const [data, setData] = useState(initialBandsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All Bands");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Modal Form State
  const [formQty, setFormQty] = useState(1);
  const [formName, setFormName] = useState("");
  const [formBandType, setFormBandType] = useState("Standard Band (10 Rides)");

  const filteredData = useMemo(() => {
    return data.filter(t => {
      const matchesSearch = t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.customerPhone.includes(searchQuery);
                            
      const matchesTab = activeTab === "All Bands" ? true :
                         activeTab === "Today" ? t.date.includes("17 Aug") :
                         activeTab === "Active" ? t.status === "Active" : true;
                         
      return matchesSearch && matchesTab;
    });
  }, [data, searchQuery, activeTab]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newBand = {
        id: `BND-250817-00${data.length + 1}`,
        customerName: formName || "Walk-in Customer",
        customerPhone: "-",
        bandType: formBandType.includes("Standard") ? "Standard Band" : "Premium Band",
        ridesAllowed: formBandType.includes("Standard") ? 10 : 99,
        ridesUsed: 0,
        date: "17 Aug 2026",
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        status: "Active",
      };
      // If qty > 1, we could add multiple, but for mock demo we just add one row.
      setData([newBand, ...data]);
      setIsGenerating(false);
      setIsModalOpen(false);
      setFormName("");
      setFormQty(1);
    }, 1000);
  };

  return (
    <DashboardLayout>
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
            Bands
          </h1>
          <p className="underline-squiggle mt-2 text-lg font-semibold text-card-foreground">
            Band Management
          </p>
          <p className="mt-3 max-w-[22rem] text-sm leading-relaxed text-muted-foreground">
            Manage unlimited ride access bands.<br/>One band = <strong>10 rides</strong> on any attraction!
          </p>
        </div>
      </header>

      {/* Body */}
      <div className="p-5 pt-4 space-y-5">
        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, delta, icon: Icon, tone }) => {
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
                    <Minus className={`size-5 ${t.delta}`} />
                  ) : (
                    <TrendingUp className={`size-5 ${t.delta}`} />
                  )}
                </div>
              </article>
            );
          })}
        </section>

        {/* Bands Table */}
        <section className="rounded-2xl border border-border bg-card p-5 shadow-card w-full">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-warning-soft">
                <Ticket className="size-5 text-warning" style={{ transform: "rotate(45deg)" }} />
              </span>
              <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                All Bands
              </h2>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search by band ID or customer..."
                  aria-label="Search bands"
                  className="h-10 w-full sm:w-[260px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                />
              </div>
              <button onClick={() => setIsModalOpen(true)} className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
                <Plus className="size-4" /> New Band
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {["All Bands", "Today", "Active", "This Month"].map(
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
                    "Band ID",
                    "Customer",
                    "Band Type",
                    "Rides Allowed",
                    "Rides Used",
                    "Date & Time",
                    "Status",
                    "Action",
                  ].map((h) => (
                    <th
                      key={h}
                      className={`whitespace-nowrap px-3 py-3 text-[13px] font-semibold text-muted-foreground ${
                        h === "Rides Allowed" || h === "Rides Used" ? "text-center" : ""
                      }`}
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
                      No bands found matching your criteria.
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
                        <span
                          className={`inline-flex items-center whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold ${
                            t.bandType === "Standard Band"
                              ? "bg-violet-soft text-primary"
                              : "bg-warning-soft text-warning"
                          }`}
                        >
                          {t.bandType}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-center text-sm font-semibold text-card-foreground">
                        {t.ridesAllowed}
                      </td>
                      <td className="px-3 py-4 text-center text-sm font-semibold text-card-foreground">
                        {t.ridesUsed}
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
                              ? "inline-flex items-center rounded-lg border border-info/30 bg-info-soft/30 px-2.5 py-1 text-xs font-semibold text-info"
                              : "inline-flex items-center rounded-lg border border-success/30 bg-success-soft/30 px-2.5 py-1 text-xs font-semibold text-success"
                          }
                        >
                          {t.status}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-center">
                        <button
                          aria-label={`Actions for ${t.id}`}
                          className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                        >
                          <MoreVertical className="size-4" />
                        </button>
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
          {/* Band Usage Overview (Donut + Legend) */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col">
            <h3 className="text-sm font-bold text-card-foreground">
              Band Usage Overview
            </h3>
            <div className="mt-4 flex-1 flex items-center justify-between">
              <div className="w-[100px] h-[100px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={bandUsageData}
                      innerRadius={30}
                      outerRadius={45}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {bandUsageData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 flex-1 ml-4">
                {bandUsageData.map((r) => (
                  <div key={r.name} className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="size-2 rounded-sm shrink-0"
                        style={{ backgroundColor: r.color }}
                      />
                      <span className="text-muted-foreground">{r.name}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-semibold text-card-foreground">
                        {r.value}
                      </span>
                      <span className="text-muted-foreground w-8 text-right">
                        ({r.percentage})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Top Rides with Band Usage */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col">
            <h3 className="text-sm font-bold text-card-foreground">
              Top Rides with Band Usage (This Week)
            </h3>
            <div className="mt-4 flex-1 flex flex-col justify-between">
              {topRidesBandData.map((ride, index) => (
                <div key={ride.name} className="flex items-center justify-between text-[11px] gap-2">
                  <span className="w-24 shrink-0 text-muted-foreground truncate">
                    {index + 1}. {ride.name}
                  </span>
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${(ride.value / ride.max) * 100}%` }}
                    />
                  </div>
                  <span className="w-8 shrink-0 text-right font-semibold text-card-foreground">
                    {ride.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Bands Sold Over Time & Recent Activities */}
          <section className="flex gap-4">
            <div className="rounded-2xl border border-border bg-card p-4 shadow-card flex-1 flex flex-col">
              <h3 className="text-sm font-bold text-card-foreground">
                Bands Sold Over Time
              </h3>
              <div className="mt-auto h-[90px] w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={soldOverTimeData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 9, fill: "var(--color-muted-foreground)" }}
                      dy={5}
                    />
                    <Tooltip />
                    <Line
                      type="linear"
                      dataKey="sold"
                      stroke="var(--color-primary)"
                      strokeWidth={2}
                      dot={{ r: 3, fill: "var(--color-background)", stroke: "var(--color-primary)", strokeWidth: 2 }}
                    />
                  </LineChart>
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
                    <span className="font-semibold">BND-006</span> gen
                  </div>
                  <span className="text-muted-foreground">12:15 PM</span>
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <div className="flex items-center gap-1.5 text-primary">
                    <span className="size-1.5 rounded-full bg-primary" />
                    <span className="font-semibold">BND-007</span> comp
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
                  <Ticket className="size-5 text-warning" style={{ transform: "rotate(45deg)" }} />
                </span>
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                    Create New Band
                  </h2>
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
                    placeholder="Customer name (Optional)"
                    className="h-11 w-full rounded-xl border border-border bg-card px-3 pr-9 text-sm text-card-foreground focus:border-primary/40 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-card-foreground">Band Type</label>
                <div className="relative mt-2">
                  <select 
                    value={formBandType}
                    onChange={e => setFormBandType(e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-sm font-medium text-card-foreground focus:border-primary/40 focus:outline-none"
                  >
                    <option>Standard Band (10 Rides)</option>
                    <option>Premium Band (Unlimited)</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-violet-soft p-3 text-primary">
                <Info className="size-4 shrink-0 mt-0.5" />
                <p className="text-[13px] font-medium leading-tight">
                  One band allows 10 rides on any attraction.
                </p>
              </div>

              <div>
                <label className="text-sm font-semibold text-card-foreground">Number of Bands</label>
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
                <span className="text-[13px] font-semibold text-card-foreground">Payment Method</span>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  <button className="rounded-lg border border-success/40 bg-success-soft/60 py-2 text-xs font-semibold text-success ring-1 ring-success/30">Cash</button>
                  <button className="rounded-lg border border-border bg-card py-2 text-xs font-semibold text-muted-foreground">JazzCash</button>
                  <button className="rounded-lg border border-border bg-card py-2 text-xs font-semibold text-muted-foreground">Easypaisa</button>
                  <button className="flex items-center justify-center gap-1 rounded-lg border border-border bg-card py-2 text-[11px] font-semibold text-muted-foreground">
                    Bank
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-sm font-semibold text-card-foreground">Total Amount</span>
                <span className="text-xl font-extrabold text-primary">Rs. {formQty * 150}</span>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl text-base font-semibold shadow-card transition-all ${
                  isGenerating ? "bg-success text-white" : "bg-gradient-brand text-primary-foreground hover:opacity-90"
                }`}
              >
                {isGenerating ? <><Check className="size-5" /> Generated!</> : <><Ticket className="size-5" style={{ transform: "rotate(45deg)" }} /> Generate Band</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

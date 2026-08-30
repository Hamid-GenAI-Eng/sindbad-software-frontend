import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  MoreVertical,
  Plus,
  Search,
  Wallet,
  TrendingUp,
  TrendingDown,
  Calendar,
  Receipt,
  CreditCard,
  Banknote,
  Minus,
  Landmark,
  Users,
  Ticket,
  FileText,
  CheckCircle2,
  FileDown,
  LineChart,
  Printer,
  X
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";
import { PieChart, Pie, Cell } from "recharts";
import logo from "@/assets/sindbad-logo.png";
import { useState, useEffect } from "react";

import heroPark from "@/assets/hero-park.jpg";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Sindbad Daska" },
      {
        name: "description",
        content: "Real-time overview of park operations, revenue, and visitors.",
      },
    ],
  }),
  component: DashboardPage,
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

const moduleColors: Record<string, string> = {
  Tickets: "text-warning border-warning/30 bg-warning-soft/80",
  Bands: "text-primary border-primary/25 bg-violet-soft",
  Tokens: "text-info border-info/30 bg-info-soft/70",
  Expenses: "text-pink-600 border-pink-200 bg-pink-50",
  POS: "text-primary border-primary/25 bg-primary/10",
};

function formatYAxis(value: number) {
  if (value === 0) return "0";
  return `${value}K`;
}

function DashboardPage() {
  const [reportGenerated, setReportGenerated] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  const [apiStats, setApiStats] = useState({
    totalRevenue: 0,
    totalVisitors: 0,
    ticketsSold: 0,
    netProfit: 0,
  });
  const [recentActivityData, setRecentActivityData] = useState<any[]>([]);
  const [revenueVsExpensesData, setRevenueVsExpensesData] = useState<any[]>([]);
  const [moduleSales, setModuleSales] = useState<any[]>([]);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const token = localStorage.getItem("sindbad-token");
        const res = await fetch(`${import.meta.env.VITE_API_URL}/dashboard/stats`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const json = await res.json();
        if (json.success) {
          setApiStats({
            totalRevenue: json.data.totalRevenue,
            totalVisitors: json.data.totalVisitors,
            ticketsSold: json.data.ticketsSold,
            netProfit: json.data.netProfit,
          });
          setRecentActivityData(json.data.recentActivity);
          setRevenueVsExpensesData(json.data.revenueVsExpensesData);
          setModuleSales(json.data.moduleSales);
        }
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      }
    };
    fetchDashboardStats();
  }, []);

  const stats = [
    {
      label: "Total Revenue",
      value: `Rs. ${apiStats.totalRevenue.toLocaleString()}`,
      delta: "",
      icon: Landmark,
      tone: "violet",
      trend: "up",
    },
    {
      label: "Total Visitors",
      value: apiStats.totalVisitors.toLocaleString(),
      delta: "",
      icon: Users,
      tone: "green",
      trend: "up",
    },
    {
      label: "Tickets Sold",
      value: apiStats.ticketsSold.toLocaleString(),
      delta: "",
      icon: Ticket,
      tone: "orange",
      trend: "up",
    },
    {
      label: apiStats.netProfit < 0 ? "Net Loss" : "Net Profit",
      value: `Rs. ${Math.abs(apiStats.netProfit).toLocaleString()}`,
      delta: "",
      icon: apiStats.netProfit < 0 ? TrendingDown : TrendingUp,
      tone: apiStats.netProfit < 0 ? "orange" : "blue",
      trend: apiStats.netProfit < 0 ? "down" : "up",
    },
  ];

  const handleGenerateReport = (e: React.FormEvent) => {
    e.preventDefault();
    setShowReportModal(true);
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
            Dashboard
          </h1>
          <p className="underline-squiggle mt-2 text-lg font-semibold text-card-foreground">
            Overview & Analytics
          </p>
          <p className="mt-3 max-w-[22rem] text-sm leading-relaxed text-muted-foreground">
            Real-time overview of park operations,<br/>revenue, and visitors.
          </p>
        </div>

        <div className="hidden sm:flex absolute right-6 top-6 items-center gap-3">
          <button className="flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm font-semibold text-card-foreground shadow-card">
            <CalendarDays className="size-4 text-primary" />
            17 Aug, 2026
            <ChevronDown className="size-4 text-muted-foreground" />
          </button>
          <button
            aria-label="Notifications"
            className="relative flex size-11 items-center justify-center rounded-full bg-card shadow-card"
          >
            <Bell className="size-5 text-primary" />
            <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-warning text-[11px] font-bold text-primary-foreground">
              8
            </span>
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="grid gap-5 p-4 sm:p-5 pt-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          {/* Stats */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ label, value, delta, icon: Icon, tone, trend }) => {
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
                    {trend === "down" ? (
                      <TrendingDown className={`size-5 ${t.delta}`} />
                    ) : (
                      <TrendingUp className={`size-5 ${t.delta}`} />
                    )}
                  </div>
                </article>
              );
            })}
          </section>

          {/* Revenue vs Expenses Chart */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-card-foreground">Revenue vs Expenses</h3>
                <p className="text-sm text-muted-foreground mt-1">Last 7 days performance</p>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground">
                <Calendar className="size-4 text-muted-foreground" /> This Week
                <ChevronDown className="size-4 text-muted-foreground" />
              </div>
            </div>
            
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueVsExpensesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                    tickFormatter={formatYAxis}
                    width={40}
                  />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-card)' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    name="Revenue (Rs.)"
                    stroke="var(--color-primary)" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="expenses" 
                    name="Expenses (Rs.)"
                    stroke="#ec4899" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorExpenses)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Unified Transactions Table */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-1 items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-info-soft">
                  <FileText className="size-5 text-info" />
                </span>
                <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                  Recent Activity
                </h2>
              </div>
              <button className="flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground">
                <Filter className="size-4 text-primary" /> Filter
                <ChevronDown className="size-4 text-muted-foreground" />
              </button>
            </div>

            <div className="mt-6 overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[800px] border-collapse text-left">
                <thead>
                  <tr className="bg-muted/60">
                    {[
                      "Transaction ID",
                      "Description",
                      "Module",
                      "Amount",
                      "Date & Time",
                      "Status",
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
                  {recentActivityData.map((t) => (
                    <tr key={t.id} className="border-t border-border">
                      <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-card-foreground">
                        {t.id}
                      </td>
                      <td className="px-3 py-4">
                        <span className="block whitespace-nowrap text-sm font-medium text-card-foreground">
                          {t.description}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={`inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-bold ${moduleColors[t.module]}`}
                        >
                          {t.module}
                        </span>
                      </td>
                      <td className={`whitespace-nowrap px-3 py-4 text-sm font-bold ${t.type === 'income' ? 'text-success' : 'text-pink-600'}`}>
                        {t.amount}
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
                            t.status === "Completed" || t.status === "Paid"
                              ? "inline-flex items-center rounded-lg border border-success/30 bg-success-soft/30 px-2.5 py-1 text-xs font-semibold text-success"
                              : "inline-flex items-center rounded-lg border border-warning/30 bg-warning-soft/30 px-2.5 py-1 text-xs font-semibold text-warning"
                          }
                        >
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-4 flex justify-center">
               <button className="text-sm font-semibold text-primary hover:underline">
                 View All Transactions
               </button>
            </div>
          </section>

        </div>

        {/* Right rail */}
        <aside className="space-y-5">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-card-foreground flex items-center gap-2">
                  <span className="text-primary">
                    <FileDown className="size-5" />
                  </span>
                  Generate Daily Report
                </h2>
                <p className="mt-1.5 text-[13px] text-muted-foreground leading-relaxed">
                  Select modules to compile and export a comprehensive summary for the day.
                </p>
              </div>
            </div>

            <form onSubmit={handleGenerateReport} className="mt-6 space-y-5">
              <div>
                <label className="text-[13px] font-semibold text-card-foreground" htmlFor="report-date">
                  Select Date
                </label>
                <div className="relative mt-2 flex items-center gap-2 rounded-xl border border-border bg-card px-3 h-11 text-sm focus-within:border-primary/40">
                  <CalendarDays className="size-4 text-muted-foreground shrink-0" />
                  <input
                    id="report-date"
                    defaultValue="17 Aug, 2026"
                    className="w-full bg-transparent font-medium text-card-foreground focus:outline-none"
                  />
                  <ChevronDown className="size-4 text-muted-foreground" />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-semibold text-card-foreground block mb-2">
                  Include Modules
                </label>
                <div className="space-y-2.5">
                  {["Revenue Overview", "Tickets Sales", "Tokens Usage", "Bands Distribution", "Expenses Log"].map((mod, i) => (
                    <label key={mod} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input type="checkbox" defaultChecked={i !== 4} className="peer sr-only" />
                        <div className="size-5 rounded-md border-2 border-muted-foreground/30 bg-card peer-checked:border-primary peer-checked:bg-primary transition-colors"></div>
                        <CheckCircle2 className="absolute size-3.5 text-primary-foreground opacity-0 peer-checked:opacity-100 transition-opacity" strokeWidth={3} />
                      </div>
                      <span className="text-sm font-medium text-card-foreground group-hover:text-primary transition-colors">
                        {mod}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[13px] font-semibold text-card-foreground" htmlFor="format-select">
                  Export Format
                </label>
                <div className="relative mt-2">
                  <select
                    id="format-select"
                    className="h-11 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-sm font-medium text-card-foreground focus:border-primary/40 focus:outline-none"
                  >
                    <option>PDF Document (.pdf)</option>
                    <option>CSV Spreadsheet (.csv)</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  disabled={reportGenerated}
                  className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl text-base font-semibold shadow-card transition-all ${
                    reportGenerated 
                      ? "bg-success text-success-foreground" 
                      : "bg-gradient-brand text-primary-foreground"
                  }`}
                >
                  {reportGenerated ? (
                    <>
                      <CheckCircle2 className="size-5" /> Report Generated!
                    </>
                  ) : (
                    <>
                      <FileDown className="size-5" /> Generate Report
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>

          <section className="relative overflow-hidden rounded-2xl bg-brand-deep">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-deep via-brand-deep/70 to-transparent" />
            <div className="relative p-6 flex flex-col justify-center gap-2 min-h-[140px] border border-primary/20 rounded-2xl bg-gradient-to-br from-brand-deep to-primary/20">
               <h3 className="text-lg font-extrabold text-primary-foreground leading-tight">
                 Need Detailed<br />Analytics?
               </h3>
               <p className="text-xs text-sidebar-foreground/80 leading-relaxed max-w-[75%]">
                 Visit the Reports module for comprehensive historical data.
               </p>
               <div className="absolute right-2 bottom-4 rotate-[-15deg] opacity-80">
                  <LineChart className="size-16 text-warning" strokeWidth={1.5} style={{ filter: 'drop-shadow(0 0 8px var(--color-warning))' }} />
               </div>
            </div>
          </section>
        </aside>
      </div>

      {showReportModal && <ReportPreviewModal onClose={() => setShowReportModal(false)} />}
    </DashboardLayout>
  );
}

function ReportPreviewModal({ onClose }: { onClose: () => void }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 print:bg-white print:p-0">
      {/* Non-printable overlay click to close */}
      <div className="absolute inset-0 z-0 print:hidden" onClick={onClose} />
      
      <div className="relative z-10 w-full max-w-3xl rounded-3xl bg-white p-8 shadow-2xl print:w-full print:max-w-none print:shadow-none print:rounded-none print:p-4 max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute right-6 top-6 rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-colors print:hidden"
        >
          <X className="size-5" />
        </button>

        <div className="flex flex-col md:flex-row justify-between items-start border-b border-slate-200 pb-6 mb-6">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Sindbad Daska" className="h-16 brightness-0 invert" style={{ filter: "invert(100%)" }} />
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Daily Operations Report</h2>
              <p className="text-sm font-medium text-slate-500">Sindbad Daska Arcade Management</p>
            </div>
          </div>
          <div className="mt-4 md:mt-0 text-left md:text-right">
            <p className="text-sm font-bold text-slate-900">Date: {new Date().toLocaleDateString()}</p>
            <p className="text-sm text-slate-500 mt-1">Generated by: Admin (Hamid Saifullah)</p>
            <p className="text-xs text-slate-400 mt-1">Report ID: SD-REP-{Math.floor(Math.random() * 10000)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Revenue</p>
            <p className="text-xl font-bold text-slate-900">Rs. 8,250</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Tickets Sold</p>
            <p className="text-xl font-bold text-slate-900">142</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Expenses</p>
            <p className="text-xl font-bold text-slate-900">Rs. 2,100</p>
          </div>
          <div className="rounded-xl bg-indigo-50 p-4 border border-indigo-100">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">Net Profit</p>
            <p className="text-xl font-bold text-indigo-900">Rs. 6,150</p>
          </div>
        </div>

        <h3 className="text-base font-bold text-slate-900 mb-4">Transaction Summary</h3>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Description</th>
                <th className="px-4 py-3 font-semibold">Qty</th>
                <th className="px-4 py-3 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900">Revenue - Tickets</td>
                <td className="px-4 py-3 text-slate-600">Standard Entry Passes</td>
                <td className="px-4 py-3 text-slate-600">142</td>
                <td className="px-4 py-3 text-right font-medium text-emerald-600">+ Rs. 3,550</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900">Revenue - Tokens</td>
                <td className="px-4 py-3 text-slate-600">Ride Tokens (Packs of 10)</td>
                <td className="px-4 py-3 text-slate-600">38</td>
                <td className="px-4 py-3 text-right font-medium text-emerald-600">+ Rs. 1,900</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900">Revenue - Bands</td>
                <td className="px-4 py-3 text-slate-600">Unlimited Fun Bands</td>
                <td className="px-4 py-3 text-slate-600">14</td>
                <td className="px-4 py-3 text-right font-medium text-emerald-600">+ Rs. 2,800</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900">Expense - Utilities</td>
                <td className="px-4 py-3 text-slate-600">Daily Electricity Maintenance</td>
                <td className="px-4 py-3 text-slate-600">1</td>
                <td className="px-4 py-3 text-right font-medium text-pink-600">- Rs. 1,200</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900">Expense - Staff</td>
                <td className="px-4 py-3 text-slate-600">Daily Wages</td>
                <td className="px-4 py-3 text-slate-600">1</td>
                <td className="px-4 py-3 text-right font-medium text-pink-600">- Rs. 900</td>
              </tr>
            </tbody>
            <tfoot className="bg-slate-50 border-t border-slate-200">
              <tr>
                <td colSpan={3} className="px-4 py-4 text-right font-bold text-slate-700">Total Net Profit:</td>
                <td className="px-4 py-4 text-right font-extrabold text-indigo-700 text-lg">Rs. 6,150</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="mt-8 flex justify-end print:hidden">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-indigo-700 transition-colors"
          >
            <Printer className="size-4" />
            Download PDF / Print
          </button>
        </div>
      </div>
    </div>
  );
}

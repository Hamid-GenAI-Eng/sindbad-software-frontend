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
} from "lucide-react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import heroPark from "@/assets/hero-park.jpg";

export const Route = createFileRoute("/expenses")({
  head: () => ({
    meta: [
      { title: "Expenses — Sindbad Daska" },
      {
        name: "description",
        content: "Track and manage all park expenses in real-time.",
      },
    ],
  }),
  component: ExpensesPage,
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
    label: "Total Expenses",
    value: "Rs. 186,750",
    delta: "+14% vs yesterday",
    icon: Wallet,
    tone: "violet",
    trend: "up",
  },
  {
    label: "This Week",
    value: "Rs. 68,450",
    delta: "-8% vs last week",
    icon: Wallet,
    tone: "green",
    trend: "down",
  },
  {
    label: "This Month",
    value: "Rs. 186,750",
    delta: "+22% vs last month",
    icon: CalendarDays,
    tone: "blue",
    trend: "up",
  },
  {
    label: "This Year",
    value: "Rs. 2,145,600",
    delta: "+18% vs last year",
    icon: Wallet,
    tone: "orange",
    trend: "up",
  },
];

const categoryColors: Record<string, string> = {
  Utilities: "text-primary border-primary/25 bg-violet-soft",
  Salaries: "text-success border-success/30 bg-success-soft/70",
  Maintenance: "text-warning border-warning/30 bg-warning-soft/80",
  Supplies: "text-info border-info/30 bg-info-soft/70",
  Services: "text-primary border-primary/25 bg-violet-soft",
  Marketing: "text-pink-600 border-pink-200 bg-pink-50",
  Events: "text-success border-success/30 bg-success-soft/70",
};

const paymentTone: Record<string, string> = {
  Cash: "border-success/30 bg-success-soft/70 text-success",
  JazzCash: "border-primary/25 bg-violet-soft text-primary",
  Easypaisa: "border-success/30 bg-success-soft/70 text-success",
  "Bank Transfer": "border-info/30 bg-info-soft/70 text-info",
};

const expensesData = [
  {
    id: "EXP-250817-001",
    expenseName: "Electricity Bill",
    category: "Utilities",
    amount: "Rs. 15,600",
    date: "17 Aug 2026",
    time: "10:15 AM",
    paidBy: "Admin",
    paymentMethod: "Bank Transfer",
  },
  {
    id: "EXP-250817-002",
    expenseName: "Staff Salaries",
    category: "Salaries",
    amount: "Rs. 45,000",
    date: "17 Aug 2026",
    time: "09:30 AM",
    paidBy: "Admin",
    paymentMethod: "Bank Transfer",
  },
  {
    id: "EXP-250817-003",
    expenseName: "Ride Maintenance",
    category: "Maintenance",
    amount: "Rs. 12,850",
    date: "17 Aug 2026",
    time: "09:10 AM",
    paidBy: "Manager",
    paymentMethod: "Cash",
  },
  {
    id: "EXP-250816-004",
    expenseName: "Cleaning Supplies",
    category: "Supplies",
    amount: "Rs. 4,350",
    date: "16 Aug 2026",
    time: "06:45 PM",
    paidBy: "Staff",
    paymentMethod: "Cash",
  },
  {
    id: "EXP-250816-005",
    expenseName: "Security Services",
    category: "Services",
    amount: "Rs. 8,000",
    date: "16 Aug 2026",
    time: "02:20 PM",
    paidBy: "Admin",
    paymentMethod: "Bank Transfer",
  },
  {
    id: "EXP-250815-006",
    expenseName: "Marketing & Ads",
    category: "Marketing",
    amount: "Rs. 9,500",
    date: "15 Aug 2026",
    time: "05:55 PM",
    paidBy: "Manager",
    paymentMethod: "JazzCash",
  },
  {
    id: "EXP-250815-007",
    expenseName: "Decorations",
    category: "Events",
    amount: "Rs. 6,200",
    date: "15 Aug 2026",
    time: "03:40 PM",
    paidBy: "Admin",
    paymentMethod: "Cash",
  },
];

const expenseCategoryData = [
  { name: "Salaries", percentage: "38%", amount: "(Rs. 70,800)", value: 70800, color: "#22c55e" },
  { name: "Utilities", percentage: "22%", amount: "(Rs. 41,250)", value: 41250, color: "#3b82f6" },
  { name: "Maintenance", percentage: "18%", amount: "(Rs. 33,450)", value: 33450, color: "#f97316" },
  { name: "Services", percentage: "12%", amount: "(Rs. 22,500)", value: 22500, color: "#8b5cf6" },
  { name: "Others", percentage: "10%", amount: "(Rs. 18,750)", value: 18750, color: "#d946ef" },
];

const dailyTrendData = [
  { name: "11 Aug", value: 5000 },
  { name: "12 Aug", value: 12000 },
  { name: "13 Aug", value: 8000 },
  { name: "14 Aug", value: 18000 },
  { name: "15 Aug", value: 10000 },
  { name: "16 Aug", value: 15000 },
  { name: "17 Aug", value: 14000 },
];

const topExpensesData = [
  { name: "Staff Salaries", value: "Rs. 45,000", raw: 45000, max: 50000, color: "#22c55e" },
  { name: "Electricity Bill", value: "Rs. 15,600", raw: 15600, max: 50000, color: "#8b5cf6" },
  { name: "Ride Maintenance", value: "Rs. 12,850", raw: 12850, max: 50000, color: "#f97316" },
  { name: "Security Services", value: "Rs. 8,000", raw: 8000, max: 50000, color: "#3b82f6" },
  { name: "Marketing & Ads", value: "Rs. 9,500", raw: 9500, max: 50000, color: "#d946ef" },
];

function formatYAxis(value: number) {
  if (value === 0) return "0";
  return `${value / 1000}K`;
}

function ExpensesPage() {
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
            Expenses
          </h1>
          <p className="underline-squiggle mt-2 text-lg font-semibold text-card-foreground">
            Expense Management
          </p>
          <p className="mt-3 max-w-[22rem] text-sm leading-relaxed text-muted-foreground">
            Track and manage all park expenses<br/>in real-time.
          </p>
        </div>

        <div className="absolute right-6 top-6 flex items-center gap-3">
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
      <div className="grid gap-5 p-5 pt-4 xl:grid-cols-[minmax(0,1fr)_340px]">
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

          {/* Expenses Table */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-1 items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-warning-soft">
                  <Wallet className="size-5 text-warning" />
                </span>
                <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                  All Expenses
                </h2>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search by expense name or category..."
                  aria-label="Search expenses"
                  className="h-10 w-[300px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                />
              </div>
              <button className="flex h-10 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card">
                <Plus className="size-4" /> Add Expense
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {["All", "Today", "This Week", "This Month"].map(
                (tab, i) => (
                  <button
                    key={tab}
                    className={
                      i === 0
                        ? "rounded-xl bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-card"
                        : "rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
                    }
                  >
                    {tab}
                  </button>
                ),
              )}
              <button className="flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted">
                <Calendar className="size-4 text-muted-foreground" /> Custom Range
              </button>
              <button className="ml-auto flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground">
                <Filter className="size-4 text-primary" /> Filters
                <ChevronDown className="size-4 text-muted-foreground" />
              </button>
            </div>

            <div className="mt-4 overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead>
                  <tr className="bg-muted/60">
                    {[
                      "Expense ID",
                      "Expense Name",
                      "Category",
                      "Amount",
                      "Date & Time",
                      "Paid By",
                      "Payment Method",
                      "Action",
                    ].map((h) => (
                      <th
                        key={h}
                        className={`whitespace-nowrap px-3 py-3 text-[13px] font-semibold text-muted-foreground ${
                          h === "Action" ? "text-center" : ""
                        }`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {expensesData.map((t) => (
                    <tr key={t.id} className="border-t border-border">
                      <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-primary">
                        {t.id}
                      </td>
                      <td className="px-3 py-4">
                        <span className="block whitespace-nowrap text-sm font-semibold text-card-foreground">
                          {t.expenseName}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={`inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-bold ${categoryColors[t.category]}`}
                        >
                          {t.category}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-card-foreground">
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
                      <td className="px-3 py-4 text-sm font-semibold text-card-foreground">
                        {t.paidBy}
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={`inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-bold ${paymentTone[t.paymentMethod]}`}
                        >
                          {t.paymentMethod}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-center">
                        <button
                          aria-label={`Actions for ${t.id}`}
                          className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-accent hover:text-primary mx-auto"
                        >
                          <MoreVertical className="size-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Showing 1 to 7 of 25 entries
              </p>
              <nav className="flex items-center gap-2" aria-label="Pagination">
                <button
                  aria-label="Previous page"
                  className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground"
                >
                  <ChevronLeft className="size-4" />
                </button>
                {["1", "2", "3", "...", "5"].map((p, i) => (
                  <button
                    key={p}
                    className={
                      i === 0
                        ? "size-9 rounded-lg bg-gradient-brand text-sm font-semibold text-primary-foreground"
                        : "size-9 rounded-lg border border-border text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
                    }
                  >
                    {p}
                  </button>
                ))}
                <button
                  aria-label="Next page"
                  className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground"
                >
                  <ChevronRight className="size-4" />
                </button>
              </nav>
            </div>
          </section>

          {/* Lower Charts Section */}
          <div className="grid gap-5 lg:grid-cols-3">
            {/* Expenses by Category */}
            <section className="rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col">
              <h3 className="text-[13px] font-bold text-card-foreground">
                Expenses by Category (This Month)
              </h3>
              <div className="mt-4 flex-1 flex items-center justify-between">
                <div className="w-[85px] h-[85px] shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={expenseCategoryData}
                        innerRadius={25}
                        outerRadius={40}
                        paddingAngle={4}
                        dataKey="value"
                        stroke="none"
                      >
                        {expenseCategoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-1.5 flex-1 ml-4">
                  {expenseCategoryData.map((r) => (
                    <div key={r.name} className="flex justify-between items-center text-[10px]">
                      <div className="flex items-center gap-1.5 w-[72px]">
                        <span
                          className="size-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: r.color }}
                        />
                        <span className="text-muted-foreground font-medium truncate">{r.name}</span>
                      </div>
                      <div className="flex gap-1 flex-1 justify-end">
                        <span className="font-bold text-card-foreground">
                          {r.percentage}
                        </span>
                        <span className="text-muted-foreground w-12 text-right">
                          {r.amount}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Daily Expense Trend */}
            <section className="rounded-2xl border border-border bg-card p-4 shadow-card flex-1 flex flex-col">
              <h3 className="text-[13px] font-bold text-card-foreground">
                Daily Expense Trend (This Week)
              </h3>
              <div className="mt-auto h-[100px] w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailyTrendData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 9, fill: "var(--color-muted-foreground)" }}
                      dy={5}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 9, fill: "var(--color-muted-foreground)" }}
                      tickFormatter={formatYAxis}
                      width={25}
                    />
                    <Tooltip />
                    <Line
                      type="linear"
                      dataKey="value"
                      stroke="var(--color-primary)"
                      strokeWidth={1.5}
                      dot={{ r: 2.5, fill: "var(--color-background)", stroke: "var(--color-primary)", strokeWidth: 1.5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* Top Expenses */}
            <section className="rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col">
              <h3 className="text-[13px] font-bold text-card-foreground">
                Top Expenses (This Month)
              </h3>
              <div className="mt-3 flex-1 flex flex-col justify-between">
                {topExpensesData.map((exp, index) => (
                  <div key={exp.name} className="flex items-center justify-between text-[10px] gap-2">
                    <span className="w-[18px] shrink-0 text-muted-foreground">
                      {index + 1}.
                    </span>
                    <span className="w-24 shrink-0 text-muted-foreground truncate">
                      {exp.name}
                    </span>
                    <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${(exp.raw / exp.max) * 100}%`, backgroundColor: exp.color }}
                      />
                    </div>
                    <span className="w-14 shrink-0 text-right font-bold" style={{ color: exp.color }}>
                      {exp.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Right rail */}
        <aside className="space-y-5">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-card-foreground flex items-center gap-2">
                  <span className="text-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/><path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/></svg>
                  </span>
                  Add New Expense
                </h2>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="text-[13px] font-semibold text-card-foreground" htmlFor="exp-name">
                  Expense Name
                </label>
                <input
                  id="exp-name"
                  placeholder="Enter expense name"
                  className="mt-1.5 h-10 w-full rounded-xl border border-border bg-card px-3 text-[13px] text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[13px] font-semibold text-card-foreground" htmlFor="cat-select">
                  Category
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="cat-select"
                    className="h-10 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-[13px] font-medium text-muted-foreground focus:border-primary/40 focus:outline-none"
                  >
                    <option>Select category</option>
                    <option>Utilities</option>
                    <option>Salaries</option>
                    <option>Maintenance</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-semibold text-card-foreground" htmlFor="amount-in">
                  Amount
                </label>
                <div className="relative mt-1.5 flex items-center overflow-hidden rounded-xl border border-border bg-card focus-within:border-primary/40">
                  <span className="pl-3 pr-2 text-[13px] font-semibold text-card-foreground">
                    Rs.
                  </span>
                  <input
                    id="amount-in"
                    placeholder="Enter amount"
                    className="h-10 w-full bg-transparent pr-3 text-[13px] text-card-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-semibold text-card-foreground" htmlFor="date-in">
                  Date & Time
                </label>
                <div className="relative mt-1.5 flex items-center gap-2 rounded-xl border border-border bg-card px-3 h-10 text-[13px] focus-within:border-primary/40">
                  <CalendarDays className="size-4 text-muted-foreground shrink-0" />
                  <input
                    id="date-in"
                    defaultValue="17 Aug, 2026"
                    className="w-24 bg-transparent font-medium text-card-foreground focus:outline-none"
                  />
                  <span className="text-border">|</span>
                  <input
                    id="time-in"
                    defaultValue="12:30 PM"
                    className="w-full bg-transparent font-medium text-card-foreground focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-semibold text-card-foreground" htmlFor="paid-by-select">
                  Paid By
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="paid-by-select"
                    className="h-10 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-[13px] font-medium text-muted-foreground focus:border-primary/40 focus:outline-none"
                  >
                    <option>Select who paid</option>
                    <option>Admin</option>
                    <option>Manager</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              <div>
                <span className="text-[13px] font-semibold text-card-foreground">
                  Payment Method
                </span>
                <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                  <button className="rounded-lg border border-success/40 bg-success-soft/60 py-1.5 text-[10px] font-semibold text-success">
                    Cash
                  </button>
                  <button className="rounded-lg border border-info/40 bg-info-soft/60 py-1.5 text-[10px] font-semibold text-info whitespace-nowrap">
                    Bank Transfer
                  </button>
                  <button className="rounded-lg border border-primary/30 bg-violet-soft py-1.5 text-[10px] font-semibold text-primary">
                    JazzCash
                  </button>
                  <button className="rounded-lg border border-success/40 bg-success-soft/60 py-1.5 text-[10px] font-semibold text-success">
                    Easypaisa
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[13px] font-semibold text-card-foreground" htmlFor="notes-in">
                  Notes <span className="text-muted-foreground font-normal">(Optional)</span>
                </label>
                <input
                  id="notes-in"
                  placeholder="Enter notes"
                  className="mt-1.5 h-10 w-full rounded-xl border border-border bg-card px-3 text-[13px] text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                />
              </div>

              <button className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand text-sm font-semibold text-primary-foreground shadow-card mt-2">
                Save Expense
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <h3 className="text-sm font-bold text-card-foreground mb-4">
              Expense Summary (This Month)
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-info-soft border border-info/20 text-info">
                    <Wallet className="size-4" />
                  </div>
                  <span className="text-[13px] font-semibold text-card-foreground">Total Expenses</span>
                </div>
                <span className="text-sm font-bold text-primary">Rs. 186,750</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-pink-50 border border-pink-200 text-pink-600">
                    <TrendingUp className="size-4" />
                  </div>
                  <span className="text-[13px] font-semibold text-card-foreground">Highest Expense</span>
                </div>
                <div className="text-right">
                  <span className="block text-sm font-bold text-primary">Rs. 45,000</span>
                  <span className="block text-[10px] text-muted-foreground font-medium">(Staff Salaries)</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-success-soft/70 border border-success/20 text-success">
                    <Banknote className="size-4" />
                  </div>
                  <span className="text-[13px] font-semibold text-card-foreground">Avg. Daily Expense</span>
                </div>
                <span className="text-sm font-bold text-primary">Rs. 6,225</span>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </DashboardLayout>
  );
}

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
} from "lucide-react";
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
import sidebarBumper from "@/assets/sidebar-bumper.jpg"; // Using for thumbnails if needed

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

const stats = [
  {
    label: "Total Tokens Sold",
    value: "12,458",
    delta: "+18% vs yesterday",
    icon: Ticket,
    tone: "violet",
  },
  {
    label: "Total Redeemed",
    value: "9,243",
    delta: "+22% this week",
    icon: CircleCheckBig,
    tone: "green",
  },
  {
    label: "Active Tokens",
    value: "3,215",
    delta: "+16% vs yesterday",
    icon: Clock,
    tone: "blue",
  },
  {
    label: "Total Revenue",
    value: "Rs. 186,870",
    delta: "+20% vs yesterday",
    icon: Ticket,
    tone: "orange",
  },
];

const tokensData = [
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
            Tokens
          </h1>
          <p className="underline-squiggle mt-2 text-lg font-semibold text-card-foreground">
            Token Management
          </p>
          <p className="mt-3 max-w-[20rem] text-sm leading-relaxed text-muted-foreground">
            Create, manage and track all ride tokens in real-time.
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
      <div className="grid gap-5 p-5 pt-4 xl:grid-cols-[minmax(0,1fr)_312px]">
        <div className="min-w-0 space-y-5">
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
                    <TrendingUp className={`size-5 ${t.delta}`} />
                  </div>
                </article>
              );
            })}
          </section>

          {/* Tokens Table */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-1 items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-warning-soft">
                  <Ticket className="size-5 text-warning" />
                </span>
                <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                  All Tokens
                </h2>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search by token ID or customer..."
                  aria-label="Search tokens"
                  className="h-10 w-[260px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                />
              </div>
              <button className="flex h-10 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card">
                <Plus className="size-4" /> New Token
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {["All Tokens", "Today", "This Week", "This Month"].map(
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
              <button className="ml-auto flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-card-foreground">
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
                  {tokensData.map((t) => (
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
                        {t.tokens}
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
                              : "inline-flex items-center rounded-lg border border-success/30 bg-success-soft/30 px-2.5 py-1 text-xs font-semibold text-success"
                          }
                        >
                          {t.status}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <button
                          aria-label={`Actions for ${t.id}`}
                          className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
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
                Showing 1 to 5 of 25 entries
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
                      <span className="font-semibold">TOK-250817-006</span> generated
                    </div>
                    <span className="text-muted-foreground">12:15 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <div className="flex items-center gap-1.5 text-success">
                      <span className="size-1.5 rounded-full bg-success" />
                      <span className="font-semibold">TOK-250817-007</span> redeemed
                    </div>
                    <span className="text-muted-foreground">12:10 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <div className="flex items-center gap-1.5 text-primary">
                      <span className="size-1.5 rounded-full bg-primary" />
                      <span className="font-semibold">TOK-250817-008</span> generated
                    </div>
                    <span className="text-muted-foreground">12:05 PM</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Right rail */}
        <aside className="space-y-5">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                  Create New Token
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Quick generate token
                </p>
              </div>
              <span className="flex size-10 items-center justify-center rounded-xl bg-warning-soft">
                <Ticket className="size-5 text-warning" />
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  className="text-sm font-semibold text-card-foreground"
                  htmlFor="cust-search"
                >
                  Customer
                </label>
                <div className="relative mt-2">
                  <input
                    id="cust-search"
                    placeholder="Search customer by name or phone..."
                    className="h-11 w-full rounded-xl border border-border bg-card px-3 pr-9 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                  />
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              <div>
                <label
                  className="text-sm font-semibold text-card-foreground"
                  htmlFor="ride-select"
                >
                  Ride / Attraction
                </label>
                <div className="relative mt-2">
                  <select
                    id="ride-select"
                    className="h-11 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-sm font-medium text-card-foreground focus:border-primary/40 focus:outline-none"
                  >
                    <option>Select ride / attraction</option>
                    <option>Bumper Cars</option>
                    <option>Spin Zone</option>
                    <option>VR Adventure</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <label className="text-sm font-semibold text-card-foreground">
                    Number of Tokens
                  </label>
                  <div className="mt-2 flex items-center overflow-hidden rounded-xl border border-border">
                    <button
                      aria-label="Decrease tokens"
                      className="flex size-11 items-center justify-center border-r border-border text-muted-foreground hover:bg-muted"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="flex-1 text-center text-base font-semibold text-card-foreground">
                      5
                    </span>
                    <button
                      aria-label="Increase tokens"
                      className="flex size-11 items-center justify-center border-l border-border text-muted-foreground hover:bg-muted"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                 <span className="text-sm font-semibold text-card-foreground">
                  Price per Token
                 </span>
                 <span className="text-sm font-semibold text-card-foreground">
                  Rs. 20
                 </span>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-sm font-semibold text-card-foreground">
                  Total Amount
                </span>
                <span className="text-xl font-extrabold text-primary">
                  Rs. 100
                </span>
              </div>

              <div>
                <span className="text-sm font-semibold text-card-foreground">
                  Payment Method
                </span>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  <button className="rounded-lg border border-success/40 bg-success-soft/60 py-2 text-xs font-semibold text-success">
                    Cash
                  </button>
                  <button className="rounded-lg border border-primary/30 bg-violet-soft py-2 text-xs font-semibold text-primary">
                    JazzCash
                  </button>
                  <button className="rounded-lg border border-success/40 bg-success-soft/60 py-2 text-xs font-semibold text-success">
                    Easypaisa
                  </button>
                  <button className="flex items-center justify-center gap-1 rounded-lg border border-info/40 bg-info-soft/60 py-2 text-xs font-semibold text-info">
                    <Landmark className="size-3.5" /> Bank
                  </button>
                </div>
              </div>

              <button className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand text-base font-semibold text-primary-foreground shadow-card mt-2">
                Generate Token
              </button>
            </div>
          </section>

          <section className="relative overflow-hidden rounded-2xl bg-brand-deep">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-deep via-brand-deep/70 to-transparent" />
            <div className="relative p-6 flex flex-col justify-center gap-2 min-h-[160px] border border-primary/20 rounded-2xl bg-gradient-to-br from-brand-deep to-primary/20">
               <h3 className="text-xl font-extrabold text-primary-foreground leading-tight">
                 More Fun<br />More Rides!
               </h3>
               <p className="text-xs text-sidebar-foreground/80 leading-relaxed max-w-[70%]">
                 Use tokens and enjoy all our exciting rides.
               </p>
               <div className="absolute right-2 bottom-4 rotate-[-15deg] opacity-80">
                  <Ticket className="size-16 text-warning" strokeWidth={1} style={{ filter: 'drop-shadow(0 0 8px var(--color-warning))' }} />
               </div>
            </div>
          </section>
        </aside>
      </div>
    </DashboardLayout>
  );
}

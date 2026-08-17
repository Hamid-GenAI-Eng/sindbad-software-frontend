import { createFileRoute } from "@tanstack/react-router";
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
} from "lucide-react";

import logo from "@/assets/sindbad-logo.png";
import heroPark from "@/assets/hero-park.jpg";
import sidebarBumper from "@/assets/sidebar-bumper.jpg";
import promoFun from "@/assets/promo-fun.jpg";
import avatarAdmin from "@/assets/avatar-admin.png";

export const Route = createFileRoute("/")({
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

const navItems: { label: string; icon: LucideIcon; active?: boolean }[] = [
  { label: "Dashboard", icon: Gauge },
  { label: "Tickets", icon: TicketCheck, active: true },
  { label: "Tokens", icon: Coins },
  { label: "Bands", icon: Wallet },
  { label: "Expenses", icon: Receipt },
  { label: "Reports", icon: LineChart },
  { label: "Customers", icon: Users },
  { label: "Park Rides", icon: LayoutGrid },
  { label: "Staff", icon: UserRound },
  { label: "Settings", icon: Settings },
];

const stats = [
  {
    label: "Today's Tickets",
    value: "1,246",
    delta: "+18% vs yesterday",
    icon: Ticket,
    tone: "violet",
  },
  {
    label: "Total Visitors",
    value: "4,892",
    delta: "+22% this week",
    icon: Users,
    tone: "green",
  },
  {
    label: "Revenue (Tickets)",
    value: "Rs. 248,600",
    delta: "+16% vs yesterday",
    icon: Sparkle,
    tone: "blue",
  },
  {
    label: "Avg. Ticket Price",
    value: "Rs. 200",
    delta: "No change",
    icon: TicketCheck,
    tone: "orange",
  },
] as const;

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

const tickets = [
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
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col bg-gradient-sidebar lg:flex">
          <div className="px-6 pt-6">
            <img
              src={logo}
              alt="Sindbad Daska logo"
              width={992}
              height={672}
              className="w-[168px]"
            />
          </div>

          <p className="mt-7 px-6 text-[11px] font-semibold tracking-[0.14em] text-sidebar-foreground/50">
            MAIN MENU
          </p>

          <nav className="mt-3 flex flex-col gap-1 px-3">
            {navItems.map(({ label, icon: Icon, active }) => (
              <a
                key={label}
                href="#"
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "flex items-center gap-3 rounded-xl bg-gold px-4 py-3 text-[15px] font-semibold text-sidebar-primary-foreground shadow-card"
                    : "flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium text-sidebar-foreground/85 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }
              >
                <Icon className="size-[19px]" strokeWidth={1.9} />
                {label}
              </a>
            ))}
          </nav>

          {/* Ambience image */}
          <div className="relative mt-6 flex-1 overflow-hidden">
            <img
              src={sidebarBumper}
              alt="Bumper cars ride at Sindbad Daska"
              loading="lazy"
              width={640}
              height={1024}
              className="absolute inset-0 size-full object-cover opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-brand-deep via-transparent to-brand-deep/90" />
          </div>

          {/* User */}
          <div className="relative z-10 m-3 flex items-center gap-3 rounded-2xl bg-brand-deep/70 px-3 py-3 backdrop-blur">
            <span className="relative">
              <img
                src={avatarAdmin}
                alt="Hamid Saifullah"
                loading="lazy"
                width={512}
                height={512}
                className="size-11 rounded-full bg-gold/30 object-cover"
              />
              <span className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-2 border-brand-deep bg-success" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-sidebar-foreground">
                Hamid Saifullah
              </span>
              <span className="block text-xs text-sidebar-foreground/60">Admin</span>
            </span>
            <ChevronDown className="size-4 text-sidebar-foreground/70" />
          </div>
        </aside>

        {/* Main shell */}
        <main className="min-w-0 flex-1 p-3 lg:py-4 lg:pl-1 lg:pr-4">
          <div className="overflow-hidden rounded-[26px] bg-card shadow-shell">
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
              <div className="absolute inset-0 flex flex-col justify-center px-8">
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
                <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex flex-1 items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-warning-soft">
                        <Ticket className="size-5 text-warning" />
                      </span>
                      <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                        All Tickets
                      </h2>
                    </div>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="search"
                        placeholder="Search ticket by ID or customer..."
                        aria-label="Search tickets"
                        className="h-10 w-[248px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                      />
                    </div>
                    <button className="flex h-10 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card">
                      <Plus className="size-4" /> New Ticket
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {["All Tickets", "Today", "This Week", "This Month"].map(
                      (tab, i) => (
                        <button
                          key={tab}
                          className={
                            i === 0
                              ? "rounded-xl bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground"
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
                        {tickets.map((t) => (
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
              </div>

              {/* Right rail */}
              <aside className="space-y-5">
                <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                        Quick Ticket
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Create New Entry Ticket
                      </p>
                    </div>
                    <span className="flex size-10 items-center justify-center rounded-xl bg-warning-soft">
                      <Ticket className="size-5 text-warning" />
                    </span>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-card-foreground">
                        Number of Tickets
                      </label>
                      <div className="mt-2 flex items-center overflow-hidden rounded-xl border border-border">
                        <button
                          aria-label="Decrease tickets"
                          className="flex size-11 items-center justify-center border-r border-border text-muted-foreground hover:bg-muted"
                        >
                          <Minus className="size-4" />
                        </button>
                        <span className="flex-1 text-center text-base font-semibold text-card-foreground">
                          2
                        </span>
                        <button
                          aria-label="Increase tickets"
                          className="flex size-11 items-center justify-center border-l border-border text-muted-foreground hover:bg-muted"
                        >
                          <Plus className="size-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        className="text-sm font-semibold text-card-foreground"
                        htmlFor="ticket-type"
                      >
                        Ticket Type
                      </label>
                      <div className="relative mt-2">
                        <select
                          id="ticket-type"
                          className="h-11 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-sm font-medium text-card-foreground focus:border-primary/40 focus:outline-none"
                        >
                          <option>General Entry</option>
                          <option>Family Package</option>
                          <option>Group Entry</option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      </div>
                    </div>

                    <div>
                      <label
                        className="text-sm font-semibold text-card-foreground"
                        htmlFor="cust-name"
                      >
                        Customer Name{" "}
                        <span className="font-normal text-muted-foreground">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="cust-name"
                        placeholder="Enter customer name"
                        className="mt-2 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        className="text-sm font-semibold text-card-foreground"
                        htmlFor="cust-phone"
                      >
                        Customer Phone{" "}
                        <span className="font-normal text-muted-foreground">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="cust-phone"
                        placeholder="03xx xxxxxx"
                        className="mt-2 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                      />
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

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-sm font-semibold text-card-foreground">
                        Total Amount
                      </span>
                      <span className="text-xl font-extrabold text-primary">
                        Rs. 400
                      </span>
                    </div>

                    <button className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand text-base font-semibold text-primary-foreground shadow-card">
                      <Ticket className="size-5" /> Generate Ticket
                    </button>
                  </div>
                </section>

                <section className="relative overflow-hidden rounded-2xl bg-brand-deep">
                  <img
                    src={promoFun}
                    alt="Illuminated carousel ride at night"
                    loading="lazy"
                    width={768}
                    height={512}
                    className="h-[168px] w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-deep via-brand-deep/70 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-center px-5">
                    <p className="text-base font-semibold text-sidebar-foreground">
                      Enjoy Sindbad
                    </p>
                    <p className="text-xl font-extrabold text-sidebar-foreground">
                      Unlimited Fun!
                    </p>
                  </div>
                </section>
              </aside>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

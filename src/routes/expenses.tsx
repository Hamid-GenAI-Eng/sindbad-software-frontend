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
  Banknote,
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
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState, useMemo, useEffect } from "react";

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

const categoryColors: Record<string, string> = {
  Utilities: "text-primary border-primary/25 bg-violet-soft",
  Salaries: "text-success border-success/30 bg-success-soft/70",
  Maintenance: "text-warning border-warning/30 bg-warning-soft/80",
  Supplies: "text-info border-info/30 bg-info-soft/70",
  Services: "text-primary border-primary/25 bg-violet-soft",
  Marketing: "text-pink-600 border-pink-200 bg-pink-50",
  Events: "text-success border-success/30 bg-success-soft/70",
};

const categoryChartColors: Record<string, string> = {
  Utilities: "#3b82f6",
  Salaries: "#22c55e",
  Maintenance: "#f97316",
  Supplies: "#06b6d4",
  Services: "#8b5cf6",
  Marketing: "#d946ef",
  Events: "#10b981",
};

const paymentTone: Record<string, string> = {
  Cash: "border-success/30 bg-success-soft/70 text-success",
  JazzCash: "border-primary/25 bg-violet-soft text-primary",
  Easypaisa: "border-success/30 bg-success-soft/70 text-success",
  "Bank Transfer": "border-info/30 bg-info-soft/70 text-info",
};

const dailyTrendData = [
  { name: "11 Aug", value: 5000 },
  { name: "12 Aug", value: 12000 },
  { name: "13 Aug", value: 8000 },
  { name: "14 Aug", value: 18000 },
  { name: "15 Aug", value: 10000 },
  { name: "16 Aug", value: 15000 },
  { name: "17 Aug", value: 14000 },
];

function formatYAxis(value: number) {
  if (value === 0) return "0";
  return `${value / 1000}K`;
}

function generateExpenseId() {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, "0");
  return `EXP-${year}${month}${day}-${random}`;
}

function ExpensesPage() {
  const [data, setData] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Form State
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("Utilities");
  const [formAmount, setFormAmount] = useState("");
  const [formPaidBy, setFormPaidBy] = useState("Admin");
  const [formPaymentMethod, setFormPaymentMethod] = useState("Cash");
  
  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem("sindbad-token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/expenses`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  const computedChartData = useMemo(() => {
    let totalAmount = 0;
    const catMap: Record<string, number> = {};
    const topExp: any[] = [];
    let highestExpense = { name: "N/A", amount: 0 };
    
    data.forEach(t => {
      const amt = t.amount || 0;
      totalAmount += amt;
      catMap[t.category] = (catMap[t.category] || 0) + amt;
      topExp.push({ name: t.expenseName, raw: amt, color: categoryChartColors[t.category] || "#8b5cf6" });
      
      if (amt > highestExpense.amount) {
        highestExpense = { name: t.expenseName, amount: amt };
      }
    });

    const categoryData = Object.entries(catMap).map(([name, value]) => ({
      name,
      value,
      percentage: totalAmount > 0 ? `${Math.round((value / totalAmount) * 100)}%` : "0%",
      amount: `(Rs. ${value.toLocaleString()})`,
      color: categoryChartColors[name] || "#8b5cf6"
    })).sort((a, b) => b.value - a.value).slice(0, 5);

    topExp.sort((a, b) => b.raw - a.raw);
    const top5Exp = topExp.slice(0, 5).map(e => ({
      ...e,
      value: `Rs. ${e.raw.toLocaleString()}`,
      max: topExp[0]?.raw || 50000
    }));

    const avgDailyExpense = data.length > 0 ? Math.round(totalAmount / 30) : 0; // Simplified average

    return { 
      categoryData, 
      top5Exp, 
      totalAmount: `Rs. ${totalAmount.toLocaleString()}`,
      highestExpenseAmount: `Rs. ${highestExpense.amount.toLocaleString()}`,
      highestExpenseName: highestExpense.name,
      avgDailyExpense: `Rs. ${avgDailyExpense.toLocaleString()}`
    };
  }, [data]);

  const computedStats = useMemo(() => {
    let total = 0;
    
    // Naive time period filtering for mockup
    // Ideally do proper date math with t.date
    let thisWeek = 0;
    let thisMonth = 0;
    
    data.forEach(t => {
      total += t.amount;
      thisWeek += t.amount; // simplified for now
      thisMonth += t.amount; // simplified for now
    });

    return [
      {
        label: "Total Expenses",
        value: `Rs. ${total.toLocaleString()}`,
        delta: "+14% vs yesterday",
        icon: Wallet,
        tone: "violet",
        trend: "up",
      },
      {
        label: "This Week",
        value: `Rs. ${thisWeek.toLocaleString()}`,
        delta: "-8% vs last week",
        icon: Wallet,
        tone: "green",
        trend: "down",
      },
      {
        label: "This Month",
        value: `Rs. ${thisMonth.toLocaleString()}`,
        delta: "+22% vs last month",
        icon: CalendarDays,
        tone: "blue",
        trend: "up",
      },
      {
        label: "This Year",
        value: `Rs. ${total.toLocaleString()}`,
        delta: "+18% vs last year",
        icon: Wallet,
        tone: "orange",
        trend: "up",
      },
    ];
  }, [data]);

  const filteredData = useMemo(() => {
    return data.filter(t => {
      const matchesSearch = t.expenseName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.expenseId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.category?.toLowerCase().includes(searchQuery.toLowerCase());
                            
      const matchesTab = activeTab === "All" ? true :
                         activeTab === "Today" ? true : true; // Simplify for now
                         
      return matchesSearch && matchesTab;
    });
  }, [data, searchQuery, activeTab]);

  const handleGenerate = async () => {
    if (!formName || !formAmount) return;
    setIsGenerating(true);
    
    try {
      const token = localStorage.getItem("sindbad-token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          expenseId: generateExpenseId(),
          expenseName: formName,
          category: formCategory,
          amount: parseFloat(formAmount),
          paidBy: formPaidBy,
          paymentMethod: formPaymentMethod,
          date: new Date()
        })
      });
      
      if (res.ok) {
        const newExpense = await res.json();
        setData([newExpense, ...data]);
        setIsModalOpen(false);
        setFormName("");
        setFormAmount("");
      }
    } catch (error) {
      console.error("Error creating expense:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this expense?")) return;
    
    try {
      const token = localStorage.getItem("sindbad-token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/expenses/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (res.ok) {
        setData(data.filter(t => t._id !== id));
      }
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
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
            Expenses
          </h1>
          <p className="underline-squiggle mt-2 text-lg font-semibold text-card-foreground">
            Expense Management
          </p>
          <p className="mt-3 max-w-[22rem] text-sm leading-relaxed text-muted-foreground">
            Track and manage all park expenses<br/>in real-time.
          </p>
        </div>
      </header>

      {/* Body */}
      <div className="p-5 pt-4 space-y-5">
        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {computedStats.map(({ label, value, delta, icon: Icon, tone, trend }) => {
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
        <section className="rounded-2xl border border-border bg-card p-5 shadow-card w-full">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-warning-soft">
                <Wallet className="size-5 text-warning" />
              </span>
              <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                All Expenses
              </h2>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search name or category..."
                  aria-label="Search expenses"
                  className="h-10 w-full sm:w-[300px] rounded-full border border-border bg-card pl-9 pr-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                />
              </div>
              <button onClick={() => setIsModalOpen(true)} className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-gradient-brand px-4 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
                <Plus className="size-4" /> Add Expense
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {["All", "Today", "This Week", "This Month"].map(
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
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-8 text-muted-foreground">
                      No expenses found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredData.map((t) => (
                    <tr key={t._id || t.id} className="border-t border-border">
                      <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-primary">
                        {t.expenseId || t.id}
                      </td>
                      <td className="px-3 py-4">
                        <span className="block whitespace-nowrap text-sm font-semibold text-card-foreground">
                          {t.expenseName}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={`inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-bold ${categoryColors[t.category] || "text-primary border-primary/25 bg-violet-soft"}`}
                        >
                          {t.category}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-card-foreground">
                        {typeof t.amount === 'number' ? `Rs. ${t.amount.toLocaleString()}` : t.amount}
                      </td>
                      <td className="px-3 py-4">
                        <span className="block whitespace-nowrap text-sm text-card-foreground">
                          {t.date ? new Date(t.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : ""}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {t.date ? new Date(t.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : t.time}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-sm font-semibold text-card-foreground">
                        {t.paidBy}
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={`inline-flex items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-bold ${paymentTone[t.paymentMethod] || "border-success/30 bg-success-soft/70 text-success"}`}
                        >
                          {t.paymentMethod}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-center">
                        <button
                          onClick={() => handleDelete(t._id)}
                          aria-label={`Delete ${t.expenseId || t.id}`}
                          className="flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-500 mx-auto"
                        >
                          <X className="size-4" />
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
        <div className="grid gap-5 lg:grid-cols-4">
          {/* Expenses by Category */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col">
            <h3 className="text-[13px] font-bold text-card-foreground">
              Expenses by Category
            </h3>
            <div className="mt-4 flex-1 flex items-center justify-between">
              <div className="w-[85px] h-[85px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={computedChartData.categoryData}
                      innerRadius={25}
                      outerRadius={40}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                    >
                      {computedChartData.categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3 flex-1">
                {computedChartData.categoryData.map((r, i) => (
                  <div key={r.name + i} className="flex justify-between items-center pr-4 text-[10px]">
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
              {computedChartData.top5Exp.map((exp, index) => (
                <div key={exp.name + index} className="flex items-center justify-between text-[10px] gap-2">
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

          {/* Expense Summary */}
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
                <span className="text-sm font-bold text-primary">{computedChartData.totalAmount}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-pink-50 border border-pink-200 text-pink-600">
                    <TrendingUp className="size-4" />
                  </div>
                  <span className="text-[13px] font-semibold text-card-foreground">Highest Expense</span>
                </div>
                <div className="text-right">
                  <span className="block text-sm font-bold text-primary">{computedChartData.highestExpenseAmount}</span>
                  <span className="block text-[10px] text-muted-foreground font-medium">({computedChartData.highestExpenseName})</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-success-soft/70 border border-success/20 text-success">
                    <Banknote className="size-4" />
                  </div>
                  <span className="text-[13px] font-semibold text-card-foreground">Avg. Daily Expense</span>
                </div>
                <span className="text-sm font-bold text-primary">{computedChartData.avgDailyExpense}</span>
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
                  <Wallet className="size-5 text-warning" />
                </span>
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                    Add New Expense
                  </h2>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors">
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[13px] font-semibold text-card-foreground">Expense Name</label>
                <input
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                  placeholder="e.g. Electric Bill"
                  className="mt-1.5 h-10 w-full rounded-xl border border-border bg-card px-3 text-[13px] text-card-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[13px] font-semibold text-card-foreground">Category</label>
                <div className="relative mt-1.5">
                  <select
                    value={formCategory}
                    onChange={e => setFormCategory(e.target.value)}
                    className="h-10 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-[13px] font-medium text-card-foreground focus:border-primary/40 focus:outline-none"
                  >
                    <option>Utilities</option>
                    <option>Salaries</option>
                    <option>Maintenance</option>
                    <option>Supplies</option>
                    <option>Services</option>
                    <option>Events</option>
                    <option>Marketing</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-semibold text-card-foreground">Amount</label>
                <div className="relative mt-1.5 flex items-center overflow-hidden rounded-xl border border-border bg-card focus-within:border-primary/40">
                  <span className="pl-3 pr-2 text-[13px] font-semibold text-card-foreground">
                    Rs.
                  </span>
                  <input
                    value={formAmount}
                    onChange={e => setFormAmount(e.target.value)}
                    placeholder="Enter amount"
                    type="number"
                    className="h-10 w-full bg-transparent pr-3 text-[13px] text-card-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-semibold text-card-foreground">Paid By</label>
                <div className="relative mt-1.5">
                  <select
                    value={formPaidBy}
                    onChange={e => setFormPaidBy(e.target.value)}
                    className="h-10 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-[13px] font-medium text-card-foreground focus:border-primary/40 focus:outline-none"
                  >
                    <option>Admin</option>
                    <option>Manager</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold shadow-card transition-all mt-2 ${
                  isGenerating ? "bg-success text-white" : "bg-gradient-brand text-primary-foreground hover:opacity-90"
                }`}
              >
                {isGenerating ? <><Check className="size-5" /> Saved!</> : <><Wallet className="size-4" /> Save Expense</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Coins,
  Gauge,
  LayoutGrid,
  LineChart,
  type LucideIcon,
  Receipt,
  Settings,
  Store,
  TicketCheck,
  UserRound,
  Users,
  Wallet,
  ChevronDown,
  Menu,
  X,
  ChevronLeft,
} from "lucide-react";
import { useState, useEffect, type ReactNode } from "react";

import logo from "@/assets/sindbad-logo.png";
import sidebarBumper from "@/assets/sidebar-bumper.jpg";
import avatarAdmin from "@/assets/avatar-admin.png";

const navItems: { label: string; icon: LucideIcon; path: string; subItems?: {label: string, path: string}[] }[] = [
  { label: "Dashboard", icon: Gauge, path: "/dashboard" },
  { 
    label: "Quick Sale", 
    icon: Store, 
    path: "/pos",
    subItems: [
      { label: "New Invoice", path: "/pos" },
      { label: "Manage Invoices", path: "/manage-invoices" }
    ]
  },
  { label: "Tickets", icon: TicketCheck, path: "/tickets" },
  { label: "Tokens", icon: Coins, path: "/tokens" },
  // { label: "Bands", icon: Wallet, path: "/bands" },
  { label: "Expenses", icon: Receipt, path: "/expenses" },
];

export function DashboardLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("sindbad-token");
    if (!token) {
      navigate({ to: "/" });
    }
  }, [navigate, location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("sindbad-token");
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="flex min-h-screen relative">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside 
          className={`
            fixed inset-y-0 left-0 z-50 shrink-0 flex-col bg-gradient-sidebar transition-all duration-300 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:flex lg:translate-x-0
            ${sidebarOpen ? "translate-x-0 flex w-[248px]" : "-translate-x-full hidden lg:flex"}
            ${desktopCollapsed ? "lg:w-[88px]" : "lg:w-[248px]"}
          `}
        >
          <div className="flex items-center justify-between px-6 pt-6 relative min-h-[50px]">
            {!desktopCollapsed && (
              <img
                src={logo}
                alt="Sindbad Daska logo"
                width={992}
                height={672}
                className="w-[168px] transition-all"
              />
            )}
            <button 
              className="lg:hidden text-sidebar-foreground absolute right-6" 
              onClick={() => setSidebarOpen(false)}
            >
              <X className="size-6" />
            </button>
            <button 
              onClick={() => setDesktopCollapsed(!desktopCollapsed)}
              className={`hidden lg:flex bg-white/10 hover:bg-white/20 p-1.5 rounded-lg text-sidebar-foreground hover:text-white transition-colors ${desktopCollapsed ? "mx-auto mt-2" : ""}`}
            >
              {desktopCollapsed ? <Menu className="size-5" /> : <ChevronLeft className="size-5" />}
            </button>
          </div>

          {!desktopCollapsed && (
            <div className="px-5 pt-8">
              <span className="text-xs font-semibold tracking-wider text-sidebar-foreground/60">
                MAIN MENU
              </span>
            </div>
          )}

          <nav className={`mt-4 flex-1 space-y-1.5 ${desktopCollapsed ? "px-2 pt-8" : "px-3"}`}>
            {navItems.map((item) => {
              const active = location.pathname === item.path || (item.subItems && item.subItems.some(sub => location.pathname === sub.path));
              return (
                <div key={item.label} className="group relative">
                  <Link
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center rounded-xl py-3 text-sm font-semibold transition-all ${
                      active
                        ? "bg-gradient-brand text-primary-foreground shadow-card"
                        : "text-sidebar-foreground hover:bg-white/10 hover:text-white"
                    } ${desktopCollapsed ? "justify-center px-0" : "gap-3 px-4"}`}
                    title={desktopCollapsed ? item.label : undefined}
                  >
                    <item.icon
                      className={`size-5 shrink-0 ${
                        active
                          ? "text-primary-foreground"
                          : "text-sidebar-foreground/80 group-hover:text-white"
                      }`}
                    />
                    {!desktopCollapsed && <span>{item.label}</span>}
                  </Link>

                  {/* Submenu Dropdown */}
                  {item.subItems && (
                    <div className={`absolute left-0 top-full mt-1 w-full bg-[#0a0514]/95 backdrop-blur-xl border border-white/10 rounded-xl p-1.5 shadow-2xl transition-all duration-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible origin-top scale-95 group-hover:scale-100 z-50 ${desktopCollapsed ? "left-full top-0 mt-0 ml-2 min-w-[160px] origin-left" : ""}`}>
                      <div className="flex flex-col gap-0.5">
                        {item.subItems.map(sub => {
                          const subActive = location.pathname === sub.path;
                          return (
                            <Link
                              key={sub.label}
                              to={sub.path}
                              onClick={() => setSidebarOpen(false)}
                              className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                                subActive 
                                  ? "bg-primary text-primary-foreground" 
                                  : "text-sidebar-foreground hover:bg-white/10 hover:text-white"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Promo */}
          {!desktopCollapsed && (
            <div className="px-5 py-6">
              <div className="relative overflow-hidden rounded-2xl bg-black shadow-card">
                <img
                  src={sidebarBumper}
                  alt="Bumper Cars"
                  width={800}
                  height={600}
                  className="h-[140px] w-full object-cover opacity-50 transition-opacity hover:opacity-60"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <span className="text-[11px] font-bold text-warning">
                    DROP TOWER
                  </span>
                  <span className="text-sm font-extrabold text-white">
                    Maintenance Due
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* User Profile */}
          <div className={`mt-auto relative group flex items-center border-t border-white/10 py-5 ${desktopCollapsed ? "justify-center px-0" : "gap-3 px-5"} cursor-pointer`}>
            <img
              src={avatarAdmin}
              alt="Hamid Saifullah"
              width={128}
              height={128}
              className="size-10 shrink-0 rounded-full border-2 border-primary/20 bg-muted object-cover relative z-10"
            />
            {!desktopCollapsed && (
              <>
                <span className="flex-1 overflow-hidden relative z-10">
                  <span className="truncate block text-sm font-bold text-white">
                    Hamid Saifullah
                  </span>
                  <span className="block text-xs text-sidebar-foreground/60">Admin</span>
                </span>
                <ChevronDown className="size-4 text-sidebar-foreground/70 shrink-0 relative z-10" />
              </>
            )}

            {/* Dropdown Menu */}
            <div className={`absolute bottom-full mb-3 origin-bottom-left rounded-2xl bg-[#0a0514]/95 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible scale-95 group-hover:scale-100 z-50 ${desktopCollapsed ? "left-4 min-w-[160px]" : "left-4 right-4"}`}>
              <div className="flex flex-col p-1.5 gap-0.5">
                <Link to="/settings" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-sidebar-foreground hover:bg-white/10 hover:text-white transition-colors">
                  <Settings className="size-4 text-primary" />
                  System Settings
                </Link>
                <div className="h-px bg-white/10 my-1 mx-2" />
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-sidebar-foreground hover:bg-red-500/20 hover:text-red-400 transition-colors text-left"
                >
                  <UserRound className="size-4 text-red-500/70" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main shell */}
        <main className="min-w-0 flex-1 p-0 sm:p-3 lg:py-4 lg:pl-1 lg:pr-4 flex flex-col h-screen">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between p-4 bg-background border-b border-border shrink-0">
             <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="flex size-10 items-center justify-center rounded-xl bg-card shadow-sm text-primary border border-border"
                >
                  <Menu className="size-5" />
                </button>
                <span className="font-bold text-foreground tracking-tight">Sindbad Daska</span>
             </div>
             <img src={avatarAdmin} className="size-9 rounded-full object-cover border border-border" alt="Admin" />
          </div>

          <div className="relative overflow-hidden sm:rounded-[26px] bg-card sm:shadow-shell flex-1 flex flex-col min-h-0 sm:min-h-[calc(100vh-1.5rem)] overflow-y-auto sm:overflow-hidden">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

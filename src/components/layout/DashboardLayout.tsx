import { Link, useLocation } from "@tanstack/react-router";
import {
  Coins,
  Gauge,
  LayoutGrid,
  LineChart,
  type LucideIcon,
  Receipt,
  Settings,
  TicketCheck,
  UserRound,
  Users,
  Wallet,
  ChevronDown,
  Menu,
  X,
  ChevronLeft,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import logo from "@/assets/sindbad-logo.png";
import sidebarBumper from "@/assets/sidebar-bumper.jpg";
import avatarAdmin from "@/assets/avatar-admin.png";

const navItems: { label: string; icon: LucideIcon; path: string }[] = [
  { label: "Dashboard", icon: Gauge, path: "/dashboard" },
  { label: "Tickets", icon: TicketCheck, path: "/tickets" },
  { label: "Tokens", icon: Coins, path: "/tokens" },
  { label: "Bands", icon: Wallet, path: "/bands" },
  { label: "Expenses", icon: Receipt, path: "/expenses" },
];

export function DashboardLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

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
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`group flex items-center rounded-xl py-3 text-sm font-semibold transition-all ${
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
          <div className={`mt-auto flex items-center border-t border-white/10 py-5 ${desktopCollapsed ? "justify-center px-0" : "gap-3 px-5"}`}>
            <img
              src={avatarAdmin}
              alt="Hamid Saifullah"
              width={128}
              height={128}
              className="size-10 shrink-0 rounded-full border-2 border-primary/20 bg-muted object-cover"
            />
            {!desktopCollapsed && (
              <>
                <span className="flex-1 overflow-hidden">
                  <span className="truncate block text-sm font-bold text-white">
                    Hamid Saifullah
                  </span>
                  <span className="block text-xs text-sidebar-foreground/60">Admin</span>
                </span>
                <ChevronDown className="size-4 text-sidebar-foreground/70 shrink-0" />
              </>
            )}
          </div>
        </aside>

        {/* Main shell */}
        <main className="min-w-0 flex-1 p-3 lg:py-4 lg:pl-1 lg:pr-4">
          <div className="relative overflow-hidden rounded-[26px] bg-card shadow-shell min-h-[calc(100vh-2rem)] flex flex-col">
            {/* Hamburger Button (only visible on mobile/tablet) */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="absolute left-4 top-4 z-20 flex size-10 items-center justify-center rounded-xl bg-card shadow-card lg:hidden text-primary border border-border"
            >
              <Menu className="size-5" />
            </button>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

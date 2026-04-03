"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Activity,
  FileText,
  Brain,
  CreditCard,
  ChevronLeft,
  LogOut,
  Search,
  Bell,
  Sparkles,
  Home,
  LogIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Loans", href: "/dashboard/loans", icon: CreditCard },
  { label: "Members", href: "/dashboard/members", icon: Users },
  { label: "Risk Engine", href: "/dashboard/risk-engine", icon: Brain },
  { label: "Monitoring", href: "/dashboard/monitoring", icon: Activity },
  { label: "Reports", href: "/dashboard/reports", icon: FileText },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen flex flex-col transition-all duration-300 hidden md:flex",
        "bg-[#1A2340]",
        collapsed ? "w-[72px]" : "w-[240px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-[72px] border-b border-[#243052]">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E8A020] to-[#C68510] flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/20">
          <Sparkles className="w-4.5 h-4.5 text-white" />
        </div>
        {!collapsed && (
          <div className="flex flex-col min-w-0">
            <span className="text-[15px] font-semibold text-white tracking-tight">SACCO AI</span>
            <span className="text-[11px] text-[#9CA3AF]">Fortune SACCO</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto sacco-scroll">
        {!collapsed && (
          <p className="sacco-label text-[10px] text-[#666666] px-3 mb-2">Menu</p>
        )}
        {navItems.map((item) => {
          const isActive =
            item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200",
                isActive
                  ? "bg-[#E8A020] text-white shadow-lg shadow-orange-500/25"
                  : "text-[#9CA3AF] hover:bg-[#243052] hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5 shrink-0", isActive && "text-white")} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom links: Landing & Login */}
      {!collapsed && (
        <div className="px-3 mb-1 space-y-1">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium text-[#9CA3AF] hover:bg-[#243052] hover:text-white transition-all duration-200"
          >
            <Home className="w-5 h-5 shrink-0" />
            <span>Landing</span>
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium text-[#9CA3AF] hover:bg-[#243052] hover:text-white transition-all duration-200"
          >
            <LogIn className="w-5 h-5 shrink-0" />
            <span>Login</span>
          </Link>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-10 mx-3 mb-2 rounded-lg text-[#666666] hover:bg-[#243052] hover:text-white transition-colors"
      >
        <ChevronLeft className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} />
      </button>

      {/* User */}
      {!collapsed && (
        <div className="flex items-center gap-3 px-4 py-4 mx-3 mb-3 rounded-xl bg-[#243052]">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E8A020] to-[#C68510] flex items-center justify-center shrink-0">
            <span className="text-xs font-semibold text-white">JO</span>
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[13px] font-medium text-white truncate">Jane Odhiambo</span>
            <span className="text-[11px] text-[#9CA3AF]">Loan Officer</span>
          </div>
          <LogOut className="w-4 h-4 text-[#666666] cursor-pointer hover:text-white transition-colors" />
        </div>
      )}
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E5E2D9] md:hidden safe-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.slice(0, 5).map((item) => {
          const isActive =
            item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl min-w-[48px] transition-colors",
                isActive
                  ? "text-[#E8A020]"
                  : "text-[#9CA3AF]"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive && "stroke-[2.5px]")} />
              <span className={cn("text-[10px] font-medium", isActive && "font-semibold")}>{item.label.split(" ")[0]}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function Topbar({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between h-[72px] px-0">
      <div>
        <h1 className="text-[20px] font-semibold text-[#1A1A1A]">{title}</h1>
        <p className="text-[13px] text-[#999999] mt-0.5">
          {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "2-digit", month: "long", year: "numeric" })}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          className="gap-2 text-[13px] border-[#E5E2D9] bg-white hover:bg-[#F8F7F2] rounded-xl h-10 px-4 shadow-sm"
        >
          <Search className="w-4 h-4 text-[#666666]" />
          <span className="hidden sm:inline">Search</span>
        </Button>
        <button className="relative w-10 h-10 rounded-xl bg-white border border-[#E5E2D9] flex items-center justify-center shadow-sm hover:bg-[#F8F7F2] transition-colors">
          <Bell className="w-4 h-4 text-[#666666]" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E8A020] text-white text-[10px] font-bold flex items-center justify-center">3</span>
        </button>
        <Button
          size="sm"
          className="gap-2 text-[13px] bg-[#1A2340] hover:bg-[#243052] text-white rounded-xl h-10 px-5 shadow-lg shadow-[#1A2340]/25 font-medium"
        >
          + New Application
        </Button>
      </div>
    </div>
  );
}

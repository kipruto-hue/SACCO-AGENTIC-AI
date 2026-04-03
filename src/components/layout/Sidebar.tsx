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
  ChevronRight,
  LogOut,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Loan Applications", href: "/loans", icon: CreditCard },
  { label: "Members", href: "/members", icon: Users },
  { label: "Risk Engine", href: "/risk-engine", icon: Brain },
  { label: "Monitoring", href: "/monitoring", icon: Activity },
  { label: "SASRA Reports", href: "/reports", icon: FileText },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-white border-r border-[rgba(0,0,0,0.10)] flex flex-col transition-all duration-200 hidden md:flex",
        collapsed ? "w-[64px]" : "w-[220px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-16 border-b border-[rgba(0,0,0,0.10)]">
        <div className="w-8 h-8 rounded-lg bg-[var(--color-sacco-blue)] flex items-center justify-center shrink-0">
          <ShieldCheck className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-medium text-[var(--color-sacco-text)] truncate">SACCO AI</span>
            <span className="text-[11px] text-[var(--color-sacco-text-caption)]">Fortune SACCO</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto sacco-scroll">
        {navItems.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors",
                isActive
                  ? "bg-[var(--color-sacco-blue-light)] text-[var(--color-sacco-blue)] border-l-[3px] border-[var(--color-sacco-blue)] pl-[7px]"
                  : "text-[var(--color-sacco-text-secondary)] hover:bg-[rgba(0,0,0,0.04)] hover:text-[var(--color-sacco-text)] border-l-[3px] border-transparent pl-[7px]"
              )}
            >
              <item.icon className="w-[18px] h-[18px] shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-8 border-t border-[rgba(0,0,0,0.10)] text-[var(--color-sacco-text-caption)] hover:text-[var(--color-sacco-text)] transition-colors"
      >
        <ChevronRight className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} />
      </button>

      {/* User */}
      {!collapsed && (
        <div className="flex items-center gap-2.5 px-4 py-3 border-t border-[rgba(0,0,0,0.10)]">
          <div className="w-8 h-8 rounded-full bg-[var(--color-sacco-blue-light)] flex items-center justify-center shrink-0">
            <span className="text-xs font-medium text-[var(--color-sacco-blue)]">JO</span>
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[13px] font-medium text-[var(--color-sacco-text)] truncate">Jane Odhiambo</span>
            <span className="text-[11px] text-[var(--color-sacco-text-caption)]">Loan Officer</span>
          </div>
          <LogOut className="w-4 h-4 text-[var(--color-sacco-text-caption)] cursor-pointer hover:text-[var(--color-sacco-text)]" />
        </div>
      )}
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[rgba(0,0,0,0.10)] md:hidden">
      <div className="flex items-center justify-around h-14 px-2">
        {navItems.slice(0, 5).map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg min-w-[48px]",
                isActive
                  ? "text-[var(--color-sacco-blue)]"
                  : "text-[var(--color-sacco-text-caption)]"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label.split(" ")[0]}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function Topbar({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between h-16 px-6 border-b border-[rgba(0,0,0,0.10)] bg-white md:border-b-0 md:px-0">
      <div>
        <h1 className="text-lg font-medium text-[var(--color-sacco-text)]">{title}</h1>
        <p className="text-[11px] text-[var(--color-sacco-text-caption)]">
          {new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
          {" "}· Fortune SACCO
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="gap-1.5 text-[13px] border-[rgba(0,0,0,0.10)] bg-white hover:bg-[rgba(0,0,0,0.04)]">
          <Search className="w-3.5 h-3.5" />
          Search
        </Button>
        <Button size="sm" className="gap-1.5 text-[13px] bg-[var(--color-sacco-blue)] hover:bg-[var(--color-sacco-blue)] text-white">
          + New Application
        </Button>
      </div>
    </div>
  );
}

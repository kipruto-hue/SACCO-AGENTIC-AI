"use client";

import React from "react";
import {
  CreditCard,
  Wallet,
  AlertTriangle,
  Bell,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Database,
  Brain,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { Sidebar, MobileNav, Topbar } from "@/components/layout/Sidebar";
import {
  mockDashboardMetrics,
  mockLoanApplications,
  mockAgentStatuses,
  mockAlerts,
  formatMoney,
  getInitials,
  getStatusColor,
  getStatusLabel,
} from "@/lib/mock-data";
import { formatDistanceToNow } from "date-fns";
import type { MonitoringAlert, AgentStatus } from "@/types";

// ─── Agent icon map ───
const agentIconMap: Record<string, React.ElementType> = {
  database: Database,
  brain: Brain,
  "shield-check": ShieldCheck,
  activity: Activity,
};

// ─── Tier ordering for alerts ───
const tierOrder: Record<string, number> = { red: 0, orange: 1, yellow: 2 };

// ─── Status badge with colored pill styling ───
function StatusBadge({ status }: { status: string }) {
  const color = getStatusColor(status);
  const label = getStatusLabel(status);

  return (
    <span
      className="sacco-badge"
      style={{
        color,
        background: `${color}14`,
      }}
    >
      {label}
    </span>
  );
}

// ─── Stat Metric Card ───
function StatCard({
  icon: Icon,
  iconBg,
  iconColor,
  label,
  value,
  trendValue,
  trendPositive,
}: {
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  label: string;
  value: string;
  trendValue: string;
  trendPositive: boolean;
}) {
  const TrendIcon = trendValue.startsWith("↑") ? TrendingUp : TrendingDown;

  return (
    <div className="sacco-card p-5">
      {/* Icon */}
      <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center mb-4`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>

      {/* Value */}
      <p className="text-2xl font-bold text-gray-900 tracking-tight">{value}</p>

      {/* Label + trend */}
      <div className="flex items-center justify-between mt-1.5">
        <span className="text-sm text-gray-500">{label}</span>
        <span
          className={`inline-flex items-center gap-0.5 text-[12px] font-medium px-2 py-0.5 rounded-full ${
            trendPositive
              ? "bg-green-50 text-green-600"
              : "bg-red-50 text-red-600"
          }`}
        >
          <TrendIcon className="w-3 h-3" />
          {trendValue.replace("↑ ", "").replace("↓ ", "")}
        </span>
      </div>
    </div>
  );
}

// ─── Agent Row ───
function AgentRow({ agent }: { agent: AgentStatus }) {
  const Icon = agentIconMap[agent.icon] || Activity;

  return (
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-purple-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-medium text-gray-900">{agent.name}</p>
        <p className="text-[12px] text-gray-400">{agent.sub_label}</p>
      </div>
      <span className="sacco-badge bg-green-50 text-green-600">Running</span>
    </div>
  );
}

// ─── Alert Row ───
function AlertRow({ alert }: { alert: MonitoringAlert }) {
  const isRed = alert.tier === "red";
  const borderColor = isRed ? "border-l-red-500" : "border-l-amber-500";
  const dotColor = isRed ? "bg-red-500" : "bg-amber-500";

  return (
    <div
      className={`border border-gray-100 border-l-[4px] ${borderColor} rounded-xl p-3`}
    >
      <div className="flex items-start gap-2.5">
        <span className={`w-2 h-2 rounded-full ${dotColor} mt-1.5 shrink-0`} />
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-medium text-gray-900 truncate">
            {alert.member_name}
          </p>
          <p className="text-[12px] text-gray-500 mt-0.5 leading-relaxed line-clamp-2">
            {alert.description}
          </p>
          <p className="text-[11px] text-gray-400 mt-1.5">
            {formatDistanceToNow(new Date(alert.triggered_at), { addSuffix: true })}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Main Dashboard ───
export default function DashboardPage() {
  const metrics = mockDashboardMetrics;

  // Sort alerts by tier (red first, then orange, then yellow) — unresolved only
  const sortedAlerts = [...mockAlerts]
    .filter((a) => !a.resolved)
    .sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier]);

  // Pending count
  const pendingCount = mockLoanApplications.filter(
    (l) => l.status === "PENDING"
  ).length;

  // Show top 3 unresolved alerts
  const displayAlerts = sortedAlerts.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Sidebar />
      <MobileNav />
      <main className="md:ml-[240px] pb-20 md:pb-6">
        <div className="p-6">
          <Topbar title="Overview" />

          {/* ═══ Row 1: 4 Stat Cards ═══ */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
            <StatCard
              icon={CreditCard}
              iconBg="bg-blue-50"
              iconColor="text-blue-500"
              label="Active Loans"
              value={metrics.active_loans.toLocaleString()}
              trendValue="↑ 12.5%"
              trendPositive={true}
            />
            <StatCard
              icon={Wallet}
              iconBg="bg-green-50"
              iconColor="text-green-500"
              label="Portfolio"
              value={`KES ${(metrics.portfolio_value / 1_000_000).toFixed(2)}M`}
              trendValue="↑ 8.3%"
              trendPositive={true}
            />
            <StatCard
              icon={AlertTriangle}
              iconBg="bg-amber-50"
              iconColor="text-amber-500"
              label="NPL Ratio"
              value={`${metrics.npl_ratio}%`}
              trendValue="↓ 1.1%"
              trendPositive={true}
            />
            <StatCard
              icon={Bell}
              iconBg="bg-red-50"
              iconColor="text-red-500"
              label="Active Alerts"
              value={metrics.total_alerts.toString()}
              trendValue="↓ 2"
              trendPositive={true}
            />
          </div>

          {/* ═══ Row 2: Loan Applications + Right Column ═══ */}
          <div className="grid lg:grid-cols-5 gap-5 mt-6">
            {/* ─── Loan Applications (col-span-3) ─── */}
            <div className="lg:col-span-3 sacco-card overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-3">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-[15px] font-semibold text-gray-900">
                    Loan Applications
                  </h2>
                  {pendingCount > 0 && (
                    <span className="sacco-badge bg-blue-50 text-blue-600">
                      {pendingCount} pending
                    </span>
                  )}
                </div>
                <button className="flex items-center gap-1 text-[13px] font-medium text-blue-500 hover:text-blue-600 transition-colors">
                  View all
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Loan rows */}
              <div className="max-h-[420px] overflow-y-auto sacco-scroll">
                {mockLoanApplications.map((loan) => {
                  const member = loan.member;
                  const initials = getInitials(
                    member.first_name,
                    member.last_name
                  );
                  const timeAgo = formatDistanceToNow(
                    new Date(loan.applied_at),
                    { addSuffix: true }
                  );

                  return (
                    <div
                      key={loan.id}
                      className="flex items-center gap-3.5 px-5 py-3.5 hover:bg-gray-50/60 transition-colors border-b border-gray-100 last:border-b-0 cursor-pointer"
                    >
                      {/* Avatar */}
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shrink-0 shadow-sm shadow-blue-500/20">
                        <span className="text-[12px] font-semibold text-white">
                          {initials}
                        </span>
                      </div>

                      {/* Name + meta */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium text-gray-900 truncate">
                          {member.first_name} {member.last_name}
                        </p>
                        <p className="text-[13px] text-gray-400 mt-0.5">
                          {loan.county} · {timeAgo}
                        </p>
                      </div>

                      {/* Amount + Status */}
                      <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                        <p className="text-[13px] font-semibold text-gray-900">
                          {formatMoney(loan.amount_requested)}
                        </p>
                        <StatusBadge status={loan.status} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ─── Right Column (col-span-2) ─── */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              {/* ─── AI Agents Card ─── */}
              <div className="sacco-card p-5">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-[15px] font-semibold text-gray-900">
                    AI Agents
                  </h2>
                  <span className="sacco-badge bg-green-50 text-green-600 gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                    All running
                  </span>
                </div>

                {/* Agent rows */}
                <div className="flex flex-col gap-3.5">
                  {mockAgentStatuses.map((agent) => (
                    <AgentRow key={agent.name} agent={agent} />
                  ))}
                </div>
              </div>

              {/* ─── Active Alerts Card ─── */}
              <div className="sacco-card p-5">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-[15px] font-semibold text-gray-900">
                      Active Alerts
                    </h2>
                    <span className="sacco-badge bg-red-50 text-red-600">
                      {sortedAlerts.length}
                    </span>
                  </div>
                  <button className="flex items-center gap-1 text-[13px] font-medium text-blue-500 hover:text-blue-600 transition-colors">
                    View all
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Alert rows */}
                <div className="flex flex-col gap-2.5">
                  {displayAlerts.map((alert) => (
                    <AlertRow key={alert.id} alert={alert} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

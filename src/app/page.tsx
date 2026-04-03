"use client";

import React from "react";
import {
  Database,
  Brain,
  ShieldCheck,
  Activity,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Bell,
  ArrowRight,
} from "lucide-react";
import { Sidebar, MobileNav, Topbar } from "@/components/layout/Sidebar";
import {
  mockDashboardMetrics,
  mockLoanApplications,
  mockAgentStatuses,
  mockAlerts,
  formatMoney,
  formatDate,
  formatDateTime,
  getInitials,
  getStatusColor,
  getStatusLabel,
} from "@/lib/mock-data";
import { formatDistanceToNow } from "date-fns";
import type { MonitoringAlert } from "@/types";

// ─── Icons map for agent statuses ───
const agentIconMap: Record<string, React.ElementType> = {
  database: Database,
  brain: Brain,
  "shield-check": ShieldCheck,
  activity: Activity,
};

// ─── Tier ordering for alerts ───
const tierOrder: Record<string, number> = { red: 0, orange: 1, yellow: 2 };

const tierStyles: Record<string, { border: string; dot: string; bg: string }> = {
  red: {
    border: "border-l-[var(--color-sacco-red)]",
    dot: "bg-[var(--color-sacco-red)]",
    bg: "bg-[var(--color-sacco-red-light)]",
  },
  orange: {
    border: "border-l-[var(--color-sacco-amber)]",
    dot: "bg-[var(--color-sacco-amber)]",
    bg: "bg-[var(--color-sacco-amber-light)]",
  },
  yellow: {
    border: "border-l-[var(--color-sacco-amber)]",
    dot: "bg-[var(--color-sacco-amber)]",
    bg: "bg-[var(--color-sacco-amber-light)]",
  },
};

// ─── Status badge helper ───
function StatusBadge({ status }: { status: string }) {
  const color = getStatusColor(status);
  const label = getStatusLabel(status);

  return (
    <span
      className="sacco-badge"
      style={{
        color,
        background: `${color}12`,
      }}
    >
      {label}
    </span>
  );
}

// ─── Agent status badge ───
function AgentStatusBadge({ status }: { status: string }) {
  if (status === "running") {
    return (
      <span
        className="sacco-badge"
        style={{
          color: "var(--color-sacco-green)",
          background: "var(--color-sacco-green-light)",
        }}
      >
        Running
      </span>
    );
  }
  if (status === "error") {
    return (
      <span
        className="sacco-badge"
        style={{
          color: "var(--color-sacco-red)",
          background: "var(--color-sacco-red-light)",
        }}
      >
        Error
      </span>
    );
  }
  return (
    <span
      className="sacco-badge"
      style={{
        color: "var(--color-sacco-text-caption)",
        background: "var(--color-sacco-bg)",
      }}
    >
      Stopped
    </span>
  );
}

// ─── Metric Card ───
function MetricCard({
  label,
  value,
  trend,
  trendLabel,
  trendPositive,
}: {
  label: string;
  value: string;
  trend: string;
  trendLabel: string;
  trendPositive: boolean;
}) {
  const TrendIcon = trend.startsWith("↑") ? TrendingUp : TrendingDown;
  const trendColor = trendPositive
    ? "var(--color-sacco-green)"
    : "var(--color-sacco-red)";

  return (
    <div className="bg-white rounded-xl p-4 border border-[rgba(0,0,0,0.10)]">
      <p className="sacco-label mb-1">{label}</p>
      <p className="text-xl font-semibold text-[var(--color-sacco-text)]">
        {value}
      </p>
      <div className="flex items-center gap-1 mt-1.5">
        <span
          className="inline-flex items-center gap-0.5 text-[12px] font-medium"
          style={{ color: trendColor }}
        >
          <TrendIcon className="w-3 h-3" />
          {trend}
        </span>
        <span className="text-[11px] text-[var(--color-sacco-text-caption)]">
          {trendLabel}
        </span>
      </div>
    </div>
  );
}

// ─── Alert Row ───
function AlertRow({ alert }: { alert: MonitoringAlert }) {
  const styles = tierStyles[alert.tier] || tierStyles.yellow;

  return (
    <div
      className={`border border-[rgba(0,0,0,0.10)] border-l-[3px] ${styles.border} rounded-lg p-3`}
    >
      <div className="flex items-start gap-2.5">
        <span
          className={`w-2 h-2 rounded-full ${styles.dot} mt-1.5 shrink-0`}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[13px] font-medium text-[var(--color-sacco-text)] truncate">
              {alert.member_name}
            </p>
            <span className="sacco-badge shrink-0" style={{
              color: alert.tier === "red" ? "var(--color-sacco-red)" : "var(--color-sacco-amber)",
              background: alert.tier === "red" ? "var(--color-sacco-red-light)" : "var(--color-sacco-amber-light)",
            }}>
              {alert.type}
            </span>
          </div>
          <p className="text-[12px] text-[var(--color-sacco-text-secondary)] mt-0.5 leading-relaxed line-clamp-2">
            {alert.description}
          </p>
          <p className="sacco-caption mt-1.5">
            {formatDateTime(alert.triggered_at)}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Main Dashboard ───
export default function DashboardPage() {
  const metrics = mockDashboardMetrics;

  // Sort alerts by tier (red first, then orange, then yellow)
  const sortedAlerts = [...mockAlerts]
    .filter((a) => !a.resolved)
    .sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier]);

  // Pending count for badge
  const pendingCount = mockLoanApplications.filter(
    (l) => l.status === "PENDING"
  ).length;

  // Show top 3 unresolved alerts
  const displayAlerts = sortedAlerts.slice(0, 3);

  return (
    <div className="min-h-screen bg-[var(--color-sacco-bg)]">
      <Sidebar />
      <MobileNav />
      <main className="md:ml-[220px] pb-20 md:pb-0">
        <div className="p-6">
          <Topbar title="Overview" />

          {/* ── Row 1: Metric Cards ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            <MetricCard
              label="Active Loans"
              value={metrics.active_loans.toLocaleString()}
              trend="↑ 12.5%"
              trendLabel="this month"
              trendPositive={true}
            />
            <MetricCard
              label="Portfolio"
              value={formatMoney(metrics.portfolio_value)}
              trend="↑ 8.3%"
              trendLabel="this month"
              trendPositive={true}
            />
            <MetricCard
              label="NPL Ratio"
              value={`${metrics.npl_ratio}%`}
              trend="↓ 1.1%"
              trendLabel="this month"
              trendPositive={true}
            />
            <MetricCard
              label="Active Alerts"
              value={metrics.total_alerts.toString()}
              trend="↓ 2"
              trendLabel="this week"
              trendPositive={true}
            />
          </div>

          {/* ── Row 2: Loan Applications + Right Panels ── */}
          <div className="grid lg:grid-cols-5 gap-4 mt-4">
            {/* ── Loan Applications ── */}
            <div className="lg:col-span-3 bg-white rounded-xl border border-[rgba(0,0,0,0.10)]">
              <div className="flex items-center justify-between p-4 pb-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-medium text-[var(--color-sacco-text)]">
                    Loan Applications
                  </h2>
                  {pendingCount > 0 && (
                    <span
                      className="sacco-badge"
                      style={{
                        color: "var(--color-sacco-amber)",
                        background: "var(--color-sacco-amber-light)",
                      }}
                    >
                      {pendingCount} pending
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-3 max-h-[400px] overflow-y-auto sacco-scroll">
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
                      onClick={() =>
                        console.log("Navigate to loan:", loan.id)
                      }
                      className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-[rgba(0,0,0,0.02)] transition-colors border-b border-[rgba(0,0,0,0.06)] last:border-b-0"
                    >
                      {/* Avatar */}
                      <div className="w-9 h-9 rounded-full bg-[var(--color-sacco-blue-light)] flex items-center justify-center shrink-0">
                        <span className="text-[12px] font-medium text-[var(--color-sacco-blue)]">
                          {initials}
                        </span>
                      </div>

                      {/* Name + meta */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium text-[var(--color-sacco-text)] truncate">
                          {member.first_name} {member.last_name}
                        </p>
                        <p className="sacco-caption">
                          {loan.county} · {timeAgo}
                        </p>
                      </div>

                      {/* Amount + Status */}
                      <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                        <p className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                          {formatMoney(loan.amount_requested)}
                        </p>
                        <StatusBadge status={loan.status} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* View all link */}
              <div className="p-3 border-t border-[rgba(0,0,0,0.06)]">
                <button
                  onClick={() => console.log("Navigate to all applications")}
                  className="flex items-center gap-1 text-[12px] font-medium text-[var(--color-sacco-blue)] hover:underline mx-auto"
                >
                  View all applications
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* ── Right Column ── */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {/* ── AI Agents ── */}
              <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)]">
                <div className="flex items-center justify-between p-4 pb-0">
                  <h2 className="text-sm font-medium text-[var(--color-sacco-text)]">
                    AI Agents
                  </h2>
                  <span
                    className="sacco-badge"
                    style={{
                      color: "var(--color-sacco-green)",
                      background: "var(--color-sacco-green-light)",
                    }}
                  >
                    All running
                  </span>
                </div>

                <div className="mt-3">
                  {mockAgentStatuses.map((agent, idx) => {
                    const Icon = agentIconMap[agent.icon] || Activity;
                    return (
                      <div
                        key={agent.name}
                        className="flex items-center gap-3 px-4 py-2.5 border-b border-[rgba(0,0,0,0.06)] last:border-b-0"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[var(--color-sacco-purple-light)] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[var(--color-sacco-purple)]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                            {agent.name}
                          </p>
                          <p className="sacco-caption">{agent.sub_label}</p>
                        </div>
                        <AgentStatusBadge status={agent.status} />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ── Active Alerts ── */}
              <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)]">
                <div className="flex items-center justify-between p-4 pb-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-medium text-[var(--color-sacco-text)]">
                      Active Alerts
                    </h2>
                    <span
                      className="sacco-badge"
                      style={{
                        color: "var(--color-sacco-red)",
                        background: "var(--color-sacco-red-light)",
                      }}
                    >
                      {sortedAlerts.length}
                    </span>
                  </div>
                  <button
                    onClick={() => console.log("Navigate to all alerts")}
                    className="text-[12px] font-medium text-[var(--color-sacco-blue)] hover:underline"
                  >
                    View all
                  </button>
                </div>

                <div className="mt-3 px-4 pb-4 flex flex-col gap-2.5">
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

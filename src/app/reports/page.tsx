"use client";

import React, { useState } from "react";
import {
  CreditCard,
  ArrowDownCircle,
  AlertTriangle,
  Droplets,
  Zap,
  Download,
  ChevronDown,
} from "lucide-react";
import { Sidebar, MobileNav, Topbar } from "@/components/layout/Sidebar";
import {
  mockSasraReport,
  mockDashboardMetrics,
  formatMoney,
  formatDateTime,
  getStatusColor,
  getStatusLabel,
} from "@/lib/mock-data";

// ─── Month options ───
const months = [
  { value: "2026-03", label: "Mar 2026" },
  { value: "2026-02", label: "Feb 2026" },
  { value: "2026-01", label: "Jan 2026" },
];

// ─── Agent color mapping ───
function getAgentColor(agent: string): string {
  switch (agent) {
    case "Orchestrator":
      return "var(--color-sacco-blue)";
    case "Compliance":
      return "var(--color-sacco-purple)";
    case "Monitoring":
      return "var(--color-sacco-green)";
    default:
      return "var(--color-sacco-text-secondary)";
  }
}

function getAgentBg(agent: string): string {
  switch (agent) {
    case "Orchestrator":
      return "var(--color-sacco-blue-light)";
    case "Compliance":
      return "var(--color-sacco-purple-light)";
    case "Monitoring":
      return "var(--color-sacco-green-light)";
    default:
      return "var(--color-sacco-bg)";
  }
}

// ─── Status Badge ───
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

// ─── Summary Card ───
function SummaryCard({
  icon: Icon,
  label,
  value,
  valueColor,
  iconBg,
  iconColor,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  valueColor?: string;
  iconBg?: string;
  iconColor?: string;
}) {
  return (
    <div className="bg-white rounded-xl p-4 border border-[rgba(0,0,0,0.10)]">
      <div className="flex items-start justify-between mb-3">
        <p className="sacco-label">{label}</p>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: iconBg || "var(--color-sacco-blue-light)",
          }}
        >
          <Icon
            className="w-4 h-4"
            style={{
              color: iconColor || "var(--color-sacco-blue)",
            }}
          />
        </div>
      </div>
      <p
        className="text-xl font-semibold"
        style={{
          color: valueColor || "var(--color-sacco-text)",
        }}
      >
        {value}
      </p>
    </div>
  );
}

// ─── Main Reports Page ───
export default function ReportsPage() {
  const [selectedMonth, setSelectedMonth] = useState("2026-03");
  const report = mockSasraReport;

  const nplIsHigh = report.npl_ratio > 5;
  const liquidityIsGood = report.liquidity_ratio >= 15;

  const selectedLabel =
    months.find((m) => m.value === selectedMonth)?.label || "Mar 2026";

  return (
    <div className="min-h-screen bg-[var(--color-sacco-bg)]">
      <Sidebar />
      <MobileNav />
      <main className="md:ml-[220px] pb-20 md:pb-0">
        <div className="p-6">
          <Topbar title="SASRA Reports" />

          {/* ── Month Selector ── */}
          <div className="flex items-center justify-between mt-6">
            <div>
              <h2 className="text-sm font-medium text-[var(--color-sacco-text)]">
                Monthly Report
              </h2>
              <p className="sacco-caption mt-0.5">
                Regulatory compliance summary for SASRA filing
              </p>
            </div>
            <div className="relative">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="appearance-none bg-white border border-[rgba(0,0,0,0.10)] rounded-lg px-3.5 py-2 pr-9 text-[13px] font-medium text-[var(--color-sacco-text)] cursor-pointer focus:outline-none focus:ring-1 focus:ring-[var(--color-sacco-blue)]"
              >
                {months.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[var(--color-sacco-text-caption)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* ── Summary Cards ── */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-5">
            <SummaryCard
              icon={CreditCard}
              label="Total Disbursed"
              value={formatMoney(mockDashboardMetrics.total_disbursed_month)}
              iconBg="var(--color-sacco-blue-light)"
              iconColor="var(--color-sacco-blue)"
            />
            <SummaryCard
              icon={ArrowDownCircle}
              label="Total Repaid"
              value={formatMoney(mockDashboardMetrics.total_repaid_month)}
              iconBg="var(--color-sacco-green-light)"
              iconColor="var(--color-sacco-green)"
            />
            <SummaryCard
              icon={AlertTriangle}
              label="NPL Ratio"
              value={`${report.npl_ratio}%`}
              valueColor={
                nplIsHigh
                  ? "var(--color-sacco-red)"
                  : "var(--color-sacco-green)"
              }
              iconBg={
                nplIsHigh
                  ? "var(--color-sacco-red-light)"
                  : "var(--color-sacco-amber-light)"
              }
              iconColor={
                nplIsHigh
                  ? "var(--color-sacco-red)"
                  : "var(--color-sacco-amber)"
              }
            />
            <SummaryCard
              icon={Droplets}
              label="Liquidity Ratio"
              value={`${report.liquidity_ratio}%`}
              valueColor={
                liquidityIsGood
                  ? "var(--color-sacco-green)"
                  : "var(--color-sacco-red)"
              }
              iconBg={
                liquidityIsGood
                  ? "var(--color-sacco-green-light)"
                  : "var(--color-sacco-amber-light)"
              }
              iconColor={
                liquidityIsGood
                  ? "var(--color-sacco-green)"
                  : "var(--color-sacco-amber)"
              }
            />
            <SummaryCard
              icon={Zap}
              label="STP Rate"
              value={`${report.stp_rate}%`}
              iconBg="var(--color-sacco-blue-light)"
              iconColor="var(--color-sacco-blue)"
            />
          </div>

          {/* ── Export Buttons ── */}
          <div className="flex items-center gap-3 mt-5">
            <button
              onClick={() => console.log("Export Excel for", selectedLabel)}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-[var(--color-sacco-text)] bg-white border border-[rgba(0,0,0,0.10)] rounded-lg hover:bg-[rgba(0,0,0,0.04)] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Excel
            </button>
            <button
              onClick={() => console.log("Export PDF for", selectedLabel)}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-[var(--color-sacco-text)] bg-white border border-[rgba(0,0,0,0.10)] rounded-lg hover:bg-[rgba(0,0,0,0.04)] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>

          {/* ── Audit Log Table ── */}
          <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] mt-5">
            <div className="p-5 pb-0">
              <h2 className="text-sm font-medium text-[var(--color-sacco-text)]">
                Audit Log
              </h2>
              <p className="sacco-caption mt-0.5">
                All automated agent decisions and actions for this period
              </p>
            </div>

            <div className="mt-4 max-h-[500px] overflow-y-auto sacco-scroll">
              <table className="w-full sacco-table">
                <thead>
                  <tr className="border-b border-[rgba(0,0,0,0.10)]">
                    <th className="text-left text-[12px] font-medium text-[var(--color-sacco-text-secondary)] uppercase tracking-wider px-5 py-3">
                      Timestamp
                    </th>
                    <th className="text-left text-[12px] font-medium text-[var(--color-sacco-text-secondary)] uppercase tracking-wider px-5 py-3">
                      Agent
                    </th>
                    <th className="text-left text-[12px] font-medium text-[var(--color-sacco-text-secondary)] uppercase tracking-wider px-5 py-3">
                      Action
                    </th>
                    <th className="text-left text-[12px] font-medium text-[var(--color-sacco-text-secondary)] uppercase tracking-wider px-5 py-3">
                      Member ID
                    </th>
                    <th className="text-left text-[12px] font-medium text-[var(--color-sacco-text-secondary)] uppercase tracking-wider px-5 py-3">
                      Decision
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {report.audit_log.map((entry, idx) => (
                    <tr
                      key={entry.id}
                      className="border-b-0"
                      style={
                        idx % 2 === 1
                          ? { background: "rgba(0,0,0,0.02)" }
                          : undefined
                      }
                    >
                      <td className="px-5 py-3 text-[13px] text-[var(--color-sacco-text-secondary)] whitespace-nowrap">
                        {formatDateTime(entry.timestamp)}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className="sacco-badge"
                          style={{
                            color: getAgentColor(entry.agent),
                            background: getAgentBg(entry.agent),
                          }}
                        >
                          {entry.agent}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-[13px] text-[var(--color-sacco-text)]">
                        {entry.action.replace(/_/g, " ")}
                      </td>
                      <td className="px-5 py-3 text-[13px] font-mono text-[var(--color-sacco-text-secondary)]">
                        {entry.member_id}
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge status={entry.decision} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Caption */}
            <div className="px-5 py-3 border-t border-[rgba(0,0,0,0.06)]">
              <p className="sacco-caption">
                Showing {report.audit_log.length} entries for {selectedLabel}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

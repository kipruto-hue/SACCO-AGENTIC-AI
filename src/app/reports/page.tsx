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
  getStatusLabel,
} from "@/lib/mock-data";

// ─── Month options ───
const months = [
  { value: "2026-03", label: "Mar 2026" },
  { value: "2026-02", label: "Feb 2026" },
  { value: "2026-01", label: "Jan 2026" },
];

// ─── Agent color mapping ───
function getAgentBadge(agent: string): string {
  switch (agent) {
    case "Orchestrator":
      return "bg-blue-50 text-blue-600";
    case "Compliance":
      return "bg-purple-50 text-purple-600";
    case "Monitoring":
      return "bg-green-50 text-green-600";
    default:
      return "bg-gray-50 text-gray-600";
  }
}

// ─── Status Badge ───
function StatusBadge({ status }: { status: string }) {
  let badgeClass = "bg-gray-50 text-gray-600";
  switch (status) {
    case "AUTO_APPROVED":
    case "APPROVED":
    case "DISBURSED":
    case "ACTIVE":
    case "REPAID":
      badgeClass = "bg-green-50 text-green-600";
      break;
    case "CONDITIONAL":
    case "ESCALATED":
    case "PENDING":
      badgeClass = "bg-amber-50 text-amber-600";
      break;
    case "REJECTED":
    case "DEFAULTED":
      badgeClass = "bg-red-50 text-red-600";
      break;
  }
  const label = getStatusLabel(status);
  return <span className={`sacco-badge ${badgeClass}`}>{label}</span>;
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
    <div className="min-h-screen bg-[#F3F4F6]">
      <Sidebar />
      <MobileNav />
      <main className="md:ml-[240px] pb-20 md:pb-6">
        <div className="p-6">
          <Topbar title="SASRA Reports" />

          {/* ── Month Selector ── */}
          <div className="flex items-center justify-between mt-6">
            <div>
              <h2 className="text-[15px] font-semibold text-[#111827]">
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
                className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2.5 pr-10 text-[13px] font-medium text-[#111827] cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm"
              >
                {months.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#9CA3AF] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* ── 5 Summary Cards ── */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
            {/* Total Disbursed */}
            <div className="sacco-card p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="sacco-label">Total Disbursed</p>
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-blue-500" />
                </div>
              </div>
              <p className="text-[20px] font-semibold text-[#111827] tracking-tight">
                {formatMoney(mockDashboardMetrics.total_disbursed_month)}
              </p>
            </div>

            {/* Total Repaid */}
            <div className="sacco-card p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="sacco-label">Total Repaid</p>
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <ArrowDownCircle className="w-4 h-4 text-green-500" />
                </div>
              </div>
              <p className="text-[20px] font-semibold text-[#111827] tracking-tight">
                {formatMoney(mockDashboardMetrics.total_repaid_month)}
              </p>
            </div>

            {/* NPL Ratio */}
            <div className="sacco-card p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="sacco-label">NPL Ratio</p>
                <div className={`w-8 h-8 rounded-lg ${nplIsHigh ? "bg-red-50" : "bg-green-50"} flex items-center justify-center`}>
                  <AlertTriangle className={`w-4 h-4 ${nplIsHigh ? "text-red-500" : "text-green-500"}`} />
                </div>
              </div>
              <p className={`text-[20px] font-semibold tracking-tight ${nplIsHigh ? "text-red-500" : "text-green-500"}`}>
                {report.npl_ratio}%
              </p>
              <p className={`sacco-caption mt-1 ${nplIsHigh ? "text-red-400" : "text-green-500"}`}>
                {nplIsHigh ? "Above threshold" : "Within threshold (≤5%)"}
              </p>
            </div>

            {/* Liquidity Ratio */}
            <div className="sacco-card p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="sacco-label">Liquidity Ratio</p>
                <div className={`w-8 h-8 rounded-lg ${liquidityIsGood ? "bg-green-50" : "bg-red-50"} flex items-center justify-center`}>
                  <Droplets className={`w-4 h-4 ${liquidityIsGood ? "text-green-500" : "text-red-500"}`} />
                </div>
              </div>
              <p className={`text-[20px] font-semibold tracking-tight ${liquidityIsGood ? "text-green-500" : "text-red-500"}`}>
                {report.liquidity_ratio}%
              </p>
              <p className={`sacco-caption mt-1 ${liquidityIsGood ? "text-green-500" : "text-red-400"}`}>
                {liquidityIsGood ? "Within threshold (≥15%)" : "Below threshold"}
              </p>
            </div>

            {/* STP Rate */}
            <div className="sacco-card p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="sacco-label">STP Rate</p>
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-blue-500" />
                </div>
              </div>
              <p className="text-[20px] font-semibold text-[#111827] tracking-tight">
                {report.stp_rate}%
              </p>
            </div>
          </div>

          {/* ── Export Buttons ── */}
          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={() => console.log("Export Excel for", selectedLabel)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-[#111827] bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#6B7280]" />
              Download Excel
            </button>
            <button
              onClick={() => console.log("Export PDF for", selectedLabel)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-[#111827] bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#6B7280]" />
              Download PDF
            </button>
          </div>

          {/* ── Audit Log Table ── */}
          <div className="sacco-card mt-6 p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-[15px] font-semibold text-[#111827]">
                  Audit Log
                </h2>
                <p className="sacco-caption mt-0.5">
                  All automated agent decisions and actions for this period
                </p>
              </div>
              <span className="sacco-badge bg-gray-50 text-gray-500">
                {report.audit_log.length} entries
              </span>
            </div>

            <div className="max-h-[500px] overflow-y-auto sacco-scroll">
              <table className="w-full sacco-table">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left sacco-label pb-3 px-4 font-medium">
                      Timestamp
                    </th>
                    <th className="text-left sacco-label pb-3 px-4 font-medium">
                      Agent
                    </th>
                    <th className="text-left sacco-label pb-3 px-4 font-medium">
                      Action
                    </th>
                    <th className="text-left sacco-label pb-3 px-4 font-medium">
                      Member ID
                    </th>
                    <th className="text-left sacco-label pb-3 px-4 font-medium">
                      Decision
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {report.audit_log.map((entry) => (
                    <tr key={entry.id}>
                      <td className="px-4 py-3.5 text-[13px] text-[#6B7280] whitespace-nowrap">
                        {formatDateTime(entry.timestamp)}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`sacco-badge ${getAgentBadge(entry.agent)}`}>
                          {entry.agent}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[13px] text-[#111827] capitalize">
                        {entry.action.replace(/_/g, " ")}
                      </td>
                      <td className="px-4 py-3.5 text-[13px] font-mono text-[#6B7280]">
                        {entry.member_id}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={entry.decision} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-4 border-t border-gray-100">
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

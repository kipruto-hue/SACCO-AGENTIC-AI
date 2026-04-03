"use client";

import React, { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  Mail,
  Calendar,
  Wallet,
  ShieldCheck,
  AlertTriangle,
  Clock,
  ChevronRight,
  User,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Sidebar, MobileNav, Topbar } from "@/components/layout/Sidebar";
import {
  mockMembers,
  mockMemberLoans,
  mockRiskHistory,
  mockAlerts,
  formatMoney,
  formatDate,
  getInitials,
  getStatusColor,
  getStatusLabel,
} from "@/lib/mock-data";
import type { Member, MemberLoan, MonitoringAlert } from "@/types";

/* ─── Helpers ─── */
function kycBadgeStyle(status: string): string {
  switch (status) {
    case "verified":
      return "bg-[var(--color-sacco-green-light)] text-[var(--color-sacco-green)]";
    case "pending":
      return "bg-[var(--color-sacco-amber-light)] text-[var(--color-sacco-amber)]";
    case "flagged":
      return "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]";
    default:
      return "bg-[var(--color-sacco-bg)] text-[var(--color-sacco-text-secondary)]";
  }
}

function riskPillStyle(score: number): string {
  if (score < 20) return "bg-[var(--color-sacco-green-light)] text-[var(--color-sacco-green)]";
  if (score < 35) return "bg-[var(--color-sacco-amber-light)] text-[var(--color-sacco-amber)]";
  return "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]";
}

function loanStatusBadgeStyle(status: string): string {
  switch (status) {
    case "ACTIVE":
    case "REPAID":
    case "AUTO_APPROVED":
    case "APPROVED":
    case "DISBURSED":
      return "bg-[var(--color-sacco-green-light)] text-[var(--color-sacco-green)]";
    case "ESCALATED":
    case "CONDITIONAL":
    case "PENDING":
      return "bg-[var(--color-sacco-amber-light)] text-[var(--color-sacco-amber)]";
    case "DEFAULTED":
    case "REJECTED":
      return "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]";
    default:
      return "bg-[var(--color-sacco-bg)] text-[var(--color-sacco-text-secondary)]";
  }
}

function alertTierStyle(tier: string): string {
  switch (tier) {
    case "red":
      return "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]";
    case "orange":
      return "bg-[var(--color-sacco-amber-light)] text-[var(--color-sacco-amber)]";
    case "yellow":
      return "bg-[var(--color-sacco-amber-light)] text-[var(--color-sacco-amber)]";
    default:
      return "bg-[var(--color-sacco-bg)] text-[var(--color-sacco-text-secondary)]";
  }
}

/* ─── Tab type ─── */
type TabKey = "loans" | "payments" | "risk" | "alerts";
const TABS: { key: TabKey; label: string }[] = [
  { key: "loans", label: "Loans" },
  { key: "payments", label: "Payments" },
  { key: "risk", label: "Risk History" },
  { key: "alerts", label: "Alerts" },
];

/* ─── Custom Tooltip for Chart ─── */
function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const score = payload[0]?.value ?? 0;
  return (
    <div className="bg-white border border-[rgba(0,0,0,0.10)] rounded-lg px-3 py-2">
      <p className="text-[11px] text-[var(--color-sacco-text-caption)]">{label}</p>
      <p className="text-[13px] font-medium text-[var(--color-sacco-text)]">
        Risk Score: {score}
      </p>
    </div>
  );
}

/* ─── Main Component ─── */
export default function MemberProfilePage() {
  const params = useParams();
  const memberId = params.id as string;
  const [activeTab, setActiveTab] = useState<TabKey>("loans");

  const member = useMemo(
    () => mockMembers.find((m) => m.id === memberId),
    [memberId]
  );

  const loans: MemberLoan[] = useMemo(
    () => mockMemberLoans[memberId] ?? [],
    [memberId]
  );

  const riskHistory = useMemo(
    () => mockRiskHistory[memberId] ?? [],
    [memberId]
  );

  const alerts: MonitoringAlert[] = useMemo(
    () => mockAlerts.filter((a) => a.member_id === memberId),
    [memberId]
  );

  if (!member) {
    return (
      <div className="min-h-screen bg-[var(--color-sacco-bg)]">
        <Sidebar />
        <MobileNav />
        <main className="md:ml-[220px] pb-20 md:pb-0">
          <div className="p-6">
            <Topbar title="Member Profile" />
            <div className="mt-12 flex flex-col items-center justify-center">
              <User className="w-12 h-12 text-[var(--color-sacco-text-caption)] mb-3" />
              <h2 className="text-lg font-medium text-[var(--color-sacco-text)]">
                Member not found
              </h2>
              <p className="text-[13px] text-[var(--color-sacco-text-secondary)] mt-1">
                No member exists with ID &quot;{memberId}&quot;
              </p>
              <Link
                href="/members"
                className="mt-4 text-[13px] font-medium text-[var(--color-sacco-blue)] hover:underline"
              >
                &larr; Back to Members
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-sacco-bg)]">
      <Sidebar />
      <MobileNav />

      <main className="md:ml-[220px] pb-20 md:pb-0">
        <div className="p-6">
          <Topbar title="Member Profile" />

          {/* Back link */}
          <Link
            href="/members"
            className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-sacco-blue)] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Members
          </Link>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ─── Left Column: Member Card ─── */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-5 border border-[rgba(0,0,0,0.10)]">
                {/* Avatar + Name */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-sacco-blue-light)] flex items-center justify-center mb-3">
                    <span className="text-[16px] font-medium text-[var(--color-sacco-blue)]">
                      {getInitials(member.first_name, member.last_name)}
                    </span>
                  </div>
                  <h2 className="text-[18px] font-medium text-[var(--color-sacco-text)]">
                    {member.first_name} {member.last_name}
                  </h2>
                  <p className="text-[13px] text-[var(--color-sacco-text-secondary)] font-mono mt-0.5">
                    {member.id}
                  </p>
                </div>

                {/* Contact Info */}
                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)] w-20 shrink-0">
                      ID
                    </span>
                    <span className="text-[13px] text-[var(--color-sacco-text)] font-mono">
                      {member.national_id}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 text-[var(--color-sacco-text-caption)] ml-[68px]" />
                    <span className="text-[13px] text-[var(--color-sacco-text)]">
                      {member.phone}
                    </span>
                  </div>
                  {member.email && (
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-3.5 h-3.5 text-[var(--color-sacco-text-caption)] ml-[68px]" />
                      <span className="text-[13px] text-[var(--color-sacco-text)] truncate">
                        {member.email}
                      </span>
                    </div>
                  )}
                </div>

                {/* Divider */}
                <div className="my-4 border-t border-[rgba(0,0,0,0.10)]" />

                {/* Details */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      Member Since
                    </span>
                    <span className="text-[13px] text-[var(--color-sacco-text)]">
                      {formatDate(member.member_since)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      Tenure
                    </span>
                    <span className="text-[13px] text-[var(--color-sacco-text)]">
                      {member.sacco_tenure_months} months
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      Shares
                    </span>
                    <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                      {formatMoney(member.shares_balance)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      SACCO Type
                    </span>
                    <span className="text-[13px] text-[var(--color-sacco-text)]">
                      {member.sacco_type === "fixed_deposit"
                        ? "Fixed Deposit"
                        : member.sacco_type.charAt(0).toUpperCase() +
                          member.sacco_type.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      County
                    </span>
                    <span className="text-[13px] text-[var(--color-sacco-text)]">
                      {member.county}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-4 border-t border-[rgba(0,0,0,0.10)]" />

                {/* KYC Status */}
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                    KYC Status
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-[2px] text-[12px] font-medium ${kycBadgeStyle(
                      member.kyc_status
                    )}`}
                  >
                    {member.kyc_status.charAt(0).toUpperCase() +
                      member.kyc_status.slice(1)}
                  </span>
                </div>

                {/* Risk Score */}
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                    Risk Score
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-[2px] text-[12px] font-medium ${riskPillStyle(
                        member.risk_score
                      )}`}
                    >
                      {member.risk_score}
                    </span>
                    <span className="text-[11px] text-[var(--color-sacco-text-caption)]">
                      {member.risk_tier}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ─── Right Column: Tabs ─── */}
            <div className="lg:col-span-2">
              {/* Tab buttons */}
              <div className="flex items-center gap-1 bg-white rounded-xl border border-[rgba(0,0,0,0.10)] p-1">
                {TABS.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex-1 px-4 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                      activeTab === tab.key
                        ? "bg-[var(--color-sacco-blue)] text-white"
                        : "text-[var(--color-sacco-text-secondary)] hover:text-[var(--color-sacco-text)] hover:bg-[rgba(0,0,0,0.04)]"
                    }`}
                  >
                    {tab.label}
                    {tab.key === "alerts" && alerts.length > 0 && (
                      <span
                        className={`ml-1.5 inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-medium ${
                          activeTab === tab.key
                            ? "bg-white/20 text-white"
                            : "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]"
                        }`}
                      >
                        {alerts.length}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="mt-4">
                {/* ─── Loans Tab ─── */}
                {activeTab === "loans" && (
                  <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] overflow-hidden">
                    {loans.length === 0 ? (
                      <div className="px-6 py-12 text-center">
                        <Wallet className="w-8 h-8 mx-auto mb-2 text-[var(--color-sacco-text-caption)]" />
                        <p className="text-[13px] text-[var(--color-sacco-text-secondary)]">
                          No loan history
                        </p>
                        <p className="text-[11px] text-[var(--color-sacco-text-caption)] mt-1">
                          This member has not taken any loans yet
                        </p>
                      </div>
                    ) : (
                      <div className="max-h-[500px] overflow-y-auto sacco-scroll">
                        <table className="w-full sacco-table">
                          <thead>
                            <tr className="border-b border-[rgba(0,0,0,0.10)]">
                              <th className="text-left px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                                Loan ID
                              </th>
                              <th className="text-left px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                                Purpose
                              </th>
                              <th className="text-right px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                                Amount
                              </th>
                              <th className="text-center px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                                Status
                              </th>
                              <th className="text-left px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                                Disbursed
                              </th>
                              <th className="text-right px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                                Progress
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {loans.map((loan) => (
                              <tr
                                key={loan.id}
                                className="border-b-0 hover:bg-[rgba(0,0,0,0.02)] transition-colors"
                              >
                                <td className="px-4 py-3">
                                  <span className="text-[13px] font-mono text-[var(--color-sacco-blue)]">
                                    {loan.id}
                                  </span>
                                </td>
                                <td className="px-4 py-3">
                                  <span className="text-[13px] text-[var(--color-sacco-text)]">
                                    {loan.purpose}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                                    {formatMoney(loan.amount)}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-center">
                                  <span
                                    className={`inline-flex items-center rounded-full px-2.5 py-[2px] text-[11px] font-medium ${loanStatusBadgeStyle(
                                      loan.status
                                    )}`}
                                  >
                                    {getStatusLabel(loan.status)}
                                  </span>
                                </td>
                                <td className="px-4 py-3">
                                  <span className="text-[13px] text-[var(--color-sacco-text-secondary)]">
                                    {formatDate(loan.disbursed_at)}
                                  </span>
                                </td>
                                <td className="px-4 py-3">
                                  <div className="flex items-center justify-end gap-2">
                                    <div className="w-20 h-1.5 rounded-full bg-[var(--color-sacco-bg)] overflow-hidden">
                                      <div
                                        className="h-full rounded-full transition-all"
                                        style={{
                                          width: `${loan.repayment_progress}%`,
                                          backgroundColor:
                                            loan.repayment_progress === 100
                                              ? "var(--color-sacco-green)"
                                              : loan.repayment_progress > 50
                                                ? "var(--color-sacco-blue)"
                                                : "var(--color-sacco-amber)",
                                        }}
                                      />
                                    </div>
                                    <span className="text-[11px] text-[var(--color-sacco-text-caption)] w-8 text-right">
                                      {loan.repayment_progress}%
                                    </span>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {/* ─── Payments Tab ─── */}
                {activeTab === "payments" && (
                  <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] px-6 py-12 text-center">
                    <Clock className="w-8 h-8 mx-auto mb-2 text-[var(--color-sacco-text-caption)]" />
                    <p className="text-[14px] font-medium text-[var(--color-sacco-text)]">
                      Repayment schedule
                    </p>
                    <p className="text-[13px] text-[var(--color-sacco-text-secondary)] mt-1">
                      Coming soon — detailed payment history and upcoming instalments
                    </p>
                  </div>
                )}

                {/* ─── Risk History Tab ─── */}
                {activeTab === "risk" && (
                  <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-[14px] font-medium text-[var(--color-sacco-text)]">
                          Risk Score Trend
                        </h3>
                        <p className="text-[11px] text-[var(--color-sacco-text-caption)] mt-0.5">
                          Monthly risk score over the past 7 months
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-[var(--color-sacco-amber)]" />
                          <span className="text-[11px] text-[var(--color-sacco-text-caption)]">
                            Medium (20)
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-[var(--color-sacco-red)]" />
                          <span className="text-[11px] text-[var(--color-sacco-text-caption)]">
                            High (35)
                          </span>
                        </div>
                      </div>
                    </div>

                    {riskHistory.length === 0 ? (
                      <div className="h-64 flex items-center justify-center">
                        <div className="text-center">
                          <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-[var(--color-sacco-text-caption)]" />
                          <p className="text-[13px] text-[var(--color-sacco-text-secondary)]">
                            No risk history available
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart
                            data={riskHistory}
                            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                          >
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="rgba(0,0,0,0.06)"
                            />
                            <XAxis
                              dataKey="date"
                              tick={{
                                fontSize: 11,
                                fill: "var(--color-sacco-text-caption)",
                              }}
                              axisLine={{
                                stroke: "rgba(0,0,0,0.10)",
                              }}
                              tickLine={false}
                            />
                            <YAxis
                              domain={[0, 100]}
                              tick={{
                                fontSize: 11,
                                fill: "var(--color-sacco-text-caption)",
                              }}
                              axisLine={{
                                stroke: "rgba(0,0,0,0.10)",
                              }}
                              tickLine={false}
                            />
                            <Tooltip content={<ChartTooltip />} />
                            <ReferenceLine
                              y={20}
                              stroke="var(--color-sacco-amber)"
                              strokeDasharray="6 4"
                              strokeWidth={1}
                            />
                            <ReferenceLine
                              y={35}
                              stroke="var(--color-sacco-red)"
                              strokeDasharray="6 4"
                              strokeWidth={1}
                            />
                            <Line
                              type="monotone"
                              dataKey="risk_score"
                              stroke="var(--color-sacco-blue)"
                              strokeWidth={2}
                              dot={{
                                r: 4,
                                fill: "white",
                                stroke: "var(--color-sacco-blue)",
                                strokeWidth: 2,
                              }}
                              activeDot={{
                                r: 5,
                                fill: "var(--color-sacco-blue)",
                                stroke: "white",
                                strokeWidth: 2,
                              }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </div>
                )}

                {/* ─── Alerts Tab ─── */}
                {activeTab === "alerts" && (
                  <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] overflow-hidden">
                    {alerts.length === 0 ? (
                      <div className="px-6 py-12 text-center">
                        <ShieldCheck className="w-8 h-8 mx-auto mb-2 text-[var(--color-sacco-green)]" />
                        <p className="text-[13px] text-[var(--color-sacco-text-secondary)]">
                          No alerts for this member
                        </p>
                        <p className="text-[11px] text-[var(--color-sacco-text-caption)] mt-1">
                          All clear — no monitoring alerts have been triggered
                        </p>
                      </div>
                    ) : (
                      <div className="max-h-[500px] overflow-y-auto sacco-scroll">
                        {alerts.map((alert) => (
                          <div
                            key={alert.id}
                            className="px-5 py-4 border-b border-[rgba(0,0,0,0.06)] last:border-b-0"
                          >
                            <div className="flex items-start gap-3">
                              {/* Left border indicator */}
                              <div
                                className="w-1 self-stretch rounded-full shrink-0"
                                style={{
                                  backgroundColor:
                                    alert.tier === "red"
                                      ? "var(--color-sacco-red)"
                                      : alert.tier === "orange"
                                        ? "var(--color-sacco-amber)"
                                        : "#E5C54D",
                                }}
                              />

                              <div className="flex-1 min-w-0">
                                {/* Header row */}
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span
                                    className={`inline-flex items-center rounded-full px-2 py-[2px] text-[11px] font-medium ${alertTierStyle(
                                      alert.tier
                                    )}`}
                                  >
                                    {alert.tier.toUpperCase()}
                                  </span>
                                  <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                                    {alert.type}
                                  </span>
                                </div>

                                {/* Description */}
                                <p className="text-[13px] text-[var(--color-sacco-text-secondary)] mt-1.5 leading-relaxed">
                                  {alert.description}
                                </p>

                                {/* Auto action */}
                                <div className="mt-2 flex items-start gap-1.5">
                                  <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-caption)] shrink-0">
                                    Action:
                                  </span>
                                  <span className="text-[11px] text-[var(--color-sacco-text-secondary)]">
                                    {alert.auto_action_taken}
                                  </span>
                                </div>

                                {/* Date */}
                                <p className="text-[11px] text-[var(--color-sacco-text-caption)] mt-2">
                                  {formatDate(alert.triggered_at)}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

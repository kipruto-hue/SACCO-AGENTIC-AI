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
  User,
  CircleDollarSign,
  CreditCard,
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
  getStatusLabel,
} from "@/lib/mock-data";
import type { MemberLoan, MonitoringAlert } from "@/types";

/* ─── Helpers ─── */
function formatSaccoType(t: string): string {
  return t === "fixed_deposit"
    ? "Fixed Deposit"
    : t.charAt(0).toUpperCase() + t.slice(1);
}

function kycBadgeClasses(status: string): string {
  switch (status) {
    case "verified":
      return "bg-green-50 text-green-600";
    case "pending":
      return "bg-amber-50 text-amber-600";
    case "flagged":
      return "bg-red-50 text-red-600";
    default:
      return "bg-gray-50 text-gray-500";
  }
}

function riskPillClasses(score: number): string {
  if (score < 20) return "bg-green-50 text-green-600";
  if (score < 35) return "bg-amber-50 text-amber-600";
  return "bg-red-50 text-red-600";
}

function loanStatusBadgeClasses(status: string): string {
  switch (status) {
    case "ACTIVE":
    case "REPAID":
    case "AUTO_APPROVED":
    case "APPROVED":
    case "DISBURSED":
      return "bg-green-50 text-green-600";
    case "ESCALATED":
    case "CONDITIONAL":
    case "PENDING":
      return "bg-amber-50 text-amber-600";
    case "DEFAULTED":
    case "REJECTED":
      return "bg-red-50 text-red-600";
    default:
      return "bg-gray-50 text-gray-500";
  }
}

function alertTierClasses(tier: string): string {
  switch (tier) {
    case "red":
      return "bg-red-50 text-red-600";
    case "orange":
      return "bg-amber-50 text-amber-600";
    case "yellow":
      return "bg-yellow-50 text-yellow-600";
    default:
      return "bg-gray-50 text-gray-500";
  }
}

function alertTierBarColor(tier: string): string {
  switch (tier) {
    case "red":
      return "bg-red-500";
    case "orange":
      return "bg-amber-500";
    case "yellow":
      return "bg-yellow-500";
    default:
      return "bg-gray-400";
  }
}

/* ─── Tab type ─── */
type TabKey = "loans" | "payments" | "risk" | "alerts";
const TABS: { key: TabKey; label: string; icon: React.ElementType }[] = [
  { key: "loans", label: "Loans", icon: CreditCard },
  { key: "payments", label: "Payments", icon: CircleDollarSign },
  { key: "risk", label: "Risk History", icon: AlertTriangle },
  { key: "alerts", label: "Alerts", icon: ShieldCheck },
];

/* ─── Custom Tooltip for Chart ─── */
function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const score = payload[0]?.value ?? 0;
  let colorClass = "text-green-600";
  if (score >= 35) colorClass = "text-red-600";
  else if (score >= 20) colorClass = "text-amber-600";

  return (
    <div className="bg-white rounded-xl shadow-lg shadow-black/10 border border-gray-100 px-4 py-3">
      <p className="text-[12px] text-[#9CA3AF] mb-1">{label}</p>
      <p className="text-[15px] font-semibold text-[#111827]">
        Risk Score: <span className={colorClass}>{score}</span>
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
      <div className="min-h-screen bg-[#F3F4F6]">
        <Sidebar />
        <MobileNav />
        <main className="md:ml-[240px] pb-20 md:pb-6">
          <div className="p-6">
            <Topbar title="Member Profile" />
            <div className="mt-16 flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <User className="w-8 h-8 text-[#9CA3AF]" />
              </div>
              <h2 className="text-[18px] font-semibold text-[#111827]">
                Member not found
              </h2>
              <p className="text-[14px] text-[#6B7280] mt-1.5">
                No member exists with ID &quot;{memberId}&quot;
              </p>
              <Link
                href="/members"
                className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-blue-500 hover:text-blue-600 transition-colors"
              >
                ← Back to Members
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Sidebar />
      <MobileNav />

      <main className="md:ml-[240px] pb-20 md:pb-6">
        <div className="p-6">
          <Topbar title="Member Profile" />

          {/* Back link */}
          <Link
            href="/members"
            className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-blue-500 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Members
          </Link>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ─── Left Column: Member Card ─── */}
            <div className="lg:col-span-1">
              <div className="sacco-card p-6">
                {/* Avatar + Name */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 mb-4">
                    <span className="text-[18px] font-bold text-white">
                      {getInitials(member.first_name, member.last_name)}
                    </span>
                  </div>
                  <h2 className="text-[18px] font-semibold text-[#111827]">
                    {member.first_name} {member.last_name}
                  </h2>
                  <p className="text-[13px] text-[#6B7280] font-mono mt-1">
                    {member.id}
                  </p>
                </div>

                {/* Contact Info */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                      <User className="w-3.5 h-3.5 text-[#6B7280]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#9CA3AF] uppercase tracking-wider font-medium">National ID</p>
                      <p className="text-[14px] text-[#111827] font-mono">{member.national_id}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                      <Phone className="w-3.5 h-3.5 text-[#6B7280]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#9CA3AF] uppercase tracking-wider font-medium">Phone</p>
                      <p className="text-[14px] text-[#111827]">{member.phone}</p>
                    </div>
                  </div>
                  {member.email && (
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                        <Mail className="w-3.5 h-3.5 text-[#6B7280]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#9CA3AF] uppercase tracking-wider font-medium">Email</p>
                        <p className="text-[14px] text-[#111827] truncate">{member.email}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-100 my-5" />

                {/* Details */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#9CA3AF]" />
                      <span className="text-[13px] text-[#6B7280]">Member Since</span>
                    </div>
                    <span className="text-[13px] font-medium text-[#111827]">
                      {formatDate(member.member_since)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#6B7280]">Tenure</span>
                    <span className="text-[13px] font-medium text-[#111827]">
                      {member.sacco_tenure_months} months
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#6B7280]">Shares</span>
                    <span className="text-[13px] font-semibold text-[#111827]">
                      {formatMoney(member.shares_balance)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#6B7280]">SACCO Type</span>
                    <span className="text-[13px] font-medium text-[#111827]">
                      {formatSaccoType(member.sacco_type)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#6B7280]">County</span>
                    <span className="text-[13px] font-medium text-[#111827]">
                      {member.county}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-100 my-5" />

                {/* KYC + Risk badges */}
                <div className="flex items-center gap-3">
                  <span className="text-[13px] text-[#6B7280]">KYC</span>
                  <span
                    className={`inline-flex items-center rounded-lg px-3 py-1 text-[12px] font-semibold capitalize ${kycBadgeClasses(member.kyc_status)}`}
                  >
                    {member.kyc_status}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <span className="text-[13px] text-[#6B7280]">Risk</span>
                  <span
                    className={`inline-flex items-center rounded-lg px-3 py-1 text-[12px] font-semibold ${riskPillClasses(member.risk_score)}`}
                  >
                    {member.risk_score} — {member.risk_tier}
                  </span>
                </div>
              </div>
            </div>

            {/* ─── Right Column: Tabbed Content ─── */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="flex items-center gap-0 border-b border-gray-200 mb-6">
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`flex items-center gap-2 px-5 py-3 text-[14px] font-medium transition-colors relative ${
                        isActive
                          ? "text-blue-500"
                          : "text-[#6B7280] hover:text-[#111827]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                      {tab.key === "alerts" && alerts.length > 0 && (
                        <span
                          className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-bold ${
                            isActive
                              ? "bg-blue-50 text-blue-600"
                              : "bg-red-50 text-red-500"
                          }`}
                        >
                          {alerts.length}
                        </span>
                      )}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div>
                {/* ─── Loans Tab ─── */}
                {activeTab === "loans" && (
                  <div className="sacco-card overflow-hidden">
                    {loans.length === 0 ? (
                      <div className="px-6 py-16 text-center">
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                          <Wallet className="w-6 h-6 text-[#9CA3AF]" />
                        </div>
                        <p className="text-[14px] font-medium text-[#6B7280]">
                          No loan history
                        </p>
                        <p className="text-[13px] text-[#9CA3AF] mt-1">
                          This member has not taken any loans yet
                        </p>
                      </div>
                    ) : (
                      <div className="max-h-[500px] overflow-y-auto sacco-scroll">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-gray-100">
                              <th className="text-left px-5 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                                Loan ID
                              </th>
                              <th className="text-right px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                                Amount
                              </th>
                              <th className="text-left px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                                Purpose
                              </th>
                              <th className="text-center px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                                Status
                              </th>
                              <th className="text-left px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                                Date
                              </th>
                              <th className="text-right px-5 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                                Progress
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {loans.map((loan) => (
                              <tr
                                key={loan.id}
                                className="border-b border-gray-50 last:border-b-0 hover:bg-gray-50 transition-colors"
                              >
                                <td className="px-5 py-3.5">
                                  <span className="text-[13px] font-medium font-mono text-blue-500">
                                    {loan.id}
                                  </span>
                                </td>
                                <td className="px-4 py-3.5 text-right">
                                  <span className="text-[13px] font-semibold text-[#111827]">
                                    {formatMoney(loan.amount)}
                                  </span>
                                </td>
                                <td className="px-4 py-3.5">
                                  <span className="text-[13px] text-[#6B7280]">
                                    {loan.purpose}
                                  </span>
                                </td>
                                <td className="px-4 py-3.5 text-center">
                                  <span
                                    className={`inline-flex items-center rounded-lg px-2.5 py-1 text-[11px] font-semibold ${loanStatusBadgeClasses(loan.status)}`}
                                  >
                                    {getStatusLabel(loan.status)}
                                  </span>
                                </td>
                                <td className="px-4 py-3.5">
                                  <span className="text-[13px] text-[#9CA3AF]">
                                    {formatDate(loan.disbursed_at)}
                                  </span>
                                </td>
                                <td className="px-5 py-3.5">
                                  <div className="flex items-center justify-end gap-2.5">
                                    <div className="w-20 h-2 rounded-full bg-gray-100 overflow-hidden">
                                      <div
                                        className="h-full rounded-full transition-all duration-300"
                                        style={{
                                          width: `${loan.repayment_progress}%`,
                                          backgroundColor:
                                            loan.repayment_progress === 100
                                              ? "#10B981"
                                              : loan.repayment_progress > 50
                                                ? "#3B82F6"
                                                : "#F59E0B",
                                        }}
                                      />
                                    </div>
                                    <span className="text-[12px] text-[#9CA3AF] font-medium w-9 text-right">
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
                  <div className="sacco-card px-6 py-16 text-center">
                    <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
                      <Clock className="w-7 h-7 text-blue-500" />
                    </div>
                    <p className="text-[16px] font-semibold text-[#111827]">
                      Repayment Schedule
                    </p>
                    <p className="text-[14px] text-[#6B7280] mt-2 max-w-md mx-auto leading-relaxed">
                      Coming soon — detailed payment history, upcoming instalments, and M-Pesa transaction tracking.
                    </p>
                  </div>
                )}

                {/* ─── Risk History Tab ─── */}
                {activeTab === "risk" && (
                  <div className="sacco-card p-6">
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h3 className="text-[16px] font-semibold text-[#111827]">
                          Risk Score Trend
                        </h3>
                        <p className="text-[13px] text-[#9CA3AF] mt-0.5">
                          Monthly risk score over the past 7 months
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                          <span className="text-[12px] text-[#9CA3AF]">
                            Medium (20)
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                          <span className="text-[12px] text-[#9CA3AF]">
                            High (35)
                          </span>
                        </div>
                      </div>
                    </div>

                    {riskHistory.length === 0 ? (
                      <div className="h-64 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-3">
                            <AlertTriangle className="w-6 h-6 text-amber-500" />
                          </div>
                          <p className="text-[14px] font-medium text-[#6B7280]">
                            No risk history available
                          </p>
                          <p className="text-[13px] text-[#9CA3AF] mt-1">
                            Risk data will appear after the first scoring cycle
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
                              stroke="#F3F4F6"
                              vertical={false}
                            />
                            <XAxis
                              dataKey="date"
                              tick={{
                                fontSize: 12,
                                fill: "#9CA3AF",
                              }}
                              axisLine={{ stroke: "#E5E7EB" }}
                              tickLine={false}
                            />
                            <YAxis
                              domain={[0, 100]}
                              tick={{
                                fontSize: 12,
                                fill: "#9CA3AF",
                              }}
                              axisLine={{ stroke: "#E5E7EB" }}
                              tickLine={false}
                            />
                            <Tooltip content={<ChartTooltip />} />
                            <ReferenceLine
                              y={20}
                              stroke="#F59E0B"
                              strokeDasharray="6 4"
                              strokeWidth={1.5}
                            />
                            <ReferenceLine
                              y={35}
                              stroke="#EF4444"
                              strokeDasharray="6 4"
                              strokeWidth={1.5}
                            />
                            <Line
                              type="monotone"
                              dataKey="risk_score"
                              stroke="#3B82F6"
                              strokeWidth={2.5}
                              dot={{
                                r: 4,
                                fill: "white",
                                stroke: "#3B82F6",
                                strokeWidth: 2,
                              }}
                              activeDot={{
                                r: 6,
                                fill: "#3B82F6",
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
                  <div className="sacco-card overflow-hidden">
                    {alerts.length === 0 ? (
                      <div className="px-6 py-16 text-center">
                        <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-3">
                          <ShieldCheck className="w-7 h-7 text-green-500" />
                        </div>
                        <p className="text-[14px] font-medium text-[#6B7280]">
                          No alerts for this member
                        </p>
                        <p className="text-[13px] text-[#9CA3AF] mt-1">
                          All clear — no monitoring alerts have been triggered
                        </p>
                      </div>
                    ) : (
                      <div className="max-h-[500px] overflow-y-auto sacco-scroll divide-y divide-gray-50">
                        {alerts.map((alert) => (
                          <div key={alert.id} className="px-6 py-5">
                            <div className="flex items-start gap-3">
                              {/* Left bar indicator */}
                              <div
                                className={`w-1 self-stretch rounded-full shrink-0 ${alertTierBarColor(alert.tier)}`}
                              />

                              <div className="flex-1 min-w-0">
                                {/* Header */}
                                <div className="flex items-center gap-2.5 flex-wrap">
                                  <span
                                    className={`inline-flex items-center rounded-lg px-2.5 py-1 text-[11px] font-semibold uppercase ${alertTierClasses(alert.tier)}`}
                                  >
                                    {alert.tier}
                                  </span>
                                  <span className="text-[14px] font-semibold text-[#111827]">
                                    {alert.type}
                                  </span>
                                  {alert.resolved && (
                                    <span className="inline-flex items-center rounded-lg px-2.5 py-1 text-[11px] font-semibold bg-green-50 text-green-600">
                                      Resolved
                                    </span>
                                  )}
                                </div>

                                {/* Description */}
                                <p className="text-[14px] text-[#6B7280] mt-2 leading-relaxed">
                                  {alert.description}
                                </p>

                                {/* Auto action */}
                                <div className="mt-3 flex items-start gap-2">
                                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#9CA3AF] shrink-0 mt-px">
                                    Action:
                                  </span>
                                  <span className="text-[13px] text-[#6B7280] leading-relaxed">
                                    {alert.auto_action_taken}
                                  </span>
                                </div>

                                {/* Footer */}
                                <div className="mt-3 flex items-center justify-between">
                                  <p className="text-[12px] text-[#9CA3AF]">
                                    {formatDate(alert.triggered_at)}
                                  </p>
                                  <span className="text-[12px] font-mono text-[#9CA3AF]">
                                    {alert.loan_id}
                                  </span>
                                </div>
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

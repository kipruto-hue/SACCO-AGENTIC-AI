"use client";

import React, { useState, useMemo } from "react";
import {
  CreditCard,
  CheckCircle,
  Clock,
  Filter,
  Search,
  Bell,
  ArrowUpRight,
} from "lucide-react";
import { Sidebar, MobileNav, Topbar } from "@/components/layout/Sidebar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { LoanDrawer } from "@/components/loans/LoanDrawer";
import {
  mockLoanApplications,
  formatMoney,
  formatDate,
  getInitials,
  getRiskColor,
} from "@/lib/mock-data";
import type { LoanApplication, LoanStatus } from "@/types";

// ─── Status filter options ───
type FilterOption = "ALL" | LoanStatus;

const filterLabels: { value: FilterOption; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "PENDING", label: "Pending" },
  { value: "AUTO_APPROVED", label: "Auto-Approved" },
  { value: "CONDITIONAL", label: "Conditional" },
  { value: "ESCALATED", label: "Escalated" },
  { value: "REJECTED", label: "Rejected" },
  { value: "ACTIVE", label: "Active" },
  { value: "REPAID", label: "Repaid" },
];

// ─── Status to badge variant ───
function statusToVariant(
  status: LoanStatus
): "success" | "warning" | "danger" | "info" | "neutral" {
  switch (status) {
    case "AUTO_APPROVED":
    case "APPROVED":
    case "DISBURSED":
    case "ACTIVE":
    case "REPAID":
      return "success";
    case "CONDITIONAL":
    case "ESCALATED":
    case "PENDING":
      return "warning";
    case "REJECTED":
    case "DEFAULTED":
      return "danger";
    default:
      return "neutral";
  }
}

function formatStatusLabel(status: LoanStatus): string {
  return status.replace(/_/g, " ");
}

// ─── Stat Card ───
function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  accentColor,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  accentColor: string;
}) {
  return (
    <div className="sacco-card p-5 flex items-center gap-4">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${accentColor}12` }}
      >
        <Icon className="w-5 h-5" style={{ color: accentColor }} />
      </div>
      <div className="min-w-0">
        <p className="text-[12px] font-medium text-[#9CA3AF]">{label}</p>
        <p className="text-[22px] font-semibold text-[#111827] leading-tight mt-0.5">
          {value}
        </p>
        {sub && (
          <p className="text-[11px] text-[#9CA3AF] mt-0.5">{sub}</p>
        )}
      </div>
    </div>
  );
}

// ─── Filter Pill ───
function FilterPill({
  label,
  active,
  onClick,
  count,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  count?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium transition-all whitespace-nowrap
        ${
          active
            ? "bg-[#3B82F6] text-white shadow-sm shadow-blue-500/25"
            : "bg-white text-[#6B7280] border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
        }
      `}
    >
      {label}
      {count !== undefined && (
        <span
          className={`
            min-w-[20px] h-[20px] flex items-center justify-center rounded-full text-[11px] font-medium
            ${active ? "bg-white/20 text-white" : "bg-[#F3F4F6] text-[#9CA3AF]"}
          `}
        >
          {count}
        </span>
      )}
    </button>
  );
}

// ─── Avatar with gradient ───
function MemberAvatar({
  firstName,
  lastName,
  size = "sm",
}: {
  firstName: string;
  lastName: string;
  size?: "sm" | "lg";
}) {
  const initials = getInitials(firstName, lastName);
  const sizeClasses =
    size === "lg"
      ? "w-12 h-12 text-[15px]"
      : "w-9 h-9 text-[12px]";

  return (
    <div
      className={`${sizeClasses} rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1E40AF] flex items-center justify-center shrink-0 shadow-sm`}
    >
      <span className="font-semibold text-white">{initials}</span>
    </div>
  );
}

// ─── Risk Score Pill ───
function RiskPill({ score }: { score: number }) {
  if (score === 0) {
    return (
      <span className="text-[12px] text-[#9CA3AF] bg-gray-50 px-2.5 py-1 rounded-full">
        Pending
      </span>
    );
  }
  const color = getRiskColor(score);
  return (
    <span
      className="inline-flex items-center text-[12px] font-medium px-2.5 py-1 rounded-full"
      style={{
        color,
        backgroundColor: `${color}10`,
      }}
    >
      {score}
    </span>
  );
}

// ─── Main Loans Page ───
export default function LoansPage() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("ALL");
  const [selectedLoan, setSelectedLoan] = useState<LoanApplication | null>(
    null
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Filtered loans
  const filteredLoans = useMemo(() => {
    if (selectedFilter === "ALL") return mockLoanApplications;
    return mockLoanApplications.filter((l) => l.status === selectedFilter);
  }, [selectedFilter]);

  // Summary stats
  const totalCount = mockLoanApplications.length;
  const decidedLoans = mockLoanApplications.filter(
    (l) => l.status !== "PENDING"
  );
  const autoApprovedRate =
    decidedLoans.length > 0
      ? Math.round(
          (mockLoanApplications.filter(
            (l) => l.status === "AUTO_APPROVED" || l.status === "APPROVED"
          ).length /
            decidedLoans.length) *
            100
        )
      : 0;

  const decidedWithLatency = mockLoanApplications.filter(
    (l) => l.decision_latency_ms
  );
  const avgLatency =
    decidedWithLatency.length > 0
      ? Math.round(
          decidedWithLatency.reduce(
            (sum, l) => sum + (l.decision_latency_ms || 0),
            0
          ) / decidedWithLatency.length
        )
      : 0;
  const avgLatencyLabel =
    avgLatency >= 1000
      ? `${(avgLatency / 1000).toFixed(1)}s`
      : `${Math.round(avgLatency / 1000)}s`;

  // Count per filter option
  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: mockLoanApplications.length,
    };
    filterLabels.forEach((f) => {
      if (f.value !== "ALL") {
        counts[f.value] = mockLoanApplications.filter(
          (l) => l.status === f.value
        ).length;
      }
    });
    return counts;
  }, []);

  // Handle loan row click
  const handleLoanClick = (loan: LoanApplication) => {
    setSelectedLoan(loan);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setTimeout(() => setSelectedLoan(null), 300);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Sidebar />
      <MobileNav />
      <main className="md:ml-[240px] pb-20 md:pb-6">
        <div className="p-6">
          <Topbar title="Loan Applications" />

          {/* ── Filter Row ── */}
          <div className="mt-6 flex items-center gap-2.5 overflow-x-auto pb-1 sacco-scroll">
            <Filter className="w-4 h-4 text-[#9CA3AF] shrink-0 mt-0.5" />
            {filterLabels.map((f) => (
              <FilterPill
                key={f.value}
                label={f.label}
                active={selectedFilter === f.value}
                onClick={() => setSelectedFilter(f.value)}
                count={filterCounts[f.value]}
              />
            ))}
          </div>

          {/* ── Summary Stats Row ── */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
            <StatCard
              icon={CreditCard}
              label="Total Applications"
              value={totalCount.toString()}
              sub={`${mockLoanApplications.filter((l) => l.status === "AUTO_APPROVED").length} auto-approved`}
              accentColor="#3B82F6"
            />
            <StatCard
              icon={CheckCircle}
              label="Auto-Approved Rate"
              value={`${autoApprovedRate}%`}
              sub="of decided applications"
              accentColor="#10B981"
            />
            <StatCard
              icon={Clock}
              label="Avg Decision Time"
              value={avgLatencyLabel}
              sub={`${decidedWithLatency.length} decisions`}
              accentColor="#8B5CF6"
            />
          </div>

          {/* ── Loans List ── */}
          <div className="sacco-card mt-6 overflow-hidden">
            {/* Table header */}
            <div className="hidden md:grid md:grid-cols-12 gap-4 px-5 py-3.5 border-b border-gray-100 bg-gray-50/50">
              <div className="col-span-4">
                <span className="sacco-label">Member</span>
              </div>
              <div className="col-span-2">
                <span className="sacco-label">Date</span>
              </div>
              <div className="col-span-2 text-right">
                <span className="sacco-label">Amount</span>
              </div>
              <div className="col-span-2 text-center">
                <span className="sacco-label">Status</span>
              </div>
              <div className="col-span-2 text-right">
                <span className="sacco-label">Risk</span>
              </div>
            </div>

            {/* Loan rows */}
            <div className="max-h-[500px] overflow-y-auto sacco-scroll">
              {filteredLoans.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CreditCard className="w-10 h-10 text-[#D1D5DB] mb-3" />
                  <p className="text-[14px] font-medium text-[#6B7280]">
                    No applications found
                  </p>
                  <p className="text-[12px] text-[#9CA3AF] mt-1">
                    Try changing the filter to see more results.
                  </p>
                </div>
              ) : (
                filteredLoans.map((loan) => (
                  <div
                    key={loan.id}
                    onClick={() => handleLoanClick(loan)}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 py-3.5 cursor-pointer hover:bg-[#F9FAFB] transition-colors border-b border-gray-100 last:border-b-0 group"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleLoanClick(loan);
                      }
                    }}
                  >
                    {/* Member info */}
                    <div className="md:col-span-4 flex items-center gap-3">
                      <MemberAvatar
                        firstName={loan.member.first_name}
                        lastName={loan.member.last_name}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <p className="text-[13px] font-medium text-[#111827] truncate">
                            {loan.member.first_name}{" "}
                            {loan.member.last_name}
                          </p>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#D1D5DB] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                        </div>
                        <p className="text-[12px] text-[#9CA3AF] truncate">
                          {loan.county} · {formatDate(loan.applied_at)}
                        </p>
                      </div>
                    </div>

                    {/* Date (desktop) */}
                    <div className="md:col-span-2 hidden md:flex items-center">
                      <span className="text-[13px] text-[#6B7280]">
                        {formatDate(loan.applied_at)}
                      </span>
                    </div>

                    {/* Amount */}
                    <div className="md:col-span-2 flex items-center md:justify-end">
                      <span className="text-[13px] font-semibold text-[#111827]">
                        {formatMoney(loan.amount_requested)}
                      </span>
                    </div>

                    {/* Status */}
                    <div className="md:col-span-2 flex items-center md:justify-center">
                      <StatusBadge variant={statusToVariant(loan.status)}>
                        {formatStatusLabel(loan.status)}
                      </StatusBadge>
                    </div>

                    {/* Risk score */}
                    <div className="md:col-span-2 flex items-center md:justify-end">
                      <RiskPill score={loan.risk_score} />
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
              <p className="text-[12px] text-[#9CA3AF]">
                Showing {filteredLoans.length} of {totalCount} applications
              </p>
              <p className="text-[12px] text-[#9CA3AF]">
                Last updated: just now
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* ── Loan Detail Drawer ── */}
      <LoanDrawer
        open={drawerOpen}
        onClose={handleDrawerClose}
        loan={selectedLoan}
      />
    </div>
  );
}

"use client";

import React, { useState, useMemo } from "react";
import {
  CreditCard,
  TrendingUp,
  Clock,
  Filter,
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

// ─── Mini stat card ───
function MiniStatCard({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] p-4 flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-[var(--color-sacco-bg)] flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-[var(--color-sacco-blue)]" />
      </div>
      <div className="min-w-0">
        <p className="sacco-label mb-0.5">{label}</p>
        <p className="text-[18px] font-semibold text-[var(--color-sacco-text)] leading-tight">
          {value}
        </p>
        {sub && (
          <p className="text-[11px] text-[var(--color-sacco-text-caption)] mt-0.5">
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Filter pill ───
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
        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors whitespace-nowrap
        ${
          active
            ? "bg-[var(--color-sacco-blue)] text-white"
            : "bg-white text-[var(--color-sacco-text-secondary)] border border-[rgba(0,0,0,0.10)] hover:bg-[rgba(0,0,0,0.04)]"
        }
      `}
    >
      {label}
      {count !== undefined && (
        <span
          className={`
            min-w-[18px] h-[18px] flex items-center justify-center rounded-full text-[10px] font-medium
            ${active ? "bg-white/20 text-white" : "bg-[var(--color-sacco-bg)] text-[var(--color-sacco-text-caption)]"}
          `}
        >
          {count}
        </span>
      )}
    </button>
  );
}

// ─── Main Loans Page ───
export default function LoansPage() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("ALL");
  const [selectedLoan, setSelectedLoan] = useState<LoanApplication | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Filtered loans
  const filteredLoans = useMemo(() => {
    if (selectedFilter === "ALL") return mockLoanApplications;
    return mockLoanApplications.filter((l) => l.status === selectedFilter);
  }, [selectedFilter]);

  // Summary stats
  const totalCount = mockLoanApplications.length;
  const autoApprovedCount = mockLoanApplications.filter(
    (l) => l.status === "AUTO_APPROVED"
  ).length;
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

  // Average decision latency for loans that have been decided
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
  const avgLatencyLabel = avgLatency >= 1000
    ? `${(avgLatency / 1000).toFixed(1)}s`
    : `${avgLatency / 1000}s`;

  // Count per filter option
  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: mockLoanApplications.length };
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
    // Small delay before clearing loan for smooth animation
    setTimeout(() => setSelectedLoan(null), 300);
  };

  return (
    <div className="min-h-screen bg-[var(--color-sacco-bg)]">
      <Sidebar />
      <MobileNav />
      <main className="md:ml-[220px] pb-20 md:pb-0">
        <div className="p-6">
          <Topbar title="Loan Applications" />

          {/* ── Filter Row ── */}
          <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 sacco-scroll">
            <Filter className="w-4 h-4 text-[var(--color-sacco-text-caption)] shrink-0" />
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <MiniStatCard
              icon={CreditCard}
              label="Total Applications"
              value={totalCount.toString()}
              sub={`${autoApprovedCount} auto-approved`}
            />
            <MiniStatCard
              icon={TrendingUp}
              label="Auto-Approved Rate"
              value={`${autoApprovedRate}%`}
              sub="of decided applications"
            />
            <MiniStatCard
              icon={Clock}
              label="Avg Decision Time"
              value={avgLatencyLabel}
              sub={`${decidedWithLatency.length} decisions`}
            />
          </div>

          {/* ── Loans List ── */}
          <div className="mt-4 bg-white rounded-xl border border-[rgba(0,0,0,0.10)]">
            {/* Table header */}
            <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 py-3 border-b border-[rgba(0,0,0,0.10)]">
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
            <div className="max-h-[calc(100vh-360px)] min-h-[200px] overflow-y-auto sacco-scroll">
              {filteredLoans.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CreditCard className="w-10 h-10 text-[var(--color-sacco-text-caption)] mb-3" />
                  <p className="text-[14px] font-medium text-[var(--color-sacco-text-secondary)]">
                    No applications found
                  </p>
                  <p className="text-[12px] text-[var(--color-sacco-text-caption)] mt-1">
                    Try changing the filter to see more results.
                  </p>
                </div>
              ) : (
                filteredLoans.map((loan) => {
                  const initials = getInitials(
                    loan.member.first_name,
                    loan.member.last_name
                  );
                  const riskColor = getRiskColor(loan.risk_score);

                  return (
                    <div
                      key={loan.id}
                      onClick={() => handleLoanClick(loan)}
                      className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-4 py-3 cursor-pointer hover:bg-[rgba(0,0,0,0.02)] transition-colors border-b border-[rgba(0,0,0,0.06)] last:border-b-0"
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
                        <div className="w-9 h-9 rounded-full bg-[var(--color-sacco-blue-light)] flex items-center justify-center shrink-0">
                          <span className="text-[12px] font-medium text-[var(--color-sacco-blue)]">
                            {initials}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium text-[var(--color-sacco-text)] truncate">
                            {loan.member.first_name} {loan.member.last_name}
                          </p>
                          <p className="sacco-caption truncate">
                            {loan.county}
                            {loan.purpose && ` · ${loan.purpose}`}
                          </p>
                        </div>
                      </div>

                      {/* Date */}
                      <div className="md:col-span-2 flex items-center">
                        <span className="text-[13px] text-[var(--color-sacco-text-secondary)]">
                          {formatDate(loan.applied_at)}
                        </span>
                      </div>

                      {/* Amount */}
                      <div className="md:col-span-2 flex items-center md:justify-end">
                        <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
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
                        {loan.status === "PENDING" ? (
                          <span className="text-[12px] text-[var(--color-sacco-text-caption)]">
                            Pending
                          </span>
                        ) : (
                          <span
                            className="inline-flex items-center gap-1 text-[12px] font-medium px-2 py-0.5 rounded-full"
                            style={{
                              color: riskColor,
                              background: `${riskColor}12`,
                            }}
                          >
                            {loan.risk_score}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-[rgba(0,0,0,0.06)] flex items-center justify-between">
              <p className="sacco-caption">
                Showing {filteredLoans.length} of {totalCount} applications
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

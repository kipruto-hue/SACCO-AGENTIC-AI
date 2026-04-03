"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { LoanApplication, LoanStatus } from "@/types";
import { formatMoney, formatDate, getInitials } from "@/lib/mock-data";
import { StatusBadge } from "./StatusBadge";

interface LoanRowProps {
  loan: LoanApplication;
  onClick?: () => void;
  className?: string;
}

function loanStatusToVariant(status: LoanStatus): "success" | "warning" | "danger" | "info" | "neutral" {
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

export function LoanRow({ loan, onClick, className }: LoanRowProps) {
  const initials = getInitials(loan.member.first_name, loan.member.last_name);

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg p-3 transition-colors cursor-pointer hover:bg-[rgba(0,0,0,0.02)]",
        className
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") onClick(); } : undefined}
    >
      {/* Avatar circle */}
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-sacco-bg)]">
        <span className="text-[13px] font-medium text-[var(--color-sacco-text-secondary)]">
          {initials}
        </span>
      </div>

      {/* Name + county + time */}
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[14px] font-medium text-[var(--color-sacco-text)] truncate">
          {loan.member.first_name} {loan.member.last_name}
        </span>
        <span className="text-[11px] text-[var(--color-sacco-text-caption)]">
          {loan.county} · {formatDate(loan.applied_at)}
        </span>
      </div>

      {/* Amount */}
      <span className="shrink-0 text-[14px] font-medium text-[var(--color-sacco-text)]">
        {formatMoney(loan.amount_requested)}
      </span>

      {/* Status */}
      <StatusBadge variant={loanStatusToVariant(loan.status)}>
        {formatStatusLabel(loan.status)}
      </StatusBadge>
    </div>
  );
}

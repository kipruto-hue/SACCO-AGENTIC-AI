"use client";

import React, { useState, useEffect } from "react";
import {
  Check,
  X,
  Shield,
  AlertTriangle,
  Clock,
  User,
  MapPin,
  Phone,
  Calendar,
  ChevronRight,
} from "lucide-react";
import { Drawer } from "@/components/shared/Drawer";
import { RiskGauge } from "@/components/shared/RiskGauge";
import { ShapPanel } from "@/components/shared/ShapPanel";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ConfirmModal } from "@/components/shared/ConfirmModal";
import {
  formatMoney,
  formatDate,
  getInitials,
  getRiskColor,
  mockShapExplanation,
  mockDataSignals,
  mockCompliance,
} from "@/lib/mock-data";
import type { LoanApplication, LoanStatus } from "@/types";

// ─── Props ───
interface LoanDrawerProps {
  open: boolean;
  onClose: () => void;
  loan: LoanApplication | null;
}

// ─── Status variant helper ───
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

// ─── Risk Gauge with animation ───
function AnimatedRiskGauge({ score }: { score: number }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 800;
    const steps = 40;
    const stepTime = duration / steps;
    const increment = score / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(current));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [score]);

  return <RiskGauge score={animatedScore} />;
}

// ─── Compliance check row ───
function ComplianceRow({
  label,
  passed,
  details,
  icon: Icon,
}: {
  label: string;
  passed: boolean;
  details: string;
  icon: React.ElementType;
}) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-[rgba(0,0,0,0.06)] last:border-b-0">
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
          passed
            ? "bg-[var(--color-sacco-green-light)]"
            : "bg-[var(--color-sacco-red-light)]"
        }`}
      >
        <Icon
          className={`w-4 h-4 ${
            passed
              ? "text-[var(--color-sacco-green)]"
              : "text-[var(--color-sacco-red)]"
          }`}
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
            {label}
          </span>
          <span
            className={`text-[11px] font-medium px-1.5 py-0.5 rounded ${
              passed
                ? "bg-[var(--color-sacco-green-light)] text-[var(--color-sacco-green)]"
                : "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]"
            }`}
          >
            {passed ? "Pass" : "Flag"}
          </span>
        </div>
        <p className="text-[11px] text-[var(--color-sacco-text-secondary)] leading-[16px] mt-0.5">
          {details}
        </p>
      </div>
    </div>
  );
}

// ─── Data signal box ───
function SignalBox({
  label,
  value,
  isGood,
}: {
  label: string;
  value: string | number;
  isGood?: boolean;
}) {
  const displayValue = typeof value === "number" ? value.toString() : value;
  return (
    <div className="rounded-lg bg-[var(--color-sacco-bg)] p-3 flex flex-col items-center gap-1">
      <span className="text-[10px] font-medium uppercase tracking-wide text-[var(--color-sacco-text-caption)]">
        {label}
      </span>
      <span
        className={`text-[16px] font-semibold ${
          isGood !== undefined
            ? isGood
              ? "text-[var(--color-sacco-green)]"
              : "text-[var(--color-sacco-red)]"
            : "text-[var(--color-sacco-text)]"
        }`}
      >
        {displayValue}
      </span>
    </div>
  );
}

// ─── Section divider ───
function SectionTitle({
  children,
  icon: Icon,
}: {
  children: React.ReactNode;
  icon?: React.ElementType;
}) {
  return (
    <div className="flex items-center gap-2 mt-6 mb-3 first:mt-0">
      {Icon && (
        <Icon className="w-4 h-4 text-[var(--color-sacco-text-caption)]" />
      )}
      <h3 className="text-[14px] font-medium text-[var(--color-sacco-text)]">
        {children}
      </h3>
    </div>
  );
}

// ─── Main LoanDrawer Component ───
export function LoanDrawer({ open, onClose, loan }: LoanDrawerProps) {
  const [confirmAction, setConfirmAction] = useState<
    "approve" | "reject" | "restructure" | "request-info" | null
  >(null);

  if (!loan) return null;

  const member = loan.member;
  const initials = getInitials(member.first_name, member.last_name);
  const riskColor = getRiskColor(loan.risk_score);

  // Decision latency formatting
  const latencyLabel = loan.decision_latency_ms
    ? loan.decision_latency_ms >= 1000
      ? `${(loan.decision_latency_ms / 1000).toFixed(1)}s`
      : `${(loan.decision_latency_ms / 1000).toFixed(1)}s`
    : null;

  // Handle actions
  const handleApprove = () => {
    setConfirmAction("approve");
  };

  const handleReject = () => {
    setConfirmAction("reject");
  };

  const handleRequestInfo = () => {
    setConfirmAction("request-info");
  };

  const handleRestructure = () => {
    setConfirmAction("restructure");
  };

  const handleConfirm = () => {
    setConfirmAction(null);
    // In production, this would trigger an API call
  };

  // Confirm modal config
  const confirmModalConfig: Record<
    string,
    { title: string; message: string; variant: "primary" | "danger" }
  > = {
    approve: {
      title: "Approve Application",
      message: `Are you sure you want to approve ${member.first_name} ${member.last_name}'s loan of ${formatMoney(loan.amount_requested)}?`,
      variant: "primary",
    },
    reject: {
      title: "Reject Application",
      message: `Are you sure you want to reject ${member.first_name} ${member.last_name}'s loan application? This action will notify the member.`,
      variant: "danger",
    },
    "request-info": {
      title: "Request Additional Info",
      message: `A notification will be sent to ${member.first_name} ${member.last_name} requesting additional documentation for this application.`,
      variant: "primary",
    },
    restructure: {
      title: "Restructure Loan",
      message: `This will create a restructured offer with the AI-recommended terms: ${formatMoney(loan.recommended_amount)} over ${loan.recommended_tenure} months at ${loan.recommended_rate}%.`,
      variant: "primary",
    },
  };

  const currentModal = confirmAction
    ? confirmModalConfig[confirmAction]
    : null;

  // Has decision (not pending)
  const hasDecision = loan.status !== "PENDING";

  return (
    <>
      <Drawer
        open={open}
        onClose={onClose}
        title={`Loan ${loan.id}`}
        width="480px"
      >
        <div className="flex flex-col pb-4">
          {/* ── 1. Member Header ── */}
          <div className="flex items-center gap-3 pb-4 border-b border-[rgba(0,0,0,0.10)]">
            <div className="w-10 h-10 rounded-full bg-[var(--color-sacco-blue-light)] flex items-center justify-center shrink-0">
              <span className="text-[14px] font-medium text-[var(--color-sacco-blue)]">
                {initials}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-medium text-[var(--color-sacco-text)]">
                {member.first_name} {member.last_name}
              </p>
              <p className="text-[12px] text-[var(--color-sacco-text-caption)]">
                {member.id}
              </p>
            </div>
          </div>

          {/* Member meta */}
          <div className="flex flex-col gap-1.5 mt-3 text-[12px] text-[var(--color-sacco-text-secondary)]">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[var(--color-sacco-text-caption)]" />
              <span>{member.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[var(--color-sacco-text-caption)]" />
              <span>Member since {formatDate(member.member_since)}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[var(--color-sacco-text-caption)]" />
              <span>{loan.county}</span>
            </div>
          </div>

          {/* ── 2. Application Summary ── */}
          <SectionTitle>Application Summary</SectionTitle>
          <div className="rounded-lg bg-[var(--color-sacco-bg)] p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[var(--color-sacco-text-secondary)]">
                Amount Requested
              </span>
              <span className="text-[15px] font-semibold text-[var(--color-sacco-text)]">
                {formatMoney(loan.amount_requested)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[var(--color-sacco-text-secondary)]">
                Purpose
              </span>
              <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                {loan.purpose}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[var(--color-sacco-text-secondary)]">
                Applied
              </span>
              <span className="text-[13px] text-[var(--color-sacco-text)]">
                {formatDate(loan.applied_at)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[var(--color-sacco-text-secondary)]">
                Status
              </span>
              <StatusBadge variant={statusToVariant(loan.status)}>
                {formatStatusLabel(loan.status)}
              </StatusBadge>
            </div>
            {latencyLabel && (
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-[var(--color-sacco-text-secondary)]">
                  Decision Time
                </span>
                <span className="inline-flex items-center gap-1 text-[12px] text-[var(--color-sacco-text-caption)]">
                  <Clock className="w-3 h-3" />
                  {latencyLabel}
                </span>
              </div>
            )}
          </div>

          {/* ── 3. AI Risk Assessment ── */}
          {hasDecision && (
            <>
              <SectionTitle icon={AlertTriangle}>AI Risk Assessment</SectionTitle>
              <div className="flex flex-col items-center py-2">
                <AnimatedRiskGauge score={loan.risk_score} />

                <div className="flex items-center gap-3 mt-4">
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium"
                    style={{
                      color: riskColor,
                      background: `${riskColor}12`,
                    }}
                  >
                    {loan.risk_tier} Risk
                  </span>
                  <span className="text-[12px] text-[var(--color-sacco-text-secondary)]">
                    PD: {(loan.probability_of_default * 100).toFixed(1)}%
                  </span>
                </div>

                {/* AI Recommendations */}
                {loan.recommended_amount > 0 && (
                  <div className="w-full mt-4 rounded-lg bg-[var(--color-sacco-bg)] p-4 flex flex-col gap-2">
                    <span className="sacco-label mb-1">AI Recommendation</span>
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-[var(--color-sacco-text-secondary)]">
                        Amount
                      </span>
                      <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                        {formatMoney(loan.recommended_amount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-[var(--color-sacco-text-secondary)]">
                        Tenure
                      </span>
                      <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                        {loan.recommended_tenure} months
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-[var(--color-sacco-text-secondary)]">
                        Rate
                      </span>
                      <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                        {loan.recommended_rate}% p.a.
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* ── 4. SHAP Explanation ── */}
          {hasDecision && (
            <>
              <SectionTitle>SHAP Explanation</SectionTitle>
              <ShapPanel explanation={mockShapExplanation} />
            </>
          )}

          {/* ── 5. Data Signals ── */}
          {hasDecision && (
            <>
              <SectionTitle>Data Signals</SectionTitle>
              <div className="grid grid-cols-3 gap-2">
                <SignalBox
                  label="M-Pesa Score"
                  value={mockDataSignals.mpesa_score}
                  isGood={mockDataSignals.mpesa_score >= 60}
                />
                <SignalBox
                  label="CRB Score"
                  value={mockDataSignals.crb_score ?? "N/A"}
                  isGood={
                    mockDataSignals.crb_score
                      ? mockDataSignals.crb_score >= 600
                      : undefined
                  }
                />
                <SignalBox
                  label="SACCO Score"
                  value={mockDataSignals.sacco_contribution_score}
                  isGood={mockDataSignals.sacco_contribution_score >= 80}
                />
                <SignalBox
                  label="Weather Risk"
                  value={mockDataSignals.weather_risk_index.toFixed(2)}
                  isGood={mockDataSignals.weather_risk_index < 0.5}
                />
                <SignalBox
                  label="Income Stability"
                  value={mockDataSignals.income_stability_index.toFixed(2)}
                  isGood={mockDataSignals.income_stability_index < 0.4}
                />
                <SignalBox
                  label="Loan Service"
                  value={mockDataSignals.loan_service_ratio.toFixed(2)}
                  isGood={mockDataSignals.loan_service_ratio < 0.4}
                />
              </div>
            </>
          )}

          {/* ── 6. Compliance Checklist ── */}
          {hasDecision && (
            <>
              <SectionTitle icon={Shield}>Compliance</SectionTitle>
              <div className="rounded-lg border border-[rgba(0,0,0,0.10)] p-1">
                <ComplianceRow
                  label="KYC"
                  passed={mockCompliance.kyc.passed}
                  details={mockCompliance.kyc.details}
                  icon={User}
                />
                <ComplianceRow
                  label="AML"
                  passed={mockCompliance.aml.passed}
                  details={mockCompliance.aml.details}
                  icon={Shield}
                />
                <ComplianceRow
                  label="SASRA"
                  passed={mockCompliance.sasra.passed}
                  details={mockCompliance.sasra.details}
                  icon={Check}
                />
              </div>
            </>
          )}

          {/* ── 7. Action Buttons (sticky at bottom) ── */}
          <div className="mt-6 -mx-6 px-4 py-4 bg-white border-t border-[rgba(0,0,0,0.10)] flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <button
                onClick={handleApprove}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium bg-[var(--color-sacco-blue)] text-white hover:opacity-90 transition-opacity"
              >
                <Check className="w-4 h-4" />
                Approve
              </button>
              <button
                onClick={handleReject}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium border border-[var(--color-sacco-red)] text-[var(--color-sacco-red)] bg-white hover:bg-[var(--color-sacco-red-light)] transition-colors"
              >
                <X className="w-4 h-4" />
                Reject
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleRequestInfo}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium border border-[rgba(0,0,0,0.10)] text-[var(--color-sacco-text-secondary)] bg-white hover:bg-[rgba(0,0,0,0.04)] transition-colors"
              >
                Request Info
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleRestructure}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium border border-[rgba(0,0,0,0.10)] text-[var(--color-sacco-text-secondary)] bg-white hover:bg-[rgba(0,0,0,0.04)] transition-colors"
              >
                Restructure
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </Drawer>

      {/* ── Confirm Modal ── */}
      <ConfirmModal
        open={confirmAction !== null}
        onClose={() => setConfirmAction(null)}
        onConfirm={handleConfirm}
        title={currentModal?.title ?? ""}
        message={currentModal?.message ?? ""}
        variant={currentModal?.variant ?? "primary"}
      />
    </>
  );
}

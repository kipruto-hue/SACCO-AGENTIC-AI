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
  Brain,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  MessageSquarePlus,
} from "lucide-react";
import { Drawer } from "@/components/shared/Drawer";
import { ConfirmModal } from "@/components/shared/ConfirmModal";
import {
  formatMoney,
  formatDate,
  getInitials,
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

function getRiskGaugeColor(score: number): string {
  if (score < 20) return "#10B981";
  if (score < 35) return "#F59E0B";
  return "#EF4444";
}

function getRiskGaugeBg(score: number): string {
  if (score < 20) return "#ECFDF5";
  if (score < 35) return "#FFFBEB";
  return "#FEF2F2";
}

// ─── Animated SVG Arc Gauge ───
function RiskArcGauge({ score }: { score: number }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const color = getRiskGaugeColor(score);
  const bgColor = getRiskGaugeBg(score);

  // SVG arc gauge config
  const radius = 70;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75; // 270-degree arc
  const gapLength = circumference - arcLength;

  useEffect(() => {
    const duration = 1000;
    const steps = 50;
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

  const progress = Math.min(animatedScore / 100, 1);
  const dashOffset = arcLength * (1 - progress);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[180px] h-[130px]">
        <svg
          viewBox="0 0 160 130"
          className="w-full h-full"
          style={{ transform: "rotate(0deg)" }}
        >
          {/* Background arc */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="#F8F7F2"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${gapLength}`}
            strokeDashoffset="0"
            transform="rotate(135 80 80)"
          />
          {/* Active arc */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${gapLength}`}
            strokeDashoffset={dashOffset}
            transform="rotate(135 80 80)"
            style={{
              transition: "stroke-dashoffset 0.15s ease-out",
              filter: `drop-shadow(0 2px 4px ${color}40)`,
            }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ paddingTop: "10px" }}>
          <span className="text-[32px] font-bold" style={{ color }}>
            {animatedScore}
          </span>
          <span className="text-[11px] text-[#9CA3AF] font-medium -mt-0.5">
            risk score
          </span>
        </div>
      </div>
      {/* Risk tier badge */}
      <div
        className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold"
        style={{ backgroundColor: `${color}12`, color }}
      >
        {score < 20 ? (
          <CheckCircle2 className="w-3.5 h-3.5" />
        ) : score < 35 ? (
          <AlertTriangle className="w-3.5 h-3.5" />
        ) : (
          <XCircle className="w-3.5 h-3.5" />
        )}
        {score < 20
          ? "LOW RISK"
          : score < 35
          ? "MEDIUM RISK"
          : "HIGH RISK"}
      </div>
    </div>
  );
}

// ─── Section Title ───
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
        <div className="w-7 h-7 rounded-lg bg-[#F8F7F2] flex items-center justify-center">
          <Icon className="w-4 h-4 text-[#6B7280]" />
        </div>
      )}
      <h3 className="text-[14px] font-semibold text-[#1A1A1A]">{children}</h3>
    </div>
  );
}

// ─── Compliance Check Row ───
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
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
          passed ? "bg-[#ECFDF5]" : "bg-[#FEF2F2]"
        }`}
      >
        <Icon
          className={`w-4 h-4 ${passed ? "text-[#10B981]" : "text-[#EF4444]"}`}
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-medium text-[#111827]">
            {label}
          </span>
          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
              passed
                ? "bg-[#ECFDF5] text-[#10B981]"
                : "bg-[#FEF2F2] text-[#EF4444]"
            }`}
          >
            {passed ? "Pass" : "Flag"}
          </span>
        </div>
        <p className="text-[11px] text-[#6B7280] leading-[16px] mt-0.5">
          {details}
        </p>
      </div>
    </div>
  );
}

// ─── Signal Box ───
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
    <div className="rounded-xl bg-[#F8F7F2] p-3 flex flex-col items-center gap-1">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#999999]">
        {label}
      </span>
      <span
        className={`text-[15px] font-bold ${
          isGood !== undefined
            ? isGood
              ? "text-[#10B981]"
              : "text-[#EF4444]"
            : "text-[#111827]"
        }`}
      >
        {displayValue}
      </span>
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

  // Decision latency
  const latencyLabel = loan.decision_latency_ms
    ? loan.decision_latency_ms >= 1000
      ? `${(loan.decision_latency_ms / 1000).toFixed(1)}s`
      : `${(loan.decision_latency_ms / 1000).toFixed(1)}s`
    : null;

  // Has decision (not pending)
  const hasDecision = loan.status !== "PENDING";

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

  return (
    <>
      <Drawer open={open} onClose={onClose} width="520px">
        <div className="flex flex-col">
          {/* ── 1. Member Header — gradient strip ── */}
          <div className="-mx-6 -mt-4 p-5 bg-gradient-to-r from-[#1A2340] to-[#243052] rounded-none">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0 border border-white/20">
                <span className="text-[15px] font-semibold text-white">
                  {initials}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[16px] font-semibold text-white">
                  {member.first_name} {member.last_name}
                </h3>
                <p className="text-[12px] text-[#E5E2D9] mt-0.5">
                  {member.id} · {member.phone}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/15">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E5E2D9]" />
                <span className="text-[12px] text-[#E5E7EB]">{loan.county}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#E5E2D9]" />
                <span className="text-[12px] text-[#E5E7EB]">
                  Since {formatDate(member.member_since)}
                </span>
              </div>
            </div>
          </div>

          {/* ── 2. Application Summary ── */}
          <SectionTitle>Application Summary</SectionTitle>
          <div className="sacco-card p-4 bg-[#F9FAFB]">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-[#6B7280]">
                  Amount Requested
                </span>
                <span className="text-[16px] font-semibold text-[#111827]">
                  {formatMoney(loan.amount_requested)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-[#6B7280]">Purpose</span>
                <span className="text-[13px] font-medium text-[#111827]">
                  {loan.purpose}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-[#6B7280]">Applied</span>
                <span className="text-[13px] text-[#111827]">
                  {formatDate(loan.applied_at)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-[#6B7280]">Status</span>
                <div
                  className={`inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold ${
                    loan.status === "AUTO_APPROVED" ||
                    loan.status === "APPROVED" ||
                    loan.status === "ACTIVE" ||
                    loan.status === "REPAID"
                      ? "bg-[#ECFDF5] text-[#10B981]"
                      : loan.status === "REJECTED" || loan.status === "DEFAULTED"
                      ? "bg-[#FEF2F2] text-[#EF4444]"
                      : "bg-[#FEF3C7] text-[#D97706]"
                  }`}
                >
                  {formatStatusLabel(loan.status)}
                </div>
              </div>
              {latencyLabel && (
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[#6B7280]">
                    Decision Latency
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[13px] text-[#8B5CF6] font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {latencyLabel}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* ── 3. AI Risk Assessment ── */}
          {hasDecision && (
            <>
              <SectionTitle icon={AlertTriangle}>
                AI Risk Assessment
              </SectionTitle>
              <div className="sacco-card p-5">
                <div className="flex flex-col items-center">
                  {/* SVG Gauge */}
                  <RiskArcGauge score={loan.risk_score} />

                  {/* Probability of default */}
                  <div className="mt-4 w-full text-center">
                    <span className="text-[12px] text-[#6B7280]">
                      Probability of Default:{" "}
                      <span className="font-semibold text-[#111827]">
                        {(loan.probability_of_default * 100).toFixed(1)}%
                      </span>
                    </span>
                  </div>

                  {/* AI Recommendations mini-grid */}
                  {loan.recommended_amount > 0 && (
                    <div className="mt-4 w-full grid grid-cols-3 gap-3">
                      <div className="rounded-xl bg-[#F8F7F2] p-3 flex flex-col items-center gap-0.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#999999]">
                          Amount
                        </span>
                        <span className="text-[14px] font-bold text-[#1A1A1A]">
                          {formatMoney(loan.recommended_amount)}
                        </span>
                      </div>
                      <div className="rounded-xl bg-[#F8F7F2] p-3 flex flex-col items-center gap-0.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#999999]">
                          Tenure
                        </span>
                        <span className="text-[14px] font-bold text-[#1A1A1A]">
                          {loan.recommended_tenure}mo
                        </span>
                      </div>
                      <div className="rounded-xl bg-[#F8F7F2] p-3 flex flex-col items-center gap-0.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#999999]">
                          Rate
                        </span>
                        <span className="text-[14px] font-bold text-[#1A1A1A]">
                          {loan.recommended_rate}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* ── 4. SHAP Explanation ── */}
          {hasDecision && (
            <>
              <SectionTitle icon={Brain}>Why this score?</SectionTitle>
              <div className="sacco-card p-4">
                {/* Positive factors */}
                <p className="text-[12px] font-semibold text-[#10B981] mb-2">
                  Strengths
                </p>
                <div className="flex flex-col gap-2 mb-4">
                  {mockShapExplanation.top_positive_factors.map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="text-[13px] font-medium text-[#111827]">
                          {f.feature}
                        </span>
                        <p className="text-[11px] text-[#6B7280] leading-[16px] mt-0.5">
                          {f.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Negative factors */}
                <p className="text-[12px] font-semibold text-[#EF4444] mb-2">
                  Concerns
                </p>
                <div className="flex flex-col gap-2 mb-4">
                  {mockShapExplanation.top_negative_factors.map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="text-[13px] font-medium text-[#111827]">
                          {f.feature}
                        </span>
                        <p className="text-[11px] text-[#6B7280] leading-[16px] mt-0.5">
                          {f.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Plain English summary */}
                <div className="bg-[#F9FAFB] rounded-xl p-3.5">
                  <p className="text-[12px] text-[#6B7280] italic leading-[18px]">
                    {mockShapExplanation.plain_english_summary}
                  </p>
                </div>
              </div>
            </>
          )}

          {/* ── 5. Data Signals ── */}
          {hasDecision && (
            <>
              <SectionTitle>Data Signals</SectionTitle>
              <div className="sacco-card p-4">
                <div className="grid grid-cols-3 gap-3">
                  <SignalBox
                    label="M-Pesa"
                    value={mockDataSignals.mpesa_score}
                    isGood={mockDataSignals.mpesa_score >= 60}
                  />
                  <SignalBox
                    label="CRB"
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
                  <SignalBox
                    label="KYC"
                    value={mockDataSignals.kyc_verified ? "Verified" : "Pending"}
                    isGood={mockDataSignals.kyc_verified}
                  />
                  <SignalBox
                    label="Data Complete"
                    value={`${(mockDataSignals.data_completeness * 100).toFixed(0)}%`}
                    isGood={mockDataSignals.data_completeness >= 0.8}
                  />
                  <SignalBox
                    label="Contrib. Consist."
                    value={`${mockDataSignals.contribution_consistency}%`}
                    isGood={mockDataSignals.contribution_consistency >= 80}
                  />
                </div>
              </div>
            </>
          )}

          {/* ── 6. Compliance Checklist ── */}
          {hasDecision && (
            <>
              <SectionTitle icon={Shield}>Compliance</SectionTitle>
              <div className="sacco-card p-1">
                <ComplianceRow
                  label="KYC Verification"
                  passed={mockCompliance.kyc.passed}
                  details={mockCompliance.kyc.details}
                  icon={User}
                />
                <ComplianceRow
                  label="AML Screening"
                  passed={mockCompliance.aml.passed}
                  details={mockCompliance.aml.details}
                  icon={Shield}
                />
                <ComplianceRow
                  label="SASRA Compliance"
                  passed={mockCompliance.sasra.passed}
                  details={mockCompliance.sasra.details}
                  icon={Check}
                />
              </div>
            </>
          )}

          {/* ── 7. Action Buttons — sticky bottom ── */}
          <div className="-mx-6 -mb-4 mt-6 px-4 py-4 bg-white border-t border-gray-100 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setConfirmAction("approve")}
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-[13px] font-semibold bg-[#1A2340] text-white hover:bg-[#243052] shadow-sm shadow-[#1A2340]/20 transition-colors"
              >
                <Check className="w-4 h-4" />
                Approve
              </button>
              <button
                onClick={() => setConfirmAction("reject")}
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-[13px] font-semibold border border-red-200 text-[#EF4444] bg-white hover:bg-[#FEF2F2] transition-colors"
              >
                <X className="w-4 h-4" />
                Reject
              </button>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => setConfirmAction("request-info")}
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-[13px] font-medium border border-gray-200 text-[#6B7280] bg-white hover:bg-gray-50 transition-colors"
              >
                <MessageSquarePlus className="w-4 h-4" />
                Request Info
              </button>
              <button
                onClick={() => setConfirmAction("restructure")}
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-[13px] font-medium border border-gray-200 text-[#6B7280] bg-white hover:bg-gray-50 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Restructure
              </button>
            </div>
          </div>
        </div>
      </Drawer>

      {/* ── Confirm Modal ── */}
      <ConfirmModal
        open={confirmAction !== null}
        onClose={() => setConfirmAction(null)}
        onConfirm={() => setConfirmAction(null)}
        title={currentModal?.title ?? ""}
        message={currentModal?.message ?? ""}
        variant={currentModal?.variant ?? "primary"}
      />
    </>
  );
}

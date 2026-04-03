// ─── SACCO AI Microloan System — Shared TypeScript Interfaces ───

// ─── Member ───
export interface Member {
  id: string;
  first_name: string;
  last_name: string;
  national_id: string;
  phone: string;
  email?: string;
  sacco_type: "deposit" | "share" | "fixed_deposit";
  county: string;
  shares_balance: number;
  active_loans: number;
  member_since: string;
  sacco_tenure_months: number;
  kyc_status: "verified" | "pending" | "flagged";
  risk_score: number;
  risk_tier: "LOW" | "MEDIUM" | "HIGH";
  avatar_url?: string;
}

// ─── Loan Application ───
export interface LoanApplication {
  id: string;
  member_id: string;
  member: Member;
  amount_requested: number;
  purpose: string;
  status: LoanStatus;
  risk_score: number;
  risk_tier: "LOW" | "MEDIUM" | "HIGH";
  probability_of_default: number;
  recommended_amount: number;
  recommended_tenure: number;
  recommended_rate: number;
  applied_at: string;
  decided_at?: string;
  decision_latency_ms?: number;
  disbursement_status?: "pending" | "sent" | "completed" | "failed";
  county: string;
}

export type LoanStatus =
  | "PENDING"
  | "AUTO_APPROVED"
  | "CONDITIONAL"
  | "ESCALATED"
  | "APPROVED"
  | "REJECTED"
  | "DISBURSED"
  | "ACTIVE"
  | "DEFAULTED"
  | "REPAID";

// ─── SHAP Explanation ───
export interface ShapExplanation {
  top_positive_factors: ShapFactor[];
  top_negative_factors: ShapFactor[];
  plain_english_summary: string;
}

export interface ShapFactor {
  feature: string;
  value: number;
  contribution: number;
  description: string;
}

// ─── Data Signals ───
export interface DataSignals {
  mpesa_score: number;
  crb_score: number | null;
  sacco_contribution_score: number;
  weather_risk_index: number;
  kyc_verified: boolean;
  data_completeness: number;
  income_stability_index: number;
  loan_service_ratio: number;
  shares_to_loan_ratio: number;
  contribution_consistency: number;
}

// ─── Compliance ───
export interface ComplianceResult {
  kyc: ComplianceCheck;
  aml: ComplianceCheck;
  sasra: ComplianceCheck;
}

export interface ComplianceCheck {
  passed: boolean;
  details: string;
  flags?: string[];
}

// ─── Monitoring Alert ───
export interface MonitoringAlert {
  id: string;
  loan_id: string;
  member_id: string;
  member_name: string;
  tier: "yellow" | "orange" | "red";
  type: string;
  description: string;
  auto_action_taken: string;
  triggered_at: string;
  resolved: boolean;
}

// ─── Agent Status ───
export interface AgentStatus {
  name: string;
  sub_label: string;
  status: "running" | "stopped" | "error";
  icon: string;
  last_run?: string;
}

// ─── Dashboard Metrics ───
export interface DashboardMetrics {
  active_loans: number;
  active_loans_change: number;
  portfolio_value: number;
  portfolio_change: number;
  npl_ratio: number;
  npl_change: number;
  total_alerts: number;
  alerts_change: number;
  auto_approval_rate: number;
  avg_decision_latency_ms: number;
  total_disbursed_month: number;
  total_repaid_month: number;
}

// ─── Risk Engine ───
export interface RiskEngineMetrics {
  auc_roc: number;
  gini_coefficient: number;
  last_retrain_date: string;
  next_retrain_date: string;
  feature_importance: FeatureImportance[];
  fairness: {
    gender_approval_gap: number;
    regional_fairness_gap: number;
    within_threshold: boolean;
  };
  recent_decisions: RiskDecision[];
}

export interface FeatureImportance {
  feature: string;
  importance: number;
  direction: "positive" | "negative";
}

export interface RiskDecision {
  timestamp: string;
  member_id: string;
  score: number;
  decision: LoanStatus;
  latency_ms: number;
}

// ─── SASRA Report ───
export interface SasraReport {
  month: string;
  total_loans_disbursed: number;
  total_repaid: number;
  npl_ratio: number;
  liquidity_ratio: number;
  stp_rate: number;
  total_portfolio: number;
  audit_log: AuditEntry[];
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  agent: string;
  action: string;
  member_id: string;
  decision: string;
  details?: string;
}

// ─── Weather Risk ───
export interface CountyWeatherRisk {
  county: string;
  risk_index: number;
  drought_probability: number;
  last_updated: string;
}

// ─── Repayment ───
export interface Repayment {
  id: string;
  loan_id: string;
  amount: number;
  due_date: string;
  paid_date?: string;
  status: "paid" | "overdue" | "upcoming";
}

// ─── Member Loan History ───
export interface MemberLoan {
  id: string;
  amount: number;
  purpose: string;
  status: LoanStatus;
  disbursed_at: string;
  repayment_progress: number;
  outstanding_balance: number;
}

// ─── Risk History ───
export interface RiskHistoryPoint {
  date: string;
  risk_score: number;
}

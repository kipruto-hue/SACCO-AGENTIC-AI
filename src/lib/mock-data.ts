// ─── SACCO AI — Mock Data for Development ───
import type {
  Member,
  LoanApplication,
  MonitoringAlert,
  AgentStatus,
  DashboardMetrics,
  RiskEngineMetrics,
  SasraReport,
  CountyWeatherRisk,
  ShapExplanation,
  DataSignals,
  ComplianceResult,
  MemberLoan,
  RiskHistoryPoint,
  AuditEntry,
} from "@/types";

// ─── Members ───
export const mockMembers: Member[] = [
  {
    id: "MEM-001",
    first_name: "Grace",
    last_name: "Wanjiku",
    national_id: "28475632",
    phone: "+254712345678",
    email: "grace.wanjiku@email.com",
    sacco_type: "share",
    county: "Kiambu",
    shares_balance: 125000,
    active_loans: 1,
    member_since: "2021-03-15",
    sacco_tenure_months: 61,
    kyc_status: "verified",
    risk_score: 12,
    risk_tier: "LOW",
  },
  {
    id: "MEM-002",
    first_name: "John",
    last_name: "Ochieng",
    national_id: "29183746",
    phone: "+254723456789",
    sacco_type: "deposit",
    county: "Kisumu",
    shares_balance: 45000,
    active_loans: 2,
    member_since: "2022-07-01",
    sacco_tenure_months: 45,
    kyc_status: "verified",
    risk_score: 28,
    risk_tier: "MEDIUM",
  },
  {
    id: "MEM-003",
    first_name: "Fatuma",
    last_name: "Hassan",
    national_id: "30592817",
    phone: "+254734567890",
    sacco_type: "share",
    county: "Mombasa",
    shares_balance: 200000,
    active_loans: 0,
    member_since: "2019-11-20",
    sacco_tenure_months: 77,
    kyc_status: "verified",
    risk_score: 8,
    risk_tier: "LOW",
  },
  {
    id: "MEM-004",
    first_name: "Peter",
    last_name: "Mutua",
    national_id: "27364518",
    phone: "+254745678901",
    sacco_type: "deposit",
    county: "Machakos",
    shares_balance: 30000,
    active_loans: 1,
    member_since: "2023-01-10",
    sacco_tenure_months: 39,
    kyc_status: "pending",
    risk_score: 42,
    risk_tier: "HIGH",
  },
  {
    id: "MEM-005",
    first_name: "Agnes",
    last_name: "Chebet",
    national_id: "31672849",
    phone: "+254756789012",
    sacco_type: "share",
    county: "Nakuru",
    shares_balance: 85000,
    active_loans: 1,
    member_since: "2020-06-01",
    sacco_tenure_months: 70,
    kyc_status: "verified",
    risk_score: 15,
    risk_tier: "LOW",
  },
  {
    id: "MEM-006",
    first_name: "Samuel",
    last_name: "Kiprop",
    national_id: "29837461",
    phone: "+254767890123",
    sacco_type: "deposit",
    county: "Uasin Gishu",
    shares_balance: 60000,
    active_loans: 0,
    member_since: "2021-09-15",
    sacco_tenure_months: 55,
    kyc_status: "verified",
    risk_score: 22,
    risk_tier: "MEDIUM",
  },
  {
    id: "MEM-007",
    first_name: "Mary",
    last_name: "Akinyi",
    national_id: "28591634",
    phone: "+254778901234",
    sacco_type: "share",
    county: "Siaya",
    shares_balance: 150000,
    active_loans: 2,
    member_since: "2018-04-20",
    sacco_tenure_months: 95,
    kyc_status: "verified",
    risk_score: 10,
    risk_tier: "LOW",
  },
  {
    id: "MEM-008",
    first_name: "David",
    last_name: "Kamau",
    national_id: "32471859",
    phone: "+254789012345",
    sacco_type: "deposit",
    county: "Nairobi",
    shares_balance: 35000,
    active_loans: 1,
    member_since: "2023-05-01",
    sacco_tenure_months: 35,
    kyc_status: "flagged",
    risk_score: 55,
    risk_tier: "HIGH",
  },
  {
    id: "MEM-009",
    first_name: "Esther",
    last_name: "Wambui",
    national_id: "27638492",
    phone: "+254709812345",
    sacco_type: "fixed_deposit",
    county: "Nyeri",
    shares_balance: 250000,
    active_loans: 0,
    member_since: "2017-08-10",
    sacco_tenure_months: 104,
    kyc_status: "verified",
    risk_score: 5,
    risk_tier: "LOW",
  },
  {
    id: "MEM-010",
    first_name: "James",
    last_name: "Otieno",
    national_id: "30192748",
    phone: "+254718923456",
    sacco_type: "deposit",
    county: "Homa Bay",
    shares_balance: 20000,
    active_loans: 1,
    member_since: "2024-02-15",
    sacco_tenure_months: 26,
    kyc_status: "verified",
    risk_score: 35,
    risk_tier: "MEDIUM",
  },
];

// ─── Loan Applications ───
export const mockLoanApplications: LoanApplication[] = [
  {
    id: "LN-2026-0147",
    member_id: "MEM-001",
    member: mockMembers[0],
    amount_requested: 35000,
    purpose: "School fees payment",
    status: "AUTO_APPROVED",
    risk_score: 12,
    risk_tier: "LOW",
    probability_of_default: 0.04,
    recommended_amount: 35000,
    recommended_tenure: 12,
    recommended_rate: 12.5,
    applied_at: "2026-04-03T09:15:00Z",
    decided_at: "2026-04-03T09:15:42Z",
    decision_latency_ms: 42000,
    disbursement_status: "completed",
    county: "Kiambu",
  },
  {
    id: "LN-2026-0148",
    member_id: "MEM-002",
    member: mockMembers[1],
    amount_requested: 50000,
    purpose: "Farm inputs — fertiliser",
    status: "ESCALATED",
    risk_score: 28,
    risk_tier: "MEDIUM",
    probability_of_default: 0.18,
    recommended_amount: 30000,
    recommended_tenure: 12,
    recommended_rate: 14.0,
    applied_at: "2026-04-03T10:30:00Z",
    decided_at: "2026-04-03T10:31:15Z",
    decision_latency_ms: 75000,
    county: "Kisumu",
  },
  {
    id: "LN-2026-0149",
    member_id: "MEM-004",
    member: mockMembers[3],
    amount_requested: 45000,
    purpose: "Business capital — shop restock",
    status: "CONDITIONAL",
    risk_score: 42,
    risk_tier: "HIGH",
    probability_of_default: 0.32,
    recommended_amount: 25000,
    recommended_tenure: 6,
    recommended_rate: 16.0,
    applied_at: "2026-04-03T11:00:00Z",
    decided_at: "2026-04-03T11:01:30Z",
    decision_latency_ms: 90000,
    county: "Machakos",
  },
  {
    id: "LN-2026-0150",
    member_id: "MEM-003",
    member: mockMembers[2],
    amount_requested: 20000,
    purpose: "Medical emergency",
    status: "AUTO_APPROVED",
    risk_score: 8,
    risk_tier: "LOW",
    probability_of_default: 0.02,
    recommended_amount: 20000,
    recommended_tenure: 6,
    recommended_rate: 12.0,
    applied_at: "2026-04-03T11:45:00Z",
    decided_at: "2026-04-03T11:45:28Z",
    decision_latency_ms: 28000,
    disbursement_status: "completed",
    county: "Mombasa",
  },
  {
    id: "LN-2026-0151",
    member_id: "MEM-008",
    member: mockMembers[7],
    amount_requested: 40000,
    purpose: "Vehicle repair",
    status: "REJECTED",
    risk_score: 55,
    risk_tier: "HIGH",
    probability_of_default: 0.48,
    recommended_amount: 0,
    recommended_tenure: 0,
    recommended_rate: 0,
    applied_at: "2026-04-03T12:20:00Z",
    decided_at: "2026-04-03T12:21:10Z",
    decision_latency_ms: 70000,
    county: "Nairobi",
  },
  {
    id: "LN-2026-0152",
    member_id: "MEM-005",
    member: mockMembers[4],
    amount_requested: 25000,
    purpose: "Agricultural supplies",
    status: "AUTO_APPROVED",
    risk_score: 15,
    risk_tier: "LOW",
    probability_of_default: 0.06,
    recommended_amount: 25000,
    recommended_tenure: 9,
    recommended_rate: 12.5,
    applied_at: "2026-04-04T08:00:00Z",
    decided_at: "2026-04-04T08:00:55Z",
    decision_latency_ms: 55000,
    disbursement_status: "sent",
    county: "Nakuru",
  },
  {
    id: "LN-2026-0153",
    member_id: "MEM-006",
    member: mockMembers[5],
    amount_requested: 30000,
    purpose: "Tuition fees — university",
    status: "PENDING",
    risk_score: 0,
    risk_tier: "LOW",
    probability_of_default: 0,
    recommended_amount: 0,
    recommended_tenure: 0,
    recommended_rate: 0,
    applied_at: "2026-04-04T08:30:00Z",
    county: "Uasin Gishu",
  },
  {
    id: "LN-2026-0154",
    member_id: "MEM-010",
    member: mockMembers[9],
    amount_requested: 48000,
    purpose: "Land lease payment",
    status: "ESCALATED",
    risk_score: 35,
    risk_tier: "MEDIUM",
    probability_of_default: 0.25,
    recommended_amount: 30000,
    recommended_tenure: 12,
    recommended_rate: 14.5,
    applied_at: "2026-04-04T09:00:00Z",
    decided_at: "2026-04-04T09:01:20Z",
    decision_latency_ms: 80000,
    county: "Homa Bay",
  },
];

// ─── SHAP Explanation for a specific loan ───
export const mockShapExplanation: ShapExplanation = {
  top_positive_factors: [
    {
      feature: "Contribution Consistency",
      value: 96,
      contribution: 0.08,
      description: "Member has made on-time deposits 96% of months — excellent savings discipline.",
    },
    {
      feature: "Shares to Loan Ratio",
      value: 3.57,
      contribution: 0.06,
      description: "Share deposits are 3.57× the loan amount — well above the minimum requirement.",
    },
    {
      feature: "Income Stability",
      value: 0.32,
      contribution: 0.04,
      description: "Monthly income inflows show low variability — stable earnings pattern.",
    },
    {
      feature: "SACCO Tenure",
      value: 61,
      contribution: 0.03,
      description: "5+ years of SACCO membership indicates deep relationship and reliability.",
    },
  ],
  top_negative_factors: [
    {
      feature: "Weather Risk Index",
      value: 0.62,
      contribution: -0.02,
      description: "Elevated drought risk in Kiambu county may impact agricultural income.",
    },
    {
      feature: "Loan Service Ratio",
      value: 0.38,
      contribution: -0.01,
      description: "Repayment would consume 38% of monthly income — slightly above ideal range.",
    },
  ],
  plain_english_summary:
    "Grace is a strong candidate with excellent savings discipline and sufficient share coverage. The main concerns are moderately elevated weather risk in her county and a slightly high loan service ratio. Overall risk is well within auto-approval thresholds.",
};

// ─── Data Signals for a specific loan ───
export const mockDataSignals: DataSignals = {
  mpesa_score: 78,
  crb_score: 680,
  sacco_contribution_score: 96,
  weather_risk_index: 0.62,
  kyc_verified: true,
  data_completeness: 0.92,
  income_stability_index: 0.32,
  loan_service_ratio: 0.38,
  shares_to_loan_ratio: 3.57,
  contribution_consistency: 96,
};

// ─── Compliance for a specific loan ───
export const mockCompliance: ComplianceResult = {
  kyc: {
    passed: true,
    details: "National ID verified via IPRS. KRA PIN confirmed. Phone number matches records.",
  },
  aml: {
    passed: true,
    details: "No CBK sanctions match. No PEP flags detected. No structuring patterns found.",
  },
  sasra: {
    passed: true,
    details: "Liquidity ratio post-disburse: 18.2% (≥15% required). Loan-to-shares: 0.28× (≤3×). Tenor within limits.",
  },
};

// ─── Monitoring Alerts ───
export const mockAlerts: MonitoringAlert[] = [
  {
    id: "ALT-001",
    loan_id: "LN-2026-0105",
    member_id: "MEM-004",
    member_name: "Peter Mutua",
    tier: "red",
    type: "3+ Missed Payments",
    description: "Three consecutive missed payments. Income drop of 52% detected via M-Pesa.",
    auto_action_taken: "Escalated to senior officer. Guarantors notified. Eligibility frozen.",
    triggered_at: "2026-04-03T06:00:00Z",
    resolved: false,
  },
  {
    id: "ALT-002",
    loan_id: "LN-2026-0112",
    member_id: "MEM-010",
    member_name: "James Otieno",
    tier: "orange",
    type: "Drought Alert",
    description: "KMD has confirmed drought conditions in Homa Bay. Agricultural income at risk.",
    auto_action_taken: "Auto-restructure offered: +6 months tenure, -30% installment reduction.",
    triggered_at: "2026-04-02T14:00:00Z",
    resolved: false,
  },
  {
    id: "ALT-003",
    loan_id: "LN-2026-0120",
    member_id: "MEM-002",
    member_name: "John Ochieng",
    tier: "yellow",
    type: "1 Missed Payment",
    description: "One missed payment detected. Ratiba standing order failed on 01 Apr.",
    auto_action_taken: "SMS reminder sent. Payment rescheduled for 05 Apr.",
    triggered_at: "2026-04-02T08:00:00Z",
    resolved: false,
  },
  {
    id: "ALT-004",
    loan_id: "LN-2026-0098",
    member_id: "MEM-008",
    member_name: "David Kamau",
    tier: "orange",
    type: "2 Missed Payments",
    description: "Two consecutive missed payments. Weather risk index elevated to 0.71.",
    auto_action_taken: "Auto-restructure applied: +6 months, -30% installment.",
    triggered_at: "2026-04-01T10:00:00Z",
    resolved: false,
  },
  {
    id: "ALT-005",
    loan_id: "LN-2026-0130",
    member_id: "MEM-006",
    member_name: "Samuel Kiprop",
    tier: "yellow",
    type: "Weather Risk",
    description: "Weather risk index crossed 0.6 threshold for Uasin Gishu county.",
    auto_action_taken: "SMS advisory sent. Monitoring frequency increased to daily.",
    triggered_at: "2026-03-31T16:00:00Z",
    resolved: true,
  },
];

// ─── Agent Statuses ───
export const mockAgentStatuses: AgentStatus[] = [
  {
    name: "Data Fetch Agent",
    sub_label: "6 data sources",
    status: "running",
    icon: "database",
    last_run: "2026-04-04T08:30:00Z",
  },
  {
    name: "Risk Scoring Agent",
    sub_label: "XGBoost + Logistic Regression",
    status: "running",
    icon: "brain",
    last_run: "2026-04-04T08:30:05Z",
  },
  {
    name: "Compliance Agent",
    sub_label: "KYC · AML · SASRA",
    status: "running",
    icon: "shield-check",
    last_run: "2026-04-04T08:30:08Z",
  },
  {
    name: "Monitoring Agent",
    sub_label: "Daily cron active",
    status: "running",
    icon: "activity",
    last_run: "2026-04-04T06:00:00Z",
  },
];

// ─── Dashboard Metrics ───
export const mockDashboardMetrics: DashboardMetrics = {
  active_loans: 347,
  active_loans_change: 12.5,
  portfolio_value: 12450000,
  portfolio_change: 8.3,
  npl_ratio: 4.2,
  npl_change: -1.1,
  total_alerts: 5,
  alerts_change: -2,
  auto_approval_rate: 72,
  avg_decision_latency_ms: 58000,
  total_disbursed_month: 4350000,
  total_repaid_month: 2180000,
};

// ─── Risk Engine Metrics ───
export const mockRiskEngineMetrics: RiskEngineMetrics = {
  auc_roc: 0.847,
  gini_coefficient: 0.694,
  last_retrain_date: "2026-03-01",
  next_retrain_date: "2026-06-01",
  feature_importance: [
    { feature: "Contribution Consistency", importance: 0.18, direction: "positive" },
    { feature: "Income Stability Index", importance: 0.15, direction: "positive" },
    { feature: "Shares to Loan Ratio", importance: 0.14, direction: "positive" },
    { feature: "M-Pesa Score", importance: 0.12, direction: "positive" },
    { feature: "Loan Service Ratio", importance: 0.11, direction: "negative" },
    { feature: "SACCO Tenure (months)", importance: 0.09, direction: "positive" },
    { feature: "Weather Risk Index", importance: 0.08, direction: "negative" },
    { feature: "CRB Score", importance: 0.07, direction: "positive" },
    { feature: "Drought Scenario PD", importance: 0.04, direction: "negative" },
    { feature: "Seasonal Weight Factor", importance: 0.02, direction: "negative" },
  ],
  fairness: {
    gender_approval_gap: 3.2,
    regional_fairness_gap: 4.1,
    within_threshold: true,
  },
  recent_decisions: [
    { timestamp: "2026-04-04T08:30:55Z", member_id: "MEM-005", score: 15, decision: "AUTO_APPROVED", latency_ms: 55000 },
    { timestamp: "2026-04-04T08:15:28Z", member_id: "MEM-003", score: 8, decision: "AUTO_APPROVED", latency_ms: 28000 },
    { timestamp: "2026-04-03T12:21:10Z", member_id: "MEM-008", score: 55, decision: "REJECTED", latency_ms: 70000 },
    { timestamp: "2026-04-03T11:45:28Z", member_id: "MEM-003", score: 8, decision: "AUTO_APPROVED", latency_ms: 28000 },
    { timestamp: "2026-04-03T11:01:30Z", member_id: "MEM-004", score: 42, decision: "CONDITIONAL", latency_ms: 90000 },
    { timestamp: "2026-04-03T10:31:15Z", member_id: "MEM-002", score: 28, decision: "ESCALATED", latency_ms: 75000 },
    { timestamp: "2026-04-03T09:15:42Z", member_id: "MEM-001", score: 12, decision: "AUTO_APPROVED", latency_ms: 42000 },
  ],
};

// ─── SASRA Report ───
export const mockSasraReport: SasraReport = {
  month: "2026-03",
  total_loans_disbursed: 156,
  total_repaid: 89,
  npl_ratio: 4.2,
  liquidity_ratio: 18.2,
  stp_rate: 72,
  total_portfolio: 12450000,
  audit_log: [
    { id: "AUD-001", timestamp: "2026-04-04T08:30:55Z", agent: "Orchestrator", action: "loan_decision", member_id: "MEM-005", decision: "AUTO_APPROVED", details: "Risk 15% — auto-approved via M-Pesa B2C" },
    { id: "AUD-002", timestamp: "2026-04-04T08:15:28Z", agent: "Orchestrator", action: "loan_decision", member_id: "MEM-003", decision: "AUTO_APPROVED", details: "Risk 8% — auto-approved via M-Pesa B2C" },
    { id: "AUD-003", timestamp: "2026-04-03T12:21:10Z", agent: "Compliance", action: "aml_flag", member_id: "MEM-008", decision: "REJECTED", details: "KYC flagged — ID verification mismatch" },
    { id: "AUD-004", timestamp: "2026-04-03T11:01:30Z", agent: "Orchestrator", action: "counter_offer", member_id: "MEM-004", decision: "CONDITIONAL", details: "Counter-offer: KES 25,000 × 6 months at 16%" },
    { id: "AUD-005", timestamp: "2026-04-03T10:31:15Z", agent: "Orchestrator", action: "escalate", member_id: "MEM-002", decision: "ESCALATED", details: "Risk 28%, KES 50,000 — escalated to loan committee" },
    { id: "AUD-006", timestamp: "2026-04-03T09:15:42Z", agent: "Orchestrator", action: "loan_decision", member_id: "MEM-001", decision: "AUTO_APPROVED", details: "Risk 12% — auto-approved via M-Pesa B2C" },
    { id: "AUD-007", timestamp: "2026-04-03T06:00:00Z", agent: "Monitoring", action: "alert_escalate", member_id: "MEM-004", decision: "ESCALATED", details: "3+ missed payments — escalated to senior officer" },
    { id: "AUD-008", timestamp: "2026-04-02T14:00:00Z", agent: "Monitoring", action: "auto_restructure", member_id: "MEM-010", decision: "CONDITIONAL", details: "Drought confirmed — auto-restructure +6 months, -30%" },
  ],
};

// ─── County Weather Risk ───
export const mockCountyWeatherRisk: CountyWeatherRisk[] = [
  { county: "Mandera", risk_index: 0.92, drought_probability: 0.87, last_updated: "2026-04-04" },
  { county: "Wajir", risk_index: 0.89, drought_probability: 0.84, last_updated: "2026-04-04" },
  { county: "Garissa", risk_index: 0.85, drought_probability: 0.80, last_updated: "2026-04-04" },
  { county: "Turkana", risk_index: 0.82, drought_probability: 0.78, last_updated: "2026-04-04" },
  { county: "Marsabit", risk_index: 0.78, drought_probability: 0.73, last_updated: "2026-04-04" },
  { county: "Isiolo", risk_index: 0.72, drought_probability: 0.65, last_updated: "2026-04-04" },
  { county: "Homa Bay", risk_index: 0.68, drought_probability: 0.60, last_updated: "2026-04-04" },
  { county: "Machakos", risk_index: 0.58, drought_probability: 0.48, last_updated: "2026-04-04" },
  { county: "Uasin Gishu", risk_index: 0.55, drought_probability: 0.44, last_updated: "2026-04-04" },
  { county: "Kiambu", risk_index: 0.45, drought_probability: 0.35, last_updated: "2026-04-04" },
  { county: "Nakuru", risk_index: 0.40, drought_probability: 0.30, last_updated: "2026-04-04" },
  { county: "Kisumu", risk_index: 0.35, drought_probability: 0.25, last_updated: "2026-04-04" },
  { county: "Nyeri", risk_index: 0.28, drought_probability: 0.18, last_updated: "2026-04-04" },
  { county: "Nairobi", risk_index: 0.22, drought_probability: 0.12, last_updated: "2026-04-04" },
  { county: "Mombasa", risk_index: 0.18, drought_probability: 0.08, last_updated: "2026-04-04" },
];

// ─── Member Loan History ───
export const mockMemberLoans: Record<string, MemberLoan[]> = {
  "MEM-001": [
    { id: "LN-2026-0147", amount: 35000, purpose: "School fees payment", status: "ACTIVE", disbursed_at: "2026-04-03", repayment_progress: 0, outstanding_balance: 35000 },
    { id: "LN-2025-0891", amount: 20000, purpose: "Farm inputs", status: "REPAID", disbursed_at: "2025-06-15", repayment_progress: 100, outstanding_balance: 0 },
    { id: "LN-2024-0523", amount: 15000, purpose: "Medical expenses", status: "REPAID", disbursed_at: "2024-11-01", repayment_progress: 100, outstanding_balance: 0 },
  ],
  "MEM-002": [
    { id: "LN-2026-0148", amount: 50000, purpose: "Farm inputs — fertiliser", status: "ESCALATED", disbursed_at: "2026-04-03", repayment_progress: 0, outstanding_balance: 0 },
    { id: "LN-2025-0920", amount: 25000, purpose: "School fees", status: "ACTIVE", disbursed_at: "2025-09-01", repayment_progress: 65, outstanding_balance: 8750 },
  ],
  "MEM-005": [
    { id: "LN-2026-0152", amount: 25000, purpose: "Agricultural supplies", status: "ACTIVE", disbursed_at: "2026-04-04", repayment_progress: 0, outstanding_balance: 25000 },
    { id: "LN-2025-0756", amount: 30000, purpose: "Land preparation", status: "REPAID", disbursed_at: "2025-03-10", repayment_progress: 100, outstanding_balance: 0 },
  ],
};

// ─── Risk History ───
export const mockRiskHistory: Record<string, RiskHistoryPoint[]> = {
  "MEM-001": [
    { date: "2025-10", risk_score: 18 },
    { date: "2025-11", risk_score: 16 },
    { date: "2025-12", risk_score: 14 },
    { date: "2026-01", risk_score: 13 },
    { date: "2026-02", risk_score: 12 },
    { date: "2026-03", risk_score: 11 },
    { date: "2026-04", risk_score: 12 },
  ],
  "MEM-002": [
    { date: "2025-10", risk_score: 25 },
    { date: "2025-11", risk_score: 27 },
    { date: "2025-12", risk_score: 30 },
    { date: "2026-01", risk_score: 28 },
    { date: "2026-02", risk_score: 26 },
    { date: "2026-03", risk_score: 29 },
    { date: "2026-04", risk_score: 28 },
  ],
  "MEM-004": [
    { date: "2025-10", risk_score: 35 },
    { date: "2025-11", risk_score: 38 },
    { date: "2025-12", risk_score: 40 },
    { date: "2026-01", risk_score: 42 },
    { date: "2026-02", risk_score: 45 },
    { date: "2026-03", risk_score: 48 },
    { date: "2026-04", risk_score: 42 },
  ],
};

// ─── Format helpers ───
export function formatMoney(amount: number): string {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export function formatDateTime(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
    " " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`;
}

export function getRiskColor(score: number): string {
  if (score < 20) return "var(--color-sacco-green)";
  if (score < 35) return "var(--color-sacco-amber)";
  return "var(--color-sacco-red)";
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "AUTO_APPROVED":
    case "APPROVED":
    case "DISBURSED":
    case "ACTIVE":
    case "REPAID":
      return "var(--color-sacco-green)";
    case "CONDITIONAL":
    case "ESCALATED":
    case "PENDING":
      return "var(--color-sacco-amber)";
    case "REJECTED":
    case "DEFAULTED":
      return "var(--color-sacco-red)";
    default:
      return "var(--color-sacco-text-secondary)";
  }
}

export function getStatusLabel(status: string): string {
  return status.replace(/_/g, " ");
}

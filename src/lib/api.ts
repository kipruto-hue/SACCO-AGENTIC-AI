// ─── SACCO AI Microloan Dashboard — API Client with React Query Hooks ───

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  DashboardMetrics,
  LoanApplication,
  ShapExplanation,
  DataSignals,
  ComplianceResult,
  Member,
  MemberLoan,
  RiskHistoryPoint,
  MonitoringAlert,
  AgentStatus,
  RiskEngineMetrics,
  SasraReport,
  CountyWeatherRisk,
} from "@/types";
import {
  mockDashboardMetrics,
  mockLoanApplications,
  mockShapExplanation,
  mockDataSignals,
  mockCompliance,
  mockMembers,
  mockMemberLoans,
  mockRiskHistory,
  mockAlerts,
  mockAgentStatuses,
  mockRiskEngineMetrics,
  mockSasraReport,
  mockCountyWeatherRisk,
} from "@/lib/mock-data";

// ─── Helpers ───

function randomDelay(): number {
  return Math.floor(Math.random() * 600) + 200; // 200-800ms
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function simulate<T>(data: T): Promise<T> {
  await delay(randomDelay());
  return data;
}

// ─── Query Keys ───

export const queryKeys = {
  dashboardMetrics: ["dashboard", "metrics"] as const,
  loanApplications: (filters?: { status?: string }) =>
    ["loans", "applications", filters] as const,
  loanDecision: (id: string) => ["loans", "decision", id] as const,
  member: (id: string) => ["members", "detail", id] as const,
  members: (filters?: { search?: string; risk_tier?: string; county?: string }) =>
    ["members", "list", filters] as const,
  alerts: (tier?: string) => ["alerts", tier] as const,
  agentStatuses: ["agents", "statuses"] as const,
  riskEngineMetrics: ["risk", "engine", "metrics"] as const,
  sasraReport: (month: string) => ["sasra", "report", month] as const,
  countyWeatherRisk: ["weather", "county", "risk"] as const,
} as const;

// ─── Query Hooks ───

/** Dashboard top-level KPIs — auto-refetches every 60s */
export function useDashboardMetrics() {
  return useQuery<DashboardMetrics>({
    queryKey: queryKeys.dashboardMetrics,
    queryFn: () => simulate(mockDashboardMetrics),
    refetchInterval: 60_000,
  });
}

/** Paginated / filterable loan application list */
export function useLoanApplications(filters?: { status?: string }) {
  return useQuery<LoanApplication[]>({
    queryKey: queryKeys.loanApplications(filters),
    queryFn: async () => {
      const apps = await simulate(mockLoanApplications);
      if (filters?.status) {
        return apps.filter(
          (a) => a.status.toUpperCase() === filters.status!.toUpperCase()
        );
      }
      return apps;
    },
  });
}

/** Full decision breakdown for a single loan: SHAP + signals + compliance */
export function useLoanDecision(id: string) {
  return useQuery<{
    loan: LoanApplication | undefined;
    shap: ShapExplanation;
    signals: DataSignals;
    compliance: ComplianceResult;
  }>({
    queryKey: queryKeys.loanDecision(id),
    queryFn: async () => {
      const loans = await simulate(mockLoanApplications);
      const loan = loans.find((l) => l.id === id);
      return {
        loan,
        shap: mockShapExplanation,
        signals: mockDataSignals,
        compliance: mockCompliance,
      };
    },
    enabled: !!id,
  });
}

/** Single member detail with loan history and risk history */
export function useMember(id: string) {
  return useQuery<{
    member: Member | undefined;
    loanHistory: MemberLoan[];
    riskHistory: RiskHistoryPoint[];
  }>({
    queryKey: queryKeys.member(id),
    queryFn: async () => {
      const members = await simulate(mockMembers);
      const member = members.find((m) => m.id === id);
      return {
        member,
        loanHistory: mockMemberLoans[id] ?? [],
        riskHistory: mockRiskHistory[id] ?? [],
      };
    },
    enabled: !!id,
  });
}

/** Filterable member list */
export function useMembers(filters?: {
  search?: string;
  risk_tier?: string;
  county?: string;
}) {
  return useQuery<Member[]>({
    queryKey: queryKeys.members(filters),
    queryFn: async () => {
      let members = await simulate(mockMembers);

      if (filters?.search) {
        const term = filters.search.toLowerCase();
        members = members.filter(
          (m) =>
            m.first_name.toLowerCase().includes(term) ||
            m.last_name.toLowerCase().includes(term) ||
            m.national_id.includes(term) ||
            m.phone.includes(term) ||
            m.id.toLowerCase().includes(term)
        );
      }

      if (filters?.risk_tier) {
        members = members.filter(
          (m) => m.risk_tier.toUpperCase() === filters.risk_tier!.toUpperCase()
        );
      }

      if (filters?.county) {
        members = members.filter(
          (m) =>
            m.county.toLowerCase() === filters.county!.toLowerCase()
        );
      }

      return members;
    },
  });
}

/** Monitoring alerts — auto-refetches every 30s */
export function useAlerts(tier?: string) {
  return useQuery<MonitoringAlert[]>({
    queryKey: queryKeys.alerts(tier),
    queryFn: async () => {
      const alerts = await simulate(mockAlerts);
      if (tier) {
        return alerts.filter((a) => a.tier === tier);
      }
      return alerts;
    },
    refetchInterval: 30_000,
  });
}

/** Agent pipeline statuses */
export function useAgentStatuses() {
  return useQuery<AgentStatus[]>({
    queryKey: queryKeys.agentStatuses,
    queryFn: () => simulate(mockAgentStatuses),
  });
}

/** Risk engine performance metrics */
export function useRiskEngineMetrics() {
  return useQuery<RiskEngineMetrics>({
    queryKey: queryKeys.riskEngineMetrics,
    queryFn: () => simulate(mockRiskEngineMetrics),
  });
}

/** Monthly SASRA compliance report */
export function useSasraReport(month: string) {
  return useQuery<SasraReport>({
    queryKey: queryKeys.sasraReport(month),
    queryFn: () => simulate({ ...mockSasraReport, month }),
    enabled: !!month,
  });
}

/** County-level weather / drought risk indices */
export function useCountyWeatherRisk() {
  return useQuery<CountyWeatherRisk[]>({
    queryKey: queryKeys.countyWeatherRisk,
    queryFn: () => simulate(mockCountyWeatherRisk),
  });
}

// ─── Mutation Hooks ───

/** Submit a new loan application */
export function useSubmitApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (_variables: {
      member_id: string;
      amount_requested: number;
      purpose: string;
    }) => {
      await delay(randomDelay());
      return { id: `LN-2026-${String(Math.floor(Math.random() * 9000) + 1000)}` };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["loans"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}

/** Approve a pending / escalated loan */
export function useApproveLoan(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await delay(randomDelay());
      return { success: true as const, loanId: id };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["loans"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.loanDecision(id) });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}

/** Reject a pending / escalated loan */
export function useRejectLoan(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await delay(randomDelay());
      return { success: true as const, loanId: id };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["loans"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.loanDecision(id) });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}

/** Restructure an existing loan */
export function useRestructureLoan(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await delay(randomDelay());
      return { success: true as const, loanId: id };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["loans"] });
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}

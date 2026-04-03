"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Brain,
  TrendingUp,
  Calendar,
  ShieldCheck,
  Clock,
  Activity,
} from "lucide-react";
import { Sidebar, MobileNav, Topbar } from "@/components/layout/Sidebar";
import {
  mockRiskEngineMetrics,
  formatDate,
  getStatusLabel,
} from "@/lib/mock-data";

// ─── Helpers ────────────────────────────────────────────────────────

function formatLatency(ms: number): string {
  const totalSeconds = Math.round(ms / 1000);
  if (totalSeconds < 60) return `${totalSeconds}s`;
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;
  return remainingSeconds > 0 ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`;
}

function getRiskScorePill(score: number): string {
  if (score < 20) return "bg-green-50 text-green-600";
  if (score < 35) return "bg-amber-50 text-amber-600";
  return "bg-red-50 text-red-600";
}

function getDecisionBadge(decision: string): string {
  switch (decision) {
    case "AUTO_APPROVED":
    case "APPROVED":
    case "DISBURSED":
    case "ACTIVE":
    case "REPAID":
      return "bg-green-50 text-green-600";
    case "CONDITIONAL":
    case "ESCALATED":
    case "PENDING":
      return "bg-amber-50 text-amber-600";
    case "REJECTED":
    case "DEFAULTED":
      return "bg-red-50 text-red-600";
    default:
      return "bg-gray-50 text-gray-600";
  }
}

// ─── Custom Tooltip for BarChart ────────────────────────────────────

interface BarTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: {
      feature: string;
      importance: number;
      direction: "positive" | "negative";
    };
  }>;
}

function FeatureTooltip({ active, payload }: BarTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0].payload;
  return (
    <div className="bg-white rounded-xl border border-gray-100 px-4 py-3 text-[12px] shadow-lg">
      <p className="font-medium text-[#111827]">{data.feature}</p>
      <p className="text-[#6B7280] mt-0.5">
        Importance:{" "}
        <span className="font-medium text-[#111827]">
          {(data.importance * 100).toFixed(1)}%
        </span>
      </p>
      <p
        className={
          data.direction === "positive" ? "text-green-600" : "text-red-600"
        }
      >
        {data.direction === "positive" ? "↑ Reduces risk" : "↑ Increases risk"}
      </p>
    </div>
  );
}

// ─── Page Component ─────────────────────────────────────────────────

export default function RiskEnginePage() {
  const metrics = mockRiskEngineMetrics;

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Sidebar />
      <MobileNav />

      <main className="md:ml-[240px] pb-20 md:pb-6">
        <div className="p-6">
          <Topbar title="Risk Engine" />

          {/* ── Section 1: Model Performance Cards ────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
            {/* AUC-ROC */}
            <div className="sacco-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                </div>
                <span className="sacco-label">AUC-ROC</span>
              </div>
              <p className="text-[32px] font-semibold text-[#111827] tracking-tight">
                {metrics.auc_roc.toFixed(3)}
              </p>
              <p className="sacco-caption mt-1.5">Target: &gt; 0.80</p>
            </div>

            {/* Gini Coefficient */}
            <div className="sacco-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-purple-500" />
                </div>
                <span className="sacco-label">Gini Coefficient</span>
              </div>
              <p className="text-[32px] font-semibold text-[#111827] tracking-tight">
                {metrics.gini_coefficient.toFixed(3)}
              </p>
              <p className="sacco-caption mt-1.5">Target: &gt; 0.60</p>
            </div>

            {/* Last Retrain */}
            <div className="sacco-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-green-500" />
                </div>
                <span className="sacco-label">Last Retrain</span>
              </div>
              <p className="text-[22px] font-semibold text-[#111827] tracking-tight">
                {formatDate(metrics.last_retrain_date)}
              </p>
              <div className="mt-2.5">
                <span className="sacco-badge bg-blue-50 text-blue-600">
                  Next: {formatDate(metrics.next_retrain_date)}
                </span>
              </div>
            </div>
          </div>

          {/* ── Section 2: Feature Importance (SHAP) ─────────────── */}
          <div className="sacco-card p-6 mt-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-[15px] font-semibold text-[#111827]">
                  Feature Importance (SHAP)
                </h2>
                <p className="sacco-caption mt-0.5">
                  Top features driving risk model predictions
                </p>
              </div>
              <div className="flex items-center gap-4 text-[12px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#10B981]" />
                  <span className="text-[#6B7280]">Reduces risk</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#EF4444]" />
                  <span className="text-[#6B7280]">Increases risk</span>
                </div>
              </div>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={metrics.feature_importance}
                  layout="vertical"
                  margin={{ top: 0, right: 24, left: 0, bottom: 0 }}
                  barCategoryGap="20%"
                >
                  <XAxis
                    type="number"
                    tickFormatter={(v: number) => `${(v * 100).toFixed(0)}%`}
                    tick={{ fill: "#9CA3AF", fontSize: 11 }}
                    axisLine={{ stroke: "rgba(0,0,0,0.06)" }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="feature"
                    width={170}
                    tick={{ fill: "#6B7280", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<FeatureTooltip />} cursor={false} />
                  <Bar
                    dataKey="importance"
                    radius={[0, 6, 6, 0]}
                    maxBarSize={24}
                  >
                    {metrics.feature_importance.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.direction === "positive" ? "#10B981" : "#EF4444"
                        }
                        fillOpacity={0.85}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ── Section 3: Fairness Metrics ──────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
            {/* Gender Approval Gap */}
            <div className="sacco-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                </div>
                <span className="sacco-label">Gender Approval Gap</span>
              </div>
              <p className="text-[28px] font-semibold text-[#111827] tracking-tight">
                {metrics.fairness.gender_approval_gap}%
              </p>
              <div className="mt-2">
                <span className="sacco-badge bg-green-50 text-green-600">
                  Within threshold
                </span>
              </div>
              <p className="sacco-caption mt-1.5">Threshold: &lt; 5%</p>
            </div>

            {/* Regional Fairness Gap */}
            <div className="sacco-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                </div>
                <span className="sacco-label">Regional Fairness Gap</span>
              </div>
              <p className="text-[28px] font-semibold text-[#111827] tracking-tight">
                {metrics.fairness.regional_fairness_gap}%
              </p>
              <div className="mt-2">
                <span className="sacco-badge bg-green-50 text-green-600">
                  Within threshold
                </span>
              </div>
              <p className="sacco-caption mt-1.5">Threshold: &lt; 5%</p>
            </div>
          </div>

          <p className="sacco-caption mt-4 px-1 leading-relaxed">
            Quarterly bias audit required by SASRA. Gender fairness gap must be &lt; 5%
            controlling for financial profile. Regional fairness gap must be &lt; 5%
            controlling for county-level economic indicators.
          </p>

          {/* ── Section 4: Recent Decisions ──────────────────────── */}
          <div className="sacco-card p-6 mt-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <h2 className="text-[15px] font-semibold text-[#111827]">
                    Recent Decisions
                  </h2>
                  <p className="sacco-caption mt-0.5">
                    Latest automated risk assessments
                  </p>
                </div>
              </div>
              <span className="sacco-badge bg-gray-50 text-gray-500">
                {metrics.recent_decisions.length} records
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full sacco-table">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left sacco-label pb-3 pr-4 font-medium">
                      Timestamp
                    </th>
                    <th className="text-left sacco-label pb-3 pr-4 font-medium">
                      Member ID
                    </th>
                    <th className="text-left sacco-label pb-3 pr-4 font-medium">
                      Risk Score
                    </th>
                    <th className="text-left sacco-label pb-3 pr-4 font-medium">
                      Decision
                    </th>
                    <th className="text-right sacco-label pb-3 font-medium">
                      Latency
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.recent_decisions.map((decision, idx) => (
                    <tr key={idx}>
                      <td className="py-3.5 pr-4 text-[13px] text-[#6B7280] whitespace-nowrap">
                        {formatDate(decision.timestamp)}
                      </td>
                      <td className="py-3.5 pr-4">
                        <span className="text-[13px] font-medium text-blue-500">
                          {decision.member_id}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`sacco-badge ${getRiskScorePill(decision.score)}`}
                        >
                          {decision.score}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`sacco-badge ${getDecisionBadge(decision.decision)}`}
                        >
                          {getStatusLabel(decision.decision)}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <span className="inline-flex items-center gap-1.5 text-[13px] text-[#6B7280]">
                          <Clock className="w-3.5 h-3.5" />
                          {formatLatency(decision.latency_ms)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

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
  CalendarClock,
  ShieldCheck,
  Clock,
  Activity,
} from "lucide-react";
import { Sidebar, MobileNav, Topbar } from "@/components/layout/Sidebar";
import {
  mockRiskEngineMetrics,
  formatDate,
  getStatusColor,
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

function getRiskScoreStyle(score: number): {
  bg: string;
  text: string;
} {
  if (score < 20)
    return {
      bg: "bg-[var(--color-sacco-green-light)]",
      text: "text-[var(--color-sacco-green)]",
    };
  if (score < 35)
    return {
      bg: "bg-[var(--color-sacco-amber-light)]",
      text: "text-[var(--color-sacco-amber)]",
    };
  return {
    bg: "bg-[var(--color-sacco-red-light)]",
    text: "text-[var(--color-sacco-red)]",
  };
}

function getDecisionBadgeStyles(decision: string): {
  bg: string;
  text: string;
} {
  const color = getStatusColor(decision);
  return {
    bg: color === "var(--color-sacco-green)"
      ? "bg-[var(--color-sacco-green-light)]"
      : color === "var(--color-sacco-amber)"
        ? "bg-[var(--color-sacco-amber-light)]"
        : "bg-[var(--color-sacco-red-light)]",
    text: color,
  };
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
    <div className="bg-white border border-[rgba(0,0,0,0.10)] rounded-lg px-3 py-2 text-[12px]">
      <p className="font-medium text-[var(--color-sacco-text)]">
        {data.feature}
      </p>
      <p className="text-[var(--color-sacco-text-secondary)]">
        Importance:{" "}
        <span className="font-medium text-[var(--color-sacco-text)]">
          {(data.importance * 100).toFixed(1)}%
        </span>
      </p>
      <p
        className={
          data.direction === "positive"
            ? "text-[var(--color-sacco-green)]"
            : "text-[var(--color-sacco-red)]"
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
    <div className="min-h-screen bg-[var(--color-sacco-bg)]">
      <Sidebar />
      <MobileNav />

      <main className="md:ml-[220px] pb-20 md:pb-0">
        <div className="p-6">
          <Topbar title="Risk Engine" />

          {/* ── Section 1: Model Performance ─────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {/* AUC-ROC */}
            <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-sacco-blue-light)] flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-[var(--color-sacco-blue)]" />
                </div>
                <span className="sacco-label">AUC-ROC</span>
              </div>
              <p className="text-3xl font-semibold text-[var(--color-sacco-text)] tracking-tight">
                {metrics.auc_roc.toFixed(3)}
              </p>
              <p className="sacco-caption mt-1">Target: &gt; 0.80</p>
            </div>

            {/* Gini Coefficient */}
            <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-sacco-purple-light)] flex items-center justify-center">
                  <Brain className="w-4 h-4 text-[var(--color-sacco-purple)]" />
                </div>
                <span className="sacco-label">Gini Coefficient</span>
              </div>
              <p className="text-3xl font-semibold text-[var(--color-sacco-text)] tracking-tight">
                {metrics.gini_coefficient.toFixed(3)}
              </p>
              <p className="sacco-caption mt-1">Target: &gt; 0.60</p>
            </div>

            {/* Last Retrain */}
            <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-sacco-amber-light)] flex items-center justify-center">
                  <CalendarClock className="w-4 h-4 text-[var(--color-sacco-amber)]" />
                </div>
                <span className="sacco-label">Last Retrain</span>
              </div>
              <p className="text-xl font-semibold text-[var(--color-sacco-text)] tracking-tight">
                {formatDate(metrics.last_retrain_date)}
              </p>
              <div className="mt-2">
                <span className="sacco-badge bg-[var(--color-sacco-blue-light)] text-[var(--color-sacco-blue)]">
                  Next: {formatDate(metrics.next_retrain_date)}
                </span>
              </div>
            </div>
          </div>

          {/* ── Section 2: Feature Importance ────────────────────── */}
          <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] p-5 mt-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-medium text-[var(--color-sacco-text)]">
                  Feature Importance (SHAP)
                </h2>
                <p className="sacco-caption mt-0.5">
                  Top features driving risk model predictions
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[var(--color-sacco-green)]" />
                  <span className="text-[var(--color-sacco-text-secondary)]">
                    Reduces risk
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[var(--color-sacco-red)]" />
                  <span className="text-[var(--color-sacco-text-secondary)]">
                    Increases risk
                  </span>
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
                    tick={{
                      fill: "var(--color-sacco-text-caption)",
                      fontSize: 11,
                    }}
                    axisLine={{ stroke: "rgba(0,0,0,0.08)" }}
                    tickLine={false}
                    gridLines={undefined}
                  />
                  <YAxis
                    type="category"
                    dataKey="feature"
                    width={160}
                    tick={{
                      fill: "var(--color-sacco-text-secondary)",
                      fontSize: 12,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<FeatureTooltip />} cursor={false} />
                  <Bar
                    dataKey="importance"
                    radius={[0, 4, 4, 0]}
                    maxBarSize={24}
                  >
                    {metrics.feature_importance.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.direction === "positive"
                            ? "var(--color-sacco-green)"
                            : "var(--color-sacco-red)"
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
          <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] p-5 mt-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[var(--color-sacco-green-light)] flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[var(--color-sacco-green)]" />
              </div>
              <div>
                <h2 className="text-sm font-medium text-[var(--color-sacco-text)]">
                  Fairness Audit
                </h2>
                <p className="sacco-caption mt-0.5">
                  Bias monitoring across protected attributes
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Gender Approval Gap */}
              <div className="border border-[rgba(0,0,0,0.08)] rounded-lg p-4">
                <p className="sacco-label mb-1">Gender Approval Gap</p>
                <p className="text-2xl font-semibold text-[var(--color-sacco-text)] tracking-tight">
                  {metrics.fairness.gender_approval_gap}%
                </p>
                <div className="mt-2">
                  <span className="sacco-badge bg-[var(--color-sacco-green-light)] text-[var(--color-sacco-green)]">
                    Within threshold
                  </span>
                </div>
                <p className="sacco-caption mt-1.5">
                  Threshold: &lt; 5%
                </p>
              </div>

              {/* Regional Fairness Gap */}
              <div className="border border-[rgba(0,0,0,0.08)] rounded-lg p-4">
                <p className="sacco-label mb-1">Regional Fairness Gap</p>
                <p className="text-2xl font-semibold text-[var(--color-sacco-text)] tracking-tight">
                  {metrics.fairness.regional_fairness_gap}%
                </p>
                <div className="mt-2">
                  <span className="sacco-badge bg-[var(--color-sacco-green-light)] text-[var(--color-sacco-green)]">
                    Within threshold
                  </span>
                </div>
                <p className="sacco-caption mt-1.5">
                  Threshold: &lt; 5%
                </p>
              </div>
            </div>

            <p className="sacco-caption mt-4 leading-relaxed">
              Quarterly bias audit required. Gender fairness gap must be &lt; 5%
              controlling for financials.
            </p>
          </div>

          {/* ── Section 4: Recent Decisions ──────────────────────── */}
          <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] p-5 mt-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-sacco-blue-light)] flex items-center justify-center">
                  <Activity className="w-4 h-4 text-[var(--color-sacco-blue)]" />
                </div>
                <div>
                  <h2 className="text-sm font-medium text-[var(--color-sacco-text)]">
                    Recent Decisions
                  </h2>
                  <p className="sacco-caption mt-0.5">
                    Latest automated risk assessments
                  </p>
                </div>
              </div>
              <span className="sacco-caption">
                {metrics.recent_decisions.length} records
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full sacco-table">
                <thead>
                  <tr className="border-b border-[rgba(0,0,0,0.06)]">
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
                  {metrics.recent_decisions.map((decision, idx) => {
                    const riskStyle = getRiskScoreStyle(decision.score);
                    const decisionStyle = getDecisionBadgeStyles(
                      decision.decision
                    );
                    return (
                      <tr
                        key={idx}
                        className="border-b-0"
                      >
                        <td className="py-3 pr-4 text-[13px] text-[var(--color-sacco-text-secondary)] whitespace-nowrap">
                          {formatDate(decision.timestamp)}
                        </td>
                        <td className="py-3 pr-4">
                          <span className="text-[13px] font-medium text-[var(--color-sacco-blue)]">
                            {decision.member_id}
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`sacco-badge ${riskStyle.bg} ${riskStyle.text}`}
                          >
                            {decision.score}
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`sacco-badge ${decisionStyle.bg} ${decisionStyle.text}`}
                          >
                            {getStatusLabel(decision.decision)}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <span className="inline-flex items-center gap-1 text-[13px] text-[var(--color-sacco-text-secondary)]">
                            <Clock className="w-3 h-3" />
                            {formatLatency(decision.latency_ms)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

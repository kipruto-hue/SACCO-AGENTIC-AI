"use client";

import React, { useState } from "react";
import { Sidebar, MobileNav, Topbar } from "@/components/layout/Sidebar";
import {
  mockAlerts,
  mockCountyWeatherRisk,
  formatDateTime,
} from "@/lib/mock-data";
import type { MonitoringAlert } from "@/types";
import {
  AlertTriangle,
  MapPin,
  Cloud,
  Droplets,
} from "lucide-react";

// ─── Tier styles ───
const tierBorderColors: Record<MonitoringAlert["tier"], string> = {
  yellow: "#F59E0B",
  orange: "#F97316",
  red: "#EF4444",
};

const tierDotColors: Record<MonitoringAlert["tier"], string> = {
  yellow: "bg-amber-500",
  orange: "bg-orange-500",
  red: "bg-red-500",
};

const tierBadgeStyles: Record<MonitoringAlert["tier"], { color: string; bg: string }> = {
  yellow: { color: "text-amber-600", bg: "bg-amber-50" },
  orange: { color: "text-orange-600", bg: "bg-orange-50" },
  red: { color: "text-red-600", bg: "bg-red-50" },
};

// ─── Filter type ───
type AlertFilter = "all" | "yellow" | "orange" | "red";

// ─── Risk level classification ───
function getRiskLevel(riskIndex: number): "low" | "medium" | "high" {
  if (riskIndex < 0.3) return "low";
  if (riskIndex <= 0.6) return "medium";
  return "high";
}

const riskLevelStyles: Record<string, { bg: string; text: string }> = {
  low: { bg: "bg-green-50", text: "text-green-600" },
  medium: { bg: "bg-amber-50", text: "text-amber-600" },
  high: { bg: "bg-red-50", text: "text-red-600" },
};

const riskLevelLabels: Record<string, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

// ─── Tier order for sorting ───
const tierOrder: Record<MonitoringAlert["tier"], number> = { red: 0, orange: 1, yellow: 2 };

// ─── Main Page ───
export default function MonitoringPage() {
  const [activeFilter, setActiveFilter] = useState<AlertFilter>("all");

  // Unresolved alerts only
  const unresolvedAlerts = mockAlerts.filter((a) => !a.resolved);

  // Counts by tier
  const yellowCount = unresolvedAlerts.filter((a) => a.tier === "yellow").length;
  const orangeCount = unresolvedAlerts.filter((a) => a.tier === "orange").length;
  const redCount = unresolvedAlerts.filter((a) => a.tier === "red").length;

  // Filtered alerts
  const filteredAlerts = activeFilter === "all"
    ? unresolvedAlerts
    : unresolvedAlerts.filter((a) => a.tier === activeFilter);

  // Sort by tier severity
  const sortedAlerts = [...filteredAlerts].sort(
    (a, b) => tierOrder[a.tier] - tierOrder[b.tier]
  );

  // County weather risk sorted by risk_index descending
  const sortedCounties = [...mockCountyWeatherRisk].sort(
    (a, b) => b.risk_index - a.risk_index
  );

  // Filter pills
  const filters: { label: string; value: AlertFilter; count: number }[] = [
    { label: "All", value: "all", count: unresolvedAlerts.length },
    { label: "Yellow", value: "yellow", count: yellowCount },
    { label: "Orange", value: "orange", count: orangeCount },
    { label: "Red", value: "red", count: redCount },
  ];

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Sidebar />
      <MobileNav />
      <main className="md:ml-[240px] pb-20 md:pb-6">
        <div className="p-6">
          <Topbar title="Monitoring" />

          {/* ── Section 1: Alert Summary Cards ────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
            {/* Yellow Alerts */}
            <div className="sacco-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="sacco-label mb-1">Yellow Alerts</p>
                  <p className="text-[32px] font-semibold text-amber-500 tracking-tight">
                    {yellowCount}
                  </p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                </div>
              </div>
              <p className="sacco-caption mt-2">Low risk — monitoring</p>
            </div>

            {/* Orange Alerts */}
            <div className="sacco-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="sacco-label mb-1">Orange Alerts</p>
                  <p className="text-[32px] font-semibold text-orange-500 tracking-tight">
                    {orangeCount}
                  </p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                </div>
              </div>
              <p className="sacco-caption mt-2">Medium risk — attention needed</p>
            </div>

            {/* Red Alerts */}
            <div className="sacco-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="sacco-label mb-1">Red Alerts</p>
                  <p className="text-[32px] font-semibold text-red-500 tracking-tight">
                    {redCount}
                  </p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                </div>
              </div>
              <p className="sacco-caption mt-2">Critical — immediate action</p>
            </div>
          </div>

          {/* ── Section 2: Filter Pills ───────────────────────────── */}
          <div className="flex items-center gap-2 mt-6">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-blue-500 text-white shadow-sm"
                      : "bg-white border border-gray-200 text-[#6B7280] hover:bg-gray-50"
                  }`}
                >
                  {filter.label}
                  <span
                    className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-white/25"
                        : "bg-gray-100"
                    }`}
                  >
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ── Section 3: Alert List ─────────────────────────────── */}
          <div className="sacco-card mt-5 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-[15px] font-semibold text-[#111827]">
                  Active Alerts
                </h2>
                <p className="sacco-caption mt-0.5">
                  Unresolved alerts requiring attention
                </p>
              </div>
              <span className="sacco-badge bg-gray-50 text-gray-500">
                {sortedAlerts.length} alerts
              </span>
            </div>

            <div className="flex flex-col gap-3 max-h-[520px] overflow-y-auto sacco-scroll pr-1">
              {sortedAlerts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-[#9CA3AF]">
                  <AlertTriangle className="w-8 h-8 mb-2 opacity-40" />
                  <p className="text-sm">No alerts in this category</p>
                </div>
              ) : (
                sortedAlerts.map((alert) => {
                  const badge = tierBadgeStyles[alert.tier];
                  return (
                    <div
                      key={alert.id}
                      className="rounded-xl bg-white border border-gray-100 p-4 shadow-sm"
                      style={{
                        borderLeftWidth: "4px",
                        borderLeftColor: tierBorderColors[alert.tier],
                        borderLeftRadius: "12px",
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          {/* Colored dot */}
                          <span
                            className={`inline-block size-2 rounded-full mt-2 shrink-0 ${tierDotColors[alert.tier]}`}
                          />

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            {/* Member name + type badge */}
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[14px] font-medium text-[#111827]">
                                {alert.member_name}
                              </span>
                              <span
                                className={`sacco-badge ${badge.bg} ${badge.color}`}
                              >
                                {alert.type}
                              </span>
                            </div>

                            {/* Description */}
                            <p className="text-[13px] text-[#6B7280] mt-1.5 leading-relaxed">
                              {alert.description}
                            </p>

                            {/* Auto action */}
                            <p className="text-[12px] text-[#9CA3AF] mt-1.5 leading-relaxed">
                              <span className="font-medium text-[#6B7280]">Action: </span>
                              {alert.auto_action_taken}
                            </p>

                            {/* Triggered at */}
                            <p className="sacco-caption mt-1.5">
                              {formatDateTime(alert.triggered_at)}
                            </p>
                          </div>
                        </div>

                        {/* Review button */}
                        <button
                          className="shrink-0 px-3 py-1.5 text-[12px] font-medium text-blue-500 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap"
                          onClick={() => {
                            console.log("Review alert:", alert.id);
                          }}
                        >
                          Review
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* ── Section 4: County Drought Risk ────────────────────── */}
          <div className="sacco-card mt-6 p-6">
            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <h2 className="text-[15px] font-semibold text-[#111827]">
                  County Drought Risk
                </h2>
                <p className="sacco-caption mt-0.5">
                  Weather-based agricultural risk assessment
                </p>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-5 mb-5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span className="text-[12px] text-[#9CA3AF]">Low (&lt;0.3)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <span className="text-[12px] text-[#9CA3AF]">Medium (0.3–0.6)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                <span className="text-[12px] text-[#9CA3AF]">High (&gt;0.6)</span>
              </div>
            </div>

            {/* County grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {sortedCounties.map((county) => {
                const level = getRiskLevel(county.risk_index);
                const styles = riskLevelStyles[level];
                return (
                  <div
                    key={county.county}
                    className={`rounded-xl p-3.5 ${styles.bg} border border-transparent`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[13px] font-medium text-[#111827]">
                        {county.county}
                      </span>
                      <span
                        className={`sacco-badge text-[10px] ${styles.bg} ${styles.text}`}
                      >
                        {riskLevelLabels[level]}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Cloud className="w-3.5 h-3.5 text-[#9CA3AF]" />
                        <span className={`text-[12px] font-semibold ${styles.text}`}>
                          {county.risk_index.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Droplets className="w-3.5 h-3.5 text-[#9CA3AF]" />
                        <span className="text-[12px] text-[#6B7280]">
                          {(county.drought_probability * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Caption */}
            <p className="sacco-caption mt-5 text-center">
              Data from KMD + IBM Environmental Suite. Updated daily.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

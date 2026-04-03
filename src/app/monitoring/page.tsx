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

// ─── Tier border colors ───
const tierBorderColors: Record<MonitoringAlert["tier"], string> = {
  yellow: "#E5C54D",
  orange: "#E59A4D",
  red: "#A32D2D",
};

const tierDotColors: Record<MonitoringAlert["tier"], string> = {
  yellow: "bg-[#E5C54D]",
  orange: "bg-[#E59A4D]",
  red: "bg-[#A32D2D]",
};

const tierBadgeStyles: Record<MonitoringAlert["tier"], { color: string; bg: string }> = {
  yellow: { color: "var(--color-sacco-amber)", bg: "var(--color-sacco-amber-light)" },
  orange: { color: "var(--color-sacco-amber)", bg: "var(--color-sacco-amber-light)" },
  red: { color: "var(--color-sacco-red)", bg: "var(--color-sacco-red-light)" },
};

const tierIconColors: Record<MonitoringAlert["tier"], string> = {
  yellow: "var(--color-sacco-amber)",
  orange: "var(--color-sacco-amber)",
  red: "var(--color-sacco-red)",
};

// ─── Filter type ───
type AlertFilter = "all" | "yellow" | "orange" | "red";

// ─── Risk level classification for county weather ───
function getRiskLevel(riskIndex: number): "low" | "medium" | "high" {
  if (riskIndex < 0.3) return "low";
  if (riskIndex <= 0.6) return "medium";
  return "high";
}

const riskLevelStyles: Record<string, { bg: string; text: string; border: string }> = {
  low: { bg: "bg-[var(--color-sacco-green-light)]", text: "text-[var(--color-sacco-green)]", border: "border-[var(--color-sacco-green)]" },
  medium: { bg: "bg-[var(--color-sacco-amber-light)]", text: "text-[var(--color-sacco-amber)]", border: "border-[var(--color-sacco-amber)]" },
  high: { bg: "bg-[var(--color-sacco-red-light)]", text: "text-[var(--color-sacco-red)]", border: "border-[var(--color-sacco-red)]" },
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
    <div className="min-h-screen bg-[var(--color-sacco-bg)]">
      <Sidebar />
      <MobileNav />
      <main className="md:ml-[220px] pb-20 md:pb-0">
        <div className="p-6">
          <Topbar title="Monitoring" />

          {/* ── Section 1: Alert Summary ── */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            {/* Yellow Alerts Card */}
            <div className="bg-white rounded-xl p-4 border border-[rgba(0,0,0,0.10)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="sacco-label mb-1">Yellow Alerts</p>
                  <p className="text-2xl font-semibold" style={{ color: "var(--color-sacco-amber)" }}>
                    {yellowCount}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-[var(--color-sacco-amber-light)] flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5" style={{ color: "var(--color-sacco-amber)" }} />
                </div>
              </div>
              <p className="sacco-caption mt-2">
                Low risk — monitoring
              </p>
            </div>

            {/* Orange Alerts Card */}
            <div className="bg-white rounded-xl p-4 border border-[rgba(0,0,0,0.10)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="sacco-label mb-1">Orange Alerts</p>
                  <p className="text-2xl font-semibold" style={{ color: "var(--color-sacco-amber)" }}>
                    {orangeCount}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-[var(--color-sacco-amber-light)] flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5" style={{ color: "var(--color-sacco-amber)" }} />
                </div>
              </div>
              <p className="sacco-caption mt-2">
                Medium risk — attention needed
              </p>
            </div>

            {/* Red Alerts Card */}
            <div className="bg-white rounded-xl p-4 border border-[rgba(0,0,0,0.10)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="sacco-label mb-1">Red Alerts</p>
                  <p className="text-2xl font-semibold" style={{ color: "var(--color-sacco-red)" }}>
                    {redCount}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-[var(--color-sacco-red-light)] flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5" style={{ color: "var(--color-sacco-red)" }} />
                </div>
              </div>
              <p className="sacco-caption mt-2">
                Critical — immediate action
              </p>
            </div>
          </div>

          {/* ── Section 2: Alert Filters + Section 3: Alert List ── */}
          <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] mt-6">
            {/* Filters bar */}
            <div className="flex items-center gap-2 p-4 pb-3 border-b border-[rgba(0,0,0,0.06)]">
              <span className="text-sm font-medium text-[var(--color-sacco-text)] mr-2">
                Alerts
              </span>
              {filters.map((filter) => {
                const isActive = activeFilter === filter.value;
                const pillColor =
                  filter.value === "red"
                    ? isActive
                      ? "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]"
                      : "text-[var(--color-sacco-text-secondary)] hover:bg-[rgba(0,0,0,0.04)]"
                    : filter.value === "orange" || filter.value === "yellow"
                      ? isActive
                        ? "bg-[var(--color-sacco-amber-light)] text-[var(--color-sacco-amber)]"
                        : "text-[var(--color-sacco-text-secondary)] hover:bg-[rgba(0,0,0,0.04)]"
                      : isActive
                        ? "bg-[var(--color-sacco-blue-light)] text-[var(--color-sacco-blue)]"
                        : "text-[var(--color-sacco-text-secondary)] hover:bg-[rgba(0,0,0,0.04)]";

                return (
                  <button
                    key={filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors border border-transparent ${pillColor}`}
                  >
                    {filter.label}
                    <span
                      className={`text-[11px] font-medium px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? "bg-white/60"
                          : "bg-[rgba(0,0,0,0.06)]"
                      }`}
                    >
                      {filter.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Alert List */}
            <div className="p-4 flex flex-col gap-3 max-h-[520px] overflow-y-auto sacco-scroll">
              {sortedAlerts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-[var(--color-sacco-text-caption)]">
                  <AlertTriangle className="w-8 h-8 mb-2 opacity-40" />
                  <p className="text-sm">No alerts in this category</p>
                </div>
              ) : (
                sortedAlerts.map((alert) => {
                  const badge = tierBadgeStyles[alert.tier];
                  return (
                    <div
                      key={alert.id}
                      className="rounded-lg bg-white border border-[rgba(0,0,0,0.10)] p-4"
                      style={{
                        borderLeftWidth: "3px",
                        borderLeftColor: tierBorderColors[alert.tier],
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          {/* Colored dot */}
                          <span
                            className={`inline-block size-2 rounded-full mt-1.5 shrink-0 ${tierDotColors[alert.tier]}`}
                          />

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            {/* Member name + badge */}
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[14px] font-medium text-[var(--color-sacco-text)]">
                                {alert.member_name}
                              </span>
                              <span
                                className="sacco-badge"
                                style={{
                                  color: badge.color,
                                  background: badge.bg,
                                }}
                              >
                                {alert.type}
                              </span>
                            </div>

                            {/* Description */}
                            <p className="text-[13px] text-[var(--color-sacco-text-secondary)] mt-1 leading-relaxed">
                              {alert.description}
                            </p>

                            {/* Auto action taken */}
                            <p className="text-[12px] text-[var(--color-sacco-text-caption)] mt-1.5 leading-relaxed">
                              <span className="font-medium text-[var(--color-sacco-text-secondary)]">Action: </span>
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
                          className="shrink-0 text-[13px] font-medium text-[var(--color-sacco-blue)] hover:underline whitespace-nowrap"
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

          {/* ── Section 4: County Drought Risk Map ── */}
          <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.10)] mt-6 p-5">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[var(--color-sacco-blue-light)] flex items-center justify-center">
                <MapPin className="w-4 h-4 text-[var(--color-sacco-blue)]" />
              </div>
              <div>
                <h2 className="text-sm font-medium text-[var(--color-sacco-text)]">
                  County Drought Risk
                </h2>
                <p className="sacco-caption">
                  Weather-based agricultural risk assessment
                </p>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-sacco-green)]" />
                <span className="text-[11px] text-[var(--color-sacco-text-caption)]">Low (&lt;0.3)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-sacco-amber)]" />
                <span className="text-[11px] text-[var(--color-sacco-text-caption)]">Medium (0.3–0.6)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-sacco-red)]" />
                <span className="text-[11px] text-[var(--color-sacco-text-caption)]">High (&gt;0.6)</span>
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
                    className={`rounded-lg p-3 border border-[rgba(0,0,0,0.06)] ${styles.bg}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                        {county.county}
                      </span>
                      <span
                        className={`sacco-badge ${styles.bg} ${styles.text}`}
                        style={{ fontSize: "11px", padding: "1px 8px" }}
                      >
                        {riskLevelLabels[level]}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        <Cloud className="w-3 h-3 text-[var(--color-sacco-text-caption)]" />
                        <span className={`text-[12px] font-medium ${styles.text}`}>
                          {county.risk_index.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Droplets className="w-3 h-3 text-[var(--color-sacco-text-caption)]" />
                        <span className="text-[12px] text-[var(--color-sacco-text-secondary)]">
                          {(county.drought_probability * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Caption */}
            <p className="sacco-caption mt-4 text-center">
              Data from KMD + IBM Environmental Suite. Updated daily.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Users, Filter } from "lucide-react";
import { Sidebar, MobileNav, Topbar } from "@/components/layout/Sidebar";
import {
  mockMembers,
  formatMoney,
  getInitials,
  getRiskColor,
} from "@/lib/mock-data";
import type { Member } from "@/types";

/* ─── Filter Config ─── */
const SACCO_TYPE_OPTIONS = ["All", "share", "deposit", "fixed_deposit"] as const;
const RISK_TIER_OPTIONS = ["All", "LOW", "MEDIUM", "HIGH"] as const;
const COUNTY_OPTIONS = [
  "All",
  "Nairobi",
  "Kiambu",
  "Kisumu",
  "Nakuru",
  "Mombasa",
  "Machakos",
] as const;
const STATUS_OPTIONS = ["All", "verified", "pending", "flagged"] as const;

type SaccoTypeFilter = (typeof SACCO_TYPE_OPTIONS)[number];
type RiskTierFilter = (typeof RISK_TIER_OPTIONS)[number];
type CountyFilter = (typeof COUNTY_OPTIONS)[number];
type StatusFilter = (typeof STATUS_OPTIONS)[number];

/* ─── Helpers ─── */
function formatSaccoType(t: string): string {
  return t === "fixed_deposit" ? "Fixed Deposit" : t.charAt(0).toUpperCase() + t.slice(1);
}

function kycBadgeVariant(status: string): "success" | "warning" | "danger" {
  switch (status) {
    case "verified": return "success";
    case "pending": return "warning";
    case "flagged": return "danger";
    default: return "warning";
  }
}

function riskScoreStyle(score: number): string {
  if (score < 20) return "bg-[var(--color-sacco-green-light)] text-[var(--color-sacco-green)]";
  if (score < 35) return "bg-[var(--color-sacco-amber-light)] text-[var(--color-sacco-amber)]";
  return "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]";
}

/* ─── Filter Pill Component ─── */
function FilterPills<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)] whitespace-nowrap">
        {label}:
      </span>
      <div className="flex items-center gap-1 flex-wrap">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors ${
              value === opt
                ? "bg-[var(--color-sacco-blue)] text-white"
                : "bg-white border border-[rgba(0,0,0,0.10)] text-[var(--color-sacco-text-secondary)] hover:bg-[rgba(0,0,0,0.04)] hover:text-[var(--color-sacco-text)]"
            }`}
          >
            {opt === "fixed_deposit" ? "Fixed Deposit" : opt.charAt(0).toUpperCase() + opt.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Component ─── */
export default function MembersPage() {
  const [search, setSearch] = useState("");
  const [saccoType, setSaccoType] = useState<SaccoTypeFilter>("All");
  const [riskTier, setRiskTier] = useState<RiskTierFilter>("All");
  const [county, setCounty] = useState<CountyFilter>("All");
  const [kycStatus, setKycStatus] = useState<StatusFilter>("All");

  const filteredMembers = useMemo(() => {
    const q = search.toLowerCase().trim();
    return mockMembers.filter((m) => {
      /* Search filter */
      if (q) {
        const haystack =
          `${m.first_name} ${m.last_name} ${m.national_id} ${m.phone}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      /* SACCO type filter */
      if (saccoType !== "All" && m.sacco_type !== saccoType) return false;
      /* Risk tier filter */
      if (riskTier !== "All" && m.risk_tier !== riskTier) return false;
      /* County filter */
      if (county !== "All" && m.county !== county) return false;
      /* KYC status filter */
      if (kycStatus !== "All" && m.kyc_status !== kycStatus) return false;
      return true;
    });
  }, [search, saccoType, riskTier, county, kycStatus]);

  return (
    <div className="min-h-screen bg-[var(--color-sacco-bg)]">
      <Sidebar />
      <MobileNav />

      <main className="md:ml-[220px] pb-20 md:pb-0">
        <div className="p-6">
          <Topbar title="Members" />

          {/* Search */}
          <div className="mt-6 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-sacco-text-caption)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, ID, or phone..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[rgba(0,0,0,0.10)] text-[13px] text-[var(--color-sacco-text)] placeholder:text-[var(--color-sacco-text-caption)] outline-none focus:border-[var(--color-sacco-blue)] transition-colors"
            />
          </div>

          {/* Filter Row */}
          <div className="mt-4 flex flex-wrap items-start gap-x-6 gap-y-3">
            <FilterPills
              label="SACCO Type"
              options={SACCO_TYPE_OPTIONS}
              value={saccoType}
              onChange={setSaccoType}
            />
            <FilterPills
              label="Risk Tier"
              options={RISK_TIER_OPTIONS}
              value={riskTier}
              onChange={setRiskTier}
            />
            <FilterPills
              label="County"
              options={COUNTY_OPTIONS}
              value={county}
              onChange={setCounty}
            />
            <FilterPills
              label="Status"
              options={STATUS_OPTIONS}
              value={kycStatus}
              onChange={setKycStatus}
            />
          </div>

          {/* Results count */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[12px] text-[var(--color-sacco-text-caption)]">
              {filteredMembers.length} member{filteredMembers.length !== 1 ? "s" : ""} found
            </span>
          </div>

          {/* Members Table */}
          <div className="mt-3 bg-white rounded-xl border border-[rgba(0,0,0,0.10)] overflow-hidden">
            <div className="max-h-[600px] overflow-y-auto sacco-scroll">
              <table className="w-full sacco-table">
                <thead>
                  <tr className="border-b border-[rgba(0,0,0,0.10)]">
                    <th className="text-left px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      Name
                    </th>
                    <th className="text-left px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      Member ID
                    </th>
                    <th className="text-left px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      Type
                    </th>
                    <th className="text-left px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      County
                    </th>
                    <th className="text-right px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      Shares
                    </th>
                    <th className="text-center px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      Active Loans
                    </th>
                    <th className="text-center px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      Risk Score
                    </th>
                    <th className="text-center px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      KYC
                    </th>
                    <th className="text-right px-4 py-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[var(--color-sacco-text-secondary)]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-4 py-12 text-center">
                        <Users className="w-8 h-8 mx-auto mb-2 text-[var(--color-sacco-text-caption)]" />
                        <p className="text-[13px] text-[var(--color-sacco-text-secondary)]">
                          No members match your filters
                        </p>
                        <p className="text-[11px] text-[var(--color-sacco-text-caption)] mt-1">
                          Try adjusting your search or filter criteria
                        </p>
                      </td>
                    </tr>
                  ) : (
                    filteredMembers.map((member) => (
                      <tr
                        key={member.id}
                        className="border-b-0 hover:bg-[rgba(0,0,0,0.02)] transition-colors"
                      >
                        {/* Name with avatar */}
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-[var(--color-sacco-blue-light)] flex items-center justify-center shrink-0">
                              <span className="text-[12px] font-medium text-[var(--color-sacco-blue)]">
                                {getInitials(member.first_name, member.last_name)}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="text-[13px] font-medium text-[var(--color-sacco-text)] truncate">
                                {member.first_name} {member.last_name}
                              </p>
                              <p className="text-[11px] text-[var(--color-sacco-text-caption)] truncate">
                                {member.phone}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Member ID */}
                        <td className="px-4 py-3">
                          <span className="text-[13px] text-[var(--color-sacco-text-secondary)] font-mono">
                            {member.id}
                          </span>
                        </td>

                        {/* Type */}
                        <td className="px-4 py-3">
                          <span className="text-[13px] text-[var(--color-sacco-text-secondary)]">
                            {formatSaccoType(member.sacco_type)}
                          </span>
                        </td>

                        {/* County */}
                        <td className="px-4 py-3">
                          <span className="text-[13px] text-[var(--color-sacco-text-secondary)]">
                            {member.county}
                          </span>
                        </td>

                        {/* Shares */}
                        <td className="px-4 py-3 text-right">
                          <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                            {formatMoney(member.shares_balance)}
                          </span>
                        </td>

                        {/* Active Loans */}
                        <td className="px-4 py-3 text-center">
                          <span className="text-[13px] font-medium text-[var(--color-sacco-text)]">
                            {member.active_loans}
                          </span>
                        </td>

                        {/* Risk Score */}
                        <td className="px-4 py-3 text-center">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-[2px] text-[12px] font-medium ${riskScoreStyle(
                              member.risk_score
                            )}`}
                          >
                            {member.risk_score}
                          </span>
                        </td>

                        {/* KYC Status */}
                        <td className="px-4 py-3 text-center">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-[2px] text-[11px] font-medium ${
                              kycBadgeVariant(member.kyc_status) === "success"
                                ? "bg-[var(--color-sacco-green-light)] text-[var(--color-sacco-green)]"
                                : kycBadgeVariant(member.kyc_status) === "warning"
                                  ? "bg-[var(--color-sacco-amber-light)] text-[var(--color-sacco-amber)]"
                                  : "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]"
                            }`}
                          >
                            {member.kyc_status.charAt(0).toUpperCase() + member.kyc_status.slice(1)}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-4 py-3 text-right">
                          <Link
                            href={`/members/${member.id}`}
                            className="text-[13px] font-medium text-[var(--color-sacco-blue)] hover:underline"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

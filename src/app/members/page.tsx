"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Users } from "lucide-react";
import { Sidebar, MobileNav, Topbar } from "@/components/layout/Sidebar";
import {
  mockMembers,
  formatMoney,
  getInitials,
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
  "Siaya",
  "Nyeri",
  "Homa Bay",
  "Uasin Gishu",
] as const;
const KYC_OPTIONS = ["All", "verified", "pending", "flagged"] as const;

type SaccoTypeFilter = (typeof SACCO_TYPE_OPTIONS)[number];
type RiskTierFilter = (typeof RISK_TIER_OPTIONS)[number];
type CountyFilter = (typeof COUNTY_OPTIONS)[number];
type KycFilter = (typeof KYC_OPTIONS)[number];

/* ─── Helpers ─── */
function formatSaccoType(t: string): string {
  return t === "fixed_deposit"
    ? "Fixed Deposit"
    : t.charAt(0).toUpperCase() + t.slice(1);
}

function riskPillClasses(score: number): string {
  if (score < 20) return "bg-green-50 text-green-600";
  if (score < 35) return "bg-amber-50 text-amber-600";
  return "bg-red-50 text-red-600";
}

function kycBadgeClasses(status: string): string {
  switch (status) {
    case "verified":
      return "bg-green-50 text-green-600";
    case "pending":
      return "bg-amber-50 text-amber-600";
    case "flagged":
      return "bg-red-50 text-red-600";
    default:
      return "bg-gray-50 text-gray-500";
  }
}

/* ─── Filter Pill Group Component ─── */
function FilterPills<T extends string>({
  label,
  options,
  value,
  onChange,
  formatLabel,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  formatLabel?: (v: string) => string;
}) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7280] whitespace-nowrap">
        {label}
      </span>
      <div className="flex items-center gap-1.5 flex-wrap">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-all duration-150 ${
              value === opt
                ? "bg-blue-500 text-white shadow-sm shadow-blue-500/25"
                : "bg-white border border-gray-200 text-[#6B7280] hover:bg-gray-50 hover:text-[#111827]"
            }`}
          >
            {formatLabel ? formatLabel(opt) : opt.charAt(0).toUpperCase() + opt.slice(1)}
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
  const [kycStatus, setKycStatus] = useState<KycFilter>("All");

  const filteredMembers = useMemo(() => {
    const q = search.toLowerCase().trim();
    return mockMembers.filter((m) => {
      if (q) {
        const haystack = `${m.first_name} ${m.last_name} ${m.id} ${m.national_id} ${m.phone} ${m.county} ${m.email ?? ""}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (saccoType !== "All" && m.sacco_type !== saccoType) return false;
      if (riskTier !== "All" && m.risk_tier !== riskTier) return false;
      if (county !== "All" && m.county !== county) return false;
      if (kycStatus !== "All" && m.kyc_status !== kycStatus) return false;
      return true;
    });
  }, [search, saccoType, riskTier, county, kycStatus]);

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Sidebar />
      <MobileNav />

      <main className="md:ml-[240px] pb-20 md:pb-6">
        <div className="p-6">
          <Topbar title="Members" />

          {/* Search Bar */}
          <div className="mt-6 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search members..."
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-gray-200 shadow-sm text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all"
            />
          </div>

          {/* Filter Row */}
          <div className="mt-5 flex flex-wrap items-start gap-x-6 gap-y-4">
            <FilterPills
              label="SACCO Type"
              options={SACCO_TYPE_OPTIONS}
              value={saccoType}
              onChange={setSaccoType}
              formatLabel={formatSaccoType}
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
              label="KYC Status"
              options={KYC_OPTIONS}
              value={kycStatus}
              onChange={setKycStatus}
            />
          </div>

          {/* Results Count */}
          <div className="mt-5 flex items-center justify-between">
            <span className="text-[13px] text-[#6B7280]">
              {filteredMembers.length} member{filteredMembers.length !== 1 ? "s" : ""} found
            </span>
          </div>

          {/* Members Table Card */}
          <div className="mt-3 sacco-card overflow-hidden">
            <div className="max-h-[600px] overflow-y-auto sacco-scroll">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left px-5 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      Name
                    </th>
                    <th className="text-left px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      Member ID
                    </th>
                    <th className="text-left px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      Type
                    </th>
                    <th className="text-left px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      County
                    </th>
                    <th className="text-right px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      Shares
                    </th>
                    <th className="text-center px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      Active Loans
                    </th>
                    <th className="text-center px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      Risk Score
                    </th>
                    <th className="text-center px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      KYC
                    </th>
                    <th className="text-right px-5 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-5 py-16 text-center">
                        <Users className="w-10 h-10 mx-auto mb-3 text-[#9CA3AF]" />
                        <p className="text-[14px] font-medium text-[#6B7280]">
                          No members match your filters
                        </p>
                        <p className="text-[13px] text-[#9CA3AF] mt-1">
                          Try adjusting your search or filter criteria
                        </p>
                      </td>
                    </tr>
                  ) : (
                    filteredMembers.map((member) => (
                      <tr
                        key={member.id}
                        className="border-b border-gray-50 last:border-b-0 hover:bg-gray-50 transition-colors"
                      >
                        {/* Avatar + Name */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shrink-0 shadow-sm">
                              <span className="text-[12px] font-semibold text-white">
                                {getInitials(member.first_name, member.last_name)}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="text-[14px] font-medium text-[#111827] truncate">
                                {member.first_name} {member.last_name}
                              </p>
                              <p className="text-[12px] text-[#9CA3AF] truncate">
                                {member.phone}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Member ID */}
                        <td className="px-4 py-3.5">
                          <span className="text-[13px] text-[#6B7280] font-mono">
                            {member.id}
                          </span>
                        </td>

                        {/* Type */}
                        <td className="px-4 py-3.5">
                          <span className="text-[13px] text-[#6B7280]">
                            {formatSaccoType(member.sacco_type)}
                          </span>
                        </td>

                        {/* County */}
                        <td className="px-4 py-3.5">
                          <span className="text-[13px] text-[#6B7280]">
                            {member.county}
                          </span>
                        </td>

                        {/* Shares */}
                        <td className="px-4 py-3.5 text-right">
                          <span className="text-[13px] font-semibold text-[#111827]">
                            {formatMoney(member.shares_balance)}
                          </span>
                        </td>

                        {/* Active Loans */}
                        <td className="px-4 py-3.5 text-center">
                          <span className="text-[13px] font-medium text-[#111827]">
                            {member.active_loans}
                          </span>
                        </td>

                        {/* Risk Score */}
                        <td className="px-4 py-3.5 text-center">
                          <span
                            className={`inline-flex items-center justify-center rounded-full px-2.5 py-1 text-[12px] font-semibold min-w-[40px] ${riskPillClasses(member.risk_score)}`}
                          >
                            {member.risk_score}
                          </span>
                        </td>

                        {/* KYC Status */}
                        <td className="px-4 py-3.5 text-center">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${kycBadgeClasses(member.kyc_status)}`}
                          >
                            {member.kyc_status}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-3.5 text-right">
                          <Link
                            href={`/members/${member.id}`}
                            className="text-[13px] font-semibold text-blue-500 hover:text-blue-600 transition-colors"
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

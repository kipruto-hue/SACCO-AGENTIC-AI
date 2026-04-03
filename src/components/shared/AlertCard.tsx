"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { MonitoringAlert } from "@/types";
import { formatDate } from "@/lib/mock-data";

interface AlertCardProps {
  alert: MonitoringAlert;
  className?: string;
}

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

export function AlertCard({ alert, className }: AlertCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl bg-white border-[0.5px] border-[rgba(0,0,0,0.10)] p-4",
        className
      )}
      style={{ borderLeftWidth: "3px", borderLeftColor: tierBorderColors[alert.tier] }}
    >
      {/* Top row: dot + member name + time */}
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "inline-block size-2 shrink-0 rounded-full",
            tierDotColors[alert.tier]
          )}
        />
        <span className="text-[14px] font-medium text-[var(--color-sacco-text)]">
          {alert.member_name}
        </span>
        <span className="sacco-caption ml-auto">
          {formatDate(alert.triggered_at)}
        </span>
      </div>

      {/* Description */}
      <p className="mt-1.5 text-[14px] leading-[20px] text-[var(--color-sacco-text-secondary)]">
        {alert.description}
      </p>

      {/* Auto action */}
      {alert.auto_action_taken && (
        <p className="mt-1.5 sacco-caption">
          {alert.auto_action_taken}
        </p>
      )}
    </div>
  );
}

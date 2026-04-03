"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  trend?: {
    value: number;
    label: string;
  };
  icon?: React.ReactNode;
  className?: string;
}

export function MetricCard({ label, value, trend, icon, className }: MetricCardProps) {
  const isPositive = trend ? trend.value >= 0 : false;

  return (
    <div
      className={cn(
        "rounded-xl bg-[var(--color-sacco-bg)] p-4",
        className
      )}
    >
      {/* Label */}
      <p className="sacco-label mb-1">{label}</p>

      {/* Value + Icon */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xl font-semibold text-[var(--color-sacco-text)]">
          {value}
        </span>
        {icon && (
          <div className="text-[var(--color-sacco-text-caption)]">
            {icon}
          </div>
        )}
      </div>

      {/* Trend */}
      {trend && (
        <div className="mt-2 flex items-center gap-1">
          <span
            className={cn(
              "inline-flex items-center gap-[2px] rounded-full px-[10px] py-[2px] text-[12px] font-medium leading-[20px]",
              isPositive
                ? "bg-[var(--color-sacco-green-light)] text-[var(--color-sacco-green)]"
                : "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]"
            )}
          >
            {isPositive ? (
              <ArrowUp className="size-3" />
            ) : (
              <ArrowDown className="size-3" />
            )}
            {Math.abs(trend.value).toFixed(1)}%
          </span>
          {trend.label && (
            <span className="sacco-caption ml-1">{trend.label}</span>
          )}
        </div>
      )}
    </div>
  );
}

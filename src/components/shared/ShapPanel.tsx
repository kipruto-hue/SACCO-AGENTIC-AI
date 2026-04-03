"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { ShapExplanation } from "@/types";
import { CheckCircle2, XCircle } from "lucide-react";

interface ShapPanelProps {
  explanation: ShapExplanation;
  className?: string;
}

export function ShapPanel({ explanation, className }: ShapPanelProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Heading */}
      <p className="text-[14px] font-medium text-[var(--color-sacco-text)]">
        Why this score?
      </p>

      {/* Positive factors */}
      {explanation.top_positive_factors.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="sacco-label">Positive factors</span>
          {explanation.top_positive_factors.map((factor, idx) => (
            <div key={`pos-${idx}`} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--color-sacco-green)]" />
              <div className="min-w-0">
                <span className="text-[14px] font-medium text-[var(--color-sacco-text)]">
                  {factor.feature}
                </span>
                <p className="text-[12px] leading-[18px] text-[var(--color-sacco-text-secondary)]">
                  {factor.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Negative factors */}
      {explanation.top_negative_factors.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="sacco-label">Risk factors</span>
          {explanation.top_negative_factors.map((factor, idx) => (
            <div key={`neg-${idx}`} className="flex items-start gap-2">
              <XCircle className="mt-0.5 size-4 shrink-0 text-[var(--color-sacco-red)]" />
              <div className="min-w-0">
                <span className="text-[14px] font-medium text-[var(--color-sacco-text)]">
                  {factor.feature}
                </span>
                <p className="text-[12px] leading-[18px] text-[var(--color-sacco-text-secondary)]">
                  {factor.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Plain English summary */}
      {explanation.plain_english_summary && (
        <div className="rounded-lg bg-[var(--color-sacco-bg)] p-4">
          <span className="sacco-label mb-2 block">Summary</span>
          <p className="text-[13px] italic leading-[20px] text-[var(--color-sacco-text-secondary)]">
            {explanation.plain_english_summary}
          </p>
        </div>
      )}
    </div>
  );
}

"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  variant: "success" | "warning" | "danger" | "info" | "neutral";
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<StatusBadgeProps["variant"], string> = {
  success: "bg-[var(--color-sacco-green-light)] text-[var(--color-sacco-green)]",
  warning: "bg-[var(--color-sacco-amber-light)] text-[var(--color-sacco-amber)]",
  danger: "bg-[var(--color-sacco-red-light)] text-[var(--color-sacco-red)]",
  info: "bg-[var(--color-sacco-blue-light)] text-[var(--color-sacco-blue)]",
  neutral: "bg-[var(--color-sacco-bg)] text-[var(--color-sacco-text-secondary)]",
};

export function StatusBadge({ variant, children, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-[10px] py-[2px] text-[12px] font-medium leading-[20px]",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

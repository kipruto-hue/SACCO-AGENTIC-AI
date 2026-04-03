"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonLineProps {
  width?: string;
  className?: string;
}

export function SkeletonLine({ width = "100%", className }: SkeletonLineProps) {
  return (
    <div
      className={cn("sacco-skeleton h-4", className)}
      style={{ width, borderRadius: "6px" }}
    />
  );
}

interface SkeletonCardProps {
  className?: string;
}

export function SkeletonCard({ className }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border-[0.5px] border-[rgba(0,0,0,0.10)] bg-white p-4",
        className
      )}
    >
      <div className="sacco-skeleton mb-3 h-3 w-24" />
      <div className="sacco-skeleton mb-2 h-6 w-36" />
      <div className="sacco-skeleton h-4 w-20" />
    </div>
  );
}

interface SkeletonRowProps {
  className?: string;
}

export function SkeletonRow({ className }: SkeletonRowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg p-3",
        className
      )}
    >
      {/* Avatar placeholder */}
      <div className="sacco-skeleton size-9 shrink-0 rounded-full" />
      {/* Text lines */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="sacco-skeleton h-4 w-32" />
        <div className="sacco-skeleton h-3 w-48" />
      </div>
      {/* Right badge placeholder */}
      <div className="sacco-skeleton h-6 w-20 rounded-full" />
    </div>
  );
}

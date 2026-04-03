"use client";

import React from "react";
import { cn } from "@/lib/utils";
import {
  Database,
  Brain,
  ShieldCheck,
  Activity,
  type LucideIcon,
} from "lucide-react";
import { StatusBadge } from "./StatusBadge";

interface AgentRowProps {
  name: string;
  subLabel: string;
  status: "running" | "stopped" | "error";
  icon: string;
  lastRun?: string;
  className?: string;
}

const iconMap: Record<string, LucideIcon> = {
  database: Database,
  brain: Brain,
  "shield-check": ShieldCheck,
  activity: Activity,
};

const statusMap: Record<string, { variant: "success" | "danger" | "warning"; label: string }> = {
  running: { variant: "success", label: "Running" },
  stopped: { variant: "danger", label: "Stopped" },
  error: { variant: "warning", label: "Error" },
};

export function AgentRow({ name, subLabel, status, icon, lastRun, className }: AgentRowProps) {
  const Icon = iconMap[icon] || Activity;
  const statusInfo = statusMap[status] || statusMap.stopped;

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-[rgba(0,0,0,0.02)]",
        className
      )}
    >
      {/* Icon */}
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-sacco-bg)]">
        <Icon className="size-[18px] text-[var(--color-sacco-blue)]" />
      </div>

      {/* Name + sub-label */}
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[14px] font-medium text-[var(--color-sacco-text)]">
          {name}
        </span>
        <span className="text-[11px] text-[var(--color-sacco-text-caption)]">
          {subLabel}
          {lastRun && (
            <>
              {" · "}
              {new Date(lastRun).toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </>
          )}
        </span>
      </div>

      {/* Status badge */}
      <StatusBadge variant={statusInfo.variant}>{statusInfo.label}</StatusBadge>
    </div>
  );
}

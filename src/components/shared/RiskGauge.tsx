"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface RiskGaugeProps {
  score: number;
  className?: string;
}

function getColor(score: number): string {
  if (score < 20) return "var(--color-sacco-green)";
  if (score < 35) return "var(--color-sacco-amber)";
  return "var(--color-sacco-red)";
}

function getZoneLabel(score: number): string {
  if (score < 20) return "Low";
  if (score < 35) return "Medium";
  return "High";
}

export function RiskGauge({ score, className }: RiskGaugeProps) {
  const clampedScore = Math.max(0, Math.min(100, score));
  const color = getColor(clampedScore);

  // SVG arc parameters
  const size = 140;
  const strokeWidth = 12;
  const radius = 56;
  const cx = size / 2;
  const cy = size / 2 + 10;

  // 180-degree arc: from left (180°) to right (0°) — top half
  const startAngle = Math.PI; // 180 degrees (left)
  const endAngle = 0; // 0 degrees (right)

  // Total arc length
  const arcLength = Math.PI * radius; // half circle

  // Background arc path
  const bgStartX = cx + radius * Math.cos(startAngle);
  const bgStartY = cy + radius * Math.sin(startAngle);
  const bgEndX = cx + radius * Math.cos(endAngle);
  const bgEndY = cy + radius * Math.sin(endAngle);
  const bgD = `M ${bgStartX} ${bgStartY} A ${radius} ${radius} 0 0 1 ${bgEndX} ${bgEndY}`;

  // Colored arc segments
  // Green: 0-20 (first 20% of arc)
  // Amber: 20-35 (next 15% of arc)
  // Red: 35-100 (remaining 65% of arc)
  function getArcSegment(startPct: number, endPct: number) {
    const sAngle = Math.PI - (startPct / 100) * Math.PI;
    const eAngle = Math.PI - (endPct / 100) * Math.PI;
    const sx = cx + radius * Math.cos(sAngle);
    const sy = cy + radius * Math.sin(sAngle);
    const ex = cx + radius * Math.cos(eAngle);
    const ey = cy + radius * Math.sin(eAngle);
    const largeArc = endPct - startPct > 50 ? 1 : 0;
    return `M ${sx} ${sy} A ${radius} ${radius} 0 ${largeArc} 1 ${ex} ${ey}`;
  }

  // Needle angle (score maps from 0 at left to 100 at right)
  const needleAngle = Math.PI - (clampedScore / 100) * Math.PI;
  const needleLength = radius - 16;
  const needleTipX = cx + needleLength * Math.cos(needleAngle);
  const needleTipY = cy + needleLength * Math.sin(needleAngle);

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <svg width={size} height={size * 0.65} viewBox={`0 0 ${size} ${size * 0.8}`}>
        {/* Background arc */}
        <path
          d={bgD}
          fill="none"
          stroke="#E5E5E3"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Green zone: 0-20 */}
        <path
          d={getArcSegment(0, 20)}
          fill="none"
          stroke="var(--color-sacco-green)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          opacity={clampedScore < 20 ? 0.3 : 0.12}
        />

        {/* Amber zone: 20-35 */}
        <path
          d={getArcSegment(20, 35)}
          fill="none"
          stroke="var(--color-sacco-amber)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          opacity={clampedScore >= 20 && clampedScore < 35 ? 0.3 : 0.12}
        />

        {/* Red zone: 35-100 */}
        <path
          d={getArcSegment(35, 100)}
          fill="none"
          stroke="var(--color-sacco-red)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          opacity={clampedScore >= 35 ? 0.3 : 0.12}
        />

        {/* Active colored arc up to score */}
        <path
          d={getArcSegment(0, clampedScore)}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          opacity={0.85}
        />

        {/* Needle */}
        <line
          x1={cx}
          y1={cy}
          x2={needleTipX}
          y2={needleTipY}
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
        />

        {/* Center dot */}
        <circle cx={cx} cy={cy} r={4} fill={color} />
      </svg>

      {/* Score display */}
      <div className="-mt-4 flex flex-col items-center">
        <span className="text-2xl font-semibold text-[var(--color-sacco-text)]">
          {clampedScore}
        </span>
        <span
          className="text-[12px] font-medium uppercase tracking-wide"
          style={{ color }}
        >
          {getZoneLabel(clampedScore)} Risk
        </span>
      </div>
    </div>
  );
}

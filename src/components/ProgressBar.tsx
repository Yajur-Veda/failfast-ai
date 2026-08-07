"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  label?: string;
  color?: "green" | "cyan" | "red" | "yellow" | "purple";
  showValue?: boolean;
  className?: string;
}

const COLORS = {
  green: "bg-neon-green",
  cyan: "bg-neon-cyan",
  red: "bg-neon-red",
  yellow: "bg-neon-yellow",
  purple: "bg-neon-purple",
};

export function ProgressBar({ value, label, color = "green", showValue = true, className }: ProgressBarProps) {
  return (
    <div className={cn("space-y-1", className)}>
      {(label || showValue) && (
        <div className="flex justify-between text-xs font-mono">
          {label && <span className="text-muted">{label}</span>}
          {showValue && <span className="text-foreground">{value}%</span>}
        </div>
      )}
      <div className="h-1.5 bg-surface-elevated rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-1000 ease-out", COLORS[color])}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}

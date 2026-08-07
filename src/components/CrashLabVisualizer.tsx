"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface CrashLabVisualizerProps {
  agentName?: string;
  currentLevel?: number;
  totalLevels?: number;
  systemStatus?: { label: string; status: "pass" | "warning" | "fail" }[];
  isRunning?: boolean;
  className?: string;
}

const STATUS_ICON = {
  pass: "✓",
  warning: "⚠",
  fail: "✕",
};

const STATUS_COLOR = {
  pass: "text-neon-green",
  warning: "text-neon-yellow",
  fail: "text-neon-red",
};

export function CrashLabVisualizer({
  agentName = "CLAUDE",
  currentLevel = 1,
  totalLevels = 7,
  systemStatus = [],
  isRunning = false,
  className,
}: CrashLabVisualizerProps) {
  const [displayLevel, setDisplayLevel] = useState(currentLevel);
  const progress = (displayLevel / totalLevels) * 100;

  useEffect(() => {
    setDisplayLevel(currentLevel);
  }, [currentLevel]);

  return (
    <div className={cn("glass-panel p-0 overflow-hidden relative scanlines", className)}>
      <div className="border-b border-border px-4 py-2 flex items-center justify-between bg-surface-elevated/50">
        <span className="font-mono text-xs text-neon-cyan tracking-widest">AI AGENT CRASH LAB</span>
        <div className="flex items-center gap-2">
          <div className={cn("status-led", isRunning ? "status-led-active animate-pulse-glow" : "bg-muted/30")} />
          <span className="text-xs font-mono text-muted">{isRunning ? "ACTIVE" : "STANDBY"}</span>
        </div>
      </div>

      <div className="p-5 space-y-5 font-mono text-sm">
        <div>
          <span className="text-muted text-xs">AGENT:</span>
          <div className="text-neon-green font-semibold mt-0.5">{agentName.toUpperCase()}</div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-muted">PROGRESS</span>
            <span className="text-neon-cyan">LEVEL {displayLevel}</span>
          </div>
          <div className="h-3 bg-surface-elevated rounded overflow-hidden border border-border">
            <div
              className="h-full bg-gradient-to-r from-neon-green to-neon-cyan transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {systemStatus.length > 0 && (
          <div>
            <div className="text-xs text-muted mb-2">SYSTEM STATUS</div>
            <div className="space-y-1">
              {systemStatus.map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <span className={cn("w-4", STATUS_COLOR[s.status])}>{STATUS_ICON[s.status]}</span>
                  <span className="text-foreground/80">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-3 border-t border-border text-center">
          {isRunning ? (
            <span className="text-neon-red animate-pulse-glow text-xs tracking-wider">
              💥 CRASH TEST IN PROGRESS
            </span>
          ) : (
            <span className="text-muted text-xs">AWAITING AGENT</span>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { cn, renderDifficulty } from "@/lib/utils";
import type { Challenge } from "@/lib/types";
import { usePlatformMode } from "@/components/PlatformModeProvider";

interface ChallengeCardProps {
  challenge: Challenge;
  className?: string;
}

export function ChallengeCard({ challenge, className }: ChallengeCardProps) {
  const { mode } = usePlatformMode();

  return (
    <div className={cn("glass-panel p-6 hover:border-neon-green/30 transition-all duration-300 group", className)}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-2xl">{challenge.icon}</span>
          <h3 className="text-lg font-bold mt-2 group-hover:text-neon-green transition-colors">
            {challenge.name.toUpperCase()}
          </h3>
        </div>
        <span className="badge text-[10px]">{challenge.category}</span>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted">Difficulty</span>
          <span className="text-neon-yellow font-mono text-xs">{renderDifficulty(challenge.difficulty)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Levels</span>
          <span className="font-mono">{challenge.levels}</span>
        </div>
        <div>
          <span className="text-muted text-xs">Skills Tested</span>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {challenge.skills.map((skill) => (
              <span key={skill} className="px-2 py-0.5 text-xs bg-surface-elevated border border-border rounded font-mono">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="flex justify-between pt-2 border-t border-border">
          <span className="text-muted text-xs">Estimated Time</span>
          <span className="text-xs font-mono">{challenge.estimatedTime}</span>
        </div>
      </div>

      <div className="flex gap-2 mt-5">
        {mode === "live" ? (
          <>
            <Link
              href={`/run/?challenge=${challenge.id}`}
              className="btn-primary flex-1 text-sm py-2.5 text-center"
            >
              Test Your Agent
            </Link>
            <Link
              href={`/crash-test/?challenge=${challenge.id}&demo=true`}
              className="btn-secondary text-sm py-2.5 px-3"
              title="Watch simulated demo"
            >
              Demo
            </Link>
          </>
        ) : (
          <Link
            href={`/crash-test/?challenge=${challenge.id}&demo=true`}
            className="btn-primary flex-1 text-sm py-2.5 text-center"
          >
            Watch Demo
          </Link>
        )}
      </div>
    </div>
  );
}

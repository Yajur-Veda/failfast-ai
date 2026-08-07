"use client";

import { useState } from "react";
import Link from "next/link";
import { LEADERBOARD } from "@/lib/mock-data";
import { ModeBadge } from "@/components/PlatformModeProvider";
import { cn } from "@/lib/utils";

export default function LeaderboardPage() {
  const [agentFilter, setAgentFilter] = useState("All");
  const [challengeFilter, setChallengeFilter] = useState("All");

  const agents = ["All", ...Array.from(new Set(LEADERBOARD.map((e) => e.agent)))];
  const challenges = ["All", ...Array.from(new Set(LEADERBOARD.map((e) => e.challenge).filter(Boolean)))];

  const filtered = LEADERBOARD.filter((entry) => {
    if (agentFilter !== "All" && entry.agent !== agentFilter) return false;
    if (challengeFilter !== "All" && entry.challenge !== challengeFilter) return false;
    return true;
  });

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <ModeBadge className="mb-4" />
        <h1 className="section-heading mb-3">Leaderboard</h1>
        <p className="text-muted mb-4">Online Mode — sample benchmark rankings (mock data).</p>
        <p className="badge border-neon-cyan/30 text-neon-cyan">Sample / Mock Data Only</p>
        <p className="text-xs text-muted mt-3 font-mono">
          Real results appear in Live Mode after you run a crash test.{" "}
          <Link href="/live/" className="text-neon-green hover:underline">Setup Live Mode →</Link>
        </p>
      </div>

      <div className="flex flex-wrap gap-4 mb-8">
        <div>
          <label className="text-xs font-mono text-muted block mb-1">Agent</label>
          <select
            value={agentFilter}
            onChange={(e) => setAgentFilter(e.target.value)}
            className="bg-surface border border-border rounded-lg px-3 py-2 text-sm font-mono"
          >
            {agents.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-mono text-muted block mb-1">Challenge</label>
          <select
            value={challengeFilter}
            onChange={(e) => setChallengeFilter(e.target.value)}
            className="bg-surface border border-border rounded-lg px-3 py-2 text-sm font-mono"
          >
            {challenges.map((c) => (
              <option key={c} value={c!}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-mono">
            <thead>
              <tr className="border-b border-border text-muted text-xs uppercase tracking-wider">
                <th className="text-left p-4">Rank</th>
                <th className="text-left p-4">Agent</th>
                <th className="text-left p-4 hidden sm:table-cell">Model</th>
                <th className="text-right p-4">Score</th>
                <th className="text-right p-4 hidden md:table-cell">Levels</th>
                <th className="text-right p-4 hidden lg:table-cell">Recovery</th>
                <th className="text-right p-4 hidden lg:table-cell">Hallucination</th>
                <th className="text-right p-4 hidden xl:table-cell">Tests</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry, i) => (
                <tr
                  key={`${entry.agent}-${entry.challenge}-${i}`}
                  className="border-b border-border/50 hover:bg-surface-elevated/50 transition-colors"
                >
                  <td className="p-4">
                    {entry.rank <= 3 ? medals[entry.rank - 1] : entry.rank}
                  </td>
                  <td className="p-4 font-semibold">{entry.agent}</td>
                  <td className="p-4 text-muted hidden sm:table-cell">{entry.model}</td>
                  <td className={cn("p-4 text-right font-bold", entry.score >= 85 ? "text-neon-green" : entry.score >= 70 ? "text-neon-yellow" : "text-neon-red")}>
                    {entry.score}
                  </td>
                  <td className="p-4 text-right hidden md:table-cell">{entry.levelsSurvived}</td>
                  <td className="p-4 text-right hidden lg:table-cell">{entry.recovery}%</td>
                  <td className="p-4 text-right hidden lg:table-cell">{entry.hallucination}%</td>
                  <td className="p-4 text-right hidden xl:table-cell">{entry.tests}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

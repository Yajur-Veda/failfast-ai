"use client";

import Link from "next/link";
import { BarChart3, FlaskConical, Play, Terminal, Trophy, ArrowRight } from "lucide-react";
import { CHALLENGES } from "@/lib/mock-data";
import { ChallengeCard } from "@/components/ChallengeCard";

export default function AnalyseModePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="section-heading mb-3">Analyse Mode</h1>
        <p className="text-muted max-w-2xl leading-relaxed">
          Explore challenges, watch simulated crash tests, and review sample benchmark results.
          Mock data only — switch to Live Mode to test your own agent.
        </p>
      </div>

      <div className="glass-panel p-6 mb-12 border-neon-cyan/20">
        <h2 className="font-bold mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-neon-cyan" /> What you can do in Analyse Mode
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: FlaskConical, label: "Browse challenges", href: "/challenges/" },
            { icon: Play, label: "Watch demo crash tests", href: "/crash-test/?demo=true" },
            { icon: Trophy, label: "View sample leaderboard", href: "/leaderboard/" },
            { icon: BarChart3, label: "Compare mock agents", href: "/compare/" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="glass-panel p-4 hover:border-neon-cyan/40 transition-all group"
            >
              <item.icon className="w-5 h-5 text-neon-cyan mb-2 group-hover:text-neon-green transition-colors" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-2">Sample Demo Crash Test</h2>
        <p className="text-muted text-sm mb-4">
          Watch a pre-recorded simulation of a 7-level stopwatch challenge with chaos events.
        </p>
        <Link href="/crash-test/?demo=true" className="btn-primary">
          <Play className="w-4 h-4" /> Watch Demo
        </Link>
      </div>

      <div className="mb-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold mb-1">Challenge Library</h2>
            <p className="text-muted text-sm">Preview challenges — demos only in Analyse Mode</p>
          </div>
          <Link href="/challenges/" className="btn-ghost text-sm">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHALLENGES.slice(0, 3).map((c) => (
            <ChallengeCard key={c.id} challenge={c} />
          ))}
        </div>
      </div>

      <div className="glass-panel p-8 border-neon-green/20 text-center">
        <Terminal className="w-8 h-8 text-neon-green mx-auto mb-3" />
        <h3 className="text-lg font-bold mb-2">Ready to test your agent?</h3>
        <p className="text-muted text-sm mb-4 max-w-md mx-auto">
          Live Mode runs on your machine — connect Cursor, Codex, or Claude Code via CLI
          and get a real performance report.
        </p>
        <Link href="/live/" className="btn-primary">
          Switch to Live Mode <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

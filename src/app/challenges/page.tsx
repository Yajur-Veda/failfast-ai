"use client";

import { useState } from "react";
import { ChallengeCard } from "@/components/ChallengeCard";
import { CHALLENGES, CATEGORIES } from "@/lib/mock-data";
import { ModeBadge, usePlatformMode } from "@/components/PlatformModeProvider";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function ChallengesPage() {
  const [category, setCategory] = useState<string>("All");
  const { mode } = usePlatformMode();

  const filtered =
    category === "All"
      ? CHALLENGES
      : CHALLENGES.filter((c) => c.category === category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <ModeBadge className="mb-4" />
        <h1 className="section-heading mb-3">Challenge Library</h1>
        <p className="text-muted max-w-2xl">
          {mode === "live"
            ? "Pick a challenge and test your agent from the Launch Pad."
            : "Preview adversarial challenges. In Online Mode, watch demo simulations only."}
        </p>
        {mode === "online" && (
          <p className="text-xs font-mono text-neon-cyan mt-3">
            Sample data · <Link href="/live/" className="hover:underline">Switch to Live Mode</Link> to benchmark your agent
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "px-4 py-2 text-sm font-mono rounded-lg border transition-all",
              category === cat
                ? "border-neon-green/50 bg-neon-green/10 text-neon-green"
                : "border-border text-muted hover:border-border-bright hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted text-center py-12 font-mono">No challenges in this category.</p>
      )}
    </div>
  );
}

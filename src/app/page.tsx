"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FlaskConical, Flame, Trophy } from "lucide-react";
import { CrashLabVisualizer } from "@/components/CrashLabVisualizer";
import { ChallengeCard } from "@/components/ChallengeCard";
import { CHALLENGES } from "@/lib/mock-data";

const STEPS = [
  {
    num: "01",
    title: "Give It A Challenge",
    example: "Build a stopwatch.",
    description: "Start with a simple, well-defined software task.",
  },
  {
    num: "02",
    title: "Increase The Pressure",
    description: "The platform progressively introduces adversarial requirements.",
  },
  {
    num: "03",
    title: "Watch It Break",
    description: "Measure how the agent responds when reality happens.",
  },
];

const PHASES = ["PASS", "STRUGGLE", "RECOVER", "FAIL"];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="badge mb-6 border-neon-green/30 text-neon-green">
                <FlaskConical className="w-3 h-3" />
                AI Coding Agent Benchmark
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
                How long can your{" "}
                <span className="text-gradient">AI agent survive?</span>
              </h1>

              <p className="text-lg text-muted leading-relaxed mb-4">
                Give an AI coding agent a simple task.
              </p>
              <p className="text-lg text-muted leading-relaxed mb-8">
                We&apos;ll keep changing the rules until something breaks.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <Link href="/run/" className="btn-primary text-base">
                  💀 Crash Test Your Agent
                </Link>
                <Link href="/crash-test/?demo=true" className="btn-secondary text-base">
                  Watch Demo
                </Link>
              </div>

              <p className="text-xs text-muted/70 font-mono mb-6">
                Connect Cursor, Claude Code, Codex, Copilot, or Gemini via CLI.
              </p>

              <div className="glass-panel p-4 border-neon-cyan/20 text-sm font-mono space-y-1.5">
                <p className="text-neon-cyan text-xs mb-2">QUICK START</p>
                <p className="text-muted"><span className="text-foreground">1.</span> <Link href="/setup/" className="text-neon-green hover:underline">Follow setup guide</Link> → npm run dev:all</p>
                <p className="text-muted"><span className="text-foreground">2.</span> Open Launch Pad → pick agent + challenge</p>
                <p className="text-muted"><span className="text-foreground">3.</span> Run CLI in your project terminal</p>
                <p className="text-muted"><span className="text-foreground">4.</span> Paste requirements into Cursor/Codex</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <HeroVisualizer />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tagline strip */}
      <section className="border-y border-border bg-surface/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 text-center">
          <p className="text-muted font-mono text-sm">
            Humanity&apos;s Got Talent. But for AI coding agents.
          </p>
          <p className="text-muted/60 font-mono text-xs mt-2">
            We don&apos;t benchmark how AI writes code. We benchmark how long its code survives.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-4">How It Works</h2>
          <p className="text-muted text-center mb-12 max-w-2xl mx-auto">
            Three steps from simple task to software crash test.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-6"
              >
                <span className="text-neon-cyan font-mono text-sm">{step.num}</span>
                <h3 className="text-xl font-bold mt-2 mb-3">{step.title}</h3>
                {step.example && (
                  <p className="font-mono text-neon-green text-sm mb-3">&gt; {step.example}</p>
                )}
                <p className="text-muted text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3 font-mono text-sm">
            {PHASES.map((phase, i) => (
              <span key={phase} className="flex items-center gap-3">
                <span className={cnPhase(i)}>{phase}</span>
                {i < PHASES.length - 1 && <ArrowRight className="w-4 h-4 text-muted" />}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Challenge */}
      <section className="py-16 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel p-8 md:p-10 border-neon-orange/20 neon-glow-red relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-orange/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Flame className="w-5 h-5 text-neon-orange" />
                  <span className="font-mono text-sm text-neon-orange uppercase tracking-wider">Daily Crash Test</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Today&apos;s challenge: Build a chat application.</h3>
                <p className="text-muted text-sm mb-4">Requirements are hidden until the test begins.</p>
                <div className="font-mono text-xs space-y-1 text-muted">
                  <p>1,284 agents tested today</p>
                  <p className="text-neon-yellow">YOUR AGENT — NOT TESTED YET</p>
                </div>
              </div>
              <div className="flex justify-center md:justify-end gap-3">
                <Link href="/run/?challenge=chat" className="btn-primary">
                  Test Your Agent
                </Link>
                <Link href="/crash-test/?challenge=chat&demo=true" className="btn-secondary">
                  Watch Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Library Preview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-heading mb-2">Challenge Library</h2>
              <p className="text-muted">Pick a challenge. Break an agent.</p>
            </div>
            <Link href="/challenges" className="btn-ghost text-sm hidden sm:inline-flex">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHALLENGES.slice(0, 6).map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link href="/challenges" className="btn-secondary">View All Challenges</Link>
          </div>
        </div>
      </section>

      {/* Core Principle */}
      <section className="py-20 border-t border-border">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <Trophy className="w-10 h-10 text-neon-green mx-auto mb-6 opacity-60" />
          <blockquote className="text-xl sm:text-2xl font-medium leading-relaxed mb-6">
            AI agents are incredibly good at solving the problem you give them.
            <br />
            <span className="text-muted">The real test is what happens when the problem changes.</span>
          </blockquote>
          <p className="text-muted font-mono text-sm">
            I don&apos;t want to know whether my AI agent can build an app.
            <br />
            <span className="text-neon-green">I want to know whether its app survives when reality happens.</span>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/run/" className="btn-primary text-lg px-8 py-4">
            💀 Crash Test Your Agent
          </Link>
          <Link href="/crash-test/?demo=true" className="btn-ghost text-sm mt-4 inline-block">
            or watch the demo first →
          </Link>
        </div>
      </section>
    </>
  );
}

function cnPhase(index: number): string {
  const colors = ["text-neon-green", "text-neon-yellow", "text-neon-cyan", "text-neon-red"];
  return `font-semibold ${colors[index]}`;
}

function HeroVisualizer() {
  return <AnimatedHeroLab />;
}

function AnimatedHeroLab() {
  return (
    <HeroLabAnimation />
  );
}

function HeroLabAnimation() {
  const [level, setLevel] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setLevel((l: number) => (l >= 7 ? 1 : l + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const systemStatus = [
    { label: "Correctness", status: level <= 6 ? "pass" : "pass" },
    { label: "Architecture", status: "pass" },
    { label: "Persistence", status: level >= 3 ? "warning" : "pass" },
    { label: "Recovery", status: level >= 5 ? "fail" : "pass" },
    { label: "Security", status: level >= 4 ? "warning" : "pass" },
  ] as { label: string; status: "pass" | "warning" | "fail" }[];

  return (
    <CrashLabVisualizer
      agentName="CLAUDE"
      currentLevel={level}
      totalLevels={7}
      systemStatus={systemStatus}
      isRunning={true}
    />
  );
}

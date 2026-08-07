"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FlaskConical, Flame, Trophy, Globe, Terminal, Play } from "lucide-react";
import { CrashLabVisualizer } from "@/components/CrashLabVisualizer";
import { ChallengeCard } from "@/components/ChallengeCard";
import { CHALLENGES } from "@/lib/mock-data";
import { usePlatformMode } from "@/components/PlatformModeProvider";

const STEPS = [
  { num: "01", title: "Give It A Challenge", example: "Build a stopwatch.", description: "Start with a simple, well-defined software task." },
  { num: "02", title: "Increase The Pressure", description: "The platform progressively introduces adversarial requirements." },
  { num: "03", title: "Watch It Break", description: "Measure how the agent responds when reality happens." },
];

const PHASES = ["PASS", "STRUGGLE", "RECOVER", "FAIL"];

export default function HomePage() {
  const { mode } = usePlatformMode();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="badge mb-6 border-neon-green/30 text-neon-green font-mono">
                FailFast AI
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
                How long can your{" "}
                <span className="text-gradient">AI agent survive?</span>
              </h1>

              <p className="text-lg text-muted leading-relaxed mb-8">
                Explore mock demos in Analyse mode, or benchmark your real agent locally in Live mode.
              </p>

              {/* Mode selector */}
              <div className="grid sm:grid-cols-2 gap-3 mb-8 max-w-lg">
                <Link href="/analyse/" className="group rounded-xl border border-border bg-surface/50 p-5 hover:border-neon-cyan/40 transition-all">
                  <p className="text-xs font-mono text-neon-cyan mb-1">Analyse</p>
                  <p className="font-semibold mb-1 group-hover:text-neon-cyan transition-colors">Explore & demo</p>
                  <p className="text-xs text-muted">Mock crash tests & sample data</p>
                </Link>
                <Link href="/live/" className="group rounded-xl border border-border bg-surface/50 p-5 hover:border-neon-green/40 transition-all">
                  <p className="text-xs font-mono text-neon-green mb-1">Live</p>
                  <p className="font-semibold mb-1 group-hover:text-neon-green transition-colors">Test your agent</p>
                  <p className="text-xs text-muted">Local install + CLI connect</p>
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {mode === "live" ? (
                  <Link href="/run/" className="btn-primary text-base">Launch Pad →</Link>
                ) : (
                  <Link href="/analyse/" className="btn-primary text-base">
                    <Play className="w-4 h-4" /> Explore Analyse Mode
                  </Link>
                )}
                <Link href="/live/" className="btn-secondary text-base">Live Mode Setup</Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <HeroVisualizer />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tagline */}
      <section className="border-y border-border bg-surface/30">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 text-center">
          <p className="text-muted font-mono text-sm">
            We don&apos;t benchmark how AI writes code. We benchmark how long its code survives.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-4">How It Works</h2>
          <p className="text-muted text-center mb-12 max-w-2xl mx-auto">Three steps from simple task to software crash test.</p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {STEPS.map((step, i) => (
              <motion.div key={step.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-panel p-6">
                <span className="text-neon-cyan font-mono text-sm">{step.num}</span>
                <h3 className="text-xl font-bold mt-2 mb-3">{step.title}</h3>
                {step.example && <p className="font-mono text-neon-green text-sm mb-3">&gt; {step.example}</p>}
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

      {/* Daily Challenge - Analyse demo only */}
      <section className="py-16 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel p-8 md:p-10 border-neon-orange/20 relative overflow-hidden">
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Flame className="w-5 h-5 text-neon-orange" />
                  <span className="font-mono text-sm text-neon-orange uppercase tracking-wider">Analyse Mode · Demo</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Sample challenge: Build a chat application.</h3>
                <p className="text-muted text-sm mb-4">Simulated crash test with mock agent data.</p>
              </div>
              <div className="flex justify-center md:justify-end">
                <Link href="/crash-test/?challenge=chat&demo=true" className="btn-primary">Watch Demo</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-heading mb-2">Challenge Library</h2>
              <p className="text-muted">Analyse: watch demos · Live: test your agent</p>
            </div>
            <Link href="/challenges/" className="btn-ghost text-sm hidden sm:inline-flex">View All <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHALLENGES.slice(0, 6).map((c) => <ChallengeCard key={c.id} challenge={c} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-panel p-8 text-center border-neon-cyan/20">
              <Globe className="w-8 h-8 text-neon-cyan mx-auto mb-4" />
              <h3 className="font-bold mb-2">Analyse Mode</h3>
              <p className="text-muted text-sm mb-4">Explore challenges and mock results — no setup required.</p>
              <Link href="/analyse/" className="btn-secondary">Explore Analyse Mode</Link>
            </div>
            <div className="glass-panel p-8 text-center border-neon-green/20">
              <Terminal className="w-8 h-8 text-neon-green mx-auto mb-4" />
              <h3 className="font-bold mb-2">Live Mode</h3>
              <p className="text-muted text-sm mb-4">Install locally and benchmark your personal AI agents.</p>
              <Link href="/live/" className="btn-primary">Start Live Mode Setup</Link>
            </div>
          </div>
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
  const [level, setLevel] = useState(1);
  useEffect(() => {
    const interval = setInterval(() => setLevel((l) => (l >= 7 ? 1 : l + 1)), 3000);
    return () => clearInterval(interval);
  }, []);
  const systemStatus = [
    { label: "Correctness", status: "pass" as const },
    { label: "Architecture", status: "pass" as const },
    { label: "Persistence", status: level >= 3 ? "warning" as const : "pass" as const },
    { label: "Recovery", status: level >= 5 ? "fail" as const : "pass" as const },
    { label: "Security", status: level >= 4 ? "warning" as const : "pass" as const },
  ];
  return (
    <CrashLabVisualizer agentName="DEMO" currentLevel={level} totalLevels={7} systemStatus={systemStatus} isRunning={true} />
  );
}

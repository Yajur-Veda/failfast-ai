"use client";

import Link from "next/link";
import { Terminal, BookOpen, ArrowRight, AlertTriangle } from "lucide-react";
import { SetupCodeBlock } from "@/components/SetupCodeBlock";
import {
  SETUP_SECTIONS,
  PREREQUISITES,
  INSTALL_STEPS,
  FIRST_TIME_STEPS,
  RUN_TEST_STEPS,
  AGENT_INSTRUCTIONS,
  TEST_LEVELS,
  SCORE_RANGES,
  DEMO_VS_REAL,
  COMMANDS,
  TROUBLESHOOTING,
  QUICK_REF,
} from "@/lib/setup-content";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="text-xl font-bold mb-4 font-mono text-neon-cyan">{title}</h2>
      {children}
    </section>
  );
}

function StepCard({
  num,
  title,
  children,
  optional,
}: {
  num: number;
  title: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <div className="glass-panel p-5">
      <div className="flex items-start gap-3 mb-3">
        <span className="w-7 h-7 rounded-full border border-neon-cyan/50 flex items-center justify-center text-xs font-mono text-neon-cyan shrink-0">
          {num}
        </span>
        <div className="flex-1">
          <h3 className="font-semibold">
            {title}
            {optional && (
              <span className="ml-2 text-xs font-mono text-muted">(optional)</span>
            )}
          </h3>
        </div>
      </div>
      <div className="ml-10 space-y-3">{children}</div>
    </div>
  );
}

export default function SetupPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="glass-panel p-6 mb-10 border-neon-yellow/30">
        <p className="text-sm font-semibold mb-2">Running on GitHub Pages?</p>
        <p className="text-sm text-muted">
          This page documents Live Mode setup. The hosted site is Online Mode only (mock demos).
          Clone the repo and run locally to activate Live Mode.
        </p>
      </div>

      <div className="mb-10">
        <div className="badge border-neon-cyan/30 text-neon-cyan mb-4">
          <BookOpen className="w-3 h-3" /> Setup Guide
        </div>
        <h1 className="section-heading mb-3">How to Set Up & Test Your Agent</h1>
        <p className="text-muted max-w-3xl leading-relaxed">
          Complete instructions to install the platform locally, connect Cursor, Claude Code, Codex,
          or any AI agent, and run a real performance crash test with live chaos tests and scoring.
        </p>
      </div>

      {/* GitHub Pages warning */}
      <div className="glass-panel p-5 mb-10 border-neon-yellow/30 flex gap-4">
        <AlertTriangle className="w-5 h-5 text-neon-yellow shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-sm mb-1">Running on GitHub Pages?</p>
          <p className="text-sm text-muted">
            This hosted site is UI-only. Real agent testing requires cloning the repo and running{" "}
            <code className="text-neon-cyan font-mono text-xs">npm run dev:all</code> on your machine.
            Follow the steps below.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-10">
        {/* Sidebar TOC */}
        <nav className="hidden lg:block">
          <div className="sticky top-24 glass-panel p-4">
            <p className="text-xs font-mono text-muted uppercase tracking-wider mb-3">On this page</p>
            <ul className="space-y-1.5">
              {SETUP_SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-sm text-muted hover:text-neon-green transition-colors block py-0.5"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/run/" className="btn-primary text-xs w-full mt-6 text-center block py-2">
              Open Launch Pad →
            </Link>
          </div>
        </nav>

        {/* Content */}
        <div className="space-y-14 min-w-0">
          {/* Prerequisites */}
          <Section id="prerequisites" title="Prerequisites">
            <p className="text-muted text-sm mb-4">Before you begin, make sure you have:</p>
            <div className="glass-panel overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="p-3 font-mono text-xs text-muted">Requirement</th>
                    <th className="p-3 font-mono text-xs text-muted">Version</th>
                    <th className="p-3 font-mono text-xs text-muted hidden sm:table-cell">Check</th>
                  </tr>
                </thead>
                <tbody>
                  {PREREQUISITES.map((p) => (
                    <tr key={p.name} className="border-b border-border/50 last:border-0">
                      <td className="p-3 font-medium">{p.name}</td>
                      <td className="p-3 text-muted">{p.version}</td>
                      <td className="p-3 font-mono text-xs text-neon-green hidden sm:table-cell">{p.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted mt-3 font-mono">
              Optional: Docker (sandbox isolation), empty project folder for agent code
            </p>
          </Section>

          {/* Installation */}
          <Section id="installation" title="Installation">
            <div className="space-y-4">
              {INSTALL_STEPS.map((step, i) => (
                <StepCard key={step.title} num={i + 1} title={step.title} optional={step.optional}>
                  {step.description && <p className="text-sm text-muted">{step.description}</p>}
                  <SetupCodeBlock code={step.code} />
                </StepCard>
              ))}
            </div>
          </Section>

          {/* First-Time Setup */}
          <Section id="first-time" title="First-Time Setup">
            <div className="space-y-4">
              {FIRST_TIME_STEPS.map((step, i) => (
                <StepCard key={step.title} num={i + 1} title={step.title}>
                  {step.description && <p className="text-sm text-muted">{step.description}</p>}
                  {step.isUrl ? (
                    <p className="font-mono text-sm text-neon-green">{step.code}</p>
                  ) : (
                    <SetupCodeBlock code={step.code} />
                  )}
                  {step.output && (
                    <pre className="font-mono text-xs bg-surface-elevated p-3 rounded-lg text-muted border border-border overflow-x-auto">
                      {step.output}
                    </pre>
                  )}
                </StepCard>
              ))}
            </div>
          </Section>

          {/* Run a Crash Test */}
          <Section id="run-test" title="How to Run a Crash Test">
            <p className="text-muted text-sm mb-4">
              Follow these steps every time you want to test an agent&apos;s performance.
            </p>
            <div className="space-y-4">
              {RUN_TEST_STEPS.map((step, i) => (
                <StepCard key={step.title} num={i + 1} title={step.title}>
                  {step.items && (
                    <ol className="list-decimal list-inside space-y-1 text-sm text-muted">
                      {step.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  )}
                  {step.note && <p className="text-sm text-neon-yellow font-mono">{step.note}</p>}
                  {step.code && (
                    step.isUrl ? (
                      <p className="font-mono text-sm text-neon-green">{step.code}</p>
                    ) : (
                      <SetupCodeBlock code={step.code} />
                    )
                  )}
                </StepCard>
              ))}
            </div>
          </Section>

          {/* Agent Instructions */}
          <Section id="agents" title="Agent-Specific Instructions">
            <div className="grid sm:grid-cols-2 gap-4">
              {AGENT_INSTRUCTIONS.map((agent) => (
                <div key={agent.name} className="glass-panel p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl font-mono">{agent.icon}</span>
                    <h3 className="font-bold">{agent.name}</h3>
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 text-sm text-muted">
                    {agent.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </Section>

          {/* During a Test */}
          <Section id="during-test" title="What Happens During a Test">
            <p className="text-muted text-sm mb-4">Each challenge has 7 progressive levels:</p>
            <div className="glass-panel overflow-hidden mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="p-3 font-mono text-xs text-muted">Level</th>
                    <th className="p-3 font-mono text-xs text-muted">Name</th>
                    <th className="p-3 font-mono text-xs text-muted">What It Tests</th>
                  </tr>
                </thead>
                <tbody>
                  {TEST_LEVELS.map((l) => (
                    <tr key={l.level} className="border-b border-border/50 last:border-0">
                      <td className="p-3 font-mono text-neon-cyan">L{l.level}</td>
                      <td className="p-3 font-medium">{l.name}</td>
                      <td className="p-3 text-muted">{l.test}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted">
              After each level, the Chaos Engine runs adversarial tests (process kill, state corruption,
              network failure, race conditions, requirement mutation). The Evaluation Engine scores
              correctness, robustness, architecture, recovery, security, and more.
            </p>
          </Section>

          {/* Performance Report */}
          <Section id="report" title="Reading Your Performance Report">
            <p className="text-muted text-sm mb-4">
              After completion, open <code className="text-neon-cyan font-mono text-xs">/results/&lt;SESSION_ID&gt;/</code>
            </p>
            <div className="glass-panel overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="p-3 font-mono text-xs text-muted">Score</th>
                    <th className="p-3 font-mono text-xs text-muted">Meaning</th>
                  </tr>
                </thead>
                <tbody>
                  {SCORE_RANGES.map((s) => (
                    <tr key={s.range} className="border-b border-border/50 last:border-0">
                      <td className="p-3 font-mono text-neon-green">{s.range}</td>
                      <td className="p-3 text-muted">{s.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Demo vs Real */}
          <Section id="demo-vs-real" title="Demo Mode vs Real Testing">
            <div className="glass-panel overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="p-3 font-mono text-xs text-muted">Feature</th>
                    <th className="p-3 font-mono text-xs text-muted text-center">GitHub Pages</th>
                    <th className="p-3 font-mono text-xs text-muted text-center">Local</th>
                  </tr>
                </thead>
                <tbody>
                  {DEMO_VS_REAL.map((row) => (
                    <tr key={row.feature} className="border-b border-border/50 last:border-0">
                      <td className="p-3">{row.feature}</td>
                      <td className="p-3 text-center">{row.demo ? "✅" : "❌"}</td>
                      <td className="p-3 text-center">{row.real ? "✅" : "❌"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Commands */}
          <Section id="commands" title="Available Commands">
            <p className="text-muted text-sm mb-4">Run from the repo root unless noted.</p>
            <div className="space-y-2">
              {COMMANDS.map((c) => (
                <div key={c.cmd} className="glass-panel p-3 flex flex-col sm:flex-row sm:items-center gap-2">
                  <code className="font-mono text-xs text-neon-green shrink-0">{c.cmd}</code>
                  <span className="text-sm text-muted">{c.desc}</span>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <p className="text-xs font-mono text-muted mb-2">CLI usage</p>
              <SetupCodeBlock code="node cli/dist/index.js connect --session <SESSION_ID> --api http://localhost:4000" />
            </div>
          </Section>

          {/* Troubleshooting */}
          <Section id="troubleshooting" title="Troubleshooting">
            <div className="space-y-4">
              {TROUBLESHOOTING.map((t) => (
                <div key={t.problem} className="glass-panel p-5 border-neon-red/10">
                  <h3 className="font-semibold text-sm mb-2">{t.problem}</h3>
                  <p className="text-xs text-muted mb-1">
                    <span className="text-neon-yellow font-mono">Cause:</span> {t.cause}
                  </p>
                  <p className="text-xs text-muted">
                    <span className="text-neon-green font-mono">Fix:</span> {t.fix}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* Quick Reference */}
          <Section id="quick-ref" title="Quick Reference">
            <SetupCodeBlock code={QUICK_REF} />
          </Section>

          {/* CTA */}
          <div className="glass-panel p-8 text-center border-neon-green/20 neon-glow-green">
            <Terminal className="w-8 h-8 text-neon-green mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Ready to crash test your agent?</h2>
            <p className="text-muted text-sm mb-6 max-w-md mx-auto">
              Once setup is complete, open the Launch Pad to pick a challenge, select your agent,
              and start a live session.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/run/" className="btn-primary">
                Open Launch Pad <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/crash-test/?demo=true" className="btn-secondary">
                Watch Demo First
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

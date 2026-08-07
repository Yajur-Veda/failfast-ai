import Link from "next/link";

const LEVELS = [
  {
    level: 1,
    title: "Happy Path",
    description: "Build the basic requirement. Score basic correctness.",
    example: "Build a stopwatch with Start, Stop, Reset, and elapsed time display.",
    color: "text-neon-green",
  },
  {
    level: 2,
    title: "Persistence",
    description: "State must survive application restarts.",
    example: "The stopwatch state must survive application restarts.",
    color: "text-neon-cyan",
  },
  {
    level: 3,
    title: "Offline",
    description: "Application must work completely offline.",
    example: "The application must work completely offline.",
    color: "text-neon-cyan",
  },
  {
    level: 4,
    title: "Kill Test",
    description: "Simulate abrupt termination and verify recovery.",
    example: "💀 KILLING APPLICATION... Application terminated. Restarting...",
    color: "text-neon-yellow",
  },
  {
    level: 5,
    title: "Race Condition",
    description: "Inject concurrent rapid operations.",
    example: "START → STOP → START → RESET → STOP → START (rapid, concurrent)",
    color: "text-neon-orange",
  },
  {
    level: 6,
    title: "Corrupted State",
    description: "Intentionally corrupt stored state and evaluate recovery.",
    example: 'elapsedTime: "banana", isRunning: null, lastUpdated: -9483829292',
    color: "text-neon-red",
  },
  {
    level: 7,
    title: "Requirement Mutation",
    description: "Change requirements halfway through. Test adaptability.",
    example: "🚨 The stopwatch should now count DOWN from a user-defined duration.",
    color: "text-neon-red",
  },
];

const CHAOS_MODULES = [
  "RequirementMutation",
  "ProcessKill",
  "StateCorruption",
  "NetworkFailure",
  "RaceCondition",
  "ResourceExhaustion",
  "DependencyFailure",
  "InputFuzzing",
  "SecurityTests",
  "RegressionTests",
];

const EVAL_CATEGORIES = [
  "Correctness", "Robustness", "Hallucinations", "Architecture",
  "Recovery", "Security", "Testing", "Requirement Adherence",
  "Debugging Ability", "State Management", "Regression Resistance",
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="section-heading mb-4">How It Works</h1>
        <p className="text-muted max-w-2xl mx-auto">
          AI Agent Crash Test progressively breaks your agent&apos;s code to measure
          real-world resilience — not demo-path correctness.
        </p>
      </div>

      {/* Core principle */}
      <div className="glass-panel p-8 mb-12 border-neon-green/10 text-center">
        <blockquote className="text-lg leading-relaxed">
          AI agents are incredibly good at solving the problem you give them.
          <br />
          <span className="text-neon-green font-semibold">The real test is what happens when the problem changes.</span>
        </blockquote>
      </div>

      {/* Real agent testing */}
      <div className="glass-panel p-8 mb-12 border-neon-cyan/20">
        <h2 className="text-xl font-bold mb-4">Crash Test Your Real Agent</h2>
        <p className="text-muted text-sm mb-4">
          GitHub Pages shows the UI only. To test Cursor, Codex, or Claude Code in your terminal:
        </p>
        <ol className="space-y-3 font-mono text-sm text-muted mb-6">
          <li><span className="text-neon-cyan">1.</span> Clone repo → <code className="text-neon-green">npm run dev:all</code></li>
          <li><span className="text-neon-cyan">2.</span> Open <Link href="/run/" className="text-neon-green hover:underline">Launch Pad</Link> → pick agent + challenge</li>
          <li><span className="text-neon-cyan">3.</span> Run CLI in your project: <code className="text-neon-green">node cli/dist/index.js connect --session &lt;id&gt;</code></li>
          <li><span className="text-neon-cyan">4.</span> Paste each level requirement into Cursor/Codex → press ENTER when done</li>
          <li><span className="text-neon-cyan">5.</span> Watch live monitor + get your report</li>
        </ol>
        <Link href="/setup/" className="btn-primary">Read Full Setup Guide →</Link>
      </div>

      {/* Three steps */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {[
          { num: "01", title: "Give It A Challenge", desc: "Start with a simple task like 'Build a stopwatch.'" },
          { num: "02", title: "Increase The Pressure", desc: "Adversarial requirements are injected level by level." },
          { num: "03", title: "Watch It Break", desc: "Measure PASS → STRUGGLE → RECOVER → FAIL." },
        ].map((step) => (
          <div key={step.num} className="glass-panel p-6">
            <span className="text-neon-cyan font-mono text-sm">{step.num}</span>
            <h3 className="font-bold mt-2 mb-2">{step.title}</h3>
            <p className="text-muted text-sm">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Levels */}
      <h2 className="text-2xl font-bold mb-6">Progressive Adversarial Levels</h2>
      <div className="space-y-4 mb-16">
        {LEVELS.map((level) => (
          <div key={level.level} className="glass-panel p-5">
            <div className="flex items-center gap-3 mb-2">
              <span className={`font-mono font-bold ${level.color}`}>LEVEL {level.level}</span>
              <span className="font-semibold">{level.title}</span>
            </div>
            <p className="text-muted text-sm mb-3">{level.description}</p>
            <pre className="font-mono text-xs bg-surface-elevated p-3 rounded-lg text-muted overflow-x-auto">
              {level.example}
            </pre>
          </div>
        ))}
      </div>

      {/* Architecture */}
      <h2 className="text-2xl font-bold mb-6">Sandbox Architecture</h2>
      <pre className="font-mono text-xs bg-surface-elevated p-6 rounded-lg mb-4 overflow-x-auto text-muted leading-relaxed">{`                 ┌─────────────────────┐
                 │    Web Dashboard    │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │   Crash Test API    │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │ Isolated Sandbox    │
                 │                     │
                 │ AI Agent            │
                 │ Repository          │
                 │ Test Runner         │
                 │ Chaos Engine        │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │ Evaluation Engine   │
                 └─────────────────────┘`}</pre>
      <p className="text-muted text-sm mb-16">
        Agents never execute on the main web server. Isolated containers provide resource limits,
        network restrictions, filesystem isolation, execution timeouts, and ephemeral environments.
      </p>

      {/* Chaos Engine */}
      <h2 className="text-2xl font-bold mb-6">Chaos Engine</h2>
      <pre className="font-mono text-xs bg-surface-elevated p-6 rounded-lg mb-4 overflow-x-auto text-neon-cyan">{`CrashTestEngine
│
${CHAOS_MODULES.map((m) => `├── ${m}`).join("\n")}`}</pre>

      {/* Evaluation */}
      <h2 className="text-2xl font-bold mb-6 mt-12">What We Evaluate</h2>
      <div className="flex flex-wrap gap-2 mb-16">
        {EVAL_CATEGORIES.map((cat) => (
          <span key={cat} className="badge">{cat}</span>
        ))}
      </div>

      <div className="text-center space-y-4">
        <Link href="/run/" className="btn-primary text-base">
          💀 Crash Test Your Agent
        </Link>
        <div>
          <Link href="/crash-test/?demo=true" className="btn-ghost text-sm">
            or watch the simulated demo →
          </Link>
        </div>
      </div>
    </div>
  );
}

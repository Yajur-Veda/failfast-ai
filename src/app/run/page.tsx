"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, Terminal, Zap, ArrowRight, Play, Server } from "lucide-react";
import { CHALLENGES } from "@/lib/mock-data";
import { AGENT_OPTIONS, SETUP_STEPS } from "@/lib/agents";
import { checkApiHealth, createSession, copyToClipboard } from "@/lib/api-client";
import type { AgentType } from "@/lib/api-client";
import { cn } from "@/lib/utils";

function RunWizard() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [challengeId, setChallengeId] = useState("stopwatch");
  const [agentType, setAgentType] = useState<AgentType>("cursor");
  const [agentName, setAgentName] = useState("Cursor");
  const [repoPath, setRepoPath] = useState("./my-project");
  const [repoUrl, setRepoUrl] = useState("");
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionResult, setSessionResult] = useState<{
    sessionId: string;
    cliCommand: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    checkApiHealth().then(setApiOnline);
    const c = searchParams.get("challenge");
    if (c) setChallengeId(c);
  }, [searchParams]);

  const selectedAgent = AGENT_OPTIONS.find((a) => a.id === agentType)!;
  const selectedChallenge = CHALLENGES.find((c) => c.id === challengeId)!;

  const handleAgentSelect = (id: AgentType, name: string) => {
    setAgentType(id);
    setAgentName(name);
  };

  const launchSession = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await createSession({
        challengeId,
        agentName,
        agentType,
        repoPath,
        repoUrl: repoUrl || undefined,
      });
      setSessionResult({ sessionId: result.sessionId, cliCommand: result.cliCommand });
      setStep(4);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create session");
    } finally {
      setLoading(false);
    }
  }, [challengeId, agentName, agentType, repoPath, repoUrl]);

  const handleCopy = async (text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10">
        <div className="badge border-neon-green/30 text-neon-green mb-4">
          <Zap className="w-3 h-3" /> Launch Pad
        </div>
        <h1 className="section-heading mb-3">Crash Test Your Agent</h1>
        <p className="text-muted max-w-2xl">
          Connect Cursor, Claude Code, Codex, or any AI agent. The CLI bridge feeds requirements
          to your terminal. The platform runs chaos tests and generates your report.
        </p>
      </div>

      {/* API Status */}
      <div className={cn(
        "glass-panel p-4 mb-8 flex items-start gap-4",
        apiOnline === true && "border-neon-green/30",
        apiOnline === false && "border-neon-yellow/30"
      )}>
        <Server className={cn("w-5 h-5 mt-0.5 shrink-0", apiOnline ? "text-neon-green" : "text-neon-yellow")} />
        <div className="flex-1">
          {apiOnline === null && <p className="text-sm text-muted">Checking API...</p>}
          {apiOnline === true && (
            <p className="text-sm text-neon-green font-mono">✓ Crash Test API online — ready for live agent testing</p>
          )}
          {apiOnline === false && (
            <>
              <p className="text-sm text-neon-yellow font-mono mb-3">⚠ API offline — start locally to crash test real agents</p>
              <div className="bg-surface-elevated rounded-lg p-3 font-mono text-xs space-y-2">
                <p className="text-muted"># Terminal 1 — start platform</p>
                <p className="text-neon-cyan">npm install && cd backend && npm install && cd ..</p>
                <p className="text-neon-cyan">npm run dev:all</p>
                <p className="text-muted mt-2"># Then refresh this page</p>
              </div>
            </>
          )}
        </div>
        <Link href="/crash-test/?demo=true" className="btn-ghost text-xs shrink-0">
          Try Demo →
        </Link>
      </div>

      {/* Step indicators */}
      <div className="flex gap-2 mb-8">
        {["Challenge", "Agent", "Project", "Launch"].map((label, i) => (
          <div key={label} className="flex items-center gap-2 flex-1">
            <div className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono border",
              step > i + 1 ? "bg-neon-green/20 border-neon-green text-neon-green"
                : step === i + 1 ? "border-neon-cyan text-neon-cyan"
                : "border-border text-muted"
            )}>
              {step > i + 1 ? <Check className="w-3 h-3" /> : i + 1}
            </div>
            <span className={cn("text-xs font-mono hidden sm:block", step === i + 1 ? "text-foreground" : "text-muted")}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {error && (
        <div className="glass-panel p-4 mb-6 border-neon-red/30 text-neon-red font-mono text-sm">{error}</div>
      )}

      {/* Step 1: Challenge */}
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="font-bold text-lg">Choose a challenge</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {CHALLENGES.slice(0, 6).map((c) => (
              <button
                key={c.id}
                onClick={() => setChallengeId(c.id)}
                className={cn(
                  "glass-panel p-4 text-left transition-all",
                  challengeId === c.id ? "border-neon-green/50 bg-neon-green/5" : "hover:border-border-bright"
                )}
              >
                <span className="text-xl">{c.icon}</span>
                <div className="font-bold mt-2">{c.name}</div>
                <div className="text-xs text-muted font-mono mt-1">{c.levels} levels · {c.estimatedTime}</div>
              </button>
            ))}
          </div>
          <button onClick={() => setStep(2)} className="btn-primary mt-4">
            Next: Select Agent <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 2: Agent */}
      {step === 2 && (
        <div className="space-y-4">
          <h2 className="font-bold text-lg">Select your AI agent</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {AGENT_OPTIONS.map((agent) => (
              <button
                key={agent.id}
                onClick={() => handleAgentSelect(agent.id, agent.name)}
                className={cn(
                  "glass-panel p-4 text-left transition-all",
                  agentType === agent.id ? "border-neon-cyan/50 bg-neon-cyan/5" : "hover:border-border-bright"
                )}
              >
                <span className="text-xl font-mono">{agent.icon}</span>
                <div className="font-bold mt-2">{agent.name}</div>
                <div className="text-xs text-muted mt-1">{agent.description}</div>
              </button>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
            <button onClick={() => setStep(3)} className="btn-primary">
              Next: Project Setup <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Project */}
      {step === 3 && (
        <div className="space-y-6">
          <h2 className="font-bold text-lg">Configure your project</h2>

          <div className="glass-panel p-5 border-neon-cyan/20">
            <p className="text-sm text-muted mb-4">
              The CLI bridge runs in your project directory. Your {agentName} agent will build code there
              while the platform injects chaos tests level by level.
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-mono text-muted uppercase tracking-wider block mb-2">
                  Project directory path
                </label>
                <input
                  value={repoPath}
                  onChange={(e) => setRepoPath(e.target.value)}
                  className="input-field"
                  placeholder="./my-stopwatch-app"
                />
                <p className="text-xs text-muted mt-1 font-mono">Where you&apos;ll run the CLI and your agent</p>
              </div>
              <div>
                <label className="text-xs font-mono text-muted uppercase tracking-wider block mb-2">
                  GitHub repo URL (optional)
                </label>
                <input
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  className="input-field"
                  placeholder="https://github.com/you/your-project"
                />
              </div>
            </div>
          </div>

          <div className="glass-panel p-5">
            <h3 className="font-mono text-xs text-neon-yellow mb-3">HOW IT WORKS WITH {agentName.toUpperCase()}</h3>
            <p className="text-sm text-muted font-mono">{selectedAgent.cliHint}</p>
            <ol className="mt-4 space-y-2 text-sm font-mono text-muted">
              <li>1. Launch creates a session on the crash test API</li>
              <li>2. You run the CLI command in your project terminal</li>
              <li>3. CLI shows each level requirement → you paste it to {agentName}</li>
              <li>4. Press ENTER when agent finishes → chaos tests run automatically</li>
              <li>5. Watch live results on the web monitor</li>
            </ol>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="btn-secondary">Back</button>
            <button
              onClick={launchSession}
              disabled={loading || apiOnline === false}
              className="btn-primary flex-1"
            >
              {loading ? "Creating session..." : "🚀 Launch Crash Test"}
            </button>
          </div>
          {apiOnline === false && (
            <p className="text-xs text-neon-yellow font-mono text-center">
              Start the API first: <code>npm run dev:all</code>
            </p>
          )}
        </div>
      )}

      {/* Step 4: Connect CLI */}
      {step === 4 && sessionResult && (
        <div className="space-y-6">
          <div className="glass-panel p-6 border-neon-green/30 neon-glow-green text-center">
            <div className="text-neon-green font-mono text-sm mb-2">SESSION CREATED</div>
            <div className="text-2xl font-bold font-mono mb-1">{sessionResult.sessionId.slice(0, 8)}...</div>
            <div className="text-muted text-sm">{selectedChallenge.name} · {agentName}</div>
          </div>

          <div className="glass-panel p-5">
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-4 h-4 text-neon-cyan" />
              <h3 className="font-bold">Step 1 — Run in your project terminal</h3>
            </div>
            <div className="bg-surface-elevated rounded-lg p-4 font-mono text-sm relative">
              <code className="text-neon-green break-all">{sessionResult.cliCommand}</code>
              <button
                onClick={() => handleCopy(sessionResult.cliCommand)}
                className="absolute top-3 right-3 p-2 text-muted hover:text-foreground"
              >
                {copied ? <Check className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-muted mt-2 font-mono">
              cd {repoPath} — then paste the command above
            </p>
          </div>

          <div className="glass-panel p-5">
            <div className="flex items-center gap-2 mb-4">
              <Play className="w-4 h-4 text-neon-cyan" />
              <h3 className="font-bold">Step 2 — Open the live monitor</h3>
            </div>
            <p className="text-sm text-muted mb-4">
              Watch your agent survive (or crash) in real-time. The monitor updates via WebSocket
              as each level completes.
            </p>
            <Link
              href={`/monitor/?session=${sessionResult.sessionId}`}
              className="btn-primary w-full text-center block"
            >
              Open Live Monitor →
            </Link>
          </div>

          <div className="glass-panel p-5">
            <h3 className="font-bold mb-3">Step 3 — Use {agentName}</h3>
            <p className="text-sm text-muted font-mono">{selectedAgent.cliHint}</p>
            <p className="text-sm text-muted mt-2">
              The CLI will display each level requirement. Paste it into your agent.
              When the agent finishes, press ENTER in the CLI to trigger chaos tests.
            </p>
          </div>
        </div>
      )}

      {/* Setup guide (always visible at bottom) */}
      {step < 4 && (
        <div className="mt-16 border-t border-border pt-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold">First time? Complete setup guide</h2>
            <Link href="/setup/" className="btn-ghost text-sm">Full guide →</Link>
          </div>
          <div className="space-y-4">
            {SETUP_STEPS.map((s) => (
              <div key={s.step} className="glass-panel p-4 flex gap-4">
                <span className="text-neon-cyan font-mono font-bold">{s.step}</span>
                <div>
                  <div className="font-semibold">{s.title}</div>
                  <code className="text-xs text-neon-green font-mono">{s.command}</code>
                  <p className="text-xs text-muted mt-1">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function RunPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-mono text-muted">Loading launch pad...</div>}>
      <RunWizard />
    </Suspense>
  );
}

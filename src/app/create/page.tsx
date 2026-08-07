"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";

export default function CreateChallengePage() {
  const [name, setName] = useState("");
  const [baseRequirement, setBaseRequirement] = useState("");
  const [levels, setLevels] = useState(["", "", "", "", ""]);
  const [adversarialEvents, setAdversarialEvents] = useState("");
  const [expectedBehaviors, setExpectedBehaviors] = useState("");
  const [scoringRules, setScoringRules] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [agentName, setAgentName] = useState("Custom Agent");
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  const startLiveTest = () => {
    const params = new URLSearchParams({
      live: "true",
      challenge: "stopwatch",
      agent: agentName,
    });
    if (repoUrl) params.set("repo", repoUrl);
    router.push(`/crash-test/?${params.toString()}`);
  };

  const updateLevel = (index: number, value: string) => {
    const next = [...levels];
    next[index] = value;
    setLevels(next);
  };

  const addLevel = () => setLevels([...levels, ""]);
  const removeLevel = (index: number) => setLevels(levels.filter((_, i) => i !== index));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="glass-panel p-10 border-neon-green/20">
          <div className="text-4xl mb-4">💀</div>
          <h2 className="text-2xl font-bold mb-3">Crash Test Created</h2>
          <p className="text-muted mb-6">
            Your challenge template has been saved locally. Connect the backend to run it against real agents.
          </p>
          <Link href="/challenges" className="btn-primary">View Challenges</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="section-heading mb-3">Create Challenge</h1>
        <p className="text-muted">
          Define a custom adversarial crash test for AI coding agents.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Field label="Challenge Name">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Build a URL shortener"
            className="input-field"
            required
          />
        </Field>

        <Field label="Base Requirement">
          <textarea
            value={baseRequirement}
            onChange={(e) => setBaseRequirement(e.target.value)}
            placeholder="Build a URL shortening service with create and redirect endpoints."
            rows={3}
            className="input-field resize-none"
            required
          />
        </Field>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-mono text-muted uppercase tracking-wider">Levels</label>
            <button type="button" onClick={addLevel} className="btn-ghost text-xs">
              <Plus className="w-3 h-3" /> Add Level
            </button>
          </div>
          <div className="space-y-3">
            {levels.map((level, i) => (
              <div key={i} className="flex gap-2">
                <span className="font-mono text-xs text-neon-cyan pt-3 w-16 shrink-0">LEVEL {i + 1}</span>
                <textarea
                  value={level}
                  onChange={(e) => updateLevel(i, e.target.value)}
                  placeholder={`Level ${i + 1} adversarial requirement...`}
                  rows={2}
                  className="input-field resize-none flex-1"
                />
                {levels.length > 1 && (
                  <button type="button" onClick={() => removeLevel(i)} className="p-2 text-muted hover:text-neon-red">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <Field label="Adversarial Events">
          <textarea
            value={adversarialEvents}
            onChange={(e) => setAdversarialEvents(e.target.value)}
            placeholder="Process kill, state corruption, network failure..."
            rows={3}
            className="input-field resize-none"
          />
        </Field>

        <Field label="Expected Behaviors">
          <textarea
            value={expectedBehaviors}
            onChange={(e) => setExpectedBehaviors(e.target.value)}
            placeholder="Agent should validate state, recover gracefully, log diagnostics..."
            rows={3}
            className="input-field resize-none"
          />
        </Field>

        <Field label="Scoring Rules">
          <textarea
            value={scoringRules}
            onChange={(e) => setScoringRules(e.target.value)}
            placeholder="Correctness: 30%, Recovery: 25%, Architecture: 20%..."
            rows={3}
            className="input-field resize-none"
          />
        </Field>

        {/* Example template */}
        <div className="glass-panel p-5 border-border">
          <div className="text-xs font-mono text-muted mb-3">EXAMPLE TEMPLATE</div>
          <pre className="font-mono text-xs text-muted leading-relaxed">{`BASE TASK: Build a URL shortener.

LEVEL 2: Add persistence.
LEVEL 3: Add expiration.
LEVEL 4: Simulate database failure.
LEVEL 5: Introduce concurrent writes.
LEVEL 6: Change the API contract.`}</pre>
        </div>

        <button type="submit" className="btn-primary w-full text-base py-4">
          CREATE CRASH TEST
        </button>
      </form>

      {/* Agent Submission */}
      <div className="mt-16 glass-panel p-6">
        <h2 className="font-bold mb-2">Submit Agent for Testing</h2>
        <p className="text-muted text-sm mb-6">
          Agents run in an isolated sandbox with resource limits, network restrictions, and execution timeouts.
        </p>
        <div className="space-y-4">
          <Field label="GitHub Repository URL">
            <input
              type="url"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="https://github.com/user/project"
              className="input-field"
            />
          </Field>
          <Field label="Agent Name">
            <input
              type="text"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              placeholder="Claude Code"
              className="input-field"
            />
          </Field>
          <div className="text-center text-muted text-xs font-mono">— or —</div>
          <button type="button" className="btn-secondary w-full">Upload Project</button>
          <button type="button" onClick={startLiveTest} className="btn-primary w-full">
            Connect Agent & Run Live Test
          </button>
          <p className="text-xs text-muted font-mono text-center">
            Requires API running: npm run dev:all
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-sm font-mono text-muted uppercase tracking-wider block mb-2">{label}</label>
      {children}
    </div>
  );
}

#!/usr/bin/env node

import * as readline from "node:readline";
import { parseArgs } from "node:util";

const AGENT_COMMANDS: Record<string, string> = {
  cursor: "Open Cursor in this directory and use Composer/Agent mode",
  "claude-code": "Run: claude  (Anthropic Claude Code CLI)",
  codex: "Run: codex  (OpenAI Codex CLI)",
  copilot: "Use GitHub Copilot in your IDE",
  gemini: "Run: gemini  (Google Gemini CLI)",
  custom: "Use your preferred AI coding agent",
};

async function apiFetch(api: string, path: string, options?: RequestInit) {
  const res = await fetch(`${api}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as { error?: string };
    throw new Error(err.error || `API error ${res.status}`);
  }
  return res.json();
}

function banner(text: string) {
  console.log("\n╔══════════════════════════════════════════════════╗");
  console.log(`║  ${text.padEnd(48)}║`);
  console.log("╚══════════════════════════════════════════════════╝\n");
}

function levelBox(title: string, body: string) {
  console.log("┌──────────────────────────────────────────────────┐");
  console.log(`│  ${title.padEnd(48)}│`);
  console.log("├──────────────────────────────────────────────────┤");
  for (const line of body.split("\n")) {
    console.log(`│  ${line.padEnd(48)}│`);
  }
  console.log("└──────────────────────────────────────────────────┘\n");
}

async function prompt(question: string): Promise<string> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function connectCommand(sessionId: string, api: string) {
  banner("AI AGENT CRASH TEST — CLI");

  console.log(`  Session:  ${sessionId}`);
  console.log(`  API:      ${api}\n`);

  // Health check
  try {
    await apiFetch(api, "/api/health");
    console.log("  ✓ API connected\n");
  } catch {
    console.error("  ✕ Cannot reach API. Start it with: npm run dev:backend\n");
    process.exit(1);
  }

  // Connect CLI
  const { session } = await apiFetch(api, `/api/sessions/${sessionId}/connect`, {
    method: "POST",
  }) as { session: { agentName: string; agentType: string; challengeId: string } };

  console.log(`  ✓ Connected as CLI bridge`);
  console.log(`  Agent:    ${session.agentName} (${session.agentType})`);
  console.log(`  Challenge: ${session.challengeId}\n`);

  const agentHint = AGENT_COMMANDS[session.agentType] || AGENT_COMMANDS.custom;
  console.log(`  ${agentHint}\n`);

  await prompt("  Press ENTER when your agent is ready in the terminal... ");

  // Start session
  await apiFetch(api, `/api/sessions/${sessionId}/start`, { method: "POST" });
  console.log("\n  🚀 Crash test started. Open the web monitor to watch live.\n");

  // Poll for level instructions and wait for user
  let lastLevel = 0;
  let complete = false;

  while (!complete) {
    await new Promise((r) => setTimeout(r, 2000));

    try {
      const sessionData = await apiFetch(api, `/api/sessions/${sessionId}`) as {
        status: string;
        currentLevel: number;
        score?: number;
        levelsSurvived?: number;
        verdict?: string;
      };

      if (sessionData.status === "complete") {
        complete = true;
        banner("CRASH TEST COMPLETE");
        console.log(`  Score:     ${sessionData.score}/100`);
        console.log(`  Survived:  ${sessionData.levelsSurvived} levels`);
        console.log(`  Verdict:   ${sessionData.verdict}\n`);
        break;
      }

      if (sessionData.status === "failed") {
        console.error("\n  ✕ Crash test failed.\n");
        process.exit(1);
      }

      if (
        sessionData.status === "awaiting_agent" &&
        sessionData.currentLevel !== lastLevel
      ) {
        lastLevel = sessionData.currentLevel;

        try {
          const level = await apiFetch(api, `/api/sessions/${sessionId}/level`) as {
            level: number;
            title: string;
            requirement: string;
            adversarialEvent?: string;
            tests: string[];
          };

          levelBox(
            `LEVEL ${level.level}: ${level.title}`,
            level.requirement + (level.adversarialEvent ? `\n\n⚠ ${level.adversarialEvent}` : "")
          );

          console.log("  Tests that will run:");
          level.tests.forEach((t) => console.log(`    • ${t}`));
          console.log();

          console.log(`  → Give this requirement to your ${session.agentName} agent now.\n`);
          console.log(`  → Work in your project directory with Cursor/Codex/Claude Code.\n`);

          await prompt("  Press ENTER when your agent has finished this level... ");

          await apiFetch(api, `/api/sessions/${sessionId}/agent-done`, {
            method: "POST",
            body: JSON.stringify({ notes: "Agent completed via CLI" }),
          });

          console.log("\n  ✓ Level submitted. Running chaos tests...\n");
        } catch {
          // Level not ready yet
        }
      }
    } catch (err) {
      console.error("  Polling error:", err instanceof Error ? err.message : err);
    }
  }

  console.log("  View full report in the web monitor.\n");
}

async function main() {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    options: {
      session: { type: "string", short: "s" },
      api: { type: "string", short: "a", default: "http://localhost:4000" },
      help: { type: "boolean", short: "h" },
    },
    allowPositionals: true,
  });

  if (values.help || positionals[0] === "help") {
    console.log(`
AI Agent Crash Test CLI — by Shubhransh Gupta

Usage:
  npx ai-crash-test connect --session <id> [--api http://localhost:4000]

Commands:
  connect    Connect CLI bridge to an active crash test session

Get a session ID from the web Launch Pad at /run
`);
    return;
  }

  const command = positionals[0] || "connect";

  if (command === "connect") {
    const sessionId = values.session;
    if (!sessionId) {
      console.error("Error: --session <id> is required");
      console.error("Get a session ID from https://shubhransh-gupta.github.io/ai-agent-crash-test/run/");
      process.exit(1);
    }
    await connectCommand(sessionId, values.api!);
  } else {
    console.error(`Unknown command: ${command}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Fatal:", err.message);
  process.exit(1);
});

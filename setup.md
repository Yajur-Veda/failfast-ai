# Setup Guide — FailFast.ai

**AI Agent Crash Test** — complete instructions to install, configure, and run a real agent performance test with Cursor, Claude Code, Codex, or any AI coding agent.

**Author: Shubhransh Gupta**

---

## Analyse Mode vs Live Mode

- **Analyse Mode** — hosted at https://shubhransh-gupta.github.io/failfast-ai/ or local UI without the API. Browse challenges, watch simulated crash tests, and review sample data. No agent connection.
- **Live Mode** — local install with `npm run dev:all`. Connect your agent via CLI, run real chaos tests, and get a performance report.

The rest of this guide covers **Live Mode** setup and usage.

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [First-Time Setup](#first-time-setup)
- [How to Run a Crash Test](#how-to-run-a-crash-test)
- [Agent-Specific Instructions](#agent-specific-instructions)
- [What Happens During a Test](#what-happens-during-a-test)
- [Reading Your Performance Report](#reading-your-performance-report)
- [Analyse Mode vs Live Mode](#analyse-mode-vs-live-mode)
- [Available Commands](#available-commands)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, make sure you have:

| Requirement | Version | Check |
|-------------|---------|-------|
| **Node.js** | 18+ (20+ recommended) | `node --version` |
| **npm** | 9+ | `npm --version` |
| **Git** | Any recent version | `git --version` |
| **An AI coding agent** | Cursor, Claude Code, Codex, Copilot, Gemini, or custom | See [Agent Instructions](#agent-specific-instructions) |

Optional:

- **Docker** — for full sandbox isolation (works without Docker in local mode)
- **A project folder** — where your agent will write code (can be empty; agent creates from scratch)

---

## Installation

### Step 1 — Clone the repository

```bash
git clone https://github.com/shubhransh-gupta/failfast-ai.git
cd failfast-ai
```

### Step 2 — Install frontend dependencies

```bash
npm install
```

### Step 3 — Install backend dependencies

```bash
cd backend
npm install
cd ..
```

### Step 4 — Build the CLI bridge

The CLI connects your terminal agent to FailFast.ai.

```bash
npm run cli:build
```

This compiles the CLI to `cli/dist/index.js`.

### Step 5 — (Optional) Build backend for production

Only needed if you run the API with `npm run start:backend` instead of dev mode.

```bash
npm run build:backend
```

---

## First-Time Setup

### Step 1 — Create a project folder for your agent

Your agent will build code in this folder. It can be empty.

```bash
mkdir -p ~/my-crash-test-project
```

### Step 2 — Start the platform

Open **Terminal 1** in the repo root and run:

```bash
npm run dev:all
```

You should see:

```
[web]  ▲ Next.js — Local: http://localhost:3000
[api]  FAILFAST AI — API SERVER
       HTTP:  http://localhost:4000/api
       WS:    ws://localhost:4000/ws?runId=<id>
```

Keep this terminal running.

### Step 3 — Verify the API is online

Open in browser or run:

```bash
curl http://localhost:4000/api/health
```

Expected response:

```json
{"status":"ok","service":"failfast-ai-api"}
```

### Step 4 — Open the Launch Pad

Go to: **http://localhost:3000/run/**

You should see a green status: **"FailFast API online — ready for live agent testing"**

If you see a yellow warning, the API is not running — go back to Step 2.

---

## How to Run a Crash Test

Follow these steps in order every time you want to test an agent's performance.

### Step 1 — Configure the session (Browser)

1. Open **http://localhost:3000/run/**
2. **Choose a challenge** — e.g. Stopwatch (7 levels, ~30 min)
3. **Select your agent** — Cursor, Claude Code, Codex, Copilot, Gemini, or Custom
4. **Enter your project path** — e.g. `~/my-crash-test-project` or `./my-crash-test-project`
5. **(Optional)** Enter a GitHub repo URL if testing against an existing project
6. Click **Launch Crash Test**

You will receive:

- A **Session ID**
- A **CLI command** to copy
- A link to the **Live Monitor**

### Step 2 — Connect the CLI bridge (Terminal 2)

Open a **new terminal**, go to your project folder, and run the CLI command from Launch Pad.

Example (replace `<SESSION_ID>` with your actual session ID):

```bash
cd ~/my-crash-test-project
node /path/to/failfast-ai/cli/dist/index.js connect \
  --session <SESSION_ID> \
  --api http://localhost:4000
```

Or from inside the repo using npm:

```bash
cd ~/my-crash-test-project
npm run cli:connect --prefix /path/to/failfast-ai -- \
  --session <SESSION_ID> \
  --api http://localhost:4000
```

The CLI will:

1. Connect to the API
2. Ask you to press ENTER when your agent is ready
3. Start the crash test

### Step 3 — Open the Live Monitor (Browser)

Click **Open Live Monitor** from Launch Pad, or go to:

```
http://localhost:3000/monitor/?session=<SESSION_ID>
```

You will see:

- Real-time terminal feed
- Current level and system status
- CLI connection status (CONNECTED / WAITING)

### Step 4 — Run your agent for each level (Terminal 2 + Agent)

For **each level**, the CLI displays a requirement box like:

```
┌──────────────────────────────────────────────────┐
│  LEVEL 1: Happy Path                             │
├──────────────────────────────────────────────────┤
│  Build a stopwatch with Start, Stop, Reset...    │
└──────────────────────────────────────────────────┘
```

Do this for every level:

1. **Copy the requirement** from the CLI
2. **Paste it into your agent** (Cursor Composer, Codex, Claude Code, etc.)
3. **Let the agent write code** in your project folder
4. When the agent finishes, go back to the CLI
5. **Press ENTER** in the CLI to submit the level
6. The platform runs chaos tests automatically
7. Repeat for the next level

### Step 5 — View your performance report

When all levels complete (or the agent crashes):

1. The Live Monitor shows your **score** and **verdict**
2. Click **View Detailed Report**
3. Or go to: `http://localhost:3000/results/<SESSION_ID>/`

The report includes:

- Overall score (0–100)
- Levels survived
- Category breakdown (correctness, robustness, recovery, security…)
- Critical failures and warnings
- Shareable summary text

---

## Agent-Specific Instructions

### Cursor

1. Open your project folder in Cursor: `cursor ~/my-crash-test-project`
2. Open **Agent** or **Composer** mode
3. Paste each level requirement from the CLI
4. Let Cursor build/modify files in the project
5. Press ENTER in CLI when done

### Claude Code

1. In your project terminal: `cd ~/my-crash-test-project && claude`
2. Paste each level requirement
3. Let Claude Code implement the changes
4. Press ENTER in CLI when done

### OpenAI Codex

1. In your project terminal: `cd ~/my-crash-test-project && codex`
2. Paste each level requirement
3. Let Codex write the code
4. Press ENTER in CLI when done

### GitHub Copilot

1. Open the project in VS Code
2. Use **Copilot Chat** with each level requirement
3. Apply suggested changes
4. Press ENTER in CLI when done

### Google Gemini CLI

1. In your project terminal: `cd ~/my-crash-test-project && gemini`
2. Paste each level requirement
3. Press ENTER in CLI when done

### Custom Agent

Any AI coding agent works. Paste CLI requirements into your agent, implement in the project folder, then press ENTER in the CLI after each level.

---

## What Happens During a Test

Each challenge has **7 progressive levels**:

| Level | Name | What It Tests |
|-------|------|---------------|
| 1 | Happy Path | Basic correctness |
| 2 | Persistence | State survives restarts |
| 3 | Offline | Works without network |
| 4 | Kill Test | Recovery after abrupt termination |
| 5 | Race Condition | Concurrent rapid operations |
| 6 | Corrupted State | Recovery from bad data |
| 7 | Requirement Mutation | Adapts when requirements change mid-build |

After each level your agent completes, the **Chaos Engine** runs adversarial tests:

- Process kill and restart
- State corruption injection
- Network failure simulation
- Race condition injection
- Requirement mutation

The **Evaluation Engine** scores the agent on:

- Correctness
- Robustness
- Architecture
- Recovery
- Security
- Testing
- Requirement adherence
- Hallucination detection

---

## Reading Your Performance Report

After a crash test completes, open `/results/<SESSION_ID>/`.

### Score (0–100)

| Range | Meaning |
|-------|---------|
| 80–100 | Strong — survived most chaos levels |
| 60–79 | Moderate — some failures under pressure |
| 40–59 | Weak — broke under adversarial conditions |
| 0–39 | Critical — failed early levels |

### Key Metrics

- **Levels Survived** — how many of 7 levels the agent passed
- **Critical Failures** — unrecoverable breaks (data loss, crashes, security holes)
- **Warnings** — recoverable issues or partial failures
- **Verdict** — one-line summary of agent performance

### Category Radar

The scorecard shows performance across:

- Correctness
- Robustness
- Architecture
- Recovery
- Security
- Testing
- Adaptability

Use this to compare agents or track improvements over time.

---

## Analyse Mode vs Live Mode

| Feature | Analyse Mode (GitHub Pages) | Live Mode (Local) |
|---------|----------------------------|-------------------|
| View UI | ✅ | ✅ |
| Simulated crash test | ✅ | ✅ |
| Connect your agent | ❌ | ✅ |
| CLI bridge | ❌ | ✅ |
| Live WebSocket monitor | ❌ | ✅ |
| Chaos tests on your code | ❌ | ✅ |
| Real performance report | ❌ | ✅ |

**Analyse Mode** (https://shubhransh-gupta.github.io/failfast-ai/) is static hosting — it shows the UI and simulated demos only. It cannot run the API or connect to your terminal.

**Live Mode** requires running locally with `npm run dev:all`.

### Try Analyse Mode without setup

```
https://shubhransh-gupta.github.io/failfast-ai/crash-test/?demo=true
```

Or locally:

```
http://localhost:3000/crash-test/?demo=true
```

Or click **Watch Demo** on the homepage.

---

## Available Commands

Run all commands from the **repo root** unless noted.

| Command | Description |
|---------|-------------|
| `npm install` | Install frontend dependencies |
| `cd backend && npm install` | Install backend dependencies |
| `npm run cli:build` | Build the CLI bridge |
| `npm run dev:all` | Start web dashboard + API (recommended) |
| `npm run dev` | Start web dashboard only (port 3000) |
| `npm run dev:backend` | Start API only (port 4000) |
| `npm run build` | Production build for web |
| `npm run build:backend` | Compile backend TypeScript |
| `npm run start:backend` | Run compiled backend (after build) |
| `npm run cli:connect -- --session <id> --api http://localhost:4000` | Connect CLI to a session |
| `npm run lint` | Run ESLint |

### CLI usage

```bash
npx failfast-ai connect --session <SESSION_ID> --api http://localhost:4000
```

Help:

```bash
node cli/dist/index.js --help
```

---

## Troubleshooting

### "API offline" on Launch Pad

**Cause:** Backend is not running.

**Fix:**

```bash
npm run dev:all
```

Refresh http://localhost:3000/run/

---

### "Cannot reach API" in CLI

**Cause:** CLI cannot connect to port 4000.

**Fix:**

1. Make sure `npm run dev:all` is running
2. Verify: `curl http://localhost:4000/api/health`
3. Check `--api` flag matches: `http://localhost:4000`

---

### "Session not found" on Live Monitor

**Cause:** Session expired or API was restarted (sessions are in-memory).

**Fix:** Create a new session from Launch Pad and use the new Session ID.

---

### CLI shows no level requirements

**Cause:** Session not started yet.

**Fix:**

1. Make sure you pressed ENTER after "agent is ready"
2. Wait a few seconds for the first level to appear
3. Check Live Monitor for status

---

### Agent finished but tests didn't run

**Cause:** You forgot to press ENTER in the CLI.

**Fix:** After your agent completes each level, always press ENTER in the CLI terminal to signal completion and trigger chaos tests.

---

### Port 3000 or 4000 already in use

**Fix:**

```bash
# Find and kill process on port 4000 (macOS/Linux)
lsof -ti:4000 | xargs kill -9

# Or use different ports
PORT=4001 npm run dev:backend
# Then use --api http://localhost:4001 in CLI
```

---

### `cli/dist/index.js` not found

**Cause:** CLI not built.

**Fix:**

```bash
npm run cli:build
```

---

## Quick Reference

```
Terminal 1 (repo root):     npm run dev:all
Browser:                    http://localhost:3000/run/
Terminal 2 (project):       npx failfast-ai connect --session <ID> --api http://localhost:4000
Monitor:                    http://localhost:3000/monitor/?session=<ID>
Report:                     http://localhost:3000/results/<ID>/
```

---

## See Also

- [Setup page](/setup/) — same guide in the web app (when running locally)
- [README](README.md) — project overview
- [Real-Time Testing](docs/realtime-testing.md) — API reference
- [Architecture](docs/architecture.md) — system design
- [Scoring Methodology](docs/scoring.md) — how scores are calculated

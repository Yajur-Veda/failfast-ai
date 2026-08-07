# AI Agent Crash Test

> **Don't ask an AI coding agent if it can code. Try to break its code.**

A benchmark and adversarial testing platform for AI coding agents. Connect Cursor, Claude Code, Codex, or any agent in your terminal — the platform feeds requirements level by level, runs chaos tests, and generates a performance report.

**Built by [Shubhransh Gupta](https://github.com/shubhransh-gupta)**

**Live demo (UI only):** https://shubhransh-gupta.github.io/ai-agent-crash-test/

---

## What It Does

1. Gives your AI agent a coding challenge (e.g. "Build a stopwatch")
2. Progressively adds harder requirements across 7 levels
3. Runs chaos tests after each level (kill, corruption, race conditions…)
4. Scores your agent and produces a shareable performance report

```
Your Terminal (Cursor/Codex)  ←→  CLI Bridge  ←→  Crash Test API  ←→  Web Dashboard
```

---

## Quick Start

```bash
git clone https://github.com/shubhransh-gupta/ai-agent-crash-test.git
cd ai-agent-crash-test
npm install
cd backend && npm install && cd ..
npm run cli:build
npm run dev:all
```

Then open **http://localhost:3000/run/** and follow the Launch Pad wizard.

**Full setup instructions:** [setup.md](setup.md) · Web app: `/setup/` when running locally

---

## Supported Agents

Cursor · Claude Code · Codex · GitHub Copilot · Gemini · Custom

---

## Demo vs Real Testing

| | GitHub Pages | Local (`npm run dev:all`) |
|---|---|---|
| UI + simulated demo | ✅ | ✅ |
| Test your real agent | ❌ | ✅ |
| Live monitor + report | ❌ | ✅ |

GitHub Pages is static only. Real performance testing requires running locally — see [setup.md](setup.md).

---

## Architecture

```
Web Dashboard → Crash Test API → CLI Bridge → Your Agent
                     │
              Chaos Engine → Evaluation Engine → Report
```

---

## Documentation

- **[Setup Guide](setup.md)** — install, configure, and run crash tests (also at `/setup/` on the web app)
- [Real-Time Testing](docs/realtime-testing.md) — API reference
- [Architecture](docs/architecture.md) — system design
- [Scoring Methodology](docs/scoring.md) — how scores are calculated
- [Challenge Format](docs/challenge-format.md) — create custom challenges

---

## Tech Stack

Next.js 15 · Express + WebSocket · CLI bridge · TypeScript · Tailwind CSS

---

## Author

**Shubhransh Gupta** — [GitHub](https://github.com/shubhransh-gupta)

---

## License

MIT

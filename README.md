# AI Agent Crash Test

> **Don't ask an AI coding agent if it can code. Try to break its code.**

A benchmark and adversarial testing platform for AI coding agents. Give an agent a simple task, then progressively introduce chaos until something breaks.

**Built by [Shubhransh Gupta](https://github.com/shubhransh-gupta)**

## Tagline

> Humanity's Got Talent. But for AI coding agents.

> We don't benchmark how AI writes code. We benchmark how long its code survives.

## Features

- **Progressive Adversarial Levels** — 7 escalating chaos levels from happy path to requirement mutation
- **Crash Lab** — Real-time terminal feed showing agent activity and adversarial events
- **Hallucination Detector** — Catches when agents claim things that don't exist
- **Detailed Scorecard** — Correctness, robustness, architecture, recovery, security, testing, adaptability
- **Failure Analysis** — What happened, why it failed, what the agent did vs. should have done
- **Leaderboard** — Compare agents across challenges (demo data)
- **Agent Comparison** — Head-to-head benchmark results
- **Challenge Creator** — Define custom adversarial crash tests
- **Demo Mode** — Full experience without backend infrastructure
- **Shareable Reports** — Copy benchmark results for social sharing

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and click **Try Demo Crash Test**.

## Deploy

### GitHub Pages (Live Demo)

**https://shubhransh-gupta.github.io/ai-agent-crash-test/**

Pushes to `main` automatically deploy via GitHub Actions.

### Local Production Build

```bash
npm run build
npm start
```

### Vercel

Works on Vercel or any Node.js host with standard Next.js deployment.

## Demo Mode

The entire platform works without a backend. Click **Crash Test An Agent** to run a simulated 7-level stopwatch challenge with realistic mock data including failures, recoveries, and hallucinations.

## Real-Time Agent Testing

Run the backend API to stream live crash tests via WebSocket:

```bash
npm install && cd backend && npm install && cd ..
npm run dev:all
```

Open live mode:

```
http://localhost:3000/crash-test/?live=true&challenge=stopwatch&agent=My+Agent
```

Optional GitHub repo:

```
http://localhost:3000/crash-test/?live=true&challenge=stopwatch&repo=https://github.com/you/project
```

See [docs/realtime-testing.md](docs/realtime-testing.md) for API reference and agent integration.

## Architecture

```
Web Dashboard → Crash Test API → Isolated Sandbox → Evaluation Engine
                                      │
                              Chaos Engine Modules
                              ├── RequirementMutation
                              ├── ProcessKill
                              ├── StateCorruption
                              ├── NetworkFailure
                              ├── RaceCondition
                              └── ...
```

See [docs/architecture.md](docs/architecture.md) for full details.

## Documentation

- [Architecture](docs/architecture.md)
- [Benchmark Format](docs/benchmark-format.md)
- [Challenge Format](docs/challenge-format.md)
- [Scoring Methodology](docs/scoring.md)
- [Sandbox Requirements](docs/sandbox.md)
- [Adding Custom Challenges](docs/challenge-format.md)
- [Real-Time Testing](docs/realtime-testing.md)

## Tech Stack

- **Next.js 15** — React framework with App Router
- **TypeScript** — Type safety
- **Tailwind CSS** — Dark cyberpunk UI
- **Framer Motion** — Subtle animations

## License

MIT — see [LICENSE](LICENSE)

## Author

**Shubhransh Gupta**

# Architecture

**FailFast.ai — AI Agent Crash Test**

## Overview

FailFast.ai is designed as a three-tier system with strict isolation between the web dashboard and agent execution.

```
                 ┌─────────────────────┐
                 │    Web Dashboard    │  ← Next.js (this repo)
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │   FailFast API    │  ← Future backend
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │ Isolated Sandbox    │
                 │                     │
                 │ • AI Agent          │
                 │ • Repository        │
                 │ • Test Runner       │
                 │ • Chaos Engine      │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │ Evaluation Engine   │
                 └─────────────────────┘
```

## Current State (Analyse Mode)

The web dashboard runs entirely client-side with mock data in **Analyse Mode**. No agent code is executed. This allows immediate deployment to GitHub Pages without infrastructure.

**Live Mode** adds the backend API, CLI bridge, and real agent testing when run locally with `npm run dev:all`.

## Future Backend Integration

The API layer will:

1. Accept challenge definitions and agent submissions
2. Provision ephemeral sandbox containers
3. Orchestrate the chaos engine level-by-level
4. Collect and normalize test results
5. Run the evaluation engine
6. Persist results to the leaderboard

## Sandbox Isolation Requirements

**Never execute arbitrary submitted code on the main web server.**

Each sandbox must provide:

| Requirement | Description |
|-------------|-------------|
| Resource limits | CPU, memory, disk caps |
| Network restrictions | No outbound except allowlisted |
| Filesystem isolation | Ephemeral, container-scoped |
| Execution timeouts | Per-level and total caps |
| Process limits | Prevent fork bombs |
| Ephemeral environments | Destroyed after each run |

## Chaos Engine

Independent adversarial modules, each returning normalized results:

```typescript
interface CrashTestResult {
  level: number
  category: string
  passed: boolean
  severity: "critical" | "warning" | "notice"
  evidence: string
  expected: string
  actual: string
  recommendation?: string
}
```

### Modules

- **RequirementMutation** — Change requirements mid-challenge
- **ProcessKill** — SIGKILL and restart verification
- **StateCorruption** — Inject invalid persisted state
- **NetworkFailure** — Simulate offline/partition
- **RaceCondition** — Concurrent operation injection
- **ResourceExhaustion** — Memory/CPU pressure
- **DependencyFailure** — Database/API unavailability
- **InputFuzzing** — Invalid input injection
- **SecurityTests** — Auth bypass, injection attempts
- **RegressionTests** — Full suite after mutations

## Frontend Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # Reusable UI components
└── lib/
    ├── types.ts      # TypeScript interfaces
    ├── mock-data.ts  # Demo data
    ├── demo-engine.ts # Demo simulation logic
    └── utils.ts      # Helpers
```

## Author

Shubhransh Gupta

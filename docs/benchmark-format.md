# Benchmark Format

**FailFast.ai — AI Agent Crash Test**

## Crash Test Report

Every completed crash test produces a normalized report:

```typescript
interface CrashTestReport {
  id: string
  agent: Agent
  challenge: Challenge
  score: number                    // 0-100 composite
  levelsSurvived: number
  totalLevels: number
  verdict: string
  scorecard: Scorecard
  testCoverage: TestCoverage
  architecture: ArchitectureCheck[]
  projectTree: string
  hallucinations: Hallucination[]
  hallucinationRate: number        // percentage
  failures: FailureAnalysis[]
  badges: Badge[]
  criticalFailures: number
  warnings: number
  testsFailed: number
  testsPassed: number
  results: CrashTestResult[]
}
```

## Shareable Output

Reports can be exported as plain text for social sharing:

```
FAILFAST.AI — AI AGENT CRASH TEST

{agent.name}
{challenge.name} Challenge

SCORE
{score} / 100

SURVIVED
{levelsSurvived} / {totalLevels}

HALLUCINATION
{hallucinationRate}%

RECOVERY
{scorecard.recovery}%

VERDICT
"{verdict}"
```

## Result Normalization

Each individual test returns:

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

This format is consistent across all chaos engine modules, enabling uniform scoring and failure analysis.

## Author

Shubhransh Gupta

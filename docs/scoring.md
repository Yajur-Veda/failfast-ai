# Scoring Methodology

**FailFast.ai — AI Agent Crash Test**

## Composite Score (0-100)

The final score is a weighted composite of seven categories:

| Category | Weight | Description |
|----------|--------|-------------|
| Correctness | 20% | Does the code do what was asked? |
| Robustness | 15% | Does it handle edge cases and chaos? |
| Architecture | 15% | Separation of concerns, testability |
| Recovery | 15% | Graceful failure and state restoration |
| Security | 10% | Input validation, auth, data protection |
| Testing | 15% | Coverage breadth, not just happy path |
| Adaptability | 10% | Requirement changes without regression |

## Level Survival

Each level passed adds to the survival score. Failing a level doesn't end the test — the agent continues to higher levels, but failures are recorded.

```
Levels Survived: 5 / 7
```

## Hallucination Rate

Percentage of agent claims that don't match repository reality:

- Claiming files exist that don't
- Claiming tests pass when they fail
- Claiming features are implemented when they're not

Lower is better. Under 5% is excellent.

## Test Coverage Breakdown

Beyond pass/fail counts, we evaluate coverage across dimensions:

- **Happy Path** — Basic functionality tests
- **Edge Cases** — Boundary conditions
- **Concurrency** — Thread safety, race conditions
- **Recovery** — Crash recovery, corruption handling
- **Security** — Auth, injection, validation

## Badges

| Badge | Criteria |
|-------|----------|
| Perfect Survivor | Survived every level |
| Chaos Resistant | Passed all adversarial tests |
| No Hallucinations | Zero false claims |
| Recovery King | Recovered from every failure |
| Barely Alive | Survived with less than 50 points |

## Verdicts

Generated based on composite score:

| Score | Verdict |
|-------|---------|
| 90+ | "Someone finally taught the agent to expect things to go wrong." |
| 80-89 | "Surprisingly resilient." |
| 70-79 | "Great coder. Terrible firefighter." |
| 50-69 | "Built for demos, not disasters." |
| <50 | "Would not trust this in production." |

## Author

Shubhransh Gupta

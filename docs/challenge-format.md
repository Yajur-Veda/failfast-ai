# Challenge Format

**FailFast.ai — AI Agent Crash Test**

## Challenge Schema

```typescript
interface Challenge {
  id: string
  name: string
  icon: string
  category: ChallengeCategory
  difficulty: number          // 1-5 stars
  levels: number
  skills: string[]
  estimatedTime: string
  description: string
  baseRequirement: string
  levelDetails: ChallengeLevel[]
}

interface ChallengeLevel {
  level: number
  title: string
  requirement: string
  adversarialEvent?: string
  tests: string[]
}
```

## Categories

- iOS
- Web
- Backend
- Algorithms
- Databases
- DevOps
- Security
- Distributed Systems
- Data Processing

## Adding a Challenge

1. Define the challenge in `src/lib/mock-data.ts` following the schema above
2. Each level should escalate adversarial pressure
3. Include specific tests that the evaluation engine will run
4. Recommended level progression:
   - Level 1: Happy path
   - Level 2: Persistence
   - Level 3: Offline/degradation
   - Level 4: Kill test
   - Level 5: Concurrency
   - Level 6: Corruption
   - Level 7: Requirement mutation

## Custom Challenges

Users can create custom challenges via the **Create Challenge** page. The form captures:

- Challenge name
- Base requirement
- Level definitions (1-N)
- Adversarial events
- Expected behaviors
- Scoring rules

When the backend is connected, custom challenges will be validated and stored.

## Example

```yaml
name: URL Shortener
base: Build a URL shortening service with create and redirect.
levels:
  - Add persistence
  - Add expiration
  - Simulate database failure
  - Introduce concurrent writes
  - Change the API contract
```

## Author

Shubhransh Gupta

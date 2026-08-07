# Adding AI Agents

**FailFast.ai — AI Agent Crash Test**

## Supported Agents (Planned)

- Claude Code (Anthropic)
- Cursor (Composer)
- Codex (OpenAI)
- GitHub Copilot
- Gemini (Google)
- Custom agents via API

## Agent Schema

```typescript
interface Agent {
  id: string
  name: string
  model: string
  provider: string
}
```

## Integration Methods

### 1. GitHub Repository

Submit a repository URL. The sandbox clones it and runs the agent's output against the challenge.

### 2. Project Upload

Upload a zip of the agent's generated project for evaluation.

### 3. Connect Agent (API)

Direct API integration for automated benchmarking:

```typescript
interface AgentConnection {
  provider: string
  apiKey: string
  model: string
  endpoint?: string
}
```

## Adding a New Agent Provider

1. Add agent definition to `src/lib/mock-data.ts` in the `AGENTS` array
2. Implement provider adapter in the backend (future):
   - `cloneRepository(url)` or `uploadProject(files)`
   - `runAgent(requirement, context)` → code changes
   - `getActivityLog()` → agent steps
3. Add to leaderboard filter options
4. Add comparison support

## Hallucination Detection

For each agent, the evaluation engine compares:

- Agent claims (from activity log)
- Repository state (actual files, test results)

Discrepancies are recorded as hallucinations.

## Author

Shubhransh Gupta

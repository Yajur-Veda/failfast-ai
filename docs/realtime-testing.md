# Real-Time AI Agent Testing

**FailFast.ai — AI Agent Crash Test**

This guide explains how to run **Live Mode** crash tests against real AI coding agents using the backend API.

## Quick Start

### 1. Install dependencies

```bash
npm install
cd backend && npm install && cd ..
```

### 2. Start frontend + API together

```bash
npm run dev:all
```

- **Frontend:** http://localhost:3000
- **API:** http://localhost:4000/api/health
- **WebSocket:** ws://localhost:4000/ws?runId=&lt;id&gt;

### 3. Run a live crash test

Open:

```
http://localhost:3000/crash-test/?live=true&challenge=stopwatch&agent=My+Agent
```

Click **Start Live Crash Test**. Events stream in real-time via WebSocket.

### 4. Test with a GitHub repo

```
http://localhost:3000/crash-test/?live=true&challenge=stopwatch&agent=Claude+Code&repo=https://github.com/you/your-project
```

Or submit via the **Create Challenge** page.

---

## Architecture

```
Browser (FailFast.ai UI)
    │  POST /api/crash-tests
    │  WS   /ws?runId=xxx
    ▼
Express API (backend/)
    │
    ├── CrashTestRunner    — orchestrates levels
    ├── AgentConnector     — runs your AI agent (stub → replace)
    ├── SandboxService     — Docker or local isolation
    ├── ChaosEngine        — kill, corrupt, race, mutate
    └── EvaluationEngine   — score + verdict
```

---

## API Reference

### Start a crash test

```bash
curl -X POST http://localhost:4000/api/crash-tests \
  -H "Content-Type: application/json" \
  -d '{
    "challengeId": "stopwatch",
    "agentName": "Claude Code",
    "repoUrl": "https://github.com/you/project"
  }'
```

Response:

```json
{
  "runId": "uuid",
  "status": "pending",
  "wsUrl": "/ws?runId=uuid"
}
```

### Stream events (WebSocket)

```javascript
const ws = new WebSocket("ws://localhost:4000/ws?runId=YOUR_RUN_ID");
ws.onmessage = (e) => console.log(JSON.parse(e.data));
```

Message types: `feed`, `level`, `activity`, `system`, `status`, `complete`

### Get results

```bash
curl http://localhost:4000/api/crash-tests/YOUR_RUN_ID
```

### Sandbox status

```bash
curl http://localhost:4000/api/sandbox/status
```

---

## Connecting Your AI Agent

The default `AgentConnector` is a **stub** that simulates agent steps. To connect a real agent, edit:

`backend/src/services/agent-connector.ts`

Replace `runAgent()` with your provider:

```typescript
async runAgent(sessionId, request, onStep) {
  // Example: call Claude Code API
  onStep({ step: "Reading requirements...", status: "running" });
  const response = await claudeCode.run({
    prompt: request.requirement,
    repoPath: request.repoPath,
  });
  onStep({ step: "Writing code...", status: "done" });
  return { success: true, output: response };
}
```

Supported integration methods:

| Method | Use case |
|--------|----------|
| GitHub repo URL | Agent output already in a repo |
| Project upload | Zip file of generated code |
| Agent API | Direct Claude/Cursor/Codex integration |

---

## Docker Sandbox (Production)

Build the sandbox image:

```bash
docker build -f backend/Dockerfile.sandbox -t failfast-ai-sandbox:latest backend/
```

Run full stack:

```bash
docker compose up --build
```

Each crash test spawns an isolated container with:
- 512MB memory limit
- 1 CPU
- No network (by default)
- Ephemeral filesystem

---

## Analyse Mode vs Live Mode

| Mode | URL param | Backend required |
|------|-----------|------------------|
| Analyse | `?demo=true` | No — works on GitHub Pages |
| Live | `?live=true` | Yes — localhost:4000 |

GitHub Pages deployment is **Analyse Mode** only (simulated demos). Run the API locally or deploy it separately (Railway, Fly.io, etc.) for **Live Mode** testing.

---

## Author

Shubhransh Gupta

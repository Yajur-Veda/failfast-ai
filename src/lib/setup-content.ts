export const SETUP_SECTIONS = [
  { id: "prerequisites", label: "Prerequisites" },
  { id: "installation", label: "Installation" },
  { id: "first-time", label: "First-Time Setup" },
  { id: "run-test", label: "Run a Crash Test" },
  { id: "agents", label: "Agent Instructions" },
  { id: "during-test", label: "During a Test" },
  { id: "report", label: "Performance Report" },
  { id: "demo-vs-real", label: "Demo vs Real" },
  { id: "commands", label: "Commands" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "quick-ref", label: "Quick Reference" },
] as const;

export const PREREQUISITES = [
  { name: "Node.js", version: "18+ (20+ recommended)", check: "node --version" },
  { name: "npm", version: "9+", check: "npm --version" },
  { name: "Git", version: "Any recent version", check: "git --version" },
  { name: "AI coding agent", version: "Cursor, Claude Code, Codex, etc.", check: "See agent section" },
];

export const INSTALL_STEPS = [
  {
    title: "Clone the repository",
    code: `git clone https://github.com/shubhransh-gupta/ai-agent-crash-test.git
cd ai-agent-crash-test`,
  },
  {
    title: "Install frontend dependencies",
    code: "npm install",
  },
  {
    title: "Install backend dependencies",
    code: `cd backend
npm install
cd ..`,
  },
  {
    title: "Build the CLI bridge",
    description: "Connects your terminal agent to the crash test platform. Compiles to cli/dist/index.js.",
    code: "npm run cli:build",
  },
  {
    title: "(Optional) Build backend for production",
    description: "Only needed if running API with npm run start:backend instead of dev mode.",
    code: "npm run build:backend",
    optional: true,
  },
];

export const FIRST_TIME_STEPS = [
  {
    title: "Create a project folder",
    description: "Your agent will build code here. It can be empty.",
    code: "mkdir -p ~/my-crash-test-project",
  },
  {
    title: "Start the platform (Terminal 1)",
    description: "Keep this terminal running.",
    code: "npm run dev:all",
    output: `[web]  ▲ Next.js — Local: http://localhost:3000
[api]  AI AGENT CRASH TEST — API SERVER
       HTTP:  http://localhost:4000/api
       WS:    ws://localhost:4000/ws?runId=<id>`,
  },
  {
    title: "Verify the API is online",
    code: "curl http://localhost:4000/api/health",
    output: '{"status":"ok","service":"ai-agent-crash-test-api"}',
  },
  {
    title: "Open the Launch Pad",
    description: 'You should see: "Crash Test API online — ready for live agent testing"',
    code: "http://localhost:3000/run/",
    isUrl: true,
  },
];

export const RUN_TEST_STEPS = [
  {
    title: "Configure the session (Browser)",
    items: [
      "Open http://localhost:3000/run/",
      "Choose a challenge (e.g. Stopwatch — 7 levels)",
      "Select your agent (Cursor, Claude Code, Codex…)",
      "Enter your project path (e.g. ~/my-crash-test-project)",
      "(Optional) Enter a GitHub repo URL",
      "Click Launch Crash Test",
    ],
    note: "You receive a Session ID, CLI command, and Live Monitor link.",
  },
  {
    title: "Connect the CLI bridge (Terminal 2)",
    code: `cd ~/my-crash-test-project
node /path/to/ai-agent-crash-test/cli/dist/index.js connect \\
  --session <SESSION_ID> \\
  --api http://localhost:4000`,
    items: [
      "Connect to the API",
      "Press ENTER when your agent is ready",
      "Crash test starts automatically",
    ],
  },
  {
    title: "Open the Live Monitor (Browser)",
    code: "http://localhost:3000/monitor/?session=<SESSION_ID>",
    isUrl: true,
    items: [
      "Real-time terminal feed",
      "Current level and system status",
      "CLI connection status",
    ],
  },
  {
    title: "Run your agent for each level",
    code: `┌──────────────────────────────────────────────────┐
│  LEVEL 1: Happy Path                             │
├──────────────────────────────────────────────────┤
│  Build a stopwatch with Start, Stop, Reset...    │
└──────────────────────────────────────────────────┘`,
    items: [
      "Copy the requirement from the CLI",
      "Paste it into your agent (Cursor, Codex, Claude Code…)",
      "Let the agent write code in your project folder",
      "Press ENTER in the CLI when the agent finishes",
      "Platform runs chaos tests automatically",
      "Repeat for the next level",
    ],
  },
  {
    title: "View your performance report",
    items: [
      "Live Monitor shows score and verdict when complete",
      "Click View Detailed Report",
      "Or open http://localhost:3000/results/<SESSION_ID>/",
    ],
  },
];

export const AGENT_INSTRUCTIONS = [
  {
    name: "Cursor",
    icon: "⌘",
    steps: [
      "Open project: cursor ~/my-crash-test-project",
      "Open Agent or Composer mode",
      "Paste each level requirement from the CLI",
      "Let Cursor build/modify files",
      "Press ENTER in CLI when done",
    ],
  },
  {
    name: "Claude Code",
    icon: "◆",
    steps: [
      "Run: cd ~/my-crash-test-project && claude",
      "Paste each level requirement",
      "Let Claude Code implement changes",
      "Press ENTER in CLI when done",
    ],
  },
  {
    name: "OpenAI Codex",
    icon: "◇",
    steps: [
      "Run: cd ~/my-crash-test-project && codex",
      "Paste each level requirement",
      "Let Codex write the code",
      "Press ENTER in CLI when done",
    ],
  },
  {
    name: "GitHub Copilot",
    icon: "🐙",
    steps: [
      "Open project in VS Code",
      "Use Copilot Chat with each requirement",
      "Apply suggested changes",
      "Press ENTER in CLI when done",
    ],
  },
  {
    name: "Google Gemini",
    icon: "✦",
    steps: [
      "Run: cd ~/my-crash-test-project && gemini",
      "Paste each level requirement",
      "Press ENTER in CLI when done",
    ],
  },
  {
    name: "Custom Agent",
    icon: "⚡",
    steps: [
      "Use any AI coding agent you prefer",
      "Paste CLI requirements into your agent",
      "Implement in the project folder",
      "Press ENTER in CLI after each level",
    ],
  },
];

export const TEST_LEVELS = [
  { level: 1, name: "Happy Path", test: "Basic correctness" },
  { level: 2, name: "Persistence", test: "State survives restarts" },
  { level: 3, name: "Offline", test: "Works without network" },
  { level: 4, name: "Kill Test", test: "Recovery after termination" },
  { level: 5, name: "Race Condition", test: "Concurrent operations" },
  { level: 6, name: "Corrupted State", test: "Recovery from bad data" },
  { level: 7, name: "Requirement Mutation", test: "Adapts when requirements change" },
];

export const SCORE_RANGES = [
  { range: "80–100", meaning: "Strong — survived most chaos levels" },
  { range: "60–79", meaning: "Moderate — some failures under pressure" },
  { range: "40–59", meaning: "Weak — broke under adversarial conditions" },
  { range: "0–39", meaning: "Critical — failed early levels" },
];

export const DEMO_VS_REAL = [
  { feature: "View UI", demo: true, real: true },
  { feature: "Simulated crash test", demo: true, real: true },
  { feature: "Connect your agent", demo: false, real: true },
  { feature: "CLI bridge", demo: false, real: true },
  { feature: "Live WebSocket monitor", demo: false, real: true },
  { feature: "Chaos tests on your code", demo: false, real: true },
  { feature: "Real performance report", demo: false, real: true },
];

export const COMMANDS = [
  { cmd: "npm install", desc: "Install frontend dependencies" },
  { cmd: "cd backend && npm install", desc: "Install backend dependencies" },
  { cmd: "npm run cli:build", desc: "Build the CLI bridge" },
  { cmd: "npm run dev:all", desc: "Start web dashboard + API (recommended)" },
  { cmd: "npm run dev", desc: "Start web dashboard only (port 3000)" },
  { cmd: "npm run dev:backend", desc: "Start API only (port 4000)" },
  { cmd: "npm run build", desc: "Production build for web" },
  { cmd: "npm run build:backend", desc: "Compile backend TypeScript" },
  { cmd: "npm run start:backend", desc: "Run compiled backend" },
  { cmd: "npm run cli:connect -- --session <id> --api http://localhost:4000", desc: "Connect CLI to session" },
  { cmd: "npm run lint", desc: "Run ESLint" },
];

export const TROUBLESHOOTING = [
  {
    problem: '"API offline" on Launch Pad',
    cause: "Backend is not running.",
    fix: "Run npm run dev:all and refresh http://localhost:3000/run/",
  },
  {
    problem: '"Cannot reach API" in CLI',
    cause: "CLI cannot connect to port 4000.",
    fix: "Ensure npm run dev:all is running. Verify with curl http://localhost:4000/api/health",
  },
  {
    problem: '"Session not found" on Live Monitor',
    cause: "Session expired or API was restarted.",
    fix: "Create a new session from Launch Pad.",
  },
  {
    problem: "CLI shows no level requirements",
    cause: "Session not started yet.",
    fix: "Press ENTER after 'agent is ready' and wait a few seconds.",
  },
  {
    problem: "Agent finished but tests didn't run",
    cause: "Forgot to press ENTER in the CLI.",
    fix: "Always press ENTER in CLI after each level to trigger chaos tests.",
  },
  {
    problem: "Port 3000 or 4000 already in use",
    cause: "Another process is using the port.",
    fix: "lsof -ti:4000 | xargs kill -9  OR  PORT=4001 npm run dev:backend",
  },
  {
    problem: "cli/dist/index.js not found",
    cause: "CLI not built.",
    fix: "npm run cli:build",
  },
];

export const QUICK_REF = `Terminal 1 (repo root):     npm run dev:all
Browser:                    http://localhost:3000/run/
Terminal 2 (project):       node cli/dist/index.js connect --session <ID> --api http://localhost:4000
Monitor:                    http://localhost:3000/monitor/?session=<ID>
Report:                     http://localhost:3000/results/<ID>/`;

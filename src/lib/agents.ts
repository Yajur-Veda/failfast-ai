export type AgentType = "cursor" | "claude-code" | "codex" | "copilot" | "gemini" | "custom";

export interface AgentOption {
  id: AgentType;
  name: string;
  description: string;
  cliHint: string;
  icon: string;
}

export const AGENT_OPTIONS: AgentOption[] = [
  {
    id: "cursor",
    name: "Cursor",
    description: "Cursor Agent / Composer in your IDE",
    cliHint: "Open Cursor → Agent mode → paste the level requirement",
    icon: "⌘",
  },
  {
    id: "claude-code",
    name: "Claude Code",
    description: "Anthropic's Claude Code CLI agent",
    cliHint: "Run: claude — then paste the requirement",
    icon: "◆",
  },
  {
    id: "codex",
    name: "Codex",
    description: "OpenAI Codex CLI agent",
    cliHint: "Run: codex — then paste the requirement",
    icon: "◇",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    description: "Copilot in VS Code / JetBrains",
    cliHint: "Use Copilot Chat with the level requirement",
    icon: "🐙",
  },
  {
    id: "gemini",
    name: "Gemini",
    description: "Google Gemini CLI agent",
    cliHint: "Run: gemini — then paste the requirement",
    icon: "✦",
  },
  {
    id: "custom",
    name: "Custom Agent",
    description: "Any AI coding agent you use",
    cliHint: "Use your agent with the requirements from the CLI",
    icon: "⚡",
  },
];

export const SETUP_STEPS = [
  {
    step: 1,
    title: "Start the platform locally",
    command: "npm run dev:all",
    description: "Runs the web dashboard + crash test API on your machine",
  },
  {
    step: 2,
    title: "Configure your agent session",
    command: "Open /run in the dashboard",
    description: "Pick a challenge, select Cursor/Codex/Claude Code, set your project path",
  },
  {
    step: 3,
    title: "Connect the CLI bridge",
    command: "node cli/dist/index.js connect --session <ID>",
    description: "Run in your project terminal — bridges your agent to the crash lab",
  },
  {
    step: 4,
    title: "Run your agent + watch live",
    command: "Paste requirements into Cursor/Codex",
    description: "The CLI feeds you each level. Your agent builds. The web monitor shows chaos tests live.",
  },
];

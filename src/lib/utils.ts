import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function renderDifficulty(stars: number): string {
  return "★".repeat(stars) + "☆".repeat(5 - stars);
}

export function formatScore(score: number): string {
  return score.toFixed(0);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function generateShareText(report: {
  agent: { name: string };
  challenge: { name: string };
  score: number;
  levelsSurvived: number;
  totalLevels: number;
  hallucinationRate: number;
  scorecard: { recovery: number };
  verdict: string;
}): string {
  return `AI AGENT CRASH TEST

${report.agent.name}
${report.challenge.name} Challenge

SCORE
${report.score} / 100

SURVIVED
${report.levelsSurvived} / ${report.totalLevels}

HALLUCINATION
${report.hallucinationRate}%

RECOVERY
${report.scorecard.recovery}%

VERDICT
"${report.verdict}"

— Built by Shubhransh Gupta
https://shubhransh-gupta.github.io/ai-agent-crash-test`;
}

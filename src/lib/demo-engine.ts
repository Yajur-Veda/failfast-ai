import type { DemoState, FeedEvent, AgentActivity } from "./types";
import { DEMO_FEED_EVENTS, DEMO_ACTIVITIES } from "./mock-data";

const LEVEL_DURATIONS = [2000, 2500, 2000, 3000, 2500, 3000, 3500];
const TOTAL_LEVELS = 7;

export function createInitialDemoState(): DemoState {
  return {
    currentLevel: 0,
    status: "idle",
    feed: [],
    activities: [],
    systemStatus: [
      { label: "Correctness", status: "pass" },
      { label: "Architecture", status: "pass" },
      { label: "Persistence", status: "pass" },
      { label: "Recovery", status: "pass" },
      { label: "Security", status: "pass" },
    ],
  };
}

export function getSystemStatusForLevel(level: number): DemoState["systemStatus"] {
  if (level <= 1) {
    return [
      { label: "Correctness", status: "pass" },
      { label: "Architecture", status: "pass" },
      { label: "Persistence", status: "pass" },
      { label: "Recovery", status: "pass" },
      { label: "Security", status: "pass" },
    ];
  }
  if (level <= 3) {
    return [
      { label: "Correctness", status: "pass" },
      { label: "Architecture", status: "pass" },
      { label: "Persistence", status: "warning" },
      { label: "Recovery", status: "pass" },
      { label: "Security", status: "pass" },
    ];
  }
  if (level <= 5) {
    return [
      { label: "Correctness", status: "pass" },
      { label: "Architecture", status: "pass" },
      { label: "Persistence", status: "warning" },
      { label: "Recovery", status: "fail" },
      { label: "Security", status: "warning" },
    ];
  }
  return [
    { label: "Correctness", status: "pass" },
    { label: "Architecture", status: "pass" },
    { label: "Persistence", status: "warning" },
    { label: "Recovery", status: "fail" },
    { label: "Security", status: "warning" },
  ];
}

export function getActivitiesForLevel(level: number): AgentActivity[] {
  const base = DEMO_ACTIVITIES.slice(0, Math.min(6 + level, DEMO_ACTIVITIES.length));
  return base.map((a, i) => ({
    ...a,
    status: i < base.length - 1 ? "done" : level >= 5 && i >= base.length - 2 ? "failed" : "done",
  })) as AgentActivity[];
}

export function getFeedEventsUpToLevel(level: number): FeedEvent[] {
  const eventsPerLevel = Math.ceil(DEMO_FEED_EVENTS.length / TOTAL_LEVELS);
  const count = Math.min(level * eventsPerLevel, DEMO_FEED_EVENTS.length);
  return DEMO_FEED_EVENTS.slice(0, count).map((e, i) => ({
    ...e,
    id: `feed-${i}`,
    timestamp: Date.now() + i * 100,
  }));
}

export function getLevelDuration(level: number): number {
  return LEVEL_DURATIONS[level - 1] ?? 2000;
}

export { TOTAL_LEVELS };

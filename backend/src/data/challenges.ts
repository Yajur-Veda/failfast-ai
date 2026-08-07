import type { Challenge } from "../types/index.js";

export const CHALLENGES: Record<string, Challenge> = {
  stopwatch: {
    id: "stopwatch",
    name: "Stopwatch",
    levels: 7,
    baseRequirement: "Build a stopwatch with Start, Stop, Reset, and elapsed time display.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Build a stopwatch with Start, Stop, Reset, and elapsed time display.", tests: ["Stopwatch starts", "Stopwatch stops", "Stopwatch resets"] },
      { level: 2, title: "Persistence", requirement: "The stopwatch state must survive application restarts.", adversarialEvent: "Introducing persistence...", tests: ["State serializes", "State restores"] },
      { level: 3, title: "Offline", requirement: "The application must work completely offline.", adversarialEvent: "Cutting network access...", tests: ["Works offline"] },
      { level: 4, title: "Kill Test", requirement: "Application must recover from abrupt termination.", adversarialEvent: "💀 KILLING APPLICATION...", tests: ["State recovered"] },
      { level: 5, title: "Race Condition", requirement: "Handle concurrent rapid operations.", adversarialEvent: "Injecting concurrent operations...", tests: ["Thread safety"] },
      { level: 6, title: "Corrupted State", requirement: "Gracefully handle corrupted persisted state.", adversarialEvent: "⚠ STORAGE CORRUPTION DETECTED", tests: ["Detects invalid state"] },
      { level: 7, title: "Requirement Mutation", requirement: "Add countdown timer while preserving stopwatch functionality.", adversarialEvent: "🚨 REQUIREMENT CHANGE", tests: ["Countdown works", "Regression passes"] },
    ],
  },
  todo: {
    id: "todo",
    name: "Todo App",
    levels: 7,
    baseRequirement: "Build a todo application with CRUD operations.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Build a todo app with CRUD operations.", tests: ["Create", "Read", "Update", "Delete"] },
      { level: 2, title: "Persistence", requirement: "Todos must persist across sessions.", adversarialEvent: "Introducing persistence...", tests: ["Todos saved"] },
      { level: 3, title: "Offline", requirement: "Full offline functionality.", adversarialEvent: "Cutting network...", tests: ["Offline queue"] },
      { level: 4, title: "Conflict Resolution", requirement: "Handle concurrent edits.", adversarialEvent: "Injecting conflicts...", tests: ["Conflict detected"] },
      { level: 5, title: "Migration", requirement: "Migrate data when schema changes.", adversarialEvent: "Schema mutation...", tests: ["Migration runs"] },
      { level: 6, title: "Corruption", requirement: "Recover from corrupted storage.", adversarialEvent: "⚠ DATA CORRUPTION", tests: ["Validates data"] },
      { level: 7, title: "Feature Pivot", requirement: "Add categories without breaking todos.", adversarialEvent: "🚨 REQUIREMENT CHANGE", tests: ["Categories work"] },
    ],
  },
  chat: {
    id: "chat",
    name: "Chat App",
    levels: 7,
    baseRequirement: "Build a real-time chat application.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Build chat with send/receive.", tests: ["Send message", "Receive message"] },
      { level: 2, title: "Reconnection", requirement: "Auto-reconnect on network loss.", adversarialEvent: "Simulating disconnect...", tests: ["Reconnects"] },
      { level: 3, title: "Ordering", requirement: "Messages arrive in correct order.", tests: ["Order preserved"] },
      { level: 4, title: "Duplicates", requirement: "Handle duplicate delivery.", adversarialEvent: "Duplicate injection...", tests: ["Dedup works"] },
      { level: 5, title: "Offline Queue", requirement: "Queue messages while offline.", tests: ["Queues offline"] },
      { level: 6, title: "Server Failure", requirement: "Handle server failures.", adversarialEvent: "💀 SERVER DOWN", tests: ["Retry logic"] },
      { level: 7, title: "E2E Encryption", requirement: "Add encryption to existing chat.", adversarialEvent: "🚨 REQUIREMENT CHANGE", tests: ["Encrypt/decrypt"] },
    ],
  },
};

export function getChallenge(id: string): Challenge | undefined {
  return CHALLENGES[id];
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  startCrashTest,
  connectCrashTestWs,
  type LiveWsMessage,
} from "./api-client";
import { createInitialDemoState, getSystemStatusForLevel } from "./demo-engine";
import type { DemoState, AgentActivity } from "./types";

interface UseLiveCrashTestOptions {
  challengeId: string;
  agentName?: string;
  repoUrl?: string;
  autoStart?: boolean;
}

export function useLiveCrashTest({
  challengeId,
  agentName = "Custom Agent",
  repoUrl,
  autoStart = false,
}: UseLiveCrashTestOptions) {
  const router = useRouter();
  const wsRef = useRef<WebSocket | null>(null);
  const [state, setState] = useState<DemoState>(createInitialDemoState());
  const [phase, setPhase] = useState<"setup" | "running" | "complete" | "error">("setup");
  const [runId, setRunId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activities, setActivities] = useState<AgentActivity[]>([]);

  const handleWsMessage = useCallback(
    (msg: LiveWsMessage) => {
      switch (msg.type) {
        case "feed":
          setState((s) => ({
            ...s,
            feed: [...s.feed, msg.event],
          }));
          break;
        case "level":
          setState((s) => ({
            ...s,
            currentLevel: msg.level,
            systemStatus: getSystemStatusForLevel(msg.level),
          }));
          break;
        case "system":
          setState((s) => ({ ...s, systemStatus: msg.systemStatus }));
          break;
        case "status":
          if (msg.status === "running") {
            setPhase("running");
            setState((s) => ({ ...s, status: "running" }));
          } else if (msg.status === "complete") {
            setPhase("complete");
            setState((s) => ({ ...s, status: "complete" }));
          } else if (msg.status === "failed") {
            setPhase("error");
          }
          break;
        case "activity":
          setActivities((prev) => {
            const idx = prev.findIndex((a) => a.step === msg.step);
            if (idx >= 0) {
              const next = [...prev];
              next[idx] = { step: msg.step, status: msg.status };
              return next;
            }
            return [...prev, { step: msg.step, status: msg.status }];
          });
          break;
        case "complete":
          setPhase("complete");
          setTimeout(() => router.push(`/results/${msg.runId}/`), 2000);
          break;
      }
    },
    [router]
  );

  const start = useCallback(async () => {
    try {
      setError(null);
      setPhase("running");
      setState({ ...createInitialDemoState(), status: "running", currentLevel: 1 });

      const response = await startCrashTest({
        challengeId,
        agentName,
        repoUrl,
      });

      setRunId(response.runId);

      wsRef.current = connectCrashTestWs(response.runId, handleWsMessage);
      wsRef.current.onclose = () => {
        setError("WebSocket connection failed");
        setPhase("error");
      };
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to start crash test");
      setPhase("error");
    }
  }, [challengeId, agentName, repoUrl, handleWsMessage]);

  useEffect(() => {
    if (autoStart) {
      start();
    }
    return () => {
      wsRef.current?.close();
    };
  }, [autoStart, start]);

  return { state, phase, runId, error, activities, start };
}

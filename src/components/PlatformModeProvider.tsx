"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { checkApiHealth } from "@/lib/api-client";

export type PlatformMode = "online" | "live";

interface PlatformModeContextValue {
  mode: PlatformMode;
  isHosted: boolean;
  apiOnline: boolean | null;
  loading: boolean;
}

const PlatformModeContext = createContext<PlatformModeContextValue>({
  mode: "online",
  isHosted: false,
  apiOnline: null,
  loading: true,
});

export function PlatformModeProvider({ children }: { children: ReactNode }) {
  const [isHosted, setIsHosted] = useState(false);
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);

  useEffect(() => {
    setIsHosted(window.location.hostname.includes("github.io"));
    checkApiHealth().then(setApiOnline);
  }, []);

  const mode: PlatformMode = apiOnline === true ? "live" : "online";
  const loading = apiOnline === null;

  return (
    <PlatformModeContext.Provider value={{ mode, isHosted, apiOnline, loading }}>
      {children}
    </PlatformModeContext.Provider>
  );
}

export function usePlatformMode() {
  return useContext(PlatformModeContext);
}

export function ModeBadge({ className }: { className?: string }) {
  const { mode, loading } = usePlatformMode();
  if (loading) return null;

  if (mode === "live") {
    return (
      <span className={`badge border-neon-green/40 text-neon-green bg-neon-green/10 ${className ?? ""}`}>
        ● LIVE MODE
      </span>
    );
  }

  return (
    <span className={`badge border-neon-cyan/40 text-neon-cyan bg-neon-cyan/10 ${className ?? ""}`}>
      ○ ONLINE MODE
    </span>
  );
}

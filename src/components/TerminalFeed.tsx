"use client";

import { cn } from "@/lib/utils";
import type { FeedEvent } from "@/lib/types";

interface TerminalFeedProps {
  events: FeedEvent[];
  className?: string;
  autoScroll?: boolean;
}

const TYPE_STYLES: Record<FeedEvent["type"], string> = {
  info: "text-muted",
  success: "text-neon-green",
  warning: "text-neon-yellow",
  error: "text-neon-red",
  critical: "text-neon-red font-semibold",
  level: "text-neon-cyan font-semibold",
};

export function TerminalFeed({ events, className, autoScroll = true }: TerminalFeedProps) {
  return (
    <div className={cn("glass-panel p-4 font-mono text-sm overflow-hidden", className)}>
      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-neon-red/80" />
          <div className="w-3 h-3 rounded-full bg-neon-yellow/80" />
          <div className="w-3 h-3 rounded-full bg-neon-green/80" />
        </div>
        <span className="text-xs text-muted ml-2">adversarial-event-feed.log</span>
      </div>
      <div className="space-y-1 max-h-80 overflow-y-auto">
        {events.map((event) => (
          <div key={event.id} className={cn("leading-relaxed", TYPE_STYLES[event.type])}>
            <span className="text-muted/50 mr-2">&gt;</span>
            {event.message}
          </div>
        ))}
        {autoScroll && events.length > 0 && (
          <span className="inline-block w-2 h-4 bg-neon-green animate-cursor-blink ml-1" />
        )}
      </div>
    </div>
  );
}

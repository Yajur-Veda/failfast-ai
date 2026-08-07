"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlatformMode } from "@/components/PlatformModeProvider";

const ONLINE_LINKS = [
  { href: "/online/", label: "Online Hub" },
  { href: "/challenges/", label: "Challenges" },
  { href: "/leaderboard/", label: "Leaderboard" },
  { href: "/compare/", label: "Compare" },
];

const LIVE_LINKS = [
  { href: "/live/", label: "Live Hub" },
  { href: "/setup/", label: "Setup" },
  { href: "/run/", label: "Launch Pad" },
  { href: "/create/", label: "Create Challenge" },
];

const SHARED_LINKS = [
  { href: "/how-it-works/", label: "How It Works" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { mode } = usePlatformMode();

  const isActive = (href: string) => pathname === href || pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-green/10 border border-neon-green/30 group-hover:neon-glow-green transition-all">
            <Zap className="h-4 w-4 text-neon-green" />
          </div>
          <span className="font-bold text-foreground hidden sm:block">AI Agent Crash Test</span>
          <span className="font-bold text-foreground sm:hidden">AACT</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          <span className="text-[10px] font-mono text-neon-cyan px-2 uppercase tracking-wider">Online</span>
          {ONLINE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-2.5 py-2 text-sm transition-colors rounded-md",
                isActive(link.href) ? "text-neon-cyan bg-neon-cyan/10" : "text-muted hover:text-foreground hover:bg-surface-elevated"
              )}
            >
              {link.label}
            </Link>
          ))}

          <span className="w-px h-5 bg-border mx-1" />

          <span className="text-[10px] font-mono text-neon-green px-2 uppercase tracking-wider">Live</span>
          {LIVE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-2.5 py-2 text-sm transition-colors rounded-md",
                isActive(link.href) ? "text-neon-green bg-neon-green/10" : "text-muted hover:text-foreground hover:bg-surface-elevated",
                mode === "online" && link.href !== "/live/" && link.href !== "/setup/" && "opacity-60"
              )}
            >
              {link.label}
            </Link>
          ))}

          {SHARED_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-2.5 py-2 text-sm text-muted hover:text-foreground transition-colors rounded-md hover:bg-surface-elevated"
            >
              {link.label}
            </Link>
          ))}

          <a
            href="https://github.com/shubhransh-gupta/ai-agent-crash-test"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </div>

        <div className="flex items-center gap-3">
          {mode === "live" ? (
            <Link href="/run/" className="btn-primary text-sm py-2 px-4 hidden sm:inline-flex">
              Launch Pad →
            </Link>
          ) : (
            <Link href="/live/" className="btn-primary text-sm py-2 px-4 hidden sm:inline-flex">
              Live Mode →
            </Link>
          )}
          <button
            className="lg:hidden p-2 text-muted hover:text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-border bg-surface/95 backdrop-blur-xl max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-4">
            <div>
              <p className="text-[10px] font-mono text-neon-cyan uppercase tracking-wider mb-2 px-2">Online Mode</p>
              {ONLINE_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-md" onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              ))}
            </div>
            <div>
              <p className="text-[10px] font-mono text-neon-green uppercase tracking-wider mb-2 px-2">Live Mode</p>
              {LIVE_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-md" onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              ))}
            </div>
            {SHARED_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-md" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href={mode === "live" ? "/run/" : "/live/"} className="block btn-primary text-sm py-2 mt-2 text-center" onClick={() => setOpen(false)}>
              {mode === "live" ? "Launch Pad →" : "Live Mode →"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

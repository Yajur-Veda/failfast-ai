"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/run/", label: "Launch Pad" },
  { href: "/challenges/", label: "Challenges" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/compare", label: "Compare" },
  { href: "/create", label: "Create Challenge" },
  { href: "/setup/", label: "Setup" },
  { href: "/how-it-works", label: "How It Works" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-green/10 border border-neon-green/30 group-hover:neon-glow-green transition-all">
            <Zap className="h-4 w-4 text-neon-green" />
          </div>
          <span className="font-bold text-foreground hidden sm:block">
            AI Agent Crash Test
          </span>
          <span className="font-bold text-foreground sm:hidden">AACT</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm text-muted hover:text-foreground transition-colors rounded-md hover:bg-surface-elevated"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://github.com/shubhransh-gupta/ai-agent-crash-test"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/run/" className="btn-primary text-sm py-2 px-4 hidden sm:inline-flex">
            Run Crash Test →
          </Link>
          <button
            className="md:hidden p-2 text-muted hover:text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border bg-surface/95 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-md"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/run/"
              className="block btn-primary text-sm py-2 mt-3 text-center"
              onClick={() => setOpen(false)}
            >
              Run Crash Test →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

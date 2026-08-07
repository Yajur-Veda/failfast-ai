"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Zap, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlatformMode } from "@/components/PlatformModeProvider";

const NAV_LINKS = [
  { href: "/challenges/", label: "Challenges" },
  { href: "/leaderboard/", label: "Leaderboard" },
  { href: "/compare/", label: "Compare" },
  { href: "/how-it-works/", label: "Docs" },
];

const LIVE_PATHS = ["/live", "/setup", "/run", "/create", "/monitor"];

function useNavContext() {
  const pathname = usePathname();
  const { mode } = usePlatformMode();
  const isLiveSection = LIVE_PATHS.some((p) => pathname.startsWith(p));
  return { isLiveSection, apiLive: mode === "live" };
}

function ModeSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const { mode } = usePlatformMode();
  const isLivePage = LIVE_PATHS.some((p) => pathname.startsWith(p));

  return (
    <div className={cn("inline-flex rounded-lg border border-border bg-surface/80 p-0.5 w-full sm:w-auto", className)}>
      <Link
        href="/analyse/"
        className={cn(
          "flex-1 sm:flex-none text-center px-3 py-1.5 text-xs font-mono rounded-md transition-all",
          !isLivePage
            ? "bg-neon-cyan/15 text-neon-cyan shadow-sm"
            : "text-muted hover:text-foreground"
        )}
      >
        Analyse
      </Link>
      <Link
        href="/live/"
        className={cn(
          "flex-1 sm:flex-none text-center px-3 py-1.5 text-xs font-mono rounded-md transition-all flex items-center justify-center gap-1.5",
          isLivePage
            ? "bg-neon-green/15 text-neon-green shadow-sm"
            : "text-muted hover:text-foreground"
        )}
      >
        Live
        {mode === "live" && (
          <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" title="API connected" />
        )}
      </Link>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { isLiveSection, apiLive } = useNavContext();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href.replace(/\/$/, ""));

  const ctaHref = apiLive ? "/run/" : isLiveSection ? "/setup/" : "/crash-test/?demo=true";
  const ctaLabel = apiLive ? "Launch Pad" : isLiveSection ? "Setup" : "Watch Demo";

  return (
    <header className="border-b border-border/50 bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-green/10 border border-neon-green/30 group-hover:neon-glow-green transition-all">
            <Zap className="h-4 w-4 text-neon-green" />
          </div>
          <span className="font-bold text-foreground hidden md:block text-sm">FailFast AI</span>
          <span className="font-bold text-foreground md:hidden text-sm">FailFast</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-0.5 flex-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 text-sm rounded-md transition-colors",
                isActive(link.href)
                  ? "text-foreground bg-surface-elevated"
                  : "text-muted hover:text-foreground hover:bg-surface-elevated/60"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          <ModeSwitcher className="hidden sm:inline-flex" />

          <Link href={ctaHref} className="btn-primary text-sm py-2 px-4 hidden sm:inline-flex whitespace-nowrap">
            {ctaLabel} →
          </Link>

          <a
            href="https://github.com/shubhransh-gupta/failfast-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:block p-2 text-muted hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>

          <button
            className="lg:hidden p-2 text-muted hover:text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border bg-surface/95 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-3">
            <ModeSwitcher className="w-full flex" />
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2.5 text-sm text-muted hover:text-foreground rounded-md"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-border space-y-1">
              <p className="px-3 text-[10px] font-mono text-muted uppercase tracking-wider">Live Mode</p>
              <Link href="/live/" className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-md" onClick={() => setOpen(false)}>Overview</Link>
              <Link href="/setup/" className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-md" onClick={() => setOpen(false)}>Setup Guide</Link>
              <Link href="/run/" className="block px-3 py-2 text-sm text-muted hover:text-foreground rounded-md" onClick={() => setOpen(false)}>Launch Pad</Link>
            </div>
            <Link href={ctaHref} className="block btn-primary text-sm py-2.5 text-center" onClick={() => setOpen(false)}>
              {ctaLabel} →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

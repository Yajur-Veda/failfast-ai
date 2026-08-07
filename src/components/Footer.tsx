import Link from "next/link";
import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border-bright bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-green/10 border border-neon-green/30">
                <Zap className="h-4 w-4 text-neon-green" />
              </div>
              <span className="font-bold text-foreground">AI Agent Crash Test</span>
            </div>
            <p className="text-foreground/70 text-sm max-w-md leading-relaxed">
              Don&apos;t benchmark the demo.
              <br />
              Benchmark what happens when everything goes wrong.
            </p>
            <p className="text-foreground/50 text-xs mt-4 font-mono">
              Built by Shubhransh Gupta
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-foreground/80">Online Mode</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/online/" className="text-foreground/60 hover:text-neon-cyan transition-colors">Online Hub</Link></li>
              <li><Link href="/challenges/" className="text-foreground/60 hover:text-neon-cyan transition-colors">Challenges</Link></li>
              <li><Link href="/leaderboard/" className="text-foreground/60 hover:text-neon-cyan transition-colors">Leaderboard</Link></li>
              <li><Link href="/compare/" className="text-foreground/60 hover:text-neon-cyan transition-colors">Compare</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-foreground/80">Live Mode</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/live/" className="text-foreground/60 hover:text-neon-green transition-colors">Live Hub</Link></li>
              <li><Link href="/setup/" className="text-foreground/60 hover:text-neon-green transition-colors">Setup Guide</Link></li>
              <li><Link href="/run/" className="text-foreground/60 hover:text-neon-green transition-colors">Launch Pad</Link></li>
              <li><Link href="/create/" className="text-foreground/60 hover:text-neon-green transition-colors">Create Challenge</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-foreground/80">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="https://github.com/shubhransh-gupta/ai-agent-crash-test" className="text-foreground/60 hover:text-neon-green transition-colors">GitHub</a></li>
              <li><Link href="/how-it-works/" className="text-foreground/60 hover:text-neon-green transition-colors">How It Works</Link></li>
              <li><span className="text-foreground/40">Privacy</span></li>
              <li><span className="text-foreground/40">Terms</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border-bright text-center">
          <p className="text-foreground/50 text-xs font-mono">
            Built for developers who don&apos;t trust happy paths.
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-green/10 border border-neon-green/30">
                <Zap className="h-4 w-4 text-neon-green" />
              </div>
              <span className="font-bold">AI Agent Crash Test</span>
            </div>
            <p className="text-muted text-sm max-w-md leading-relaxed">
              Don&apos;t benchmark the demo.
              <br />
              Benchmark what happens when everything goes wrong.
            </p>
            <p className="text-muted/60 text-xs mt-4 font-mono">
              Built by Shubhransh Gupta
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/challenges" className="text-muted hover:text-neon-green transition-colors">Challenges</Link></li>
              <li><Link href="/leaderboard" className="text-muted hover:text-neon-green transition-colors">Leaderboard</Link></li>
              <li><Link href="/compare" className="text-muted hover:text-neon-green transition-colors">Compare</Link></li>
              <li><Link href="/create" className="text-muted hover:text-neon-green transition-colors">Create Challenge</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="https://github.com/shubhransh-gupta/ai-agent-crash-test" className="text-muted hover:text-neon-green transition-colors">GitHub</a></li>
              <li><Link href="/how-it-works" className="text-muted hover:text-neon-green transition-colors">Documentation</Link></li>
              <li><span className="text-muted/50">Privacy</span></li>
              <li><span className="text-muted/50">Terms</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted text-xs font-mono">
            Built for developers who don&apos;t trust happy paths.
          </p>
        </div>
      </div>
    </footer>
  );
}

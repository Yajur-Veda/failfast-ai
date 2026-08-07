import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PlatformModeProvider } from "@/components/PlatformModeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteBase = process.env.GITHUB_PAGES === "true" ? "/failfast-ai" : "";

export const metadata: Metadata = {
  title: "FailFast.ai — AI Agent Crash Test",
  description:
    "Benchmark and adversarial testing platform for AI coding agents. Don't ask if it can code — try to break its code.",
  authors: [{ name: "Shubhransh Gupta" }],
  icons: {
    icon: [{ url: `${siteBase}/icon.svg`, type: "image/svg+xml" }],
    apple: [{ url: `${siteBase}/apple-icon.svg`, type: "image/svg+xml" }],
  },
  openGraph: {
    title: "FailFast.ai — AI Agent Crash Test",
    description: "We don't benchmark how AI writes code. We benchmark how long its code survives.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans min-h-screen`}>
        <PlatformModeProvider>
          <div className="relative min-h-screen bg-background bg-grid-pattern bg-grid">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
            <div className="fixed top-0 left-0 right-0 z-50">
              <Navbar />
            </div>
            <main className="relative z-10 pt-[3.75rem]">{children}</main>
            <Footer />
          </div>
        </PlatformModeProvider>
      </body>
    </html>
  );
}

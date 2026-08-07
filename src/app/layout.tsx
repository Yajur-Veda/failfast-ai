import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ModeBar } from "@/components/ModeBar";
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

export const metadata: Metadata = {
  title: "AI Agent Crash Test — How long can your AI agent survive?",
  description:
    "Benchmark and adversarial testing platform for AI coding agents. Don't ask if it can code — try to break its code.",
  authors: [{ name: "Shubhransh Gupta" }],
  openGraph: {
    title: "AI Agent Crash Test",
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
              <ModeBar />
            </div>
            <main className="relative z-10 pt-[7.5rem] sm:pt-[7rem]">{children}</main>
            <Footer />
          </div>
        </PlatformModeProvider>
      </body>
    </html>
  );
}

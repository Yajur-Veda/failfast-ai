"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function OnlineRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/analyse/");
  }, [router]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-24 text-center">
      <p className="text-muted mb-4">Redirecting to Analyse Mode…</p>
      <Link href="/analyse/" className="btn-primary">
        Continue to Analyse Mode
      </Link>
    </div>
  );
}

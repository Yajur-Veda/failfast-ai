"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function OnlineRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/analyse/");
  }, [router]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-24 text-center text-muted">
      Redirecting to Analyse Mode…
    </div>
  );
}

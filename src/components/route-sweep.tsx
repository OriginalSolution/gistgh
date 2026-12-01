"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

export function RouteSweep() {
  const pathname = usePathname();
  const [tracked, setTracked] = useState(pathname);
  const [sweep, setSweep] = useState(0);

  if (pathname !== tracked) {
    setTracked(pathname);
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) setSweep((value) => value + 1);
  }

  if (!sweep) return null;
  return <div key={sweep} className="route-slash" aria-hidden="true" />;
}

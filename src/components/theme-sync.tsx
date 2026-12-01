"use client";

import { useLayoutEffect } from "react";

import { applyThemeFromLocation } from "@/lib/themes";

export function ThemeSync() {
  useLayoutEffect(() => {
    applyThemeFromLocation();
  }, []);
  return null;
}

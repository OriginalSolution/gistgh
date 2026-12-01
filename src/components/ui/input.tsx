import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "min-h-[2.75em] w-full rounded-[var(--radius)] border border-solid border-[var(--border)] bg-[var(--surface)] px-3 text-[var(--text)] outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--accent)]",
        className,
      )}
      {...props}
    />
  );
}

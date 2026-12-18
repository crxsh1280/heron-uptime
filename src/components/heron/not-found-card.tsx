"use client";

import { usePathname } from "next/navigation";

export function NotFoundCard() {
  const pathname = usePathname();
  const path = pathname && pathname !== "/" ? pathname : "/this-page";

  return (
    <div className="mt-12 w-full max-w-lg rounded-2xl border border-ink/10 bg-white p-5 shadow-[0_18px_44px_-28px_rgba(12,31,24,0.28)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex items-center gap-2.5">
          <span
            className="size-2.5 rounded-full bg-clementine"
            aria-hidden="true"
          />
          <p className="text-sm font-semibold tracking-[-0.01em] text-ink">
            Page status: not found
          </p>
        </div>
        <span className="text-xs text-muted-foreground tabular-nums">404</span>
      </div>
      <p className="mt-4 border-t border-ink/8 pt-4 text-sm leading-relaxed text-muted-foreground text-pretty">
        You asked for{" "}
        <bdi className="font-medium break-all text-ink">{path}</bdi>. Your
        connection is fine. This page is not here.
      </p>
    </div>
  );
}

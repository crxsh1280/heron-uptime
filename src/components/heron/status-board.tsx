"use client";

import { useEffect, useRef } from "react";
import { Bell, Check, Zap } from "lucide-react";
import { heronServices, useDemo } from "@/components/heron/demo-state";

const rowGrid =
  "grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)_4rem_4rem]";

export function StatusBoard() {
  const { phase, downService, elapsed, lastResolved, breakIt, resolve } =
    useDemo();
  const breakRef = useRef<HTMLButtonElement>(null);
  const resolveRef = useRef<HTMLButtonElement>(null);
  const prevPhase = useRef(phase);

  useEffect(() => {
    if (prevPhase.current === phase) return;
    prevPhase.current = phase;
    if (phase === "down") {
      resolveRef.current?.focus({ preventScroll: true });
    } else {
      breakRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  const isDown = phase === "down" && downService !== null;

  return (
    <div
      id="status"
      className="scroll-mt-8 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_18px_44px_-28px_rgba(12,31,24,0.28)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-ink/8 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span
            className={
              isDown
                ? "size-2.5 rounded-full bg-clementine motion-safe:animate-pulse"
                : "size-2.5 rounded-full bg-[#2f9e6e]"
            }
            aria-hidden="true"
          />
          <p className="text-sm font-semibold tracking-[-0.01em] text-ink">
            {isDown ? downService.downHeading : "All pages are up"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink/60 tabular-nums">
          <span>Checked every 30 seconds</span>
          <span>30-day uptime 99.99%</span>
        </div>
      </div>

      <div
        className={`hidden gap-x-8 px-6 pt-4 text-xs text-muted-foreground sm:grid ${rowGrid}`}
        aria-hidden="true"
      >
        <span>Page</span>
        <span>Last 30 days</span>
        <span className="text-right">Uptime</span>
        <span className="text-right">Load time</span>
      </div>

      <ul className="flex flex-col divide-y divide-ink/8">
        {heronServices.map((service) => {
          const rowDown = isDown && downService.name === service.name;
          return (
            <li
              key={service.name}
              className={`grid items-center gap-x-4 gap-y-2 px-5 py-3.5 sm:gap-x-8 sm:px-6 ${rowGrid} ${
                rowDown ? "bg-[#fff4ee]" : ""
              }`}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <p className="text-sm font-medium text-ink">{service.name}</p>
                  {rowDown ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#fbe3d7] px-2 py-0.5 text-xs font-semibold text-[#8a2c12]">
                      <span
                        className="size-1.5 rounded-full bg-[#c2410c]"
                        aria-hidden="true"
                      />
                      Down
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {service.host}
                </p>
              </div>

              <div
                className="hidden h-6 items-end gap-[2px] sm:flex"
                aria-hidden="true"
              >
                {service.bars.map((height, index) => (
                  <span
                    key={index}
                    style={{ height }}
                    className={`w-[3px] rounded-[2px] ${
                      rowDown
                        ? index === service.bars.length - 1
                          ? "bg-clementine"
                          : "bg-pine/25"
                        : index === service.warnAt
                          ? "bg-clementine"
                          : "bg-pine/35"
                    }`}
                  />
                ))}
              </div>

              <span className="text-right text-sm font-medium text-ink tabular-nums">
                {service.uptime}
              </span>
              <span
                className={`hidden w-16 text-right text-sm tabular-nums sm:block ${
                  rowDown
                    ? "font-medium text-[#8a2c12]"
                    : "text-muted-foreground"
                }`}
              >
                {rowDown ? "timeout" : service.latency}
              </span>
            </li>
          );
        })}
      </ul>

      {isDown ? (
        <div className="border-t border-ink/8 bg-[#fff4ee] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-clementine/12 text-[#9f2d1b]">
                <Bell className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">
                  {downService.downHeading}
                  <span className="ml-2 text-xs font-normal text-muted-foreground tabular-nums">
                    Open for {elapsed} s
                  </span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {downService.host} {downService.downNote}.{" "}
                  {downService.alertCount} related alerts grouped into this one
                  message, sent by email and text.
                </p>
              </div>
            </div>
            <button
              ref={resolveRef}
              type="button"
              onClick={resolve}
              className="btn btn-primary shrink-0"
            >
              <Check className="size-4" aria-hidden="true" />
              Resolve incident
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 border-t border-ink/8 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p
          className="text-xs leading-relaxed text-muted-foreground"
          aria-live="polite"
        >
          {isDown
            ? `${downService.downHeading}. One alert is open. Resolve it to add the incident to the logbook.`
            : lastResolved
              ? `${lastResolved.name} is back up. Resolved in ${lastResolved.duration}. Added to the logbook.`
              : "Try it: break a page and watch Heron group the alerts into one message."}
        </p>
        <div className="flex shrink-0 items-center justify-end gap-4">
          {!isDown && lastResolved ? (
            <a
              href="#logbook"
              className="inline-flex min-h-11 items-center text-sm font-medium text-pine underline decoration-pine/25 underline-offset-4 transition-colors duration-150 hover:decoration-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              View logbook
            </a>
          ) : null}
          <button
            ref={breakRef}
            type="button"
            onClick={isDown ? undefined : breakIt}
            disabled={isDown}
            className="btn btn-outline px-4 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Zap className="size-4" aria-hidden="true" />
            Break a page
          </button>
        </div>
      </div>
    </div>
  );
}

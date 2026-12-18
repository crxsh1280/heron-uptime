import { cn } from "@/lib/utils";

const steps = [
  {
    time: "19:42",
    title: "Alert raised",
    detail: "Online ordering took over 8 seconds to load, two checks in a row.",
    tone: "alert",
  },
  {
    time: "19:44",
    title: "Acknowledged",
    detail: "You, from the text message.",
    tone: "done",
  },
  {
    time: "19:49",
    title: "Cause identified",
    detail: "Your hosting company confirmed a fault on their end.",
    tone: "done",
  },
  {
    time: "20:01",
    title: "Resolved",
    detail: "Online ordering loads in under 2 seconds again.",
    tone: "resolved",
  },
] as const;

export function IncidentCard() {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-mist/65 tabular-nums">Incident #241</p>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-xs font-medium text-emerald-200">
          <span
            className="size-1.5 rounded-full bg-emerald-300"
            aria-hidden="true"
          />
          Resolved in 19 minutes
        </span>
      </div>

      <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-mist sm:text-3xl">
        Online ordering stopped loading
      </h3>

      <ol className="mt-7 flex flex-col">
        {steps.map((step, index) => (
          <li
            key={step.time}
            className="grid grid-cols-[3.25rem_1rem_minmax(0,1fr)] gap-x-3"
          >
            <span className="pt-0.5 text-sm text-mist/60 tabular-nums">
              {step.time}
            </span>
            <span className="relative flex justify-center">
              <span
                className={cn(
                  "relative z-10 mt-1.5 size-2 rounded-full",
                  step.tone === "alert" && "bg-clementine",
                  step.tone === "resolved" && "bg-emerald-300",
                  step.tone === "done" && "bg-mist/40",
                )}
                aria-hidden="true"
              />
              {index < steps.length - 1 && (
                <span
                  className="absolute top-4 bottom-[-1.5rem] w-px bg-white/12"
                  aria-hidden="true"
                />
              )}
            </span>
            <div className="pb-6">
              <p className="text-sm font-medium text-mist">{step.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-mist/65">
                {step.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-white/10 pt-5 text-xs text-mist/60">
        <span>All-clear sent at 20:01</span>
        <span>Timeline kept for 12 months</span>
      </div>
    </article>
  );
}

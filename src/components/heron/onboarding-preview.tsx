import { Check, Globe } from "lucide-react";

const regions = ["Ashburn", "Frankfurt", "Singapore", "São Paulo"];

export function OnboardingPreview() {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="text-sm font-medium text-ink">New monitor</p>
        <p className="text-xs text-muted-foreground">Step 1 of 3</p>
      </div>

      <div
        role="img"
        aria-label="Preview of the new monitor form: a URL field with https://brightleaf.co/menu, four check regions with green ticks, alerts sent by email and text message, and an Add monitor button."
        className="mt-5 flex flex-col gap-4"
      >
        <div>
          <p className="text-xs font-medium text-muted-foreground">URL</p>
          <div className="mt-1.5 flex items-center gap-2.5 rounded-lg border border-ink/10 bg-mist/60 px-3 py-2.5">
            <Globe
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <span className="truncate font-mono text-xs text-ink sm:text-[13px]">
              https://brightleaf.co/menu
            </span>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-muted-foreground">
            Check from
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            {regions.map((region) => (
              <span
                key={region}
                className="inline-flex items-center gap-1.5 rounded-lg bg-mist/70 px-2.5 py-1.5 text-xs font-medium text-ink"
              >
                <Check
                  className="size-3.5 shrink-0 text-pine"
                  aria-hidden="true"
                />
                {region}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-muted-foreground">
            Send alerts to
          </p>
          <div className="mt-1.5 flex flex-col divide-y divide-ink/8 rounded-lg border border-ink/10 bg-mist/60 text-xs">
            <span className="flex items-center justify-between gap-3 px-3 py-2.5">
              <span className="text-ink">Email</span>
              <span className="truncate font-medium text-muted-foreground">
                hello@brightleaf.co
              </span>
            </span>
            <span className="flex items-center justify-between gap-3 px-3 py-2.5">
              <span className="text-ink">Text message</span>
              <span className="truncate font-medium text-muted-foreground tabular-nums">
                +1 415 555 0132
              </span>
            </span>
          </div>
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="btn btn-primary pointer-events-none">
            Add monitor
          </span>
          <span className="text-xs text-muted-foreground">
            First check starts right away
          </span>
        </div>
      </div>
    </div>
  );
}

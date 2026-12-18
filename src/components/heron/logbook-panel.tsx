"use client";

import { useDemo } from "@/components/heron/demo-state";

const recentIncidents = [
  {
    date: "Nov 28",
    title: "Order page failed to load",
    duration: "14 min",
  },
  {
    date: "Nov 9",
    title: "Menu page showed an error",
    duration: "6 min",
  },
  {
    date: "Oct 21",
    title: "Scheduled hosting maintenance",
    duration: "Planned",
  },
];

export function LogbookPanel() {
  const { incidents } = useDemo();
  const rows = [
    ...incidents.map((incident) => ({ ...incident, isNew: true })),
    ...recentIncidents.map((incident) => ({
      ...incident,
      id: `${incident.date}-${incident.title}`,
      isNew: false,
    })),
  ];

  return (
    <div
      id="logbook"
      className="scroll-mt-8 overflow-hidden rounded-xl border border-ink/8 bg-mist/50"
    >
      <ul className="flex flex-col divide-y divide-ink/8">
        {rows.map((incident) => (
          <li
            key={incident.id}
            className={`grid grid-cols-[3.25rem_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3.5 text-sm ${
              incident.isNew ? "bg-clementine/[0.06]" : ""
            }`}
          >
            <span className="text-xs text-muted-foreground tabular-nums">
              {incident.date}
            </span>
            <span className="flex min-w-0 items-center gap-2">
              <span className="min-w-0 font-medium break-words text-ink">
                {incident.title}
              </span>
              {incident.isNew ? (
                <span className="shrink-0 rounded-full bg-clementine/12 px-1.5 py-0.5 text-xs font-semibold tracking-[0.05em] text-[#8a2c12] uppercase">
                  New
                </span>
              ) : null}
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {incident.duration}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

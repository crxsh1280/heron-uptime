"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type HeronService = {
  name: string;
  host: string;
  uptime: string;
  latency: string;
  bars: number[];
  warnAt: number;
  alertCount: number;
  downHeading: string;
  downNote: string;
};

export const heronServices: HeronService[] = [
  {
    name: "Home page",
    host: "brightleaf.co",
    uptime: "99.99%",
    latency: "0.9 s",
    bars: [
      14, 16, 15, 17, 16, 18, 17, 16, 19, 18, 17, 16, 18, 17, 16, 19, 18, 17,
      16, 18, 17, 16, 17, 18, 17, 16, 17, 18, 17, 18,
    ],
    warnAt: -1,
    alertCount: 14,
    downHeading: "Home page is down",
    downNote: "stopped loading from four regions",
  },
  {
    name: "Menu page",
    host: "brightleaf.co/menu",
    uptime: "100%",
    latency: "0.6 s",
    bars: [
      12, 13, 12, 14, 13, 12, 13, 14, 12, 13, 12, 14, 13, 12, 13, 12, 13, 14,
      12, 13, 12, 13, 14, 12, 13, 12, 13, 12, 13, 12,
    ],
    warnAt: -1,
    alertCount: 9,
    downHeading: "Menu page is down",
    downNote: "failed to load from four regions",
  },
  {
    name: "Online ordering",
    host: "order.brightleaf.co",
    uptime: "99.98%",
    latency: "1.4 s",
    bars: [
      16, 18, 17, 19, 18, 20, 19, 18, 21, 19, 18, 17, 20, 18, 19, 17, 18, 20,
      19, 18, 22, 17, 19, 18, 17, 19, 18, 17, 19, 18,
    ],
    warnAt: 20,
    alertCount: 11,
    downHeading: "Online ordering is down",
    downNote: "stopped taking orders",
  },
  {
    name: "Table booking",
    host: "book.brightleaf.co",
    uptime: "100%",
    latency: "0.7 s",
    bars: [
      10, 11, 10, 12, 11, 10, 11, 12, 10, 11, 10, 12, 11, 10, 11, 10, 11, 12,
      10, 11, 10, 11, 12, 10, 11, 10, 12, 11, 10, 11,
    ],
    warnAt: -1,
    alertCount: 6,
    downHeading: "Table booking is down",
    downNote: "stopped taking reservations",
  },
];

export type DemoIncident = {
  id: string;
  date: string;
  title: string;
  duration: string;
};

type DemoPhase = "idle" | "down";

type DemoContextValue = {
  phase: DemoPhase;
  downService: HeronService | null;
  elapsed: number;
  incidents: DemoIncident[];
  lastResolved: { name: string; duration: string } | null;
  breakIt: () => void;
  resolve: () => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

function formatDuration(seconds: number) {
  if (seconds < 60) return `${seconds} s`;
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return rest === 0 ? `${minutes} min` : `${minutes} min ${rest} s`;
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [downIndex, setDownIndex] = useState<number | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [incidents, setIncidents] = useState<DemoIncident[]>([]);
  const [lastResolved, setLastResolved] = useState<{
    name: string;
    duration: string;
  } | null>(null);
  const nextIndex = useRef(0);

  useEffect(() => {
    if (startedAt === null) return;
    const tick = () =>
      setElapsed(Math.max(0, Math.floor((Date.now() - startedAt) / 1000)));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [startedAt]);

  const breakIt = useCallback(() => {
    setDownIndex(nextIndex.current % heronServices.length);
    nextIndex.current += 1;
    setStartedAt(Date.now());
    setElapsed(0);
    setLastResolved(null);
  }, []);

  const resolve = useCallback(() => {
    if (downIndex === null || startedAt === null) return;
    const service = heronServices[downIndex];
    const seconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const duration = formatDuration(seconds);
    const incident: DemoIncident = {
      id: `demo-${Date.now()}`,
      date: formatDate(new Date()),
      title: `${service.name} went down`,
      duration,
    };
    setIncidents((list) => [incident, ...list]);
    setLastResolved({ name: service.name, duration });
    setDownIndex(null);
    setStartedAt(null);
    setElapsed(0);
  }, [downIndex, startedAt]);

  const value = useMemo<DemoContextValue>(
    () => ({
      phase: downIndex === null ? "idle" : "down",
      downService: downIndex === null ? null : heronServices[downIndex],
      elapsed,
      incidents,
      lastResolved,
      breakIt,
      resolve,
    }),
    [downIndex, elapsed, incidents, lastResolved, breakIt, resolve],
  );

  return <DemoContext value={value}>{children}</DemoContext>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error("useDemo must be used inside DemoProvider");
  }
  return context;
}

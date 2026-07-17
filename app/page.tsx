"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AppRecord } from "@/lib/types";
import { deleteApp, loadApps } from "@/lib/store";
import { Plus, Server, Cpu, Users, Trash2, ArrowUpRight } from "lucide-react";

const PHASE_LABEL: Record<number, string> = {
  0: "Not started",
  3: "Infrastructure ready",
  4: "AI operations attached",
  5: "Tenancy & billing live",
  6: "Live — global",
};

export default function Dashboard() {
  const [apps, setApps] = useState<AppRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setApps(loadApps());
    setLoaded(true);
  }, []);

  const totals = apps.reduce(
    (acc, a) => {
      acc.users += a.metrics.users;
      acc.cpu += a.metrics.cpu;
      return acc;
    },
    { users: 0, cpu: 0 }
  );

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-signal-amber/10 text-signal-amber">
            <Server size={16} />
          </div>
          <div>
            <div className="font-mono text-sm font-semibold text-ink-100">Hauzral Cloud</div>
            <div className="text-[11px] uppercase tracking-widest text-ink-500">
              Platform Engineering Console
            </div>
          </div>
        </div>
        <Link href="/new" className="btn-primary">
          <Plus size={16} /> New application
        </Link>
      </header>

      <section className="mt-10 rounded-xl border border-base-600 bg-base-900/60 p-6">
        <div className="grid gap-6 sm:grid-cols-3">
          <Stat icon={<Server size={16} />} label="Applications" value={apps.length.toString()} />
          <Stat
            icon={<Cpu size={16} />}
            label="Avg cluster CPU"
            value={apps.length ? `${Math.round(totals.cpu / apps.length)}%` : "—"}
          />
          <Stat icon={<Users size={16} />} label="Active users" value={totals.users.toLocaleString()} />
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-mono text-sm uppercase tracking-widest text-ink-500">Applications</h2>
        </div>

        {loaded && apps.length === 0 && (
          <div className="rounded-xl border border-dashed border-base-600 px-6 py-16 text-center">
            <p className="text-ink-100">No applications yet.</p>
            <p className="mt-1 text-sm text-ink-500">
              Every app you create runs through Phase 3 → 6: infrastructure, AI operations, tenancy, and
              global scale.
            </p>
            <Link href="/new" className="btn-primary mt-6 justify-center">
              <Plus size={16} /> Create your first application
            </Link>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <div
              key={app.id}
              className="group relative rounded-xl border border-base-600 bg-base-900 p-5 transition hover:border-ink-500"
            >
              <button
                onClick={() => setApps(deleteApp(app.id))}
                aria-label={`Delete ${app.name}`}
                className="absolute right-4 top-4 text-ink-700 opacity-0 transition hover:text-signal-rose group-hover:opacity-100"
              >
                <Trash2 size={14} />
              </button>

              <div className="text-[11px] uppercase tracking-widest text-ink-500">{app.template}</div>
              <div className="mt-1 font-mono text-base font-semibold text-ink-100">{app.name}</div>

              <div className="mt-3 flex items-center gap-2">
                <StatusDot status={app.status} />
                <span className="text-xs text-ink-500">{PHASE_LABEL[app.completedPhases] ?? "In progress"}</span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <MiniMetric label="CPU" value={`${app.metrics.cpu}%`} />
                <MiniMetric label="Mem" value={`${app.metrics.memory}%`} />
                <MiniMetric label="Users" value={app.metrics.users.toLocaleString()} />
              </div>

              <Link
                href={app.status === "live" ? `/apps/${app.id}` : "/new"}
                className="mt-5 flex items-center justify-between rounded-md border border-base-600 px-3 py-2 text-sm text-ink-300 hover:border-signal-amber hover:text-signal-amber"
              >
                {app.status === "live" ? "Open infrastructure" : "Resume pipeline"}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-base-800 text-ink-500">
        {icon}
      </div>
      <div>
        <div className="font-mono text-lg font-semibold text-ink-100">{value}</div>
        <div className="text-[11px] uppercase tracking-widest text-ink-500">{label}</div>
      </div>
    </div>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-base-800 py-2">
      <div className="font-mono text-xs text-ink-100">{value}</div>
      <div className="text-[9px] uppercase tracking-widest text-ink-700">{label}</div>
    </div>
  );
}

function StatusDot({ status }: { status: AppRecord["status"] }) {
  const map = {
    live: { c: "bg-signal-green", t: "Live" },
    building: { c: "bg-signal-amber", t: "Building" },
    draft: { c: "bg-ink-700", t: "Draft" },
  } as const;
  const s = map[status];
  return (
    <span className="flex items-center gap-1.5 text-xs">
      <span className={`h-1.5 w-1.5 rounded-full ${s.c}`} />
      {s.t}
    </span>
  );
}

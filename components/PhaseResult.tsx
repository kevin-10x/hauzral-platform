"use client";

import { AppRecord } from "@/lib/types";
import { Cpu, Database, HardDrive, Users, Bot, Globe2, ShieldCheck, Receipt } from "lucide-react";

export function Phase3Result({ app }: { app: AppRecord }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-lg border border-base-600 bg-base-900 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest text-ink-500">Production cluster</span>
          <span className="flex items-center gap-1.5 text-xs text-signal-green">
            <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-signal-green" />
            Healthy
          </span>
        </div>
        <div className="mt-3 text-sm text-ink-100">✓ {app.name}</div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          <Metric icon={<Cpu size={14} />} label="CPU" value={`${app.metrics.cpu}%`} />
          <Metric icon={<Database size={14} />} label="Memory" value={`${app.metrics.memory}%`} />
          <Metric icon={<HardDrive size={14} />} label="Storage" value={`${app.metrics.storageGb}GB`} />
        </div>
      </div>
      <div className="rounded-lg border border-base-600 bg-base-900 p-4">
        <div className="text-xs uppercase tracking-widest text-ink-500">Backups & security</div>
        <ul className="mt-3 space-y-2 text-sm text-ink-300">
          <li className="flex items-center gap-2"><ShieldCheck size={14} className="text-signal-amber" /> Daily encrypted backup, 02:00</li>
          <li className="flex items-center gap-2"><ShieldCheck size={14} className="text-signal-amber" /> TLS certificate issued</li>
          <li className="flex items-center gap-2"><ShieldCheck size={14} className="text-signal-amber" /> Firewall + private network active</li>
        </ul>
      </div>
    </div>
  );
}

export function Phase4Result({ app }: { app: AppRecord }) {
  return (
    <div className="rounded-lg border border-base-600 bg-base-900 p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-ink-500">
        <Bot size={14} className="text-signal-teal" /> AI operations agent
      </div>
      <div className="mt-3 rounded-md bg-base-800 p-3 text-sm text-ink-300">
        <p className="text-ink-100">
          Baseline established for <span className="text-signal-teal">{app.name}</span>. No failures
          predicted in the next 48 hours.
        </p>
        <p className="mt-2">Recommendation:</p>
        <ol className="ml-4 list-decimal space-y-1">
          <li>Enable response caching on read-heavy endpoints</li>
          <li>Keep autoscaling ceiling at 10 containers for launch week</li>
          <li>Review dependency versions monthly</li>
        </ol>
      </div>
    </div>
  );
}

export function Phase5Result({ app }: { app: AppRecord }) {
  return (
    <div className="rounded-lg border border-base-600 bg-base-900 p-4">
      <div className="text-xs uppercase tracking-widest text-ink-500">Customer portal preview</div>
      <div className="mt-3 flex items-center justify-between">
        <div>
          <div className="text-sm text-ink-100">Welcome: {app.name}</div>
          <div className="text-xs text-ink-500">Plan: {app.plan}</div>
        </div>
        <span className="rounded-full border border-signal-violet/40 bg-signal-violet/10 px-2.5 py-1 text-xs text-signal-violet">
          Active
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <Metric icon={<Users size={14} />} label="Users" value={app.metrics.users.toLocaleString()} />
        <Metric icon={<HardDrive size={14} />} label="Storage" value={`${app.metrics.storageGb}GB`} />
        <Metric icon={<Receipt size={14} />} label="Billing" value="M-Pesa" />
      </div>
    </div>
  );
}

export function Phase6Result({ app }: { app: AppRecord }) {
  return (
    <div className="rounded-lg border border-base-600 bg-base-900 p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-ink-500">
        <Globe2 size={14} className="text-signal-rose" /> Global rollout
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {app.regions.map((r) => (
          <div key={r} className="rounded-md border border-base-600 bg-base-800 px-3 py-2 text-sm text-ink-300">
            <div className="flex items-center gap-1.5 text-signal-green">
              <span className="h-1.5 w-1.5 rounded-full bg-signal-green" /> {r}
            </div>
            <div className="mt-1 text-xs text-ink-500">Uptime {app.metrics.uptime}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-xs text-ink-500">
        API endpoint · <span className="text-ink-300">{app.url}/api/v2</span>
      </div>
    </div>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center justify-center gap-1 text-ink-500">{icon}</div>
      <div className="mt-1 text-sm font-semibold text-ink-100">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-ink-500">{label}</div>
    </div>
  );
}

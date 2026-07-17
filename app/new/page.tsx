"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Rocket } from "lucide-react";
import { buildPhases, TEMPLATES } from "@/lib/stages";
import { AppRecord, Plan, Region, Template } from "@/lib/types";
import { newId, upsertApp } from "@/lib/store";
import PhaseRail from "@/components/PhaseRail";
import Terminal from "@/components/Terminal";
import { Phase3Result, Phase4Result, Phase5Result, Phase6Result } from "@/components/PhaseResult";
import { colorMap, PhaseColor } from "@/lib/colors";

const ALL_REGIONS: Region[] = ["Africa (Nairobi)", "Europe (Frankfurt)", "North America (Ohio)"];
const PLANS: Plan[] = ["Starter", "Business", "Enterprise"];

export default function NewApplication() {
  const router = useRouter();
  const [defined, setDefined] = useState(false);

  const [name, setName] = useState("");
  const [template, setTemplate] = useState<Template>(TEMPLATES[0]);
  const [description, setDescription] = useState("");
  const [plan, setPlan] = useState<Plan>("Business");
  const [regions, setRegions] = useState<Region[]>(["Africa (Nairobi)"]);

  const [app, setApp] = useState<AppRecord | null>(null);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [phaseFinished, setPhaseFinished] = useState(false);

  const phases = useMemo(() => buildPhases(name || "your app", template), [name, template]);
  const currentPhase = phases[phaseIndex];
  const isLastPhase = phaseIndex === phases.length - 1;

  function toggleRegion(r: Region) {
    setRegions((prev) => (prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]));
  }

  function startPipeline(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const record: AppRecord = {
      id: newId(),
      name: name.trim(),
      template,
      description: description.trim(),
      plan,
      regions: regions.length ? regions : ["Africa (Nairobi)"],
      createdAt: new Date().toISOString(),
      status: "building",
      completedPhases: 0,
      url: `https://${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}.hauzral.cloud`,
      metrics: {
        cpu: 30 + Math.round(Math.random() * 30),
        memory: 40 + Math.round(Math.random() * 30),
        storageGb: 5 + Math.round(Math.random() * 40),
        users: 50 + Math.round(Math.random() * 2000),
        uptime: "99.9%",
      },
    };
    upsertApp(record);
    setApp(record);
    setDefined(true);
  }

  function onStepDone() {
    if (stepIndex < currentPhase.steps.length - 1) {
      setTimeout(() => setStepIndex((i) => i + 1), 250);
    } else {
      setPhaseFinished(true);
      if (app) {
        const updated = { ...app, completedPhases: currentPhase.number };
        upsertApp(updated);
        setApp(updated);
      }
    }
  }

  function continueToNext() {
    if (isLastPhase) {
      if (app) {
        const finished: AppRecord = { ...app, status: "live", completedPhases: 6 };
        upsertApp(finished);
        router.push(`/apps/${finished.id}`);
      }
      return;
    }
    setPhaseIndex((i) => i + 1);
    setStepIndex(0);
    setPhaseFinished(false);
  }

  if (!defined) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-14">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-100">
          <ArrowLeft size={14} /> Console
        </Link>
        <h1 className="mt-6 font-mono text-2xl font-semibold text-ink-100">New application</h1>
        <p className="mt-2 text-sm text-ink-500">
          Define the app once. The pipeline runs it through Phases 3–6: infrastructure, AI operations,
          tenancy, and global scale.
        </p>

        <form onSubmit={startPipeline} className="mt-8 space-y-6">
          <Field label="Application name">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Eldoret Academy Portal"
              required
              className="input"
            />
          </Field>

          <Field label="Template">
            <select value={template} onChange={(e) => setTemplate(e.target.value as Template)} className="input">
              {TEMPLATES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Description (optional)">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="What does this application do?"
              className="input resize-none"
            />
          </Field>

          <Field label="Subscription plan">
            <div className="flex gap-2">
              {PLANS.map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setPlan(p)}
                  className={`flex-1 rounded-md border px-3 py-2 text-sm transition ${
                    plan === p
                      ? "border-signal-amber bg-signal-amber/10 text-signal-amber"
                      : "border-base-600 text-ink-500 hover:text-ink-100"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Deployment regions">
            <div className="flex flex-wrap gap-2">
              {ALL_REGIONS.map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => toggleRegion(r)}
                  className={`rounded-md border px-3 py-2 text-sm transition ${
                    regions.includes(r)
                      ? "border-signal-rose bg-signal-rose/10 text-signal-rose"
                      : "border-base-600 text-ink-500 hover:text-ink-100"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </Field>

          <button type="submit" className="btn-primary w-full justify-center">
            <Rocket size={16} /> Start pipeline
          </button>
        </form>
      </main>
    );
  }

  const c = colorMap[currentPhase.color as PhaseColor];

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-ink-500">
            Building · {app?.name}
          </div>
          <h1 className="font-mono text-xl font-semibold text-ink-100">{currentPhase.name}</h1>
        </div>
        <Link href="/" className="text-sm text-ink-500 hover:text-ink-100">
          Save & exit
        </Link>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[260px_1fr]">
        <PhaseRail phases={phases} phaseIndex={phaseIndex} stepIndex={stepIndex} />

        <div className="space-y-5">
          <div className={`rounded-lg border ${c.border} ${c.bg} px-4 py-3 text-sm text-ink-300`}>
            {currentPhase.tagline}
          </div>

          {!phaseFinished ? (
            <>
              <div className="text-sm text-ink-100">{currentPhase.steps[stepIndex].label}</div>
              <Terminal
                key={`${currentPhase.id}-${stepIndex}`}
                lines={currentPhase.steps[stepIndex].logs}
                active={true}
                onDone={onStepDone}
              />
            </>
          ) : (
            <div className="animate-rise space-y-5">
              {currentPhase.number === 3 && app && <Phase3Result app={app} />}
              {currentPhase.number === 4 && app && <Phase4Result app={app} />}
              {currentPhase.number === 5 && app && <Phase5Result app={app} />}
              {currentPhase.number === 6 && app && <Phase6Result app={app} />}

              <button onClick={continueToNext} className="btn-primary">
                {isLastPhase ? (
                  <>
                    <Rocket size={16} /> Finish & go live
                  </>
                ) : (
                  <>
                    Continue to Phase {phases[phaseIndex + 1].number} <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-widest text-ink-500">{label}</span>
      {children}
    </label>
  );
}

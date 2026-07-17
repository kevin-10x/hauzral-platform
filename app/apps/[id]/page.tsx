"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppRecord } from "@/lib/types";
import { getApp } from "@/lib/store";
import { Phase3Result, Phase4Result, Phase5Result, Phase6Result } from "@/components/PhaseResult";
import { ArrowLeft, ExternalLink, Github, Terminal as TerminalIcon } from "lucide-react";

export default function AppDetail() {
  const { id } = useParams<{ id: string }>();
  const [app, setApp] = useState<AppRecord | null | undefined>(undefined);

  useEffect(() => {
    setApp(getApp(id));
  }, [id]);

  if (app === undefined) return null;

  if (app === null || !app) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-16 text-center">
        <p className="text-ink-100">Application not found.</p>
        <Link href="/" className="btn-primary mt-6 justify-center">
          <ArrowLeft size={16} /> Back to console
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-100">
        <ArrowLeft size={14} /> Console
      </Link>

      <div className="mt-6 flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-widest text-ink-500">{app.template}</div>
          <h1 className="font-mono text-2xl font-semibold text-ink-100">{app.name}</h1>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-signal-green/40 bg-signal-green/10 px-3 py-1 text-xs text-signal-green">
          <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-signal-green" /> Live
        </span>
      </div>

      {app.description && <p className="mt-2 text-sm text-ink-500">{app.description}</p>}

      <div className="mt-8 space-y-8">
        <PhaseBlock number={3} title="Cloud Infrastructure & Operations">
          <Phase3Result app={app} />
        </PhaseBlock>
        <PhaseBlock number={4} title="AI Operations & Intelligent Automation">
          <Phase4Result app={app} />
        </PhaseBlock>
        <PhaseBlock number={5} title="Multi-Tenant SaaS Platform">
          <Phase5Result app={app} />
        </PhaseBlock>
        <PhaseBlock number={6} title="Enterprise Architecture & Global Scale">
          <Phase6Result app={app} />
        </PhaseBlock>
      </div>

      <div className="mt-10 rounded-xl border border-base-600 bg-base-900 p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink-100">
          <TerminalIcon size={16} className="text-signal-amber" /> Deploy this console to Vercel
        </div>
        <p className="mt-2 text-sm text-ink-500">
          {app.name}&rsquo;s pipeline result above is simulated inside this console. To test the console
          itself on the web, push the project code to GitHub and import it in Vercel — no configuration
          needed, it&rsquo;s a standard Next.js app.
        </p>
        <ol className="mt-4 space-y-2 text-sm text-ink-300">
          <li>1. Download the project files and push them to a new GitHub repository.</li>
          <li>
            2. Go to{" "}
            <a
              href="https://vercel.com/new"
              target="_blank"
              rel="noreferrer"
              className="text-signal-amber underline underline-offset-2"
            >
              vercel.com/new
            </a>{" "}
            and import that repository.
          </li>
          <li>3. Keep the default settings (framework: Next.js) and click Deploy.</li>
        </ol>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="https://vercel.com/new"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <ExternalLink size={16} /> Open Vercel
          </a>
          <a
            href="https://github.com/new"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <Github size={16} /> Create a GitHub repo
          </a>
        </div>
      </div>
    </main>
  );
}

function PhaseBlock({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-3 flex items-baseline gap-2">
        <span className="font-mono text-xs text-ink-700">Phase {number}</span>
        <h2 className="text-sm font-semibold text-ink-100">{title}</h2>
      </div>
      {children}
    </section>
  );
}

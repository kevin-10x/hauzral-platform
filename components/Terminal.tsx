"use client";

import { useEffect, useRef, useState } from "react";

export default function Terminal({
  lines,
  speed = 18,
  onDone,
  active,
}: {
  lines: string[];
  speed?: number;
  onDone?: () => void;
  active: boolean;
}) {
  const [shown, setShown] = useState<string[]>([]);
  const [typing, setTyping] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    if (!active) return;
    doneRef.current = false;
    setShown([]);
    setTyping("");
    let lineIdx = 0;
    let charIdx = 0;
    let cancelled = false;

    function tick() {
      if (cancelled) return;
      if (lineIdx >= lines.length) {
        if (!doneRef.current) {
          doneRef.current = true;
          onDone?.();
        }
        return;
      }
      const line = lines[lineIdx];
      charIdx++;
      setTyping(line.slice(0, charIdx));
      if (charIdx >= line.length) {
        setShown((prev) => [...prev, line]);
        setTyping("");
        lineIdx++;
        charIdx = 0;
        setTimeout(tick, 110);
      } else {
        setTimeout(tick, speed);
      }
    }
    const t = setTimeout(tick, 120);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines, active]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [shown, typing]);

  return (
    <div className="rounded-lg border border-base-600 bg-base-950/80 font-mono text-[13px] leading-relaxed">
      <div className="flex items-center gap-1.5 border-b border-base-600 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-signal-rose/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-signal-amber/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-signal-green/70" />
        <span className="ml-2 text-[11px] uppercase tracking-widest text-ink-500">
          pipeline log
        </span>
      </div>
      <div className="h-48 overflow-y-auto px-3 py-3">
        {shown.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap text-ink-300">
            <LineColor line={l} />
          </div>
        ))}
        {typing && (
          <div className="whitespace-pre-wrap text-ink-100">
            <LineColor line={typing} />
            <span className="ml-0.5 inline-block w-1.5 animate-blink bg-signal-amber align-middle">
              &nbsp;
            </span>
          </div>
        )}
        {!typing && shown.length === lines.length && lines.length > 0 && (
          <div className="text-signal-green">✓ stage complete</div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

function LineColor({ line }: { line: string }) {
  if (line.startsWith("✓")) return <span className="text-signal-green">{line}</span>;
  if (line.startsWith("$")) return <span className="text-signal-amber">{line}</span>;
  return <>{line}</>;
}

"use client";

import { PhaseDef } from "@/lib/types";
import { colorMap, PhaseColor } from "@/lib/colors";
import { Check } from "lucide-react";

export default function PhaseRail({
  phases,
  phaseIndex,
  stepIndex,
}: {
  phases: PhaseDef[];
  phaseIndex: number;
  stepIndex: number;
}) {
  return (
    <div className="sticky top-6 space-y-1">
      {phases.map((phase, pIdx) => {
        const c = colorMap[phase.color as PhaseColor];
        const isPast = pIdx < phaseIndex;
        const isCurrent = pIdx === phaseIndex;
        return (
          <div key={phase.id} className="relative pb-2 pl-6">
            {pIdx !== phases.length - 1 && (
              <div className="absolute left-[9px] top-6 h-full w-px bg-base-600" />
            )}
            <div
              className={`absolute left-0 top-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border ${
                isPast
                  ? "border-signal-green bg-signal-green/20"
                  : isCurrent
                  ? `${c.border} ${c.bg}`
                  : "border-base-600 bg-base-800"
              }`}
            >
              {isPast ? (
                <Check size={11} className="text-signal-green" />
              ) : (
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isCurrent ? c.dot : "bg-ink-700"
                  }`}
                />
              )}
            </div>
            <div className={isCurrent ? "opacity-100" : isPast ? "opacity-60" : "opacity-40"}>
              <div className="text-[10px] uppercase tracking-widest text-ink-500">
                Phase {phase.number}
              </div>
              <div className={`text-sm font-semibold ${isCurrent ? c.text : "text-ink-100"}`}>
                {phase.name}
              </div>
              {isCurrent && (
                <ul className="mt-2 space-y-1 border-l border-base-600 pl-3">
                  {phase.steps.map((s, sIdx) => (
                    <li
                      key={s.id}
                      className={`text-xs ${
                        sIdx < stepIndex
                          ? "text-signal-green"
                          : sIdx === stepIndex
                          ? "text-ink-100"
                          : "text-ink-700"
                      }`}
                    >
                      {sIdx < stepIndex ? "✓ " : sIdx === stepIndex ? "→ " : "· "}
                      {s.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

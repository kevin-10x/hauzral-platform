export type PhaseColor = "amber" | "teal" | "violet" | "rose";

export const colorMap: Record<
  PhaseColor,
  { text: string; bg: string; border: string; dot: string; ring: string }
> = {
  amber: {
    text: "text-signal-amber",
    bg: "bg-signal-amber/10",
    border: "border-signal-amber/40",
    dot: "bg-signal-amber",
    ring: "ring-signal-amber/30",
  },
  teal: {
    text: "text-signal-teal",
    bg: "bg-signal-teal/10",
    border: "border-signal-teal/40",
    dot: "bg-signal-teal",
    ring: "ring-signal-teal/30",
  },
  violet: {
    text: "text-signal-violet",
    bg: "bg-signal-violet/10",
    border: "border-signal-violet/40",
    dot: "bg-signal-violet",
    ring: "ring-signal-violet/30",
  },
  rose: {
    text: "text-signal-rose",
    bg: "bg-signal-rose/10",
    border: "border-signal-rose/40",
    dot: "bg-signal-rose",
    ring: "ring-signal-rose/30",
  },
};

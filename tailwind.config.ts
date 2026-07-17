import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#0B0F14",
          900: "#0F1419",
          800: "#161D26",
          700: "#1E2732",
          600: "#253140",
          500: "#3A4A5C",
        },
        ink: {
          100: "#EDF1F4",
          300: "#C4CDD6",
          500: "#7C8B9A",
          700: "#4E5B69",
        },
        signal: {
          amber: "#F0A857",
          amberDim: "#8A5F2E",
          teal: "#4FC3B0",
          green: "#5FD9A4",
          rose: "#E8607A",
          violet: "#8B85E8",
        },
      },
      fontFamily: {
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
        sans: ["IBM Plex Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        grid: "linear-gradient(to right, #1E2732 1px, transparent 1px), linear-gradient(to bottom, #1E2732 1px, transparent 1px)",
      },
      keyframes: {
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
        rise: { "0%": { opacity: "0", transform: "translateY(6px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        pulseDot: { "0%,100%": { boxShadow: "0 0 0 0 rgba(95,217,164,0.5)" }, "50%": { boxShadow: "0 0 0 6px rgba(95,217,164,0)" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        rise: "rise 0.35s ease-out both",
        pulseDot: "pulseDot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;

import { useRouterState } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useExperience, type Lens as LensName } from "@/hooks/useExperience";
import { cn } from "@/lib/utils";

/** One idea in two wordings. Words re-form when the visitor switches. */
export function Lens({ simple, technical }: { simple: string; technical: string }) {
  const { lens } = useExperience();
  const text = lens === "simple" ? simple : technical;
  return (
    <span key={lens} className="lens">
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i ? " " : null}
          <span style={{ "--i": Math.min(i, 30) } as CSSProperties}>{word}</span>
        </span>
      ))}
    </span>
  );
}

const options: { value: LensName; label: string }[] = [
  { value: "simple", label: "Simple" },
  { value: "technical", label: "Technical" },
];

/** Always within reach, so nobody gets stuck on a word they don't know. */
export function LensSwitch() {
  const { lens, setLens, play } = useExperience();
  const reduce = useReducedMotion();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname.startsWith("/contact")) return null;

  return (
    <div
      role="group"
      aria-label="How the site explains things"
      className="glass-strong fixed left-3 z-[70] flex items-center gap-1 rounded-full p-1 shadow-lift sm:left-1/2 sm:-translate-x-1/2"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <span className="hidden pl-4 pr-2 text-sm text-muted-foreground sm:block">Explain it</span>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={lens === o.value}
          onClick={() => {
            setLens(o.value);
            play("click");
          }}
          className={cn(
            "relative isolate min-h-11 rounded-full px-4 text-sm font-medium transition-colors duration-300",
            lens === o.value ? "text-background" : "text-foreground",
          )}
        >
          {lens === o.value ? (
            <motion.span
              layoutId="lens"
              className="absolute inset-0 -z-10 rounded-full bg-foreground"
              transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          ) : null}
          {o.label}
        </button>
      ))}
    </div>
  );
}

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRouterState } from "@tanstack/react-router";
import { StarChart } from "@/components/media/StarChart";
import { useExperience } from "@/hooks/useExperience";
import { sceneFromPath } from "@/config/media";

const TAU = Math.PI * 2;

function paintStars(canvas: HTMLCanvasElement, count: number) {
  const g = canvas.getContext("2d");
  if (!g) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  for (let i = 0; i < count; i++) {
    const size = Math.random() ** 6 * 1.7 + 0.35;
    g.globalAlpha = 0.25 + Math.random() * 0.7;
    g.fillStyle = ["#fff", "#cfe0ff", "#ffe7c4"][i % 3]!;
    g.beginPath();
    g.arc(Math.random() * canvas.width, Math.random() * canvas.height, size, 0, TAU);
    g.fill();
  }
}

/** A two-armed spiral, painted once and then only rotated by CSS. */
function paintGalaxy(canvas: HTMLCanvasElement) {
  const g = canvas.getContext("2d");
  if (!g) return;
  const R = 700;
  canvas.width = canvas.height = R * 2;
  g.translate(R, R);
  g.globalCompositeOperation = "lighter";
  const jitter = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  const arm = (i: number, spread: number) => {
    const t = Math.random() ** 0.75;
    const r = 40 + t * 620;
    const a = (i % 2) * Math.PI + Math.log(r / 40) * 2.1 + jitter() * spread;
    return [Math.cos(a) * r, Math.sin(a) * r, t] as const;
  };
  const glow = (x: number, y: number, r: number, color: string, alpha: number) => {
    const fill = g.createRadialGradient(x, y, 0, x, y, r);
    fill.addColorStop(0, color);
    fill.addColorStop(1, "transparent");
    g.globalAlpha = alpha;
    g.fillStyle = fill;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  for (let i = 0; i < 420; i++) {
    const [x, y, t] = arm(i, 0.45);
    glow(x, y, 40 + Math.random() * 70, t < 0.35 ? "#b48cff" : i % 5 ? "#3f6dff" : "#ff5fa8", 0.05);
  }
  for (let i = 0; i < 15000; i++) {
    const [x, y, t] = arm(i, 0.34 + Math.random() * 0.5);
    g.globalAlpha = (0.2 + Math.random() * 0.6) * (1 - t * 0.55);
    g.fillStyle = i % 23 === 0 ? "#ff9ccb" : t < 0.25 ? "#ffe3bd" : "#bcd2ff";
    const s = Math.random() ** 5 * 2.2 + 0.7;
    g.fillRect(x, y, s, s);
  }
  glow(0, 0, 230, "#ffcf9a", 0.55);
  glow(0, 0, 90, "#fff6e6", 0.95);
}

/**
 * One sky, two centuries. Dark is a turning galaxy; light is the same disc as an engraved
 * star chart. Each page looks at it from somewhere else, so navigating moves the camera.
 */
export function CinematicBackground() {
  const { colorTheme } = useExperience();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { scrollY } = useScroll();
  // Step back once the visitor starts reading.
  const opacity = useTransform(scrollY, [0, 700], [1, 0.4]);
  const galaxy = useRef<HTMLCanvasElement>(null);
  const stars = useRef<HTMLCanvasElement>(null);
  const twinkle = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (colorTheme !== "dark") return;
    const sky = () => {
      if (stars.current) paintStars(stars.current, 420);
      if (twinkle.current) paintStars(twinkle.current, 70);
    };
    if (galaxy.current && galaxy.current.width !== 1400) paintGalaxy(galaxy.current);
    sky();
    window.addEventListener("resize", sky);
    return () => window.removeEventListener("resize", sky);
  }, [colorTheme]);

  return (
    <div
      aria-hidden
      data-scene={sceneFromPath(pathname)}
      className="sky pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div className="hidden dark:block">
        <canvas ref={stars} className="absolute inset-0 size-full" />
        <canvas ref={twinkle} className="sky-twinkle absolute inset-0 size-full" />
        <span className="sky-meteor" />
      </div>
      <motion.div style={{ opacity }} className="sky-view absolute inset-0">
        <div className="sky-disc">
          <canvas ref={galaxy} className="sky-turn hidden size-full dark:block" />
          <StarChart className="size-full dark:hidden" />
        </div>
      </motion.div>
      <div className="paper absolute inset-0 dark:hidden" />
    </div>
  );
}

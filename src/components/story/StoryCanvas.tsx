import { useEffect, useRef, type RefObject } from "react";
import { useExperience } from "@/hooks/useExperience";

type Point = [x: number, y: number, z: number];
const COUNT = 1900;
const frac = (n: number) => n - Math.floor(n);
const noise = (n: number) => frac(Math.sin(n * 12.9898) * 43758.5453);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

const layers = [4, 6, 6, 3];
const nodes = layers.map((n, l) =>
  Array.from({ length: n }, (_, k): Point => [-0.95 + l * 0.633, (k - (n - 1) / 2) * 0.3, 0]),
);
const edges = nodes
  .slice(0, -1)
  .flatMap((layer, l) => layer.flatMap((a) => nodes[l + 1]!.map((b) => [a, b] as const)));
const allNodes = nodes.flat();

// Pieces of a browser window: [x, y, width, height, share of points].
const panes = [
  [-1, -0.7, 2, 0, 90],
  [-1, 0.7, 2, 0, 90],
  [-1, -0.7, 0, 1.4, 60],
  [1, -0.7, 0, 1.4, 60],
  [-1, -0.48, 2, 0, 80],
  [-0.92, -0.62, 0.22, 0.06, 40],
  [-0.84, -0.32, 0.72, 0.86, 330],
  [0.06, -0.3, 0.76, 0.05, 70],
  [0.06, -0.14, 0.76, 0.03, 45],
  [0.06, -0.02, 0.6, 0.03, 40],
  [0.06, 0.1, 0.7, 0.03, 45],
  [0.06, 0.34, 0.42, 0.18, 150],
] as const;
const paneOf = panes.flatMap((p) => Array.from({ length: p[4] }, () => p));

/** One function per chapter: where particle i belongs in that shape. */
const shapes: ((i: number) => Point)[] = [
  // Scattered.
  (i) => [frac(i * 0.618034) * 3.2 - 1.6, frac(i * 0.754878) * 2.4 - 1.2, frac(i * 0.5698) - 0.5],
  // A browser window.
  (i) => {
    const [x, y, w, h] = paneOf[i % paneOf.length]!;
    return [x + noise(i) * w, y + noise(i + 0.5) * h, 0];
  },
  // A neural network: a third of the points are nodes, the rest run along the links.
  (i) => {
    if (i % 3 === 0) {
      const [x, y] = allNodes[(i / 3) % allNodes.length]!;
      const r = 0.06 * Math.sqrt(noise(i));
      return [x + r * Math.cos(i), y + r * Math.sin(i), 0];
    }
    const [a, b] = edges[i % edges.length]!;
    const t = frac(i * 0.618034);
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), 0];
  },
  // A globe.
  (i) => {
    const y = 1 - (2 * (i + 0.5)) / COUNT;
    const r = Math.sqrt(1 - y * y);
    return [r * Math.cos(i * 2.399963) * 0.9, y * 0.9, r * Math.sin(i * 2.399963) * 0.9];
  },
  // A crowd.
  (i) => {
    const col = i % 6;
    const row = Math.floor(i / 6) % 3;
    const x = -0.98 + col * 0.36 + (row % 2) * 0.16;
    const y = -0.55 + row * 0.56;
    const a = noise(i);
    const b = noise(i + 0.5);
    if (i % 5 < 2) {
      const r = 0.078 * Math.sqrt(b);
      return [x + r * Math.cos(a * 6.283), y - 0.1 + r * Math.sin(a * 6.283), 0];
    }
    const r = Math.sqrt(b);
    return [x + 0.145 * r * Math.cos(a * Math.PI), y + 0.2 - 0.2 * r * Math.sin(a * Math.PI), 0];
  },
];
const targets = shapes.map((shape) => Array.from({ length: COUNT }, (_, i) => shape(i)));

/** A field of particles that takes the shape of whichever chapter is on screen. */
export function StoryCanvas({ section }: { section: RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { colorTheme } = useExperience();

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g || !section.current) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dark = colorTheme === "dark";
    const main = dark ? "oklch(0.86 0.09 235)" : "oklch(0.36 0.1 250)";
    const warm = dark ? "oklch(0.83 0.13 70)" : "oklch(0.55 0.15 45)";
    const pos = new Float32Array(COUNT * 2);
    const pointer = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let frame = 0;
    let first = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      first = true;
      if (still) draw(0);
    };

    const draw = (time: number) => {
      const top = section.current?.getBoundingClientRect().top ?? 0;
      const p = Math.min(Math.max(-top / window.innerHeight, 0), targets.length - 1);
      const from = Math.min(Math.floor(p), targets.length - 2);
      const raw = Math.min(Math.max((p - from - 0.2) / 0.6, 0), 1);
      const wide = w >= 1024;
      const cx = wide ? w * 0.72 : w * 0.5;
      const cy = wide ? h * 0.5 : h * 0.34;
      const size = wide ? Math.min(w * 0.23, h * 0.38) : Math.min(w * 0.42, h * 0.24);
      const spin = still ? 0.4 : time * 0.00025;
      const cos = Math.cos(spin);
      const sin = Math.sin(spin);
      const globe = (n: number) => (n === 3 ? 1 : 0);
      g.clearRect(0, 0, w, h);

      for (let i = 0; i < COUNT; i++) {
        const a = targets[from]![i]!;
        const b = targets[from + 1]![i]!;
        // Each particle leaves at its own moment, so shapes dissolve instead of sliding.
        const t = still
          ? Math.round(raw)
          : smooth(Math.min(Math.max(raw * 1.6 - frac(i * 0.381966) * 0.6, 0), 1));
        const turn = lerp(globe(from), globe(from + 1), t);
        const x0 = lerp(a[0], b[0], t);
        const z0 = lerp(a[2], b[2], t);
        const x = lerp(x0, x0 * cos - z0 * sin, turn);
        const z = lerp(z0, x0 * sin + z0 * cos, turn);
        const drift = still ? 0 : (1 - turn) * (from === 0 ? lerp(14, 1.5, t) : 1.5);
        const burst = Math.sin(t * Math.PI) * 60 * (frac(i * 0.7071) - 0.5);
        let tx = cx + x * size + Math.sin(time * 0.0006 + i) * drift + burst;
        let ty =
          cy + lerp(a[1], b[1], t) * size + Math.cos(time * 0.0005 + i * 1.7) * drift - burst;
        const dx = tx - pointer.x;
        const dy = ty - pointer.y;
        const d = Math.hypot(dx, dy);
        if (!still && d < 110 && d > 0) {
          const push = (1 - d / 110) * 46;
          tx += (dx / d) * push;
          ty += (dy / d) * push;
        }
        const ease = still || first ? 1 : 0.14;
        const px = (pos[i * 2] = lerp(pos[i * 2]!, tx, ease));
        const py = (pos[i * 2 + 1] = lerp(pos[i * 2 + 1]!, ty, ease));
        g.globalAlpha = lerp(0.85, 0.3 + (z + 0.9) * 0.38, turn);
        g.fillStyle = i % 7 === 0 ? warm : main;
        g.beginPath();
        g.arc(px, py, wide ? 2 : 1.4, 0, 6.283);
        g.fill();
      }
      first = false;
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.pointerType === "mouse" ? e.clientX - box.left : -9999;
      pointer.y = e.clientY - box.top;
    };
    const onScroll = () => draw(0);

    // Only animate while the story is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry?.isIntersecting) frame = requestAnimationFrame(loop);
    });

    resize();
    window.addEventListener("resize", resize);
    if (still) {
      window.addEventListener("scroll", onScroll, { passive: true });
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      seen.observe(canvas);
    }
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, [colorTheme, section]);

  return <canvas ref={ref} aria-hidden className="sticky top-0 block h-svh w-full" />;
}

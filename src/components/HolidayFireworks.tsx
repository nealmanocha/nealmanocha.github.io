import { useEffect, useRef } from "react";
import { CHRISTMAS } from "@/lib/theme";

/*
  Pixel holiday fireworks over the whole screen.
  Fire them with: window.dispatchEvent(new CustomEvent("holiday-burst", { detail: { x, y } }))
  A burst pops at (x, y), then rockets launch from the bottom of the screen and
  explode into red, green, gold, white and blue sparks, some shaped like stars.
*/

const COLORS = CHRISTMAS
  ? ["#e0392f", "#22a650", "#f5c542", "#ffffff", "#5aa9ff", "#ff8ad8"]
  : ["#ffb52e", "#ff7a3d", "#ffd3a0", "#ffffff", "#7fc4ff", "#ff5a6e"];
const P = 5; // pixel size in css px

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  c: string;
  size: number;
  twinkle: boolean;
};
type Rocket = { x: number; y: number; vy: number; targetY: number; c: string; delay: number; shape: number };

export default function HolidayFireworks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const cv: HTMLCanvasElement = canvas;
    const ctx: CanvasRenderingContext2D = context;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sparks: Spark[] = [];
    const rockets: Rocket[] = [];
    let raf = 0;
    let running = false;
    let w = 0,
      h = 0,
      dpr = 1;

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
    }

    function explode(x: number, y: number, count: number, shape: number, base?: string) {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        let speed = 2.6 + Math.random() * 4.2;
        // shape 1: five-point star, shape 2: ring, else: chrysanthemum
        if (shape === 1) speed = 2.8 + 3.2 * Math.abs(Math.cos((a * 5) / 2));
        if (shape === 2) speed = 5.2;
        const c = base && Math.random() < 0.7 ? base : COLORS[Math.floor(Math.random() * COLORS.length)]!;
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          life: 1,
          decay: 0.006 + Math.random() * 0.007,
          c,
          size: Math.random() < 0.25 ? 2 : 1,
          twinkle: Math.random() < 0.4,
        });
      }
    }

    function burst(x: number, y: number) {
      if (reduce) {
        explode(x, y, 40, 2);
        start();
        return;
      }
      explode(x, y, 160, 0);
      explode(x, y, 60, 2, "#f5c542");
      const n = 9;
      for (let i = 0; i < n; i++) {
        rockets.push({
          x: w * (0.08 + Math.random() * 0.84),
          y: h + 10,
          vy: -(9 + Math.random() * 4),
          targetY: h * (0.12 + Math.random() * 0.35),
          c: COLORS[i % COLORS.length]!,
          delay: 6 + i * 9 + Math.random() * 6,
          shape: i % 3,
        });
      }
      start();
    }

    function start() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }

    function snap(v: number) {
      return Math.round(v / P) * P;
    }

    function loop() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // rockets rising with a sparkle trail
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]!;
        if (r.delay > 0) {
          r.delay--;
          continue;
        }
        r.y += r.vy;
        r.vy *= 0.985;
        ctx.fillStyle = r.c;
        ctx.fillRect(snap(r.x), snap(r.y), P, P * 2);
        if (Math.random() < 0.7)
          sparks.push({
            x: r.x + (Math.random() - 0.5) * 4,
            y: r.y + 8,
            vx: (Math.random() - 0.5) * 0.4,
            vy: 0.6,
            life: 0.6,
            decay: 0.04,
            c: "#f5c542",
            size: 1,
            twinkle: false,
          });
        if (r.y <= r.targetY || r.vy > -2) {
          explode(r.x, r.y, 110 + Math.floor(Math.random() * 40), r.shape, r.c);
          rockets.splice(i, 1);
        }
      }

      // sparks: drift, fall, fade, twinkle
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]!;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.975;
        s.vy = s.vy * 0.975 + 0.045;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        if (s.twinkle && Math.random() < 0.3) continue;
        const sz = P * s.size;
        const gx = snap(s.x),
          gy = snap(s.y);
        ctx.fillStyle = s.c;
        ctx.globalAlpha = Math.min(1, s.life * 1.4) * 0.22;
        ctx.fillRect(gx - sz, gy - sz, sz * 3, sz * 3); // soft pixel glow
        ctx.globalAlpha = Math.min(1, s.life * 1.4);
        ctx.fillRect(gx, gy, sz, sz);
      }
      ctx.globalAlpha = 1;

      if (sparks.length || rockets.length) raf = requestAnimationFrame(loop);
      else {
        running = false;
        ctx.clearRect(0, 0, w, h);
      }
    }

    const onBurst = (e: Event) => {
      const d = (e as CustomEvent<{ x: number; y: number }>).detail;
      burst(d?.x ?? w / 2, d?.y ?? h / 2);
    };

    size();
    window.addEventListener("resize", size);
    window.addEventListener("holiday-burst", onBurst);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("holiday-burst", onBurst);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}

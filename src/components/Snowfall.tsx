import { useEffect, useRef } from "react";

// Light snow drifting over the whole page, as small square "pixels".
export default function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const cv: HTMLCanvasElement = canvas;
    const ctx: CanvasRenderingContext2D = context;
    let flakes: { x: number; y: number; s: number; v: number; d: number }[] = [];
    let w = 0,
      h = 0,
      dpr = 1;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      const n = Math.round((w * h) / 22000);
      flakes = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        s: Math.random() < 0.3 ? 4 : 3,
        v: 0.3 + Math.random() * 0.6,
        d: Math.random() * 6,
      }));
    }

    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v;
        f.x += Math.sin(now / 1200 + f.d) * 0.3;
        if (f.y > h) {
          f.y = -5;
          f.x = Math.random() * w;
        }
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fillRect(Math.round(f.x), Math.round(f.y), f.s, f.s);
      }
    };
    resize();
    raf = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}

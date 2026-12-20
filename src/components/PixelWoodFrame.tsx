import { useEffect, useRef } from "react";

/*
  A pixel-art wooden picture frame drawn around its children: mitered wood
  planks with grain and knots, brass corner nails, snow on the top rail,
  holly sprigs, a red bow, and a strand of twinkling lights along the top.
*/

const CELL = 4; // css px per pixel
const BORDER = 8; // frame thickness in pixels (cells)

const WOOD = {
  outline: "#2a1407",
  dark: "#5e3518",
  base: "#86532a",
  light: "#a76c38",
  hi: "#c98a4b",
  grain: "#6b3f1e",
  knot: "#4a2810",
};
const SNOW = "#f3f6ff";
const SNOW_SHADE = "#c9d4f2";
const HOLLY = "#1f8a3f";
const HOLLY_DARK = "#145c2a";
const BERRY = "#e0392f";
const BRASS = "#f5c542";
const BRASS_DARK = "#b8860b";
const BULBS = ["#e0392f", "#22a650", "#f5c542", "#5aa9ff"];

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function PixelWoodFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current;
    const canvas = ref.current;
    if (!box || !canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const cv: HTMLCanvasElement = canvas;
    const ctx: CanvasRenderingContext2D = context;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0,
      H = 0;
    const base = document.createElement("canvas");
    const bctx = base.getContext("2d")!;
    let bulbs: { x: number; y: number; c: string; p: number }[] = [];

    const px = (c: CanvasRenderingContext2D, x: number, y: number, col: string, w = 1, h = 1) => {
      c.fillStyle = col;
      c.fillRect(x, y, w, h);
    };

    const HOLLY_SPRITE = [
      "LL........LL",
      "LVL......LVL",
      "LLVL....LVLL",
      ".LLVL..LVLL.",
      "..LLVBBVLL..",
      "...LBBBBL...",
      "....BHBB....",
      ".....BB.....",
    ];
    function holly(c: CanvasRenderingContext2D, x: number, y: number) {
      HOLLY_SPRITE.forEach((row, ry) =>
        row.split("").forEach((ch, rx) => {
          const col =
            ch === "L" ? HOLLY : ch === "V" ? HOLLY_DARK : ch === "B" ? BERRY : ch === "H" ? "#ff9a8a" : null;
          if (col) px(c, x + rx, y + ry, col);
        }),
      );
    }

    function build() {
      const r = rand(11);
      base.width = W;
      base.height = H;
      bctx.clearRect(0, 0, W, H);
      const B = BORDER;

      // which plank a cell belongs to: top/bottom run horizontally, sides vertically (mitered corners)
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const inFrame = x < B || y < B || x >= W - B || y >= H - B;
          if (!inFrame) continue;
          const dl = x,
            dr = W - 1 - x,
            dt = y,
            db = H - 1 - y;
          const m = Math.min(dl, dr, dt, db);
          const horizontal = m === dt || m === db;
          const depth = m; // 0 = outer edge, B-1 = inner edge
          let col = WOOD.base;
          // grain streaks along the plank
          const along = horizontal ? x : y;
          const across = horizontal ? (m === dt ? dt : db) : m === dl ? dl : dr;
          const g = Math.sin(along * 0.35 + across * 2.1) + Math.sin(along * 0.11 + across * 1.3);
          if (g > 1.2) col = WOOD.grain;
          else if (g < -1.3) col = WOOD.light;
          if (across === 2 || across === 5) col = (along + across) % 7 === 0 ? WOOD.light : WOOD.grain;
          // bevel: outer highlight, inner shadow
          if (depth === 0) col = WOOD.outline;
          else if (depth === 1) col = horizontal && m === dt ? WOOD.hi : WOOD.light;
          else if (depth === B - 2) col = WOOD.dark;
          else if (depth === B - 1) col = WOOD.outline;
          // miter seams
          if (depth > 0 && depth < B - 1 && (dl === dt || dr === dt || dl === db || dr === db)) col = WOOD.dark;
          px(bctx, x, y, col);
        }

      // knots
      for (let k = 0; k < 6; k++) {
        const side = k % 4;
        const t = 0.2 + r() * 0.6;
        const kx = side === 0 ? Math.round(W * t) : side === 1 ? W - 5 : side === 2 ? Math.round(W * t) : 3;
        const ky = side === 0 ? 3 : side === 1 ? Math.round(H * t) : side === 2 ? H - 5 : Math.round(H * t);
        px(bctx, kx, ky, WOOD.knot, 2, 2);
        px(bctx, kx - 1, ky, WOOD.grain);
        px(bctx, kx + 2, ky + 1, WOOD.grain);
      }

      // brass nails in each corner
      for (const [nx, ny] of [
        [3, 3],
        [W - 5, 3],
        [3, H - 5],
        [W - 5, H - 5],
      ] as const) {
        px(bctx, nx, ny, BRASS_DARK, 2, 2);
        px(bctx, nx, ny, BRASS);
      }

      // snow resting on the top rail, with drips
      for (let x = 1; x < W - 1; x++) {
        const h = 2 + Math.round(Math.sin(x * 0.4) + Math.sin(x * 0.13 + 1) + 1);
        for (let y = 0; y < h; y++) px(bctx, x, y, y === h - 1 ? SNOW_SHADE : SNOW);
        if (x % 11 === 5) px(bctx, x, h, SNOW, 1, 2 + (x % 3));
      }
      // a little snow on the bottom rail's top edge (inner lip)
      for (let x = B; x < W - B; x += 1) if (Math.sin(x * 0.5) > 0.4) px(bctx, x, H - B, SNOW_SHADE);

      // holly in top-left and bottom-right, bow at bottom center
      holly(bctx, -1, 1);
      holly(bctx, W - 11, H - 9);
      const bx = Math.round(W / 2);
      const by = H - 5;
      const bow = [
        [-5, -2], [-4, -2], [-5, -1], [-4, -1], [-3, -1], [-5, 0], [-4, 0], [-3, 0], [-2, 0], [-5, 1], [-4, 1], [-3, 1], [-5, 2], [-4, 2],
        [4, -2], [3, -2], [4, -1], [3, -1], [2, -1], [4, 0], [3, 0], [2, 0], [1, 0], [4, 1], [3, 1], [2, 1], [4, 2], [3, 2],
        [-1, 0], [0, 0], [-1, 1], [0, 1],
        [-2, 2], [-3, 3], [-3, 4], [1, 2], [2, 3], [2, 4],
      ];
      for (const [ox, oy] of bow) px(bctx, bx + ox!, by + oy!, BERRY);
      px(bctx, bx - 1, by, "#ff8a7a");

      // strand of lights draped along the top rail
      bulbs = [];
      const sag = 3;
      let n = 0;
      for (let x = 12; x < W - 2; x++) {
        const u = ((x - 12) % 24) / 24;
        const y = B - 3 + Math.round(sag * Math.sin(u * Math.PI));
        px(bctx, x, y, "#1a1a1a");
        if ((x - 12) % 6 === 3) {
          bulbs.push({ x, y: y + 1, c: BULBS[n % BULBS.length]!, p: n });
          n++;
        }
      }
    }

    function draw(t: number) {
      if (W <= 0 || H <= 0) return; // frame is hidden (e.g. on phones)
      ctx.imageSmoothingEnabled = false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(base, 0, 0, W * CELL * dpr, H * CELL * dpr);
      ctx.setTransform(CELL * dpr, 0, 0, CELL * dpr, 0, 0);
      for (const b of bulbs) {
        const on = reduce || Math.sin(t * 2.4 + b.p * 1.3) > -0.3;
        if (on) {
          ctx.globalAlpha = 0.35;
          px(ctx, b.x - 1, b.y, b.c, 3, 3);
          ctx.globalAlpha = 1;
        }
        px(ctx, b.x, b.y, on ? b.c : "#3a3a3a", 1, 2);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    function resize() {
      const rect = box!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.round(rect.width / CELL);
      H = Math.round(rect.height / CELL);
      cv.width = W * CELL * dpr;
      cv.height = H * CELL * dpr;
      cv.style.width = `${W * CELL}px`;
      cv.style.height = `${H * CELL}px`;
      if (W <= 0 || H <= 0) return;
      build();
      draw(performance.now() / 1000);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    let id: ReturnType<typeof setInterval> | undefined;
    if (!reduce) id = setInterval(() => draw(performance.now() / 1000), 150);
    return () => {
      ro.disconnect();
      if (id) clearInterval(id);
    };
  }, []);

  return (
    <div ref={wrap} className={className} style={{ position: "relative", padding: CELL * BORDER }}>
      {children}
      <canvas
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}

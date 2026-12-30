import { useEffect, useRef } from "react";

// Pixel red-brick picture frame with gold trim, blossoms and a peach.

const CELL = 4; // css px per pixel
const B = 8; // frame thickness in pixels

const PEACH = [
  "...TGG.",
  "..OTGGG",
  ".OOOOO.",
  "OLOOOOR",
  "OLOOORR",
  "OOOOORR",
  ".OOORR.",
  "..ORR..",
];
const BLOSSOM = [".PP.PP.", "PWWPWWP", "PWWYWWP", ".PYYYP.", "PWWYWWP", "PWWPWWP", ".PP.PP."];
const COLORS: Record<string, string> = {
  O: "#ff9f5a",
  L: "#ffd3a0",
  R: "#e8604a",
  G: "#4f9a58",
  T: "#6b4226",
  P: "#f7a8bd",
  W: "#ffe6ec",
  Y: "#ffd95a",
};

export default function PixelBrickFrame({ children }: { children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current;
    const cv = ref.current;
    const c = cv?.getContext("2d");
    if (!box || !cv || !c) return;

    const draw = () => {
      const rect = box.getBoundingClientRect();
      const W = Math.round(box.offsetWidth / CELL);
      const H = Math.round(box.offsetHeight / CELL);
      if (W <= 0 || H <= 0 || rect.width < 1) return; // hidden, e.g. on phones
      cv.width = W;
      cv.height = H;
      const px = (x: number, y: number, col: string, w = 1, h = 1) => {
        c.fillStyle = col;
        c.fillRect(x, y, w, h);
      };
      const bricks = ["#a8432f", "#b54d36", "#96392a", "#a03f2d"];
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const m = Math.min(x, y, W - 1 - x, H - 1 - y);
          if (m >= B) continue;
          const row = Math.floor(y / 3);
          const bx = x + (row % 2) * 4;
          let col = bricks[(Math.floor(bx / 8) * 7 + row * 5) % 4]!;
          if (y % 3 === 2 || bx % 8 === 7) col = "#6a2a24"; // mortar
          else if (y % 3 === 0) col = "#c65f43";
          if (m === 0) col = "#2a1020";
          if (m === B - 2) col = "#ffc84a";
          if (m === B - 1) col = "#8a5a14";
          px(x, y, col);
        }
      // gold corner blocks
      for (const [x, y] of [
        [1, 1],
        [W - 6, 1],
        [1, H - 6],
        [W - 6, H - 6],
      ] as const) {
        px(x, y, "#8a5a14", 5, 5);
        px(x, y, "#ffc84a", 4, 4);
        px(x + 1, y + 1, "#fff0b8", 1, 1);
      }
      const sprite = (rows: string[], x: number, y: number) =>
        rows.forEach((r, ry) =>
          r.split("").forEach((ch, rx) => {
            const col = COLORS[ch];
            if (col) px(x + rx, y + ry, col);
          }),
        );
      sprite(BLOSSOM, 0, 0);
      sprite(BLOSSOM, 7, 1);
      sprite(PEACH, W - 9, H - 9);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrap} style={{ position: "relative", padding: CELL * B }}>
      {children}
      <canvas
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}

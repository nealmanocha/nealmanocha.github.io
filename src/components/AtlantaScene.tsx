import { useEffect, useRef } from "react";

/*
  Atlanta at dusk, drawn on a low-resolution grid and shown as round "LED" dots:
  the pencil building with its glowing gold crown, other downtown and midtown
  towers, Tech Tower on its hill, a Ferris wheel, a train on an overpass, a
  plane on approach, and traffic on the Connector.
*/

type RGB = string;
type Ctx = CanvasRenderingContext2D;

const SKY = ["#0b1145", "#15206f", "#2b3399", "#5b3f9e", "#a8508f", "#ee7f5c", "#ffb35c"];

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const dither = (x: number, y: number) => (BAYER[y & 3]![x & 3]! + 0.5) / 16;

// 3x5 letters for the sign on Tech Tower
const SIGN = [
  ["XXX", ".X.", ".X.", ".X.", ".X."],
  ["XXX", "X..", "XX.", "X..", "XXX"],
  ["XXX", "X..", "X..", "X..", "XXX"],
  ["X.X", "X.X", "XXX", "X.X", "X.X"],
];

const TRAIN_CAR = [
  ".SSSSSSSSSSSSSSSSS.",
  "SSSSSSSSSSSSSSSSSSS",
  "SYYYSYYYSDSYYYSYYYS",
  "SYYYSYYYSDSYYYSYYYS",
  "OOOOOOOOODOOOOOOOOO",
  "BBBBBBBBBDBBBBBBBBB",
  "..KK...........KK..",
];
const TRAIN_COLORS: Record<string, RGB> = {
  S: "#cfd6e6",
  Y: "#ffe39a",
  D: "#8a93ab",
  O: "#f08a2c",
  B: "#2f6fd0",
  K: "#11142a",
};

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Lamp = { x: number; y: number; w: number; on: RGB; off: RGB; p: number };
type Car = { lane: number; x: number; v: number; len: number };

export default function AtlantaScene({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const cv: HTMLCanvasElement = canvas;
    const ctx: Ctx = context;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const work = document.createElement("canvas");
    const w = work.getContext("2d")!;
    const stat = document.createElement("canvas");
    const s = stat.getContext("2d")!;

    let W = 0,
      H = 0,
      CELL = 5,
      dpr = 1;
    let dots: CanvasPattern | null = null;
    let base = 0; // ground line of the skyline
    let maxH = 0; // height available for the tallest tower
    let stars: { x: number; y: number; p: number }[] = [];
    let lamps: Lamp[] = [];
    let cars: Car[] = [];
    let crown = { x: 0, top: 0, h: 0, half: 0 };
    let wheel = { x: 0, y: 0, r: 0 };
    let sign = { x: 0, y: 0 };
    let bridgeY = 0;
    let roadTop = 0;
    let beacons: { x: number; y: number; p: number }[] = [];

    const px = (c: Ctx, x: number, y: number, col: RGB, pw = 1, ph = 1) => {
      c.fillStyle = col;
      c.fillRect(Math.round(x), Math.round(y), pw, ph);
    };

    /* ---------------- buildings ---------------- */

    let rnd = seeded(5);

    // glass or stone tower with a grid of windows
    function tower(
      cx: number,
      wd: number,
      top: number,
      o: { wall: RGB; shade: RGB; dark: RGB; lit: RGB[]; rate?: number; sx?: number; sy?: number },
    ) {
      const x0 = Math.round(cx - wd / 2);
      const sx = o.sx ?? 2;
      const sy = o.sy ?? 2;
      px(s, x0, top, o.wall, wd, base - top);
      px(s, x0 + Math.ceil(wd * 0.72), top, o.shade, wd - Math.ceil(wd * 0.72), base - top);
      for (let y = top + 2; y < base - 1; y += sy)
        for (let x = x0 + 1; x < x0 + wd - 1; x += sx) {
          const on = rnd() < (o.rate ?? 0.4);
          const col = o.lit[Math.floor(rnd() * o.lit.length)]!;
          px(s, x, y, on ? col : o.dark);
          if (rnd() < 0.035) lamps.push({ x, y, w: 1, on: col, off: o.dark, p: rnd() * 60 });
        }
      return x0;
    }

    function pencil(cx: number, wd: number) {
      const top = base - maxH;
      const spire = Math.round(maxH * 0.12);
      const lattice = Math.round(maxH * 0.18);
      const shoulder = top + spire + lattice;
      const half = Math.floor(wd / 2);
      // shaft: red granite and dark glass in tight vertical stripes, stepping in near the top
      for (let y = shoulder; y < base; y++) {
        const d = y - shoulder;
        const inset = d < 3 ? 3 : d < 7 ? 2 : d < 12 ? 1 : 0;
        for (let i = -half + inset; i <= half - inset; i++) {
          const right = i > half * 0.35;
          let col = right ? "#6b2f33" : "#97463f";
          if ((i + half) % 2 === 1) {
            col = "#1c1636";
            if (y % 2 === 0 && rnd() < 0.42) col = rnd() < 0.7 ? "#ffcf6b" : "#ffe9b8";
          }
          if (d < 2) col = "#c9683f";
          px(s, cx + i, y, col);
        }
      }
      // open lattice pyramid, lit from inside
      for (let r = 0; r < lattice; r++) {
        const y = top + spire + r;
        const u = r / lattice;
        const hw = Math.max(1, Math.round(1 + u * (half - 4)));
        for (let i = -hw; i <= hw; i++) {
          const rib = r % 2 === 0;
          const edge = Math.abs(i) === hw;
          const col = edge ? "#ffe27a" : rib ? (u < 0.5 ? "#ffc53d" : "#ff9f1f") : u < 0.5 ? "#f08a12" : "#d96a0c";
          px(s, cx + i, y, col);
        }
      }
      // gold leaf spire
      for (let r = 0; r < spire; r++) px(s, cx, top + r, r < 2 ? "#fff6cf" : "#ffd95a", 1, 1);
      px(s, cx - 1, top + Math.round(spire * 0.65), "#f5b52e", 3, Math.ceil(spire * 0.35));
      crown = { x: cx, top: top + spire, h: lattice, half };
      beacons.push({ x: cx, y: top - 1, p: 0 });
    }

    function pyramidTop(cx: number, half: number, y: number, cols: [RGB, RGB]) {
      for (let r = 0; r <= half; r++)
        for (let i = -r; i <= r; i++) px(s, cx + i, y - half + r, i > r * 0.3 ? cols[1] : cols[0]);
      px(s, cx, y - half - 3, "#ffe9b8", 1, 3);
    }

    // red brick Victorian landmark on the Georgia Tech campus
    function techTower(cx: number, ground: number) {
      const brick = "#a8432f",
        brickD = "#7f2f25",
        trim = "#f3ead6",
        slate = "#47506e",
        slateD = "#343b57",
        glow = "#ffd980";
      const bodyW = 37,
        bodyH = 15,
        tw = 17,
        th = 28;
      const x0 = cx - Math.floor(bodyW / 2);
      const wall = (x: number, y: number, ww: number, hh: number) => {
        for (let yy = 0; yy < hh; yy++)
          for (let xx = 0; xx < ww; xx++)
            px(s, x + xx, y + yy, (xx + (yy % 2) * 2) % 5 === 0 ? brickD : brick);
      };
      const arch = (x: number, y: number, hh: number) => {
        px(s, x, y, trim, 2, 1);
        px(s, x, y + 1, glow, 2, hh - 1);
      };
      // main wings and hipped roof
      wall(x0, ground - bodyH, bodyW, bodyH);
      for (let r = 0; r < 6; r++)
        px(s, x0 - 1 + (5 - r), ground - bodyH - 6 + r, r % 2 ? slate : slateD, bodyW + 2 - 2 * (5 - r), 1);
      px(s, x0 - 1, ground - bodyH, trim, bodyW + 2, 1);
      px(s, x0, ground - 1, "#d8cdb6", bodyW, 1);
      for (const wx of [2, 6, 29, 33]) {
        arch(x0 + wx, ground - bodyH + 3, 4);
        arch(x0 + wx, ground - 6, 4);
      }
      // the tower
      const tx = cx - Math.floor(tw / 2);
      const ty = ground - th;
      wall(tx, ty, tw, th);
      px(s, tx + tw - 3, ty, brickD, 3, th);
      px(s, tx - 1, ty, trim, tw + 2, 1);
      px(s, tx - 1, ty + 9, trim, tw + 2, 1);
      for (const wx of [3, 8, 12]) {
        arch(tx + wx, ty + 3, 5);
        arch(tx + wx, ty + 12, 4);
      }
      px(s, cx - 2, ground - 7, trim, 5, 7);
      px(s, cx - 1, ground - 6, glow, 3, 6);
      // sign band, then the steep roof
      px(s, tx - 1, ty - 8, slateD, tw + 2, 8);
      sign = { x: tx + 1, y: ty - 7 };
      const roofH = 9;
      for (let r = 0; r < roofH; r++) {
        const hw = Math.round(1 + (r / roofH) * (tw / 2 - 1));
        for (let i = -hw; i <= hw; i++) px(s, cx + i, ty - 8 - roofH + r, i > hw * 0.3 ? slateD : slate);
      }
      px(s, cx, ty - 8 - roofH - 4, "#ffd95a", 1, 4);
    }

    // Mercedes-Benz Stadium: folded metal panels leaning outward around a tall
    // window wall, with the pinwheel roof showing as shallow petals on top
    function stadium(cx: number, ground: number, k: number) {
      type P = [number, number];
      const poly = (pts: P[], col: (x: number, y: number) => RGB | null) => {
        const p = pts.map(([x, y]) => [x * k, y * k] as P);
        const xs = p.map((q) => q[0]);
        const ys = p.map((q) => q[1]);
        for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++)
          for (let x = Math.floor(Math.min(...xs)); x <= Math.ceil(Math.max(...xs)); x++) {
            let inside = false;
            for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
              const [xi, yi] = p[i]!;
              const [xj, yj] = p[j]!;
              const sy = y + 0.01;
              if (yi > sy !== yj > sy && x < ((xj - xi) * (sy - yi)) / (yj - yi) + xi) inside = !inside;
            }
            const c = inside ? col(x, y) : null;
            if (c) px(s, cx + x, ground - 1 - y, c);
          }
      };
      const line = (a: P, b: P, col: RGB) => {
        const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * k);
        for (let i = 0; i <= n; i++)
          px(s, cx + Math.round((a[0] + ((b[0] - a[0]) * i) / n) * k), ground - 1 - Math.round((a[1] + ((b[1] - a[1]) * i) / n) * k), col);
      };
      const metal = (a: RGB, b: RGB) => (x: number, y: number) => ((x + y) % 4 === 0 ? b : a);

      // roof petals behind the walls
      poly([[-25, 20], [-12, 31], [12, 31], [25, 20]], () => "#4f588f");
      poly([[-25, 20], [-12, 31], [-5, 31], [-15, 20]], () => "#98a3d4");
      poly([[-7, 20], [-3, 31], [4, 31], [5, 20]], () => "#7c87bd");
      poly([[13, 20], [6, 31], [12, 31], [25, 20]], () => "#636da3");
      line([-12, 31], [12, 31], "#eef2ff");

      // lit concourse at street level
      poly([[-23, 0], [-23, 6], [23, 6], [23, 0]], (x, y) => (y >= 5 * k ? "#2a2d5c" : x % 3 === 0 ? "#3a3566" : y % 3 === 2 ? "#ffb347" : "#ffe2a0"));

      // folded wall panels, light from the left
      poly([[-22, 5], [-30, 19], [-20, 26], [-16, 5]], metal("#8591c6", "#717db2"));
      poly([[-16, 5], [-20, 26], [-7, 20], [-9, 5]], metal("#e6ebff", "#cdd5f2"));
      poly([[9, 5], [7, 20], [20, 27], [16, 5]], metal("#aab5e0", "#949fcf"));
      poly([[16, 5], [20, 27], [30, 18], [22, 5]], metal("#5c6697", "#4c5587"));

      // the window wall facing downtown
      poly([[-9, 5], [-7, 20], [7, 20], [9, 5]], (x, y) => (x % 4 === 0 || y % 5 === 0 ? "#3b6ea8" : rnd() < 0.3 ? "#fff3cf" : "#8fdcff"));

      // red light along the folds
      const red = "#ff4a3d";
      line([-30, 19], [-20, 26], red);
      line([-20, 26], [-7, 20], red);
      line([-7, 20], [7, 20], red);
      line([7, 20], [20, 27], red);
      line([20, 27], [30, 18], red);
    }

    function tree(cx: number, ground: number, r: number, blossom: boolean) {
      const cols = blossom ? ["#ffd9e2", "#f7a8bd", "#d97f9f"] : ["#4f9a58", "#2f7443", "#1d4f34"];
      px(s, cx, ground - r, "#4b2f25", 1, r + 1);
      for (let y = -r; y <= r * 0.7; y++)
        for (let x = -r - 1; x <= r + 1; x++) {
          const d = (x * x) / ((r + 1) * (r + 1)) + (y * y) / (r * r);
          if (d > 1 - rnd() * 0.25) continue;
          const l = (-x - y) / (2 * r) + (rnd() - 0.5) * 0.5;
          px(s, cx + x, ground - r - 1 + y, l > 0.2 ? cols[0]! : l > -0.25 ? cols[1]! : cols[2]!);
        }
    }

    /* ---------------- road ---------------- */

    const LANES = 6;
    const laneY = (lane: number, x: number) => {
      const bend = Math.sin((x / W) * Math.PI) * (H - roadTop) * 0.16;
      const span = H - roadTop - 3;
      return Math.round(roadTop + 2 + (span * (lane + 0.5)) / LANES - bend + (H - roadTop) * 0.1);
    };

    function build() {
      rnd = seeded(5);
      lamps = [];
      beacons = [];
      const wide = W >= 250; // room for the photo and text beside the skyline
      base = Math.round(H * (W < 160 ? 0.83 : 0.76));
      bridgeY = base + 3;
      roadTop = base + 9;
      const textBottom = Math.round((W < 160 ? 462 : 410) / CELL);
      const topY = wide ? Math.round(H * 0.13) : Math.min(textBottom + 3, base - 45);
      maxH = Math.max(45, base - topY);

      // dusk sky
      for (let y = 0; y < base; y++) {
        const f = Math.pow(y / base, 1.25) * (SKY.length - 1);
        const i = Math.min(SKY.length - 2, Math.floor(f));
        for (let x = 0; x < W; x++) px(s, x, y, f - i > dither(x, y) ? SKY[i + 1]! : SKY[i]!);
      }
      stars = [];
      for (let k = 0; k < (W * H) / 260; k++)
        stars.push({ x: Math.floor(rnd() * W), y: Math.floor(rnd() * rnd() * H * 0.45), p: rnd() * 6 });

      const X = (f: number) => Math.round(W * f);
      const warm = ["#ffd98a", "#ffc25c", "#fff0c4"];
      const cool = ["#bfe3ff", "#e9f5ff", "#ffe2a0"];

      // hazy back row
      for (let x = -2; x < W; ) {
        const ww = 6 + Math.floor(rnd() * 9);
        const hh = Math.round(maxH * (0.1 + rnd() * 0.17));
        px(s, x, base - hh, rnd() < 0.5 ? "#54407f" : "#483a78", ww, hh);
        for (let y = base - hh + 2; y < base; y += 3)
          for (let i = x + 1; i < x + ww - 1; i += 2) if (rnd() < 0.3) px(s, i, y, "#d99a7a");
        x += ww + (rnd() < 0.3 ? 2 : 0);
      }

      const glass = { wall: "#27457f", shade: "#1b3160", dark: "#16264f", lit: cool };
      const stone = { wall: "#8d6f78", shade: "#6a5060", dark: "#33284c", lit: warm };
      const pink = { wall: "#a3595a", shade: "#7c4048", dark: "#3b2140", lit: warm };
      const slate = { wall: "#3c3f6e", shade: "#2b2d55", dark: "#1c1d40", lit: warm };
      const k = wide ? 1 : 0.95;

      // midtown: stone tower with a copper pyramid roof
      {
        const cx = X(wide ? 0.29 : 0.4);
        const top = base - Math.round(maxH * 0.4 * k);
        tower(cx, 13, top, { ...stone, rate: 0.45 });
        pyramidTop(cx, 6, top, ["#5fae95", "#3f7f74"]);
      }
      if (wide) {
        tower(X(0.235), 15, base - Math.round(maxH * 0.3), { ...glass, rate: 0.35 });
        tower(X(0.345), 14, base - Math.round(maxH * 0.33), { ...slate, rate: 0.5 });
        // tower with bright vertical fins at the roofline
        const fx = X(0.4);
        const ft = base - Math.round(maxH * 0.47);
        const f0 = tower(fx, 15, ft, { ...glass, rate: 0.45 });
        for (let i = 0; i < 15; i += 2) px(s, f0 + i, ft - 4, "#dff1ff", 1, 5);
        tower(X(0.455), 13, base - Math.round(maxH * 0.36), { ...pink, rate: 0.45 });
      }
      tower(X(wide ? 0.5 : 0.47), wide ? 14 : 9, base - Math.round(maxH * 0.28), { ...slate, rate: 0.5 });

      // downtown: stepped granite tower with a bright crown
      {
        const cx = X(wide ? 0.645 : 0.78);
        const wd = wide ? 17 : 13;
        const top = base - Math.round(maxH * 0.68);
        tower(cx, wd, top + 9, { ...slate, wall: "#4a4f86", rate: 0.42 });
        tower(cx, wd - 4, top + 5, { ...slate, wall: "#4a4f86", rate: 0.42 });
        px(s, cx - Math.floor(wd / 2) + 3, top + 2, "#9fd6ff", wd - 6, 3);
        px(s, cx - Math.floor(wd / 2) + 5, top, "#e9f7ff", wd - 10, 2);
        beacons.push({ x: cx, y: top - 1, p: 2 });
      }
      // round glass hotel tower
      {
        const cx = X(wide ? 0.72 : 0.93);
        const wd = wide ? 13 : 9;
        const h2 = Math.floor(wd / 2);
        const top = base - Math.round(maxH * 0.58);
        for (let i = -h2; i <= h2; i++) {
          const u = Math.abs(i + 1.5) / h2;
          const col = u < 0.35 ? "#6fb2d6" : u < 0.7 ? "#3d7fae" : "#27567f";
          for (let y = top; y < base; y++) px(s, cx + i, y, y % 2 && u < 0.9 ? "#1f3f66" : col);
          for (let y = top + 3; y < base; y += 2) if (rnd() < 0.22) px(s, cx + i, y, "#ffe7a8");
        }
        px(s, cx - h2, top, "#ffc25c", wd, 2);
        px(s, cx - h2 + 2, top - 2, "#2b4a73", wd - 4, 2);
        beacons.push({ x: cx, y: top - 3, p: 4 });
      }
      if (wide) {
        tower(X(0.985), 14, base - Math.round(maxH * 0.26), { ...glass, rate: 0.4 });
      }

      pencil(X(wide ? 0.565 : 0.58), wide ? 21 : 15);

      // Ferris wheel
      wheel = wide ? { x: X(0.93), y: base - 13, r: 11 } : { x: 0, y: 0, r: 0 };

      // low street-level row so the towers don't end at a bare line
      for (let x = 0; x < W; ) {
        const ww = 7 + Math.floor(rnd() * 8);
        const hh = 4 + Math.floor(rnd() * 5);
        px(s, x, base - hh, rnd() < 0.5 ? "#2a2750" : "#342b57", ww, hh);
        for (let y = base - hh + 1; y < base - 1; y += 2)
          for (let i = x + 1; i < x + ww - 1; i += 2) if (rnd() < 0.55) px(s, i, y, warm[Math.floor(rnd() * 3)]!);
        x += ww;
      }

      stadium(wide ? X(0.788) : X(0.86), base, wide ? 1 : 0.52);

      // grass bank, then the campus hill on the left
      for (let y = base; y < H; y++)
        for (let x = 0; x < W; x++) px(s, x, y, dither(x, y) < 0.35 ? "#1f4a3a" : "#173a33");
      const tcx = X(wide ? 0.115 : 0.24);
      const hillHalf = wide ? 34 : 30;
      for (let x = Math.max(0, tcx - hillHalf); x < Math.min(W, tcx + hillHalf); x++) {
        const rise = Math.round(4 * Math.cos(((x - tcx) / hillHalf) * (Math.PI / 2)));
        for (let y = base - rise; y < base + 3; y++) px(s, x, y, y === base - rise ? "#5aa35a" : "#2f6b45");
      }
      techTower(tcx, base - 3);
      tree(tcx - 23, base - 1, 5, true);
      tree(tcx + 24, base - 1, 5, true);
      if (wide) tree(tcx + 32, base, 4, false);

      // elevated rail line
      px(s, 0, bridgeY, "#8d88a8", W, 1);
      px(s, 0, bridgeY + 1, "#5f5b7c", W, 2);
      for (let x = 6; x < W; x += 22) px(s, x, bridgeY + 3, "#4a4767", 3, roadTop - bridgeY);

      // the Connector
      for (let x = 0; x < W; x++) {
        const y0 = laneY(0, x) - 2;
        px(s, x, y0, "#9a94ad");
        px(s, x, y0 + 1, "#25233f", 1, H - y0);
        for (let l = 1; l < LANES; l++) {
          const y = Math.round((laneY(l - 1, x) + laneY(l, x)) / 2);
          if (l === LANES / 2) px(s, x, y, "#c9b27a");
          else if (x % 7 < 3) px(s, x, y, "#5d5a7d");
        }
      }
      // trees along the bank, sparse, clear of the scroll arrow
      if (wide) for (const f of [0.31, 0.43, 0.7, 0.83, 0.96]) tree(X(f), base + 8, 4, f === 0.43 || f === 0.83);

      cars = [];
      for (let l = 0; l < LANES; l++) {
        const n = Math.max(3, Math.round(W / 26));
        for (let i = 0; i < n; i++)
          cars.push({
            lane: l,
            x: ((i + rnd() * 0.7) / n) * W,
            v: (l < LANES / 2 ? -1 : 1) * (15 + l * 2 + rnd() * 5),
            len: 9 + Math.floor(rnd() * 14),
          });
      }
    }

    function resize() {
      const rect = cv.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      CELL = rect.width < 640 ? 4 : 5;
      W = Math.ceil(rect.width / CELL);
      H = Math.ceil(rect.height / CELL);
      cv.width = Math.round(rect.width * dpr);
      cv.height = Math.round(rect.height * dpr);
      work.width = stat.width = W;
      work.height = stat.height = H;

      const m = document.createElement("canvas");
      m.width = m.height = Math.max(2, Math.round(CELL * dpr));
      const mctx = m.getContext("2d")!;
      mctx.fillStyle = "#080a24";
      mctx.fillRect(0, 0, m.width, m.height);
      mctx.globalCompositeOperation = "destination-out";
      mctx.beginPath();
      mctx.arc(m.width / 2, m.height / 2, m.width * 0.45, 0, Math.PI * 2);
      mctx.fill();
      dots = ctx.createPattern(m, "repeat");
      build();
    }

    /* ---------------- animation ---------------- */

    function frame(now: number) {
      if (W <= 0 || H <= 0) return;
      const t = now / 1000;
      w.globalAlpha = 1;
      w.drawImage(stat, 0, 0);

      for (const st of stars) {
        const b = Math.sin(t * 1.4 + st.p);
        if (b > -0.2) px(w, st.x, st.y, b > 0.8 ? "#ffffff" : "#9fa8ef");
      }

      // breathing glow around the pencil building's crown
      const gy = crown.top + crown.h * 0.55;
      const R = crown.h * 1.15;
      const pulse = 0.85 + 0.15 * Math.sin(t * 1.3);
      for (let y = Math.floor(gy - R); y < gy + R; y++)
        for (let x = Math.floor(crown.x - R); x <= crown.x + R; x++) {
          const u = (y - crown.top) / crown.h;
          if (u > -0.5 && Math.abs(x - crown.x) <= 1 + Math.max(0, u) * (crown.half - 4) && u < 1) continue;
          const d = Math.hypot(x - crown.x, y - gy) / R;
          if (d < 1 && (1 - d) * 0.75 * pulse > dither(x, y)) {
            w.globalAlpha = 0.55;
            px(w, x, y, "#ff9a2e");
          }
        }
      w.globalAlpha = 1;
      // light rolling up through the lattice
      const roll = crown.h - ((t * 7) % (crown.h * 2));
      for (let r = 0; r < crown.h; r += 2)
        if (Math.abs(r - roll) < 2.5) {
          const hw = Math.max(1, Math.round(1 + (r / crown.h) * (crown.half - 4)));
          px(w, crown.x - hw, crown.top + r, "#ffe98f", hw * 2 + 1, 1);
        }

      // windows switching on and off
      for (const l of lamps) px(w, l.x, l.y, Math.sin(t * 0.25 + l.p) > 0 ? l.on : l.off);

      // aircraft warning lights
      for (const b of beacons) if (Math.sin(t * 2.6 + b.p) > 0.2) px(w, b.x, b.y, "#ff4a3d");

      // sign on Tech Tower
      SIGN.forEach((rows, i) =>
        rows.forEach((row, ry) => {
          for (let rx = 0; rx < 3; rx++)
            if (row[rx] === "X") px(w, sign.x + i * 4 + rx, sign.y + ry + 1, ry < 3 ? "#ffffff" : "#ffe08a");
        }),
      );

      // Ferris wheel
      if (wheel.r) {
        const { x, y, r } = wheel;
        for (let i = 0; i <= 12; i++) {
          px(w, x - i * 0.45, y + i, "#cfd3ea");
          px(w, x + i * 0.45, y + i, "#cfd3ea");
        }
        const rot = t * 0.22;
        const hues = ["#ffffff", "#ffd95a", "#ff8f5c", "#7fd0ff"];
        for (let a = 0; a < 72; a++) {
          const th = (a / 72) * Math.PI * 2;
          px(w, x + Math.cos(th) * r, y + Math.sin(th) * r, hues[Math.floor(a / 6 + t * 1.5) % 4]!);
        }
        for (let a = 0; a < 8; a++) {
          const th = rot + (a / 8) * Math.PI * 2;
          for (let q = 1; q < r; q += 2) px(w, x + Math.cos(th) * q, y + Math.sin(th) * q, "#8f96c9");
          px(w, x + Math.cos(th) * r - 0.5, y + Math.sin(th) * r, "#ffb35c", 2, 2);
        }
        px(w, x - 1, y - 1, "#ffffff", 2, 2);
      }

      // plane on approach, right to left, slowly descending
      {
        const period = 34;
        const u = (t % period) / period;
        const ax = W + 12 - u * (W + 40);
        const ay = H * 0.07 + u * H * 0.05;
        px(w, ax, ay, "#e8ecfb", 9, 1);
        px(w, ax + 7, ay - 2, "#c3c9e6", 2, 2);
        px(w, ax + 3, ay + 1, "#aab2d8", 3, 1);
        if (Math.sin(t * 6) > 0.4) px(w, ax + 4, ay + 2, "#ff4a3d");
        if (Math.sin(t * 6 + 2) > 0.7) px(w, ax - 1, ay, "#ffffff");
      }

      // train on the overpass, with a pause between runs
      {
        const n = W < 160 ? 3 : 5;
        const cw = TRAIN_CAR[0]!.length + 1;
        const total = n * cw;
        const run = W + total + 60;
        const tx = ((t * 20 + W * 0.7 + total) % run) - total;
        for (let i = 0; i < n; i++)
          TRAIN_CAR.forEach((row, r) => {
            for (let q = 0; q < row.length; q++) {
              const col = TRAIN_COLORS[row[q]!];
              if (col) px(w, tx + i * cw + q, bridgeY - TRAIN_CAR.length + r, col);
            }
          });
      }

      // traffic: red tail lights one way, white headlights the other
      for (const c of cars) {
        const away = c.v < 0;
        const span = W + 30;
        const head = ((((c.x + c.v * t) % span) + span) % span) - 15;
        for (let i = 0; i < c.len; i++) {
          const x = Math.round(head + (away ? i : -i));
          if (x < 0 || x >= W) continue;
          w.globalAlpha = i < 2 ? 1 : Math.max(0.12, 0.75 - i / c.len);
          px(w, x, laneY(c.lane, x), away ? (i < 2 ? "#ff5a45" : "#e0342f") : i < 2 ? "#fffbe6" : "#ffd27a");
        }
      }
      w.globalAlpha = 1;

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(work, 0, 0, W * CELL * dpr, H * CELL * dpr);
      if (dots) {
        ctx.fillStyle = dots;
        ctx.fillRect(0, 0, cv.width, cv.height);
      }
    }

    let raf = 0;
    let last = 0;
    let visible = true;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 1000 / 30) return;
      last = now;
      frame(now);
    };

    resize();
    if (reduce) frame(4000);
    else raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
    });
    io.observe(cv);
    let rt: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        resize();
        if (reduce) frame(4000);
      }, 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

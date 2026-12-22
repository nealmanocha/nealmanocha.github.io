import { useEffect, useRef } from "react";

/*
  A pixel-art winter night drawn on a low-resolution grid, then shown as a
  field of round "LED" dots: mountains, pine trees, a cabin, a decorated tree,
  a train crossing the valley, Santa's sleigh passing the moon, string lights
  and falling snow.
*/

type RGB = string;

const C = {
  skyTop: "#0f1a5c",
  skyMid: "#1a2c9e",
  skyLow: "#2840c8",
  mtnFar: "#4258d4",
  mtnFarSnow: "#dbe3ff",
  mtnNear: "#24369c",
  mtnNearSnow: "#aebdf5",
  snow: "#bfcbf4",
  snowShade: "#93a4e2",
  pineDark: "#0f4a2a",
  pine: "#1b7a40",
  pineLight: "#2fa257",
  trunk: "#5a3418",
  wall: "#7a4220",
  wallDark: "#5c2f15",
  window: "#ffd166",
  red: "#e0392f",
  redDark: "#a8221b",
  gold: "#f5c542",
  green: "#22a650",
  white: "#ffffff",
  black: "#141414",
  rail: "#8b95c9",
  tie: "#5b3a22",
  moon: "#f6f2d6",
  moonShade: "#d9d3ad",
  skin: "#f2c6a0",
  deer: "#8a5a2b",
  deerDark: "#5e3b1a",
  smoke: "#d7def8",
  blue: "#5aa9ff",
};

// sprites: each character maps to a color; "." is transparent
const SANTA = [
  "........RRW...",
  ".......RRRR...",
  ".......SSS....",
  ".......WWWR...",
  "..G...RRRRRRG.",
  ".GRRRRRRRRRRR.",
  "..RRRRRRRRRR..",
  "...GGGGGGGGG..",
  "..G........G..",
  "GGGGGGGGGGGG..",
];
const DEER_A = [
  "A.A.....",
  ".A......",
  "NBB.....",
  ".BBBBBBB",
  "..BBBBBB",
  "..B.B..B",
];
const DEER_B = [
  "A.A.....",
  ".A......",
  "NBB.....",
  ".BBBBBBB",
  "..BBBBBB",
  "...B.BB.",
];
const ENGINE = [
  "............KK....",
  "..RRRRR.....KK....",
  "..RYYYR....KKKK...",
  "..RYYYR.RRRRRRRRL.",
  "..RRRRRRRRRRRRRRR.",
  "..RRRRRRRRRRRRRRRK",
  "..GGGGGGGGGGGGGGGK",
  "...KK..KK..KK.KK..",
];
const CAR = [
  "WWWWWWWWWWWWWW",
  "XXXXXXXXXXXXXX",
  "XYYXYYXYYXYYXX",
  "XYYXYYXYYXYYXX",
  "XXXXXXXXXXXXXX",
  "GGGGGGGGGGGGGG",
  ".KK........KK.",
];

// gift freight cars
const GIFT_CAR = [
  "...Y......Y...",
  "..RYR....QYQ..",
  "..RYR.PP.QYQ..",
  "..RYR.PP.QYQ..",
  "KKKKKKKKKKKKKK",
  "GGGGGGGGGGGGGG",
  ".KK........KK.",
];
const TREE_CAR = [
  "......T.......",
  ".....TTT......",
  "....TTTTT.....",
  "...TTTTTTT....",
  "......D.......",
  "KKKKKKKKKKKKKK",
  "GGGGGGGGGGGGGG",
  ".KK........KK.",
];
const CABOOSE = [
  "....WWWWWW....",
  "....RRRRRR....",
  "WWWWWWWWWWWWWW",
  "RRRRRRRRRRRRRR",
  "RYYRRRRRRRYYRR",
  "RRRRRRRRRRRRRR",
  "GGGGGGGGGGGGGG",
  ".KK........KK.",
];
// candy cane stuck in the snow ("S" cells are striped)
const CANE = [
  ".SSSS.",
  "SS..SS",
  "SS..SS",
  "....SS",
  "....SS",
  "....SS",
  "....SS",
  "....SS",
  "....SS",
  "....SS",
  "....SS",
  "....SS",
];
// peppermint candy
const MINT = [".SWS.", "SWSWS", "WSHSW", "SWSWS", ".SWS."];

// winter friends standing in the snow
const SNOWMAN = [
  "...KKK...",
  "..KKKKK..",
  "..WWWWW..",
  "..WKWKW..",
  "..WWOOW..",
  "...WWW...",
  "..RRRRRR.",
  "TWWWWWWRT",
  "WWWKWWWRW",
  "WWWWWWWWW",
  "WWWKWWWWW",
  "WWWWWWWWW",
  ".WWWWWWW.",
];
const PENGUIN_A = [".KKK.", "KWKWK", "KWOWK", "KWWWK", "KWWWK", ".KWK.", ".O.O."];
const PENGUIN_B = [".KKK.", "KWKWK", "KWOWK", "KWWWK", "KWWWK", ".KWK.", "O...O"];
const BEAR_A = [
  "..........WW..",
  ".WWWWWWWWWWWW.",
  "WWWWWWWWWWWKWW",
  "WWWWWWWWWWWWWK",
  "WWWWWWWWWWWWW.",
  "EWWWWWWWWWW...",
  ".WW.WW..WW.WW.",
  ".WW.WW..WW.WW.",
];
const BEAR_B = [
  "..........WW..",
  ".WWWWWWWWWWWW.",
  "WWWWWWWWWWWKWW",
  "WWWWWWWWWWWWWK",
  "WWWWWWWWWWWWW.",
  "EWWWWWWWWWW...",
  "..WWWW..WWWW..",
  "..W..W..W..W..",
];
const YETI_A = [
  "...WWWW...",
  "..WWWWWW..",
  "..WFFFFW..",
  "..WFKFKW..",
  "..WFFFFW..",
  "..WFMMFW..",
  "WWWWWWWWWW",
  "WWWWWWWWWW",
  "W.WWWWWW.W",
  "..WWWWWW..",
  "..WWWWWW..",
  "..WW..WW..",
  "..WW..WW..",
  ".FFF..FFF.",
];
const YETI_B = [
  "...WWWW...",
  "W.WWWWWW..",
  "W.WFFFFW..",
  "W.WFKFKW..",
  "W.WFFFFW..",
  "WWWFMMFW..",
  ".WWWWWWWWW",
  "..WWWWWWWW",
  "..WWWWWW.W",
  "..WWWWWW..",
  "..WWWWWW..",
  "..WW..WW..",
  "..WW..WW..",
  ".FFF..FFF.",
];
const GINGERBREAD = [
  "..BBB..",
  ".BKBKB.",
  ".BWWWB.",
  "BBBBBBB",
  "WBBRBBW",
  "..BQB..",
  ".BBBBB.",
  ".BB.BB.",
  "WB...BW",
];
const FRIEND_COLORS: Record<string, RGB> = {
  B: "#b8692a",
  Q: "#22a650",
  W: "#ffffff",
  K: "#141414",
  O: "#f28c28",
  R: "#e0392f",
  T: "#5a3418",
  F: "#8fa0d8",
  M: "#3a2a4a",
  E: "#9aa8d8",
};

// candy-stripe streamliner ("S" cells are striped red and white)
const STREAM_ENGINE = [
  "WWWWWWWWWWWWWW....",
  "SSSSSSSSSSSSSSSS..",
  "SYYSYYSYYSSSSSSSS.",
  "SSSSSSSSSSSSSSSSSL",
  "SSSSSSSSSSSSSSSSS.",
  "GGGGGGGGGGGGGGGG..",
  ".KK...KK....KK....",
];
const STREAM_CAR = [
  "WWWWWWWWWWWWWW",
  "SSSSSSSSSSSSSS",
  "SYYSYYSYYSYYSS",
  "SSSSSSSSSSSSSS",
  "GGGGGGGGGGGGGG",
  ".KK........KK.",
];

const SPRITE_COLORS: Record<string, RGB> = {
  R: C.red,
  W: C.white,
  S: C.skin,
  G: C.gold,
  Y: C.window,
  K: C.black,
  L: C.gold,
  A: C.deerDark,
  B: C.deer,
  N: C.deerDark,
  Q: C.green,
  P: C.blue,
  T: C.pine,
  D: C.trunk,
};

type TrainDef = {
  engine: string[];
  engineMap?: Record<string, RGB>;
  cars: { rows: string[]; map?: Record<string, RGB> }[]; // left to right, engine is on the right
  chimney: number | null; // smoke x offset in the engine sprite
  speed: number; // cells per second
};

const TRAINS: TrainDef[] = [
  {
    engine: ENGINE,
    cars: [
      { rows: CAR, map: { X: C.green } },
      { rows: CAR, map: { X: C.red } },
      { rows: CAR, map: { X: C.green } },
      { rows: CAR, map: { X: C.red } },
    ],
    chimney: 12.5,
    speed: 9,
  },
  {
    engine: ENGINE,
    engineMap: { R: C.green },
    cars: [{ rows: CABOOSE }, { rows: TREE_CAR }, { rows: GIFT_CAR }, { rows: TREE_CAR }, { rows: GIFT_CAR }],
    chimney: 12.5,
    speed: 8,
  },
  {
    engine: STREAM_ENGINE,
    cars: [{ rows: STREAM_CAR }, { rows: STREAM_CAR }, { rows: STREAM_CAR }],
    chimney: null,
    speed: 14,
  },
];

// 5x7 block letters for the hillside sign
const LETTERS: Record<string, string[]> = {
  N: ["X...X", "XX..X", "X.X.X", "X..XX", "X...X", "X...X", "X...X"],
  M: ["X...X", "XX.XX", "X.X.X", "X...X", "X...X", "X...X", "X...X"],
};
// Hillside sign text; leave empty for no sign.
// eslint-disable-next-line @typescript-eslint/no-inferrable-types
const SIGN_TEXT: string = "";

// 4x4 ordered dithering
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function ChristmasScene({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const work = document.createElement("canvas");
    const wctx = work.getContext("2d")!;
    const stat = document.createElement("canvas");
    const sctx = stat.getContext("2d")!;

    let W = 0,
      H = 0,
      CELL = 5,
      dpr = 1;
    let dotPattern: CanvasPattern | null = null;
    let stars: { x: number; y: number; p: number }[] = [];
    let flakes: { x: number; y: number; v: number; d: number }[] = [];
    let ornaments: { x: number; y: number; c: RGB; p: number }[] = [];
    let groundY = 0,
      trackY = 0;
    let treeX = 0,
      treeTop = 0,
      treeBase = 0;
    let cabin = { x: 0, y: 0, w: 0, h: 0 };
    const smoke: { x: number; y: number; life: number }[] = [];
    let friends: { kind: "snowman" | "penguins" | "bear" | "yeti"; x: number; y: number }[] = [];
    let trainIdx = 0;
    let trainStart: number | null = null;
    let signBulbs: { x: number; y: number; c: RGB; p: number }[] = [];

    const px = (c: CanvasRenderingContext2D, x: number, y: number, col: RGB, w = 1, h = 1) => {
      c.fillStyle = col;
      c.fillRect(Math.round(x), Math.round(y), w, h);
    };

    function sprite(
      c: CanvasRenderingContext2D,
      rows: string[],
      x: number,
      y: number,
      map: Record<string, RGB>,
    ) {
      for (let r = 0; r < rows.length; r++) {
        const row = rows[r]!;
        for (let i = 0; i < row.length; i++) {
          const ch = row[i]!;
          if (ch === ".") continue;
          const col = ch === "S" ? ((i + r) % 4 < 2 ? C.red : C.white) : map[ch];
          if (col) px(c, x + i, y + r, col);
        }
      }
    }

    function pine(c: CanvasRenderingContext2D, cx: number, base: number, h: number, dark = false) {
      const body = dark ? C.pineDark : C.pine;
      for (let r = 0; r < h; r++) {
        const half = Math.floor((r / h) * (h * 0.42)) + ((r % 3) === 2 ? 1 : 0);
        for (let i = -half; i <= half; i++) {
          let col = body;
          if (r % 3 === 0 && Math.abs(i) >= half - 1) col = C.snowShade; // snow on branch tips
          if (!dark && i < 0 && Math.abs(i) < half - 1 && r % 3 !== 0) col = C.pineLight;
          px(c, cx + i, base - h + r, col);
        }
      }
      px(c, cx, base - h - 1, C.snow);
      px(c, cx, base, C.trunk, 1, 2);
    }

    function buildStatic() {
      const rnd = seeded(7);
      // sky with dithered bands
      const bands = [C.skyTop, C.skyMid, C.skyLow];
      for (let y = 0; y < H; y++) {
        const t = Math.min(1, y / (H * 0.62));
        const f = t * (bands.length - 1);
        const i = Math.min(bands.length - 2, Math.floor(f));
        const frac = f - i;
        for (let x = 0; x < W; x++) {
          const th = (BAYER[y % 4]![x % 4]! + 0.5) / 16;
          sctx.fillStyle = frac > th ? bands[i + 1]! : bands[i]!;
          sctx.fillRect(x, y, 1, 1);
        }
      }

      // moon
      const mx = Math.round(W * (W < 140 ? 0.78 : 0.6)),
        my = Math.round(H * 0.21),
        mr = Math.max(5, Math.round(Math.min(W, H) * 0.045));
      for (let y = -mr; y <= mr; y++)
        for (let x = -mr; x <= mr; x++)
          if (x * x + y * y <= mr * mr) {
            const crater = (x - 2) * (x - 2) + (y + 1) * (y + 1) < 3 || (x + 3) * (x + 3) + (y - 3) * (y - 3) < 2;
            px(sctx, mx + x, my + y, crater ? C.moonShade : C.moon);
          }

      // far mountains
      const farBase = H * 0.58;
      const farTop: number[] = [];
      for (let x = 0; x < W; x++) {
        const h =
          Math.sin(x * 0.045 + 1.3) * H * 0.07 +
          Math.sin(x * 0.11 + 0.4) * H * 0.035 +
          Math.sin(x * 0.019) * H * 0.06;
        const top = Math.round(farBase - H * 0.1 - h);
        farTop[x] = top;
        for (let y = top; y < H; y++) {
          const snowLine = top + 3 + Math.round(Math.sin(x * 0.7) * 1.5);
          const col = y < snowLine && top < farBase - H * 0.1 ? C.mtnFarSnow : C.mtnFar;
          const th = (BAYER[y % 4]![x % 4]! + 0.5) / 16;
          px(sctx, x, y, y < snowLine + 2 && y >= snowLine && th > 0.5 ? C.mtnFarSnow : col);
        }
      }
      // near mountains
      const nearBase = H * 0.7;
      const nearTop: number[] = [];
      for (let x = 0; x < W; x++) {
        const h =
          Math.sin(x * 0.03 + 2.1) * H * 0.06 +
          Math.sin(x * 0.083 + 1.7) * H * 0.03 +
          Math.abs(Math.sin(x * 0.012 + 0.6)) * H * 0.08;
        const top = Math.round(nearBase - H * 0.06 - h);
        nearTop[x] = top;
        for (let y = top; y < H; y++) {
          const col = y < top + 2 ? C.mtnNearSnow : C.mtnNear;
          px(sctx, x, y, col);
        }
      }

      // hillside sign letters, wrapped in lights
      signBulbs = [];
      if (SIGN_TEXT) {
        const sc = W < 160 ? 2 : 3;
        const lw = 5 * sc,
          lh = 7 * sc,
          gap = 3 * sc;
        const total = SIGN_TEXT.length * lw + (SIGN_TEXT.length - 1) * gap;
        // center the sign under the tallest far peak in the middle of the scene
        let peakX = Math.round(W * 0.5);
        for (let x = Math.round(W * 0.32); x < Math.round(W * 0.68); x++)
          if ((farTop[x] ?? H) < (farTop[peakX] ?? H)) peakX = x;
        const centerX = W < 160 ? Math.round(W * 0.58) : peakX;
        const bestX = Math.max(1, Math.min(W - total - 1, centerX - Math.round(total / 2)));
        // one shared baseline so the letters sit level, just under the ridge
        let ridge = -Infinity;
        for (let k = 0; k < total; k++) ridge = Math.max(ridge, farTop[bestX + k] ?? 0);
        const signY = W < 160 ? Math.round(Math.max(ridge + 5, H * 0.6)) : ridge + 5;
        const bulbCols = [C.red, C.green, C.gold, C.blue];
        let n = 0;
        SIGN_TEXT.split("").forEach((ch, li) => {
          const rows = LETTERS[ch];
          if (!rows) return;
          const lx = bestX + li * (lw + gap);
          // each letter sits just under the ridge line above it
          const ly = signY;
          const filled = (cx: number, cy: number) =>
            cx >= 0 && cy >= 0 && cx < lw && cy < lh && rows[Math.floor(cy / sc)]![Math.floor(cx / sc)] === "X";
          for (let cy = 0; cy < lh; cy++)
            for (let cx = 0; cx < lw; cx++) {
              if (!filled(cx, cy)) continue;
              px(sctx, lx + cx, ly + cy, cy % 4 === 3 ? "#d9cfb4" : "#f6efd9");
              // a light on every other edge cell
              const edge =
                !filled(cx - 1, cy) || !filled(cx + 1, cy) || !filled(cx, cy - 1) || !filled(cx, cy + 1);
              if (edge && (cx + cy) % 2 === 0) {
                signBulbs.push({ x: lx + cx, y: ly + cy, c: bulbCols[n % bulbCols.length]!, p: n * 0.9 });
                n++;
              }
            }
          // little support posts under each letter
          px(sctx, lx + 1, ly + lh, C.wallDark, 1, 2);
          px(sctx, lx + lw - 2, ly + lh, C.wallDark, 1, 2);
        });
      }

      // snowy ground
      groundY = Math.round(H * 0.8);
      trackY = Math.round(H * 0.86);
      for (let y = groundY; y < H; y++)
        for (let x = 0; x < W; x++) {
          const th = (BAYER[y % 4]![x % 4]! + 0.5) / 16;
          px(sctx, x, y, th < 0.18 + (y - groundY) * 0.01 ? C.snowShade : C.snow);
        }

      // distant pine line
      for (let x = 2; x < W; x += 3 + Math.floor(rnd() * 4)) {
        pine(sctx, x, groundY, 5 + Math.floor(rnd() * 6), true);
      }

      // cabin on the right
      cabin = {
        w: Math.max(18, Math.round(W * 0.07)),
        h: Math.max(10, Math.round(H * 0.07)),
        x: Math.round(W * 0.7),
        y: 0,
      };
      cabin.y = groundY + 3 - cabin.h;
      for (let y = 0; y < cabin.h; y++)
        for (let x = 0; x < cabin.w; x++) px(sctx, cabin.x + x, cabin.y + y, y % 3 === 2 ? C.wallDark : C.wall);
      // roof with snow
      const roofH = Math.round(cabin.w / 2.4);
      for (let r = 0; r < roofH; r++) {
        const inset = Math.round(((roofH - r) / roofH) * (cabin.w / 2));
        for (let x = -2 + inset; x < cabin.w + 2 - inset; x++)
          px(sctx, cabin.x + x, cabin.y - roofH + r, r < 2 || r === roofH - 1 ? C.snow : C.redDark);
      }
      // chimney
      px(sctx, cabin.x + cabin.w - 5, cabin.y - roofH - 2, C.wallDark, 3, roofH - 1);
      px(sctx, cabin.x + cabin.w - 5, cabin.y - roofH - 3, C.snow, 3, 1);
      // windows + door + wreath
      px(sctx, cabin.x + 3, cabin.y + 3, C.window, 4, 3);
      px(sctx, cabin.x + cabin.w - 7, cabin.y + 3, C.window, 4, 3);
      const dx = cabin.x + Math.round(cabin.w / 2) - 2;
      px(sctx, dx, cabin.y + cabin.h - 6, C.wallDark, 4, 6);
      for (const [ox, oy] of [[1, 0], [2, 0], [0, 1], [3, 1], [0, 2], [3, 2], [1, 3], [2, 3]] as const)
        px(sctx, dx + ox, cabin.y + cabin.h - 10 + oy, C.green);
      px(sctx, dx + 1, cabin.y + cabin.h - 7, C.red, 2, 1);

      // big decorated tree on the left
      const th = Math.max(22, Math.round(H * 0.28));
      treeX = Math.round(W * 0.16);
      treeBase = groundY + 4;
      treeTop = treeBase - th;
      for (let r = 0; r < th; r++) {
        const tier = r % 7;
        const half = Math.round((r / th) * (th * 0.38)) + Math.round(tier * 0.5);
        for (let i = -half; i <= half; i++) {
          let col = i < -half / 3 ? C.pineLight : C.pine;
          if (tier === 0 && Math.abs(i) >= half - 1) col = C.snow;
          px(sctx, treeX + i, treeTop + r, col);
        }
      }
      px(sctx, treeX - 1, treeBase, C.trunk, 3, 3);
      // presents
      px(sctx, treeX - 9, treeBase - 1, C.red, 5, 4);
      px(sctx, treeX - 7, treeBase - 1, C.gold, 1, 4);
      px(sctx, treeX + 5, treeBase, C.green, 5, 3);
      px(sctx, treeX + 7, treeBase, C.red, 1, 3);
      // ornament spots
      ornaments = [];
      const ornCols = [C.red, C.gold, C.blue, C.white, C.red];
      for (let k = 0; k < Math.round(th * 1.2); k++) {
        const r = 3 + Math.floor(rnd() * (th - 4));
        const half = Math.round((r / th) * (th * 0.38));
        const x = treeX + Math.round((rnd() * 2 - 1) * (half - 1));
        ornaments.push({ x, y: treeTop + r, c: ornCols[k % ornCols.length]!, p: rnd() * 6 });
      }

      // a few nearer pines
      pine(sctx, Math.round(W * 0.05), groundY + 6, 12);
      pine(sctx, Math.round(W * 0.3), groundY + 5, 10);
      pine(sctx, Math.round(W * 0.58), groundY + 5, 13);
      pine(sctx, Math.round(W * 0.92), groundY + 6, 11);

      // train track
      for (let x = 0; x < W; x++) {
        if (x % 3 === 0) px(sctx, x, trackY + 1, C.tie);
        px(sctx, x, trackY, C.rail);
      }

      // candy canes and peppermints along the front of the snow
      {
        const caneY = H - CANE.length - 2;
        if (caneY > trackY + 2) {
          const step = Math.max(18, Math.round(W / 9));
          let k = 0;
          for (let x = Math.round(step / 2); x < W - 6; x += step) {
            if (Math.abs(x - W / 2) < 12) continue; // keep the scroll arrow clear
            for (let r = 0; r < CANE.length; r++)
              for (let i = 0; i < CANE[r]!.length; i++)
                if (CANE[r]![i] === "S")
                  px(sctx, x + i, caneY + r, (i + r) % 4 < 2 ? C.red : C.white);
            // a little snow mound at the base
            px(sctx, x + 2, caneY + CANE.length, C.snow, 5, 1);
            if (k % 2 === 0) {
              const mx = x + 9,
                my = H - 7;
              MINT.forEach((row, ry) =>
                row.split("").forEach((ch, rx) => {
                  const col = ch === "S" ? C.red : ch === "W" ? C.white : ch === "H" ? "#ffd0c8" : null;
                  if (col) px(sctx, mx + rx, my + ry, col);
                }),
              );
            }
            k++;
          }
        }
      }

      // a few winter friends in the open stretches of snow (sparse on purpose)
      friends = [];
      {
        const base = H - 3;
        const step = Math.max(18, Math.round(W / 9));
        const kinds: ("snowman" | "penguins" | "bear" | "yeti")[] =
          W < 160 ? ["snowman", "penguins"] : ["snowman", "penguins", "bear", "yeti"];
        const widths = { snowman: 9, penguins: 12, bear: 14, yeti: 10 };
        const heights = { snowman: SNOWMAN.length, penguins: PENGUIN_A.length, bear: BEAR_A.length, yeti: YETI_A.length };
        // candidate slots sit in the gap right after a cane and its peppermint
        const slots: number[] = [];
        for (let x = Math.round(step / 2); x < W - 6; x += step) slots.push(x + 16);
        const usable = slots.filter((sx) => Math.abs(sx + 6 - W / 2) > 16);
        // spread the kinds across the usable slots, every other slot
        let i = W < 160 ? 1 : 0;
        for (const kind of kinds) {
          const sx = usable[i];
          if (sx === undefined) break;
          if (sx + widths[kind] < W - 2 && sx + widths[kind] < (slots.find((v) => v > sx) ?? W) - 1)
            friends.push({ kind, x: sx, y: base - heights[kind] });
          i += 2;
        }
      }

      // stars
      stars = [];
      for (let k = 0; k < Math.round((W * H) / 180); k++) {
        const y = Math.floor(rnd() * H * 0.5);
        stars.push({ x: Math.floor(rnd() * W), y, p: rnd() * 6 });
      }

      // snowflakes
      flakes = [];
      for (let k = 0; k < Math.round((W * H) / 140); k++)
        flakes.push({ x: rnd() * W, y: rnd() * H, v: 0.08 + rnd() * 0.22, d: rnd() * 6 });
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (rect.width < 1 || rect.height < 1) return;
      CELL = rect.width < 640 ? 4 : 5;
      W = Math.ceil(rect.width / CELL);
      H = Math.ceil(rect.height / CELL);
      canvas!.width = Math.round(rect.width * dpr);
      canvas!.height = Math.round(rect.height * dpr);
      work.width = stat.width = W;
      work.height = stat.height = H;

      // dot mask: dark gaps between round "LEDs"
      const cellPx = CELL * dpr;
      const m = document.createElement("canvas");
      m.width = m.height = Math.max(2, Math.round(cellPx));
      const mctx = m.getContext("2d")!;
      mctx.fillStyle = "#070b26";
      mctx.fillRect(0, 0, m.width, m.height);
      mctx.globalCompositeOperation = "destination-out";
      mctx.beginPath();
      mctx.arc(m.width / 2, m.height / 2, m.width * 0.43, 0, Math.PI * 2);
      mctx.fill();
      dotPattern = ctx!.createPattern(m, "repeat");

      buildStatic();
    }

    function lights(t: number) {
      // three swags of string lights across the top
      const swags = 3;
      const span = W / swags;
      const top = 1;
      const sag = Math.max(3, H * 0.035);
      const cols = [C.red, C.green, C.gold, C.blue];
      let bulb = 0;
      for (let s = 0; s < swags; s++) {
        for (let i = 0; i <= Math.ceil(span); i++) {
          const x = s * span + i;
          const u = (2 * i) / span - 1;
          const y = top + sag * (1 - u * u);
          px(wctx, x, y, "#1c2140");
          if (i % 8 === 4) {
            const col = cols[bulb % cols.length]!;
            const on = Math.sin(t * 2.2 + bulb * 1.7) > -0.35;
            if (on) {
              wctx.globalAlpha = 0.3;
              px(wctx, x - 2, y, col, 7, 6);
              wctx.globalAlpha = 1;
            }
            px(wctx, x, y + 1, on ? col : "#2a2f52", 3, 3);
            bulb++;
          }
        }
      }
    }

    function frame(now: number) {
      if (W <= 0 || H <= 0) return;
      const t = now / 1000;
      wctx.drawImage(stat, 0, 0);

      // twinkling stars
      for (const s of stars) {
        const b = Math.sin(t * 1.6 + s.p);
        if (b > 0.2) px(wctx, s.x, s.y, b > 0.85 ? C.white : "#9fb0ff");
      }

      lights(t);

      // lights wrapped around the hillside letters, chasing
      for (const b of signBulbs) {
        const on = Math.sin(t * 3 - b.p * 0.6) > -0.2;
        if (on) {
          wctx.globalAlpha = 0.28;
          px(wctx, b.x - 1, b.y - 1, b.c, 3, 3);
          wctx.globalAlpha = 1;
          px(wctx, b.x, b.y, b.c);
        }
      }

      // tree ornaments + star
      for (const o of ornaments) if (Math.sin(t * 2.4 + o.p) > -0.2) px(wctx, o.x, o.y, o.c);
      const glow = Math.sin(t * 3) > 0 ? C.gold : C.window;
      px(wctx, treeX, treeTop - 3, glow);
      px(wctx, treeX - 1, treeTop - 2, glow, 3, 1);
      px(wctx, treeX, treeTop - 1, glow);

      // Santa's sleigh crossing the sky, right to left, every ~16s
      const loop = 16;
      const st = (t % loop) / loop;
      const teamW = 4 * 10 + 16;
      const sx = W + 10 - st * (W + teamW + 30);
      const sy = H * 0.19 + Math.sin(t * 2) * 2;
      const legs = Math.floor(t * 6) % 2 === 0 ? DEER_A : DEER_B;
      for (let k = 0; k < 4; k++) {
        const map = { ...SPRITE_COLORS, N: k === 0 ? (Math.sin(t * 8) > 0 ? C.red : C.redDark) : C.deerDark };
        sprite(wctx, legs, sx + k * 10, sy + (k % 2), map);
      }
      for (let x = Math.round(sx + 6); x < sx + 4 * 10 + 2; x++) px(wctx, x, sy + 3, C.gold);
      sprite(wctx, SANTA, sx + 4 * 10 + 2, sy - 4, SPRITE_COLORS);

      // trains take turns crossing left to right
      const train = TRAINS[trainIdx]!;
      const carW = train.cars.reduce((sum, c) => sum + c.rows[0]!.length + 1, 0);
      const trainLen = carW + train.engine[0]!.length;
      if (trainStart === null) trainStart = reduce ? t - (W * 0.45 + trainLen) / train.speed : t;
      const tx = (t - trainStart) * train.speed - trainLen;
      if (tx > W + 4) {
        trainIdx = (trainIdx + 1) % TRAINS.length;
        trainStart = t + 1.5; // short pause between trains
      }
      let cx = tx;
      for (const car of train.cars) {
        sprite(wctx, car.rows, cx, trackY - car.rows.length, { ...SPRITE_COLORS, ...car.map });
        cx += car.rows[0]!.length + 1;
      }
      const ex = cx;
      const ty = trackY - train.engine.length;
      sprite(wctx, train.engine, ex, ty, { ...SPRITE_COLORS, ...train.engineMap });
      // smoke from engine and cabin
      if (train.chimney !== null && tx > -trainLen && tx < W && Math.random() < 0.25)
        smoke.push({ x: ex + train.chimney, y: ty - 1, life: 1 });
      if (Math.random() < 0.1) smoke.push({ x: cabin.x + cabin.w - 4, y: cabin.y - Math.round(cabin.w / 2.4) - 4, life: 1 });
      for (let i = smoke.length - 1; i >= 0; i--) {
        const p = smoke[i]!;
        p.y -= 0.25;
        p.x -= 0.12;
        p.life -= 0.012;
        if (p.life <= 0) smoke.splice(i, 1);
        else {
          wctx.globalAlpha = p.life * 0.8;
          px(wctx, p.x, p.y, C.smoke, p.life > 0.5 ? 2 : 1, p.life > 0.5 ? 2 : 1);
          wctx.globalAlpha = 1;
        }
      }

      // winter friends: penguins waddle, the bear plods, the yeti waves
      const step2 = Math.floor(t * 3) % 2 === 0;
      for (const f of friends) {
        if (f.kind === "snowman") sprite(wctx, SNOWMAN, f.x, f.y, FRIEND_COLORS);
        else if (f.kind === "penguins") {
          sprite(wctx, step2 ? PENGUIN_A : PENGUIN_B, f.x, f.y, FRIEND_COLORS);
          sprite(wctx, step2 ? PENGUIN_B : PENGUIN_A, f.x + 7, f.y + 1, FRIEND_COLORS);
        } else if (f.kind === "bear") sprite(wctx, Math.floor(t * 2) % 2 === 0 ? BEAR_A : BEAR_B, f.x, f.y, FRIEND_COLORS);
        else sprite(wctx, Math.floor(t * 1.5) % 2 === 0 ? YETI_A : YETI_B, f.x, f.y, FRIEND_COLORS);
      }

      // gingerbread man by the cabin, hopping now and then
      {
        const gx = cabin.x + cabin.w + 3;
        const hop = Math.sin(t * 3.2) > 0.85 ? -2 : Math.sin(t * 3.2) > 0.6 ? -1 : 0;
        sprite(wctx, GINGERBREAD, gx, groundY + 3 - GINGERBREAD.length + hop, FRIEND_COLORS);
      }

      // cabin window flicker
      if (Math.sin(t * 5) > 0.7) px(wctx, cabin.x + 4, cabin.y + 4, C.gold, 2, 1);

      // falling snow
      for (const f of flakes) {
        if (!reduce) {
          f.y += f.v;
          f.x += Math.sin(t + f.d) * 0.08;
          if (f.y > H) {
            f.y = -1;
            f.x = Math.random() * W;
          }
        }
        px(wctx, f.x, f.y, C.white);
      }

      // scale the grid up and lay the dot mask over it
      ctx!.imageSmoothingEnabled = false;
      ctx!.drawImage(work, 0, 0, W * CELL * dpr, H * CELL * dpr);
      if (dotPattern) {
        ctx!.fillStyle = dotPattern;
        ctx!.fillRect(0, 0, canvas!.width, canvas!.height);
      }
    }

    let raf = 0;
    let last = 0;
    let visible = true;
    const loopFn = (now: number) => {
      raf = requestAnimationFrame(loopFn);
      if (!visible || now - last < 1000 / 30) return;
      last = now;
      frame(now);
    };

    resize();
    if (reduce) frame(4000);
    else raf = requestAnimationFrame(loopFn);

    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
    });
    io.observe(canvas);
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
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

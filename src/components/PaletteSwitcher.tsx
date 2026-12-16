import { useEffect, useState } from "react";

/*
  Preview-only control for trying color palettes.
  Set SHOW_SWITCHER to false (or delete this component) once a palette is picked,
  and set that palette as the default in globals.css.
*/
const SHOW_SWITCHER = true;

const palettes = [
  { id: "espresso", label: "Espresso", swatch: ["#17110d", "#d19a5e"] },
  { id: "terracotta", label: "Terracotta", swatch: ["#1a1411", "#c96f48"] },
  { id: "sand", label: "Sand", swatch: ["#f4ede2", "#8a5a2f"] },
];

export default function PaletteSwitcher() {
  const [active, setActive] = useState("espresso");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved =
        new URLSearchParams(window.location.search).get("palette") ??
        window.localStorage.getItem("palette");
    } catch {
      /* storage unavailable */
    }
    if (saved && palettes.some((p) => p.id === saved)) apply(saved);
  }, []);

  function apply(id: string) {
    document.documentElement.setAttribute("data-palette", id);
    setActive(id);
    try {
      window.localStorage.setItem("palette", id);
    } catch {
      /* storage unavailable */
    }
  }

  if (!SHOW_SWITCHER) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center xl:bottom-auto xl:left-auto xl:right-6 xl:top-24 xl:translate-x-0 gap-1 rounded-full border bg-card/90 p-1 shadow-lg backdrop-blur">
      <span className="hidden px-2 text-xs text-muted-foreground sm:inline">
        Palette
      </span>
      {palettes.map((p) => (
        <button
          key={p.id}
          onClick={() => apply(p.id)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition ${
            active === p.id
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span
            className="h-3 w-3 rounded-full border border-white/20"
            style={{
              background: `linear-gradient(135deg, ${p.swatch[0]} 50%, ${p.swatch[1]} 50%)`,
            }}
          />
          {p.label}
        </button>
      ))}
    </div>
  );
}

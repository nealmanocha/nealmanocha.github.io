// Site theme switch. Change the word below to change the whole look.
//   "atlanta"   = pixel Atlanta skyline at dusk
//   "christmas" = pixel winter scene, snow, lights, red and green
//   "classic"   = the original terracotta site
export type Theme = "atlanta" | "christmas" | "classic";

export const THEME = "atlanta" as Theme;

export const CHRISTMAS = THEME === "christmas";
export const ATLANTA = THEME === "atlanta";
export const PIXEL = CHRISTMAS || ATLANTA;

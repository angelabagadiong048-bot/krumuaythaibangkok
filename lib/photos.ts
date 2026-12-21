// Photo slots used around the site. Put a JPG with the slot's name in /public/photos/
// (for example /public/photos/hero.jpg) and it appears automatically, in black & white.
// `from` = the Kru Muay Thai Phuket photo suggested for that slot until Bangkok has its own.
export const photoSlots = {
  hero: { from: "train-spar-kick.jpg (Phuket site) — landscape action shot" },
  fight: { from: "train-spar-teep.jpg" },
  stay: { from: "gallery-floor.jpg" },
  train: { from: "train-pad.jpg" },
  wai: { from: "train-wai.jpg" },
  ring: { from: "gallery-ring-overhead.jpg" },
  bags: { from: "kru-gym-bags.jpg" },
  wraps: { from: "train-wraps.jpg" },
  corner: { from: "gallery-ring-corner.jpg" },
  kru: { from: "kru-maew-portrait.jpg" },
  knee: { from: "train-spar-knee.jpg" },
  rope: { from: "train-skip-ring.jpg" },
  dorm: { from: "AI concept render — replace with real photo after construction" },
  twin: { from: "AI concept render" },
  private: { from: "AI concept render" },
  messhall: { from: "AI concept render" },
  garden: { from: "AI concept render" },
  phuket: { from: "gallery-front.jpg — shown in full colour, it is the Phuket gym itself" },
} as const;
export type PhotoSlot = keyof typeof photoSlots;

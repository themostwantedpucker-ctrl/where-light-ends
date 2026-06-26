/**
 * Ocean zone configuration for Where Light Ends.
 *
 * Linear scroll mapping: 1 meter of ocean depth = 1vh of scroll.
 * Total scroll height = 11,000vh (one vh per meter of depth).
 *
 * This gives the hadal zone a massive amount of scrolling, conveying
 * just how impossibly deep the ocean really is.
 */

export interface OceanZone {
  id: string;
  name: string;
  subtitle: string;
  minDepth: number; // meters
  maxDepth: number; // meters
  description: string;
  color: string; // CSS color for the zone background at its midpoint
  temperatureRange: string;
  pressureRange: string;
  lightLevel: string;
}

export const OCEAN_ZONES: OceanZone[] = [
  {
    id: "epipelagic",
    name: "The Sunlight Zone",
    subtitle: "Epipelagic Zone",
    minDepth: 0,
    maxDepth: 200,
    description:
      "The sunlit upper ocean where photosynthesis powers an entire food web. This narrow band holds the vast majority of all marine life.",
    color: "#0891b2",
    temperatureRange: "20°C to 25°C",
    pressureRange: "1 to 20 atm",
    lightLevel: "Full sunlight to dim blue",
  },
  {
    id: "mesopelagic",
    name: "The Twilight Zone",
    subtitle: "Mesopelagic Zone",
    minDepth: 200,
    maxDepth: 1000,
    description:
      "A transitional world of fading blue light where the ocean's greatest daily migration occurs. Bioluminescence replaces sunlight.",
    color: "#0c4a6e",
    temperatureRange: "5°C to 15°C",
    pressureRange: "20 to 100 atm",
    lightLevel: "Faint to absent sunlight",
  },
  {
    id: "bathypelagic",
    name: "The Midnight Zone",
    subtitle: "Bathypelagic Zone",
    minDepth: 1000,
    maxDepth: 4000,
    description:
      "Pitch-black and cold. The only light here comes from the creatures themselves. Bizarre adaptations dominate this alien landscape.",
    color: "#0f172a",
    temperatureRange: "2°C to 4°C",
    pressureRange: "100 to 400 atm",
    lightLevel: "No sunlight — bioluminescence only",
  },
  {
    id: "abyssopelagic",
    name: "The Abyss",
    subtitle: "Abyssopelagic Zone",
    minDepth: 4000,
    maxDepth: 6000,
    description:
      "The abyssal plains — vast, flat deserts of mud extending across the ocean floor. Life here is sparse, slow, and ancient.",
    color: "#020617",
    temperatureRange: "1°C to 2°C",
    pressureRange: "400 to 600 atm",
    lightLevel: "Absolute darkness",
  },
  {
    id: "hadalpelagic",
    name: "The Trenches",
    subtitle: "Hadalpelagic Zone",
    minDepth: 6000,
    maxDepth: 11000,
    description:
      "The deepest places on Earth. Crushing pressure and perpetual darkness. Only the most specialized organisms survive here.",
    color: "#000000",
    temperatureRange: "1°C to 4°C",
    pressureRange: "600 to 1,100 atm",
    lightLevel: "Absolute darkness",
  },
];

/** Maximum depth in meters for the full experience */
export const MAX_DEPTH = 11000;

/** Depth markers shown in the left-side indicator */
export const DEPTH_MARKERS = [0, 200, 500, 1000, 2000, 4000, 6000, 8000, 10000, 11000];

/**
 * Get the current ocean zone for a given depth in meters.
 */
export function getZoneForDepth(depthMeters: number): OceanZone {
  for (let i = OCEAN_ZONES.length - 1; i >= 0; i--) {
    if (depthMeters >= OCEAN_ZONES[i].minDepth) {
      return OCEAN_ZONES[i];
    }
  }
  return OCEAN_ZONES[0];
}

/**
 * Calculate water pressure in atmospheres for a given depth.
 * Approximately 1 atm per 10 meters of seawater.
 */
export function getPressureAtm(depthMeters: number): number {
  return 1 + depthMeters / 10.3;
}

/**
 * Estimate water temperature at a given depth (simplified model).
 * Surface ~25°C, thermocline drops rapidly, deep ocean ~1-4°C.
 */
export function getTemperature(depthMeters: number): number {
  if (depthMeters <= 0) return 25;
  if (depthMeters <= 200) return 25 - (depthMeters / 200) * 10; // 25→15
  if (depthMeters <= 1000) return 15 - ((depthMeters - 200) / 800) * 11; // 15→4
  return Math.max(1, 4 - ((depthMeters - 1000) / 10000) * 3); // 4→~1
}

/**
 * Get a CSS background color for the given depth.
 * Interpolates through the ocean color gradient.
 */
export function getDepthColor(depthMeters: number): string {
  if (depthMeters <= 0) return "rgb(8, 145, 178)";       // Bright cyan
  if (depthMeters <= 50) return "rgb(6, 125, 158)";
  if (depthMeters <= 100) return "rgb(14, 116, 144)";     // Deeper teal
  if (depthMeters <= 200) return "rgb(12, 74, 110)";      // Twilight begins
  if (depthMeters <= 500) return "rgb(15, 23, 42)";       // Dark navy
  if (depthMeters <= 1000) return "rgb(8, 15, 30)";
  if (depthMeters <= 2000) return "rgb(4, 10, 20)";
  if (depthMeters <= 4000) return "rgb(2, 6, 15)";
  return "rgb(0, 0, 0)";                                   // Absolute black
}

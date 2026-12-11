export type MediaImage = {
  /** Path prefix without the width suffix, e.g. "/images/aegis-core". */
  base: string;
  alt: string;
  width: number;
  height: number;
  /** Available widths, used to build the responsive srcset. */
  widths: number[];
  caption?: string;
};

/**
 * Responsive WebP derivatives generated from the source artwork in temp_data/.
 * Captions are intentionally explicit where an image is concept artwork rather
 * than a photograph of real work or people.
 */
export const media = {
  brandBoard: {
    base: "/images/brand-board",
    alt: "ANIMEPHILIAC Aegis Core identity board showing horizontal, stacked and monochrome logo lockups.",
    width: 1536,
    height: 1024,
    widths: [480, 960, 1536],
    caption:
      "Aegis Core identity concept — emblem, wordmark, colour palette and typography.",
  },
  aegisCore: {
    base: "/images/aegis-core",
    alt: "Concept image of a faceted hexagonal core with emerald connections radiating outwards.",
    width: 1344,
    height: 756,
    widths: [480, 960, 1344],
    caption: "Concept imagery for the Aegis Core identity.",
  },
  engineeringTeam: {
    base: "/images/engineering-team",
    alt: "Concept image of engineers collaborating around a workbench in a workshop.",
    width: 1344,
    height: 756,
    widths: [480, 960, 1344],
    caption: "Concept imagery — not a photograph of the ANIMEPHILIAC team.",
  },
  industrialRobot: {
    base: "/images/industrial-robot",
    alt: "Concept image of an autonomous mobile robot inside an industrial facility.",
    width: 1344,
    height: 756,
    widths: [480, 960, 1344],
    caption: "Concept imagery — illustrative industrial context.",
  },
  roboticLine: {
    base: "/images/robotic-line",
    alt: "Concept image of robotic arms working along a production line in a factory.",
    width: 1344,
    height: 756,
    widths: [480, 960, 1344],
    caption: "Concept imagery — illustrative industrial context.",
  },
  dataCentre: {
    base: "/images/data-centre",
    alt: "Concept image of a server corridor with rows of racks in a data centre.",
    width: 1344,
    height: 756,
    widths: [480, 960, 1344],
    caption: "Concept imagery — illustrative infrastructure context.",
  },
} satisfies Record<string, MediaImage>;

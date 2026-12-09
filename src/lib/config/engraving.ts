export const ENGRAVING_FONT_IDS = [
  "great-vibes",
  "parisienne",
  "allura",
  "dancing-script",
  "sacramento",
  "italianno",
  "alex-brush",
  "playfair-display",
  "cormorant-garamond",
  "libre-baskerville",
  "lora",
  "eb-garamond",
  "amiri",
  "noto-sans-javanese",
  "noto-serif-balinese",
  "noto-sans-sundanese",
  "noto-serif-thai",
  "noto-serif-devanagari",
  "noto-serif-sc",
  "noto-serif-jp",
  "noto-serif-kr",
] as const;

export type EngravingFontId = (typeof ENGRAVING_FONT_IDS)[number];

export type EngravingFontGroup =
  | "Script Romantis"
  | "Serif"
  | "Arab"
  | "Aksara Nusantara"
  | "Asia";

export const engravingFontGroups: EngravingFontGroup[] = [
  "Script Romantis",
  "Serif",
  "Arab",
  "Aksara Nusantara",
  "Asia",
];

export const engravingFonts: Array<{
  id: EngravingFontId;
  label: string;
  variable: string;
  group: EngravingFontGroup;
}> = [
  {
    id: "great-vibes",
    label: "Great Vibes",
    variable: "--font-great-vibes",
    group: "Script Romantis",
  },
  {
    id: "parisienne",
    label: "Parisienne",
    variable: "--font-parisienne",
    group: "Script Romantis",
  },
  {
    id: "allura",
    label: "Allura",
    variable: "--font-allura",
    group: "Script Romantis",
  },
  {
    id: "dancing-script",
    label: "Dancing Script",
    variable: "--font-dancing-script",
    group: "Script Romantis",
  },
  {
    id: "sacramento",
    label: "Sacramento",
    variable: "--font-sacramento",
    group: "Script Romantis",
  },
  {
    id: "italianno",
    label: "Italianno",
    variable: "--font-italianno",
    group: "Script Romantis",
  },
  {
    id: "alex-brush",
    label: "Alex Brush",
    variable: "--font-alex-brush",
    group: "Script Romantis",
  },
  {
    id: "playfair-display",
    label: "Playfair Display",
    variable: "--font-playfair-display",
    group: "Serif",
  },
  {
    id: "cormorant-garamond",
    label: "Cormorant Garamond",
    variable: "--font-cormorant-garamond",
    group: "Serif",
  },
  {
    id: "libre-baskerville",
    label: "Libre Baskerville",
    variable: "--font-libre-baskerville",
    group: "Serif",
  },
  {
    id: "lora",
    label: "Lora",
    variable: "--font-lora",
    group: "Serif",
  },
  {
    id: "eb-garamond",
    label: "EB Garamond",
    variable: "--font-eb-garamond",
    group: "Serif",
  },
  {
    id: "amiri",
    label: "Amiri (Arab)",
    variable: "--font-amiri",
    group: "Arab",
  },
  {
    id: "noto-sans-javanese",
    label: "Noto Sans Jawa",
    variable: "--font-noto-sans-javanese",
    group: "Aksara Nusantara",
  },
  {
    id: "noto-serif-balinese",
    label: "Noto Serif Bali",
    variable: "--font-noto-serif-balinese",
    group: "Aksara Nusantara",
  },
  {
    id: "noto-sans-sundanese",
    label: "Noto Sans Sunda",
    variable: "--font-noto-sans-sundanese",
    group: "Aksara Nusantara",
  },
  {
    id: "noto-serif-thai",
    label: "Noto Serif Thai",
    variable: "--font-noto-serif-thai",
    group: "Asia",
  },
  {
    id: "noto-serif-devanagari",
    label: "Noto Serif Devanagari",
    variable: "--font-noto-serif-devanagari",
    group: "Asia",
  },
  {
    id: "noto-serif-sc",
    label: "Noto Serif Mandarin",
    variable: "--font-noto-serif-sc",
    group: "Asia",
  },
  {
    id: "noto-serif-jp",
    label: "Noto Serif Jepang",
    variable: "--font-noto-serif-jp",
    group: "Asia",
  },
  {
    id: "noto-serif-kr",
    label: "Noto Serif Korea",
    variable: "--font-noto-serif-kr",
    group: "Asia",
  },
];

export function getEngravingFont(id: EngravingFontId) {
  return engravingFonts.find((font) => font.id === id) ?? engravingFonts[0];
}

export const ENGRAVING_MAX_LAYERS = 5;
export const ENGRAVING_MAX_CHARS = 60;
export const ENGRAVING_MIN_SIZE = 14;
export const ENGRAVING_MAX_SIZE = 48;
export const ENGRAVING_DEFAULT_SIZE = 28;
export const ENGRAVING_DEFAULT_FONT: EngravingFontId = "great-vibes";
export const ENGRAVING_DESIGN_WIDTH = 480;

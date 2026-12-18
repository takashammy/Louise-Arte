export const ROOMS = [
  { id: "entry", label: "Entry" },
  { id: "living", label: "Living" },
  { id: "study", label: "Study" },
  { id: "bedroom", label: "Bedroom" },
  { id: "dining", label: "Dining" },
] as const;

export const DIRECTIONS = [
  "North",
  "Northeast",
  "East",
  "Southeast",
  "South",
  "Southwest",
  "West",
  "Northwest",
] as const;

export const INTENTIONS = [
  "Flow",
  "Quiet",
  "Warmth",
  "Clarity",
  "Abundance",
  "Renewal",
  "A beginning",
] as const;

export const SCALES = [
  { id: "scroll", label: "Scroll", size: "40 × 60 cm", note: "A desk, a narrow hall, a bedside." },
  { id: "panel", label: "Panel", size: "60 × 90 cm", note: "One wall in a city flat." },
  { id: "hanging", label: "Hanging", size: "80 × 120 cm", note: "The quiet center of a room." },
] as const;

export const SURFACES = [
  { id: "resin", label: "Stones in resin" },
  { id: "ground", label: "Painted ground only" },
] as const;

export const STATUSES = [
  { id: "open", label: "Open" },
  { id: "quoted", label: "Quoted" },
  { id: "accepted", label: "Accepted" },
  { id: "in_progress", label: "In progress" },
  { id: "delivered", label: "Delivered" },
  { id: "declined", label: "Declined" },
] as const;

export type Work = {
  slug: string;
  title: string;
  titleZh: string;
  excerpt: string;
  body: string;
  element: string;
  room: string;
  intention: string;
  availability: "original" | "commission";
  medium: string;
  year: number;
  gemstones: string;
  placementTitle: string;
  placementNote: string;
  image: string;
  published: boolean;
  archived: boolean;
  sortOrder: number;
  studioNotes: string;
};

export type Order = {
  id: string;
  createdAt: string;
  name: string;
  whatsapp: string;
  requirements: string;
  pieceSlug: string;
  element: string;
  direction: string;
  intention: string;
  scale: string;
  surface: string;
  bazi: string;
  status: string;
  studioNotes: string;
};

export function availabilityLabel(availability: string): string {
  return availability === "original" ? "Original in the studio" : "Commission a variation";
}

// SEED array of 8 works (crane-first-light, lotus-gate, morning-current, bamboo-veil, twin-carp, hearth-orchard, mountain-quiet, phoenix-dew)
// Full seed and helpers in workspace source.

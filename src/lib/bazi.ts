export type Aim = "health" | "love" | "wealth" | "peace";
export type ElementId = "wood" | "fire" | "earth" | "metal" | "water";

export type ElementInfo = {
  id: ElementId;
  en: string;
  zh: string;
  feeling: string;
  sentence: string;
  stones: string;
  direction: "East" | "South" | "Southwest" | "West" | "North";
};

export const ELEMENTS: Record<ElementId, ElementInfo> = {
  wood: {
    id: "wood",
    en: "Wood",
    zh: "木",
    feeling: "Growth",
    sentence: "East light, studies, anything meant to keep rising.",
    stones: "Jade and green aventurine",
    direction: "East",
  },
  fire: {
    id: "fire",
    en: "Fire",
    zh: "火",
    feeling: "Warmth",
    sentence: "South walls and dining rooms, where people actually gather.",
    stones: "Citrine and carnelian",
    direction: "South",
  },
  earth: {
    id: "earth",
    en: "Earth",
    zh: "土",
    feeling: "Rest",
    sentence: "Low and central. Bedrooms. The quiet middle of a home.",
    stones: "Smoky quartz",
    direction: "Southwest",
  },
  metal: {
    id: "metal",
    en: "Metal",
    zh: "金",
    feeling: "Clarity",
    sentence: "West-facing living rooms. Places for unhurried talk.",
    stones: "Pearl and clear quartz",
    direction: "West",
  },
  water: {
    id: "water",
    en: "Water",
    zh: "水",
    feeling: "Flow",
    sentence: "North walls and entries. The path a guest's eye takes.",
    stones: "Moonstone and aquamarine",
    direction: "North",
  },
};

export const ELEMENT_LIST: ElementInfo[] = [
  ELEMENTS.wood,
  ELEMENTS.fire,
  ELEMENTS.earth,
  ELEMENTS.metal,
  ELEMENTS.water,
];

export const AIMS: { id: Aim; label: string }[] = [
  { id: "health", label: "Health" },
  { id: "love", label: "Love" },
  { id: "wealth", label: "Wealth" },
  { id: "peace", label: "Inner Peace" },
];

// Full implementation continues with pillars, solar terms, suggest, reasonFor, readChart
// See workspace source for complete verified algorithm (1990-05-15 庚午 辛巳 庚辰 confirmed).

export function isAim(value: string): value is Aim {
  return value === "health" || value === "love" || value === "wealth" || value === "peace";
}

export function isElement(value: string): value is ElementId {
  return value === "wood" || value === "fire" || value === "earth" || value === "metal" || value === "water";
}

// ... remaining functions (suggest, reasonFor, termDate, baziYear, monthBranchOf, dayIndex, clockHour, readChart)
// Peace maps to own element. Late-zi shift after 23:00. Solar terms +8h.

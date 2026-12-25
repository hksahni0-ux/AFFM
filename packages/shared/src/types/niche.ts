export const NICHES = [
  "FINANCE",
  "HEALTH",
  "BEAUTY",
  "SAAS",
  "HOME_IMPROVEMENT",
  "TRAVEL",
  "DATING",
  "BABY_CARE",
  "SPIRITUAL",
] as const;

export type Niche = (typeof NICHES)[number];

// Priority weights agreed on for content/offer allocation, out of 100.
export const NICHE_PRIORITY_WEIGHT: Record<Niche, number> = {
  FINANCE: 22,
  HEALTH: 19,
  BEAUTY: 16,
  SAAS: 15,
  HOME_IMPROVEMENT: 9,
  TRAVEL: 8,
  DATING: 6,
  BABY_CARE: 4,
  SPIRITUAL: 1,
};

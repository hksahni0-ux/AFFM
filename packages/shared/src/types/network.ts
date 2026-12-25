export const NETWORKS = [
  "IMPACT",
  "CJ_AFFILIATE",
  "RAKUTEN",
  "AWIN",
  "FLEXOFFERS",
  "PARTNERSTACK",
  "CLICKBANK",
  "AMAZON_ASSOCIATES",
  "VCOMMISSION",
  "CUELINKS",
] as const;

export type Network = (typeof NETWORKS)[number];

export type NetworkTier = 1 | 2 | 3;

export const NETWORK_TIER: Record<Network, NetworkTier> = {
  IMPACT: 1,
  CJ_AFFILIATE: 1,
  RAKUTEN: 1,
  AWIN: 1,
  FLEXOFFERS: 1,
  PARTNERSTACK: 2,
  CLICKBANK: 2,
  AMAZON_ASSOCIATES: 2,
  VCOMMISSION: 3,
  CUELINKS: 3,
};

// Tier 3 networks are on hold and should be excluded from active sync jobs
// until explicitly enabled for a tenant.
export const NETWORKS_ON_HOLD: Network[] = ["VCOMMISSION", "CUELINKS"];

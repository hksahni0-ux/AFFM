import type { Niche } from "./niche";
import type { Network } from "./network";
import type { Channel, ContentStatus, CommissionStatus } from "./content";

export interface Tenant {
  id: string;
  name: string;
  createdAt: string;
}

export interface NetworkCredential {
  id: string;
  tenantId: string;
  network: Network;
  accountId: string | null;
  apiKey: string;
  apiSecret: string | null;
  isActive: boolean;
}

export interface Offer {
  id: string;
  tenantId: string;
  network: Network;
  niche: Niche;
  externalId: string;
  title: string;
  destinationUrl: string;
  price: number | null;
  currency: string | null;
  imageUrl: string | null;
  lastCheckedAt: string | null;
}

export interface AffiliateLink {
  id: string;
  tenantId: string;
  offerId: string;
  slug: string;
  destinationUrl: string;
  createdAt: string;
}

export interface ClickEvent {
  id: string;
  linkId: string;
  tenantId: string;
  occurredAt: string;
  country: string | null;
}

export interface Commission {
  id: string;
  tenantId: string;
  linkId: string | null;
  network: Network;
  amount: number;
  currency: string;
  status: CommissionStatus;
  occurredAt: string;
}

export interface ContentPiece {
  id: string;
  tenantId: string;
  niche: Niche;
  channel: Channel;
  title: string;
  body: string;
  status: ContentStatus;
  offerId: string | null;
  publishedAt: string | null;
}

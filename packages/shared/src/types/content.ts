export const CHANNELS = ["BLOG", "PINTEREST", "EMAIL", "TIKTOK", "INSTAGRAM"] as const;
export type Channel = (typeof CHANNELS)[number];

export const CONTENT_STATUSES = ["DRAFT", "SCHEDULED", "PUBLISHED", "FAILED"] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];

export const COMMISSION_STATUSES = ["PENDING", "APPROVED", "PAID", "REVERSED"] as const;
export type CommissionStatus = (typeof COMMISSION_STATUSES)[number];

import { Controller, Get, Query } from "@nestjs/common";
import { StatsService } from "./stats.service";

// No per-user auth yet (single internal tenant) — tenantId is passed
// explicitly so every query path is already tenant-scoped for when
// multi-tenant auth (Clerk) is wired in.
@Controller("stats")
export class StatsController {
  constructor(private readonly stats: StatsService) {}

  @Get("overview")
  overview(@Query("tenantId") tenantId: string) {
    return this.stats.overview(tenantId);
  }

  @Get("by-niche")
  byNiche(@Query("tenantId") tenantId: string) {
    return this.stats.byNiche(tenantId);
  }
}

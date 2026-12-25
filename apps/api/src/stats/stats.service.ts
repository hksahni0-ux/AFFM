import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class StatsService {
  constructor(private readonly prisma: PrismaService) {}

  async overview(tenantId: string) {
    const [offerCount, linkCount, clickCount, commissions] = await Promise.all([
      this.prisma.offer.count({ where: { tenantId } }),
      this.prisma.affiliateLink.count({ where: { tenantId } }),
      this.prisma.clickEvent.count({ where: { tenantId } }),
      this.prisma.commission.groupBy({
        by: ["status"],
        where: { tenantId },
        _sum: { amount: true },
      }),
    ]);

    return {
      offerCount,
      linkCount,
      clickCount,
      commissionsByStatus: commissions.map((c) => ({
        status: c.status,
        total: c._sum.amount ?? 0,
      })),
    };
  }

  async byNiche(tenantId: string) {
    return this.prisma.offer.groupBy({
      by: ["niche"],
      where: { tenantId },
      _count: { _all: true },
    });
  }
}

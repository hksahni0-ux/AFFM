import { Injectable } from "@nestjs/common";
import { Network, Niche } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";

export interface CreateOfferInput {
  tenantId: string;
  network: Network;
  niche: Niche;
  externalId: string;
  title: string;
  destinationUrl: string;
  price?: number;
  currency?: string;
  imageUrl?: string;
}

@Injectable()
export class OffersService {
  constructor(private readonly prisma: PrismaService) {}

  create(input: CreateOfferInput) {
    return this.prisma.offer.create({ data: input });
  }

  listForTenant(tenantId: string) {
    return this.prisma.offer.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
    });
  }
}

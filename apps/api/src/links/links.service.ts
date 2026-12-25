import { Injectable, NotFoundException } from "@nestjs/common";
import { randomBytes } from "crypto";
import { PrismaService } from "../prisma/prisma.service";

export interface CreateLinkInput {
  tenantId: string;
  offerId: string;
  slug?: string;
}

@Injectable()
export class LinksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateLinkInput) {
    const offer = await this.prisma.offer.findFirst({
      where: { id: input.offerId, tenantId: input.tenantId },
    });
    if (!offer) {
      throw new NotFoundException(`No offer ${input.offerId} for this tenant`);
    }

    const slug = input.slug ?? randomBytes(4).toString("hex");

    return this.prisma.affiliateLink.create({
      data: {
        tenantId: input.tenantId,
        offerId: offer.id,
        slug,
        destinationUrl: offer.destinationUrl,
      },
    });
  }

  listForTenant(tenantId: string) {
    return this.prisma.affiliateLink.findMany({
      where: { tenantId },
      include: { offer: true },
      orderBy: { createdAt: "desc" },
    });
  }
}

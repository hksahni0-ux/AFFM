import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class TenantsService {
  constructor(private readonly prisma: PrismaService) {}

  async resolveByClerkOrgId(clerkOrgId: string) {
    const tenant = await this.prisma.tenant.findUnique({
      where: { clerkOrgId },
      select: { id: true, name: true, clerkOrgId: true },
    });

    if (!tenant) {
      throw new NotFoundException(
        `No tenant is linked to Clerk organization ${clerkOrgId} yet`,
      );
    }

    return tenant;
  }
}

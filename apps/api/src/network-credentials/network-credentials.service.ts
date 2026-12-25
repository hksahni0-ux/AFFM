import { Injectable } from "@nestjs/common";
import { Network } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";

export interface UpsertCredentialInput {
  tenantId: string;
  network: Network;
  accountId?: string;
  apiKey?: string;
  apiSecret?: string;
}

@Injectable()
export class NetworkCredentialsService {
  constructor(private readonly prisma: PrismaService) {}

  // TODO: encrypt apiKey/apiSecret at rest before this reaches the DB.
  upsert(input: UpsertCredentialInput) {
    return this.prisma.networkCredential.upsert({
      where: { tenantId_network: { tenantId: input.tenantId, network: input.network } },
      create: input,
      update: {
        accountId: input.accountId,
        apiKey: input.apiKey,
        apiSecret: input.apiSecret,
        isActive: true,
      },
    });
  }

  listForTenant(tenantId: string) {
    return this.prisma.networkCredential.findMany({
      where: { tenantId },
      select: {
        id: true,
        network: true,
        accountId: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  deactivate(id: string) {
    return this.prisma.networkCredential.update({
      where: { id },
      data: { isActive: false },
    });
  }
}

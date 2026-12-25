import { Body, Controller, Delete, Get, Param, Post, Query } from "@nestjs/common";
import { Network } from "@prisma/client";
import { NetworkCredentialsService } from "./network-credentials.service";

class UpsertCredentialDto {
  tenantId!: string;
  network!: Network;
  accountId?: string;
  apiKey?: string;
  apiSecret?: string;
}

@Controller("network-credentials")
export class NetworkCredentialsController {
  constructor(private readonly service: NetworkCredentialsService) {}

  @Get()
  list(@Query("tenantId") tenantId: string) {
    return this.service.listForTenant(tenantId);
  }

  @Post()
  upsert(@Body() dto: UpsertCredentialDto) {
    return this.service.upsert(dto);
  }

  @Delete(":id")
  deactivate(@Param("id") id: string) {
    return this.service.deactivate(id);
  }
}

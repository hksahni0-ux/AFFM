import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { LinksService } from "./links.service";

class CreateLinkDto {
  tenantId!: string;
  offerId!: string;
  slug?: string;
}

@Controller("links")
export class LinksController {
  constructor(private readonly links: LinksService) {}

  @Get()
  list(@Query("tenantId") tenantId: string) {
    return this.links.listForTenant(tenantId);
  }

  @Post()
  create(@Body() dto: CreateLinkDto) {
    return this.links.create(dto);
  }
}

import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { Network, Niche } from "@prisma/client";
import { OffersService } from "./offers.service";

class CreateOfferDto {
  tenantId!: string;
  network!: Network;
  niche!: Niche;
  externalId!: string;
  title!: string;
  destinationUrl!: string;
  price?: number;
  currency?: string;
  imageUrl?: string;
}

@Controller("offers")
export class OffersController {
  constructor(private readonly offers: OffersService) {}

  @Get()
  list(@Query("tenantId") tenantId: string) {
    return this.offers.listForTenant(tenantId);
  }

  @Post()
  create(@Body() dto: CreateOfferDto) {
    return this.offers.create(dto);
  }
}

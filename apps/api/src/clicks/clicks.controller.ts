import { Body, Controller, Headers, Post, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

class RecordClickDto {
  linkId!: string;
  tenantId!: string;
  country?: string;
  userAgent?: string;
}

// Called by the Cloudflare redirect worker on every click. Authenticated
// with a shared internal token rather than Clerk, since the caller is a
// worker, not a logged-in user.
@Controller("clicks")
export class ClicksController {
  constructor(private readonly prisma: PrismaService) {}

  @Post()
  create(@Headers("authorization") auth: string | undefined, @Body() dto: RecordClickDto) {
    const expected = `Bearer ${process.env.API_INTERNAL_TOKEN ?? ""}`;
    if (!process.env.API_INTERNAL_TOKEN || auth !== expected) {
      throw new UnauthorizedException();
    }

    return this.prisma.clickEvent.create({
      data: {
        linkId: dto.linkId,
        tenantId: dto.tenantId,
        country: dto.country,
        userAgent: dto.userAgent,
      },
    });
  }
}

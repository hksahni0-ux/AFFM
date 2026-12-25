import { Controller, Get, Query } from "@nestjs/common";
import { TenantsService } from "./tenants.service";

@Controller("tenants")
export class TenantsController {
  constructor(private readonly tenants: TenantsService) {}

  @Get("resolve")
  resolve(@Query("clerkOrgId") clerkOrgId: string) {
    return this.tenants.resolveByClerkOrgId(clerkOrgId);
  }
}

import { Module } from "@nestjs/common";
import { ScheduleModule } from "@nestjs/schedule";
import { AppController } from "./app.controller";
import { PrismaModule } from "./prisma/prisma.module";
import { StatsModule } from "./stats/stats.module";
import { NetworkCredentialsModule } from "./network-credentials/network-credentials.module";
import { ClicksModule } from "./clicks/clicks.module";
import { TenantsModule } from "./tenants/tenants.module";
import { OffersModule } from "./offers/offers.module";
import { LinksModule } from "./links/links.module";

@Module({
  imports: [
    ScheduleModule.forRoot(),
    PrismaModule,
    StatsModule,
    NetworkCredentialsModule,
    ClicksModule,
    TenantsModule,
    OffersModule,
    LinksModule,
  ],
  controllers: [AppController],
})
export class AppModule {}

import { Module } from "@nestjs/common";
import { NetworkCredentialsController } from "./network-credentials.controller";
import { NetworkCredentialsService } from "./network-credentials.service";

@Module({
  controllers: [NetworkCredentialsController],
  providers: [NetworkCredentialsService],
})
export class NetworkCredentialsModule {}

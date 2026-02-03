import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module.js";
import { ProfilesModule } from "./profiles/profiles.module.js";
import { WorkspacesModule } from "./workspaces/workspaces.module.js";

@Module({
  imports: [AuthModule, ProfilesModule, WorkspacesModule],
})
export class AppModule {}

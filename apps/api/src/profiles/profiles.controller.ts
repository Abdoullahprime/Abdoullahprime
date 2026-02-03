import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { ProfilesService } from "./profiles.service.js";

@Controller("profiles")
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get(":userId")
  getProfile(@Param("userId") userId: string) {
    return this.profilesService.getProfile(userId);
  }

  @Patch(":userId")
  updateProfile(@Param("userId") userId: string, @Body() body: Record<string, unknown>) {
    return this.profilesService.updateProfile(userId, body);
  }

  @Post(":userId/links")
  addLink(@Param("userId") userId: string, @Body() body: Record<string, unknown>) {
    return this.profilesService.addLink(userId, body);
  }

  @Delete(":userId/links/:linkId")
  removeLink(@Param("userId") userId: string, @Param("linkId") linkId: string) {
    return this.profilesService.removeLink(userId, linkId);
  }

  @Post(":userId/skills")
  addSkill(@Param("userId") userId: string, @Body() body: Record<string, unknown>) {
    return this.profilesService.addSkill(userId, body);
  }

  @Delete(":userId/skills/:skillId")
  removeSkill(@Param("userId") userId: string, @Param("skillId") skillId: string) {
    return this.profilesService.removeSkill(userId, skillId);
  }

  @Post(":userId/educations")
  addEducation(@Param("userId") userId: string, @Body() body: Record<string, unknown>) {
    return this.profilesService.addEducation(userId, body);
  }

  @Delete(":userId/educations/:educationId")
  removeEducation(
    @Param("userId") userId: string,
    @Param("educationId") educationId: string
  ) {
    return this.profilesService.removeEducation(userId, educationId);
  }

  @Post(":userId/experiences")
  addExperience(@Param("userId") userId: string, @Body() body: Record<string, unknown>) {
    return this.profilesService.addExperience(userId, body);
  }

  @Delete(":userId/experiences/:experienceId")
  removeExperience(
    @Param("userId") userId: string,
    @Param("experienceId") experienceId: string
  ) {
    return this.profilesService.removeExperience(userId, experienceId);
  }
}

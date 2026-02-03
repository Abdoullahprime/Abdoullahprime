import { Injectable } from "@nestjs/common";

@Injectable()
export class ProfilesService {
  getProfile(userId: string) {
    return { userId };
  }

  updateProfile(userId: string, payload: Record<string, unknown>) {
    return { userId, updated: payload };
  }

  addLink(userId: string, payload: Record<string, unknown>) {
    return { userId, link: payload };
  }

  removeLink(userId: string, linkId: string) {
    return { userId, linkId, removed: true };
  }

  addSkill(userId: string, payload: Record<string, unknown>) {
    return { userId, skill: payload };
  }

  removeSkill(userId: string, skillId: string) {
    return { userId, skillId, removed: true };
  }

  addEducation(userId: string, payload: Record<string, unknown>) {
    return { userId, education: payload };
  }

  removeEducation(userId: string, educationId: string) {
    return { userId, educationId, removed: true };
  }

  addExperience(userId: string, payload: Record<string, unknown>) {
    return { userId, experience: payload };
  }

  removeExperience(userId: string, experienceId: string) {
    return { userId, experienceId, removed: true };
  }
}

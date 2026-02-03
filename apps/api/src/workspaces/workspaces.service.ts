import { Injectable } from "@nestjs/common";

@Injectable()
export class WorkspacesService {
  list() {
    return [];
  }

  create(payload: Record<string, unknown>) {
    return { created: payload };
  }

  get(workspaceId: string) {
    return { workspaceId };
  }

  update(workspaceId: string, payload: Record<string, unknown>) {
    return { workspaceId, updated: payload };
  }

  remove(workspaceId: string) {
    return { workspaceId, removed: true };
  }

  members(workspaceId: string) {
    return { workspaceId, members: [] };
  }

  addMember(workspaceId: string, payload: Record<string, unknown>) {
    return { workspaceId, member: payload };
  }

  removeMember(workspaceId: string, memberId: string) {
    return { workspaceId, memberId, removed: true };
  }

  invite(workspaceId: string, payload: Record<string, unknown>) {
    return { workspaceId, invite: payload };
  }

  invites(workspaceId: string) {
    return { workspaceId, invites: [] };
  }

  respondInvite(workspaceId: string, inviteId: string, payload: Record<string, unknown>) {
    return { workspaceId, inviteId, response: payload };
  }

  joinRequest(workspaceId: string, payload: Record<string, unknown>) {
    return { workspaceId, request: payload };
  }

  joinRequests(workspaceId: string) {
    return { workspaceId, requests: [] };
  }

  respondJoinRequest(workspaceId: string, requestId: string, payload: Record<string, unknown>) {
    return { workspaceId, requestId, response: payload };
  }

  posts(workspaceId: string) {
    return { workspaceId, posts: [] };
  }

  createPost(workspaceId: string, payload: Record<string, unknown>) {
    return { workspaceId, post: payload };
  }

  getPost(workspaceId: string, postId: string) {
    return { workspaceId, postId };
  }

  updatePost(workspaceId: string, postId: string, payload: Record<string, unknown>) {
    return { workspaceId, postId, updated: payload };
  }

  removePost(workspaceId: string, postId: string) {
    return { workspaceId, postId, removed: true };
  }

  postComments(workspaceId: string, postId: string) {
    return { workspaceId, postId, comments: [] };
  }

  addPostComment(workspaceId: string, postId: string, payload: Record<string, unknown>) {
    return { workspaceId, postId, comment: payload };
  }

  removePostComment(workspaceId: string, postId: string, commentId: string) {
    return { workspaceId, postId, commentId, removed: true };
  }

  documents(workspaceId: string) {
    return { workspaceId, documents: [] };
  }

  addDocument(workspaceId: string, payload: Record<string, unknown>) {
    return { workspaceId, document: payload };
  }

  removeDocument(workspaceId: string, documentId: string) {
    return { workspaceId, documentId, removed: true };
  }
}

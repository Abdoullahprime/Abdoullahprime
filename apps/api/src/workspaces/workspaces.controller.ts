import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { WorkspacesService } from "./workspaces.service.js";

@Controller("workspaces")
export class WorkspacesController {
  constructor(private readonly workspacesService: WorkspacesService) {}

  @Get()
  list() {
    return this.workspacesService.list();
  }

  @Post()
  create(@Body() body: Record<string, unknown>) {
    return this.workspacesService.create(body);
  }

  @Get(":workspaceId")
  get(@Param("workspaceId") workspaceId: string) {
    return this.workspacesService.get(workspaceId);
  }

  @Patch(":workspaceId")
  update(@Param("workspaceId") workspaceId: string, @Body() body: Record<string, unknown>) {
    return this.workspacesService.update(workspaceId, body);
  }

  @Delete(":workspaceId")
  remove(@Param("workspaceId") workspaceId: string) {
    return this.workspacesService.remove(workspaceId);
  }

  @Get(":workspaceId/members")
  members(@Param("workspaceId") workspaceId: string) {
    return this.workspacesService.members(workspaceId);
  }

  @Post(":workspaceId/members")
  addMember(@Param("workspaceId") workspaceId: string, @Body() body: Record<string, unknown>) {
    return this.workspacesService.addMember(workspaceId, body);
  }

  @Delete(":workspaceId/members/:memberId")
  removeMember(@Param("workspaceId") workspaceId: string, @Param("memberId") memberId: string) {
    return this.workspacesService.removeMember(workspaceId, memberId);
  }

  @Post(":workspaceId/invites")
  invite(@Param("workspaceId") workspaceId: string, @Body() body: Record<string, unknown>) {
    return this.workspacesService.invite(workspaceId, body);
  }

  @Get(":workspaceId/invites")
  invites(@Param("workspaceId") workspaceId: string) {
    return this.workspacesService.invites(workspaceId);
  }

  @Patch(":workspaceId/invites/:inviteId")
  respondInvite(
    @Param("workspaceId") workspaceId: string,
    @Param("inviteId") inviteId: string,
    @Body() body: Record<string, unknown>
  ) {
    return this.workspacesService.respondInvite(workspaceId, inviteId, body);
  }

  @Post(":workspaceId/join-requests")
  joinRequest(@Param("workspaceId") workspaceId: string, @Body() body: Record<string, unknown>) {
    return this.workspacesService.joinRequest(workspaceId, body);
  }

  @Get(":workspaceId/join-requests")
  joinRequests(@Param("workspaceId") workspaceId: string) {
    return this.workspacesService.joinRequests(workspaceId);
  }

  @Patch(":workspaceId/join-requests/:requestId")
  respondJoinRequest(
    @Param("workspaceId") workspaceId: string,
    @Param("requestId") requestId: string,
    @Body() body: Record<string, unknown>
  ) {
    return this.workspacesService.respondJoinRequest(workspaceId, requestId, body);
  }

  @Get(":workspaceId/posts")
  posts(@Param("workspaceId") workspaceId: string) {
    return this.workspacesService.posts(workspaceId);
  }

  @Post(":workspaceId/posts")
  createPost(@Param("workspaceId") workspaceId: string, @Body() body: Record<string, unknown>) {
    return this.workspacesService.createPost(workspaceId, body);
  }

  @Get(":workspaceId/posts/:postId")
  getPost(@Param("workspaceId") workspaceId: string, @Param("postId") postId: string) {
    return this.workspacesService.getPost(workspaceId, postId);
  }

  @Patch(":workspaceId/posts/:postId")
  updatePost(
    @Param("workspaceId") workspaceId: string,
    @Param("postId") postId: string,
    @Body() body: Record<string, unknown>
  ) {
    return this.workspacesService.updatePost(workspaceId, postId, body);
  }

  @Delete(":workspaceId/posts/:postId")
  removePost(@Param("workspaceId") workspaceId: string, @Param("postId") postId: string) {
    return this.workspacesService.removePost(workspaceId, postId);
  }

  @Get(":workspaceId/posts/:postId/comments")
  postComments(@Param("workspaceId") workspaceId: string, @Param("postId") postId: string) {
    return this.workspacesService.postComments(workspaceId, postId);
  }

  @Post(":workspaceId/posts/:postId/comments")
  addPostComment(
    @Param("workspaceId") workspaceId: string,
    @Param("postId") postId: string,
    @Body() body: Record<string, unknown>
  ) {
    return this.workspacesService.addPostComment(workspaceId, postId, body);
  }

  @Delete(":workspaceId/posts/:postId/comments/:commentId")
  removePostComment(
    @Param("workspaceId") workspaceId: string,
    @Param("postId") postId: string,
    @Param("commentId") commentId: string
  ) {
    return this.workspacesService.removePostComment(workspaceId, postId, commentId);
  }

  @Get(":workspaceId/documents")
  documents(@Param("workspaceId") workspaceId: string) {
    return this.workspacesService.documents(workspaceId);
  }

  @Post(":workspaceId/documents")
  addDocument(@Param("workspaceId") workspaceId: string, @Body() body: Record<string, unknown>) {
    return this.workspacesService.addDocument(workspaceId, body);
  }

  @Delete(":workspaceId/documents/:documentId")
  removeDocument(
    @Param("workspaceId") workspaceId: string,
    @Param("documentId") documentId: string
  ) {
    return this.workspacesService.removeDocument(workspaceId, documentId);
  }
}

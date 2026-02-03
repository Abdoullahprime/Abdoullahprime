# Phase 1 API Endpoints (Milestone 1)

Scope: **Auth + Profiles + Workspaces + Posts + Documents**

---

## Auth

- `POST /auth/sign-up`
- `POST /auth/sign-in`
- `POST /auth/refresh`
- `POST /auth/sign-out`
- `GET /auth/me`

---

## Profiles

- `GET /profiles/:userId`
- `PATCH /profiles/:userId`
- `POST /profiles/:userId/links`
- `DELETE /profiles/:userId/links/:linkId`
- `POST /profiles/:userId/skills`
- `DELETE /profiles/:userId/skills/:skillId`
- `POST /profiles/:userId/educations`
- `DELETE /profiles/:userId/educations/:educationId`
- `POST /profiles/:userId/experiences`
- `DELETE /profiles/:userId/experiences/:experienceId`

---

## Workspaces

- `GET /workspaces` (list)
- `POST /workspaces`
- `GET /workspaces/:workspaceId`
- `PATCH /workspaces/:workspaceId`
- `DELETE /workspaces/:workspaceId`

### Memberships
- `GET /workspaces/:workspaceId/members`
- `POST /workspaces/:workspaceId/members` (owner/admin add)
- `DELETE /workspaces/:workspaceId/members/:memberId`

### Invites
- `POST /workspaces/:workspaceId/invites`
- `GET /workspaces/:workspaceId/invites`
- `PATCH /workspaces/:workspaceId/invites/:inviteId` (accept/decline)

### Join Requests
- `POST /workspaces/:workspaceId/join-requests`
- `GET /workspaces/:workspaceId/join-requests`
- `PATCH /workspaces/:workspaceId/join-requests/:requestId` (approve/deny)

---

## Workspace Posts

- `GET /workspaces/:workspaceId/posts`
- `POST /workspaces/:workspaceId/posts`
- `GET /workspaces/:workspaceId/posts/:postId`
- `PATCH /workspaces/:workspaceId/posts/:postId`
- `DELETE /workspaces/:workspaceId/posts/:postId`

### Post Comments
- `GET /workspaces/:workspaceId/posts/:postId/comments`
- `POST /workspaces/:workspaceId/posts/:postId/comments`
- `DELETE /workspaces/:workspaceId/posts/:postId/comments/:commentId`

---

## Documents (Workspace Resources)

- `GET /workspaces/:workspaceId/documents`
- `POST /workspaces/:workspaceId/documents`
- `DELETE /workspaces/:workspaceId/documents/:documentId`

---

## Notes

- Enforce role-based access: owner/admin can manage members/invites.
- Members can create posts and upload documents.
- Viewers can only read.

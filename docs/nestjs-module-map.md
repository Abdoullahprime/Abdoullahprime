# NestJS Module Map (Phase 1)

This map covers the **Phase 1** domains and the three requested modules: **auth**, **profiles**, **workspaces**.

---

## 1) Auth Module

**Purpose:** identity, session management, and authorization helpers.

**Key files**
```
/apps/api/src/auth
  ├─ auth.module.ts
  ├─ auth.controller.ts
  ├─ auth.service.ts
  ├─ dto
  │   ├─ sign-in.dto.ts
  │   ├─ sign-up.dto.ts
  │   └─ refresh-token.dto.ts
  ├─ guards
  │   ├─ jwt-auth.guard.ts
  │   └─ roles.guard.ts
  ├─ strategies
  │   └─ jwt.strategy.ts
  └─ policies
      └─ workspace.policy.ts
```

**Dependencies**
- Users/Profiles repository (for profile hydration)
- Config module (JWT secrets)
- Supabase Auth (if using) or local JWT

---

## 2) Profiles Module

**Purpose:** profile CRUD, education/experience/skills, and profile links.

**Key files**
```
/apps/api/src/profiles
  ├─ profiles.module.ts
  ├─ profiles.controller.ts
  ├─ profiles.service.ts
  ├─ dto
  │   ├─ create-profile.dto.ts
  │   ├─ update-profile.dto.ts
  │   ├─ add-education.dto.ts
  │   ├─ add-experience.dto.ts
  │   ├─ add-skill.dto.ts
  │   └─ add-link.dto.ts
  └─ repositories
      ├─ profiles.repo.ts
      ├─ educations.repo.ts
      ├─ experiences.repo.ts
      ├─ skills.repo.ts
      └─ profile-links.repo.ts
```

**Dependencies**
- Auth module (user context)
- Countries/Institutions (lookup)

---

## 3) Workspaces Module

**Purpose:** workspace CRUD, membership, invites, posts, and documents.

**Key files**
```
/apps/api/src/workspaces
  ├─ workspaces.module.ts
  ├─ workspaces.controller.ts
  ├─ workspaces.service.ts
  ├─ dto
  │   ├─ create-workspace.dto.ts
  │   ├─ update-workspace.dto.ts
  │   ├─ invite-member.dto.ts
  │   ├─ join-request.dto.ts
  │   ├─ create-post.dto.ts
  │   └─ add-document.dto.ts
  └─ repositories
      ├─ workspaces.repo.ts
      ├─ members.repo.ts
      ├─ invites.repo.ts
      ├─ join-requests.repo.ts
      ├─ posts.repo.ts
      └─ documents.repo.ts
```

**Dependencies**
- Auth module (permissions)
- Notifications (optional)
- Storage adapter (Supabase or R2)

---

## Shared Modules (Supporting)

```
/apps/api/src/shared
  ├─ database
  ├─ pagination
  ├─ errors
  ├─ logging
  └─ storage
```

---

## Suggested Module Wiring
```
AppModule
 ├─ AuthModule
 ├─ ProfilesModule
 ├─ WorkspacesModule
 └─ SharedModule
```

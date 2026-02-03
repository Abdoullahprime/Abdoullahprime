# Next.js Folder Structure + Routes (Phase 1)

This structure assumes **Next.js 14 App Router** and keeps Phase 1 routes focused on profiles, workspaces, and posts.

---

## App Structure
```
/apps/web
  ├─ app
  │   ├─ (public)
  │   │   ├─ page.tsx                # landing
  │   │   ├─ sign-in/page.tsx
  │   │   └─ sign-up/page.tsx
  │   ├─ (dashboard)
  │   │   ├─ layout.tsx              # auth layout
  │   │   ├─ feed/page.tsx
  │   │   ├─ profile/[userId]/page.tsx
  │   │   ├─ workspaces/page.tsx
  │   │   ├─ workspaces/new/page.tsx
  │   │   └─ workspaces/[workspaceId]
  │   │       ├─ page.tsx            # workspace overview
  │   │       ├─ posts/[postId]/page.tsx
  │   │       ├─ resources/page.tsx
  │   │       └─ members/page.tsx
  │   ├─ api
  │   │   └─ health/route.ts
  │   ├─ layout.tsx
  │   └─ globals.css
  ├─ components
  │   ├─ ui
  │   ├─ feed
  │   ├─ profiles
  │   ├─ workspaces
  │   └─ forms
  ├─ lib
  │   ├─ api.ts
  │   ├─ auth.ts
  │   └─ constants.ts
  ├─ hooks
  │   ├─ use-auth.ts
  │   └─ use-workspaces.ts
  └─ styles
      └─ tailwind.css
```

---

## Phase 1 Routes (Summary)

**Public**
- `/` landing
- `/sign-in`
- `/sign-up`

**Dashboard**
- `/feed`
- `/profile/[userId]`
- `/workspaces`
- `/workspaces/new`
- `/workspaces/[workspaceId]`
- `/workspaces/[workspaceId]/resources`
- `/workspaces/[workspaceId]/members`
- `/workspaces/[workspaceId]/posts/[postId]`

---

## Phase 1 Page Responsibilities

- **Feed**: global/community posts + workspace posts
- **Profile**: profile data, skills, education, experience
- **Workspaces**: list + create + join/accept
- **Workspace Overview**: posts list + quick stats
- **Resources**: documents list
- **Members**: roles + invites

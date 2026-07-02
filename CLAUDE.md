# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server on localhost:3000
npm run build    # Production build
npm run lint     # ESLint check
```

No test suite is configured.

## Environment Variables

Three variables are required in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

The third (`SUPABASE_SERVICE_ROLE_KEY`) is server-only and powers `supabaseAdmin`, which bypasses Row Level Security. Never expose it client-side.

## Architecture Overview

This is a **Next.js App Router** application for a children's music academy called KidPampum (Valencia). It uses Supabase for auth and database with two distinct user roles: **admin** (the teacher/Fredy) and **student**.

### Route Groups

| Group | Path | Access |
|---|---|---|
| `(infos)` | `/`, `/metodologia`, `/acerca-del-creador` | Public marketing pages |
| `(management)` | `/admin/**` | Admin only |
| `(students)` | `/estudiante/**` | Authenticated students only |
| `auth/**` | `/auth/login`, etc. | Auth flows |

### Auth & Middleware

`proxy.ts` (the Next.js middleware) calls `lib/supabase/proxy.ts`, which refreshes the Supabase session cookie on every request and redirects unauthenticated users hitting `/admin` or `/estudiante` routes to `/auth/login`.

### Supabase Clients

There are three clients — use the right one:

- **`lib/supabase/server.ts`** — `createClient()`: cookie-based, respects RLS, for Server Components and Server Actions that should operate as the logged-in user.
- **`lib/supabase/admin.ts`** — `supabaseAdmin`: uses `service_role` key, bypasses RLS, for admin Server Actions that need elevated privileges (creating users, deleting profiles, bulk inserts).
- **`lib/supabase/client.ts`** — browser client for Client Components.

Always create a fresh server client per request (never hoist to a module-level variable) — this is required for Fluid compute compatibility.

### Database Schema (key tables)

- `profiles` — user records; `role` is either `'student'` or `'teacher'` (the admin/Fredy)
- `lesson` — individual lessons with `title`, `level`, `points`, `description`, `is_active`
- `lesson_profiles` — junction: which students completed which lessons
- `lesson_material` — junction: materials attached to lessons
- `material` — didactic resources with `title`, `url`, `category`, `is_active`
- `classroom` — group classes
- `profiles_classroom` — junction: student enrollment in group classes

### Server Actions (`actions/`)

All server actions use `'use server'` and follow this pattern: use `supabaseAdmin` for privileged writes, call `revalidatePath()` to bust the Next.js cache, return `{ success: boolean, error?: string }`.

### Gamification

Students earn **"Sonrisas"** (points) by completing lessons. Points determine a level tier defined in `app/(students)/estudiante/page.tsx` (`LEVEL_THRESHOLDS`). The display levels (names and badge colors) are defined in `constants/index.tsx` (`LEVELS`, `LEVEL_COLORS`).

### UI

- **shadcn/ui** components live in `components/ui/` (Button, Card, Badge, Sheet, etc.).
- The `cn()` utility (`lib/utils.ts`) merges Tailwind classes via clsx + tailwind-merge.
- Theme is forced to `light` in the root layout — `ThemeSwitcher` is present for admin but `forcedTheme="light"` overrides it globally.
- QR codes are generated with `qrcode.react` and rendered at `/qr/[id]`.

### Navigation Constants

`constants/index.tsx` is the single source of truth for nav links (`NAVBAR_ELEMENTS`), admin sidebar links (`ADMIN_LINKS`), student sidebar links (`STUDENTS_SIDEBAR`), level names (`LEVELS`), level badge colors (`LEVEL_COLORS`), and material categories (`MATERIAL_CATEGORIES`).

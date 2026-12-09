# PREIshare

PREIshare helps investors compare real-estate listings with meaning-ranked
search and a **private Saved Properties shortlist**. This repo is a TanStack
Start + TypeScript app (file routes under `src/routes/`) with Supabase Auth,
Row Level Security, and pgvector ranking on Production when the server env is
set.

## Prerequisites

- Node.js 22
- npm (`package-lock.json`)

## Cold start

From the repo root:

```bash
npm install
npm run dev
```

`npm run dev` runs `vite dev --host 0.0.0.0 --port 43123`. Open
**http://127.0.0.1:43123/search** for meaning-ranked search, or
**http://127.0.0.1:43123/login** to sign in. Signed-out visits to `/dashboard`
and `/saved` redirect to `/login`.

Copy `.env.example` to `.env` and fill names from the existing Supabase
project. Never commit `.env`. Vite inlines `VITE_*` at **build** time, so a
host must have those names set **before** a Production build, then redeploy.

## Live URLs

| What | URL |
|------|-----|
| GitHub (`main`) | https://github.com/Sjwarner516/PREIShare-org-repo |
| Vercel Production (same Hobby alias since Sprint 1) | https://prei-share-org-repo-sjwarner516s-projects.vercel.app |
| Live search | https://prei-share-org-repo-sjwarner516s-projects.vercel.app/search |
| Saved shortlist | https://prei-share-org-repo-sjwarner516s-projects.vercel.app/saved |

Do not create a second Vercel app. Dashboard:
https://vercel.com/sjwarner516s-projects/prei-share-org-repo

Collaborator **thortek** is on the GitHub fork.

## Production environment names (required for sign-in)

Set these four names on the **existing** Hobby project, **Production**
environment (not Preview-only). Paste values only in the Vercel secret field.
Never commit values. Never prefix the service-role key with `VITE_`.

| Name | Where it is used |
|------|------------------|
| `VITE_SUPABASE_URL` | Browser client; must be present at Production **build** or sign-in throws |
| `VITE_SUPABASE_ANON_KEY` | Browser client under RLS |
| `SUPABASE_URL` | Server functions talking to the same project |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only `match_properties` ranking. No `VITE_` prefix |

After the names are saved, **Redeploy** Production so the client bundle
inlines the `VITE_` values. Then confirm `/search` ranks with
`match_properties` rather than the bundled sample fallback.

Checklist: [`docs/env-var-checklist.md`](docs/env-var-checklist.md),
[`docs/saved-properties/env-var-verification.md`](docs/saved-properties/env-var-verification.md).

## Scripts

| Script | Command |
|--------|---------|
| `npm run dev` | Vite dev server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build` | `vite build` |
| `npm run start` | `vite preview --host 0.0.0.0 --port 43123` |
| `npm run lint` | `eslint .` |
| `npm run test` | `vitest run` |
| `npm run generate-routes` | `tsr generate` |

Pull requests to `main` run `.github/workflows/pr-ci.yml` (install,
typecheck, build, lint, test). Do not replace that workflow.

## Investor URLs

| Path | What you should see |
|------|---------------------|
| `/login` | Email/password sign-in. Success goes to `/dashboard`. |
| `/dashboard` | Session-gated layout. Signed-out visitors go to `/login`. |
| `/dashboard/listings` | The signed-in sponsor’s `property_listings` rows (RLS). These ids are **not** saved on the shortlist. |
| `/search` | Meaning-ranked catalog (`public.properties` ids). Each hit has **Save**. |
| `/saved` | That investor’s private shortlist. Unsigned visitors go to `/login`. **More like this** uses the saved listing title and description. |
| `/dashboard/portfolio` | Holdings table (mock) |
| `/dashboard/deals` | Open offerings list (mock) |
| `/dashboard/profile` | Member card (mock) |

## Saved Properties

- Save on `/search` stores `public.properties.id` in `saved_properties`.
- Sponsor dashboard cards do **not** pass `property_listings` ids into Save.
  That foreign key cannot store those ids.
- Each shortlist is private because Row Level Security compares
  `user_id` to `auth.uid()`. Hiding the Save button is not the lock.
- More Like This hydrates title and description from the catalog so the
  similar-listings query is not empty.

## Docs

- Saved Properties demo: [`docs/saved-properties/demo-script.md`](docs/saved-properties/demo-script.md)
- Why the shortlist is private: [`docs/handoff/final-code-reflection.md`](docs/handoff/final-code-reflection.md)
- Env names: [`docs/env-var-checklist.md`](docs/env-var-checklist.md)
- Production deploy check: [`docs/saved-properties/production-deploy-check.md`](docs/saved-properties/production-deploy-check.md)

## Project notes

- File-based routes live under `src/routes/`. `__root.tsx` is the document
  shell with the public PREIshare header and footer.
- `src/routes/login.tsx` is sign-in. `src/routes/dashboard.tsx` wraps
  investor pages in `AppShell` and checks the session on the server.
- `app.config.ts` re-exports the Vite/TanStack Start config (`vite.config.ts`).

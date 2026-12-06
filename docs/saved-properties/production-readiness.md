# Saved Properties production-readiness notes

Status: notes only. The shortlist is not live on Production until topic 2 merges.

This file is a review note. It does not merge the feature, deploy, or change hosting.

## Same Hobby project

- Host: the existing Vercel Hobby project recorded in `docs/vercel-hobby-setup.md`. That project is named `prei-share-org-repo`, connected to GitHub repo `https://github.com/Sjwarner516/PREIShare-org-repo`. Dashboard: `https://vercel.com/sjwarner516s-projects/prei-share-org-repo`.
- Do not create a new Vercel project, a new GitHub repo, or a second CI workflow. The course has **one** free Hobby project. A second project would be a different host with a different URL, so later checks would no longer match the Production URL already recorded for Canvas and sponsors.
- Production deploys from `main` on that one project. This course stays on the free Hobby plan: no cron jobs, no Fluid Compute, no long maxDuration, no paid add-ons. Those extras are paid or out of plan and are not needed to publish `main`.

## Stable Production URL

- Production URL: `https://prei-share-org-repo-sjwarner516s-projects.vercel.app` (copied from `docs/vercel-hobby-setup.md`; if that table ever changes, copy from there — do not invent a second project name).
- Use this stable Production URL for later checks. Do not use localhost, a Vercel dashboard URL, or a Preview URL (an address that includes a branch name or a long git hash). Preview URLs prove a branch built; they are not the semester proof link. Localhost is this machine, not the host.
- What I saw when I opened that URL today: **app rendered** (HTTP 200, title `PREIshare Investor Dashboard`, starter home copy). I did not expect a Saved page on that URL, because this code is still on the feature branch.

## What “healthy Production” means

- Healthy means the Production URL returns HTTP 200 and the existing app renders.
- A 404 (NOT_FOUND), including a 404 on every route, is a failure. “Status below 500” is not success.
- Deployment logs for the Production deployment of `main` are where a later check confirms the publish. Logs that say the build succeeded do not override a live 404.
- `/saved` returning 404 **today** is not that failure. Production publishes `main`, and the shortlist is not on `main` yet. A 404 on **every** route (including `/`) would be the adapter failure below.

## Server adapter reminder

TanStack Start on Vercel needs the Nitro server adapter. In `vite.config.ts`, expect `import { nitro } from 'nitro/vite'` and `nitro()` in the plugins array immediately after `tanstackStart()`. The package is installed with `npm install nitro`.

If that adapter is missing, the build can still succeed and every route can 404. Do not “fix” this by setting `outputDirectory` to `dist` (that treats the app as a static export and can hide the real problem). Do not edit `vite.config.ts` from this note. The reminder is so a later 404 is diagnosed as a missing server target, not as a reason to create a new project.

## Feature branch is not the live shortlist

- Feature name: Saved Properties shortlist (see `docs/saved-properties/feature-brief.md`).
- Repo checks already recorded: `docs/saved-properties/verification-checklist.md`.
- Current branch: `feature/saved-properties`.
- This branch is not what Production serves. Topic 2 must open a pull request, wait for a green `pr-ci` check, and get a human review before anyone merges to `main`.
- A healthy Production URL today does **not** mean `/saved` is live. Saying it is live would confuse a working `main` deploy with work that has not merged.

```mermaid
flowchart LR
  feat["Feature branch: shortlist code<br/>not live yet"] -->|"topic 2 merge only"| main["main branch"]
  main --> hobby["Existing Vercel Hobby project"]
  hobby --> url["Stable Production URL"]
```

Production publishes `main` through the Hobby project you already have. Saved Properties stays on the feature branch until topic 2 merges it.

## Secrets stay out of git

- Supabase and other environment variables stay in the Vercel project dashboard and in CI secrets, the same places Sprint 1 and Sprint 4 already used.
- This file must not contain API keys, service-role keys, tokens, or `.env` values. A markdown file in git is readable by anyone with the repo (and by forks and old SHAs). Pasting a key here would leak it; deleting the line later would not erase history.
- Do not add a new env var to git to “make Saved Properties work.” Runtime keys belong in the host dashboard so they can be rotated without a commit.

## Out of scope for this note

- Do not recreate `properties`, pgvector, or `match_properties`.
- Do not edit `.github/workflows/pr-ci.yml`.
- Do not add a second GitHub Actions workflow.
- Do not merge this branch from this document.
- Do not deploy from this document.
- Do not change `vite.config.ts`.
- Do not set `outputDirectory` to `dist`.
- Do not create a new Vercel project to “start clean.”

# Production deploy check — merge reached the existing Hobby project

Date: Saturday, December 5, 2026 (America/Denver)
Checked after the merge to main: yes

## Files I read

- docs/vercel-hobby-setup.md
- docs/saved-properties/production-readiness.md
- docs/saved-properties/merge-record.md

## Same project

- Host: the existing Vercel Hobby project from docs/vercel-hobby-setup.md
- Plan: Hobby (free). No new Vercel project. No new GitHub repository.
- Production branch for this project: main
- Created a second hosting project for this check: no

## Stable Production URL

- Production URL: https://prei-share-org-repo-sjwarner516s-projects.vercel.app
- Copied from docs/vercel-hobby-setup.md: yes
- This address has no branch name and no long git hash: yes
- Used localhost as proof: no
- Used a Vercel dashboard URL as the site address: no

## URLs I did not accept

- Preview or git-hash URL I saw (or "none shown"): https://prei-share-org-repo-git-feature-sa-0dac52-sjwarner516s-projects.vercel.app (Vercel Preview Comments on pull request 2). Unique deployment URL I saw and rejected: https://prei-share-org-repo-1cxxf1ai8-sjwarner516s-projects.vercel.app
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: `8760fa5a07ea555eb4b770aafe84628f98284224`
- Production deployment id or name: `N8oQyuXtpEKQvfUN6eddPWUZyxze` (existing Hobby project `prei-share-org-repo`; GitHub deployment `8320265382`)
- Deployment git commit: `8760fa5a07ea555eb4b770aafe84628f98284224`
- Merge commit and deployment commit match: yes
- Deployment target: Production
- Source branch: main
- This deployment is a Preview deployment: no

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: HTML title `PREIshare Investor Dashboard`. Visible copy included `PREIshare Investor dashboard shell — starter home route`, links for Home, About, Search, Docs, and `Open investor dashboard` / `Search sample properties`. No host 404 page and not the Vercel dashboard.
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no
- If a 404 happened: not applicable. No 404 was seen, so I did not investigate a missing adapter on this check.
- If no 404 happened: not applicable. First check was HTTP 200 and the app rendered. I did not create a new project and did not set outputDirectory to dist. `vite.config.ts` already has `import { nitro } from 'nitro/vite'` and `nitro()` immediately after `tanstackStart()`. I did not change the adapter.
- A build log that says Ready does not override a live 404: acknowledged

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note only shows that the merge commit is the Production deployment on the existing Hobby project and that the stable URL returns HTTP 200 and renders the app.

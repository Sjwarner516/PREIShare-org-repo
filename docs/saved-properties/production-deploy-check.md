# Production deploy check — merge reached the existing Hobby project

Date: Saturday, December 5, 2026 (America/Denver)
Checked after the merge to main: no. `docs/saved-properties/merge-record.md` records that pull request 2 was not merged (Gate 2 incomplete). This note still opened the existing Hobby Production URL. It does not claim Saved Properties is on `main`.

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

- Preview or git-hash URL I saw (or "none shown"): https://prei-share-org-repo-git-feature-sa-0dac52-sjwarner516s-projects.vercel.app (Vercel Preview Comments on pull request 2). Also not used: the Vercel dashboard `https://vercel.com/sjwarner516s-projects/prei-share-org-repo`, localhost, or any `*.vercel.app` address that contains `git-` plus a branch slug.
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: not merged
- Production deployment id or name: not observed. I did not open the Vercel Deployments list in this session, and there is no merge commit to match. I did not invent a deployment id.
- Deployment git commit: not observed for a Saved Properties merge. GitHub `main` is still `6403d75158692d7cb1a489a6f4ac94ce31a3412f`. That is not a merge of `feature/saved-properties`.
- Merge commit and deployment commit match: no. There is no merge commit in the merge record, so they cannot match.
- Deployment target: not observed as a Production deployment of a merge commit. The live URL below is this project's stable Production alias for current `main`, not a merge of Saved Properties.
- Source branch: main (what the Hobby project is set to publish). Saved Properties is still on `feature/saved-properties`.
- This deployment is a Preview deployment: no. The URL I opened is the stable Production alias. I did not use a Preview deployment as proof.

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: HTML title `PREIshare Investor Dashboard`. Visible copy included `PREIshare Investor dashboard shell — starter home route`, links for Home, About, Search, Docs, and `Open investor dashboard` / `Search sample properties`. No host 404 page. This is the current `main` starter shell, not a proof that `/saved` is live.
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no
- If a 404 happened: not applicable. No 404 was seen, so I did not investigate a missing adapter on this check.
- If no 404 happened: not applicable. First check was HTTP 200 and the app rendered. I did not create a new project and did not set outputDirectory to dist. `vite.config.ts` already has `import { nitro } from 'nitro/vite'` and `nitro()` immediately after `tanstackStart()`. I did not change the adapter.
- A build log that says Ready does not override a live 404: acknowledged

This live 200 is not proof that the Saved Properties merge is on Production. The merge did not happen.

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note does not claim that a Saved Properties merge commit is the Production deployment. `docs/saved-properties/merge-record.md` says the pull request was not merged. The live check only shows that the existing Hobby project's stable Production URL, publishing current `main`, returned HTTP 200 and rendered the PREIshare app.

# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result
- Result: FAIL
- Checked at: Monday, December 7, 2026, 4:18 PM America/Denver
- Checker: Sydni Warner (clicks recorded from this session; signed-in accounts were not used)

## Production URL
- Copied from: docs/saved-properties/production-deploy-check.md
- URL used: https://prei-share-org-repo-sjwarner516s-projects.vercel.app
- Same existing Hobby project as Sprint 1: yes
- This address is a Preview URL, localhost, or the host dashboard: no

Rejected, not used as proof: https://prei-share-org-repo-git-feature-sa-0dac52-sjwarner516s-projects.vercel.app (Preview), https://prei-share-org-repo-1cxxf1ai8-sjwarner516s-projects.vercel.app (unique deploy URL), https://vercel.com/sjwarner516s-projects/prei-share-org-repo (dashboard), localhost.

## HTTP status and screen
- How you checked: `curl -sS -o /dev/null -w "%{http_code}\n" "https://prei-share-org-repo-sjwarner516s-projects.vercel.app"` and the same host in a browser. `/saved` also checked with curl (no `-L`, then `-L`) and in a signed-out browser.
- Home status code: 200
- Home screen: PREIshare app. Title `PREIshare Investor Dashboard`. Visible copy: `PREIshare Investor dashboard shell — starter home route`, links Home, About, Search, Docs, `Open investor dashboard`, `Search sample properties`. Not the Vercel dashboard.
- Host 404 or NOT_FOUND seen: no
- Signed-out /saved: login redirect. HTTP 307 `location: /login` on this same host, then HTTP 200 at `/login`. Heading **Sponsor sign in**. Copy: “Sign in with your sponsor email and password to manage PREIshare properties you are allowed to see.” Email, Password, **Sign in**, **New sponsor?** / Create an account. Did not show **Saved properties**. Not a host 404.
- Signed-in /saved: not observed. No test investor session on Production. `docs/saved-properties/env-var-verification.md` records `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as missing on Production, so this step did not invent a signed-in shortlist.

## Investor A walkthrough
- Account label: not observed (no Production test investor A session)
- Saved a property from: not observed
- /saved after save: not observed
- More Like This: not observed
- Removed one saved property: not observed

## Investor B privacy check
- Second account label: not observed
- Could B see A's saved property: not observed
- B's /saved screen: not observed

Privacy was not assumed. Missing second-investor evidence makes Result FAIL.

## Deployment logs
- Project: existing Hobby project, not a new project
- Deployment: Production deployment named in the deploy-check doc (`N8oQyuXtpEKQvfUN6eddPWUZyxze` on `prei-share-org-repo`)
- Log view label: not observed. The Vercel Logs / Runtime Logs page was not opened (dashboard login wall). Hobby logs were not invented.
- Time window: Monday, December 7, 2026, about 4:18 PM America/Denver (curl and browser visit). Exact log timestamps not observed.
- What the logs showed: not observed. Log view empty or not opened; no path, status, or error line was copied from Logs or Runtime Logs.
- Secret values pasted: no

## Comparison
- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: live signed-in Save, `/saved` list, More Like This, remove, and two-investor privacy were not observed on Production. Signed-out `/saved` matched the checklist gate (redirect to existing `/login`).
- Mismatches with docs/saved-properties/demo-script.md: demo beats 1 (finished sign-in) through 7 were not observed on Production. Signed-out `/saved` matched the script’s login gate (**Sponsor sign in**).
- Env name check docs/saved-properties/env-var-verification.md: already done; no secret values copied here. Required Production names `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` were recorded missing. This step did not add names, did not paste values, and did not treat that earlier name check as a pass.

## Fail rules applied
- Proof address was Preview, localhost, or a dashboard URL: no
- A 404 was treated as success: no
- Overall Result matches the evidence above: yes. Result is FAIL because signed-in shortlist actions were not observed, the second investor was not observed, Production env names were already missing, and deployment logs were not observed. Home HTTP 200 and the signed-out login redirect are not enough for PASS.

## Out of scope
- No new hosting project
- No application code changes in this check
- No second properties table, embedding column, or CI workflow

## Raw notes

Date: Monday, December 7, 2026, 4:18 PM America/Denver.

Read: docs/saved-properties/production-deploy-check.md, docs/saved-properties/env-var-verification.md, docs/saved-properties/verification-checklist.md, docs/saved-properties/demo-script.md, src/routes/saved.tsx. Did not edit those files.

Production URL copied: https://prei-share-org-repo-sjwarner516s-projects.vercel.app. Allowed: stable Hobby alias, no branch name, no git hash, not localhost, not dashboard.

Env-var file: all four required names missing on Production. Did not copy values. Did not create a Vercel or Supabase project. Did not paper over that by marking this check PASS.

curl home: `curl -sS -o /dev/null -w "%{http_code}\n" "https://prei-share-org-repo-sjwarner516s-projects.vercel.app"` printed 200. No off-host redirect. Title PREIshare Investor Dashboard. Starter home copy. No NOT_FOUND.

curl /saved without -L: HTTP 307, location /login, same host. With -L: final URL https://prei-share-org-repo-sjwarner516s-projects.vercel.app/login HTTP 200. Heading Sponsor sign in. No Saved properties heading. No host 404.

Browser: same home; /saved sent to /login Sponsor sign in. Did not sign in. No investor A or B password. Did not click Save, More Like This, or remove.

Logs: did not open Logs or Runtime Logs on the Hobby Production deployment. Empty/not observed. Did not invent lines.

Result FAIL.

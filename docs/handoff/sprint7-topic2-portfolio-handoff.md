# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

## What an investor can do on Monday

A signed-in investor can save a property from an existing property card and from search results, on this same PREIshare app, not a new website.

They can take a property off that private shortlist with the same control (it shows **Saved**, then **Save** again).

They can open **Saved** in the existing navigation. The address ends in `/saved`. That page is one person’s list, not a shared company list.

On a saved property they can see **More like this**. Those suggestions reuse the similarity helper this app already had. This topic did not add a second ranking path.

The public site for this check is `https://prei-share-org-repo-sjwarner516s-projects.vercel.app`, recorded in [docs/saved-properties/production-verification.md](../saved-properties/production-verification.md). It is the same free Vercel Hobby project from Sprint 1 (the one hosting project in [docs/vercel-hobby-setup.md](../vercel-hobby-setup.md)). A Preview URL, localhost (this computer), and a 404 (“not found”) page are not this proof.

On that public address, the PREIshare home page loaded and was not a “not found” page. Opening `/saved` while signed out sent the visitor to **Sponsor sign in**. Signed-in save, remove, the Saved list, and More like this were **not observed** there. This section describes what the product is built to do; it does not claim those signed-in clicks were seen on Monday.

## Privacy a sponsor can repeat

Each signed-in person can see and change only the properties they saved, because the database returns only that person’s rows. Hiding the Save button is not the protection.

What the rehearsal actually showed: on the local app, opening `/saved` while signed out landed on **Sponsor sign in** (HTTP 307 to `/login`), not on **Saved properties** and not on someone else’s list. Sign-in as investor A, Save, More like this, remove, and a second test account were **not recorded in the rehearsal**. Two-investor privacy was not tested and is not claimed here.

## What changed since the topic 1 handoff

See [docs/handoff/sprint7-topic1-saved-properties-handoff.md](sprint7-topic1-saved-properties-handoff.md).

Topic 1’s shortlist is done and live on `main` of this same Hobby project. That earlier note said the feature was **not on Production yet**. That warning is outdated because this topic merged `feature/saved-properties` and checked the same Production URL.

Feature branch that was merged: `feature/saved-properties`.

## Delivery proof

- Demo script: [../saved-properties/demo-script.md](../saved-properties/demo-script.md)
- What the rehearsal showed: [../saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- Green merge (existing automatic check **pr-ci** — the Quality checks job in `.github/workflows/pr-ci.yml` — was green, a human-review record was written, then the pull request was merged; that workflow file was not replaced with a second workflow): [../saved-properties/merge-record.md](../saved-properties/merge-record.md)
- Environment-variable name check (names only; values stay in the host dashboard, not in git): [../saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md)
- Production verification: [../saved-properties/production-verification.md](../saved-properties/production-verification.md)

The merge record says pr-ci was green and a human review happened before merge. It also says that human-review record was not complete (privacy still needs-info) and both gates did not pass. This handoff does not rewrite that.

The environment-variable note compared four names (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) with `.env.example` and the two Sprint 4 checklists. It recorded them **missing** on existing Production. Values were not copied here.

The Production note used the stable Hobby URL above, not a Preview URL, not localhost, not the host dashboard. Home was HTTP 200 and not a 404. Signed-out `/saved` redirected to login. Result: FAIL for the unobserved signed-in shortlist and second investor.

## What a hiring manager can check

Notes were drafted from the six files listed below, then judged against what those files actually recorded. A Preview URL was not treated as the live site. Secrets were not pasted.

The existing pr-ci workflow was left unchanged. No new hosting project was created. More Like This reused the similarity helper already in the app.

This file is the portfolio piece for delivery of the shortlist topic 1 already built. It is not a second feature build.

## Honest next actions

- Ask the sponsor which extra shortlist detail they want next on this same app (for example, what to show on an empty Saved page).
- Practice the one-sentence privacy explanation in an interview: each person sees only their own saves because the database returns only their rows; hiding a button is not the lock.
- On the same Hobby project, add the four environment-variable **names** already listed in the env-var note to Production (values only in the dashboard, never in git), then repeat the signed-in walkthrough and a second-investor check on the same Production URL.

Do not create a new app, recreate the properties table, add a second `saved_properties` table, add a second embedding column, add a second CI workflow, or create a new Vercel project.

## What we did not do

No new app. No recreated properties table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file.

## Notes this handoff is based on

- [docs/handoff/sprint7-topic1-saved-properties-handoff.md](sprint7-topic1-saved-properties-handoff.md)
- [docs/saved-properties/demo-script.md](../saved-properties/demo-script.md)
- [docs/saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- [docs/saved-properties/merge-record.md](../saved-properties/merge-record.md)
- [docs/saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md)
- [docs/saved-properties/production-verification.md](../saved-properties/production-verification.md)

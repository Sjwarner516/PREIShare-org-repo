# Pull request proposal: Saved Properties shortlist

## Proposal identity

This document is a proposal to merge the branch `feature/saved-properties` into `main`.
It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project.
It does not replace or rewrite `docs/onboarding/pr-description.md`. That Sprint 1 file stays as it is.

Status: not opened yet. Not merged. Not verified on the Production URL.
Opening the pull request is the next step. Merging waits until the existing checks are green and a human has reviewed.

## User-visible change

A signed-in investor can:

- Keep a private shortlist of properties they chose to save, on this existing PREIshare app, not a new site (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/demo-script.md`).
- Save and remove on property cards and search results: click **Save**, then **Saved** to take it off the list (`src/components/listings/SavePropertyButton.tsx`, `src/components/listings/ListingCard.tsx`, `src/components/search/SearchResults.tsx`).
- Open `/saved` while signed in and see **Saved properties**. **Saved** is already in the existing navigation (`src/routes/saved.tsx`, `src/components/layout/navConfig.ts`).
- See **More like this** on a saved row (`src/components/saved/MoreLikeThis.tsx`).

This proposal does not add a new app, a new `properties` table, a second embedding column, a second CI workflow, or a new Vercel project.

## Privacy risk

One investor must not read or change another investor's saved rows. The shortlist belongs to the signed-in account, not a shared company list. Hiding **Save** is not the protection (`src/server/saved-properties.ts`, `supabase/migrations/20260415000000_saved_properties.sql`). This note does not declare PREIshare safe to merge.

Rehearsal evidence: `docs/saved-properties/demo-rehearsal.md` records that signed-out `/saved` landed on **Sponsor sign in** and did not show **Saved properties**. Two-investor privacy was **not tested**. Sign-in, Save, More like this, and remove were **not observed**. I am not calling tenant isolation proven.

## How to demo

Follow `docs/saved-properties/demo-script.md`. Do not invent steps that file does not contain.

1. Sign in as Investor A using the existing login (**Sponsor sign in**, **Sign in**). A visitor who is not signed in is sent to that login from `/saved`.
2. Click **Save** on a property card until it shows **Saved**.
3. Open **Saved** in the nav. The address ends in `/saved`.
4. Click **Saved** again to take one property off this account's list (it may say **Removing…**, then **Save**).
5. Point at **More like this** on a saved row before you remove the last save, so the block is still on screen.

Rehearsal result (from `docs/saved-properties/demo-rehearsal.md` only): **blocked** for the signed-in demo. Local home at `http://localhost:43123/` rendered PREIshare. Signed-out `/saved` **worked** (HTTP 307 to `/login`, heading **Sponsor sign in**). Script steps 1 (finished sign-in) through 7 were **not observed** (no test investor account). Two-investor privacy was **not tested**.

## Checks that must be green before merge

Source: `.github/workflows/pr-ci.yml`. Do not edit that file. Do not add a workflow.

Job name copied from that file: quality

These existing checks must pass:

- install
- typecheck
- build
- lint
- test

A green check means those automated steps passed. It is not human approval. It is not Production proof. An AI review may advise only. It must not approve, merge, or declare PREIshare safe (`docs/ci/ai-pr-review-prompts.md`).

## Limits

- An AI review may advise only. It must not approve, merge, or declare PREIshare safe. See `docs/ci/ai-pr-review-prompts.md`.
- Do not paste EXAMPLE_ONLY lines from that file. They are a shape sample, not findings about this branch.
- No passwords, service-role keys, or connection strings belong in this note.

## Claim check

| Claim | Evidence file already on this branch | Matches? |
| --- | --- | --- |
| Investor can open a signed-in `/saved` page | `src/routes/saved.tsx` | yes |
| Save and remove appear on cards and search results | `src/components/listings/SavePropertyButton.tsx`, `src/components/listings/ListingCard.tsx`, `src/components/search/SearchResults.tsx` | yes |
| Shortlist is private to the signed-in investor | `src/server/saved-properties.ts`, `supabase/migrations/20260415000000_saved_properties.sql` | yes |
| Rehearsal result above | `docs/saved-properties/demo-rehearsal.md` | yes |
| Required checks are install, typecheck, build, lint, test | `.github/workflows/pr-ci.yml` | yes |

## Out of scope

This file does not open the pull request, merge it, or prove the Production URL.
It does not replace or rewrite `docs/onboarding/pr-description.md`.

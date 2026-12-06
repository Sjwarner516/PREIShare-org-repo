# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace docs/ci/human-judgment-checklist.md, docs/ci/pr-approval-roles.md, or docs/ci/ai-pr-review-prompts.md. Those files were read and not edited. Sprint 6 sample reviews were not edited.

## Pull request

- Title or link: Add Saved Properties shortlist — https://github.com/Sjwarner516/PREIShare-org-repo/pull/2
- Branch: feature/saved-properties
- Date: Saturday, December 5, 2026 (America/Denver)
- pr-ci result copied from docs/saved-properties/pr-ci-run-log.md: green (overall pr-ci result: passed)
- pr-ci run link or run id: https://github.com/Sjwarner516/PREIShare-org-repo/actions/runs/47600716573 (feature SHA `012bbc47dbed3173d5e606eeaf377c40d5066c8b`); newest quality run after the log push: https://github.com/Sjwarner516/PREIShare-org-repo/actions/runs/47600876314 (passed)
- Green check is permission to merge: no
- Merged in this step: no

Changed files read from the pull request Files changed tab (not merged):

- docs/handoff/sprint7-topic1-saved-properties-handoff.md
- docs/saved-properties/data-model.md
- docs/saved-properties/delivery-plan.md
- docs/saved-properties/demo-rehearsal.md
- docs/saved-properties/demo-script.md
- docs/saved-properties/feature-brief.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md
- docs/saved-properties/production-readiness.md
- docs/saved-properties/verification-checklist.md
- src/components/layout/navConfig.ts
- src/components/listings/ListingCard.tsx
- src/components/listings/SavePropertyButton.tsx
- src/components/saved/MoreLikeThis.tsx
- src/components/search/SearchResults.tsx
- src/routeTree.gen.ts
- src/routes/saved.tsx
- src/server/saved-properties.test.ts
- src/server/saved-properties.ts
- src/types/index.ts
- src/types/saved-property.ts
- supabase/migrations/20260415000000_saved_properties.sql

No new `.github/workflows` file. No second Vercel project. No migration that creates `properties` again.

## Roles (from docs/ci/pr-approval-roles.md)

- Author: Sydni Warner
- Human reviewer: thortek
- Maintainer: Sydni Warner
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: no
- Privacy is touched, so the author is not the only human on the privacy outcome: no second named human has checked this pull request yet, so privacy is needs-info

This step did not merge.

## AI suggested — not a decision

Chat-assistant reply after the system instruction in docs/ci/ai-pr-review-prompts.md. Task named pull request https://github.com/Sjwarner516/PREIShare-org-repo/pull/2 (`feature/saved-properties`), the Files changed list above, and asked only for sign-in, money, privacy, and product intent. Privacy question: whether another investor could see this shortlist. Scope question: a recreated `properties` table, a second CI workflow, or a new hosting project. The assistant was told: do not approve, do not merge, do not say LGTM, and do not declare PREIshare safe. EXAMPLE_ONLY lines from the prompt pack were ignored.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

- severity: medium
- evidence: `docs/saved-properties/demo-rehearsal.md` records that two-investor privacy was not tested and sign-in, Save, More like this, and remove were not observed. `src/server/saved-properties.ts` and `supabase/migrations/20260415000000_saved_properties.sql` are in this pull request, but the rehearsal does not show a second investor failing to read Investor A's rows.
- category: privacy
- question_for_human: Has a second signed-in investor been used to confirm they cannot see this shortlist, or is privacy still unproven until that check?

### Not found

- category: sign-in
- result: not-found
- note: `src/routes/saved.tsx` redirects a visitor with no session to `/login`, and `src/server/saved-properties.ts` returns "Sign in required." when `getSession()` has no user id; no change was seen that signs the wrong person in.

- category: money
- result: not-found
- note: `src/components/listings/ListingCard.tsx` still prints `asking_price` as a listing display; no payment, refund, or balance change was found in the Saved Properties files.

- category: product intent
- result: not-found
- note: The Files changed list adds `saved_properties` and `/saved`, not a new `properties` table, not a second workflow under `.github/workflows`, and not a new hosting project.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- Finding 1: accepted — human reason: the rehearsal file on this branch says two-investor privacy was not observed, so I will not treat isolation as proven. Privacy outcome is needs-info until thortek (a different person from the author) checks the shortlist rule.
- If there were no findings: I still walked the checklist myself. Reason: not applicable; there was one privacy finding, and I still walked sign-in, money, privacy, and product intent on the diff.

Do not copy EXAMPLE_ONLY lines from the prompt pack as findings about this pull request.

## Human outcomes

Marked by: Sydni Warner. Exactly one outcome per section: pass, fail, or needs-info.

### Sign-in

- Outcome: pass
- What I opened: `src/routes/saved.tsx` (`beforeLoad` redirect to `/login`), `src/server/saved-properties.ts` (`requireSavedSession`, "Sign in required."), `docs/saved-properties/demo-rehearsal.md` (signed-out `/saved` landed on Sponsor sign in)
- Whose data a signed-in investor should see: only their own shortlist

### Money

- Outcome: pass
- What I opened: `src/components/listings/ListingCard.tsx`, `src/components/listings/SavePropertyButton.tsx`, `src/components/saved/MoreLikeThis.tsx`
- Money words found: `asking_price` and `currency` on the listing card as a public listing display. Save and remove do not charge, refund, or change that amount. No balance or payment flow was added.

### Privacy

- Outcome: needs-info
- Human statement: another investor must not see this shortlist
- What I opened: `supabase/migrations/20260415000000_saved_properties.sql` (RLS `user_id = auth.uid()`), `src/routes/saved.tsx`, `src/components/listings/SavePropertyButton.tsx`, `src/server/saved-properties.ts` (session `user.id` only; browser-sent user ids rejected)
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: not yet — thortek has not recorded a privacy check on this pull request, and the author must not be the only human here
- AI "looks fine" used as evidence: no

### Product intent

- Outcome: pass
- This change is still the private Saved Properties shortlist, not a new product: yes. Compared with the overlay brief sentence that PREIshare is for helping people make better real-estate decisions, and with `docs/saved-properties/feature-brief.md`: a signed-in investor keeps a private shortlist of existing properties. The pull request does not invent a different audience or a second app.

## Scope (human)

- Recreated the properties table: no
- Added a second CI workflow: no
- Created a new hosting project: no
- Replaced an existing route or wrote a second pr-ci workflow: no. The migration comments that it does not CREATE `properties`. The only workflow that counts remains `.github/workflows/pr-ci.yml`. Hosting stays the existing Hobby project named in `docs/saved-properties/production-readiness.md`.

## Gate result

- Any section fail or needs-info: yes (privacy is needs-info)
- Ready for the later merge step: no (pr-ci is green, but privacy is not pass and a second human has not checked privacy)
- Merge clicked in this step: no

# Saved Properties pull request description (proposal text)

This file is the text to paste when a later step opens one pull request. It is not an open pull request, not a merge, and not a Production proof.

## Proposal identity

- Repository: this existing PREIshare repo (`docs/saved-properties/delivery-plan.md`).
- Head branch: `feature/saved-properties` (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/demo-script.md`, `docs/saved-properties/demo-rehearsal.md`).
- Target: `main`. A pull request is a proposal, not a merge (`docs/saved-properties/delivery-plan.md`).
- This description does not open GitHub, does not merge, and does not edit `.github/workflows/pr-ci.yml`.

## User-visible change

What the investor can do, as already specified on this branch (`docs/saved-properties/demo-script.md`):

- Sign in with the existing login (heading **Sponsor sign in**, button **Sign in**).
- Click **Save** on a property card and on a search result; the label becomes **Saved**.
- Open **Saved** at `/saved` (not `/saved-properties`) and see **Saved properties**.
- See **More like this** on a saved row (waiting text: **Looking for similar listings…**; empty: **No similar listings yet.**).
- Click **Saved** again to take a property off this account’s list (it may say **Removing…**, then **Save**).
- Sign in as a second person; that person must not see the first shortlist.

This is the same PREIshare app, not a new website (`docs/saved-properties/demo-script.md`, `docs/saved-properties/delivery-plan.md`).

## Privacy risk

The shortlist belongs to the signed-in account, not a shared company list. Hiding **Save** is not the protection (`docs/saved-properties/demo-script.md`). Two investors must never see each other’s saves; the database rule is the lock (`docs/saved-properties/delivery-plan.md`).

What the rehearsal actually recorded (`docs/saved-properties/demo-rehearsal.md`): signed-out `/saved` on the local server sent the visitor to **Sponsor sign in** and did not show **Saved properties**. Two-investor privacy was **not tested**. Sign-in, Save, More like this, and remove were **not observed**. This description does not call tenant isolation proven.

## How to demo

Follow `docs/saved-properties/demo-script.md` on the feature branch, not on Production: sign in as Investor A, save from a card, save on search, open Saved, More like this, remove one, then Investor B.

Local rehearsal already done (`docs/saved-properties/demo-rehearsal.md`): local address `http://localhost:43123/`; signed-out `/saved` worked (redirect to existing login); remaining script steps not observed (no test investor account). That local result is not a Production URL, not a Preview URL, and not a green pr-ci check.

## Checks that must be green

Wait for the existing workflow `.github/workflows/pr-ci.yml`. Do not add a second workflow and do not edit that file (`docs/saved-properties/delivery-plan.md`).

- Workflow name: **PR CI**
- Job name: **Quality checks**
- Step names, spelled as in `.github/workflows/pr-ci.yml`: **Install dependencies**, **Typecheck**, **Build**, **Lint**, **Test**

A green check means those steps passed. It is not approve and not merge (`docs/ci/ai-pr-review-prompts.md`). Human review still uses the checklists already in `docs/ci`, including `docs/ci/ai-pr-review-prompts.md` (advisor only; must not approve, merge, or say LGTM). Merge to `main` only after the green pr-ci check **and** the human review (`docs/saved-properties/delivery-plan.md`).

## Limits

From `docs/saved-properties/delivery-plan.md` and `docs/saved-properties/demo-script.md`:

- Do not scaffold a new app.
- Do not create a new `saved_properties` table.
- Do not add a second CI workflow or a new job such as `saved-properties-ci`.
- Do not create a new Vercel project or a new GitHub repository.
- Do not paste API keys, passwords, tokens, or `.env` values.
- Do not treat localhost, a Preview URL, a 404, or this markdown file as a successful Production ship.
- This script and this description are not proof the change is already on the public Production URL.
- More like this reuses the search the app already had; no second embedding column and no new similarity function.

## Claim-check table

Every factual claim below cites a path that exists on this branch.

| Claim | Path that proves it |
| --- | --- |
| User-visible shortlist is Save, Saved, `/saved`, More like this on this branch | `docs/saved-properties/demo-script.md` |
| Privacy: list belongs to the signed-in account; hiding the button is not the protection | `docs/saved-properties/demo-script.md` |
| Two investors must not see each other’s saves; public site does not have the feature until a later merge | `docs/saved-properties/delivery-plan.md` |
| Rehearsal: signed-out `/saved` went to Sponsor sign in; Save / More like this / remove / Investor B not observed; two-investor privacy not proven | `docs/saved-properties/demo-rehearsal.md` |
| Five quality steps: Install dependencies, Typecheck, Build, Lint, Test under job Quality checks | `.github/workflows/pr-ci.yml` |
| Green pr-ci is not approve or merge; AI review is advisor only | `docs/ci/ai-pr-review-prompts.md` |
| This file does not open or merge a pull request | `docs/saved-properties/delivery-plan.md` (proposal later; this description is paste text only) |

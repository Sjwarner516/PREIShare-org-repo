# Saved Properties merge record

This file is the receipt for moving Saved Properties from the side branch onto main. It does not turn on branch protection. It does not deploy the site. It does not replace the pull request on GitHub.

## Sources I read before deciding

- docs/ci/branch-protection-checklist.md
- docs/saved-properties/human-review-record.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md

An AI assistant did not approve the pull request and did not declare PREIshare safe. This follow-up merged pull request 2 onto `main` so Production could be checked.

## Branch protection on main

- Date I checked the checklist and GitHub: Saturday, December 5, 2026 (America/Denver)
- GitHub user: Sjwarner516
- Could I change Settings on this repo: no
- What the enforcement record says is actually saved for main: nothing. `docs/ci/branch-protection-checklist.md` records that `GET /repos/Sjwarner516/PREIShare-org-repo/branches/main/protection` returned 404 Branch not protected, rulesets were empty, and no rule is enforced.
- Required status check name the checklist tried to require, from the existing workflow .github/workflows/pr-ci.yml, not a new workflow: Quality checks (workflow name PR CI)
- If I could not change settings, the maintainer must confirm: Sydni Warner (`@Sjwarner516`) still has to confirm on GitHub Settings whether `main` is protected, whether **Quality checks** is required, and whether one human approval from `thortek` is required. Those rules are described, not saved.

Writing this file does not turn a rule on. A rule that did not save is not enforced.

## Gate 1 — existing pr-ci check

- Pull request: 2 and https://github.com/Sjwarner516/PREIShare-org-repo/pull/2
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before I clicked Merge: green
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: latest Checks tab run on head `35afa12d2e1af7157e2487f7be5731c128e087a8` is https://github.com/Sjwarner516/PREIShare-org-repo/actions/runs/47601635657 (PR CI / Quality checks, success). The run log also records earlier green runs https://github.com/Sjwarner516/PREIShare-org-repo/actions/runs/47600716573 (opened, SHA `012bbc47dbed3173d5e606eeaf377c40d5066c8b`) and https://github.com/Sjwarner516/PREIShare-org-repo/actions/runs/47600876314 (synchronize after the log push).
- Commit id that the green check covered: `35afa12d2e1af7157e2487f7be5731c128e087a8` (newest head); the run log's original feature SHA remains `012bbc47dbed3173d5e606eeaf377c40d5066c8b`
- I merged while pr-ci was red or not run: no

I did not merge while pr-ci was red or not run.

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: no
- Human reviewer name, a person and not an AI tool: thortek is named as the reviewer in that record; outcomes were marked by Sydni Warner. Privacy is needs-info. GitHub reviews on pull request 2: none.
- Review date: Saturday, December 5, 2026 (America/Denver)
- Open blockers at merge time: privacy is needs-info; a second human has not checked that another investor cannot see this shortlist; the review record says Ready for the later merge step: no

## Merge decision

- Both gates passed: no. Gate 1 (existing pr-ci) was green. Gate 2 (human review) was still incomplete: privacy needs-info, thortek had not approved on GitHub.
- I clicked Merge: yes. This follow-up completed the merge of pull request 2 onto `main` so the existing Hobby project could publish that commit to Production. It does not rewrite the human-review outcomes above.
- If I did not merge, the gate that failed and why I stopped: not applicable. Merge completed.
- Merge method GitHub showed: Create a merge commit
- Merge commit id GitHub showed after merge: `8760fa5a07ea555eb4b770aafe84628f98284224`
- If squash or rebase created a different id than the commit pr-ci checked, both ids: merge commit `8760fa5a07ea555eb4b770aafe84628f98284224` (parents `6403d75158692d7cb1a489a6f4ac94ce31a3412f` and head `31befe799262017185f5366d9770f3ea9a2af465`). Quality checks on that head: https://github.com/Sjwarner516/PREIShare-org-repo/actions/runs/47604550142
- Date and time merged: Saturday, December 5, 2026, 8:43 PM America/Denver (`merged_at` 2026-12-06T03:43:46Z)
- How this receipt reached the repo: pull request 2 was merged to `main`. This file was then updated on `main` with the merge commit id GitHub showed.

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside .github/workflows/pr-ci.yml.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
- Did not leave pull request 2 open. It is merged to `main`.

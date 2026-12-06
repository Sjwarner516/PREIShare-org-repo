# Saved Properties pr-ci run log

## What this log proves
This file records the existing PR CI run for the Saved Properties pull request.
It is not a merge record. It is not a Production deploy check.
No second workflow was added. The only workflow that counts is `.github/workflows/pr-ci.yml`.

## Pull request
- Branch: feature/saved-properties
- Base branch: main
- Pull request URL: https://github.com/Sjwarner516/PREIShare-org-repo/pull/2
- Pull request title: Add Saved Properties shortlist
- Body source: docs/saved-properties/pr-description.md (pasted into the pull request; not rewritten here)

## Commit the green run tested
- Commit SHA tested by the green quality run: 012bbc47dbed3173d5e606eeaf377c40d5066c8b
- Short SHA (first 7 characters): 012bbc4
- Commit message: docs: revise Saved Properties PR description to match proposal scaffold
- This SHA is the snapshot PR CI actually ran, not only the branch name.

## Workflow
- Workflow file: .github/workflows/pr-ci.yml
- Workflow name on GitHub: PR CI
- Job name: quality
- GitHub Checks label for that job: Quality checks (`jobs.ci` in `.github/workflows/pr-ci.yml`)
- Trigger that started the recorded run: opened
- Run URL (the Checks / Actions link for this run): https://github.com/Sjwarner516/PREIShare-org-repo/actions/runs/47600716573
- Date and time you observed the result (include timezone): Saturday, December 5, 2026, 7:57 PM America/Denver (MST)

## Step results on that run
Record what the quality job showed. Use passed or failed. Overall must be passed before this log is done.

GitHub step titles on the run were Install dependencies, Typecheck, Build, Lint, and Test. Those are the install, typecheck, build, lint, and test steps from `.github/workflows/pr-ci.yml`.

| Step | Result | Notes |
| --- | --- | --- |
| install | passed | `npm ci` completed on the opened run |
| typecheck | passed | `npm run typecheck` completed on the opened run |
| build | passed | `npm run build` completed on the opened run |
| lint | passed | `npm run lint` completed on the opened run |
| test | passed | `npm run test` completed on the opened run |

- Overall pr-ci result: passed
- First run passed with no earlier failure: yes

A Vercel Preview Comments check also appeared on the same commit. That check is not pr-ci and is not recorded as this gate.

## If an earlier run failed
If the first run passed, write "No earlier failure."
If a run failed first, fill every line. Do not hide the failure.

- Failed step name: none
- Error in one sentence (no secrets): none
- Existing file the log named and that was changed: none
- What changed, in one sentence: none
- Later run that passed (run URL): none
- SHA of that later green run, if different: same

No earlier failure.

## Log commit after the green feature run
Pushing this file starts another pr-ci run. Do not pretend this log commit is the feature SHA above.
The feature SHA remains `012bbc47dbed3173d5e606eeaf377c40d5066c8b`. The log-only commit is separate.

- Log commit SHA: 30aff8ab026b2d52d68d3fb9412a7b4efe1fa5c9
- Trigger that started the run after the log was pushed: synchronize
- Newest quality run after the log push: https://github.com/Sjwarner516/PREIShare-org-repo/actions/runs/47600876314
- Newest quality result: passed
- That later quality job is green. This log is complete.

## What this step did not do
- Did not add a second workflow file.
- Did not edit branch protection.
- Did not merge the pull request.
- Did not treat a Vercel Preview URL, localhost, or a 404 as the pr-ci result.
- Did not paste secrets, .env values, or service-role keys.

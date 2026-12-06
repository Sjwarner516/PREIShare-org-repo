# Environment variable name check — Saved Properties

This file records **names only**. It does not contain secret values, pasted keys, or connection strings.

Compared:

- `.env.example` (names only; placeholders were not copied)
- `docs/setup/supabase-env-checklist.md`
- `docs/env-var-checklist.md`
- Existing Vercel Hobby project named in `docs/saved-properties/production-deploy-check.md`
- Production URL named in that same deploy check (not a Preview URL, not localhost)

No new Vercel project was created. No new Supabase project was created.

Existing Hobby project: `prei-share-org-repo` (from `docs/saved-properties/production-deploy-check.md` and `docs/vercel-hobby-setup.md`). Production URL used only to identify that host, not as a Preview.

## Name presence on the existing Production environment

| Name | In .env.example | In docs/setup/supabase-env-checklist.md | In docs/env-var-checklist.md | On existing Vercel Production | Ship count |
| --- | --- | --- | --- | --- | --- |
| VITE_SUPABASE_URL | yes | yes | yes | missing | missing |
| VITE_SUPABASE_ANON_KEY | yes | yes | yes | missing | missing |
| SUPABASE_URL | yes | yes | yes | missing | missing |
| SUPABASE_SERVICE_ROLE_KEY | yes | yes | yes | missing | missing |

Extra names from the checklists, if any (names only): none. The two checklists list these four names and warn against `VITE_SUPABASE_SERVICE_ROLE_KEY`; that forbidden name is not a name to add.

Values copied into this file: none.

How Production presence was judged: the Vercel dashboard Environment Variables page for this Hobby project was behind a login wall, so no Preview-only row was counted as present. The live Production client module for `createBrowserSupabaseClient` compiles to always throw `Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY`, with no project host and no key inlined, so those two `VITE_` names were not set for the Production build. `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` were not observed on Production either; they are recorded missing rather than invented as present. Names were not added in this step because values must be pasted only in the dashboard secret field, never here.

## What a missing name would break

One plain sentence per name. No values.

- If `VITE_SUPABASE_URL` is missing on Production: the browser cannot find the existing Supabase project, so sign-in fails and `/saved` cannot load that investor's shortlist.
- If `VITE_SUPABASE_ANON_KEY` is missing on Production: the browser client cannot make Row Level Security requests, so sign-in and saved-property reads fail.
- If `SUPABASE_URL` is missing on Production: server code that reads this unprefixed name cannot reach Supabase, so server functions that list or change saved rows can fail even when the browser name is set.
- If `SUPABASE_SERVICE_ROLE_KEY` is missing on Production: only server paths that read this name break. This name must not gain a `VITE_` prefix, because that prefix would send a key that bypasses Row Level Security to the browser.

May `SUPABASE_SERVICE_ROLE_KEY` use a `VITE_` prefix? no.

## Agent correction log

- Agent invented a secret value or example key: no
- Agent suggested a new Vercel or Supabase project: no
- Preview-only names treated as missing for Production: yes. Nothing Preview-only was counted as present.
- Service role key kept without a VITE_ prefix: yes

# Saved Properties verification checklist

A sponsor or reviewer can follow this list. It is not a second copy of the unit test.

## How to run the checks that already exist

- From the project folder, run `npm run typecheck` (the typecheck script in `package.json`).
- Then run `npm test` (the test script in `package.json`; it runs `vitest run`).
- Those scripts are already what `.github/workflows/pr-ci.yml` runs (`npm run typecheck`, then later `npm run test`).
- Do not add a second GitHub Actions workflow. Do not add a file under `.github/workflows`. Do not edit `pr-ci.yml` for this feature.
- Automated ownership cases live in `src/server/saved-properties.test.ts` and call the exported helper `savedRowBelongsToUser` from `src/server/saved-properties.ts`.

## Two-investor thought experiment (Row Level Security)

- Investor A saves a property. The `saved_properties` row stores A's id in `user_id`, the same id `auth.uid()` returns for A.
- Investor B signs in. B's shortlist query must not return A's row.
- If B tries to remove A's row, Postgres must refuse because the row's `user_id` is not B's `auth.uid()`.
- Policies live in `supabase/migrations/20260415000000_saved_properties.sql` (`user_id = auth.uid()` on select, insert, update, and delete). There is no policy for visitors (`anon`).
- Hiding Save or Remove in the browser is not the protection. Row Level Security is the lock. `savedRowBelongsToUser` must agree with that rule; it does not replace it.

## /saved sign-in gate

- While signed out, open `/saved` (`src/routes/saved.tsx`).
- Expect the app's existing signed-out behavior: `beforeLoad` calls `getCurrentUser` and redirects to `/login`, the same login path the dashboard uses.
- A signed-out visitor must not see another investor's shortlist. The list function must not run for that visit.
- Do not build a new auth system for this check.

## Save and remove

- On a listing card (`src/components/listings/ListingCard.tsx`), Save adds the property for the signed-in investor only. The control then offers Remove. Remove drops that investor's row only. The card does not write a database row itself.
- Search results use the same shared control, `src/components/listings/SavePropertyButton.tsx` (`src/components/search/SearchResults.tsx`). Do not build a second button.
- The button passes only `propertyId`. Owner comes from the session inside `saveProperty` and `removeSavedProperty`. A browser-supplied user id is refused.

## More Like This

- More Like This (`src/components/saved/MoreLikeThis.tsx`) reuses the existing similarity helper `searchPropertiesByText` in `src/lib/property-search.ts`, which already ranks through `match_properties`.
- It does not add a second embedding column, a new pgvector migration, or a recreated `properties` table.
- Similar rows come from the property catalog, not from other investors' `saved_properties` rows.

## Secrets

- No service role key, anon key, password, or live project URL belongs in the test or in this checklist.

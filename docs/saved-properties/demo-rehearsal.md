# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-12-05 (America/Denver)
- Branch: `feature/saved-properties`
- Script followed: `docs/saved-properties/demo-script.md`
- Place: local development server only (`npm run dev`)
- Local address I opened: `http://localhost:43123/`
- This was not the Production URL and not a Preview URL.
- Test investor label (no password): none. I did not sign in as investor-a. This environment had no test investor account for me to use.

## Steps I followed

### Script step: 1. Sign in as Investor A

- What the script told me to do: Open Saved if not signed in, land on the existing login, then sign in as Investor A.
- What I did: Opened `http://localhost:43123/saved` with no sign-in cookies (same as a private window). I did not submit the login form. I did not type a password.
- What I saw (heading, button, list, or error text): HTTP 307 to `/login`, then heading **Sponsor sign in**. Body: “Sign in with your sponsor email and password to manage PREIshare properties you are allowed to see.” Labels **Email**, **Password**, button **Sign in**, link **New sponsor?** I did not see **Saved properties**.
- Result: not observed (login page appeared; sign-in as investor-a was not completed)

### Script step: 2. Save a property from a card

- What the script told me to do: Click **Save** on a property card until it shows **Saved**.
- What I did: Opened `http://localhost:43123/` and `http://localhost:43123/dashboard/listings` while signed out.
- What I saw (heading, button, list, or error text): Home heading **PREIshare**, copy “Investor dashboard shell — starter home route.” Links **Open investor dashboard** and **Search sample properties**. No **Save** button on home. `/dashboard/listings` returned 307 to `/login` and showed **Sponsor sign in** again.
- Result: not observed

### Script step: 3. Show the same control on search results

- What the script told me to do: Click **Save** on one search result.
- What I did: Opened `http://localhost:43123/search` while signed out.
- What I saw (heading, button, list, or error text): Heading **PREIshare property search**. Copy about matching meaning, not only exact words. A **Search** control. No result list and no **Save** button on that page.
- Result: not observed

### Script step: 4. Open Saved

- What the script told me to do: Click the nav label **Saved** and see **Saved properties** for this account.
- What I did: Looked at the signed-out home page and the `/saved` visit above. I did not reach a signed-in shell, so I never clicked a **Saved** nav item.
- What I saw (heading, button, list, or error text): Home HTML did not include a **Saved** nav label. Opening `/saved` while signed out showed **Sponsor sign in**, not **Saved properties** and not “You have not saved any properties yet.”
- Result: not observed (signed-in Saved page never loaded)

### Script step: 5. Open More like this

- What the script told me to do: Point at **More like this** on a saved row.
- What I did: Nothing further. I had no saved row on screen.
- What I saw (heading, button, list, or error text): not observed. I did not see **More like this**, “Looking for similar listings…”, or “No similar listings yet.”
- Result: not observed

### Script step: 6. Remove one

- What the script told me to do: Click **Saved** on that property so it returns to **Save**.
- What I did: Nothing further. I never had a **Saved** button on a card.
- What I saw (heading, button, list, or error text): not observed
- Result: not observed

### Script step: 7. Second investor cannot see the first shortlist

- What the script told me to do: Sign out, sign in as Investor B, open Saved, and confirm A's property is absent.
- What I did: I did not sign in as a second account. I do not have a second test investor account.
- What I saw (heading, button, list, or error text): not observed
- Result: not observed

### Signed-out visit to /saved

- What I did: Requested `http://localhost:43123/saved` with no cookies (private-window equivalent; not still signed in as investor-a).
- Where I landed: `/login` (HTTP 307 `location: /login`, then HTTP 200)
- What I saw: Heading **Sponsor sign in**. Sign-in copy, **Email**, **Password**, **Sign in**, **New sponsor?** I did not see another investor's shortlist. I did not see **Saved properties**.
- Result: worked

## Mismatches with the script

I did not skip the signed-out `/saved` check. I could not complete script steps 1 (finished sign-in) through 7 because there was no test investor account in this rehearsal. Those steps are **not observed**, not passed.

While reading (not from a signed-in screen): `docs/saved-properties/verification-checklist.md` says the control then offers Remove. The demo script uses **Saved**, matching `SavePropertyButton.tsx`. I never reached a signed-in card, so I did not see either label after a successful save.

No local 404 on `/` or `/search`. `/saved` while signed out was a redirect to the existing login, not a host 404.

## Privacy note

- Second test account available: no
- What I tried: Not run. I do not have a second test investor account.
- What I saw: not observed
- Privacy between two investors was not tested. I am not calling it proven.

## What I will tell the sponsor

On the local app at `http://localhost:43123/`, the home page rendered PREIshare. Opening `/saved` while signed out sent me to the existing **Sponsor sign in** page, not to someone else's list. I did not sign in, so I cannot show Save, Saved, More like this, or remove. Two-investor privacy was not tested. This is not a merge, not a green pr-ci check, and not the Production URL.

## Honesty check

I wrote the facts from the screen first. These sentences match what I saw. I removed any sentence an agent added that I did not observe. No password, API key, or `.env` value is in this file.

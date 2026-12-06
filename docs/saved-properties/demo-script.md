# Saved Properties sponsor demo script

Audience: a sponsor who does not write code.
Branch: `feature/saved-properties`
This file is the talk track only. It is not the rehearsal notes and not a pull request.

## Who this is for

We will click through the private Saved list in the PREIshare app you already have. We will not tour code, and we will not claim this is a new website.

## What not to claim

Say these limits out loud if the sponsor asks "is this a new site?"

- This is not a new website and not a new hosting project. It is the same PREIshare app.
- We did not add a second embedding column, and we did not add a new similarity function. More like this reuses the search this app already had.
- This script is not proof the change is merged, and it is not proof it is already on the public Production URL.
- We will not show passwords, keys, or `.env` values.
- Hiding the Save button is not what keeps the list private.
- We did not add a new login page. Unsigned visitors already go to the login this app already has.
- The address is `/saved`, not `/saved-properties`.

## People in the demo

- Investor A: the test account that saves a property. Do not write the password here.
- Investor B: a different test account you already have. Used only to show B cannot see A's shortlist. Do not create a new database.

## Click map

Every beat below must appear in this table. Paths are files that already exist.

| Beat | What you click | Words on screen | File this click maps to | Why this shows the list is private |
| --- | --- | --- | --- | --- |
| Sign in as Investor A | The existing Sign in control on the login page this app already has | Heading Sponsor sign in, then Sign in | `src/routes/saved.tsx` sends a visitor who is not signed in to the existing login page | The shortlist is not a public page. A person who is not signed in does not get this list. |
| Save from a property card | Save | Save, then Saved. While it works: Saving… | `src/components/listings/ListingCard.tsx` and `src/components/listings/SavePropertyButton.tsx` | The save belongs to this signed-in account, not a shared company list. Hiding Save is not the protection. |
| Same control on search | Save on one search result | Save, then Saved. While it works: Saving… | `src/components/search/SearchResults.tsx` and `src/components/listings/SavePropertyButton.tsx` | Search listings are shared. Only the shortlist row is private. |
| Open Saved | Nav label Saved | Path is `/saved`, not `/saved-properties`. Page title Saved properties. Nav title Your saved properties. If the list is empty: You have not saved any properties yet. | `src/components/layout/navConfig.ts` and `src/routes/saved.tsx` | The page loads this account's rows. Do not type a user id in the address. |
| More like this | The More like this block on a saved row | Heading More like this. While it waits: Looking for similar listings… If none: No similar listings yet. | `src/components/saved/MoreLikeThis.tsx` | Suggestions are similar listings, not another investor's private saves. No new embedding column. |
| Remove one | Saved (the same button, now showing Saved) | Saved, then Save. While it works: Removing… | `src/components/listings/SavePropertyButton.tsx` | This account removes its own row. The listing stays for everyone else. Hiding the button is not the protection. |
| Investor B | The Sign out control this app already has, then Sign in as B, then Saved | B does not see A's property. If B has none: You have not saved any properties yet. | `src/routes/saved.tsx` | Same app, different account. The database keeps each shortlist private. Hiding a button would not be enough. |

## Talk track

Say these sentences. Do not paste code. Order: sign in, save from a card, save on search, open Saved, More like this, remove one, then Investor B. More like this comes before remove so that block is still on screen. If you only saved one property, keep that order and say you will take it off the list after the sponsor has seen More like this.

### 1. Sign in as Investor A

Say: We are opening the private Saved list for one signed-in person, using the login this app already has.
Click: If you are not signed in, open Saved. The app sends you to the existing login. Use Investor A. Do not create a new login page. Do not write a password in this script.
You should see: the heading Sponsor sign in, then a signed-in investor home or dashboard.
Privacy, in sponsor words: a person who is not signed in does not get this shortlist. The list belongs to the signed-in account, not a shared company list. Hiding a button is not the protection.

### 2. Save a property from a card

Say: I am adding this property to Investor A's shortlist only. The listing itself stays in the shared catalog.
Click: Save on a property card. Those words are on the button in `SavePropertyButton.tsx`, sitting on the card in `ListingCard.tsx`.
You should see: Save change to Saved. It may briefly say Saving…
Privacy, in sponsor words: this save is for Investor A only. The list belongs to the signed-in account, not a shared company list. Hiding Save is not the protection.

### 3. Show the same control on search results

Say: Search is the shared list. Saving here still makes a private row for this signed-in person.
Click: Save on one search result. Same button, on `SearchResults.tsx`.
You should see: Save change to Saved. It may briefly say Saving…
Privacy, in sponsor words: we did not make the listing private. We added it to this investor's shortlist. The list belongs to the signed-in account, not a shared company list. Hiding the button is not the protection.

### 4. Open Saved

Say: Now we open this account's shortlist. The address ends in /saved.
Click: the nav label Saved.
You should see: the heading Saved properties, and the property you saved. You should not see a box that asks for a user id. If nothing is there yet, the page says You have not saved any properties yet.
Privacy, in sponsor words: this page is this account's list. The list belongs to the signed-in account, not a shared company list. Hiding a button is not the protection.

### 5. Open More like this

Say: These are similar listings, using the search we already had. We did not add a second embedding column or a new similarity function.
Click or point: the More like this block on a saved row.
You should see: the heading More like this. If it is still loading, it says Looking for similar listings… If none come back, it says No similar listings yet. Do not invent results.
Privacy, in sponsor words: these suggestions are not another investor's saved list. The shortlist still belongs to the signed-in account. Hiding a button is not the protection.

### 6. Remove one

Say: We are taking this property off A's list. We are not deleting the listing for everyone.
Click: Saved on that property. There is no separate Remove label in this app. Saved is the same button; it may briefly say Removing… then Save.
You should see: that property leave A's shortlist, or the button return to Save.
Privacy, in sponsor words: only this account's row changes. The list belongs to the signed-in account, not a shared company list. Hiding the button is not the protection.

### 7. Second investor cannot see the first shortlist

Say: Same app, different signed-in person. Investor B must not see what A saved.
Click: the Sign out control this app already has. Do not invent a new logout page. Sign in as Investor B. Open Saved again.
You should see: Investor A's property is absent. B may have their own saves. Those are not A's. If B has none, the page says You have not saved any properties yet.
Privacy, in sponsor words: this is the proof. Hiding a button would not be enough. Each shortlist belongs to the signed-in account, not a shared company list.

## Read-aloud check

- I can say this without opening a code file.
- Every beat maps to a path in the click map.
- No password, key, or `.env` value is in this file.
- I did not claim a new website, a new hosting project, a second embedding column, or a finished Production deploy.
- Button words match `SavePropertyButton.tsx`: Save, Saved, Saving…, Removing…
- The Saved page path is `/saved`.

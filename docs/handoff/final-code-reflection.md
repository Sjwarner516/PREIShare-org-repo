# Reviewer reflection (final code)

Paste-ready note for the two-tutorial / final-code form. It names the private
shortlist **and why**.

---

I kept Saved Properties as a **private shortlist** because a save is one
investor’s working list, not a shared catalog and not a company bulletin.
Two people can save the same published listing; they must not see or change
each other’s rows. The lock is Row Level Security on `saved_properties`
(`user_id = auth.uid()`), plus a session taken from the server, not a user
id sent from the browser. Hiding the Save button is not enough: anyone can
call a URL. The database has to refuse other people’s rows.

Save stores `public.properties` ids (the meaning-search catalog). Sponsor
dashboard cards use `property_listings` ids, which that foreign key cannot
store, so those cards do not offer Save. More Like This reuses the existing
search helper on the saved listing’s title and description — it is not a
second ranking path and it is not another investor’s shortlist.

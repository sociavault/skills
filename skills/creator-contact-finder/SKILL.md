---
name: creator-contact-finder
description: Finds the public ways to reach a creator or brand for business, using the SociaVault API. It reads the bios, business contact fields and bio links on TikTok, Instagram, YouTube, X, Threads, Facebook and Snapchat, follows link-in-bio pages on Linktree, Komi, Pillar, Lnk.Bio and Link.me, and returns each email, booking link, manager or agency contact and website with where it was found and how sure it is, as a table and CSV. Use when someone needs contact details for influencer outreach, partnerships, PR or sponsorships, for one creator or a list such as an influencer-shortlist export. Don't use it to guess addresses, find personal or private contact details, or for private accounts.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Creator Contact Finder

Most creators who want brand deals say how to reach them, but not in one place: an email in the
TikTok bio, a business button on Instagram, a booking form behind a Linktree, a manager's address
in a YouTube description. This skill checks each of those public places and lists every route it
finds, with where it came from.

## 1. Get the data

- If the SociaVault MCP server's tools are available, use them. The tool for each endpoint is
  named in [references/contact-fields.md](references/contact-fields.md).
- Otherwise call the HTTP API: a `GET` to `https://api.sociavault.com` with the key from the
  `SOCIAVAULT_API_KEY` environment variable in the `X-API-Key` header. Never print the key, ask
  for it in the chat or write it to a file. If it isn't set, ask the user to sign up at
  https://sociavault.com/signup and make the key available to the agent.
- If the `sociavault-api` skill is installed, follow its rules for errors, retries and credits.
- A successful answer looks like `{"success": true, "data": {...}, "credits_used": 1}`, with the
  fields under `data`. Lists can come back as objects with numbered keys: read them in key order.
  A failed request has an error status and a body like `{"error": "..."}`, and costs nothing.

## 2. Settle the list

- **Who:** one creator, or a list of handles with their platforms (a CSV from the
  `influencer-shortlist` skill works as it is).
- **Where to look:** the creator's main platform first, then the other accounts it links to.
  Creators often keep their business email on one platform only, usually Instagram or YouTube.
- **Budget:** about 2 to 4 requests per creator: the profile, a second platform and the
  link-in-bio page. Say the total and ask before more than 25 requests.

## 3. Check every public place

For each creator, using [references/contact-fields.md](references/contact-fields.md):

1. **The profile's own contact fields:** Instagram's business email and phone, and YouTube's
   email field. These are often empty, but they're the most reliable when filled.
2. **The bio and the description:** read the text for email addresses, including written-out ones
   such as `name [at] gmail [dot] com` or `name(at)agency.com`. Turn them back into a normal
   address and note that they were written out.
3. **Business words** near an address: "business", "collabs", "brand deals", "booking", "mgmt",
   "management" or "PR" mean it's for exactly this. An address without them may be personal:
   note that.
4. **The bio link:** if it's a link-in-bio page, read it with the `creator-teardown` skill's
   `references/link-in-bio.md`. Those pages carry emails, booking and contact-form links, and
   links to the creator's other accounts. A website link is a route too: give its address and say
   the contact details would be on the site.
5. **The other accounts:** follow the social links you found (on the page, in YouTube's `links`)
   to the creator's other platforms, and check those profiles the same way.

Stop for a creator once you have a business email, or when every place is checked.

## 4. Rate each route

- **Business email:** an address next to business words, or in a business contact field.
- **Manager or agency:** an address or form at a management company or agency.
- **Email:** an address with no business words. It may be personal, so outreach should be brief
  and respectful.
- **Booking or contact form:** a link to a form or a booking page.
- **Website:** the creator's own site, where contact details may be.
- **Messages only:** no public route beyond the platform's direct messages.

Give each one its source (platform and field, or the page it came from) and the date you found
it.

## 5. Rules

- Use only what the creator shows in public. Never guess an address from a name or a domain
  pattern (`firstname@brand.com`), never look one up in a data broker or a leak, and never try
  to get past a captcha or a login to reveal one, as YouTube's hidden email requires.
- Don't collect personal details beyond the contact route: no home addresses, phone numbers that
  aren't business lines, or family members.
- Keep each address exactly as found, apart from undoing the written-out style.

## 6. Write the result

```markdown
# Contacts: <list or creator>, <date, UTC>

<N> creators checked, <B> with a business email, <F> with a form or manager only, <M> with
messages only.

| Creator | Best route | Type | Found in | Other routes |
|---|---|---|---|---|
| @handle | collabs@example.com | Business email | Instagram bio | Linktree form, website |

## Notes
Written-out addresses, personal-looking addresses, routes that may be out of date.

## CSV
creator,platform,best_route,type,source,other_routes,checked_on
```

## 7. Say what the data can't show

- A public address can be out of date, so check the creator's latest posts or bio if outreach
  bounces.
- YouTube hides most business emails behind a captcha, so its email field is usually empty even
  when the channel has one.
- A public contact route isn't permission to send bulk mail. Follow the platform's rules and the
  law where the user and the creator are, such as CAN-SPAM in the US and GDPR in the EU.

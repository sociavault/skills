# Contact fields

Where each platform's profile keeps the bio, the bio link and any contact field. Every endpoint is
a `GET` to `https://api.sociavault.com` with the key in `X-API-Key`, and costs 1 credit. The
fields are under `data`. For link-in-bio pages, see the `creator-teardown` skill's
`references/link-in-bio.md`.

## TikTok

`GET /v1/scrape/tiktok/profile` (MCP tool `tiktok_profile`) with `handle`.

- Bio `data.user.signature`, bio link `data.user.bioLink.link`.
- There's no email field: business emails, when shown, are written in the bio.

## Instagram

`GET /v1/scrape/instagram/profile` (MCP tool `instagram_profile`) with `handle`. The profile is at
`data.data.user`.

- Business contact: `business_email` and `business_phone_number`. They're null unless the
  account is a business account that chose to show them (`should_show_public_contacts`).
- Bio `biography`, main link `external_url`, all bio links `bio_links` (numbered, each with `url`
  and `title`), and the account's `category_name` (such as "Digital creator").

## YouTube

`GET /v1/scrape/youtube/channel` (MCP tool `youtube_channel`) with `handle`.

- `data.email` is usually null: YouTube shows business emails only after a captcha, which the
  skill doesn't get past.
- Description `data.description`, often with an address for business. Channel links `data.links`
  (numbered URLs), with named ones such as `data.instagram` and `data.twitter` when the channel
  lists them. Country `data.country`.

## X

`GET /v1/scrape/twitter/profile` (MCP tool `twitter_profile`) with `handle`.

- Bio `data.legacy.description`. Website `data.legacy.entities.url.urls[0].expanded_url` (the
  real address behind X's short link).

## Threads

`GET /v1/scrape/threads/profile` (MCP tool `threads_profile`) with `handle`.

- Bio `data.biography`, links `data.bio_links` (each with `url`).

## Facebook

`GET /v1/scrape/facebook/profile` (MCP tool `facebook_profile`) with `url`, the page's link.

- Website `data.website`.

## Snapchat

`GET /v1/scrape/snapchat/profile` (MCP tool `snapchat_profile`) with `handle`.

- Bio `data.userProfile.bio`, website `data.userProfile.websiteUrl`, and `data.userProfile.address`
  for businesses that list one.

## LinkedIn

`GET /v1/scrape/linkedin/company` (MCP tool `linkedin_company`) with `url`, for brands.

- Website `data.website`.

## Reading addresses out of text

- A plain address looks like `name@domain.tld`.
- Written-out forms to turn back: `name [at] domain [dot] com`, `name(at)domain.com`,
  `name at domain dot com`, and an emoji such as 📧 or ✉️ before the address.
- Trim punctuation that ends a sentence, and check the domain has a dot and a real ending.

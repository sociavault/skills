# Link-in-bio pages

Most creators put one link in their bio, and it often leads to a page of links. These endpoints
read the five most common ones. Every endpoint is a `GET` to `https://api.sociavault.com` with
the key in `X-API-Key` and the page's link as `url`, and costs 1 credit. The fields are under
`data`.

Find the bio link in the profile first (the `competitor-research` skill's `references/profiles.md`
says where each platform keeps it), then pick the endpoint by its domain.

## Linktree (linktr.ee)

`GET /v1/scrape/linktree` (MCP tool `linktree_page`)

- Bio `data.description`, categories `data.verticals`.
- Links: `data.links`, each with `title`, `url` and `type`.
- Social accounts: one field each, such as `data.instagram`, `data.tiktok`, `data.youtube`, and
  `data.email_address` when the page shows an email. `data.linkPlatforms` lists the platforms the
  links point to.

## Komi (name.komi.io)

`GET /v1/scrape/komi` (MCP tool `komi_page`)

- Names `data.displayName`, bio `data.bio`.
- Every item on the page: `data.links`, each with `title`, `url` and `order`.
- Social accounts: `data.instagram`, `data.tiktok`, `data.youtube`, `data.website` and so on.

## Pillar (pillar.io)

`GET /v1/scrape/pillar` (MCP tool `pillar_page`)

- Names `data.first_name` and `data.last_name`, location `data.location`, contact email
  `data.email`.
- Links: `data.links`, each with `title`, `url` and `clicks`.
- Products: `data.products`, each with `title`, `price` and `url`. This is the clearest view of
  what the creator sells.

## Lnk.Bio (lnk.bio)

`GET /v1/scrape/linkbio` (MCP tool `linkbio_page`)

- Links in page order: `data.links`, each with `url` and `text`.
- Social accounts and contact: `data.instagram`, `data.tiktok`, `data.youtube`, `data.email`,
  `data.whatsapp`, `data.website`.

## Link.me (link.me)

`GET /v1/scrape/linkme` (MCP tool `linkme_page`)

- Names and bio under `data.profile`: `firstName`, `lastName`, `bio`.
- Link groups: `data.profile.webLinks`, each with a `title` and its `links`.
- Counts shown on the page: `data.profile.totalFollowers`.

## What to look for

- The first few links, which the creator puts where most people click.
- Products with prices, courses, newsletters, shops and affiliate links: what the account earns
  from.
- Other accounts it sends people to, which shows where it's building next.

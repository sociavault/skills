# Link in bio (Linktree, Komi, Pillar, Linkbio, Linkme)

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 5 endpoints.

## Linktree

`GET /v1/scrape/linktree` (MCP tool `linktree_page`)

Get a Linktree page (linktr.ee/<username>): the profile, its links, and one field per social account.

Parameters:
- `url` (required): Linktree page URL (https://linktr.ee/<username>)

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `username`: Linktree username
- `profilePictureUrl`: Profile picture URL
- `description`: The page's bio
- `links`: The page's links (`id`, `type`, `title`, `url`)
- `instagram`, `tiktok`, `youtube`, `spotify`, `email_address` and so on: One field per social account, in the page's order
- `verticals`: The page's categories
- `linkPlatforms`: Platforms the links point to

## Komi

`GET /v1/scrape/komi` (MCP tool `komi_page`)

Get a Komi page (<name>.komi.io): the profile, its social accounts, and every item on the page.

Parameters:
- `url` (required): Komi page URL (https://<name>.komi.io/)

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `username`: Komi username
- `displayName`, `firstName`, `lastName`: The creator's names
- `avatar`: Profile picture URL
- `bio`: The page's bio
- `instagram`, `tiktok`, `youtube`, `twitter`, `facebook`, `snapchat`, `website`: Social accounts (null when not set)
- `links`: Every item on the page (`id`, `url`, `title`, `order`, `visible`, `thumbnail`, `type` such as LINK, PRODUCT, PODCAST or YOUTUBE_VIDEO)

## Pillar

`GET /v1/scrape/pillar` (MCP tool `pillar_page`)

Get a Pillar page (pillar.io/<page>): the creator, one field per social account, their links, and their products.

Parameters:
- `url` (required): Pillar page URL (https://pillar.io/<page>)

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `first_name`, `last_name`: The creator's names
- `location`: Location shown on the page
- `email`: Contact email shown on the page
- `instagram`, `tiktok`, `youtube`, `spotify`, `twitter` and so on: One field per social account (empty when not set)
- `links`: The page's links (`id`, `type`, `title`, `url`, `clicks`, `order`)
- `products`: The page's products (`id`, `title`, `price`, `url`, `name`, `description`, `image`)

## Lnk.Bio

`GET /v1/scrape/linkbio` (MCP tool `linkbio_page`)

Get a Lnk.Bio page (lnk.bio/<handle>): the profile, its social accounts, and every link in page order.

Parameters:
- `url` (required): Lnk.Bio page URL (https://lnk.bio/<handle>)

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `handle`: Lnk.Bio handle
- `id`: Page ID
- `instagram`, `email`, `tiktok`, `youtube`, `twitter`, `whatsapp`, `website`, `facebook`: The page's social icons (null when not set)
- `links`: Every link in page order (`url`, `text`)

## Link.me

`GET /v1/scrape/linkme` (MCP tool `linkme_page`)

Get a Link.me page (link.me/<username>): the full profile as the page has it, with its links and sections.

Parameters:
- `url` (required): Link.me page URL (https://link.me/<username>)

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `profile.username`, `profile.firstName`, `profile.lastName`: The creator's names
- `profile.bio`: The page's bio
- `profile.profileImage`: Profile picture URL
- `profile.webLinks`: The page's link groups (`title`, `links`)
- `profile.totalFollowers`, `profile.profileVisitCount`: Counts shown on the page
- `profile.createdAt`, `profile.updatedAt`: When the page was made and last changed

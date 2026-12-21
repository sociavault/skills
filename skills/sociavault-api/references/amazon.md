# Amazon

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 1 endpoint.

## Shop

`GET /v1/scrape/amazon/shop` (MCP tool `amazon_shop`)

Get a creator's Amazon storefront (amazon.com/shop/<handle>): their profile, idea lists, photos, shoppable videos, trending picks and curations. Send the response's pageToken back, unchanged, for the next items.

Parameters:
- `url` (required): Amazon storefront URL (https://www.amazon.com/shop/<handle>)
- `pageToken`: The pageToken from the previous response, sent back unchanged for the next items. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `name`: Storefront name
- `avatar`: Profile picture URL
- `description`: Storefront bio
- `isTopCreator`: Whether Amazon shows the creator as a top creator
- `socials`: The creator's social links, in the order shown (an icon without a link is null)
- `lists`: Idea lists (`title`, `itemCount`, `image`, `url`) and photos (the same fields, with `title` and `itemCount` null)
- `videos`: Shoppable videos (`id`, `title`, `thumbnail`, and `asins` for the products shown)
- `trendingPicks`: Trending products (`url`, `image`, `price`, `discount` in percent)
- `curations`: Curated collections (`title`, `postCount`, `image`, `url`)
- `pageToken`: Send it back for the next items; null on the last page

The profile fields, `trendingPicks` and `curations` come on the first page only. Later pages carry `lists`, `videos` and `pageToken`.

# Finding creators

Searches that turn a brief into candidates, and the public contact fields. Every endpoint is a
`GET` to `https://api.sociavault.com` with the key in `X-API-Key`, and the fields are under
`data`. Each request costs 1 credit.

## TikTok video search

`GET /v1/scrape/tiktok/search/keyword` (MCP tool `tiktok_search_keyword`) with `query`,
`date_posted` (`this-month` or `last-3-months` keeps it current), `sort_by=relevance`, `region`
(the market's country code) and `trim=true`.

- Videos: `data.search_item_list`, about 30 a page. For more, send `data.cursor` as `cursor`
  with the same query and filters.
- Each video: link `url`, caption `desc`, date `create_time` (Unix seconds), views
  `statistics.play_count`. Its creator: `author.unique_id` (the handle) and
  `author.follower_count`.
- The same video can come back from several queries: count each creator once per video.

## TikTok user search

`GET /v1/scrape/tiktok/search/users` (MCP tool `tiktok_search_users`) with `query` and
`trim=true`.

- Accounts: `data.users`, each with `unique_id` (the handle), `nickname` and `follower_count`.
  For more, send `data.cursor` as `cursor`.
- It matches names and handles, not content, so check each account's posts before keeping it.

## YouTube search

`GET /v1/scrape/youtube/search` (MCP tool `youtube_search`) with `query`, and `uploadDate`
(`this_month` or `this_year`) to keep it current.

- Videos: `data.videos`, each with `url`, `title`, `viewCountInt` and the channel in
  `channel.title`, `channel.handle` (decode it if it's URL-encoded) and `channel.id`.
- Subscribers aren't in the search answer: get them from the channel (see the
  `competitor-research` skill's `references/profiles.md`).

## Threads search

`GET /v1/scrape/threads/search` (MCP tool `threads_search`) with `query` and `trim=true`.

- Posts: `data.posts`, 20 to 30 per request, each with `url`, text `caption.text`, likes
  `like_count`, date `taken_at` (Unix seconds) and the author's `user.username`.
- Results are ranked, not recent, so check the dates: a strong post from a year ago says little
  about the account today.

## Public contact fields

- Instagram: the profile (`GET /v1/scrape/instagram/profile` with `handle`) has
  `data.data.user.business_email` and `data.data.user.business_phone_number` on business
  accounts that show them. Both are null otherwise.
- YouTube: the channel (`GET /v1/scrape/youtube/channel`) has `data.email`, usually null.
- Any platform: an email written in the bio, and the bio link. Read link-in-bio pages with the
  `creator-teardown` skill's `references/link-in-bio.md`.
- TikTok's profile has no email field, so use the bio and its link.

## Audience by country

`GET /v1/scrape/tiktok/demographics` (MCP tool `tiktok_demographics`) with `handle` gives a TikTok
creator's audience by country in `data.audienceLocations` (each with `country` and `percentage`).
It costs 26 credits, so use it only for finalists and with the user's agreement.

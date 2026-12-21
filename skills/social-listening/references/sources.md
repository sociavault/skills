# Listening sources

Searches that find mentions, and how to read each answer. Every endpoint is a `GET` to
`https://api.sociavault.com` with the key in `X-API-Key`, and the fields are under `data`. Each
request costs 1 credit. For the comments under a mention, use the `comment-insights` skill's
`references/comments.md`.

## Reddit

**Sitewide:** `GET /v1/scrape/reddit/search` (MCP tool `reddit_search`) with `query`,
`sort=relevance`, `timeframe` (`week`, `month` or `year`) and `trim=true`. Sorting by `top`
instead returns popular posts that barely match, so keep `relevance`.

- Posts: `data.posts`, each with `title`, `subreddit`, `score`, `num_comments`, `created_utc`
  (Unix seconds) and `url`. For more, send `data.after` as `after`.

**Inside one community:** `GET /v1/scrape/reddit/subreddit/search` (MCP tool
`reddit_subreddit_search`) with `subreddit` (no `r/`), `query`, `sort` (`relevance`, `top` or
`new`) and `timeframe`. Posts in `data.posts` with the same fields plus `permalink`. For more,
send `data.cursor` as `cursor`.

## X

`GET /v1/scrape/twitter/search` (MCP tool `twitter_search`) with `query` and `type` set to
`Latest` (newest first) or `Top` (most engaged).

- Posts: `data.posts`, each with text `details.full_text`, date `details.created_at_ms`
  (milliseconds), likes `counts.favorite_count`, reposts `counts.retweet_count`, replies
  `counts.reply_count`, views `views.count` (can be missing), the author's handle
  `core.user_results.result.core.screen_name` and the ID `rest_id`. The link is
  `https://x.com/<handle>/status/<rest_id>`.
- A page can hold only a few posts, especially with `Latest`. For the next page, send
  `data.next_cursor` as `cursor`.
- X's search operators work in `query`: `-from:<handle>` leaves out the brand's own posts, and
  `from:`, `lang:` and quoted phrases work too. Otherwise drop the brand's posts by their handle.

## LinkedIn

`GET /v1/scrape/linkedin/search/posts` (MCP tool `linkedin_search_posts`) with `query` and
`date_posted` (`last-week`, `last-month` or `last-year`).

- Posts: `data.posts`, about 10 a page, each with `url`, text `description`, date
  `datePublished`, `likeCount` and `commentCount`. The author is in `author`, and the link's
  `/posts/<name>_` part names them too.
- For the next page, send `data.cursor` as `cursor`. It's a page number and stops at 11.

## TikTok

`GET /v1/scrape/tiktok/search/keyword` (MCP tool `tiktok_search_keyword`) with `query`,
`date_posted` (`this-month` and so on), `sort_by=relevance` and `trim=true`.

- Videos: `data.search_item_list`, each with `url`, caption `desc`, `create_time` (Unix
  seconds), views `statistics.play_count` and the creator `author.unique_id`. For more, send
  `data.cursor` as `cursor` with the same filters.

## YouTube

`GET /v1/scrape/youtube/search` (MCP tool `youtube_search`) with `query` and `uploadDate`
(`this_week`, `this_month` or `this_year`).

- Videos: `data.videos`, each with `url`, `title`, `viewCountInt`, `publishedTimeText` and
  `channel.title`. For more, send `data.continuationToken` as `continuationToken`.

## Threads

`GET /v1/scrape/threads/search` (MCP tool `threads_search`) with `query` and `trim=true`.

- Posts: `data.posts`, 20 to 30 per request, each with `url`, `caption.text`, `like_count`,
  `taken_at` (Unix seconds) and `user.username`. Results are ranked, not recent, so keep only
  the posts inside the window.

## Google

`GET /v1/scrape/google/search` (MCP tool `google_search`) with `query`, `date_posted`
(`last-week`, `last-month` or `last-year`) and `region` (a country code).

- Results: `data.results`, each with `url`, `title` and `description`. For more, send `page` (2
  to 11).
- Useful for reviews, news and forums outside the social platforms. Searches such as
  `<name> review` or `<name> complaints` narrow it.

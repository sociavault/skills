# Trend sources

Where to look for what's spreading, and how to read each answer. Every endpoint is a `GET` to
`https://api.sociavault.com` with the key in `X-API-Key`, and the fields are under `data` unless a
section says otherwise. Each request costs 1 credit.

## TikTok

**Search this week:** `GET /v1/scrape/tiktok/search/keyword` (MCP tool `tiktok_search_keyword`)
with `query`, `date_posted=this-week`, `sort_by=most-liked`, `region` (the market's country) and
`trim=true`.

- Videos: `data.search_item_list`, about 30 a page. For more, send `data.cursor` as `cursor` with
  the same query and filters.
- Each video: link `url`, caption `desc` (hashtags included), date `create_time` (Unix seconds),
  views `statistics.play_count`, shares `statistics.share_count`, saves
  `statistics.collect_count`, creator `author.unique_id` and followers `author.follower_count`.

**Trending feed:** `GET /v1/scrape/tiktok/trending` (MCP tool `tiktok_trending`) with `region`.
Leave `trim` off: the trimmed answer drops each video's sound.

- Videos: `data.aweme_list`, about 15 per request, with the same fields as above apart from
  followers, which this feed leaves empty. The sound is `music.title`, with its ID in
  `music.id_str`.
- Each request returns a different slice of the feed, so 2 or 3 requests give a better picture
  than one.

**A sound's reach:** `GET /v1/scrape/tiktok/music/details` (MCP tool `tiktok_music_details`)
with the sound's `music.id_str` as `clipId`. `data.music_info.user_count` is how many videos use
it, with its `title` and `author`.

**SociaVault's weekly hashtag list:** https://sociavault.com/data/trending-tiktok-hashtags ranks
the hashtags in TikTok's trending feed each week for the US, the UK, Canada and Australia. It's a
free page, so read it before spending credits on hashtags.

## YouTube

**Search this week:** `GET /v1/scrape/youtube/search` (MCP tool `youtube_search`) with `query`
and `uploadDate=this_week`. Add `sortBy=popular` for the most viewed. (`filter=shorts` doesn't
work together with `uploadDate` or `sortBy`.)

- Videos: `data.videos`, each with `url`, `title`, `viewCountInt`, `publishedTimeText`,
  `lengthSeconds` and `channel.title`. Shorts come separately in `data.shorts`, without view
  counts.

**Trending Shorts:** `GET /v1/scrape/youtube/shorts/trending` (MCP tool
`youtube_shorts_trending`), no parameters. About 30 to 50 Shorts in `data.shorts`, each with
`url`, `title`, `viewCountInt`, `likeCountInt`, `commentCountInt`, `publishDate`, `genre` and
`durationMs`. The list isn't about any one niche: keep what touches it.

## Threads

`GET /v1/scrape/threads/search` (MCP tool `threads_search`) with `query` and `trim=true`.

- Posts: `data.posts`, 20 to 30 per request, each with `url`, text `caption.text`, likes
  `like_count`, date `taken_at` (Unix seconds) and `user.username`.
- Results are ranked rather than recent and can be months old, so keep only posts inside the
  window.

## Reddit

**A niche's subreddits:** `GET /v1/scrape/reddit/subreddit` (MCP tool `reddit_subreddit`) with
`subreddit` (the name without `r/`), `sort=top`, `timeframe=week` and `trim=true`.

- Posts: `data.posts`, each with `title`, `score`, `num_comments`, `created_utc` (Unix seconds),
  `url` and `subreddit`. For more, send `data.after` as `after`.
- This works better than Reddit search for trends. A sitewide search sorted by top returns
  popular posts that only loosely match the words, so if you do use
  `GET /v1/scrape/reddit/search`, sort by `relevance` with `timeframe=week`.

## Pinterest

`GET /v1/scrape/pinterest/search` (MCP tool `pinterest_search`) with `query` and `trim=true`.

- This answer has its list at the top level, not under `data`: the pins are in `pins`, and the
  next page's cursor is in `cursor`.
- Each pin: link `url`, `description` (often blank), date `created_at` (a date string) and
  `images`. There are no save or view counts, so use pins as examples of a visual idea, not as
  proof that it's spreading.

## GitHub, for developer niches

`GET /v1/scrape/github/trending/repositories` (MCP tool `github_trending_repositories`) with
`since` set to `daily`, `weekly` or `monthly`, and optionally `language` (like `python`).

- Repositories: `data.repositories` in rank order, each with `full_name`, `url`, `description`,
  `language`, total stars `stars_count` and stars gained in the period `stars_today` (despite the
  name, it covers the whole `since` period).

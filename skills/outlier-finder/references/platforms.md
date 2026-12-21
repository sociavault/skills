# Platforms

How to pull a fair sample of an account's latest posts on each platform. Every endpoint is a
`GET` to `https://api.sociavault.com` with the key in `X-API-Key`. Fields are under `data` in
the answer. Send parameters URL-encoded and send each cursor back exactly as it came.

Each section lists the endpoint and its MCP tool, how it pages, where the posts are, the fields
for each post and what to drop. The page limits keep a check under about 25 credits; go past
them only when the user agrees.

## TikTok

`GET /v1/scrape/tiktok/videos` (MCP tool `tiktok_videos`)

- Parameters: `handle` (no `@`), `sort_by=latest`. Don't send `trim=true`: the trimmed answer
  leaves out `is_top`, the pinned flag.
- 9 or 10 videos a page. For the next page, send `data.max_cursor` as `max_cursor` while
  `data.has_more` is 1. Page limit: 4.
- Posts: `data.aweme_list`.
- Fields: link `https://www.tiktok.com/@<handle>/video/<aweme_id>`, date `create_time` (Unix
  seconds), views `statistics.play_count`, likes `statistics.digg_count`, comments
  `statistics.comment_count`, shares `statistics.share_count`, saves `statistics.collect_count`,
  caption `desc`, length `video.duration` (milliseconds), sound `music.title`. A slideshow has
  `image_post_info`.
- Drop pinned videos: `is_top` is 1. Don't drop videos on `is_ad`. Some brand accounts have it
  set on every video.
- Transcript: `GET /v1/scrape/tiktok/transcript` (MCP tool `tiktok_transcript`) with the video's
  `url`. The text is in `data.transcript` (WebVTT). It costs 1 credit. Leave
  `use_ai_as_fallback` off unless the user agrees, since it costs 10 credits.

## Instagram Reels

`GET /v1/scrape/instagram/reels` (MCP tool `instagram_reels`)

- Parameters: `handle`, or `user_id` for a faster answer. Don't send `trim=true`: the trimmed
  answer leaves out the pinned flag.
- 12 Reels a page. For the next page, send `data.paging_info.max_id` as `max_id` while
  `data.paging_info.more_available` is true. Page limit: 3.
- Posts: `data.items`. Each Reel is under `media`.
- Fields: link `https://www.instagram.com/reel/<media.code>/`, date `media.taken_at` (Unix
  seconds), views `media.play_count`, likes `media.like_count`, comments `media.comment_count`,
  caption `media.caption.text`.
- Drop pinned Reels: `media.clips_tab_pinned_user_ids` isn't empty. They come first in the list.
- Transcript: `GET /v1/scrape/instagram/transcript` (MCP tool `instagram_transcript`) with the
  post's `url`. The text is in `data.transcripts[0].text`. It takes 10 to 30 seconds, works only
  on videos under 2 minutes and comes back null when nobody speaks.

## Instagram posts

`GET /v1/scrape/instagram/posts` (MCP tool `instagram_posts`)

Use this for photos and carousels, or for the whole grid. For Reels alone, the Reels endpoint
above is simpler.

- Parameter: `handle`.
- 12 posts a page. For the next page, send `data.next_max_id` as `next_max_id` while
  `data.more_available` is true. Page limit: 3.
- Posts: `data.items`.
- Fields: link `https://www.instagram.com/p/<code>/`, date `taken_at` (Unix seconds), type
  `media_type` (1 photo, 2 video, 8 carousel; `product_type` is `clips` for a Reel), views
  `play_count` (videos only, null for photos and carousels), likes `like_count`, comments
  `comment_count`, caption `caption.text`.
- Pinned posts aren't flagged here. Up to 3 come first: drop any of the first 3 posts that's
  older than a post after it.
- Score Reels on views, and photos and carousels on likes plus comments, as two groups.

## YouTube videos

`GET /v1/scrape/youtube/channel-videos` (MCP tool `youtube_channel_videos`)

- Parameters: `handle` (or `channelId`), `sort=latest`, `includeExtras=true`. The extras add
  likes, comments and the exact publish date.
- 30 videos a page. For the next page, send `data.continuationToken` as `continuationToken`.
  Page limit: 2.
- Posts: `data.videos`.
- Fields: link `url`, date `publishDate`, views `viewCountInt`, likes `likeCountInt`, comments
  `commentCountInt`, title `title`, length `lengthSeconds`. Use `publishDate`, not
  `publishedTime`: that one is worked out from text like "2 weeks ago" and can be days off.
- Transcript: `GET /v1/scrape/youtube/video/transcript` (MCP tool `youtube_video_transcript`)
  with the video's `url`. The plain text is in `data.transcript_only_text`, and
  `data.transcript` has the same text in timed segments.

## YouTube Shorts

`GET /v1/scrape/youtube/channel/shorts` (MCP tool `youtube_channel_shorts`)

- Parameters: `handle` (or `channelId`), `sort=newest`.
- About 48 Shorts a page. For the next page, send `data.continuationToken` as
  `continuationToken`. Page limit: 2.
- Posts: `data.shorts`.
- Fields: link `url`, date `publishDate`, views `viewCountInt`, likes `likeCountInt`, comments
  `commentCountInt`, title `title`.
- Transcript: the same endpoint as YouTube videos.

## X

Two steps, because the recent-posts list needs the account's numeric ID.

1. `GET /v1/scrape/twitter/profile` (MCP tool `twitter_profile`) with `handle`. The ID is
   `data.rest_id`.
2. `GET /v1/scrape/twitter/user-tweets-all` (MCP tool `twitter_user_tweets_all`) with
   `user_id`. It returns the latest posts in order, about 20 a page. For the next page, send
   `data.cursor.bottom` as `cursor`. Page limit: 4.

Don't use `twitter/user-tweets` here. It returns the account's most popular posts, which is a
sample of hits.

Where the posts are:

- In `data.result.timeline.instructions`, take the instruction whose `__typename` is
  `TimelineAddEntries` and read its `entries`.
- An entry whose `content.__typename` is `TimelineTimelineItem` holds one post at
  `content.content.tweet_results.result`.
- A `TimelineTimelineModule` entry holds a thread, with each post at
  `content.items[].item.content.tweet_results.result`, or a carousel of follow suggestions. Skip
  items without `tweet_results`.
- The `TimelinePinEntry` instruction holds the pinned post. Note its `rest_id` and drop that post
  wherever it appears, since it usually also sits in the first thread. Skip cursor entries, and
  keep one copy of any post that appears twice.
- If a result's `__typename` is `TweetWithVisibilityResults`, the post is under its `tweet`.

Fields: link `https://x.com/<handle>/status/<rest_id>`, date `details.created_at_ms`
(milliseconds), views `views.count` (a string), likes `counts.favorite_count`, reposts
`counts.retweet_count`, replies `counts.reply_count`, quotes `counts.quote_count`, bookmarks
`counts.bookmark_count`, text `details.full_text`.

Format: each item in `media_entities` has its type at `media_results.result.media_info.__typename`
(`ApiImage` or `ApiVideo`) and a video's length at `media_results.result.media_info.duration_millis`.
No `media_entities` means a text post. Only video posts have something to transcribe.

Drop replies (the result has `reply_to_results`, which includes the account's replies in its own
threads) and reposts (the text starts with `RT @`). Keep quote posts: they're the account's own.
The quoted post is at `quotedPostResults.result`. When a winner quotes another post, say so,
since some of its reach may come from the post it quotes.

For the per-view comparison, reposts stand in for shares, bookmarks for saves and replies for
comments. Report quotes on their own. Most post texts end in a `t.co` link: cut it when quoting.

Transcript of a video post: `GET /v1/scrape/twitter/tweet/transcript` (MCP tool
`twitter_tweet_transcript`) with the post's `url`. The text is in `data.transcript`, which is
null, at no charge, when there's no speech to transcribe.

## Facebook reels

`GET /v1/scrape/facebook/profile/reels` (MCP tool `facebook_profile_reels`)

- Parameter: `url`, the page's link.
- 10 reels a page. The next page needs both values from the last answer: `data.next_page_id` as
  `next_page_id` and `data.cursor` as `cursor`. Page limit: 3.
- Posts: `data.reels`.
- Fields: link `url`, date `creation_time`, views `view_count` (rounded, like 103000). There are
  no likes or comments in this list.
- Transcript: `GET /v1/scrape/facebook/post/transcript` (MCP tool `facebook_post_transcript`)
  with the reel's `url`. The text is in `data.transcript`.

## Facebook posts

`GET /v1/scrape/facebook/profile/posts` (MCP tool `facebook_profile_posts`)

- Parameter: `url` (or `pageId`, which is faster).
- Only 3 posts a page, so 20 posts take 7 requests. For the next page, send `data.cursor` as
  `cursor`. Page limit: 7.
- Posts: `data.posts`.
- Fields: link `url`, date `publishTime` (Unix seconds), reactions `reactionCount`, comments
  `commentCount`, shares `share_count`, views `videoViewCount` (video posts only), text `text`.
- Score on reactions plus comments plus shares, since photo posts have no views. A post with
  `videoViewCount` is a video.

## Threads

`GET /v1/scrape/threads/user-posts` (MCP tool `threads_user_posts`)

- Parameter: `handle`. Don't send `trim=true`: the trimmed answer leaves out replies, reposts
  and quotes.
- One page. Threads shows only about the last 20 to 30 posts publicly.
- Posts: `data.posts`.
- Fields: link `url`, date `taken_at` (Unix seconds), likes `like_count`, replies
  `text_post_app_info.direct_reply_count`, reposts `text_post_app_info.repost_count`, quotes
  `text_post_app_info.quote_count`, text `caption.text`. There are no views.
- Score on likes plus replies plus reposts plus quotes.
- Pinned posts aren't flagged. A pinned post comes first: drop the first post if it's older than
  the second.

## Bluesky

`GET /v1/scrape/bluesky/user/posts` (MCP tool `bluesky_user_posts`)

- Parameter: `handle`, like `nytimes.com`.
- 30 posts a page, newest first. For the next page, send `data.cursor` as `cursor`. Page limit:
  2.
- Posts: `data.feed`.
- Fields: date `record.createdAt`, likes `likeCount`, reposts `repostCount`, replies
  `replyCount`, quotes `quoteCount`, text `record.text`. Build the link from `uri`, whose last
  part is the post's key: `https://bsky.app/profile/<handle>/post/<key>`. There are no views.
- Keep only posts whose `author.handle` is the account: the feed includes other accounts' posts
  that the account reposted. Drop replies (`record.reply` is present).
- Score on likes plus reposts plus replies plus quotes.

## Telegram

`GET /v1/scrape/telegram/channel/posts` (MCP tool `telegram_channel_posts`)

- Parameter: `handle`, the channel's username.
- 20 posts a page. Within a page they run from oldest to newest, and each next page goes further
  back. For the next page, send `data.cursor` as `cursor` while `data.has_more` is true. Page
  limit: 2.
- Posts: `data.posts`.
- Fields: link `url`, date `published_at`, views `view_count`, reactions `reaction_count`, text
  `text`. `forwarded_from` is set on posts forwarded from another channel: keep them in the
  usual, but say so when one is a winner.

## Truth Social

`GET /v1/scrape/truthsocial/user/posts` (MCP tool `truthsocial_user_posts`)

- Parameters: `handle`, `trim=true`.
- 20 posts a page, newest first. For the next page, send `data.next_max_id` as `next_max_id`.
  Page limit: 4. A busy account can fill a page in one day, so check the dates before paging
  further.
- Posts: `data.posts`.
- Fields: link `url`, date `created_at`, likes `favourites_count`, reposts `reblogs_count`,
  replies `replies_count`, text `text`. There are no views.
- Score on likes plus reposts plus replies.

## Kwai

`GET /v1/scrape/kwai/user/posts` (MCP tool `kwai_user_posts`)

- Parameters: `handle`, `count=50` (the most a page allows).
- For the next page, send `data.cursor` as `cursor` while `data.has_more` is true. Page limit: 2.
- Posts: `data.posts`.
- Fields: link `url`, date `created_at`, views `view_count`, likes `like_count`, comments
  `comment_count`, shares `forward_count`, caption `caption`. Captions come HTML-escaped (like
  `&atilde;`), so decode them before quoting.

## Twitch

`GET /v1/scrape/twitch/user/videos` (MCP tool `twitch_user_videos`)

- Parameters: `handle`, `sort_by=TIME`, and `filter_by` set to `ARCHIVE` (past broadcasts),
  `HIGHLIGHT` or `UPLOAD`. Check one type at a time, so a highlight isn't measured against a
  full broadcast.
- Up to 100 videos a page. For the next page, send `data.cursor` as `cursor` while
  `data.hasNextPage` is true. Page limit: 1 is usually enough.
- Posts: `data.videos`.
- Fields: link `https://www.twitch.tv/videos/<id>`, date `publishedAt`, views `viewCount`, title
  `title`, length `lengthSeconds`, category `game.displayName`.

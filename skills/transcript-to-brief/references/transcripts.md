# Transcripts

Where to get each platform's transcript and how to read the answer. Every endpoint is a `GET` to
`https://api.sociavault.com` with the key in `X-API-Key`, and the fields are under `data` in the
answer. Send the video's link URL-encoded, as `url`.

`credits_used` in each answer says what the request cost. Several of these cost nothing when
there's no transcript to return.

## TikTok

`GET /v1/scrape/tiktok/transcript` (MCP tool `tiktok_transcript`)

- Parameters: `url`. Add `language` (a 2-letter code such as `en` or `es`) to pick the caption
  language when a video has more than one.
- Text: `data.transcript`, in WebVTT (a `WEBVTT` header, then a time range and a line of text
  per cue).
- Timed: `data.transcript_with_timestamp`, numbered entries with `start` and `end` in seconds and
  `text`.
- Cost: 1 credit. `use_ai_as_fallback=true` makes a transcript for videos that have none, for 10
  credits more. Only use it with the user's agreement.
- The answer doesn't say which caption languages exist. For a video in two languages, a second
  request with `language` set to the other one may return the missing lines, for 1 credit.

## Instagram

`GET /v1/scrape/instagram/transcript` (MCP tool `instagram_transcript`)

- Parameter: `url` of a post or Reel.
- Text: `data.transcripts`, one entry per video (a carousel has several), each with `text`. The
  video's length is in `data.duration_seconds`. There are no timestamps.
- The text is made by AI from the audio, which can take up to 30 seconds. It's null when nobody
  speaks.
- Cost: 1 credit for videos up to 2 minutes. A longer video gets a 400 whose `error` gives its
  length, the opt-in parameter for long videos and the price, 10 credits per started minute.
  Pass that on and only retry with the opt-in if the user agrees.

## YouTube

`GET /v1/scrape/youtube/video/transcript` (MCP tool `youtube_video_transcript`)

- Parameter: `url` of a video or Short.
- Text: `data.transcript_only_text`.
- Timed: `data.transcript`, numbered segments with `text`, `startMs` and `startTimeText` (like
  `0:41`). The language is in `data.language`, as a name like `English`.
- `data.captionTracks` lists the video's caption tracks, each with `languageCode`. An automatic
  track has `kind` set to `asr`. You can't ask for a different track, so mark a video whose
  speech is in another language partial.
- The text has doubled spaces, line breaks mid-sentence and tags like `[Music]`. Clean them
  before quoting.
- A 404 can come back for a video that exists, with an error saying it doesn't. Retry once, then
  mark it failed rather than telling the user the video is gone.
- Cost: 1 credit.

## X

`GET /v1/scrape/twitter/tweet/transcript` (MCP tool `twitter_tweet_transcript`)

- Parameter: `url` of a post with a video.
- Text: `data.transcript`, made by AI from the audio. The video's length is in
  `data.duration_seconds`. There are no timestamps.
- `data.transcript` is null when the post has no video, and that request costs nothing.

## Facebook posts and reels

`GET /v1/scrape/facebook/post/transcript` (MCP tool `facebook_post_transcript`)

- Parameter: `url` of the post or reel.
- Text: `data.transcript`. Its length is in `data.duration_seconds`.
- Cost: 1 credit.

## Facebook ads

`GET /v1/scrape/facebook-ad-library/ad/transcript` (MCP tool `facebook_ad_library_ad_transcript`)

- Parameters: `id` (the ad's library ID) or `url` (its Ad Library link).
- Text: `data.transcript`. `data.transcript_available` says whether there was one. It costs
  nothing when there isn't.
- To find an advertiser's video ads, use `GET /v1/scrape/facebook-ad-library/search` (MCP tool
  `facebook_ad_library_search`) with `query` and `media_type=VIDEO`. The ads are in
  `data.searchResults`, each with its ID in `ad_archive_id`, the advertiser in `page_name` and
  its link in `url`.

## LinkedIn

`GET /v1/scrape/linkedin/post/transcript` (MCP tool `linkedin_post_transcript`)

- Parameter: `url` of the post.
- Text: `data.transcript`. LinkedIn exposes a transcript for only some videos. When it doesn't,
  `data.transcriptNotAvailable` is true and the request costs nothing.

## Reddit

`GET /v1/scrape/reddit/post/transcript` (MCP tool `reddit_post_transcript`)

- Parameters: `url`, the post's link or its `v.redd.it` video link. `language` defaults to `en`.
- Text: `data.transcript`. The captions with their times are in `data.raw_vtt` (WebVTT), and
  `data.transcriptNotAvailable` is true when there are none.
- The text comes from scrolling captions, so phrases repeat. Read past the repeats.
- Cost: 1 credit.

## Kick

`GET /v1/scrape/kick/clip/transcript` (MCP tool `kick_clip_transcript`)

- Parameter: `url` of the clip, like `https://kick.com/<channel>/clips/<id>`.
- Text: `data.transcript`, from the clip's captions. It's null, and the request costs nothing,
  when the clip has no captions.
- The clip's title, views and length come from `GET /v1/scrape/kick/clip` (MCP tool
  `kick_clip`), under `data.clip`.

## Finding videos on a topic

### TikTok search

`GET /v1/scrape/tiktok/search/keyword` (MCP tool `tiktok_search_keyword`)

- Parameters: `query`, `date_posted` (`this-week`, `this-month`, `last-3-months` and so on),
  `sort_by` (`relevance`, `most-liked` or `date-posted`), `trim=true`.
- Videos: `data.search_item_list`, each with `url`, `desc` (the caption), `create_time` (Unix
  seconds), `video.duration` (milliseconds), the account in `author.unique_id` and its
  followers in `author.follower_count`. The counts are in `statistics`: `play_count` (views),
  `digg_count` (likes), `comment_count`, `share_count` and `collect_count` (saves).
- About 30 videos a page. For the next page, send `data.cursor` as `cursor` with the same query
  and filters.

### YouTube search

`GET /v1/scrape/youtube/search` (MCP tool `youtube_search`)

- Parameters: `query`, and optionally `uploadDate` (`this_week`, `this_month`, `this_year`) or
  `sortBy` (`relevance` or `popular`).
- Videos: `data.videos`, each with `url`, `title`, `viewCountInt`, `publishedTimeText` (like "5
  years ago"), `lengthSeconds` and the channel's name in `channel.title`. `channel.handle` can
  come URL-encoded, so decode it. `publishedTime` looks like a date but is worked out from
  `publishedTimeText`, so use the text. Shorts come separately in `data.shorts`, without view
  counts.
- For the next page, send `data.continuationToken` as `continuationToken`.

### An account's latest videos

See the `outlier-finder` skill's `references/platforms.md`, or the platform's file in the
`sociavault-api` skill.

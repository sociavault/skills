# TikTok

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 19 endpoints.

## Profile

`GET /v1/scrape/tiktok/profile` (MCP tool `tiktok_profile`)

Scrapes a public TikTok profile

Parameters:
- `handle` (required): TikTok handle

Credits: 1 credit per request.

Fields in the docs' example answer: `data.itemList`, `data.user.id`, `data.user.shortId`, `data.user.uniqueId`, `data.user.nickname`, `data.user.avatarLarger`, `data.user.avatarMedium`, `data.user.avatarThumb`, `data.user.signature`, `data.stats.followerCount`, `data.stats.followingCount`, `data.stats.heart`, `data.stats.heartCount`, `data.stats.videoCount`, `data.stats.diggCount`, `data.stats.friendCount`, `data.statsV2.followerCount`, `data.statsV2.followingCount`, `data.statsV2.heart`, `data.statsV2.heartCount`, `data.statsV2.videoCount`, `data.statsV2.diggCount`, `data.statsV2.friendCount`.

## User's Audience Demographics

`GET /v1/scrape/tiktok/demographics` (MCP tool `tiktok_demographics`)

Returns audience demographic data for a TikTok user. Currently includes audience country distribution.

Parameters:
- `handle` (required): TikTok handle

Credits: 26 credits per request.

Fields in the docs' example answer: `data.audienceLocations.0.country`, `data.audienceLocations.0.countryCode`, `data.audienceLocations.0.count`, `data.audienceLocations.0.percentage`, `data.audienceLocations.1.country`, `data.audienceLocations.1.countryCode`, `data.audienceLocations.1.count`, `data.audienceLocations.1.percentage`, `data.audienceLocations.2.country`, `data.audienceLocations.2.countryCode`, `data.audienceLocations.2.count`, `data.audienceLocations.2.percentage`.

## Profile Videos

`GET /v1/scrape/tiktok/videos` (MCP tool `tiktok_videos`)

Scrapes videos from a TikTok profile. Pass cursor to get more videos.

Parameters:
- `handle` (required): TikTok handle
- `user_id`: TikTok user id. Use this for faster responses.
- `sort_by` (one of `latest`, `popular`): What to sort by (latest or popular)
- `region`: Two-letter country code the videos are requested from, like US, GB or FR (default US). Use the creator's country when their videos don't come back, or to get each video's TikTok Shop product (anchors and shop_product_url) from that country's shop, as ID for Indonesia.
- `max_cursor`: Cursor to get more videos. Get 'max_cursor' from previous response.
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `aweme_list[0].image_post_info.images`: The images of a slideshow post, one entry per image
- `aweme_list[0].video.dynamic_cover.url_list`: Thumbnail
- `aweme_list[0].statistics`: All the counts for views, likes, comments, etc. will be in this key
- `aweme_list[0].statistics.play_count`: Views
- `aweme_list[0].statistics.digg_count`: Likes
- `aweme_list[0].aweme_id`: The video's ID. TikTok calls a video an aweme throughout its answers.
- `aweme_list[0].video.play_addr.url_list`: Video without watermark
- `aweme_list[0].is_ad`: Whether the tiktok is an ad. Make sure you're looking at the is_ad field and not the is_ads field
- `aweme_list[0].is_top`: is_top: 1 means the tiktok is pinned
- `aweme_list[0].is_eligible_for_commission`: If video is promoting an item from tiktok shop

## Video Info

`GET /v1/scrape/tiktok/video-info` (MCP tool `tiktok_video_info`)

Scrapes data from a TikTok video

Parameters:
- `url` (required): TikTok video URL
- `get_transcript`: Get transcript of the video
- `region`: Two-letter country code the video is requested from, like US, GB or FR (default US). Some videos only load from their own country, as videos from the Philippines often need PH. A video's TikTok Shop product (anchors and shop_product_url) comes back only from the shop's country: use ID for a product from an Indonesian shop.
- `trim`: Set to true to get a trimmed response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `image_post_info.images`: The images of a slideshow post, one entry per image
- `aweme_detail.video.download_no_watermark_addr.url_list[0]`: The URL of the video
- `digg_count`: The like count. TikTok calls likes diggs.
- `is_ad`: Whether the tiktok is an ad. Make sure you're looking at the is_ad field and not the is_ads field

## Transcript

`GET /v1/scrape/tiktok/transcript` (MCP tool `tiktok_transcript`)

Returns the transcript from a TikTok video. Enable the AI fallback option to generate a transcript when one is not natively available: note this costs 10 credits instead of 1.

Parameters:
- `url` (required): TikTok video URL
- `language`: Language of the transcript. 2 letter language code, ie 'en', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'zh'
- `use_ai_as_fallback`: Set to 'true' to use AI as a fallback to get the transcript if the transcript is not found. Adds 10 credits to the base cost.

Credits: 1 credit (or 10 credits with AI fallback).

Fields in the docs' example answer: `data.id`, `data.url`, `data.transcript`.

## TikTok Live

`GET /v1/scrape/tiktok/live` (MCP tool `tiktok_live`)

Scrapes a TikTok user's live stream

Parameters:
- `handle` (required): TikTok handle

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.liveRoomUserInfo.uniqueId`: Streamer's TikTok username
- `data.liveRoomUserInfo.nickname`: Streamer's display name
- `data.liveRoomUserInfo.id`: Streamer's user ID
- `data.liveRoomUserInfo.secUid`: Streamer's secure user ID
- `data.liveRoomUserInfo.followerCount`: Streamer's follower count
- `data.liveRoomUserInfo.followingCount`: Streamer's following count
- `data.liveRoomUserInfo.avatarLarger`: Streamer's profile picture (high-res)
- `data.liveRoomUserInfo.signature`: Streamer's bio
- `data.liveRoomUserInfo.roomId`: Live room ID
- `data.liveRoomUserInfo.status`: User's live status (`4` = currently live)
- `data.liveRoom.title`: Live stream title
- `data.liveRoom.startTime`: Unix timestamp of when the stream started
- `data.liveRoom.coverUrl`: Live stream cover image URL
- `data.liveRoom.status`: Stream status (`4` = live)
- `data.liveRoom.liveRoomStats.userCount`: Current viewer count
- `data.liveRoom.liveRoomStats.enterCount`: Total unique viewers who entered
- `data.liveRoom.streamData.pull_data.stream_data`: JSON string containing stream URLs: parse it to get FLV, HLS (m3u8), and CMAF URLs at various quality levels (origin, uhd_60, hd_60, hd, sd, ld)
- `data.liveRoom.streamData.pull_data.options.qualities[]`: Available stream quality options with `name` (e.g. `1080p60`, `720p`) and `sdk_key`
- `data.liveRoom.streamId`: Unique stream identifier
- `data.liveRoom.liveSubOnly`: Whether the stream is subscriber-only
- `data.liveRoom.gameTagId`: Game category tag (for gaming streams)

## Comments

`GET /v1/scrape/tiktok/comments` (MCP tool `tiktok_comments`)

Scrapes comments from a TikTok video

Parameters:
- `url` (required): TikTok video URL
- `cursor`: Cursor to get more comments. Get 'cursor' from previous response.
- `trim`: Set to true to get a trimmed response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.comments[].cid`: Unique comment ID
- `data.comments[].text`: Comment text
- `data.comments[].create_time`: Unix timestamp of when the comment was posted
- `data.comments[].digg_count`: Number of likes on the comment
- `data.comments[].reply_comment_total`: Number of replies to this comment
- `data.comments[].comment_language`: Language code of the comment (e.g. `en`)
- `data.comments[].is_author_digged`: Whether the video author liked this comment
- `data.comments[].author_pin`: Whether the video author pinned this comment
- `data.comments[].reply_id`: ID of the parent comment (`0` if top-level)
- `data.comments[].aweme_id`: ID of the video this comment belongs to
- `data.comments[].image_list`: Attached images (if any)
- `data.comments[].label_list[].text`: Labels like "Creator liked"
- `data.comments[].user.unique_id`: Commenter's TikTok username
- `data.comments[].user.nickname`: Commenter's display name
- `data.comments[].user.uid`: Commenter's user ID
- `data.comments[].user.sec_uid`: Commenter's secure user ID
- `data.comments[].user.avatar_thumb.url_list[0]`: Commenter's profile picture
- `data.total`: Total number of comments on the video
- `data.has_more`: Whether more comments are available (`1` = yes)
- `data.cursor`: Pagination cursor: pass as `cursor` parameter to get the next page

## Comment Replies

`GET /v1/scrape/tiktok/comment-replies` (MCP tool `tiktok_comment_replies`)

Scrapes replies to a TikTok comment

Parameters:
- `comment_id` (required): TikTok comment ID. This is the cid from the comments endpoint.
- `url` (required): TikTok video URL. This is the url from the comments endpoint.
- `cursor`: Cursor to get more replies. Get 'cursor' from previous response.

Credits: 1 credit per request.

Fields in the docs' example answer: `data.cursor`, `data.has_more`, `data.status_code`, `data.status_msg`, `data.extra.fatal_item_ids`, `data.extra.logid`, `data.extra.now`, `data.log_pb.impr_id`, `data.comments.0.aweme_id`, `data.comments.0.cid`, `data.comments.0.collect_stat`, `data.comments.0.comment_language`, `data.comments.0.comment_post_item_ids`, `data.comments.0.create_time`, `data.comments.0.digg_count`, `data.comments.0.fold_status`.

## Following

`GET /v1/scrape/tiktok/following` (MCP tool `tiktok_following`)

Scrapes accounts that a TikTok user follows

Parameters:
- `handle` (required): TikTok handle
- `min_time`: Used to paginate. Get 'min_time' from previous response.
- `trim`: Set to true to get a trimmed response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.followings[].unique_id`: User's TikTok username
- `data.followings[].nickname`: User's display name
- `data.followings[].uid`: User's numeric ID
- `data.followings[].sec_uid`: User's secure user ID (use for profile lookups)
- `data.followings[].signature`: User's bio
- `data.followings[].follower_count`: User's follower count
- `data.followings[].following_count`: User's following count
- `data.followings[].total_favorited`: Total likes received across all videos
- `data.followings[].aweme_count`: Number of videos posted
- `data.followings[].favoriting_count`: Number of videos the user has liked
- `data.followings[].avatar_larger.url_list[0]`: Profile picture (high-res)
- `data.followings[].avatar_medium.url_list[0]`: Profile picture (medium)
- `data.followings[].region`: 2-letter country code
- `data.followings[].verification_type`: Verification status (`1` = verified)
- `data.followings[].create_time`: Account creation Unix timestamp
- `data.total`: Total number of accounts followed
- `data.has_more`: Whether more results are available
- `data.min_time`: Pagination cursor: pass as `min_time` parameter to get the next page

## Followers

`GET /v1/scrape/tiktok/followers` (MCP tool `tiktok_followers`)

Scrapes followers of a TikTok account

Parameters:
- `handle`: TikTok handle
- `user_id`: User id. Use this for faster response times.
- `min_time`: Used to paginate. Get 'min_time' from previous response.
- `trim`: Set to true to get a trimmed response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.followers[].unique_id`: Follower's TikTok username
- `data.followers[].nickname`: Follower's display name
- `data.followers[].uid`: Follower's numeric ID
- `data.followers[].sec_uid`: Follower's secure user ID (use for profile lookups)
- `data.followers[].signature`: Follower's bio
- `data.followers[].follower_count`: Follower's own follower count
- `data.followers[].following_count`: Follower's following count
- `data.followers[].total_favorited`: Total likes received across all videos
- `data.followers[].aweme_count`: Number of videos posted
- `data.followers[].favoriting_count`: Number of videos they've liked
- `data.followers[].avatar_larger.url_list[0]`: Profile picture (high-res)
- `data.followers[].avatar_medium.url_list[0]`: Profile picture (medium)
- `data.followers[].region`: 2-letter country code
- `data.followers[].verification_type`: Verification status (`1` = verified)
- `data.followers[].create_time`: Account creation Unix timestamp
- `data.total`: Total number of followers
- `data.has_more`: Whether more results are available
- `data.min_time`: Pagination cursor: pass as `min_time` parameter to get the next page

## Search Users

`GET /v1/scrape/tiktok/search/users` (MCP tool `tiktok_search_users`)

Scrapes TikTok users matching a search query

Parameters:
- `query` (required): Search query for users
- `cursor`: Cursor to get more users. Get 'cursor' from previous response.
- `trim`: Set to true to get a trimmed response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.user_list[].user_info.unique_id`: User's TikTok username
- `data.user_list[].user_info.nickname`: User's display name
- `data.user_list[].user_info.uid`: User's numeric ID
- `data.user_list[].user_info.sec_uid`: User's secure user ID (use for profile lookups)
- `data.user_list[].user_info.signature`: User's bio
- `data.user_list[].user_info.follower_count`: Follower count
- `data.user_list[].user_info.following_count`: Following count
- `data.user_list[].user_info.total_favorited`: Total likes received across all videos
- `data.user_list[].user_info.aweme_count`: Number of videos posted
- `data.user_list[].user_info.custom_verify`: Verification label (e.g. `Verified account`)
- `data.user_list[].user_info.avatar_larger.url_list[0]`: Profile picture (high-res)
- `data.user_list[].user_info.avatar_medium.url_list[0]`: Profile picture (medium)
- `data.user_list[].user_info.search_user_desc`: User bio with search highlighting
- `data.user_list[].user_info.search_user_name`: Username with search highlighting
- `data.cursor`: Pagination cursor: pass as `cursor` parameter to get the next page
- `data.has_more`: Whether more results are available (`1` = yes)

## Search by Hashtag

`GET /v1/scrape/tiktok/search/hashtag` (MCP tool `tiktok_search_hashtag`)

Scrapes TikTok videos by hashtag.

If a hashtag that's in use returns "TikTok did not return an exact match for this hashtag", get its videos with [Hashtag Videos by ID](https://docs.sociavault.com/api-reference/tiktok/hashtag-videos) instead.

Parameters:
- `hashtag` (required): Hashtag to search for (without #)
- `region`: Region the proxy will be set to. Note: this isn't going to grab you all tiktoks from this region, you're just setting the proxy there.
- `cursor`: Cursor to get more videos. Get 'cursor' from previous response.
- `trim`: Set to true to get a trimmed response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.aweme_list[].aweme_id`: Video ID
- `data.aweme_list[].desc`: Caption/description text (includes hashtags)
- `data.aweme_list[].create_time`: Unix timestamp of when the video was posted
- `data.aweme_list[].statistics.play_count`: Total views
- `data.aweme_list[].statistics.digg_count`: Likes
- `data.aweme_list[].statistics.comment_count`: Comments
- `data.aweme_list[].statistics.share_count`: Shares
- `data.aweme_list[].statistics.collect_count`: Bookmarks/saves
- `data.aweme_list[].statistics.download_count`: Downloads
- `data.aweme_list[].video.play_addr.url_list[0]`: Video playback URL
- `data.aweme_list[].video.cover.url_list[0]`: Thumbnail image URL
- `data.aweme_list[].video.duration`: Video duration in milliseconds
- `data.aweme_list[].author.unique_id`: Author's TikTok username
- `data.aweme_list[].author.nickname`: Author's display name
- `data.aweme_list[].author.sec_uid`: Author's secure user ID
- `data.aweme_list[].music.title`: Sound/music title
- `data.aweme_list[].music.author`: Sound/music artist
- `data.aweme_list[].music.play_url.url_list[0]`: Audio playback URL
- `data.cursor`: Pagination cursor: pass as `cursor` parameter to get the next page
- `data.has_more`: Whether more results are available (`1` = yes)

## Hashtag Videos by ID

`GET /v1/scrape/tiktok/hashtag/videos` (MCP tool `tiktok_hashtag_videos`)

Gets the videos for a TikTok hashtag by its numeric hashtag ID.

Use it when [Search by Hashtag](https://docs.sociavault.com/api-reference/tiktok/search-hashtag) returns "TikTok did not return an exact match for this hashtag" for a hashtag that's in use. Any video that uses the hashtag has its ID in `text_extra[].hashtag_id`, for example in [Search by Keyword](https://docs.sociavault.com/api-reference/tiktok/search-keyword) results.

The response has the same format as Search by Hashtag, without `is_ad`, `is_paid_partnership`, `is_eligible_for_commission` and `shop_product_url`.

Parameters:
- `hashtag_id` (required): The hashtag's numeric ID. Any video that uses the hashtag has it in `text_extra[].hashtag_id`.
- `cursor`: Cursor to get more videos. Get 'cursor' from previous response.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.aweme_list[].aweme_id`: Video ID
- `data.aweme_list[].url`: Link to the video on TikTok
- `data.aweme_list[].desc`: Caption text (includes hashtags)
- `data.aweme_list[].create_time`: Unix timestamp of when the video was posted
- `data.aweme_list[].create_time_utc`: The same time as an ISO date
- `data.aweme_list[].statistics.play_count`: Total views
- `data.aweme_list[].statistics.digg_count`: Likes
- `data.aweme_list[].statistics.comment_count`: Comments
- `data.aweme_list[].statistics.share_count`: Shares
- `data.aweme_list[].statistics.collect_count`: Bookmarks/saves
- `data.aweme_list[].video.play_addr.url_list[0]`: Video playback URL
- `data.aweme_list[].video.cover.url_list[0]`: Thumbnail image URL
- `data.aweme_list[].video.duration`: Video duration in milliseconds
- `data.aweme_list[].author.unique_id`: Author's TikTok username
- `data.aweme_list[].author.nickname`: Author's display name
- `data.aweme_list[].music.title`: Sound title
- `data.aweme_list[].text_extra[].hashtag_id`: IDs of the hashtags in the caption
- `data.cursor`: Pagination cursor. Pass it as `cursor` to get the next page
- `data.has_more`: `1` while the page returned videos. Keep paging until a page comes back empty; empty pages are free

## Search by Keyword

`GET /v1/scrape/tiktok/search/keyword` (MCP tool `tiktok_search_keyword`)

Scrapes TikTok videos matching a keyword

Parameters:
- `query` (required): Keyword to search for
- `date_posted` (one of `yesterday`, `this-week`, `this-month`, `last-3-months`, `last-6-months`, `all-time`): Time Frame
- `sort_by` (one of `relevance`, `most-liked`, `date-posted`): Sort by
- `region`: Note, this doesn't filter the tiktoks only in a specfic region, it puts the proxy there. Use it in case you want to scrape posts only available for some country. Use 2 letter country codes like US, GB, FR, etc
- `cursor`: Cursor from the previous response (`data.cursor`). Pass it back unchanged, with the same query, region and filters. It can be text or a number.
- `trim`: Set to true to get a trimmed response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.search_item_list[].aweme_info.aweme_id`: Video ID
- `data.search_item_list[].aweme_info.desc`: Caption/description text
- `data.search_item_list[].aweme_info.create_time`: Unix timestamp of when the video was posted
- `data.search_item_list[].aweme_info.statistics.play_count`: Total views
- `data.search_item_list[].aweme_info.statistics.digg_count`: Likes
- `data.search_item_list[].aweme_info.statistics.comment_count`: Comments
- `data.search_item_list[].aweme_info.statistics.share_count`: Shares
- `data.search_item_list[].aweme_info.statistics.collect_count`: Bookmarks/saves
- `data.search_item_list[].aweme_info.video.play_addr.url_list[0]`: Video playback URL
- `data.search_item_list[].aweme_info.video.bit_rate[0].play_addr.url_list[0]`: Highest quality video URL
- `data.search_item_list[].aweme_info.video.cover.url_list[0]`: Thumbnail image URL
- `data.search_item_list[].aweme_info.video.duration`: Video duration in milliseconds
- `data.search_item_list[].aweme_info.author.unique_id`: Author's TikTok username
- `data.search_item_list[].aweme_info.author.nickname`: Author's display name
- `data.search_item_list[].aweme_info.author.sec_uid`: Author's secure user ID
- `data.search_item_list[].aweme_info.music.title`: Sound/music title
- `data.search_item_list[].aweme_info.music.play_url.url_list[0]`: Audio playback URL
- `data.cursor`: Pagination cursor. Pass it back unchanged as `cursor` to get the next page (it can be text or a number)
- `data.has_more`: Whether more results are available (`1` = yes)

## Search Music

`GET /v1/scrape/tiktok/search/music` (MCP tool `tiktok_search_music`)

Search TikTok sounds and music by keyword. Returns 10 results per page: use the `offset` parameter with the `cursor` value from the previous response to load more.

Parameters:
- `keyword` (required): Search query text
- `region`: Alpha-2 country code (default: US)
- `filter_by` (one of `0`, `1`, `2`): Filter type: 0 - All, 1 - Title, 2 - Creators
- `sort_type` (one of `0`, `1`, `2`, `3`, `4`): Sort type: 0 - Relevance, 1 - Most used, 2 - Most recent, 3 - Shortest, 4 - Longest
- `offset`: Pagination offset. If the response has `has_more: 1`, use the `cursor` value from the response as the offset for the next page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.music[].id_str`: Unique music ID (use this instead of `id` to avoid precision issues)
- `data.music[].title`: Song title
- `data.music[].author`: Artist/creator name
- `data.music[].album`: Album name
- `data.music[].duration`: Clip duration in seconds (the usable TikTok clip)
- `data.music[].play_url.url_list[0]`: Direct audio playback URL
- `data.music[].cover_large.url_list[0]`: High-res cover art (720x720)
- `data.music[].cover_medium.url_list[0]`: Medium cover art (100x100)
- `data.music[].artists[]`: Artist details including `nick_name`, `handle`, `sec_uid`, and `avatar`
- `data.music[].artists[].is_verified`: Whether the artist is verified
- `data.music[].matched_song`: Original full song info including `full_duration` (in ms)
- `data.music[].language`: Detected language of the track
- `data.music[].theme_tags`: Tags like "Party", "Chill", etc.
- `data.music[].has_human_voice`: Whether the track contains vocals
- `data.music[].is_commerce_music`: Whether cleared for commercial use
- `data.music[].is_original_sound`: Whether it's an original TikTok sound vs. licensed music
- `data.music[].video_duration`: Max video duration allowed with this sound
- `data.music[].search_music_name`: Display name shown in search results
- `data.music[].search_music_desc`: Display description shown in search results
- `data.music[].tt_to_dsp_song_infos[]`: Links to streaming platforms (Apple Music, Spotify, etc.)
- `data.has_more`: 1 if more results available, 0 if not
- `data.cursor`: Pass as `offset` parameter to get next page
- `data.total`: Total number of matching results
- `data.music_info_list[]`: Alternative format of results with `card_type` metadata

## Top Search

`GET /v1/scrape/tiktok/search/top` (MCP tool `tiktok_search_top`)

Access TikTok's 'Top' search results, which include both Photo Carousels and Videos. Unlike the Keyword Search endpoint, this returns mixed content types.

Parameters:
- `query` (required): Keyword to search for
- `publish_time` (one of `yesterday`, `this-week`, `this-month`, `last-3-months`, `last-6-months`, `all-time`): Time Frame TikTok was posted
- `sort_by` (one of `relevance`, `most-liked`, `date-posted`): Sort by
- `region`: Note, this doesn't filter the tiktoks only in a specfic region, it puts the proxy there. Use it in case you want to scrape posts only available for some country. Use 2 letter country codes like US, GB, FR, etc
- `cursor`: Cursor to get more videos. Get 'cursor' from previous response.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.items[].id`: Video/post ID
- `data.items[].desc`: Caption/description text (includes hashtags)
- `data.items[].content_type`: Type of post: `video` or `photo` (carousel)
- `data.items[].create_time`: ISO 8601 timestamp of when the post was published
- `data.items[].region`: 2-letter country code where the post originated (e.g. `US`)
- `data.items[].url`: Direct TikTok URL to the post
- `data.items[].statistics.play_count`: Total views
- `data.items[].statistics.digg_count`: Likes (TikTok calls likes "diggs")
- `data.items[].statistics.comment_count`: Comments
- `data.items[].statistics.share_count`: Shares
- `data.items[].statistics.collect_count`: Bookmarks/saves
- `data.items[].statistics.download_count`: Downloads
- `data.items[].video.cover.url_list[0]`: Static thumbnail URL
- `data.items[].video.origin_cover.url_list[0]`: Original cover image URL
- `data.items[].video.play_addr.url_list[0]`: Video playback URL
- `data.items[].video.download_addr.url_list[0]`: Video download URL
- `data.items[].video.duration`: Video duration in milliseconds
- `data.items[].video.width` / `height`: Video dimensions
- `data.items[].video.bit_rate[0].play_addr.url_list[0]`: Highest quality video URL (multiple quality options available)
- `data.items[].author.unique_id`: Author's TikTok username
- `data.items[].author.nickname`: Author's display name
- `data.items[].author.uid`: Author's numeric user ID
- `data.items[].author.sec_uid`: Author's secure user ID (use for profile lookups)
- `data.items[].author.follower_count`: Author's follower count
- `data.items[].author.avatar_larger.url_list[0]`: Author's profile picture (high-res)
- `data.items[].is_ad`: Whether the post is a paid advertisement
- `data.items[].is_paid_partnership`: Whether it's a paid brand partnership
- `data.cursor`: Pagination cursor: pass as `cursor` parameter to get the next page

## Get Song Details

`GET /v1/scrape/tiktok/music/details` (MCP tool `tiktok_music_details`)

Get detailed metadata for a specific TikTok song.

Parameters:
- `clipId` (required): The song's clip ID, which isn't the same as a song ID.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `music_info.id_str`: Unique music/clip ID
- `music_info.title`: Song title
- `music_info.author`: Artist name(s)
- `music_info.album`: Album name
- `music_info.duration`: Clip duration in seconds
- `music_info.user_count`: Number of TikTok videos using this sound
- `music_info.create_time`: When the sound was added (Unix timestamp)
- `music_info.is_original`: Whether it's an original sound
- `music_info.is_commerce_music`: Whether it's cleared for commercial use
- `music_info.artists[].nick_name`: Artist display name
- `music_info.artists[].sec_uid`: Artist secure user ID
- `music_info.artists[].is_verified`: Whether the artist is verified
- `music_info.cover_large.url_list[0]`: Large album cover image URL
- `music_info.play_url.url_list[0]`: Audio stream URL
- `music_info.multi_bit_rate_play_info[].gear_name`: Quality tier (`medium`, `higher`, `highest`)
- `music_info.multi_bit_rate_play_info[].bit_rate`: Audio bitrate
- `music_info.multi_bit_rate_play_info[].play_addr.url_list[0]`: Audio URL for that quality
- `music_info.matched_song.title`: Full song title from music catalog
- `music_info.matched_song.full_duration`: Full song duration in ms
- `music_info.share_info.share_url`: Shareable TikTok music link
- `music_info.theme_tags[]`: Genre/mood tags (e.g., `Love`)

## TikToks using Song

`GET /v1/scrape/tiktok/music/videos` (MCP tool `tiktok_music_videos`)

Get the TikToks using a song

Parameters:
- `clipId`: This is clipId. Can be found on a url like so: https://www.tiktok.com/music/That%27s-Who-I-Praise-7370375686554782506, where 7370375686554782506 is the clipId
- `cursor`: The cursor to get the next page of results.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `aweme_list[].aweme_id`: Video ID
- `aweme_list[].desc`: Caption/description text
- `aweme_list[].create_time`: Unix timestamp of when the video was posted
- `aweme_list[].content_type`: Content format (e.g., `video`)
- `aweme_list[].is_pinned_by_artist`: Whether the artist pinned this video
- `aweme_list[].statistics.play_count`: Total views
- `aweme_list[].statistics.digg_count`: Likes
- `aweme_list[].statistics.comment_count`: Comments
- `aweme_list[].statistics.share_count`: Shares
- `aweme_list[].statistics.collect_count`: Bookmarks/saves
- `aweme_list[].statistics.download_count`: Downloads
- `aweme_list[].video.play_addr.url_list[0]`: Video playback URL
- `aweme_list[].video.cover.url_list[0]`: Thumbnail image URL
- `aweme_list[].video.duration`: Video duration in milliseconds
- `aweme_list[].video.height` / `width`: Video dimensions
- `aweme_list[].author.unique_id`: Author's TikTok username
- `aweme_list[].author.nickname`: Author's display name
- `aweme_list[].author.sec_uid`: Author's secure user ID
- `aweme_list[].author.region`: Author's country code
- `aweme_list[].music.title`: Sound/music title used in the video
- `aweme_list[].music.author`: Sound/music artist
- `aweme_list[].music.duration`: Audio clip duration in seconds
- `cursor`: Pass as `cursor` parameter to get the next page
- `has_more`: `1` if more results are available, `0` if not

## Trending Feed

`GET /v1/scrape/tiktok/trending` (MCP tool `tiktok_trending`)

Get the trending feed from TikTok.

Parameters:
- `region` (required): Where you want the proxy to be. This doesn't mean that you will only see TikToks from this region, you will just see the content that isn't banned in that region.
- `trim`: Set to true to get a trimmed response.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.aweme_list[].aweme_id`: Video ID
- `data.aweme_list[].desc`: Caption/description text
- `data.aweme_list[].create_time`: Unix timestamp of when the video was posted
- `data.aweme_list[].is_top`: Whether the video is pinned
- `data.aweme_list[].statistics.play_count`: Total views
- `data.aweme_list[].statistics.digg_count`: Likes (TikTok calls likes "diggs")
- `data.aweme_list[].statistics.comment_count`: Comments
- `data.aweme_list[].statistics.share_count`: Shares
- `data.aweme_list[].statistics.collect_count`: Bookmarks/saves
- `data.aweme_list[].statistics.download_count`: Downloads
- `data.aweme_list[].video.play_addr.url_list[0]`: Video playback URL
- `data.aweme_list[].video.cover.url_list[0]`: Thumbnail image URL
- `data.aweme_list[].video.duration`: Video duration in milliseconds
- `data.aweme_list[].author.unique_id`: Author's TikTok username
- `data.aweme_list[].author.nickname`: Author's display name
- `data.aweme_list[].author.sec_uid`: Author's secure user ID (use for profile lookups)
- `data.aweme_list[].author.avatar_medium.url_list[0]`: Author's profile picture
- `data.aweme_list[].music.title`: Sound/music title
- `data.aweme_list[].music.author`: Sound/music artist
- `data.aweme_list[].music.play_url.url_list[0]`: Direct audio playback URL
- `data.aweme_list[].music.duration`: Audio clip duration in seconds
- `data.aweme_list[].music.is_commerce_music`: Whether the sound is approved for commercial use

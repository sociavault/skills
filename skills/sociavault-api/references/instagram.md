# Instagram

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 14 endpoints.

## Profile

`GET /v1/scrape/instagram/profile` (MCP tool `instagram_profile`)

Gets public Instagram profile data, recent posts, and related accounts

Parameters:
- `handle` (required): Instagram handle
- `trim`: Set to true to get a trimmed response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.data.user.username`: Instagram handle
- `data.data.user.full_name`: Display name
- `data.data.user.id`: Numeric Instagram user ID
- `data.data.user.biography`: Bio text
- `data.data.user.bio_links[].url`: Bio link URLs
- `data.data.user.bio_links[].title`: Bio link titles
- `data.data.user.external_url`: Primary link in bio
- `data.data.user.edge_followed_by.count`: Followers count
- `data.data.user.edge_follow.count`: Following count
- `data.data.user.profile_pic_url`: Profile picture URL (low-res)
- `data.data.user.profile_pic_url_hd`: Profile picture URL (high-res)
- `data.data.user.is_verified`: Whether the account is verified
- `data.data.user.is_private`: Whether the account is private
- `data.data.user.is_business_account`: Whether it's a business account
- `data.data.user.is_professional_account`: Whether it's a professional/creator account
- `data.data.user.business_category_name`: Business category (e.g. `Personal Goods & General Merchandise Stores`)
- `data.data.user.business_email`: Public business email
- `data.data.user.business_phone_number`: Public business phone
- `data.data.user.highlight_reel_count`: Number of story highlights
- `data.data.user.has_clips`: Whether the account has Reels
- `data.data.user.edge_owner_to_timeline_media.count`: Total post count
- `data.data.user.edge_owner_to_timeline_media.page_info.end_cursor`: Pagination cursor for posts
- `data.data.user.edge_owner_to_timeline_media.edges[].node.shortcode`: Post shortcode (use to build URL: `instagram.com/p/{shortcode}`)
- `data.data.user.edge_owner_to_timeline_media.edges[].node.display_url`: Post thumbnail image
- `data.data.user.edge_owner_to_timeline_media.edges[].node.is_video`: Whether the post is a video/reel
- `data.data.user.edge_owner_to_timeline_media.edges[].node.edge_liked_by.count`: Like count per post
- `data.data.user.edge_owner_to_timeline_media.edges[].node.edge_media_to_comment.count`: Comment count per post
- `data.data.user.edge_owner_to_timeline_media.edges[].node.taken_at_timestamp`: Post timestamp (Unix)

## Basic Profile

`GET /v1/scrape/instagram/basic-profile` (MCP tool `instagram_basic_profile`)

Get a basic public Instagram profile by numeric user ID. Useful as a fallback when a handle-based lookup fails (some valid accounts return "account does not exist" when queried by username).

Parameters:
- `userId` (required): Instagram numeric user ID

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.pk` / `data.id`: Numeric Instagram user ID
- `data.username`: Instagram handle
- `data.full_name`: Display name
- `data.biography`: Bio text
- `data.bio_links[].url`: Bio link URLs
- `data.external_url`: Primary link in bio
- `data.follower_count`: Followers count
- `data.following_count`: Following count
- `data.media_count`: Total post count
- `data.is_verified`: Whether the account is verified
- `data.is_private`: Whether the account is private
- `data.is_business`: Whether it's a business account
- `data.is_professional_account`: Whether it's a professional/creator account
- `data.account_type`: Account type
- `data.category`: Business/creator category (when available)
- `data.city_name`: Business city (when available)
- `data.profile_pic_url`: Profile picture URL (low-res)
- `data.hd_profile_pic_url_info.url`: Profile picture URL (high-res)

## Posts

`GET /v1/scrape/instagram/posts` (MCP tool `instagram_posts`)

Get public posts from an Instagram profile. Note: play counts reflect Instagram-only views. When a Reel is cross-posted to Facebook, the combined view count is visible to logged-in users: this API returns Instagram views only.

Parameters:
- `handle` (required): Instagram handle
- `next_max_id`: Cursor to get next page of results.
- `trim`: Set to true to get a trimmed response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.num_results`: Number of posts returned in this page
- `data.more_available`: Whether more posts exist: use `next_max_id` to paginate
- `data.next_max_id`: Cursor for the next page of posts
- `data.user.username`: The queried profile's username
- `data.user.is_verified`: Whether the account is verified
- `data.items[0].pk`: Unique post ID
- `data.items[0].code`: Post shortcode (used in the URL as `instagram.com/p/{code}`)
- `data.items[0].play_count`: View/play count for reels and videos
- `data.items[0].video_duration`: Duration of the video in seconds
- `data.items[0].has_audio`: Whether the post has audio
- `data.items[0].image_versions2.candidates[0].url`: Thumbnail image URL
- `data.items[0].video_versions[0].url`: Video download URL (only present for video posts)

## Post/Reel Info

`GET /v1/scrape/instagram/post-info` (MCP tool `instagram_post_info`)

Get detailed public information about a specific Instagram post or reel, including likes, comments, caption, media URLs, owner, audio, and: for reels and videos: the `video_play_count` view count. Note: play counts reflect Instagram views only; when a reel is cross-posted to Facebook, the combined count is visible only to logged-in users.

Parameters:
- `url` (required): Instagram post or reel URL
- `trim`: Set to true to get a trimmed response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.xdt_shortcode_media.__typename`: Media type: `XDTGraphVideo` for reels/videos, `XDTGraphImage` for photos
- `data.xdt_shortcode_media.id`: Unique post ID
- `data.xdt_shortcode_media.shortcode`: Post shortcode used in the URL
- `data.xdt_shortcode_media.display_url`: Main display/thumbnail image URL
- `data.xdt_shortcode_media.thumbnail_src`: Thumbnail image URL (cropped square version)
- `data.xdt_shortcode_media.dimensions`: Width and height of the media (`height`, `width`)
- `data.xdt_shortcode_media.is_video`: Whether the post is a video/reel
- `data.xdt_shortcode_media.product_type`: Content type: `clips` for reels, `feed` for regular posts
- `data.xdt_shortcode_media.video_url`: Video download URL (for video posts and reels)
- `data.xdt_shortcode_media.video_duration`: Video length in seconds
- `data.xdt_shortcode_media.video_play_count`: View/play count for reels and videos.
- `data.xdt_shortcode_media.has_audio`: Whether the video has audio
- `data.xdt_shortcode_media.dash_info.is_dash_eligible`: Whether DASH adaptive streaming is available
- `data.xdt_shortcode_media.edge_media_preview_like.count`: Total like count
- `data.xdt_shortcode_media.edge_media_to_parent_comment.count`: Total comment count
- `data.xdt_shortcode_media.edge_media_to_caption.edges[0].node.text`: Post caption text
- `data.xdt_shortcode_media.taken_at_timestamp`: Post publish timestamp (Unix)
- `data.xdt_shortcode_media.owner.id`: Owner's numeric user ID
- `data.xdt_shortcode_media.owner.username`: Owner's username/handle
- `data.xdt_shortcode_media.owner.full_name`: Owner's display name
- `data.xdt_shortcode_media.owner.is_verified`: Whether the owner is verified
- `data.xdt_shortcode_media.owner.is_private`: Whether the owner's account is private
- `data.xdt_shortcode_media.owner.profile_pic_url`: Owner's profile picture URL
- `data.xdt_shortcode_media.owner.edge_followed_by.count`: Owner's follower count
- `data.xdt_shortcode_media.owner.edge_owner_to_timeline_media.count`: Owner's total post count
- `data.xdt_shortcode_media.clips_music_attribution_info.artist_name`: Audio artist name
- `data.xdt_shortcode_media.clips_music_attribution_info.song_name`: Audio/song name
- `data.xdt_shortcode_media.clips_music_attribution_info.uses_original_audio`: Whether the reel uses original audio
- `data.xdt_shortcode_media.clips_music_attribution_info.audio_id`: Audio track ID
- `data.xdt_shortcode_media.coauthor_producers`: Array of collaborators/co-authors on the post (each has `id`, `username`, `is_verified`)
- `data.xdt_shortcode_media.edge_media_to_tagged_user.edges`: Tagged users in the post
- `data.xdt_shortcode_media.is_paid_partnership`: Whether the post is a paid/sponsored partnership
- `data.xdt_shortcode_media.is_ad`: Whether the post is an ad
- `data.xdt_shortcode_media.comments_disabled`: Whether comments are turned off
- `data.xdt_shortcode_media.like_and_view_counts_disabled`: Whether like/view counts are hidden
- `data.xdt_shortcode_media.location`: Location tag (null if none)
- `data.xdt_shortcode_media.accessibility_caption`: Alt text for the media (image description)
- `data.xdt_shortcode_media.pinned_for_users`: Users who pinned this post to their profile

## Transcript

`GET /v1/scrape/instagram/transcript` (MCP tool `instagram_transcript`)

Generate a transcript for an Instagram post or reel using AI. Responses typically take 10–30 seconds. Only videos under 2 minutes are supported: if no speech is detected, the transcript returns null. For carousel posts, a transcript is returned for each individual item.

Parameters:
- `url` (required): Instagram post or reel URL

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.transcripts[0].id`: Post ID the transcript belongs to
- `data.transcripts[0].shortcode`: Post shortcode
- `data.transcripts[0].text`: AI-generated transcript of the spoken audio in the video

## Search

`GET /v1/scrape/instagram/search` (MCP tool `instagram_search`)

Instagram native search: find users, hashtags, and places. Use this for account or entity lookup. It returns one page and does not return posts.

Parameters:
- `query` (required): The username, hashtag, place, or keyword to search for

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.users`: Matched accounts, keyed by index (0, 1, 2, ...)
- `data.users[0].username`: Account username
- `data.users[0].full_name`: Account display name
- `data.users[0].id`: Numeric user ID
- `data.users[0].is_verified`: Whether the account is verified
- `data.users[0].profile_pic_url`: Profile picture URL
- `data.hashtags`: Matched hashtags, keyed by index
- `data.hashtags[0].name`: Hashtag name (without #)
- `data.hashtags[0].media_count`: Number of posts using the hashtag
- `data.places`: Matched places, keyed by index (name, title, `facebook_places_id`)
- `data.keywords`: Suggested keyword entities (when present)
- `data.rank_token`: Token identifying this search ranking

## Popular Search

`GET /v1/scrape/instagram/search/popular` (MCP tool `instagram_search_popular`)

Explore an Instagram topic and its curated posts. Use this when you want the Popular page's generated description, sources, suggested terms, media count, and paginated posts. Use the `cursor` from each response to fetch the next page.

Parameters:
- `query` (required): The Popular topic to search for
- `cursor`: The opaque cursor returned by the previous response. Use it with the same query to fetch the next page of posts.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.title`: The topic title
- `data.total_media_count`: Total number of posts for the topic
- `data.description.plain_text`: Generated description of the topic
- `data.description.source_uris`: Sources cited in the description, keyed by index
- `data.suggested_terms`: Related/suggested search terms, keyed by index
- `data.posts`: Curated posts, keyed by index (0, 1, 2, ...)
- `data.posts[0].url`: Post/reel URL
- `data.posts[0].type`: Media type (e.g. reel)
- `data.posts[0].caption`: Post caption
- `data.posts[0].play_count`: Play count (for video/reel posts)
- `data.posts[0].owner.username`: Author's username
- `data.posts[0].owner.is_verified`: Whether the author is verified
- `data.cursor`: Opaque pagination cursor: pass with the same `query` to fetch the next page
- `data.has_more`: Whether more posts are available

## Comment Replies

`GET /v1/scrape/instagram/comment/replies` (MCP tool `instagram_comment_replies`)

Get replies to a specific Instagram comment. Provide the post or reel `url` and the parent `comment_id` (obtained from the Comments endpoint). Use the `cursor` from each response to load more replies.

Parameters:
- `url` (required): The Instagram post or reel URL
- `comment_id` (required): The parent comment ID from the Comments endpoint
- `cursor`: Cursor for pagination. Get 'cursor' from the previous response to fetch more replies.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.comments`: Replies keyed by index (0, 1, 2, ...)
- `data.comments[0].id`: Unique reply ID
- `data.comments[0].text`: Reply text content
- `data.comments[0].created_at`: ISO timestamp of when the reply was posted
- `data.comments[0].parent_comment_id`: ID of the parent comment these replies belong to
- `data.comments[0].child_comment_count`: Number of nested replies under this reply
- `data.comments[0].user.username`: Replier's Instagram username
- `data.comments[0].user.profile_pic_url`: Replier's profile picture URL
- `data.comments[0].user.is_verified`: Whether the replier is a verified account
- `data.cursor`: Pagination cursor: pass to the `cursor` parameter to fetch the next page (null when there are no more)
- `data.has_more`: Whether more replies are available

## Comments

`GET /v1/scrape/instagram/comments` (MCP tool `instagram_comments`)

Get comments from an Instagram post or reel, paginated at ~15 per page. Use the `cursor` from each response to load more. Note: Instagram's displayed comment count includes replies and hidden comments: this endpoint returns top-level visible comments only, so the total may be lower than what is shown on the post.

Parameters:
- `url` (required): Instagram post or reel URL
- `cursor`: Cursor for pagination. Get 'cursor' from previous response to fetch more comments.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.comments[0].id`: Unique comment ID
- `data.comments[0].text`: Comment text content
- `data.comments[0].created_at`: ISO timestamp of when the comment was posted
- `data.comments[0].user.username`: Commenter's Instagram username
- `data.comments[0].user.profile_pic_url`: Commenter's profile picture URL
- `data.comments[0].user.is_verified`: Whether the commenter is a verified account
- `data.cursor`: Pagination cursor: pass to the `cursor` parameter to fetch the next page

## Search Hashtag Posts

`GET /v1/scrape/instagram/search/hashtag` (MCP tool `instagram_search_hashtag`)

Find public Instagram posts and reels for a hashtag. This endpoint discovers Google-indexed content and then reads the public Instagram pages, so it works without Instagram's login-gated search and relies only on publicly available data.

Parameters:
- `hashtag` (required): The hashtag to search for. The # is optional.
- `date_posted` (one of `last-hour`, `last-day`, `last-week`, `last-month`, `last-year`): Only return posts Google indexed within this recent window.
- `media_type` (one of `all`, `reels`, default `all`): Use `all` to search public posts and reels, or `reels` to return only reels. Defaults to `all`.
- `cursor`: Cursor from the previous response. Here it is the next Google results page number.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.hashtag`: The hashtag that was searched
- `data.media_type`: Media-type filter applied (`all` or `reels`)
- `data.posts`: Matched posts/reels, keyed by index (`"0"`, `"1"`, ...)
- `data.posts[0].shortcode`: The post/reel shortcode
- `data.posts[0].url`: Direct Instagram URL to the post or reel
- `data.posts[0].caption`: Caption text (includes hashtags)
- `data.posts[0].is_video`: Whether the item is a video/reel
- `data.posts[0].product_type`: Content type (e.g. `clips` for reels)
- `data.posts[0].display_url`: Full-size image/thumbnail URL
- `data.posts[0].video_url`: Direct video file URL (videos only)
- `data.posts[0].video_view_count`: View count (videos only)
- `data.posts[0].video_play_count`: Play count (videos only)
- `data.posts[0].like_count`: Number of likes
- `data.posts[0].comment_count`: Number of comments
- `data.posts[0].taken_at`: ISO timestamp of when it was posted
- `data.posts[0].owner.username`: Author's Instagram username
- `data.posts[0].owner.follower_count`: Author's follower count
- `data.posts[0].owner.is_verified`: Whether the author is verified
- `data.posts[0].clips_music_attribution_info.song_name`: Audio/song name (reels)
- `data.posts[0].comments[0].text`: Text of an attached top-level comment
- `data.cursor`: Next Google results page number: pass to the `cursor` parameter to fetch more

## Reels

`GET /v1/scrape/instagram/reels` (MCP tool `instagram_reels`)

Get public reels from an Instagram profile. Accepts either a user_id or handle: user_id is recommended for faster responses. Pinned reels are not included, and reel descriptions are not returned here; use the Post/Reel Info endpoint to get those. Note: play counts reflect Instagram-only views. When a Reel is cross-posted to Facebook, the combined count is visible to logged-in users: this API returns Instagram views only.

Parameters:
- `user_id`: Instagram user id. Use this for faster response times.
- `handle`: Instagram handle. Use user_id for faster response times.
- `max_id`: Max id to get more reels. Get 'max_id' from previous response.
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.items[0].media.pk`: Unique reel ID
- `data.items[0].media.code`: Reel shortcode (used in the URL as `instagram.com/reel/{code}`)
- `data.items[0].media.play_count`: Total view/play count
- `data.items[0].media.video_duration`: Duration of the reel in seconds
- `data.items[0].media.has_audio`: Whether the reel has audio
- `data.items[0].media.image_versions2.candidates[0].url`: Thumbnail image URL
- `data.items[0].media.video_versions[0].url`: Video download URL
- `data.paging_info.max_id`: Pagination cursor: pass as `max_id` to get the next page
- `data.paging_info.more_available`: Whether more reels are available

## Story Highlights

`GET /v1/scrape/instagram/highlights` (MCP tool `instagram_highlights`)

Get story highlights from an Instagram user

Parameters:
- `user_id`: Instagram user id. Use for faster response times.
- `handle`: Instagram handle. Use user_id for faster response times.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.highlights[0].id`: Unique highlight reel ID: pass to the highlight-detail endpoint to get the stories
- `data.highlights[0].title`: Display title of the highlight reel
- `data.highlights[0].cover_media.thumbnail_src`: Cover image thumbnail URL
- `data.highlights[0].cover_media_cropped_thumbnail.url`: Cropped cover thumbnail URL
- `data.highlights[0].owner.id`: Owner's Instagram user ID
- `data.highlights[0].owner.username`: Owner's Instagram username

## Highlights Details

`GET /v1/scrape/instagram/highlight-detail` (MCP tool `instagram_highlight_detail`)

Get details about a specific highlight

Parameters:
- `id`: The ID of the highlight to get details for

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.id`: Full highlight ID in the format `highlight:{id}`
- `data.title`: Display title of the highlight reel
- `data.media_count`: Total number of story items in the highlight
- `data.created_at`: Unix timestamp of when the highlight was created
- `data.user.username`: Owner's Instagram username
- `data.user.full_name`: Owner's full display name
- `data.user.is_verified`: Whether the owner is a verified account
- `data.cover_media.cropped_image_version.url`: Cover image URL
- `data.items[0].id`: Unique ID of a story item
- `data.items[0].video_versions[0].url`: Video download URL for a story item
- `data.items[0].video_duration`: Duration of the story video in seconds
- `data.items[0].image_versions2.candidates[0].url`: Thumbnail URL for a story item
- `data.items[0].taken_at`: Unix timestamp of when the story was taken

## Reels using Song

`GET /v1/scrape/instagram/reels-by-song` (MCP tool `instagram_reels_by_song`)

Get reels using a song

Parameters:
- `audio_id` (required): Audio ID
- `cursor`: How you paginate the results. Pass the cursor from the previous response to get the next set of reels.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.reels`: Object of reels keyed by index (`0`, `1`, ...): iterate over its values
- `data.reels[0].pk`: Unique reel ID
- `data.reels[0].id`: Reel ID combined with the author's user ID
- `data.reels[0].code`: Reel shortcode (used in the URL as `instagram.com/reel/{code}`)
- `data.reels[0].taken_at`: Unix timestamp of when the reel was posted
- `data.reels[0].caption.text`: Reel caption text
- `data.reels[0].user.username`: Username of the reel creator
- `data.reels[0].user.is_verified`: Whether the reel creator is verified
- `data.reels[0].like_count`: Number of likes
- `data.reels[0].play_count`: Number of plays
- `data.reels[0].comment_count`: Number of comments
- `data.cursor`: Pagination cursor: pass as `cursor` to get the next set of reels
- `data.has_more`: Whether more reels are available

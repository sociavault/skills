# Facebook

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 8 endpoints.

## Profile

`GET /v1/scrape/facebook/profile` (MCP tool `facebook_profile`)

Get public Facebook profile information

Parameters:
- `url` (required): Facebook profile URL
- `get_business_hours` (one of `true`, ``): Get the business's hours

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.id`: Facebook page/profile ID
- `data.name`: Page display name
- `data.url`: Facebook page URL
- `data.profilePicLarge`: Profile photo URL (large)
- `data.pageIntro`: Short page description or category intro
- `data.category`: Page category (e.g., `"Restaurant"`)
- `data.address`: Physical address (if a business)
- `data.email`: Public contact email
- `data.phone`: Public phone number
- `data.website`: External website URL
- `data.likeCount`: Always `null`: Facebook retired Page likes
- `data.followerCount`: Page followers, rounded by Facebook (798K, 5.9M)
- `data.talkingAboutCount`: Recent activity about the page: exact, unlike `followerCount`
- `data.adLibrary.adStatus`: Whether the page is currently running ads
- `data.creationDate`: When the page was created
- `data.businessHours`: Business hours (if `get_business_hours=true` and available)

## Profile Posts

`GET /v1/scrape/facebook/profile/posts` (MCP tool `facebook_profile_posts`)

Get publicly visible posts from a Facebook profile: equivalent to what is accessible without being logged in. Accepts a profile URL or pageId (recommended for faster responses). Returns up to 3 posts per request.

Parameters:
- `url`: Facebook profile URL
- `pageId`: Facebook profile page id
- `cursor`: To paginate through the posts

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.posts[0].id`: Post ID
- `data.posts[0].text`: Post text/caption
- `data.posts[0].url`: Direct URL to the post or reel
- `data.posts[0].author.name`: Name of the page that posted
- `data.posts[0].reactionCount`: Total reaction (like/love/etc.) count
- `data.posts[0].commentCount`: Total comment count
- `data.posts[0].publishTime`: Unix timestamp of when the post was published
- `data.posts[0].videoDetails.sdUrl`: SD video stream URL (if a video post)
- `data.posts[0].videoDetails.hdUrl`: HD video stream URL (if a video post)
- `data.posts[0].videoDetails.thumbnailUrl`: Video thumbnail URL
- `data.posts[0].image`: Static post image URL (for image posts)
- `data.cursor`: Pagination cursor: pass as `cursor` to get the next 3 posts

## Comment Replies

`GET /v1/scrape/facebook/comment/replies` (MCP tool `facebook_comment_replies`)

Get replies to a specific Facebook comment. Requires the feedback_id and expansion_token from the comments endpoint response.

Parameters:
- `feedback_id` (required): The feedback_id of the comment. Note: this is not the comment id. You can get the feedback_id from the /v1/scrape/facebook/post/comments endpoint.
- `expansion_token` (required): The expansion_token of the comment. You can get the expansion_token from the /v1/scrape/facebook/post/comments endpoint.
- `cursor`: Cursor to paginate to the next page of replies.

Credits: 1 credit per request.

The answer:

containing comment replies

## Profile Reels

`GET /v1/scrape/facebook/profile/reels` (MCP tool `facebook_profile_reels`)

Get public reels from a Facebook page, 10 at a time. **Important:** Pagination requires passing both `next_page_id` and `cursor` from the previous response.

Parameters:
- `url` (required): Facebook page URL
- `next_page_id`: To paginate through to the next page. Must be used together with 'cursor' parameter.
- `cursor`: To paginate through to the next page. Must be used together with 'next_page_id' parameter.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `reels[0].video_url`: The URL of the video
- `reels[0].thumbnail`: Thumbnail image URL
- `reels[0].view_count`: Number of views
- `reels[0].play_time_in_ms`: Video duration in milliseconds
- `cursor`: Use for pagination
- `next_page_id`: Use for pagination

## Facebook Group Posts

`GET /v1/scrape/facebook/group/posts` (MCP tool `facebook_group_posts`)

Get posts from a public Facebook group. Returns up to 3 posts per request due to Facebook API constraints.

Parameters:
- `url`: The URL of the group
- `group_id`: The ID of the group
- `sort_by` (one of `TOP_POSTS`, `RECENT_ACTIVITY`, `CHRONOLOGICAL`, `CHRONOLOGICAL_LISTINGS`): How to sort the posts
- `cursor`: The cursor to paginate to the next page

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.posts[0].id`: Post ID
- `data.posts[0].text`: Post text content
- `data.posts[0].url`: Direct URL to the group post
- `data.posts[0].author.name`: Name of the user who posted
- `data.posts[0].reactionCount`: Total reaction count
- `data.posts[0].commentCount`: Total comment count
- `data.posts[0].publishTime`: Unix timestamp of publication
- `data.posts[0].topComments`: Top comments on the post (with author and text)
- `data.posts[0].image`: Post image URL (if applicable)
- `data.cursor`: Pagination cursor: pass as `cursor` to get the next 3 posts

## Post

`GET /v1/scrape/facebook/post` (MCP tool `facebook_post`)

Get a public Facebook post or reel by url.

Parameters:
- `url` (required): The URL of the post to get

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.post_id`: Unique post/reel ID
- `data.url`: Direct URL to the post or reel
- `data.description`: Post caption/description text
- `data.like_count`: Total like count
- `data.comment_count`: Total comment count
- `data.share_count`: Total share count
- `data.view_count`: Total video view count (for videos/reels)
- `data.video.id`: Video ID
- `data.video.sd_url`: SD video stream URL
- `data.video.hd_url`: HD video stream URL
- `data.video.thumbnail`: Video thumbnail image URL
- `data.video.length_in_second`: Video duration in seconds
- `data.video.captions_url`: SRT captions/subtitles URL (if available)
- `data.author.name`: Name of the post author
- `data.author.is_verified`: Whether the author is a verified account
- `data.music.track_title`: Audio track title (if applicable)

## Transcript

`GET /v1/scrape/facebook/post/transcript` (MCP tool `facebook_post_transcript`)

Get the transcript of a Facebook post. Can be a post or reel.

Parameters:
- `url` (required): Facebook post URL

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.transcript`: Full SRT-formatted transcript with segment timestamps (e.g., `"1\n00:00:00,000 --> 00:00:02,561\nText here..."`)
  Each numbered segment includes the cue number, start → end timecode, and the spoken text

## Comments

`GET /v1/scrape/facebook/post/comments` (MCP tool `facebook_post_comments`)

Get the comments of a Facebook post (or reel)

Parameters:
- `url` (required): Facebook post URL (or reel URL)
- `cursor`: Cursor to get more comments. Get 'cursor' from previous response.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.comments[0].id`: Unique comment ID
- `data.comments[0].text`: Comment text content
- `data.comments[0].created_at`: ISO timestamp of when the comment was posted
- `data.comments[0].reply_count`: Number of replies to this comment
- `data.comments[0].reaction_count`: Number of reactions (likes) on the comment
- `data.comments[0].author.name`: Commenter's name
- `data.comments[0].author.id`: Commenter's Facebook user ID
- `data.cursor`: Pagination cursor: pass as `cursor` to get the next page of comments
- `data.has_next_page`: Whether more comments are available to paginate

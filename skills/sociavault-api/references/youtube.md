# YouTube

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 13 endpoints.

## Channel Details

`GET /v1/scrape/youtube/channel` (MCP tool `youtube_channel`)

Get comprehensive channel information including stats and metadata. Can pass channelId, handle, or url.

Parameters:
- `channelId`: YouTube channel ID. Can pass a channelId, handle or url
- `handle`: YouTube channel handle. Can pass a channelId, handle or url
- `url`: YouTube channel URL. Can pass a channelId, handle or url

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.channelId`: Unique YouTube channel ID
- `data.name`: Channel display name
- `data.handle`: Channel @handle
- `data.avatar.image.sources[0].url`: Channel avatar image URL
- `data.description`: Channel description/bio
- `data.subscriberCount`: Total subscriber count (integer)
- `data.subscriberCountText`: Human-readable subscriber count (e.g., "2.97M subscribers")
- `data.videoCount`: Total number of videos
- `data.viewCount`: Total channel view count
- `data.joinedDateText`: When the channel was created
- `data.tags`: Comma-separated channel tags/keywords
- `data.email`: Public contact email (may be null)
- `data.country`: Channel's registered country
- `data.links`: External social/website links

## Channel Videos

`GET /v1/scrape/youtube/channel-videos` (MCP tool `youtube_channel_videos`)

Get all videos from a channel with detailed information. Can pass channelId or handle.

Parameters:
- `channelId`: YouTube channel ID
- `handle`: YouTube channel handle
- `sort` (one of `latest`, `popular`): Sort by latest or popular
- `includeExtras`: Set to true to get each video's like and comment counts and its description. For everything about one video, use the Video endpoint.
- `continuationToken`: Continuation token to get more videos. Get 'continuationToken' from previous response.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.videos[0].id`: YouTube video ID
- `data.videos[0].url`: Full YouTube video URL
- `data.videos[0].title`: Video title
- `data.videos[0].thumbnail`: Video thumbnail URL
- `data.videos[0].viewCountInt`: View count as integer
- `data.videos[0].publishedTime`: ISO timestamp of when the video was published
- `data.videos[0].lengthSeconds`: Video duration in seconds
- `data.continuationToken`: Pagination cursor: pass as `continuationToken` to get the next page

## Channel Shorts

`GET /v1/scrape/youtube/channel/shorts` (MCP tool `youtube_channel_shorts`)

Get shorts from a YouTube channel. For additional details such as description or publish date, use the 'Video/Short Details' endpoint.

Parameters:
- `handle`: Can pass channelId or handle
- `channelId`: Can pass channelId or handle
- `sort` (one of `newest`, `popular`): Sort by newest or popular
- `continuationToken`: Continuation token to get more videos. Get 'continuationToken' from previous response.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.shorts[0].id`: YouTube short video ID
- `data.shorts[0].url`: Full YouTube URL
- `data.shorts[0].title`: Short title
- `data.shorts[0].viewCountInt`: View count as integer
- `data.shorts[0].likeCountInt`: Like count as integer
- `data.shorts[0].commentCountInt`: Comment count as integer
- `data.shorts[0].publishDate`: ISO timestamp of when the short was published
- `data.shorts[0].genre`: Content genre/category
- `data.continuationToken`: Pagination cursor: pass as `continuationToken` to get the next page

## Video/Short Details

`GET /v1/scrape/youtube/video` (MCP tool `youtube_video`)

Get complete information about a video or short. To get transcripts, use the dedicated /v1/scrape/youtube/video/transcript endpoint.

Parameters:
- `url` (required): YouTube video or short URL
- `language`: Preferred response language (mapped to Accept-Language header; not guaranteed due to YouTube localization behavior). 2 letter language code, ie 'en', 'es', 'fr' etc.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.id`: YouTube video ID
- `data.title`: Video title
- `data.description`: Video description (may be null for shorts)
- `data.url`: Full YouTube video URL
- `data.thumbnail`: Thumbnail image URL
- `data.type`: Media type: `"video"` or `"short"`
- `data.publishDate`: ISO timestamp of publication
- `data.viewCountInt`: View count as integer
- `data.likeCountInt`: Like count as integer
- `data.commentCountInt`: Comment count as integer
- `data.durationMs`: Duration in milliseconds
- `data.durationFormatted`: Duration as formatted string (e.g., `"00:01:30"`)
- `data.channel.id`: Channel ID of the creator
- `data.channel.handle`: Creator's @handle
- `data.genre`: Video genre/category
- `data.keywords`: Associated keywords/tags

## Transcript

`GET /v1/scrape/youtube/video/transcript` (MCP tool `youtube_video_transcript`)

Get transcript of a video or short

Parameters:
- `url` (required): YouTube video or short URL

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.transcript[0].text`: Text content of a transcript segment
- `data.transcript[0].startMs`: Segment start time in milliseconds
- `data.transcript[0].endMs`: Segment end time in milliseconds
- `data.transcript[0].startTimeText`: Human-readable start time (e.g., `"0:00"`)
- `data.transcript_only_text`: Full transcript as a single plain-text string
- `data.language`: Language of the transcript (e.g., `"English"`)
- `data.videoId`: YouTube video ID
- `data.captionTracks[0].languageCode`: Language code of the caption track
- `data.captionTracks[0].kind`: Caption type: `"asr"` for auto-generated

## Search

`GET /v1/scrape/youtube/search` (MCP tool `youtube_search`)

Search YouTube and get matching videos, channels, playlists, shorts, lives, etc.

Parameters:
- `query` (required): Search query
- `uploadDate` (one of `today`, `this_week`, `this_month`, `this_year`): Upload date
- `sortBy` (one of `relevance`, `popular`): Sort by
- `filter` (one of `all`, `shorts`): Filter by these options. Note this doesn't work when you use either 'uploadDate' or 'sortBy'. It basically only works when you have a query.
- `includeExtras`: Set to true to get each video's like and comment counts and its description. For everything about one video, use the Video endpoint.
- `continuationToken`: Continuation token to get more videos. Get 'continuationToken' from previous response.
- `region`: 2 letter country code of the country to put the proxy in.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.videos[0].id`: Video ID
- `data.videos[0].url`: Full YouTube video URL
- `data.videos[0].title`: Video title
- `data.videos[0].channel.id`: Channel ID of the uploader
- `data.videos[0].channel.title`: Channel display name
- `data.videos[0].viewCountInt`: View count as integer
- `data.videos[0].publishedTime`: ISO timestamp of publication
- `data.videos[0].lengthSeconds`: Duration in seconds
- `data.shorts[0]`: Short-format videos matching the query (same structure as videos)
- `data.lives[0]`: Active or recent live streams matching the query
- `data.continuationToken`: Pagination cursor: pass as `continuationToken` to get the next page

## Search by Hashtag

`GET /v1/scrape/youtube/search/hashtag` (MCP tool `youtube_search_hashtag`)

Search YouTube and get matching videos, channels, and playlists

Parameters:
- `hashtag` (required): Hashtag to search for
- `continuationToken`: Continuation token to get more videos. Get 'continuationToken' from previous response.
- `type` (one of `all`, `shorts`): Search for all types of content or only shorts

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.videos[0].id`: Video ID
- `data.videos[0].url`: Full YouTube video URL
- `data.videos[0].title`: Video title
- `data.videos[0].channel.id`: Channel ID of the uploader
- `data.videos[0].channel.title`: Channel display name
- `data.videos[0].viewCountInt`: View count as integer
- `data.videos[0].publishedTime`: ISO timestamp of publication
- `data.videos[0].lengthSeconds`: Duration in seconds
- `data.shorts[0]`: Short-format videos matching the hashtag (same structure as videos)
- `data.continuationToken`: Pagination cursor: pass as `continuationToken` to get the next page

## Comments

`GET /v1/scrape/youtube/video/comments` (MCP tool `youtube_video_comments`)

Get top-level comments from a YouTube video, paginated at ~20 per page. Use the `continuationToken` from each response to load more. Maximum retrievable: ~1,000 comments with `order=top` or ~7,000 with `order=newest`. Note: YouTube's displayed comment count includes reply threads, so the total returned may be lower.

Parameters:
- `url` (required): YouTube video URL
- `continuationToken`: Continuation token to get more comments. Get 'continuationToken' from previous response.
- `order` (one of `top`, `newest`): Order of comments

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.comments[0].id`: Unique comment ID
- `data.comments[0].content`: Comment text content
- `data.comments[0].publishedTime`: ISO timestamp of when the comment was posted
- `data.comments[0].author.name`: Commenter's channel name
- `data.comments[0].author.channelId`: Commenter's YouTube channel ID
- `data.comments[0].author.avatarUrl`: Commenter's avatar image URL
- `data.comments[0].author.isVerified`: Whether the commenter is a verified account
- `data.comments[0].engagement.likes`: Number of likes on the comment
- `data.comments[0].engagement.replies`: Number of replies to the comment
- `data.continuationToken`: Pagination cursor: pass as `continuationToken` to get the next page

## Comment Replies

`GET /v1/scrape/youtube/video/comment-replies` (MCP tool `youtube_video_comment_replies`)

Get replies to a specific comment on a YouTube video.

Parameters:
- `continuationToken` (required): Continuation token for the comment replies. Use 'repliesContinuationToken' from the Comments endpoint, or 'continuationToken' from a previous replies response to paginate.

Credits: 1 credit per request.

Fields in the docs' example answer: `data.continuationToken`, `data.comments.0.id`, `data.comments.0.content`, `data.comments.0.publishedTimeText`, `data.comments.0.publishedTime`, `data.comments.0.replyLevel`, `data.comments.0.author.name`, `data.comments.0.author.channelId`, `data.comments.0.author.isVerified`, `data.comments.0.author.isCreator`, `data.comments.0.author.avatarUrl`, `data.comments.0.author.channelUrl`, `data.comments.0.engagement.likes`, `data.comments.0.engagement.replies`.

## Trending Shorts

`GET /v1/scrape/youtube/shorts/trending` (MCP tool `youtube_shorts_trending`)

Get about 48 trending shorts

Parameters:
- None.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.shorts[0].id`: YouTube short video ID
- `data.shorts[0].url`: Full YouTube URL
- `data.shorts[0].title`: Short title
- `data.shorts[0].description`: Short description (may be null)
- `data.shorts[0].thumbnail`: Thumbnail URL
- `data.shorts[0].viewCountInt`: View count as integer
- `data.shorts[0].likeCountInt`: Like count as integer
- `data.shorts[0].commentCountInt`: Comment count as integer
- `data.shorts[0].publishDate`: ISO timestamp of publication
- `data.shorts[0].durationMs`: Duration in milliseconds
- `data.shorts[0].durationFormatted`: Duration as formatted string (e.g., `"00:00:14"`)
- `data.shorts[0].channel.id`: Channel ID of the creator
- `data.shorts[0].channel.handle`: Creator's @handle

## Channel Playlists

`GET /v1/scrape/youtube/channel/playlists` (MCP tool `youtube_channel_playlists`)

Get playlists from a YouTube channel. Can pass channelId or handle.

Parameters:
- `channelId`: YouTube channel ID
- `handle`: YouTube channel handle
- `continuationToken`: Continuation token to get more playlists. Get 'continuationToken' from previous response.

Credits: 1 credit per request.

The answer:

containing channel playlists

**Key Response Fields:**
- `playlists[].id`: YouTube playlist ID
- `playlists[].title`: Playlist title
- `playlists[].playlistUrl`: Full URL to the playlist
- `playlists[].videoId`: ID of the first video in the playlist
- `playlists[].videoUrl`: URL to the first video
- `playlists[].videoCount`: Number of videos in the playlist
- `playlists[].thumbnail`: Playlist thumbnail image URL
- `continuationToken`: Token to fetch the next page of playlists (null if no more pages)

## Channel Lives

`GET /v1/scrape/youtube/channel/lives` (MCP tool `youtube_channel_lives`)

Get live streams and past streams from a YouTube channel. Can pass channelId or handle.

Parameters:
- `channelId`: YouTube channel ID
- `handle`: YouTube channel handle
- `continuationToken`: Continuation token to get more lives. Get 'continuationToken' from previous response.

Credits: 1 credit per request.

The answer:

containing channel live streams

**Key Response Fields:**
- `lives[].id`: YouTube video ID
- `lives[].url`: Full URL to the live stream
- `lives[].title`: Live stream title
- `lives[].thumbnail`: Thumbnail image URL
- `lives[].viewCountText`: Formatted view/waiting count (e.g. "54 waiting", "1.2M")
- `lives[].viewCountInt`: Numeric view count
- `lives[].publishedTimeText`: Human-readable publish or schedule time
- `lives[].lengthText`: Duration label (e.g. "2:13:29" or "Upcoming")
- `lives[].lengthSeconds`: Duration in seconds (null for upcoming streams)
- `continuationToken`: Token to fetch the next page of live streams (null if no more pages)

## Channel Community Posts

`GET /v1/scrape/youtube/channel/community-posts` (MCP tool `youtube_channel_community_posts`)

Get community posts from a YouTube channel. Can pass channelId or handle.

Parameters:
- `channelId`: YouTube channel ID
- `handle`: YouTube channel handle
- `continuationToken`: Continuation token to get more community posts. Get 'continuationToken' from previous response.

Credits: 1 credit per request.

The answer:

containing channel community posts

**Key Response Fields:**
- `posts[].id`: Unique community post ID
- `posts[].url`: Full URL to the community post
- `posts[].channel.id`: Channel ID
- `posts[].channel.title`: Channel name
- `posts[].channel.handle`: Channel handle
- `posts[].content`: Post text content
- `posts[].image`: Primary attached image URL (null if none)
- `posts[].images`: All attached images indexed by position
- `posts[].likeCountText`: Formatted like count (e.g. "674K")
- `posts[].likeCount`: Numeric like count
- `posts[].publishedTimeText`: Human-readable publish time
- `posts[].video`: Attached video details (null if none)
- `continuationToken`: Token to fetch the next page of posts (null if no more pages)

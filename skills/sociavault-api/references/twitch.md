# Twitch

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 4 endpoints.

## Profile

`GET /v1/scrape/twitch/profile` (MCP tool `twitch_profile`)

Get a Twitch user's public profile information.

Parameters:
- `handle` (required): Twitch handle

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `id`: Twitch user ID
- `handle`: Twitch login handle
- `displayName`: Display name
- `profileImageURL`: Profile avatar URL
- `bannerImageURL`: Profile banner URL
- `description`: Channel bio/description
- `followers`: Total follower count
- `isPartner`: Whether the user is a Twitch Partner
- `isLive`: Whether currently streaming
- `currentViewersCount`: Current live viewer count (null if offline)
- `stream`: Current stream details (empty object if offline)
- `recentBroadcasts[].title`: VOD title
- `recentBroadcasts[].viewCount`: VOD view count
- `recentBroadcasts[].lengthSeconds`: VOD duration in seconds
- `recentBroadcasts[].publishedAt`: ISO 8601 publish timestamp
- `recentBroadcasts[].game`: Game/category info with name and box art
- `allVideos[]`: All videos including highlights and uploads
- `similarStreamers`: Related streamers

## User Videos

`GET /v1/scrape/twitch/user/videos` (MCP tool `twitch_user_videos`)

Get videos from a Twitch user.

Parameters:
- `handle` (required): Twitch handle
- `cursor`: Pagination cursor from previous response
- `filter_by` (one of `HIGHLIGHT`, `ARCHIVE`, `UPLOAD`): Filter videos by type
- `sort_by` (one of `TIME`, `VIEWS`): Sort videos

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `videos[].id`: Twitch video ID
- `videos[].title`: Video/VOD title
- `videos[].publishedAt`: ISO 8601 publish timestamp
- `videos[].viewCount`: Total view count
- `videos[].lengthSeconds`: Video duration in seconds
- `videos[].previewThumbnailURL`: Thumbnail image URL
- `videos[].animatedPreviewURL`: Animated preview strip URL
- `videos[].game.id`: Game/category ID
- `videos[].game.name`: Game/category name
- `videos[].game.displayName`: Game display name
- `videos[].game.boxArtURL`: Game box art image URL
- `videos[].owner.displayName`: Channel owner display name
- `videos[].owner.login`: Channel owner login handle
- `hasNextPage`: Whether more videos are available
- `cursor`: Cursor for pagination (null if last page)

## User Schedule

`GET /v1/scrape/twitch/user/schedule` (MCP tool `twitch_user_schedule`)

Get a Twitch user's streaming schedule.

Parameters:
- `handle` (required): Twitch handle

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `id`: Twitch user ID
- `primaryColorHex`: User's brand color
- `lastBroadcast.id`: Last broadcast ID
- `lastBroadcast.startedAt`: ISO 8601 timestamp of last stream start
- `broadcastSettings.title`: Current/last stream title
- `stream`: Active stream details (null if offline)
- `videos.edges`: Recent video edges
- `channel.schedule`: Scheduled stream segments (null if no schedule set)

## Clip

`GET /v1/scrape/twitch/clip` (MCP tool `twitch_clip`)

Get details of a Twitch clip.

Parameters:
- `url` (required): Twitch clip URL

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `clip.id`: Clip ID
- `clip.slug`: Clip slug identifier (used in URLs)
- `clip.url`: Full clip URL on Twitch
- `clip.embedURL`: Embeddable clip URL
- `clip.title`: Clip title
- `clip.viewCount`: Total view count
- `clip.language`: Language code (e.g. "ES", "EN")
- `clip.durationSeconds`: Clip length in seconds
- `clip.createdAt`: ISO 8601 creation timestamp
- `clip.thumbnailURL`: Clip thumbnail URL
- `clip.isFeatured`: Whether the clip is featured
- `clip.broadcaster.login`: Streamer's Twitch handle
- `clip.broadcaster.displayName`: Streamer's display name
- `clip.broadcaster.followers.totalCount`: Streamer's follower count
- `clip.broadcaster.isPartner`: Whether the streamer is a Twitch Partner
- `clip.game.name`: Game/category name
- `clip.game.displayName`: Game display name
- `clip.game.boxArtURL`: Game box art image URL
- `clip.curator`: User who created the clip
- `clip.videoQualities[].sourceURL`: Direct download URLs by quality
- `clip.videoURL`: Direct video download URL (highest quality with auth token)

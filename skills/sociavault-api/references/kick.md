# Kick

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 5 endpoints.

## Channel Follower Count

`GET /v1/scrape/kick/channel/follower-count` (MCP tool `kick_channel_follower_count`)

Get a Kick channel's follower count.

Parameters:
- `url` (required): Channel URL (https://kick.com/<channel>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `followers_count`: Followers

## Livestream

`GET /v1/scrape/kick/livestream` (MCP tool `kick_livestream`)

Check whether a Kick channel is live, and get its stream when it is.

Parameters:
- `url` (required): Channel URL (https://kick.com/<channel>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `channel`: The channel
- `is_live`: Whether it's live now
- `livestream`: The stream (title, viewers, category, start time and more), or `null` when offline

## Video

`GET /v1/scrape/kick/video` (MCP tool `kick_video`)

Get a Kick video (a past stream): title, category, duration, views and its video link.

Parameters:
- `url` (required): Video URL (https://kick.com/<channel>/videos/<id>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `video.title`: Title
- `video.category`: Category
- `video.duration_seconds`: Length in seconds
- `video.view_count`: Views
- `video.created_at`: When it was streamed
- `video.thumbnail_url`: Thumbnail URL
- `video.video_url`: Video URL
- `video.language`: Language
- `video.is_mature`: Whether it's marked mature

## Clip

`GET /v1/scrape/kick/clip` (MCP tool `kick_clip`)

Get a Kick clip: title, views, likes, duration, category, creator, channel and its video link.

Parameters:
- `url` (required): Clip URL (https://kick.com/<channel>/clips/<id>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `clip.title`: Title
- `clip.view_count`: Views
- `clip.likes_count`: Likes
- `clip.duration`: Length in seconds
- `clip.category`: Category
- `clip.creator`: Who clipped it
- `clip.channel`: The channel
- `clip.video_url`: Video URL
- `clip.thumbnail_url`: Thumbnail URL
- `clip.created_at`: When it was clipped

## Clip Transcript

`GET /v1/scrape/kick/clip/transcript` (MCP tool `kick_clip_transcript`)

Get the transcript of a Kick clip from its captions.

Parameters:
- `url` (required): Clip URL (https://kick.com/<channel>/clips/<id>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `id`: Clip ID
- `url`: Clip URL
- `transcript`: The transcript, or `null` when the clip has no captions
- `transcript_source`: Where the transcript came from

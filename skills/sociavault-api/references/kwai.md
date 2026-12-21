# Kwai

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 3 endpoints.

## Profile

`GET /v1/scrape/kwai/profile` (MCP tool `kwai_profile`)

Get a Kwai profile: name, bio, avatar, verification and counts.

Parameters:
- `handle`: Kwai username, like `KwaiBrasilOficial`. Send `handle` or `url`.
- `url`: Kwai profile URL (https://www.kwai.com/@<handle>). Send `handle` or `url`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `handle`: Handle
- `username`: Display name
- `bio`: Bio
- `avatar_url`: Profile picture URL
- `verified`: Whether the account is verified
- `follower_count`: Followers
- `following_count`: Following
- `like_count`: Likes received
- `public_post_count`: Public videos
- `is_private`: Whether the account is private

## User Posts

`GET /v1/scrape/kwai/user/posts` (MCP tool `kwai_user_posts`)

List a Kwai account's videos, from the latest back.

Parameters:
- `handle`: Kwai username, like `KwaiBrasilOficial`. Send `handle` or `url`.
- `url`: Kwai profile URL (https://www.kwai.com/@<handle>). Send `handle` or `url`.
- `count`: Videos per page: 20 by default, 50 at most.
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `posts`: Videos (`caption`, `created_at`, `video_url`, `cover_url`, `duration`, `view_count`, `like_count`, `comment_count`)
- `cursor`: Send it back for the next page
- `has_more`: Whether another page follows

## Post

`GET /v1/scrape/kwai/post` (MCP tool `kwai_post`)

Get a Kwai video: caption, video and cover links, duration, counts, author, music and tags.

Parameters:
- `url` (required): Video URL (https://www.kwai.com/@<handle>/photo/<id>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `caption`: Caption
- `created_at`: When it was posted
- `video_url`: Video URL
- `cover_url`: Cover image URL
- `duration`: Length
- `view_count`: Views
- `like_count`: Likes
- `comment_count`: Comments
- `author`: The author
- `music`: The sound
- `tags`: Hashtags

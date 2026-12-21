# Bluesky

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 3 endpoints.

## Profile

`GET /v1/scrape/bluesky/profile` (MCP tool `bluesky_profile`)

Get a Bluesky profile: display name, bio, avatar, counts and verification.

Parameters:
- `handle` (required): Bluesky handle, like `espn.com` or `name.bsky.social`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `did`: The account's permanent ID (DID)
- `handle`: Handle
- `displayName`: Display name
- `description`: Bio
- `avatar`: Profile picture URL
- `followersCount`: Followers
- `followsCount`: Following
- `postsCount`: Posts
- `createdAt`: When the account was created
- `verification`: Verification status

## User Posts

`GET /v1/scrape/bluesky/user/posts` (MCP tool `bluesky_user_posts`)

List a Bluesky account's posts, newest first, 30 a page. A video's `embed` has its stream (`playlist`) and the video file the author uploaded, usually an MP4 (`downloadUrl`).

Parameters:
- `handle`: Bluesky handle, like `espn.com`. Send `handle` or `user_id`.
- `user_id`: The account's DID, like `did:plc:x7d6j54pm22ufehkes6jo4jf`. Send `handle` or `user_id`.
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `feed`: Posts (`uri`, `author`, `record` with the text, `embed`, `likeCount`, `repostCount`, `replyCount`, `quoteCount`, `indexedAt`)
- `cursor`: Send it back for the next page

## Post

`GET /v1/scrape/bluesky/post` (MCP tool `bluesky_post`)

Get a Bluesky post with its replies, up to 6 levels deep. A video's `embed` has its stream (`playlist`) and the video file the author uploaded, usually an MP4 (`downloadUrl`). A post that doesn't exist answers 404.

Parameters:
- `url` (required): Post URL (https://bsky.app/profile/<handle>/post/<id>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `post`: The post (`author`, `record` with the text, `embed`, `likeCount`, `repostCount`, `replyCount`, `quoteCount`)
- `replies`: Its replies, each with its own replies

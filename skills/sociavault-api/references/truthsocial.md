# Truth Social

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 3 endpoints.

## Profile

`GET /v1/scrape/truthsocial/profile` (MCP tool `truthsocial_profile`)

Get a Truth Social profile: display name, bio, avatar, header, counts and verification.

Parameters:
- `handle` (required): Truth Social username, like `realDonaldTrump`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `id`: Account ID
- `username`: Username
- `display_name`: Display name
- `note`: Bio
- `avatar`: Profile picture URL
- `header`: Header image URL
- `followers_count`: Followers
- `following_count`: Following
- `statuses_count`: Posts
- `verified`: Whether the account is verified
- `website`: Website
- `created_at`: When the account was created
- `last_status_at`: Date of the latest post

## User Posts

`GET /v1/scrape/truthsocial/user/posts` (MCP tool `truthsocial_user_posts`)

List a Truth Social account's posts, newest first, 20 a page.

Parameters:
- `handle`: Truth Social username, like `realDonaldTrump`. Send `handle` or `user_id`.
- `user_id`: The account's ID, from Profile. Send `handle` or `user_id`.
- `trim`: `true` for smaller posts with the main fields only.
- `next_max_id`: The `next_max_id` from the previous response, for older posts. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `posts`: Posts (`id`, `text`, `created_at`, `url`, `replies_count`, `reblogs_count`, `favourites_count`, `media_attachments`)
- `next_max_id`: Send it back for older posts

## Post

`GET /v1/scrape/truthsocial/post` (MCP tool `truthsocial_post`)

Get a Truth Social post: text, author, media, counts, and the post it quotes or replies to.

Parameters:
- `url` (required): Post URL (https://truthsocial.com/@<username>/posts/<id>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `text`: Text
- `content`: The text as HTML
- `created_at`: When it was posted
- `account`: The author
- `media_attachments`: Images and videos
- `replies_count`: Replies
- `reblogs_count`: ReTruths
- `favourites_count`: Likes
- `quote`: The post it quotes
- `in_reply_to`: The post it replies to
- `url`: Post URL

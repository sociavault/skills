# Cosmos

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 7 endpoints.

## Profile

`GET /v1/scrape/cosmos/profile` (MCP tool `cosmos_profile`)

Get a Cosmos user's profile: name, bio, links and counts.

Parameters:
- `handle` (required): Cosmos username, like `design`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `username`: Username
- `full_name`: Name
- `bio`: Bio
- `avatar_url`: Profile picture URL
- `website_url`: Website
- `follower_count`: Followers
- `following_count`: Following
- `public_post_count`: Public posts
- `instagram_url`: Instagram link
- `twitter_url`: X (Twitter) link
- `tiktok_url`: TikTok link
- `is_verified`: Whether the account is verified

## User Posts

`GET /v1/scrape/cosmos/user/posts` (MCP tool `cosmos_user_posts`)

List a Cosmos user's posts.

Parameters:
- `handle` (required): Cosmos username, like `design`.
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `items`: Posts (`url`, `caption`, `title`, `media`, `source_url`, `owner`, `created_at`)
- `total_count`: Posts on the profile
- `cursor`: Send it back for the next page
- `has_more`: Whether another page follows

## User Collections

`GET /v1/scrape/cosmos/user/clusters` (MCP tool `cosmos_user_clusters`)

List a Cosmos user's collections.

Parameters:
- `handle` (required): Cosmos username, like `design`.
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `items`: Collections (`name`, `slug`, `description`, `url`, `cover_image_url`, `post_count`, `follower_count`)
- `total_count`: Collections on the profile
- `cursor`: Send it back for the next page
- `has_more`: Whether another page follows

## Post

`GET /v1/scrape/cosmos/post` (MCP tool `cosmos_post`)

Get a Cosmos post: caption, media, where it came from and who saved it.

Parameters:
- `url` (required): Post URL (https://www.cosmos.so/e/<id>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `caption`: Caption
- `title`: Title
- `media`: Images or video (`type`, `url`, `width`, `height`, `video_url`)
- `source_url`: Where the post came from
- `source_author`: The original author
- `owner`: Who saved it
- `save_count`: How many times it was saved
- `created_at`: When it was saved

## Collection

`GET /v1/scrape/cosmos/cluster` (MCP tool `cosmos_cluster`)

Get a Cosmos collection: name, description, cover, counts and owner.

Parameters:
- `url` (required): Collection URL (https://www.cosmos.so/<username>/<collection>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `name`: Collection name
- `slug`: Its name in the link
- `description`: Description
- `cover_image_url`: Cover image URL
- `post_count`: Posts in it
- `follower_count`: Followers
- `owner`: The owner
- `subcollections`: Collections inside it

## Collection Posts

`GET /v1/scrape/cosmos/cluster/posts` (MCP tool `cosmos_cluster_posts`)

List the posts in a Cosmos collection, 40 a page.

Parameters:
- `url` (required): Collection URL (https://www.cosmos.so/<username>/<collection>).
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `items`: Posts (`url`, `caption`, `title`, `media`, `source_url`, `owner`, `saved_at`)
- `total_count`: Posts in the collection
- `cursor`: Send it back for the next page
- `has_more`: Whether another page follows

## Search

`GET /v1/scrape/cosmos/search` (MCP tool `cosmos_search`)

Search Cosmos posts by keyword, 40 a page.

Parameters:
- `query` (required): What to search for.
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `items`: Matching posts (`url`, `caption`, `title`, `media`, `source_url`, `owner`)
- `result_count`: Results on this page
- `cursor`: Send it back for the next page
- `has_more`: Whether another page follows

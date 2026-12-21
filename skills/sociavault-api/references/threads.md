# Threads

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 5 endpoints.

## Profile

`GET /v1/scrape/threads/profile` (MCP tool `threads_profile`)

Get Threads profile info

Parameters:
- `handle` (required): Threads username

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.pk`: Unique user ID
- `data.username`: Threads handle
- `data.full_name`: Display name
- `data.biography`: Profile bio text
- `data.follower_count`: Total follower count
- `data.is_verified`: Verification status
- `data.profile_pic_url`: Profile picture URL
- `data.bio_links`: External links listed in bio

## Posts

`GET /v1/scrape/threads/user-posts` (MCP tool `threads_user_posts`)

Get recent posts from a Threads user. Note: Threads limits public access to approximately the last 20–30 posts per user.

Parameters:
- `handle` (required): Threads username
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.posts[n].pk`: Post unique ID
- `data.posts[n].user.username`: Author Threads handle
- `data.posts[n].caption.text`: Post text content
- `data.posts[n].code`: Short post code used in URL construction
- `data.posts[n].like_count`: Number of likes
- `data.posts[n].taken_at`: Unix timestamp of post
- `data.posts[n].text_post_app_info.reshare_count`: Reshare count
- `data.posts[n].text_post_app_info.direct_reply_count`: Reply count
- `data.posts[n].url`: Full URL to the post

## Post

`GET /v1/scrape/threads/post` (MCP tool `threads_post`)

Get a post by url. Also returns comments and related posts.

Parameters:
- `url` (required): The URL of the post to get
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.post.pk`: Post unique ID
- `data.post.user.username`: Author Threads handle
- `data.post.caption.text`: Post text content
- `data.post.like_count`: Like count
- `data.post.view_counts`: Number of views
- `data.post.taken_at`: Unix timestamp
- `data.post.text_post_app_info.direct_reply_count`: Reply count
- `data.post.text_post_app_info.repost_count`: Repost count
- `data.comments`: Array of comment objects with text and user info
- `data.relatedPosts`: Array of algorithmically related posts

## Search by Keyword

`GET /v1/scrape/threads/search` (MCP tool `threads_search`)

Search Threads posts by keyword. Returns 20–30 results per request due to platform constraints.

Parameters:
- `query` (required): Keyword to search for
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `posts[n].id`: Post unique ID
- `posts[n].user.username`: Author Threads handle
- `posts[n].user.is_verified`: Author verification status
- `posts[n].caption.text`: Post text content
- `posts[n].like_count`: Like count
- `posts[n].taken_at`: Unix timestamp
- `posts[n].text_post_app_info.reshare_count`: Reshare count
- `posts[n].text_post_app_info.direct_reply_count`: Reply count
- `posts[n].code`: Post short code

## Search Users

`GET /v1/scrape/threads/search-users` (MCP tool `threads_search_users`)

Search for users by username

Parameters:
- `query` (required): Username to search for

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.users[n].username`: Threads handle
- `data.users[n].pk`: User unique ID
- `data.users[n].full_name`: Display name
- `data.users[n].is_verified`: Verification status
- `data.users[n].profile_pic_url`: Profile picture URL
- `data.users[n].is_active_on_text_post_app`: Whether user is active on Threads
- `data.users[n].has_onboarded_to_text_post_app`: Whether user has set up Threads

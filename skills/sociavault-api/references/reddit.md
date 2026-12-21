# Reddit

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 6 endpoints.

## Subreddit Details

`GET /v1/scrape/reddit/subreddit/details` (MCP tool `reddit_subreddit_details`)

Get details about a subreddit. Pass a subreddit name or URL to the subreddit.

Parameters:
- `subreddit`: Subreddit name. MUST be case sensitive. So 'AskReddit' not 'askreddit'.
- `url`: Subreddit URL

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `subreddit_id`: Unique Reddit full-name ID for the subreddit (e.g. `t5_a7wuv`)
- `display_name`: The subreddit's display name (case-sensitive)
- `subscribers`: Total subscriber count
- `weekly_active_users`: Users active in the past week
- `weekly_contributions`: Content contributions in the past week
- `description`: Subreddit's public description or tagline
- `rules`: Full rules text for the subreddit
- `icon_img`: URL of the subreddit's community icon
- `created_at`: ISO 8601 timestamp when the subreddit was created
- `credits_remaining`: How many API credits remain after this request

## Subreddit Search

`GET /v1/scrape/reddit/subreddit/search` (MCP tool `reddit_subreddit_search`)

Search within a subreddit for posts, comments, or media matching a query

Parameters:
- `subreddit` (required): Subreddit name (e.g. 'Fitness', not 'r/Fitness' or a full URL)
- `query`: Search query to find matching content
- `filter` (one of `posts`, `comments`, `media`): Type of content to search for (default: posts). Response will only include the matching key
- `sort` (one of `relevance`, `hot`, `top`, `new`, `comments`): Sort order. For posts/media: relevance, hot, top, new, comments. For comments: relevance, top, new
- `timeframe` (one of `all`, `year`, `month`, `week`, `day`, `hour`): Timeframe to filter results
- `cursor`: Cursor for pagination. Get 'cursor' from previous response

Credits: 1 credit per request.

The answer:

with search results

**Key Response Fields:**
- `data.posts[n].id`: Reddit fullname of the post (e.g. `t3_1o09lhe`)
- `data.posts[n].title`: Title text of the post
- `data.posts[n].url`: Full URL to the Reddit post
- `data.posts[n].votes`: Net upvote count
- `data.posts[n].num_comments`: Number of comments on the post
- `data.posts[n].created_at_iso`: ISO 8601 creation timestamp
- `data.posts[n].subreddit.name`: Name of the subreddit the post belongs to
- `data.cursor`: Base64 pagination cursor: pass as `cursor` param to retrieve the next page

## Subreddit Posts

`GET /v1/scrape/reddit/subreddit` (MCP tool `reddit_subreddit`)

Get recent posts from a subreddit with engagement metrics

Parameters:
- `subreddit` (required): Subreddit name
- `timeframe` (one of `all`, `day`, `week`, `month`, `year`): Timeframe to get posts from.
- `sort` (one of `best`, `hot`, `new`, `top`, `rising`): Sort order.
- `after`: After to get more posts. Get 'after' from previous response.
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.posts[n].id`: Short Reddit post ID
- `data.posts[n].title`: Post title text
- `data.posts[n].author`: Reddit username of the poster
- `data.posts[n].subreddit`: Name of the subreddit
- `data.posts[n].score`: Net upvote score
- `data.posts[n].upvote_ratio`: Ratio of upvotes vs total votes (0–1)
- `data.posts[n].num_comments`: Comment count
- `data.posts[n].url`: Full URL to the post
- `data.posts[n].created_utc`: Unix timestamp of post creation
- `data.posts[n].is_video`: Whether the post contains a video
- `data.after`: Pagination cursor: pass as `after` param for the next page

## Post Comments

`GET /v1/scrape/reddit/post/comments` (MCP tool `reddit_post_comments`)

Get comments and post information from a Reddit post

Parameters:
- `url` (required): Reddit post URL
- `cursor`: Cursor to get more comments, or replies.
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.post.id`: Short Reddit ID of the post
- `data.post.title`: Post title text
- `data.post.author`: Reddit username of the original poster
- `data.post.score`: Net upvote score of the post
- `data.post.num_comments`: Total comment count
- `data.comments[n].id`: Short ID of the comment
- `data.comments[n].author`: Username of the commenter
- `data.comments[n].body`: Plain text body of the comment
- `data.comments[n].score`: Net upvote score of the comment
- `data.comments[n].replies`: Nested reply tree with `items` and `more.cursor` for pagination
- `data.more.cursor`: Comma-separated cursor IDs: pass as `cursor` param to load more top-level comments

## Post Transcript

`GET /v1/scrape/reddit/post/transcript` (MCP tool `reddit_post_transcript`)

Get the transcript from a Reddit video post.

Parameters:
- `url` (required): Reddit post URL or direct v.redd.it video URL
- `language`: 2 letter language code. Defaults to en.

Credits: 1 credit per request.

The answer:

containing the video transcript

## Search

`GET /v1/scrape/reddit/search` (MCP tool `reddit_search`)

Search Reddit for posts

Parameters:
- `query` (required): Search query
- `sort` (one of `relevance`, `new`, `top`, `comment_count`): Sort by
- `timeframe` (one of `all`, `day`, `week`, `month`, `year`): Timeframe
- `after`: Used to paginate to next page
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.posts[n].id`: Short Reddit post ID
- `data.posts[n].title`: Post title text
- `data.posts[n].author`: Reddit username of the poster
- `data.posts[n].subreddit`: Name of the subreddit where the post appears
- `data.posts[n].score`: Net upvote score
- `data.posts[n].upvote_ratio`: Ratio of upvotes to total votes (0–1)
- `data.posts[n].num_comments`: Comment count
- `data.posts[n].url`: Full URL to the post
- `data.posts[n].is_video`: Whether the post contains native Reddit video
- `data.after`: Pagination token: pass as `after` param for the next page

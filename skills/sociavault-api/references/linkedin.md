# LinkedIn

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 5 endpoints.

## Person's Profile

`GET /v1/scrape/linkedin/profile` (MCP tool `linkedin_profile`)

Get a person's public LinkedIn profile including their recent posts. Returns only publicly available data: equivalent to what is visible in an incognito browser. Note: LinkedIn no longer exposes work history or job title publicly.

Parameters:
- `url` (required): The URL of the LinkedIn profile to get

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.name`: Person's full name
- `data.image`: Profile photo URL
- `data.location`: Geographic location
- `data.followers`: Total LinkedIn follower count
- `data.about`: Bio/about section text
- `data.recentPosts`: Person's recent posts (limited by LinkedIn public visibility)
- `data.experience`: Work experience list (may be partially redacted for private profiles)
- `data.education`: Education history
- `data.articles`: Published LinkedIn articles
- `data.activity`: Recent activity: likes, shares, and original posts
- `data.recommendations`: Received recommendations from connections
- `data.publications`: External publications mentioning the person

## Company Page

`GET /v1/scrape/linkedin/company` (MCP tool `linkedin_company`)

Get a LinkedIn company page

Parameters:
- `url` (required): The URL of the LinkedIn company page to get

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.id`: LinkedIn company ID
- `data.name`: Company display name
- `data.handle`: LinkedIn handle (e.g., `"shopify"`)
- `data.description`: Full company description/bio
- `data.location`: City, state, and country
- `data.followers`: LinkedIn follower count
- `data.employeeCount`: Number of employees listed on LinkedIn
- `data.website`: Company website URL
- `data.logo`: Company logo image URL
- `data.industry`: Industry category (e.g., `"Software Development"`)
- `data.type`: Company type (e.g., `"Public Company"`)
- `data.founded`: Year the company was founded
- `data.specialties`: List of company specialties/tags
- `data.funding`: Funding round history and investors
- `data.employees`: Notable employees visible on the page
- `data.posts`: Recent posts published by the company

## Search Posts

`GET /v1/scrape/linkedin/search/posts` (MCP tool `linkedin_search_posts`)

Search for public LinkedIn posts by keyword. Uses Google Search to find indexed posts, then scrapes the public LinkedIn pages. Use the `cursor` from each response to page through more results.

Parameters:
- `query` (required): Keyword or phrase to search for in public LinkedIn posts
- `date_posted` (one of `last-hour`, `last-day`, `last-week`, `last-month`, `last-year`): Filter results by how recently they were posted (based on Google-indexed results)
- `cursor`: Pagination cursor from the previous response. Must be between 1 and 11; cursor 12 or greater returns a 400 response.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.query`: The search term that was run
- `data.posts[n].url`: Permalink to the post: the `/posts/<slug>_` segment identifies the author
- `data.posts[n].name`: Post title or opening line
- `data.posts[n].description`: Full post body text
- `data.posts[n].datePublished`: ISO timestamp of publication
- `data.posts[n].likeCount`: Total reactions on the post
- `data.posts[n].commentCount`: Total comment count
- `data.posts[n].author.name`: Author's full name
- `data.posts[n].author.url`: Author's LinkedIn profile URL
- `data.posts[n].author.followers`: Author's follower count
- `data.posts[n].image`: Primary image attached to the post
- `data.posts[n].images`: All images attached to the post
- `data.posts[n].transcript`: Video transcript, present only on video posts
- `data.posts[n].comments`: Public comments, when LinkedIn exposes them
- `data.cursor`: Pass back as `cursor` for the next page (max 11)

## Post Transcript

`GET /v1/scrape/linkedin/post/transcript` (MCP tool `linkedin_post_transcript`)

Get the transcript from a LinkedIn post video, when LinkedIn exposes one. Returns the transcript text for the video attached to the given post.

Parameters:
- `url` (required): The URL of the LinkedIn post to get the transcript from

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.transcript`: The transcript text extracted from the post's video
- `data.transcriptNotAvailable`: Whether a transcript was unavailable (false when a transcript is returned)
- `data.url`: The LinkedIn post URL the transcript was extracted from

## Post

`GET /v1/scrape/linkedin/post` (MCP tool `linkedin_post`)

Get a Linkedin post. This can be a post or an article.

Parameters:
- `url` (required): The URL of the LinkedIn post to get

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.url`: Post or article URL
- `data.name`: Article/post title
- `data.headline`: Article subtitle or lede paragraph
- `data.description`: Full body text of the post or article
- `data.likeCount`: Total number of likes/reactions
- `data.commentCount`: Total comment count
- `data.datePublished`: ISO timestamp of publication
- `data.author.name`: Author's full name
- `data.author.url`: Author's LinkedIn profile URL
- `data.author.followers`: Author's LinkedIn follower count
- `data.comments`: Array of public comments with author and text
- `data.moreArticles`: Other articles by the same author

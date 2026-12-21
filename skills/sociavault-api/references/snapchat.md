# Snapchat

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 3 endpoints.

## Profile

`GET /v1/scrape/snapchat/profile` (MCP tool `snapchat_profile`)

Get a public Snapchat profile: name, bio, links, subscriber count, story, highlights and Spotlight.

Parameters:
- `handle` (required): Snapchat username, like `zane`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `userProfile.title`: Display name
- `userProfile.username`: Username
- `userProfile.bio`: Bio
- `userProfile.websiteUrl`: Website
- `userProfile.profilePictureUrl`: Profile picture URL
- `userProfile.subscriberCount`: Subscribers
- `story`: The current public story
- `curatedHighlights`: Highlights
- `spotlightHighlights`: Spotlight videos

## Spotlight

`GET /v1/scrape/snapchat/spotlight` (MCP tool `snapchat_spotlight`)

Get a Snapchat Spotlight video: description, views, shares, comments, creator, length and video link.

Parameters:
- `url` (required): Spotlight URL (https://www.snapchat.com/@<username>/spotlight/<id>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `spotlight.description`: Description
- `spotlight.viewCount`: Views
- `spotlight.shareCount`: Shares
- `spotlight.commentCount`: Comments
- `spotlight.creator`: The creator
- `spotlight.durationMs`: Length in milliseconds
- `spotlight.uploadDateMs`: When it was posted
- `spotlight.thumbnailUrl`: Thumbnail URL
- `spotlight.contentUrl`: Video URL

## Spotlight Comments

`GET /v1/scrape/snapchat/spotlight/comments` (MCP tool `snapchat_spotlight_comments`)

List a Snapchat Spotlight video's comments, 25 a page.

Parameters:
- `url` (required): Spotlight URL (https://www.snapchat.com/@<username>/spotlight/<id>).
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `comments`: Comments (`replyText`, `replyPosterDisplayName`, `reactCounts`, `replyTimestampMs`, `threadedReplyCount`)
- `cursor`: Send it back for the next page
- `hasMore`: Whether another page follows

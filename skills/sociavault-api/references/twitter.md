# X (Twitter)

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 13 endpoints.

## Profile

`GET /v1/scrape/twitter/profile` (MCP tool `twitter_profile`)

Get Twitter profile information including stats and metadata

Parameters:
- `handle` (required): Twitter handle

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `rest_id`: User's numeric ID string
- `core.name` / `core.screen_name`: Display name and @handle
- `core.created_at`: Account creation date
- `is_blue_verified`: Whether the account has a blue checkmark
- `legacy.followers_count`: Total follower count
- `legacy.friends_count`: Number of accounts the user follows
- `legacy.favourites_count`: Total likes count
- `legacy.statuses_count`: Total tweet count
- `legacy.media_count`: Total media posts count
- `legacy.description`: Bio text
- `legacy.location`: Profile location string
- `legacy.profile_image_url_https`: Profile picture URL
- `legacy.profile_banner_url`: Banner image URL
- `avatar.image_url`: Profile avatar URL
- `verification.verified`: Legacy verified status
- `affiliates_highlighted_label`: Affiliated organization badge info

## User Tweets

`GET /v1/scrape/twitter/user-tweets` (MCP tool `twitter_user_tweets`)

Get tweets from a user's public profile. Note: Twitter's public API surfaces the user's ~100 most popular tweets, not their most recent ones.

Parameters:
- `handle` (required): Twitter handle
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `tweets[0].rest_id`: Tweet ID string
- `tweets[0].legacy.full_text`: Full tweet text content
- `tweets[0].legacy.created_at`: Tweet creation timestamp
- `tweets[0].legacy.favorite_count`: Like count
- `tweets[0].legacy.retweet_count`: Retweet count
- `tweets[0].legacy.reply_count`: Reply count
- `tweets[0].legacy.quote_count`: Quote tweet count
- `tweets[0].legacy.bookmark_count`: Bookmark count
- `tweets[0].views.count`: Total view count
- `tweets[0].legacy.entities.media`: Attached photos/videos
- `tweets[0].url`: Direct URL to the tweet on x.com
- `tweets[0].core.user_results.result.core.screen_name`: Author @handle
- Use `trim=true` for a leaner response without nested user objects

## Tweet Details

`GET /v1/scrape/twitter/tweet` (MCP tool `twitter_tweet`)

Get detailed information about a specific tweet including engagement

Parameters:
- `url` (required): Tweet URL
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `rest_id`: Tweet ID string
- `legacy.full_text`: Full tweet text content
- `legacy.created_at`: Tweet creation timestamp
- `legacy.favorite_count`: Like count
- `legacy.retweet_count`: Retweet count
- `legacy.reply_count`: Reply count
- `legacy.quote_count`: Quote tweet count
- `legacy.bookmark_count`: Bookmark count
- `views.count`: Total view count
- `legacy.entities.media`: Attached photos/videos
- `legacy.entities.urls`: Expanded URLs in the tweet
- `core.user_results.result.core.screen_name` / `name`: Author @handle and display name
- `quoted_status_result`: Nested object for the quoted tweet (if applicable)
- `card.legacy.binding_values`: Rich card data (YouTube embeds, link previews, etc.)
- Use `trim=true` for a leaner response without deeply nested user objects

## Transcript

`GET /v1/scrape/twitter/tweet/transcript` (MCP tool `twitter_tweet_transcript`)

Generate an AI-powered transcript for a video tweet. Response times may be slower than other endpoints due to AI processing.

Parameters:
- `url` (required): Tweet URL

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `transcript`: AI-generated plain text transcript of the video in the tweet

## Community

`GET /v1/scrape/twitter/community` (MCP tool `twitter_community`)

Get the details of a Twitter(X) Community

Parameters:
- `url` (required): Community URL

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `rest_id`: Unique community ID
- `name`: Community display name
- `description`: Community description text
- `join_policy`: Membership policy (`Open`, `RestrictedJoin`, etc.)
- `created_at`: Unix timestamp (ms) of community creation
- `member_count`: Total number of community members
- `role`: Your role in the community (e.g. `NonMember`)
- `is_member`: Boolean indicating membership status
- `creator_results.result.core.screen_name`: @handle of the community creator
- `rules[0].name` / `description`: Community rules
- `custom_banner_media.media_info.original_img_url`: Banner image URL
- `is_nsfw`: Whether the community is marked NSFW

## Community Tweets

`GET /v1/scrape/twitter/community/tweets` (MCP tool `twitter_community_tweets`)

Get the tweets from a Twitter(X) Community

Parameters:
- `url` (required): Community URL

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `tweets[0].id`: Tweet ID string
- `tweets[0].full_text`: Full tweet text content
- `tweets[0].created_at`: Tweet creation timestamp
- `tweets[0].favorite_count`: Like count
- `tweets[0].view_count`: Total view count
- `tweets[0].bookmark_count`: Bookmark count
- `tweets[0].entities.media`: Attached photos/videos
- `tweets[0].entities.user_mentions`: @mentions in the tweet
- `tweets[0].entities.urls`: Expanded URLs in the tweet

## User Tweets (All)

`GET /v1/scrape/twitter/user-tweets-all` (MCP tool `twitter_user_tweets_all`)

Get a user's latest tweets in chronological order using their numeric `rest_id`. Returns paginated timeline results: use the cursor parameter to load more. Maximum of 20 tweets per request.

Parameters:
- `user_id` (required): Twitter numeric user ID (rest_id). Use the profile endpoint to get this from a handle.
- `cursor`: Pagination cursor from a previous response to get the next page of results

Credits: 1 credit per request.

The answer:

**Key Response Fields:**

**Pagination:**
- `data.cursor.bottom`: Pass as `cursor` query param to get the next page of tweets
- `data.cursor.top`: Cursor for the previous/newer page

**Timeline Structure:**
- `data.result.timeline.instructions[0]`: `TimelineClearCache` (internal, can ignore)
- `data.result.timeline.instructions[1]`: `TimelinePinEntry`: The user's pinned tweet (if any). Check `.entry.content.itemContent.socialContext.text` which will be `Pinned`
- `data.result.timeline.instructions[2]`: `TimelineAddEntries`: The main tweet list in `.entries[]`

**Each Tweet** (at `entries[].content.itemContent.tweet_results.result`):
- `.rest_id`: Tweet ID
- `.legacy.full_text`: Tweet text (truncated at 280 chars for long tweets)
- `.note_tweet.note_tweet_results.result.text`: Full untruncated text for tweets longer than 280 characters
- `.legacy.created_at`: Timestamp when the tweet was posted
- `.views.count`: View count (returned as string)
- `.legacy.favorite_count`: Likes
- `.legacy.retweet_count`: Retweets
- `.legacy.reply_count`: Replies
- `.legacy.quote_count`: Quote tweets
- `.legacy.bookmark_count`: Bookmarks
- `.legacy.lang`: Language code (e.g. `en`)
- `.legacy.is_quote_status`: Whether this tweet is quoting another tweet
- `.legacy.user_id_str`: Author's numeric user ID
- `.source`: App used to post (e.g. `Twitter for iPhone`, `Twitter Web App`)

**Author Info** (at `entries[].content.itemContent.tweet_results.result.core.user_results.result`):
- `.rest_id`: User's numeric ID (rest_id)
- `.is_blue_verified`: Whether user has a blue checkmark
- `.legacy.name`: Display name
- `.legacy.screen_name`: Handle (username without @)
- `.legacy.description`: Bio
- `.legacy.followers_count`: Follower count
- `.legacy.friends_count`: Following count
- `.legacy.statuses_count`: Total tweet count
- `.legacy.profile_image_url_https`: Profile picture URL
- `.legacy.profile_banner_url`: Banner image URL
- `.legacy.location`: Location set by user

**Media** (at `entries[].content.itemContent.tweet_results.result.legacy.extended_entities.media[]`):
- `.type`: `photo`, `video`, or `animated_gif`
- `.media_url_https`: Image URL (for photos) or video thumbnail
- `.video_info.variants[]`: Array of video URLs at different qualities (for video/gif types)
- `.video_info.variants[].url`: Video file URL
- `.video_info.variants[].bitrate`: Video bitrate (higher = better quality)

**Quoted Tweet** (if `is_quote_status` is true):
- `entries[].content.itemContent.tweet_results.result.quoted_status_result.result`: The quoted tweet: same structure as a regular tweet

## Tweet Comments

`GET /v1/scrape/twitter/comments` (MCP tool `twitter_comments`)

Get the replies to a tweet, in the conversation timeline X itself sends. Results are paginated: send `data.cursor.bottom` from the previous answer as `cursor` to get the next page.

Parameters:
- `pid` (required): The tweet's ID: the number at the end of its link, like 1907739750196199675 in x.com/levelsio/status/1907739750196199675
- `rankingMode` (one of `Relevance`, `Recency`, `Likes`): Sort comments by ranking criterion: Relevance (default), Recency (most recent), or Likes (highest likes)
- `cursor`: `data.cursor.bottom` from the previous answer, exactly as it came, to get the next page

Credits: 1 credit per request.

The answer:

**Key Response Fields:**

**Pagination:**
- `data.cursor.bottom`: Pass as `cursor` to get the next page of replies. The replies end when an answer has no `data.cursor.bottom`.

**Entries** (at `data.result.instructions[]`, in the instruction whose `__typename` is `TimelineAddEntries`, under `entries[]`; each entry has an `entry_id` and a `content.__typename`):
- `TimelineTimelineItem` (`entry_id` `tweet-<pid>`): the post itself, at `content.content.tweet_results`
- `TimelineTimelineModule`: one reply thread, at `content.items[]`. Items whose `item.content.__typename` is `TimelineTweet` are posts, at `item.content.tweet_results`: the first is the reply, and the ones after it answer it. `TimelineTimelineCursor` items load more of that thread.
- `TimelineTimelineCursor`: the cursor for the next page, also at `data.cursor.bottom`
- The `TimelineTerminateTimeline` instruction comes on every page and closes the top of the list; it doesn't mean there are no more replies.

**Each post** (at `tweet_results`):
- `.rest_id`: The post's ID
- `.result.details.full_text`: Text
- `.result.details.created_at_ms`: When it was posted (Unix time in milliseconds)
- `.result.counts.favorite_count`: Likes
- `.result.counts.retweet_count`: Reposts
- `.result.counts.reply_count`: Replies
- `.result.counts.quote_count`: Quotes
- `.result.counts.bookmark_count`: Bookmarks
- `.result.views.count`: Views (a string)
- `.result.legacy.lang`: Language code (e.g. `en`)
- `.result.reply_to_results.rest_id`: The ID of the post it replies to
- `.result.media_entities[]`: Photos and videos. `media_results.result.media_info.__typename` says which (`ApiImage` for a photo, with `original_img_url`)

**Post author** (at `tweet_results.result.core.user_results.result`):
- `.rest_id`: The user's numeric ID
- `.core.screen_name`: Handle (without the @)
- `.core.name`: Display name
- `.profile_bio.description`: Bio
- `.relationship_counts.followers`: Followers
- `.relationship_counts.following`: Following
- `.verification.is_blue_verified`: Whether the user has a blue checkmark
- `.avatar.image_url`: Profile picture

## Search

`GET /v1/scrape/twitter/search` (MCP tool `twitter_search`)

Search Twitter for tweets, users, photos, media, and more. Results are paginated: use the cursor parameter to fetch additional pages.

Parameters:
- `query` (required): The search query text
- `type` (one of `Top`, `Latest`, `People`, `Photos`, `Media`, `Lists`, default `Top`): The type of search results to return. Defaults to Top if not provided.
- `cursor`: Pagination cursor from a previous response to get the next page of results

Credits: 1 credit per request.

The answer:

**Key Response Fields:**

**Pagination:**
- `has_more`: `false` when this page returned no results: the signal to stop paginating (keep paging while `true`)
- `result_count`: Number of results (tweets or users) on this page
- `data.cursor.bottom`: Pass as `cursor` query param to get the next page of results
- `data.cursor.top`: Cursor for the previous/newer page

**Search Results (type=Top):**
- `data.result.timeline.instructions[0].entries[]`: Array of result entries (type `TimelineAddEntries`)

**People Carousel** (first entry when type=Top):
- `entries[0].content.items[]`: Array of matched user profiles displayed in a carousel
- `entries[0].content.header.text`: Will be `People`
- Each user at `.item.itemContent.user_results.result`:
  - `.rest_id`: User's numeric ID
  - `.is_blue_verified`: Blue checkmark status
  - `.legacy.name`: Display name
  - `.legacy.screen_name`: Handle (username without @)
  - `.legacy.description`: Bio
  - `.legacy.followers_count`: Follower count
  - `.legacy.friends_count`: Following count
  - `.legacy.profile_image_url_https`: Profile picture URL
  - `.legacy.verified_type`: `Business` for business accounts

**Tweet Results** (subsequent entries):
- Each tweet at `entries[].content.itemContent.tweet_results.result`:
  - `.rest_id`: Tweet ID
  - `.legacy.full_text`: Tweet text
  - `.legacy.created_at`: Timestamp
  - `.views.count`: View count (string)
  - `.legacy.favorite_count`: Likes
  - `.legacy.retweet_count`: Retweets
  - `.legacy.reply_count`: Replies
  - `.legacy.quote_count`: Quote tweets
  - `.legacy.bookmark_count`: Bookmarks

**Feedback Actions:**
- `data.result.timeline.responseObjects.feedbackActions[]`: Internal feedback metadata (can ignore)

## Followers

`GET /v1/scrape/twitter/followers` (MCP tool `twitter_followers`)

Get a user's followers list, paginated at up to 70 per request. Use the cursor parameter to load more.

**Tip:** Use the `/v1/scrape/twitter/profile` endpoint to resolve a user's `rest_id` from their handle.

Parameters:
- `user_id` (required): The numeric user ID (rest_id) of the account to get followers for
- `cursor`: Pagination cursor from a previous response to get the next page of results

Credits: 1 credit per request.

The answer:

**Key Response Fields:**

**Pagination:**
- `data.cursor.bottom`: Pass as `cursor` query param to get the next page of followers
- `data.cursor.top`: Cursor for the previous page

**Timeline Structure:**
- `data.result.timeline.instructions[0]`: `TimelineClearCache` (internal, can ignore)
- `data.result.timeline.instructions[1]`: `TimelineTerminateTimeline` direction Top
- `data.result.timeline.instructions[2]`: `TimelineTerminateTimeline` direction Bottom: indicates no more results when present
- `data.result.timeline.instructions[3].entries[]`: Array of follower entries (type `TimelineAddEntries`)

**Each Follower** (at `entries[].content.itemContent.user_results.result`):
- `.rest_id`: User's numeric ID
- `.is_blue_verified`: Whether user has a blue checkmark
- `.legacy.name`: Display name
- `.legacy.screen_name`: Handle (username without @)
- `.legacy.description`: Bio
- `.legacy.followers_count`: Follower count
- `.legacy.friends_count`: Following count
- `.legacy.statuses_count`: Total tweet count
- `.legacy.favourites_count`: Total likes given
- `.legacy.media_count`: Total media posts
- `.legacy.listed_count`: Number of lists the user is on
- `.legacy.created_at`: Account creation date
- `.legacy.location`: Location set by user
- `.legacy.profile_image_url_https`: Profile picture URL
- `.legacy.profile_banner_url`: Banner image URL
- `.legacy.protected`: Whether account is private
- `.legacy.verified`: Legacy verified status
- `.professional.professional_type`: `Creator` or `Business` (if applicable)

## Followings

`GET /v1/scrape/twitter/followings` (MCP tool `twitter_followings`)

Get the list of accounts a user is following, paginated at up to 70 per request. Use the cursor parameter to load more.

**Tip:** Use the `/v1/scrape/twitter/profile` endpoint to resolve a user's `rest_id` from their handle.

Parameters:
- `user_id` (required): The numeric user ID (rest_id) of the account to get followings for
- `cursor`: Pagination cursor from a previous response to get the next page of results

Credits: 1 credit per request.

The answer:

**Key Response Fields:**

**Pagination:**
- `data.cursor.bottom`: Pass as `cursor` query param to get the next page of followings
- `data.cursor.top`: Cursor for the previous page

**Timeline Structure:**
- `data.result.timeline.instructions[0]`: `TimelineClearCache` (internal, can ignore)
- `data.result.timeline.instructions[1]`: `TimelineTerminateTimeline` direction Top
- `data.result.timeline.instructions[2]`: `TimelineTerminateTimeline` direction Bottom: indicates no more results when present
- `data.result.timeline.instructions[3].entries[]`: Array of following entries (type `TimelineAddEntries`)

**Each Following** (at `entries[].content.itemContent.user_results.result`):
- `.rest_id`: User's numeric ID
- `.is_blue_verified`: Whether user has a blue checkmark
- `.legacy.name`: Display name
- `.legacy.screen_name`: Handle (username without @)
- `.legacy.description`: Bio
- `.legacy.followers_count`: Follower count
- `.legacy.friends_count`: Following count
- `.legacy.statuses_count`: Total tweet count
- `.legacy.favourites_count`: Total likes given
- `.legacy.media_count`: Total media posts
- `.legacy.listed_count`: Number of lists the user is on
- `.legacy.created_at`: Account creation date
- `.legacy.location`: Location set by user
- `.legacy.profile_image_url_https`: Profile picture URL
- `.legacy.profile_banner_url`: Banner image URL
- `.legacy.protected`: Whether account is private
- `.legacy.verified`: Legacy verified status
- `.professional.professional_type`: `Creator` or `Business` (if applicable)

## Quotes

`GET /v1/scrape/twitter/quotes` (MCP tool `twitter_quotes`)

Get tweets that quote a specific tweet. Results are paginated: use the cursor parameter to fetch additional pages. Returns up to 20 quote tweets per request.

Parameters:
- `pid` (required): The tweet ID to get quotes for
- `cursor`: Pagination cursor from a previous response to get the next page of results

Credits: 1 credit per request.

The answer:

**Key Response Fields:**

**Pagination:**
- `data.cursor.bottom`: Pass as `cursor` query param to get the next page of quotes
- `data.cursor.top`: Cursor for the previous page

**Timeline Structure:**
- `data.result.timeline.instructions[0].entries[]`: Array of quote tweet entries (type `TimelineAddEntries`)

**Each Quote Tweet** (at `entries[].content.itemContent.tweet_results.result`):
- `.rest_id`: Tweet ID
- `.legacy.full_text`: Tweet text
- `.legacy.created_at`: When the quote tweet was posted
- `.legacy.favorite_count`: Like count
- `.legacy.retweet_count`: Retweet count
- `.legacy.reply_count`: Reply count
- `.legacy.quote_count`: Quote count
- `.legacy.bookmark_count`: Bookmark count
- `.legacy.lang`: Language code
- `.legacy.is_quote_status`: Always `true` for quote tweets
- `.legacy.quoted_status_id_str`: ID of the original quoted tweet
- `.views.count`: View count
- `.note_tweet.note_tweet_results.result.text`: Full expanded text (for long tweets)

**Quote Tweet Author** (at `.core.user_results.result`):
- `.rest_id`: Author's numeric ID
- `.is_blue_verified`: Whether author has a blue checkmark
- `.legacy.name`: Display name
- `.legacy.screen_name`: Handle (username without @)
- `.legacy.description`: Bio
- `.legacy.followers_count`: Follower count
- `.legacy.profile_image_url_https`: Profile picture URL
- `.professional.professional_type`: `Creator` or `Business` (if applicable)

**Quoted Original Tweet** (at `.quoted_status_result.result`):
- Same structure as above: includes the original tweet's text, stats, author, and media

**Feedback Actions:**
- `data.result.timeline.responseObjects.feedbackActions[]`: User feedback options (not helpful, not relevant, not credible)

## Retweets

`GET /v1/scrape/twitter/retweets` (MCP tool `twitter_retweets`)

Get users who retweeted a specific tweet. Results are paginated: use the cursor parameter to fetch additional pages. Returns up to 100 retweeters per request.

Parameters:
- `pid` (required): The tweet ID to get retweeters for
- `cursor`: Pagination cursor from a previous response to get the next page of results

Credits: 1 credit per request.

The answer:

**Key Response Fields:**

**Pagination:**
- `data.cursor.bottom`: Pass as `cursor` query param to get the next page of retweeters
- `data.cursor.top`: Cursor for the previous page

**Timeline Structure:**
- `data.result.timeline.instructions[0].entries[]`: Array of retweeter entries (type `TimelineAddEntries`)

**Each Retweeter** (at `entries[].content.itemContent.user_results.result`):
- `.rest_id`: User's numeric ID
- `.is_blue_verified`: Whether user has a blue checkmark
- `.legacy.name`: Display name
- `.legacy.screen_name`: Handle (username without @)
- `.legacy.description`: Bio
- `.legacy.followers_count`: Follower count
- `.legacy.friends_count`: Following count
- `.legacy.statuses_count`: Total tweet count
- `.legacy.favourites_count`: Total likes given
- `.legacy.media_count`: Total media posts
- `.legacy.listed_count`: Number of lists the user is on
- `.legacy.created_at`: Account creation date
- `.legacy.location`: Location set by user
- `.legacy.profile_image_url_https`: Profile picture URL
- `.legacy.profile_banner_url`: Banner image URL
- `.legacy.protected`: Whether account is private
- `.legacy.verified`: Legacy verified status

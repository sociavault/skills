# Profiles

Where each platform's follower count and profile details are. Every endpoint is a `GET` to
`https://api.sociavault.com` with the key in `X-API-Key`, and the fields are under `data` in the
answer. Each request costs 1 credit.

For each account's posts, use the `outlier-finder` skill's `references/platforms.md`. Snapchat
Spotlight and Telegram are below, since their posts come with the profile or channel.

## TikTok

`GET /v1/scrape/tiktok/profile` (MCP tool `tiktok_profile`) with `handle`.

- Followers `data.statsV2.followerCount` (exact; `data.stats.followerCount` is rounded), videos
  `data.stats.videoCount`, total likes `data.statsV2.heartCount`, bio `data.user.signature`,
  link `data.user.bioLink.link`, verified `data.user.verified`.

## Instagram

`GET /v1/scrape/instagram/profile` (MCP tool `instagram_profile`) with `handle`.

- The profile is one level further down, at `data.data.user`: followers
  `edge_followed_by.count`, posts `edge_owner_to_timeline_media.count`, bio `biography`, link
  `external_url`, verified `is_verified`, name `full_name`.

## YouTube

`GET /v1/scrape/youtube/channel` (MCP tool `youtube_channel`) with `handle` (or `channelId`).

- Subscribers `data.subscriberCount`, videos `data.videoCount`, description `data.description`,
  verified `data.isVerified`.

## X

`GET /v1/scrape/twitter/profile` (MCP tool `twitter_profile`) with `handle`.

- Followers `data.legacy.followers_count`, posts `data.legacy.statuses_count`, bio
  `data.legacy.description`, verified `data.is_blue_verified`. The ID for the post list is
  `data.rest_id`.

## Facebook

`GET /v1/scrape/facebook/profile` (MCP tool `facebook_profile`) with `url`, the page's link.

- Followers `data.followerCount`, website `data.website`, name `data.name`.

## Threads

`GET /v1/scrape/threads/profile` (MCP tool `threads_profile`) with `handle`.

- Followers `data.follower_count`, bio `data.biography`, verified `data.is_verified`.

## Bluesky

`GET /v1/scrape/bluesky/profile` (MCP tool `bluesky_profile`) with `handle`, like
`nytimes.com`.

- Followers `data.followersCount`, following `data.followsCount`, bio `data.description`.

## LinkedIn

`GET /v1/scrape/linkedin/company` (MCP tool `linkedin_company`) with `url`, the company page's
link.

- Followers `data.followers`, employees `data.employeeCount`, industry `data.industry`. Its
  `data.posts` holds only a few recent posts, without counts, so LinkedIn gets followers and
  nothing else in the comparison.

## Snapchat

`GET /v1/scrape/snapchat/profile` (MCP tool `snapchat_profile`) with `handle`.

- Subscribers `data.userProfile.subscriberCount`. It's null for public profiles that hide their
  count, so leave that account out of anything divided by followers. Bio `data.userProfile.bio`.
- Spotlight videos come in the same answer, in `data.spotlightStoryMetadata`. Each has its link
  `videoMetadata.url`, date `videoMetadata.uploadDateMs` (milliseconds), title
  `videoMetadata.name`, and counts in `engagementStats`: `viewCount`, `likeCount`,
  `commentCount` and `shareCount`. Only the latest few come back, so the sample is small: mark
  the account's usual tentative when it has fewer than 8.

## Telegram

`GET /v1/scrape/telegram/channel/posts` (MCP tool `telegram_channel_posts`) with `handle`.

- The channel comes with its posts: subscribers `data.channel.subscriber_count`, description
  `data.channel.description`, verified `data.channel.is_verified`.
- The posts and their views are in `data.posts`, as the `outlier-finder` reference describes.

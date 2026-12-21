# Comments

Where each platform's comments are and how to page through them. Every endpoint is a `GET` to
`https://api.sociavault.com` with the key in `X-API-Key`, and the fields are under `data` in the
answer. Send links URL-encoded and send each cursor back exactly as it came. Each page costs 1
credit.

## TikTok

`GET /v1/scrape/tiktok/comments` (MCP tool `tiktok_comments`)

- Parameter: `url` of the video. TikTok picks the order.
- 25 comments a page. For the next page, send `data.cursor` as `cursor` while `data.has_more` is
  1. The video's comment count is in `data.total`.
- Comments: `data.comments`, each with `text`, likes `digg_count`, replies
  `reply_comment_total`, date `create_time` (Unix seconds), `comment_language`, the commenter's
  handle `user.unique_id` and its ID `cid`.
- Flags: `is_author_digged` (the creator liked it), `author_pin` (the creator pinned it) and
  `is_high_purchase_intent`, TikTok's own guess that the commenter wants to buy. Treat that one
  as a hint and check the words.
- Replies: `GET /v1/scrape/tiktok/comment-replies` (MCP tool `tiktok_comment_replies`) with the
  video's `url` and the comment's `cid` as `comment_id`. Page with `cursor`.

## Instagram

`GET /v1/scrape/instagram/comments` (MCP tool `instagram_comments`)

- Parameter: `url` of the post or Reel. The newest comments come first.
- About 15 comments a page, sometimes fewer. For the next page, send `data.cursor` as `cursor`.
- Comments: `data.comments`, each with `text`, likes `comment_like_count`, date `created_at`,
  replies `child_comment_count` (often missing) and the commenter's handle `user.username`.
- `data.comment_count` counts replies and hidden comments too, so it's more than you can read.
- Replies: `GET /v1/scrape/instagram/comment/replies` (MCP tool `instagram_comment_replies`) with
  the post's `url` and the comment's `id` as `comment_id`. The replies are in `data.comments`.

## YouTube

`GET /v1/scrape/youtube/video/comments` (MCP tool `youtube_video_comments`)

- Parameters: `url` of the video, `order` set to `top` or `newest`.
- About 20 comments a page. For the next page, send `data.continuationToken` as
  `continuationToken`. Top order reaches about 1,000 comments and newest about 7,000.
- Comments: `data.comments`, each with `content` (the text), likes `engagement.likes`, replies
  `engagement.replies`, date `publishedTime`, and `author.name`. `author.isCreator` is true on
  the channel's own comments, which often carry a promo link.
- Replies: `GET /v1/scrape/youtube/video/comment-replies` (MCP tool
  `youtube_video_comment_replies`) with the comment's `repliesContinuationToken` as
  `continuationToken`.

## X

`GET /v1/scrape/twitter/comments` (MCP tool `twitter_comments`)

- Parameters: `pid`, the post's ID (the number at the end of its link), and `rankingMode` set to
  `Likes`, `Recency` or `Relevance` (the default).
- For the next page, send `data.cursor.bottom` as `cursor`. The replies end when an answer has no
  `data.cursor.bottom`.
- In `data.result.instructions`, take the instruction whose `__typename` is
  `TimelineAddEntries` and read its `entries`. Each `TimelineTimelineModule` entry is a reply
  thread: its `content.items[]` hold posts at `item.content.tweet_results.result`, the first
  being the reply and the rest replies to it. Skip items without `tweet_results`. The
  `TimelineTimelineItem` entry is the original post.
- If a result's `__typename` is `TweetWithVisibilityResults`, the post is under its `tweet`.
- Fields: text `details.full_text`, likes `counts.favorite_count`, replies `counts.reply_count`,
  date `details.created_at_ms` (milliseconds) and handle
  `core.user_results.result.core.screen_name`. A reply starts with the @handle it answers, which
  you can leave out of a quote.

## Facebook

`GET /v1/scrape/facebook/post/comments` (MCP tool `facebook_post_comments`)

- Parameter: `url` of the post or reel. Facebook picks the order.
- About 10 comments a page. For the next page, send `data.cursor` as `cursor` while
  `data.has_next_page` is true.
- Comments: `data.comments`, each with `text`, reactions `reaction_count`, replies
  `reply_count`, date `created_at` and `author.name`.
- Replies: `GET /v1/scrape/facebook/comment/replies` (MCP tool `facebook_comment_replies`) with
  the comment's `feedback_id` and `expansion_token`. Page with `cursor`.

## Reddit

`GET /v1/scrape/reddit/post/comments` (MCP tool `reddit_post_comments`)

- Parameters: `url` of the post, `trim=true`.
- The post is in `data.post` (`title`, `score`, `num_comments`). About 25 comments come in each
  page, in `data.comments`.
- Comments: `body` (the text), `score` (upvotes minus downvotes, used as likes), `author`, date
  `created_utc` (Unix seconds), `is_submitter` (true for the person who posted), `stickied` and
  `distinguished` (moderator comments). Replies are nested in `replies.items`.
- For more comments, send `data.more.cursor` as `cursor` while `data.more.has_more` is true. A
  thread with more replies than shown has its own `replies.more.cursor`, sent the same way.

## Snapchat Spotlight

`GET /v1/scrape/snapchat/spotlight/comments` (MCP tool `snapchat_spotlight_comments`)

- Parameter: `url` of the Spotlight, like `https://www.snapchat.com/@<username>/spotlight/<id>`.
  An account's Spotlight links are in `GET /v1/scrape/snapchat/profile` (MCP tool
  `snapchat_profile`), at `data.spotlightStoryMetadata[].videoMetadata.url`.
- Up to 25 comments a page. For the next page, send `data.cursor` as `cursor` while
  `data.hasMore` is true.
- Comments: `data.comments`, each with `replyText` (the text), reactions in `reactCounts` (a
  list: add up each entry's `reactCount`), replies `threadedReplyCount`, date `replyTimestampMs`
  (milliseconds) and `replyPosterDisplayName`.

# Telegram

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 3 endpoints.

## Channel

`GET /v1/scrape/telegram/channel` (MCP tool `telegram_channel`)

Get a public Telegram channel: name, description, avatar, subscribers and media counts.

Parameters:
- `handle` (required): Channel username, like `telegram` for t.me/telegram.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `name`: Channel name
- `description`: Description
- `avatar_url`: Avatar URL
- `is_verified`: Whether it's verified
- `subscriber_count`: Subscribers
- `photo_count`: Photos
- `video_count`: Videos
- `file_count`: Files
- `link_count`: Links

## Channel Posts

`GET /v1/scrape/telegram/channel/posts` (MCP tool `telegram_channel_posts`)

List a public Telegram channel's posts, 20 a page, from the latest back.

Parameters:
- `handle` (required): Channel username, like `durov`.
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `channel`: The channel
- `posts`: Posts in date order (`text`, `published_at`, `view_count`, `reactions`, `media`, `forwarded_from`, `link_preview`, `url`)
- `cursor`: Send it back for older posts
- `has_more`: Whether older posts follow

## Post

`GET /v1/scrape/telegram/post` (MCP tool `telegram_post`)

Get one post from a public Telegram channel: text, date, views, reactions and media.

Parameters:
- `url` (required): Post URL (https://t.me/<channel>/<post id>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `text`: Text
- `published_at`: When it was posted
- `view_count`: Views
- `reactions`: Reactions (`emoji`, `count`)
- `reaction_count`: All reactions
- `media`: Photos and videos
- `forwarded_from`: The channel it was forwarded from
- `link_preview`: The link preview
- `author_name`: Channel name

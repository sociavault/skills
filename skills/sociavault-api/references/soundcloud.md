# SoundCloud

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 3 endpoints.

## Artist

`GET /v1/scrape/soundcloud/artist` (MCP tool `soundcloud_artist`)

Get a SoundCloud artist: name, bio, location, followers, track count and badges.

Parameters:
- `handle`: SoundCloud username, like `kehlanimusic`. Send `handle` or `url`.
- `url`: SoundCloud profile URL (https://soundcloud.com/<handle>). Send `handle` or `url`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `username`: Display name
- `full_name`: Full name
- `description`: Bio
- `city`: City
- `country_code`: Country
- `followers_count`: Followers
- `followings_count`: Following
- `track_count`: Tracks
- `playlist_count`: Playlists
- `likes_count`: Likes
- `verified`: Whether the artist is verified
- `avatar_url`: Profile picture URL
- `permalink_url`: Profile URL

## Artist Tracks

`GET /v1/scrape/soundcloud/artist/tracks` (MCP tool `soundcloud_artist_tracks`)

List a SoundCloud artist's tracks, from the latest back, 20 a page.

Parameters:
- `handle`: SoundCloud username, like `kehlanimusic`. Send `handle` or `url`.
- `url`: SoundCloud profile URL (https://soundcloud.com/<handle>). Send `handle` or `url`.
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `tracks`: Tracks (`title`, `permalink_url`, `genre`, `duration`, `playback_count`, `likes_count`, `comment_count`, `created_at`, `artwork_url`)
- `cursor`: Send it back for the next page

## Track

`GET /v1/scrape/soundcloud/track` (MCP tool `soundcloud_track`)

Get a SoundCloud track: title, description, genre, duration, plays, likes, comments, artwork and its artist.

Parameters:
- `url` (required): Track URL (https://soundcloud.com/<artist>/<track>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `title`: Title
- `description`: Description
- `genre`: Genre
- `duration`: Length in milliseconds
- `playback_count`: Plays
- `likes_count`: Likes
- `comment_count`: Comments
- `reposts_count`: Reposts
- `artwork_url`: Artwork URL
- `created_at`: When it was posted
- `user`: The artist

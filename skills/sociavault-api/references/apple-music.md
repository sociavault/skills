# Apple Music

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 4 endpoints.

## Artist

`GET /v1/scrape/apple-music/artist` (MCP tool `apple_music_artist`)

Get an Apple Music artist: top songs, albums, music videos, playlists and editorial notes.

Parameters:
- `id`: Apple Music artist ID, like `159260351`. Send `id` or `url`.
- `url`: Apple Music artist URL (https://music.apple.com/us/artist/<name>/<id>). Send `id` or `url`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `name`: Artist name
- `artwork`: Artist image
- `editorial_notes`: Apple Music's notes on the artist
- `top_songs`: Top songs
- `albums`: Albums
- `music_videos`: Music videos
- `playlists`: Playlists
- `sections`: Every section of the artist page

## Album

`GET /v1/scrape/apple-music/album` (MCP tool `apple_music_album`)

Get an Apple Music album: tracks, artist, artwork, release info and more by the artist.

Parameters:
- `id`: Apple Music album ID, like `1468058165`. Send `id` or `url`.
- `url`: Apple Music album URL (https://music.apple.com/us/album/<name>/<id>). Send `id` or `url`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `title`: Album title
- `artist_name`: Artist
- `artwork`: Artwork
- `track_count`: Tracks
- `release_info`: Release date and copyright
- `tracks`: Tracks (`title`, `duration_ms`, `track_number`, `explicit`, `preview_url`)
- `more_by_artist`: Other albums by the artist

## Track

`GET /v1/scrape/apple-music/track` (MCP tool `apple_music_track`)

Get an Apple Music track: title, album, artist, duration, track number and preview link.

Parameters:
- `id`: Apple Music track ID, like `1468058169`. Send `id` or `url`.
- `url`: Apple Music track URL (the album link with `?i=<track id>`). Send `id` or `url`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `title`: Track title
- `album`: Album
- `artist_name`: Artist
- `duration_ms`: Length in milliseconds
- `track_number`: Position on the album
- `disc_number`: Disc
- `explicit`: Whether it's explicit
- `preview_url`: Preview audio URL
- `artwork`: Artwork

## Search

`GET /v1/scrape/apple-music/search` (MCP tool `apple_music_search`)

Search Apple Music for songs, albums, artists, playlists, stations, music videos or radio episodes.

Parameters:
- `query` (required): What to search for.
- `type` (one of `all`, `song`, `album`, `artist`, `playlist`, `station`, `music_video`, `radio_episode`): `all` (the default), `song`, `album`, `artist`, `playlist`, `station`, `music_video` or `radio_episode`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `query`: The search
- `type`: The type asked for
- `results`: Results of that type, up to 20
- `section`: The results' section as Apple Music shows it (`id`, `title`, `items`)

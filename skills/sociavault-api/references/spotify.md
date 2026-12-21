# Spotify

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 8 endpoints.

## Profile

`GET /v1/scrape/spotify/profile` (MCP tool `spotify_profile`)

Get a Spotify user's public profile: name, picture, followers, public playlists and recently played artists.

Parameters:
- `url` (required): Profile URL (https://open.spotify.com/user/<id>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `name`: Display name
- `image_url`: Profile picture URL
- `verified`: Whether the profile is verified
- `follower_count`: Followers
- `following_count`: Accounts followed
- `public_playlists`: Public playlists (`id`, `name`, `url`)
- `recently_played_artists`: Artists the user played recently

## Artist

`GET /v1/scrape/spotify/artist` (MCP tool `spotify_artist`)

Get a Spotify artist: profile, biography, followers, monthly listeners, top cities, discography and related artists.

Parameters:
- `id`: Spotify artist ID, like `0cGUm45nv7Z6M6qdXYQGTX`. Send `id` or `url`.
- `url`: Spotify artist URL (https://open.spotify.com/artist/<id>). Send `id` or `url`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `profile.name`: Artist name
- `profile.biography`: Biography
- `stats.followers`: Followers
- `stats.monthlyListeners`: Monthly listeners
- `stats.topCities`: Cities with the most listeners
- `discography`: Popular releases, albums and singles
- `relatedContent`: Related artists and appearances
- `visuals`: Avatar and gallery images

## Track

`GET /v1/scrape/spotify/track` (MCP tool `spotify_track`)

Get a Spotify track: name, duration, play count, album, artists and content rating.

Parameters:
- `id`: Spotify track ID, like `1ITJflybJsfarsUtiBvkfK`. Send `id` or `url`.
- `url`: Spotify track URL (https://open.spotify.com/track/<id>). Send `id` or `url`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `name`: Track name
- `playcount`: Play count
- `duration`: Duration
- `contentRating`: Content rating (explicit or not)
- `albumOfTrack`: The album
- `firstArtist`: The main artist
- `otherArtists`: Featured artists
- `trackNumber`: Position on the album

## Album

`GET /v1/scrape/spotify/album` (MCP tool `spotify_album`)

Get a Spotify album: name, artists, release date, label, cover art, copyright and tracks.

Parameters:
- `id`: Spotify album ID, like `0pgrg7phBbnwGJ2HBEl9EG`. Send `id` or `url`.
- `url`: Spotify album URL (https://open.spotify.com/album/<id>). Send `id` or `url`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `name`: Album name
- `artists`: Artists
- `type`: Album, single or compilation
- `date`: Release date
- `label`: Label
- `coverArt`: Cover images
- `tracksV2`: Tracks
- `copyright`: Copyright lines
- `moreAlbumsByArtist`: Other releases by the artist

## Playlist

`GET /v1/scrape/spotify/playlist` (MCP tool `spotify_playlist`)

Get a Spotify playlist and its tracks, 50 a page.

Parameters:
- `id`: Spotify playlist ID, like `37i9dQZF1DX4UtSsGT1Sbe`. Send `id` or `url`.
- `url`: Spotify playlist URL (https://open.spotify.com/playlist/<id>). Send `id` or `url`.
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `name`: Playlist name
- `description`: Description
- `ownerV2`: The owner
- `followers`: Followers
- `images`: Cover images
- `tracks`: Tracks (`name`, `artists`, `albumOfTrack`, `duration`, `playcount`)
- `totalCount`: Tracks in the playlist
- `cursor`: Send it back for the next 50

## Search

`GET /v1/scrape/spotify/search` (MCP tool `spotify_search`)

Search Spotify for tracks, artists, albums, playlists, podcasts, episodes, audiobooks, genres and users at once.

Parameters:
- `query` (required): What to search for.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `topResultsV2`: The top results
- `tracksV2`: Tracks
- `artists`: Artists
- `albumsV2`: Albums
- `playlists`: Playlists
- `podcasts`: Podcasts
- `episodes`: Episodes
- `audiobooks`: Audiobooks
- `genres`: Genres
- `users`: Users
- `chipOrder`: The order Spotify shows the result types in

## Podcast

`GET /v1/scrape/spotify/podcast` (MCP tool `spotify_podcast`)

Get a Spotify podcast: name, publisher, description, rating, topics, cover art and its latest episode.

Parameters:
- `id`: Spotify podcast (show) ID, like `3mliji9352UAk3XnWElnDV`. Send `id` or `url`.
- `url`: Spotify podcast (show) URL (https://open.spotify.com/show/<id>). Send `id` or `url`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `name`: Podcast name
- `publisher`: Publisher
- `description`: Description
- `rating`: Average rating and how many people rated it
- `topics`: Topics
- `coverArt`: Cover images
- `mediaType`: Audio or video
- `episodesV2`: The latest episode

## Podcast Episodes

`GET /v1/scrape/spotify/podcast/episodes` (MCP tool `spotify_podcast_episodes`)

List a Spotify podcast's episodes, newest first, 50 a page.

Parameters:
- `id`: Spotify podcast (show) ID, like `4rOoJ6Egrf8K2IrywzwOMk`. Send `id` or `url`.
- `url`: Spotify podcast (show) URL (https://open.spotify.com/show/<id>). Send `id` or `url`.
- `cursor`: Send the `cursor` from the previous response, unchanged, for the next page. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `episodes`: Episodes (`name`, `description`, `releaseDate`, `duration`, `coverArt`, `audio`)
- `totalCount`: Episodes in the podcast
- `cursor`: Send it back for the next 50

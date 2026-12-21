# Pinterest

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 4 endpoints.

## Search

`GET /v1/scrape/pinterest/search` (MCP tool `pinterest_search`)

Search Pinterest for pins

Parameters:
- `query` (required): Search query
- `cursor`: Cursor for pagination
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `pins[n].id`: Pin unique ID
- `pins[n].url`: Full URL to the pin
- `pins[n].title`: Pin title
- `pins[n].description`: Pin description text
- `pins[n].images`: Image size variants (170x, 236x, 474x, 736x, orig)
- `pins[n].pinner.username`: Pinner's username
- `pins[n].board.name`: Board the pin belongs to
- `pins[n].created_at`: Creation timestamp
- `cursor`: Pagination cursor for the next page of results

## Pin

`GET /v1/scrape/pinterest/pin` (MCP tool `pinterest_pin`)

Get Pinterest pin details

Parameters:
- `url` (required): Pinterest pin URL
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `entityId`: Pin unique ID
- `title`: Pin title
- `description`: Full pin description text
- `link`: External destination URL
- `domain`: Source domain of the linked content
- `pinner.username`: Pinner's handle
- `pinner.followerCount`: Pinner's follower count
- `aggregatedPinData.aggregatedStats.saves`: Total save count
- `repinCount`: Number of repins
- `createdAt`: Pin creation timestamp
- `board.name`: Board name the pin belongs to
- `images_474x.url`: Medium resolution image URL

## User Boards

`GET /v1/scrape/pinterest/user/boards` (MCP tool `pinterest_user_boards`)

Get a user's boards

Parameters:
- `handle` (required): The username of the user to get boards for
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `boards[n].id`: Board unique ID
- `boards[n].name`: Board name
- `boards[n].url`: Full URL to the board
- `boards[n].description`: Board description text
- `boards[n].pin_count`: Number of pins on the board
- `boards[n].follower_count`: Board follower count
- `boards[n].created_at`: Board creation timestamp
- `boards[n].owner.username`: Board owner's handle
- `boards[n].image_cover_hd_url`: Board cover image URL
- `cursor`: Pagination cursor for next page

## Board

`GET /v1/scrape/pinterest/board` (MCP tool `pinterest_board`)

Get the pins of a Pinterest board

Parameters:
- `url` (required): The URL of the board to get
- `cursor`: The cursor to get the next page of results
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `pins[n].id`: Pin unique ID
- `pins[n].title`: Pin title
- `pins[n].description`: Pin description text
- `pins[n].link`: External destination URL
- `pins[n].domain`: Source domain
- `pins[n].images`: Image size variants
- `pins[n].pinner.username`: Pinner handle
- `pins[n].aggregated_pin_data.aggregated_stats.saves`: Total saves count
- `pins[n].board.name`: Parent board name
- `cursor`: Pagination cursor for next page

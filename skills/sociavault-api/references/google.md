# Google Search

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 1 endpoint.

## Search

`GET /v1/scrape/google/search` (MCP tool `google_search`)

Search Google

Parameters:
- `query` (required): Search query
- `region`: 2 letter country code, ie US, UK, CA, etc This will show results from that country
- `date_posted` (one of `last-hour`, `last-day`, `last-week`, `last-month`, `last-year`): Filter results by how recently they were posted
- `page`: Page number to retrieve, for paginating through results. Must be between 1 and 11. Use the next-page indicator in the response to walk pages; each page is a separate request and costs 1 credit.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.results[n].title`: Page title from search result
- `data.results[n].url`: URL of the result page
- `data.results[n].description`: Snippet text from the search result
- `credits_used`: Number of credits consumed by the request

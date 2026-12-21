# LinkedIn Ad Library

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 2 endpoints.

## Search Ads

`GET /v1/scrape/linkedin-ad-library/search` (MCP tool `linkedin_ad_library_search`)

Search the LinkedIn Ad Library

Parameters:
- `company`: The company name to search for. 'Microsoft' for example
- `keyword`: The keyword to search for
- `countries`: Comma separated list of countries. Example: US,CA,MX
- `startDate`: Start date to search for. Format: YYYY-MM-DD
- `endDate`: End date to search for. Format: YYYY-MM-DD
- `paginationToken`: Pagination token to paginate through results

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `ads[0].id`: Unique ad identifier
- `ads[0].description`: Full ad body text/copy
- `ads[0].headline`: Ad headline (may be `null`)
- `ads[0].poster`: Name of the company running the ad
- `ads[0].adType`: Format of the ad (e.g. `Single Image Ad`, `Video Ad`, `Carousel Ad`)
- `ads[0].advertiser`: Advertiser display name
- `ads[0].advertiserLinkedinPage`: URL to the advertiser's LinkedIn company page
- `ads[0].image`: URL of the ad's image asset (may be `null`)
- `ads[0].cta`: Call-to-action button text (e.g. `Learn more`, `Request Demo`)
- `ads[0].destinationUrl`: Landing page URL
- `ads[0].targeting.language`: Audience language targeting description
- `ads[0].targeting.location`: Audience location targeting description
- `ads[0].startDate` / `endDate`: ISO 8601 timestamps for ad run period
- `ads[0].totalImpressions`: Impression range string (e.g. `5k-10k`) or `null`
- `ads[0].url`: Direct link to this ad in the LinkedIn Ad Library
- `paginationToken`: Token to pass as `paginationToken` for the next page
- `isLastPage`: Boolean indicating whether this is the final page of results

## Ad Details

`GET /v1/scrape/linkedin-ad-library/ad-details` (MCP tool `linkedin_ad_library_ad_details`)

Get the details for an ad

Parameters:
- `url` (required): The url of the ad

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `id`: Unique ad identifier
- `description`: Full ad body text/copy
- `headline`: Ad headline (may be `null`)
- `poster`: Name of the company running the ad
- `adType`: Ad format (e.g. `Single Image Ad`, `Video Ad`, `Carousel Ad`)
- `advertiser`: Advertiser display name
- `advertiserLinkedinPage`: URL to the advertiser's LinkedIn company page
- `image`: URL of the ad's image asset (may be `null`)
- `video`: Video asset details (may be `null`)
- `carouselImages`: Object containing carousel image assets
- `cta`: Call-to-action button text (e.g. `Request Demo`)
- `destinationUrl`: Full landing page URL including UTM parameters
- `targeting.language`: Audience language targeting description
- `targeting.location`: Audience location targeting description
- `adDuration`: Human-readable run period (e.g. `Ran from Feb 6, 2026 to Feb 8, 2026`)
- `startDate` / `endDate`: ISO 8601 timestamps for ad run period
- `totalImpressions`: Impression range string (e.g. `5k-10k`) or `null`
- `impressionsByCountry`: Per-country impression breakdown

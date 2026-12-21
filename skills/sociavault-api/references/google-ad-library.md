# Google Ad Library

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 3 endpoints.

## Company Ads

`GET /v1/scrape/google-ad-library/company-ads` (MCP tool `google_ad_library_company_ads`)

Get public ads for a company from the Google Ad Transparency Library. Only publicly accessible ads are returned: login-gated ads cannot be retrieved. Ad text is extracted via OCR, so response times may be slightly longer.

Parameters:
- `domain`: The domain of the company
- `advertiser_id`: The advertiser id of the company
- `topic` (one of `all`, `political`): The topic to search for. If you search for 'political', you will also need to pass a 'region', like 'US' or 'AU'
- `region`: The region to search for. Defaults to anywhere
- `start_date`: Show ads from this day. Format: YYYY-MM-DD. Sent without end_date, the range runs to today.
- `end_date`: Show ads up to this day. Format: YYYY-MM-DD. Sent without start_date, the range starts at the beginning of the ad library (1 October 2020).
- `cursor`: Cursor to paginate through results

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `ads[0].advertiserId`: Unique advertiser identifier (e.g. `AR01614014350098432001`)
- `ads[0].creativeId`: Unique creative identifier (e.g. `CR16304891583101140993`)
- `ads[0].format`: Ad format type (`image`, `video`, `text`)
- `ads[0].adUrl`: Direct link to the ad on Google Ads Transparency
- `ads[0].advertiserName`: Display name of the advertiser
- `ads[0].domain`: Advertiser's domain (e.g. `lululemon.com`)
- `ads[0].imageUrl`: URL of the ad's image (may be `null`)
- `ads[0].firstShown`: ISO 8601 timestamp of when the ad first ran
- `ads[0].lastShown`: ISO 8601 timestamp of when the ad last ran
- `cursor`: Opaque token to paginate to the next page of results

## Ad Details

`GET /v1/scrape/google-ad-library/ad-details` (MCP tool `google_ad_library_ad_details`)

Get details for a specific Google ad. Ad text is extracted via OCR and may not always be 100% accurate.

Parameters:
- `url` (required): The url of the ad

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `advertiserId`: Unique advertiser identifier
- `creativeId`: Unique creative identifier
- `format`: Ad format type (`image`, `video`, `text`)
- `url`: Direct link to the ad on Google Ads Transparency
- `firstShown` / `lastShown`: ISO 8601 timestamps for ad run dates
- `overallImpressions.min` / `overallImpressions.max`: Impression count range (may be `null`)
- `creativeRegions[0].regionCode` / `regionName`: Countries where the ad was shown
- `regionStats[0].firstShown` / `lastShown` / `impressions`: Per-region performance stats
- `variations[0].headline`: Ad headline text variation
- `variations[0].description`: Ad body copy variation
- `variations[0].destinationUrl`: Landing page URL for this variation
- `variations[0].visibleUrl`: Display URL shown in the ad
- `variations[0].youtubeUrl`: YouTube URL if it's a video ad (may be `null`)

## Search Advertisers

`GET /v1/scrape/google-ad-library/search-advertisers` (MCP tool `google_ad_library_search_advertisers`)

Search the Google Ad Transparency Library for advertisers to get their advertiser id

Parameters:
- `query` (required): The query to search for

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `advertisers[0].name`: Advertiser display name
- `advertisers[0].advertiser_id`: Unique advertiser ID to use in other endpoints
- `advertisers[0].region`: Country code of the advertiser (e.g. `US`, `IT`)
- `websites[0].domain`: Associated domain name matching the search query

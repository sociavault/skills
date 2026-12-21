# TikTok Ad Library

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 2 endpoints.

## Search Ads

`GET /v1/scrape/tiktok-ad-library/search` (MCP tool `tiktok_ad_library_search`)

Search TikTok's public Ads Library (library.tiktok.com) for ads matching a keyword, in one country or all of them. The library covers the 27 EU countries, Iceland, Liechtenstein, Norway, Switzerland, the UK, Brazil and Turkey. It doesn't cover the US.

Results are ads last shown in the past 30 days, sorted by when they were last shown. Each page holds 12 ads. For the next page, send the same `query` and `region` with the `cursor` from the previous response.

`total` is the library's own estimate. It stops at 5,000 and can change between requests, so treat it as approximate. TikTok decides how deep the results go, so paging may not reach every ad, and an ad can appear more than once.

Filters from the earlier Creative Center Top Ads version of this endpoint (`period`, `order_by`, `industry`, `objective`, `duration`, `likes`, `ad_format`, `ad_language` and `limit`) no longer have any effect. To get the full record for an ad, pass its `id` to [Get Ad Details](/api-reference/tiktok-ad-library/ad).

Parameters:
- `region` (one of `all`, `AT`, `BE`, `BG`, `BR`, `CH`, `CY`, `CZ`, `DE`, `DK`, `EE`, `ES`, `FI`, `FR`, `GB`, `GR`, `HR`, `HU`, `IE`, `IS`, `IT`, `LI`, `LT`, `LU`, `LV`, `MT`, `NL`, `NO`, `PL`, `PT`, `RO`, `SE`, `SI`, `SK`, `TR`, default `all`): Country the ad was shown in (its targeting or delivery country, not where the advertiser is registered), or `all` for every supported country. Defaults to `all`. The US isn't supported.
- `query` (required): Keyword to search for, such as a product or brand name.
- `cursor`: The `cursor` from the previous response, passed back unchanged. Send it with the same `query` and `region`. Omit it for the first page.

Credits: 1 credit per request.

The answer:

containing top ads

**Key Response Fields:**
- `query`: The search keyword used
- `region`: Region code applied to the search
- `period`: Time window in days
- `ads[].id`: Unique ad ID
- `ads[].ad_title`: Ad creative text/caption
- `ads[].brand_name`: Brand name (if available)
- `ads[].ctr`: Click-through rate
- `ads[].like`: Total likes on the ad
- `ads[].cost`: Credit cost indicator
- `ads[].industry_key`: Industry category identifier
- `ads[].objective_key`: Campaign objective (e.g. "campaign_objective_traffic")
- `ads[].video_info.duration`: Video length in seconds
- `ads[].video_info.cover`: Video cover/thumbnail URL
- `ads[].video_info.video_url`: Download URLs by quality (540p, 720p)
- `ads[].video_info.width`: Video width in pixels
- `ads[].video_info.height`: Video height in pixels
- `pagination.has_more`: Whether more pages are available
- `pagination.page`: Current page number
- `pagination.total_count`: Total number of matching ads
- `total`: Total ads returned
- `has_more`: Whether more pages exist
- `cursor`: Cursor value for the next page (null if last page)

## Get Ad Details

`GET /v1/scrape/tiktok-ad-library/ad` (MCP tool `tiktok_ad_library_ad`)

Get the full record for one TikTok ad. Pass an `id` from [Search Ads](/api-reference/tiktok-ad-library/search), a library.tiktok.com ad URL, or a Creative Center Top Ads ID.

Ads from the public Ads Library include the countries they were shown in (`country_code`, and `location` with impression ranges by age and gender), the audience range (`estimated_audience`) and the dates they were first and last shown (`first_shown_date` and `last_shown_date`, in milliseconds). Metrics only the Creative Center has, such as `ctr`, `like` and `share`, are `null` for these ads.

Parameters:
- `ad_id` (required): An ad `id` from Search Ads, a library.tiktok.com ad URL, or a Creative Center Top Ads ID.

Credits: 1 credit per request.

The answer:

containing ad details

**Key Response Fields:**
- `id`: Unique ad ID
- `ad_title`: Ad creative text/caption
- `brand_name`: Brand name (if available)
- `like`: Total likes
- `comment`: Total comments
- `share`: Total shares
- `ctr`: Click-through rate
- `country_code`: Countries where the ad ran
- `industry_key`: Industry category identifier
- `objective_key`: Primary campaign objective
- `objectives[]`: All objectives with label and weight
- `landing_page`: Ad destination URL
- `source`: Ad source type
- `video_info.duration`: Video length in seconds
- `video_info.cover`: Video cover/thumbnail URL
- `video_info.video_url`: Download URLs by quality (540p, 720p)
- `video_info.width`: Video width in pixels
- `video_info.height`: Video height in pixels
- `creative_center_url`: Link to the ad on TikTok Creative Center
- `interactive_time_analysis`: Second-by-second metrics for CTR, CVR, clicks, conversions, and retention
- `recommended_for_you`: Related ads suggested by Creative Center

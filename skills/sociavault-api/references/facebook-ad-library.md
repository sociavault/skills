# Facebook Ad Library

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 5 endpoints.

## Ad Transcript

`GET /v1/scrape/facebook-ad-library/ad/transcript` (MCP tool `facebook_ad_library_ad_transcript`)

Get the transcript for a Facebook Ad Library video ad by ad ID or URL. Provide either `id` or `url`. Credits are only charged when a transcript is returned: if the ad has no available transcript, the request costs 0 credits.

Parameters:
- `id`: Facebook Ad ID (provide either id or url)
- `url`: Facebook Ad URL (provide either id or url)

Credits: 1 credit per request. Credits are only charged when a transcript is returned: if the ad has no available transcript, the request costs 0 credits.

The answer:

**Key Response Fields:**
- `data.transcript`: The transcript text extracted from the ad's video
- `data.transcript_available`: Whether a transcript was available (true when one is returned). Credits are only charged when a transcript is returned.
- `data.ad_id`: The Facebook Ad ID
- `data.url`: The Facebook Ad Library URL for the ad

## Ad Details

`GET /v1/scrape/facebook-ad-library/ad-details` (MCP tool `facebook_ad_library_ad_details`)

Get details for a specific Facebook Ad Library entry by Ad ID. For ads with multiple versions, the title should be sourced from the `cards` object in the response.

Parameters:
- `id`: Facebook Ad Id
- `url`: Facebook Ad URL
- `get_transcript`: Get the transcript of the ad. This is a new feature, so let me know if its not working how you expected.
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.adArchiveID`: The actual ad ID (note: `adid` is always 0: always use `adArchiveID`)
- `data.isActive`: Whether the ad is currently running
- `data.pageName`: Name of the Facebook page running the ad
- `data.pageID`: Facebook page ID
- `data.startDateString`: ISO timestamp of when the ad started running
- `data.endDateString`: ISO timestamp of when the ad stopped (or is scheduled to stop)
- `data.publisherPlatform`: Platforms the ad runs on (e.g., facebook, instagram, messenger)
- `data.snapshot.title`: Ad headline/title
- `data.snapshot.body`: Ad body copy
- `data.snapshot.cta_text`: Call-to-action button text (e.g., `"Install Now"`, `"Shop Now"`)
- `data.snapshot.cta_type`: CTA type identifier (e.g., `"INSTALL_MOBILE_APP"`, `"SHOP_NOW"`)
- `data.snapshot.cards[0].title`: Title from the first carousel card (for multi-creative ads)
- `data.snapshot.cards[0].body`: Body text from the first carousel card

## Search

`GET /v1/scrape/facebook-ad-library/search` (MCP tool `facebook_ad_library_search`)

Search the Facebook (Meta) Ad Library by keyword. GET requests are capped at approximately 1,500 results due to cursor size limits. For larger result sets, use this endpoint as a POST request with the query parameters passed in the request body.

Parameters:
- `query` (required): Keyword to search for
- `sort_by` (one of `total_impressions`, `relevancy_monthly_grouped`): Sort by impressions (high to low), or Most Recent (relevancy_monthly_grouped). Defaults to impressions.
- `search_type` (one of `keyword_unordered`, `keyword_exact_phrase`): If you want to search by exact phrase or not
- `ad_type` (one of `all`, `political_and_issue_ads`): Search for all ads or only political and issue ads
- `country`: This can only be one country. It has to be the 2 letter code for the country. It defaults to ALL.
- `status` (one of `ALL`, `ACTIVE`, `INACTIVE`): Status of the ad. Defaults to ACTIVE.
- `media_type` (one of `ALL`, `IMAGE`, `VIDEO`, `MEME`, `IMAGE_AND_MEME`, `NONE`): Media type of the ad. Defaults to ALL. Meme just means the ad has text and an image. No clue why they call it meme.
- `start_date`: Impressions start date. Needs to be in YYYY-MM-DD format.
- `end_date`: Impressions end date. Needs to be in YYYY-MM-DD format.
- `cursor`: Cursor to paginate through results
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.searchResults[0].ad_archive_id`: The actual ad ID (use this: `ad_id` is always null)
- `data.searchResults[0].is_active`: Whether the ad is currently running
- `data.searchResults[0].page_id`: Facebook page ID running the ad
- `data.searchResults[0].page_name`: Facebook page name
- `data.searchResults[0].start_date_string`: ISO timestamp of when the ad started
- `data.searchResults[0].end_date_string`: ISO timestamp of when the ad ended or will end
- `data.searchResults[0].publisher_platform`: Platforms the ad runs on
- `data.searchResults[0].snapshot.title`: Ad headline/title
- `data.searchResults[0].snapshot.body.text`: Ad body copy
- `data.searchResults[0].snapshot.cta_text`: Call-to-action button text
- `data.searchResults[0].snapshot.cards[0].original_image_url`: Ad creative image URL
- `data.searchResultsCount`: Total number of matching ads found
- `data.cursor`: Pagination cursor: pass as `cursor` to get further results

## Company Ads

`GET /v1/scrape/facebook-ad-library/company-ads` (MCP tool `facebook_ad_library_company_ads`)

Get all the ads a company has running

Parameters:
- `pageId`: The companies ad library page id. You can get this with my Search For Companies Endpoint. Can either use this or companyName
- `companyName`: The name of the company. Can either use this or pageId
- `country`: This can only be one country. It has to be the 2 letter code for the country. It defaults to ALL.
- `status` (one of `ALL`, `ACTIVE`, `INACTIVE`): Status of the ad. Defaults to ACTIVE.
- `media_type` (one of `ALL`, `IMAGE`, `VIDEO`, `MEME`, `IMAGE_AND_MEME`, `NONE`): Media type of the ad. Defaults to ALL. MEME means ads with an image and text.
- `language`: Language to filter ads on. Needs to be 2 letter language code, ie EN, ES, FR, etc
- `start_date`: Start date to search for. Format: YYYY-MM-DD
- `end_date`: End date to search for. Format: YYYY-MM-DD
- `cursor`: Cursor to paginate through results
- `trim`: Set to true for a trimmed down version of the response

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.results[0].ad_archive_id`: The actual ad ID (use this: `ad_id` is always null)
- `data.results[0].is_active`: Whether the ad is currently running
- `data.results[0].page_id`: Facebook page ID running the ad
- `data.results[0].page_name`: Facebook page name
- `data.results[0].start_date_string`: ISO timestamp of when the ad started
- `data.results[0].end_date_string`: ISO timestamp of when the ad ended or will end
- `data.results[0].publisher_platform`: Platforms the ad runs on
- `data.results[0].snapshot.title`: Ad headline/title
- `data.results[0].snapshot.body.text`: Ad body copy
- `data.results[0].snapshot.cta_text`: Call-to-action button text
- `data.results[0].snapshot.cards[0].original_image_url`: Ad creative image URL
- `data.searchResultsCount`: Total number of ads found for this company
- `data.cursor`: Pagination cursor: pass as `cursor` to get further results

## Search for Companies

`GET /v1/scrape/facebook-ad-library/search-companies` (MCP tool `facebook_ad_library_search_companies`)

Search for companies by name and get their ad library page id

Parameters:
- `query` (required): Keyword to search for

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.searchResults[0].page_id`: The company's ad library page ID: use this with the Company Ads endpoint
- `data.searchResults[0].name`: Company display name
- `data.searchResults[0].category`: Facebook page category
- `data.searchResults[0].image_uri`: Company logo/profile image URL
- `data.searchResults[0].likes`: Total Facebook page likes
- `data.searchResults[0].verification`: Verification status (e.g., `"BLUE_VERIFIED"`)
- `data.searchResults[0].ig_username`: Associated Instagram username
- `data.searchResults[0].ig_followers`: Instagram follower count
- `data.searchResults[0].ig_verification`: Whether the Instagram account is verified
- `data.searchResults[0].entity_type`: Facebook entity type (e.g., `"PERSON_PROFILE"`)
